import { z } from "zod";
import { trpc } from "../../lib/trpc";
import { zCreateDocumentTrpcValidation } from "./input";

export const createDocumentTrpcRoute = trpc.procedure
  .input(zCreateDocumentTrpcValidation)
  .mutation(async ({ ctx, input }) => {
    try {
      if (!ctx.me) {
        throw new Error("Пользователь не авторизован");
      }
      const document = await ctx.prisma.document.create({
        data: {
          createdDocument: ctx.me?.FIO || "не указано",
          status: "AWAITING SIGNING",
          title: input.title,
          customer: input.customer,
          documentDate: input.documentDate,
          comment: input.comment,
          organization: input.organization,
          operatorComment: "",
        },
      });
      return { docId: document.id };
    } catch (e) {
      throw new Error(`${e}`);
    }
  });
