import { z } from "zod";
import { trpc } from "../../lib/trpc";
import { isEmpty } from "lodash";

const getFilters = (input: Record<string, any>) => {
  const filters: Record<string, any> = {};
  Object.keys(input).forEach((element) => {
    if (!isEmpty(input[element])) {
      filters[element] = input[element];
    }
  });
  return filters;
};

export const getDocumentsTRPCRoute = trpc.procedure
  .input(
    z.object({
      search: z.union([z.string(), z.undefined()]),
      status: z.union([z.string(), z.undefined()]),
      organization: z.union([z.string(), z.undefined()]),
      documentDate: z.union([z.coerce.date(), z.undefined()]),
      customer: z.union([z.string(), z.undefined()]),
    })
  )
  .query(async ({ ctx, input }) => {
    const { search, ...filters } = input;
    console.log(search, filters);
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
      where: isEmpty(search)
        ? getFilters(input)
        : {
            title: {
              search: input.search,
            },
            ...filters,
          },
      orderBy: {
        createReqAt: "desc",
      },
    });
    return documents;
  });
