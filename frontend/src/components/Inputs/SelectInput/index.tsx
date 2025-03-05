import {TSelectInputProps} from '../../../lib/types';
import styles from '../index.module.scss';

export const SelectInput = ({title, formik, fieldName, options}: TSelectInputProps) => {
    if (fieldName) {
        const value = formik.values[fieldName];
        return (
            <div style={{marginBottom: 10}}>
                <label htmlFor="documentTitle">{title}</label>
                <br />
                <select
                    onChange={e => {
                        void formik.setFieldValue(fieldName, e.target.value);
                    }}
                    value={value}
                    name={fieldName}
                    id={fieldName}
                    className={styles.input}
                >
                    <option key={'empty'} value={''}>
                        {''}
                    </option>
                    {options.map(opt => (
                        <option key={opt.value} value={opt.value}>
                            {opt.text}
                        </option>
                    ))}
                </select>
            </div>
        );
    }
};
