import React, {useState} from 'react';
import styles from './index.module.scss';

export const FilterPanel = ({onApplyFilters}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [filters, setFilters] = useState({
        status: '',
        documentDate: '',
        organization: '',
        initiator: ''
    });

    const statusOptions = [
        {value: 'pending', label: 'На согласовании'},
        {value: 'approved', label: 'Утвержден'},
        {value: 'rejected', label: 'Отклонен'},
        {value: 'completed', label: 'Завершен'}
    ];

    const organizations = ['ООО "Ромашка"', 'АО "ФинансГрупп"', 'ИП Иванов', 'ООО "ТехноПрофи"'];

    const handleInputChange = e => {
        const {name, value} = e.target;
        setFilters(prev => ({...prev, [name]: value}));
    };

    const handleApply = () => {
        onApplyFilters(filters);
        setIsOpen(false);
    };

    const handleReset = () => {
        setFilters({
            status: '',
            documentDate: '',
            organization: '',
            initiator: ''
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
                            {statusOptions.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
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
                            {organizations.map(org => (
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
                            name="initiator"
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
