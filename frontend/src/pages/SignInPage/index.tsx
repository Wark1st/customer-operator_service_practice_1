import {Segment} from '../../components/Segment';
import {useFormik} from 'formik';
import {Input} from '../../components/Inputs/Input/Input';
import {z} from 'zod';
import {withZodSchema} from 'formik-validator-zod';
import {trpc} from '../../lib/trpc';
import {CustomLoader} from '../../components/customLoader';
import {ShowError, ShowSuccess} from '../../lib/notify';
import {PasswordInput} from '../../components/Inputs/PasswordInput';

export const SignInPage = () => {
    const createDocument = trpc.signIn.useMutation();

    const formik = useFormik({
        initialValues: {
            login: '',
            password: ''
        },
        onSubmit: async values => {
            try {
                const response = await createDocument.mutateAsync(values);
                ShowSuccess('Вход выполнен успешно');
                formik.resetForm();
            } catch (e) {
                console.log(e);
                ShowError(`${String(e).split(': ')[1]}`);
            }
        },
        validate: withZodSchema(
            z.object({
                login: z.string().min(1),
                password: z.string().min(1)
            })
        )
    });

    return (
        <Segment title="Вход в аккаунт">
            <form
                onSubmit={e => {
                    e.preventDefault();
                    formik.handleSubmit();
                }}
            >
                <Input title="Логин" formik={formik} fieldName="login" />

                <PasswordInput title="Пароль" formik={formik} fieldName="password" />

                <button type="submit">Войти</button>
            </form>
            {formik.isSubmitting && <CustomLoader />}
        </Segment>
    );
};
