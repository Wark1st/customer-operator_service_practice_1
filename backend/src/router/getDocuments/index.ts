import { trpc } from "../../lib/trpc";

export const getDocumentsTRPCRoute = trpc.procedure.query(async ({ ctx }) => {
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
    orderBy: {
      createReqAt: "desc",
    },
  });
  return documents;
});
