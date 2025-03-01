import {TInputProps} from '../../../lib/types';
import '../FIOInput/index.module.scss';

export const FIOInput = ({title, formik, fieldName}: TInputProps) => {
    if (fieldName) {
        const value = formik.values[fieldName];
        const error = formik.errors[fieldName] as string | undefined;
        const touched = formik.touched[fieldName];
        return (
            <div style={{marginBottom: 10}}>
                <label htmlFor={fieldName}>{title}</label>
                <br />
                <input
                    type="text"
                    onChange={e => {
                        void formik.setFieldValue(fieldName, e.target.value);
                    }}
                    onBlur={() => {
                        void formik.setFieldTouched(fieldName);
                    }}
                    value={value}
                    name={fieldName}
                    placeholder="Иванов Иван Иванович"
                    id={fieldName}
                />
                {!!touched && error && <div style={{color: 'red'}}>{error}</div>}
            </div>
        );
    }
};
