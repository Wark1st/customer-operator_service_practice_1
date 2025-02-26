import express from 'express';
import * as trpcExpress from '@trpc/server/adapters/express';
import {trpcRouter} from './trpc';

const expressAPP = express();

expressAPP.use(
    '/trpc',
    trpcExpress.createExpressMiddleware({
        router: trpcRouter
    })
);

expressAPP.listen(8080, () => {
    console.log('Сервер запущен по адресу http://localhost:8080');
});
