import { z } from "zod";
import { trpc } from "../../lib/trpc";
import { documents } from "../../mockData/documents";
import { zCreateDocumentTrpcValidation } from "./input";

export const createDocumentTrpcRouter = trpc.procedure
  .input(zCreateDocumentTrpcValidation)
  .mutation(({ input }) => {
    const id = Math.max(...documents.map((item) => item.id)) + 1;
    documents.push({
      id,
      createdDocument: "Петров Петр Петрович",
      status: "AWAITING SIGNING",
      title: input.title,
      customer: input.customer,
      documentDate: String(input.documentDate),
      comment: input.comment,
      organization: input.organization,
    });
    return { docId: id };
  });
