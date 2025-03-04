import {Segment} from '../../components/Segment';
import {useFormik} from 'formik';
import {Input} from '../../components/Inputs/Input/Input';
import {SelectInput} from '../../components/Inputs/SelectInput';
import {z} from 'zod';
import {withZodSchema} from 'formik-validator-zod';
import {trpc} from '../../lib/trpc';
import {CustomLoader} from '../../components/customLoader';
import {ShowError, ShowSuccess} from '../../lib/notify';
import {PasswordInput} from '../../components/Inputs/PasswordInput';
import {FIOInput} from '../../components/Inputs/FIOInput';

export const SignUpPage = () => {
    const signUp = trpc.signUp.useMutation();

    const formik = useFormik({
        initialValues: {
            FIO: '',
            login: '',
            password: '',
            position: ''
        },
        onSubmit: async values => {
            try {
                const {token} = await signUp.mutateAsync(values);
                ShowSuccess('Пользователь успешно зарегистрирован');
                formik.resetForm();
            } catch (e) {
                console.log(e);
                ShowError(`При регистрации пользователя произошла ошибка: ${String(e).split(': ')[1]}`);
            }
        },
        validate: withZodSchema(
            z.object({
                FIO: z
                    .string()
                    .min(1, 'Поле ФИО должно быть не пустым')
                    .regex(
                        /^[А-ЯЁ][а-яё]+(?:\s[А-ЯЁ][а-яё]+){2}$/,
                        'Поле ФИО должно быть заполнено в формате Фамилия Имя Отчество'
                    ),
                login: z.string().min(1, 'Поле ФИО должно быть не пустым'),
                password: z.string().min(1, 'Поле ФИО должно быть не пустым'),
                position: z.string()
            })
        )
    });

    return (
        <Segment title="Регистрация пользователя">
            <form
                onSubmit={e => {
                    e.preventDefault();
                    formik.handleSubmit();
                }}
            >
                <FIOInput title="ФИО" formik={formik} fieldName="FIO" />
                <Input title="Логин" formik={formik} fieldName="login" />

                <PasswordInput title="Пароль" formik={formik} fieldName="password" />

                <SelectInput
                    title="Роль пользователя"
                    formik={formik}
                    fieldName="position"
                    options={[
                        {value: 'OFFICER', text: 'Сотрудник банка'},
                        {value: 'CLIENT', text: 'Сотрудник клиента'}
                    ]}
                />

                <button type="submit">Зарегистрировать пользователя</button>
            </form>
            {formik.isSubmitting && <CustomLoader />}
        </Segment>
    );
};
