import styles from './index.module.scss';
import {DOCUMENT_STATUSES, DOCUMENT_STATUSES_TRANSLATER} from '../../lib/enums';

export const StatusElement = ({status}) => {
    return (
        <span
            className={`${styles.status} ${
                styles[status === 'AWAITING SIGNING' ? DOCUMENT_STATUSES.AWAITING_SIGNING : status]
            }`}
        >
            {DOCUMENT_STATUSES_TRANSLATER[status === 'AWAITING SIGNING' ? DOCUMENT_STATUSES.AWAITING_SIGNING : status]}
        </span>
    );
};
