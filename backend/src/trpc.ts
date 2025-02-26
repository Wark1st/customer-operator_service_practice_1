import {initTRPC} from '@trpc/server';
import {documents} from './mockData/documents';

const trpc = initTRPC.create();

export const trpcRouter = trpc.router({
    getDocs: trpc.procedure.query(() => {
        return documents;
    })
});

export type trpcRouter = typeof trpcRouter;
