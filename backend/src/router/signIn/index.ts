import { z } from "zod";
import { trpc } from "../../lib/trpc";
import { getPasswordHash } from "../../utils/getPasswordHash";
import { signJWT } from "../../utils/singJWT";

export const signInTrpcRoute = trpc.procedure
  .input(
    z.object({
      login: z.string().min(1),
      password: z.string().min(1),
    })
  )
  .mutation(async ({ ctx, input }) => {
    const user = await ctx.prisma.user.findFirst({
      where: {
        login: input.login,
        password: getPasswordHash(input.password),
      },
    });
    console.log(user);
    if (!user) {
      throw new Error("Неверный пользователь или пароль");
    }

    const token = signJWT(user?.id);
    return { token };
  });
