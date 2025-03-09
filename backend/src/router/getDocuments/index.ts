import { z } from "zod";
import { trpc } from "../../lib/trpc";
import { isEmpty } from "lodash";
import { POSITIONS } from "../../utils/types";
import { type User } from "@prisma/client";

const getFilters = (input: Record<string, any>) => {
  const filters: Record<string, any> = {};
  Object.keys(input).forEach((element) => {
    if (!isEmpty(input[element])) {
      filters[element] = input[element];
    }
  });
  return filters;
};
//@ts-ignore
const getUserFilter = (me) => {
  if (me.position !== POSITIONS.OFFICER) {
    return { createdDocument: me?.FIO };
  }
  return null;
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
    if (!ctx.me) {
      throw new Error("Пользователь не авторизован");
    }
    const { search, ...filters } = input;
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
        ? {
            ...getUserFilter(ctx.me),
            ...getFilters(input),
          }
        : {
            title: {
              search: input.search,
            },
            ...filters,
            ...getUserFilter(ctx.me),
          },
      orderBy: {
        createReqAt: "desc",
      },
    });
    return documents;
  });
