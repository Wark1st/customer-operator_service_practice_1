import React, {useState} from 'react';
import styles from './index.module.scss';
import {DOCUMENT_STATUSES, DOCUMENT_STATUSES_NAMES, ORGANIZATION} from '../../lib/enums';
import {TFilterType} from '../../lib/types';

export const FilterPanel = ({onApplyFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [filters, setFilters] = useState<TFilterType>({
        status: undefined,
        organization: undefined,
        documentDate: undefined,
        customer: undefined
    });

    const handleInputChange = e => {
        console.log(e);
        const {name, value} = e.target;
        if (name !== 'documentDate'){
            setFilters(prev => ({...prev, [name]: value}));
        }else{
            setFilters(prev => ({...prev, [name]: new Date(value)}));
        }
    };

    const handleApply = () => {
        console.log('inFilt', filters);
        onApplyFilters(filters);
        setIsOpen(false);
    };

    const handleReset = () => {
        setFilters({
            status: undefined,
            organization: undefined,
            documentDate: undefined,
            customer: undefined
        });
        onApplyFilters({});
    };

    return (
        <div className={`${styles.filterPanel} ${isOpen ? styles.open : ''}`}>
            <button onClick={() => setIsOpen(!isOpen)} className={styles.toggleButton}>
                Фильтры {isOpen ? '▲' : '▼'}
            </button>

            <div className={styles.filterContent}>
                <div className={styles.filterRow}>
                    <div className={styles.filterGroup}>
                        <label>Статус:</label>
                        <select name="status" value={filters.status} onChange={handleInputChange}>
                            <option value="">Все статусы</option>
                            {DOCUMENT_STATUSES_NAMES.map((option: DOCUMENT_STATUSES) => (
                                <option key={option} value={option}>
                                    {DOCUMENT_STATUSES[option]}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <label>Дата документа:</label>
                        <input
                            type="date"
                            name="documentDate"
                            value={filters.documentDate}
                            onChange={handleInputChange}
                        />
                    </div>
                </div>

                <div className={styles.filterRow}>
                    <div className={styles.filterGroup}>
                        <label>Организация:</label>
                        <select name="organization" value={filters.organization} onChange={handleInputChange}>
                            <option value="">Все организации</option>
                            {ORGANIZATION.map(org => (
                                <option key={org} value={org}>
                                    {org}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <label>Инициатор запроса:</label>
                        <input
                            type="text"
                            name="customer"
                            value={filters.initiator}
                            onChange={handleInputChange}
                            placeholder="Введите имя"
                        />
                    </div>
                </div>

                <div className={styles.actions}>
                    <button onClick={handleReset} className={styles.resetButton}>
                        Сбросить
                    </button>
                    <button onClick={handleApply} className={styles.applyButton}>
                        Применить фильтры
                    </button>
                </div>
            </div>
        </div>
    );
};
