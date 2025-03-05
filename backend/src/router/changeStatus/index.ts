import { trpc } from "../../lib/trpc";
import { zChangeStatusTrpcValidation } from "./input";

export const changeStatusTrpcRoute = trpc.procedure
  .input(zChangeStatusTrpcValidation)
  .mutation(async ({ ctx, input }) => {
    const { id, ...docInput } = input;
    if (!ctx.me) {
      throw new Error("UNAUTHORIZED");
    }
    const doc = await ctx.prisma.document.findUnique({
      where: {
        id: id,
      },
    });
    if (!doc) {
      throw new Error("Документ не найден");
    }

    if (doc.status === "SIGNED") {
      throw new Error("Документ подписан, смена статуса невозможна");
    }

    await ctx.prisma.document.update({
      where: {
        id: doc.id,
      },
      data: {
        ...docInput,
      },
    });
    return true;
  });
