import {ORGANIZATION} from '../../../lib/enums';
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
                    <option value="">Значение не выбрано</option>
                    {!options
                        ? ORGANIZATION.map(org => (
                              <option key={org} value={org}>
                                  {org}
                              </option>
                          ))
                        : options.map(val => (
                              <option key={val.value} value={val.value}>
                                  {val.text}
                              </option>
                          ))}
                </select>
            </div>
        );
    }
};
