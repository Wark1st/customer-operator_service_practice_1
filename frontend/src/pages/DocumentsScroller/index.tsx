import {useEffect, useState} from 'react';
import {getDocuments, queryManager} from '../../lib/network';
import {TDocuments} from '../../lib/types';
import {trpc} from '../../lib/trpc';
import {Notyf} from 'notyf';
import {Link} from 'react-router-dom';
import {getDocumentRoute} from '../../lib/routes';

export const DocumentsScroller = props => {
    const notyf = new Notyf();

    const {data, error, isLoading, isError} = trpc.getDocs.useQuery();

    if (isError) {
        notyf.error(`Ошибка загрузки: ${error}`);
    }

    return (
        <div>
            <h1>Доступные документы:</h1>
            {data &&
                data.map(document => (
                    <div key={document.id}>
                        <Link to={getDocumentRoute(document.id)}>
                            id:{document.id} {document.title} {document.documentDate} {document.status}
                        </Link>
                    </div>
                ))}
        </div>
    );
};
