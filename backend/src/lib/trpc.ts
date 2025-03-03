import * as trpcExpress from "@trpc/server/adapters/express";
import { type Express } from "express";
import { type AppContext } from "./ctx";
import { initTRPC } from "@trpc/server";

export const trpc = initTRPC.context<AppContext>().create();

export const applyTrpcToExpressApp = (
  expressApp: Express,
  appContext: AppContext,
  trpcRouter: any
) => {
  expressApp.use(
    "/trpc",
    trpcExpress.createExpressMiddleware({
      router: trpcRouter,
      createContext: () => appContext,
    })
  );
};
