import { z } from "zod";
import { trpc } from "../../lib/trpc";
import { zCreateDocumentTrpcValidation } from "./input";

export const createDocumentTrpcRouter = trpc.procedure
  .input(zCreateDocumentTrpcValidation)
  .mutation(async ({ ctx, input }) => {
    try {
      await ctx.prisma.document.create({
        data: {
          createdDocument: "Петров Петр Петрович",
          status: "AWAITING SIGNING",
          title: input.title,
          customer: input.customer,
          documentDate: input.documentDate,
          comment: input.comment,
          organization: input.organization,
        },
      });
    } catch (e) {
      throw new Error(`${e}`);
    }
    return true;
  });
