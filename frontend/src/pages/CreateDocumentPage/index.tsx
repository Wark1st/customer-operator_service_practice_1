import styles from './index.module.scss';
import {useFormik} from 'formik';
import {Input} from '../../components/Inputs/Input/Input';
import {DateInput} from '../../components/Inputs/DateInput';
import {FIOInput} from '../../components/Inputs/FIOInput';
import {SelectInput} from '../../components/Inputs/SelectInput';
import {TextAreaInput} from '../../components/Inputs/TextAreaInput';
import {z} from 'zod';
import {withZodSchema} from 'formik-validator-zod';
import {trpc} from '../../lib/trpc';
import {CustomLoader} from '../../components/customLoader';
import {ShowError, ShowSuccess} from '../../lib/notify';
import {useNavigate} from 'react-router-dom';
import {getAllDocumentRoute, getDocumentRoute} from '../../lib/routes';
import {FileInput} from '../../components/Inputs/FileInput';
import {useState} from 'react';
import axios from 'axios';

export const CreateDocumentPage = () => {
    const [file, setFile] = useState<HTMLInputElement>();

    let navigate = useNavigate();

    const createDocument = trpc.createDocument.useMutation();

    const formik = useFormik({
        initialValues: {
            title: '',
            documentDate: new Date(),
            customer: '',
            createdDocument: '',
            status: '',
            comment: '',
            organization: ''
        },
        onSubmit: async values => {
            try {
                console.log(values);
                const response = await createDocument.mutateAsync(values);
                const formData = new FormData();
                //@ts-ignore
                formData.append('file', file, `${response.docId}.pdf`);
                const res = await axios.post('http://localhost:8080/uploadFile', formData);
                ShowSuccess('Документ успешно отправлен на согласование');
                navigate(getDocumentRoute(response.docId));
            } catch (e) {
                ShowError(`При сохранении формы произошла ошибка: ${e}`);
            }
        },
        validate: withZodSchema(
            z.object({
                title: z.string().min(1, 'Поле сотрудник должно быть не пустым'),
                customer: z
                    .string()
                    .min(1, 'Поле сотрудник должно быть не пустым')
                    .regex(
                        /^[А-ЯЁ][а-яё]+(?:\s[А-ЯЁ][а-яё]+){2}$/,
                        'Поле сотрудник должно быть заполнено в формате Фамилия Имя Отчество'
                    ),
                documentDate: z.coerce
                    .date({
                        required_error: 'Поле даты обязательно',
                        invalid_type_error: 'Некорректный формат даты'
                    })
                    .max(new Date(), {message: 'Дата не может быть будущей'})
            })
        )
    });

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>Создание нового документа</h1>
                <button onClick={() => navigate(getAllDocumentRoute())} className={styles.cancelButton}>
                    Отмена
                </button>
            </div>
            <form
                onSubmit={e => {
                    e.preventDefault();
                    formik.handleSubmit();
                }}
                className={styles.form}
            >
                <Input title="Заголовок прикрепляемого документа:" formik={formik} fieldName="title" />

                <DateInput title="Дата документа:" formik={formik} fieldName="documentDate" />

                <FIOInput title="Фамилия Имя Отчество заявителя:" formik={formik} fieldName="customer" />

                <SelectInput
                    title="Организация заявителя"
                    formik={formik}
                    fieldName="organization"
                    options={[
                        {value: 'orgId1', text: 'Орг 1'},
                        {value: 'orgId2', text: 'Орг 2'},
                        {value: 'orgId3', text: 'Орг 3'}
                    ]}
                />

                <TextAreaInput
                    title="Введите дополнительные комментарии, которые могут пригодится:"
                    formik={formik}
                    fieldName="comment"
                />

                <FileInput title="Прикрепите скан документа в формате PDF:" setFile={setFile} fieldName="fileInput" />

                <button type="submit">Отправить документ на согласование</button>
            </form>
            {formik.isSubmitting && <CustomLoader />}
        </div>
    );
};
