import { z } from "zod";
import { trpc } from "../../lib/trpc";

export const getDocumentsTRPCRoute = trpc.procedure
  // .input(
  //   z.object({
  //     status: z.string(),
  //     organization: z.string(),
  //     documentDate: z.coerce.date(),
  //     customer: z.string(),
  //   })
  // )
  .query(async ({ ctx, input }) => {
    const documents = await ctx.prisma.document.findMany({
      select: {
        id: true,
        title: true,
        documentDate: true,
        customer: true,
        createdDocument: true,
        createReqAt: true,
        status: true,
        comment: true,
        organization: true,
      },
      // where: {
      //   status: input.status,
      //   organization: input.organization,
      //   documentDate: input.documentDate,
      //   customer: input.customer,
      // },
      orderBy: {
        createReqAt: "desc",
      },
    });
    return documents;
  });
