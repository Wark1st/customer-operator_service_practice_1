import styles from './index.module.scss';
import {useNavigate, useParams} from 'react-router-dom';
import {trpc} from '../../lib/trpc';
import {Notyf} from 'notyf';
import {getFullDate} from '../../utls/formatDate';
import {InfoItem} from '../../components/InfoItem';
import {StatusElement} from '../../components/statusElement';
import {CustomLoader} from '../../components/customLoader';
import {getAllDocumentRoute} from '../../lib/routes';
import {DOCUMENT_STATUSES, POSITIONS} from '../../lib/enums';
import {useState} from 'react';
import {StatusModal} from '../../components/StatusModal';
import {ShowError, ShowSuccess} from '../../lib/notify';
import {isEmpty} from 'lodash';

export const DocumentPage = props => {
    let navigate = useNavigate();
    const {docId} = useParams() as {docId: string};
    const [isModalOpen, setIsModalOpen] = useState(false);

    const changeStatus = trpc.changeStatus.useMutation();

    const {data: dataMe, error: errorMe, isLoading: isLoadingMe, isError: isErrorMe} = trpc.getMe.useQuery();

    const {data, error, isLoading, isError} = trpc.getDoc.useQuery({docId});

    if (isError) {
        ShowError(`Ошибка загрузки: ${error}`);
    }

    return (
        <div className={styles.container}>
            {isLoading ? (
                <CustomLoader />
            ) : (
                <div>
                    <div className={styles.header}>
                        <h1 className={styles.title}>{data.title}</h1>
                        <StatusElement status={data.status} />
                        {isLoadingMe || isErrorMe
                            ? null
                            : dataMe.me.position === POSITIONS.OFFICER &&
                              data?.status !== DOCUMENT_STATUSES.SIGNED && (
                                  <button onClick={() => setIsModalOpen(true)} className={styles.cancelButton}>
                                      Изменить статус
                                  </button>
                              )}
                        {/* {isLoadingMe || isErrorMe
                            ? null
                            : dataMe.me.position === POSITIONS.CLIENT && (
                                  <button onClick={() => setIsModalOpen(true)} className={styles.cancelButton}>
                                      Изменить статус
                                  </button>
                              )} */}
                        <button onClick={() => navigate(getAllDocumentRoute())} className={styles.cancelButton}>
                            Отмена
                        </button>
                    </div>
                    {isModalOpen && (
                        <StatusModal
                            onClose={() => setIsModalOpen(false)}
                            onSubmit={async (formData: {status: any; comment: string}) => {
                                try {
                                    const response = await changeStatus.mutateAsync({
                                        ...data,
                                        status: formData.status,
                                        operatorComment: formData.comment
                                    });
                                    ShowSuccess(`Статус изменент на ${response.status}`);
                                    window.location.reload();
                                } catch (e) {
                                    ShowError(`При сохранении формы произошла ошибка: ${e}`);
                                }
                            }}
                        />
                    )}

                    {!isEmpty(data.operatorComment) && (
                        <div className={`${styles.card} ${styles.fullWidth}`}>
                            <h3 className={styles.cardTitle}>Комментарий оператора</h3>
                            <p className={styles.comment}>{data.operatorComment}</p>
                        </div>
                    )}

                    <div className={styles.gridContainer}>
                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>Основная информация</h3>
                            <div className={styles.infoGrid}>
                                <InfoItem label="ID документа" value={data.id} />
                                <InfoItem label="Дата документа" value={getFullDate(data.documentDate)} />
                                <InfoItem label="Дата создания запроса" value={getFullDate(data.createReqAt)} />
                                <InfoItem label="Организация" value={data.organization} />
                            </div>
                        </div>

                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>Участники</h3>
                            <div className={styles.infoGrid}>
                                <InfoItem label="Инициитор запроса" value={data.customer} />
                                <InfoItem label="Создатель запроса" value={data.createdDocument} />
                            </div>
                        </div>
                        {!isEmpty(data.comment) && (
                            <div className={`${styles.card} ${styles.fullWidth}`}>
                                <h3 className={styles.cardTitle}>Комментарий</h3>
                                <p className={styles.comment}>{data.comment}</p>
                            </div>
                        )}

                        <div className={`${styles.card} ${styles.fullWidth}`}>
                            <h3 className={styles.cardTitle}>Документ</h3>
                            <div className={styles.pdfViewer}>
                                <embed
                                    src={`http://localhost:8080/getFile/${docId}`}
                                    type="application/pdf"
                                    width="100%"
                                    height="100%"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
