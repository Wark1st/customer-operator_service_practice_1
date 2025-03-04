import { trpc } from "../../lib/trpc";
import { getPasswordHash } from "../../utils/getPasswordHash";
import { signJWT } from "../../utils/singJWT";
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
    const user = await ctx.prisma.user.create({
      data: {
        FIO: input.FIO,
        login: input.login,
        password: getPasswordHash(input.password),
        position: input.position,
      },
    });

    const token = signJWT(user.id);
    return token;
  });
