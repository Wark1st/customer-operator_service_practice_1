import {TInputProps} from '../../../lib/types';
import styles from '../index.module.scss';

export const FileInput = ({title, setFile, fieldName}) => {
    if (fieldName) {
        return (
            <div style={{marginBottom: 10}}>
                <label htmlFor={fieldName}>{title}</label>
                <br />
                <input
                    type="file"
                    onChange={e => {
                        setFile(e.target.files?.[0]);
                    }}
                    className={styles.input}
                    name={fieldName}
                    id={fieldName}
                />
            </div>
        );
    }
};
