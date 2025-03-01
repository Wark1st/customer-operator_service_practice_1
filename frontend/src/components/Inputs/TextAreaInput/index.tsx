import {TInputProps} from '../../../lib/types';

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
                    name={fieldName}
                    id={fieldName}
                />
            </div>
        );
    }
};
