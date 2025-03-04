import styles from './index.module.scss';

export const CustomLoader = () => {
    return (
        <div className={styles.loaderContainer}>
            <div className={styles.loader}></div>
        </div>
    );
};
