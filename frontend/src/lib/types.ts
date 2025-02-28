export enum DOCUMENT_STATUSES {
    AWAITING_SIGNING = 'AWAITING SIGNING',
    SIGNED = 'SIGNED',
    REJECTED = 'REJECTED'
}

export type TDocument = {
    id: number;
    title: string;
    documentDate: string;
    customer: string;
    createdDocument: string;
    status: DOCUMENT_STATUSES;
    comment: string;
    organization: string;
};

export type TDocuments = TDocument[];
