import { z } from "zod";
import { trpc } from "../../lib/trpc";
import { documents } from "../../mockData/documents";
import { isEmpty } from "lodash";

export const getDocumentTRPCRoute = trpc.procedure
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
  });
