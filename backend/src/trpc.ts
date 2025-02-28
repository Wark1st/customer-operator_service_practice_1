import { initTRPC } from "@trpc/server";
import { documents } from "./mockData/documents";
import { z } from "zod";
import { isEmpty } from "lodash";

const trpc = initTRPC.create();

export const trpcRouter = trpc.router({
  getDocs: trpc.procedure.query(() => {
    return documents;
  }),

  getDoc: trpc.procedure
    .input(
      z.object({
        docId: z.string(),
      })
    )
    .query(({ input }) => {
      const document = documents.filter((doc) => doc.id == Number(input.docId));
      if (isEmpty(document)) {
        throw new Error(`Документ ${input.docId} не найден`);
      }
      return document;
    }),
});

export type trpcRouter = typeof trpcRouter;
