export enum DOCUMENT_STATUSES {
    AWAITING_SIGNING = 'AWAITING_SIGNING',
    SIGNED = 'SIGNED',
    REJECTED = 'REJECTED'
}

export enum DOCUMENT_STATUSES_TRANSLATER {
    AWAITING_SIGNING = 'Ожидает подписания',
    SIGNED = 'Подписан',
    REJECTED = 'Отклонен'
}

export const DOCUMENT_STATUSES_NAMES = [
    DOCUMENT_STATUSES.SIGNED,
    DOCUMENT_STATUSES.REJECTED,
    DOCUMENT_STATUSES.AWAITING_SIGNING
];

export enum POSITIONS {
    OFFICER = 'OFFICER',
    CLIENT = 'CLIENT'
}

export enum POSITIONS_TRANSLATER {
    OFFICER = 'Сотрудник банка',
    CLIENT = 'Сотрудник клиента'
}

export const ORGANIZATION = [
    'ООО "Ромашка"',
    'АО "ФинансГрупп"',
    'ИП Иванов',
    'ООО "ТехноПрофи"',
    'ООО "Рога и Копыта"'
];
