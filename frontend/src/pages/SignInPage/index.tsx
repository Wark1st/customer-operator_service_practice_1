import {Segment} from '../../components/Segment';
import {useFormik} from 'formik';
import {Input} from '../../components/Inputs/Input/Input';
import Cookies from 'js-cookie';
import {z} from 'zod';
import {withZodSchema} from 'formik-validator-zod';
import {trpc} from '../../lib/trpc';
import {CustomLoader} from '../../components/customLoader';
import {ShowError} from '../../lib/notify';
import {PasswordInput} from '../../components/Inputs/PasswordInput';
import {useNavigate} from 'react-router-dom';
import {getAllDocumentRoute} from '../../lib/routes';

export const SignInPage = () => {
    const trpcUtils = trpc.useContext();
    const navigate = useNavigate();
    const signIn = trpc.signIn.useMutation();

    const formik = useFormik({
        initialValues: {
            login: '',
            password: ''
        },
        onSubmit: async values => {
            try {
                const {token} = await signIn.mutateAsync(values);
                Cookies.set('token', token, {expires: 99999});
                void trpcUtils.invalidate();
                navigate(getAllDocumentRoute());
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
