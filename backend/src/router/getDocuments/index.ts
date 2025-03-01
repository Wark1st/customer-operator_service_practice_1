import { trpc } from "../../lib/trpc";
import { documents } from "../../mockData/documents";

export const getDocumentsTRPCRoute = trpc.procedure.query(() => {
  return documents;
});
