import { z } from "zod";
import { trpc } from "../../lib/trpc";
import { isNull } from "lodash";

export const getDocumentTRPCRoute = trpc.procedure
  .input(
    z.object({
      docId: z.string(),
    })
  )
  .query(async ({ ctx, input }) => {
    if (!ctx.me) {
      throw new Error("Пользователь не авторизован");
    }
    const document = await ctx.prisma.document.findUnique({
      where: {
        id: input.docId,
      },
    });
    if (isNull(document)) {
      throw new Error(`Документ ${input.docId} не найден`);
    }
    return document;
  });
