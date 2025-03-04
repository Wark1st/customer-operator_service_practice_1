import {
    getAllDocumentRoute,
    getCreateDocumentRoute,
    getSignInRoute,
    getSignOutRoute,
    getSignUpRoute
} from '../../lib/routes';
import {Link, Outlet} from 'react-router-dom';
import {CustomLoader} from '../customLoader';
import {trpc} from '../../lib/trpc';

export const Layout = () => {
    const {data, isLoading, isFetching, isError} = trpc.getMe.useQuery();
    return (
        <div>
            <p>
                <b>Какой-то текст написан</b>
            </p>
            <ul>
                {isLoading || isFetching || isError ? null : data.me ? (
                    <>
                        <li>
                            <Link to={getSignOutRoute()}>Log Out ({data.me.login})</Link>
                        </li>
                    </>
                ) : (
                    <>
                        <li>
                            <Link to={getSignUpRoute()}>Sign Up</Link>
                        </li>
                        <li>
                            <Link to={getSignInRoute()}>Sign In</Link>
                        </li>
                    </>
                )}
            </ul>
            <hr />
            <table>
                <tr>
                    <td>
                        <ul>
                            <li>
                                <Link to={getAllDocumentRoute()}>Все документы</Link>
                            </li>
                            <li>
                                <Link to={getCreateDocumentRoute()}>Создать документ</Link>
                            </li>
                        </ul>
                    </td>
                    <td>
                        <div>
                            <Outlet />
                        </div>
                    </td>
                </tr>
            </table>
            {isLoading && <CustomLoader />}
        </div>
    );
};
