import { trpc } from "../lib/trpc";
import { getDocumentTRPCRoute } from "./getDocument";
import { getDocumentsTRPCRoute } from "./getDocuments";

export const trpcRouter = trpc.router({
  getDocs: getDocumentsTRPCRoute,
  getDoc: getDocumentTRPCRoute,
});

export type TtrpcRouter = typeof trpcRouter;
