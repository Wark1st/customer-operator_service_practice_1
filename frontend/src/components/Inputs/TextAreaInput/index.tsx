import {TInputProps} from '../../../lib/types';
import styles from '../index.module.scss';

export const TextAreaInput = ({title, formik, fieldName}: TInputProps) => {
    if (fieldName) {
        const value = formik.values[fieldName];
        return (
            <div style={{marginBottom: 10}}>
                <label htmlFor="documentTitle">{title}</label>
                <br />
                <textarea
                    onChange={e => {
                        void formik.setFieldValue(fieldName, e.target.value);
                    }}
                    value={value}
                    className={styles.input}
                    name={fieldName}
                    id={fieldName}
                />
            </div>
        );
    }
};
