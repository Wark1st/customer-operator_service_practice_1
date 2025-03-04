import styles from './index.module.scss';

export const InfoItem = ({label, value}) => {
    return (
        <div className={styles.infoItem}>
            <span className={styles.label}>{label}:</span>
            <span className={styles.value}>{value}</span>
        </div>
    );
};
