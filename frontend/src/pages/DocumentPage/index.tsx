import styles from './index.module.scss';
import {useNavigate, useParams} from 'react-router-dom';
import {trpc} from '../../lib/trpc';
import {Notyf} from 'notyf';
import {getFullDate} from '../../utls/formatDate';
import {InfoItem} from '../../components/InfoItem';
import {StatusElement} from '../../components/statusElement';
import {CustomLoader} from '../../components/customLoader';
import {getAllDocumentRoute} from '../../lib/routes';

export const DocumentPage = props => {
    let navigate = useNavigate();
    const {docId} = useParams() as {docId: string};

    const notyf = new Notyf();

    const {data, error, isLoading, isError} = trpc.getDoc.useQuery({docId});

    if (isError) {
        notyf.error(`Ошибка загрузки: ${error}`);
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
                        <button onClick={() => navigate(getAllDocumentRoute())} className={styles.cancelButton}>
                            Отмена
                        </button>
                    </div>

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
                                <InfoItem label="Заказчик" value={data.customer} />
                                <InfoItem label="Создатель документа" value={data.createdDocument} />
                            </div>
                        </div>

                        <div className={`${styles.card} ${styles.fullWidth}`}>
                            <h3 className={styles.cardTitle}>Комментарий</h3>
                            <p className={styles.comment}>{data.comment}</p>
                        </div>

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
