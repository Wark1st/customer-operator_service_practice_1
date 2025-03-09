import {useEffect, useState} from 'react';
import {getDocuments, queryManager} from '../../lib/network';
import {TDocument, TDocuments, TFilterType} from '../../lib/types';
import {trpc} from '../../lib/trpc';
import {Notyf} from 'notyf';
import {Link, useNavigate} from 'react-router-dom';
import styles from './index.module.scss';
import {CustomLoader} from '../../components/customLoader';
import {getFullDate} from '../../utls/formatDate';
import {StatusElement} from '../../components/statusElement';
import {FilterPanel} from '../../components/FilterPanel';
import {Seacher} from '../../components/Seacher';
import {getSignInRoute} from '../../lib/routes';

export const DocumentsScroller = props => {
    const notyf = new Notyf();

    const navigate = useNavigate();

    const [filters, setFilters] = useState<TFilterType>({
        search: '',
        status: undefined,
        organization: undefined,
        documentDate: undefined,
        customer: undefined
    });

    const {data, error, isLoading, isError} = trpc.getDocs.useQuery(filters);

    if (isError) {
        notyf.error(`Ошибка загрузки: ${error.message}`);
        if (error.message === 'Пользователь не авторизован') {
            navigate(getSignInRoute());
        }
    }

    return (
        <div className={styles.container}>
            <Seacher
                onSearch={search => {
                    setFilters({...filters, search});
                }}
            />
            <FilterPanel
                onApplyFilters={filt => {
                    setFilters(filt);
                }}
            />
            <h1 className={styles.pageTitle}>Ваши документы</h1>

            {isLoading ? (
                <CustomLoader />
            ) : (
                <ul className={styles.documentsList}>
                    {data.map((doc: TDocument) => (
                        <li key={doc.id} className={styles.documentItem}>
                            <Link to={`/document/${doc.id}`} className={styles.documentLink}>
                                <div className={styles.contentWrapper}>
                                    <div className={styles.mainInfo}>
                                        <h3 className={styles.title}>{doc.title}</h3>
                                        <span className={styles.date}>
                                            Дата документа: {getFullDate(doc.documentDate)}
                                        </span>
                                    </div>

                                    <div className={styles.additionalInfo}>
                                        <span className={styles.organization}>{doc.customer}</span>
                                        <span className={styles.organization}>{doc.organization}</span>
                                        <StatusElement status={doc.status} />
                                    </div>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
