import { trpc } from "../../lib/trpc";
import { getPasswordHash } from "../../utils/getPasswordHash";
import { zSignUpTrpcValidation } from "./input";

export const signUpTrpcRoute = trpc.procedure
  .input(zSignUpTrpcValidation)
  .mutation(async ({ ctx, input }) => {
    const exUser = await ctx.prisma.user.findUnique({
      where: {
        login: input.login,
      },
    });
    if (exUser) {
      throw new Error("Пользователь с таким логином уже заведен");
    }
    await ctx.prisma.user.create({
      data: {
        login: input.login,
        password: getPasswordHash(input.password),
        position: input.position,
      },
    });
  });
