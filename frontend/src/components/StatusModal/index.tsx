import {DOCUMENT_STATUSES, DOCUMENT_STATUSES_NAMES, DOCUMENT_STATUSES_TRANSLATER} from '../../lib/enums';
import styles from './index.module.scss';
import React, {useState} from 'react';

export const StatusModal = ({onClose, onSubmit}) => {
    const [selectedStatus, setSelectedStatus] = useState('');
    const [comment, setComment] = useState('');

    const handleSubmit = e => {
        e.preventDefault();
        onSubmit({status: selectedStatus, comment});
        onClose();
    };

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modal}>
                <h2 className={styles.modalTitle}>Изменить статус документа</h2>

                <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label>Статус:</label>
                        <select value={selectedStatus} onChange={e => setSelectedStatus(e.target.value)} required>
                            <option value="">Выберите статус</option>
                            {DOCUMENT_STATUSES_NAMES.map((option: DOCUMENT_STATUSES) => (
                                <option key={option} value={option}>
                                    {DOCUMENT_STATUSES_TRANSLATER[option]}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Комментарий:</label>
                        <textarea
                            value={comment}
                            onChange={e => setComment(e.target.value)}
                            rows={4}
                            placeholder="Введите ваш комментарий..."
                        />
                    </div>

                    <div className={styles.buttonGroup}>
                        <button type="button" onClick={onClose} className={styles.cancelButton}>
                            Отмена
                        </button>
                        <button type="submit" className={styles.submitButton} disabled={!selectedStatus}>
                            Отправить
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
