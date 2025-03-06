import {FormikProps} from 'formik';
import {DOCUMENT_STATUSES} from './enums';

export type TDocument = {
    id: number;
    title: string;
    documentDate: Date;
    customer: string;
    createdDocument: string;
    status: DOCUMENT_STATUSES;
    comment: string;
    organization: string;
};

export type TDocuments = TDocument[];

export type TInputProps = {
    title?: string;
    formik: FormikProps<any>;
    fieldName?: string;
};

export type TSelectInputProps = TInputProps & {options: {value: string; text: string}[]};

export type TFilterType = {
    search: string;
    status: string | undefined;
    organization: string | undefined;
    documentDate: Date | undefined;
    customer: string | undefined;
};
