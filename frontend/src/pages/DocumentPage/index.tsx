import {useParams} from 'react-router-dom';
import {trpc} from '../../lib/trpc';
import {Notyf} from 'notyf';

export const DocumentPage = props => {
    const {docId} = useParams() as {docId: string};

    const notyf = new Notyf();

    const {data, error, isLoading, isError} = trpc.getDoc.useQuery({docId});

    console.log(data);

    if (isError) {
        notyf.error(`Ошибка загрузки: ${error}`);
    }
    return (
        <div>
            <p>Страница документа {docId}</p>
        </div>
    );
};
