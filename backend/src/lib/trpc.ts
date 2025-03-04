import * as trpcExpress from "@trpc/server/adapters/express";
import { type Express } from "express";
import { type AppContext } from "./ctx";
import { type inferAsyncReturnType, initTRPC } from "@trpc/server";
import { TExpressRequest } from "../utils/types";

const getCreateTrpcContext =
  (appContext: AppContext) =>
  ({ req }: trpcExpress.CreateExpressContextOptions) => ({
    ...appContext,
    me: (req as TExpressRequest).user || null,
  });

type TrpcContext = inferAsyncReturnType<
  ReturnType<typeof getCreateTrpcContext>
>;

export const trpc = initTRPC.context<TrpcContext>().create();

export const applyTrpcToExpressApp = (
  expressApp: Express,
  appContext: AppContext,
  trpcRouter: any
) => {
  expressApp.use(
    "/trpc",
    trpcExpress.createExpressMiddleware({
      router: trpcRouter,
      createContext: getCreateTrpcContext(appContext),
    })
  );
};
