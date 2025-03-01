import { initTRPC } from "@trpc/server";
import { type Express } from "express";
import { TtrpcRouter } from "../router";
import * as trpcExpress from "@trpc/server/adapters/express";

export const trpc = initTRPC.create();

export const applyTrpcToExpressApp = (
  expressApp: Express,
  trpcRouter: TtrpcRouter
) => {
  expressApp.use(
    "/trpc",
    trpcExpress.createExpressMiddleware({
      router: trpcRouter,
    })
  );
};
