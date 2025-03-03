import {Notyf} from 'notyf';

const notyf = new Notyf({duration: 2000});

export const ShowError = text => {
    notyf.error(text);
};

export const ShowSuccess = text => {
    notyf.success(text);
};
