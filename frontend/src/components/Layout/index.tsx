import {getAllDocumentRoute, getCreateDocumentRoute} from '../../lib/routes';
import {Link, Outlet} from 'react-router-dom';

export const Layout = () => {
    return (
        <div>
            <p>
                <b>Какой-то текст написан</b>
            </p>
            <ul>
                <li>
                    <Link to={'/'}>Назад</Link>
                </li>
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
        </div>
    );
};
