import {Audio} from 'react-loader-spinner';

export const CustomLoader = () => {
    return (
        <div>
            <Audio height="80" width="80" color="blue" ariaLabel="three-dots-loading" />
        </div>
    );
};
