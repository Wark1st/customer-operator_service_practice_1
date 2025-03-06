import {useNavigate} from 'react-router-dom';
import {getSignInRoute} from '../../lib/routes';

export const ToLoginPage = () => {
    const navigate = useNavigate();
    navigate(getSignInRoute());
    return null;
};
