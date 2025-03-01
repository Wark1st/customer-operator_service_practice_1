import { trpc } from "../lib/trpc";
import { createDocumentTrpcRouter } from "./createDocument";
import { getDocumentTRPCRoute } from "./getDocument";
import { getDocumentsTRPCRoute } from "./getDocuments";

export const trpcRouter = trpc.router({
  getDocs: getDocumentsTRPCRoute,
  getDoc: getDocumentTRPCRoute,
  createDocument: createDocumentTrpcRouter,
});

export type TtrpcRouter = typeof trpcRouter;
