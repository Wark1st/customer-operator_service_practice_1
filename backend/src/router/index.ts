import { trpc } from "../lib/trpc";
import { createDocumentTrpcRoute } from "./createDocument";
import { getDocumentTRPCRoute } from "./getDocument";
import { getDocumentsTRPCRoute } from "./getDocuments";
import { getMeTrpcRoute } from "./getMe";
import { signInTrpcRoute } from "./signIn";
import { signUpTrpcRoute } from "./signUp";

export const trpcRouter = trpc.router({
  getDocs: getDocumentsTRPCRoute,
  getDoc: getDocumentTRPCRoute,
  createDocument: createDocumentTrpcRoute,
  signUp: signUpTrpcRoute,
  signIn: signInTrpcRoute,
  getMe: getMeTrpcRoute
});

export type TtrpcRouter = typeof trpcRouter;
