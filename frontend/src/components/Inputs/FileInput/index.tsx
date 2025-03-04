import {TInputProps} from '../../../lib/types';
import styles from '../index.module.scss';

export const FileInput = ({title, formik, fieldName}: TInputProps) => {
    if (fieldName) {
        const value = formik.values[fieldName];
        const error = formik.errors[fieldName] as string | undefined;
        const touched = formik.touched[fieldName];

        return (
            <div style={{marginBottom: 10}}>
                <label htmlFor={fieldName}>{title}</label>
                <br />
                <input
                    type="file"
                    onChange={e => {
                        void formik.setFieldValue(fieldName, (e.target as HTMLInputElement).files?.[0]);
                    }}
                    onBlur={() => {
                        void formik.setFieldTouched(fieldName);
                    }}
                    className={styles.input}
                    value={value}
                    name={fieldName}
                    id={fieldName}
                />
                {!!touched && error && <div className={styles.errorMessage}>{error}</div>}
            </div>
        );
    }
};
