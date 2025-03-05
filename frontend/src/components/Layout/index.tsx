import {
    getAllDocumentRoute,
    getCreateDocumentRoute,
    getSignInRoute,
    getSignOutRoute,
    getSignUpRoute
} from '../../lib/routes';
import {Link, Outlet, useNavigate} from 'react-router-dom';
import {CustomLoader} from '../customLoader';
import {trpc} from '../../lib/trpc';
import styles from './index.module.scss';
import {POSITIONS} from '../../lib/enums';

export const Layout = () => {
    const {data, isLoading, isFetching, isError} = trpc.getMe.useQuery();
    const navigate = useNavigate();
    return (
        <div>
            <div className={styles.topBar}>
                <div className={styles.leftSection}>
                    <Link to={getAllDocumentRoute()} className={styles.navLink}>
                        Все документы
                    </Link>
                    {isLoading || isFetching || isError
                        ? null
                        : data.me &&
                          data.me.position !== POSITIONS.OFFICER && (
                              <Link to={getCreateDocumentRoute()} className={styles.navLink}>
                                  Создать документ
                              </Link>
                          )}
                </div>

                <div className={styles.rightSection}>
                    {isLoading || isFetching || isError ? null : data.me ? (
                        <div className={styles.authGroup}>
                            <span className={styles.userLogin}>{data.me.FIO || data.me.login}</span>
                            <button onClick={() => navigate(getSignOutRoute())} className={styles.logoutButton}>
                                Выйти
                            </button>
                        </div>
                    ) : (
                        <button onClick={() => navigate(getSignInRoute())} className={styles.loginButton}>
                            Войти в аккаунт
                        </button>
                    )}
                </div>
            </div>
            <div>
                <Outlet />
            </div>
        </div>
    );
};
// return (
//     <div>
//         <p>
//             <b>Какой-то текст написан</b>
//         </p>
//         <ul>
//             {isLoading || isFetching || isError ? null : data.me ? (
//                 <>
//                     <li>
//                         <Link to={getSignOutRoute()}>Log Out ({data.me.login})</Link>
//                     </li>
//                 </>
//             ) : (
//                 <>
//                     <li>
//                         <Link to={getSignUpRoute()}>Sign Up</Link>
//                     </li>
//                     <li>
//                         <Link to={getSignInRoute()}>Sign In</Link>
//                     </li>
//                 </>
//             )}
//         </ul>
//         <hr />
//         <table>
//             <tr>
//                 <td>
//                     <ul>
//                         <li>
//                             <Link to={getAllDocumentRoute()}>Все документы</Link>
//                         </li>
//                         <li>
//                             <Link to={getCreateDocumentRoute()}>Создать документ</Link>
//                         </li>
//                     </ul>
//                 </td>
//                 <td>
//                     <div>
//                         <Outlet />
//                     </div>
//                 </td>
//             </tr>
//         </table>
//         {isLoading && <CustomLoader />}
//     </div>
// );
