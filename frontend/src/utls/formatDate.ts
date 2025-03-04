import {isDate} from 'lodash';

export const getFullDate = strDate => {
    console.log(strDate, isDate(strDate));
    try {
        const date = new Date(strDate);
        const day = String(date.getDay()).padStart(2, '0');
        const month = String(date.getMonth()).padStart(2, '0');
        const fullDate = [day, month, date.getFullYear()].join('.');
        return fullDate;
    } catch {}
    return null;
};
