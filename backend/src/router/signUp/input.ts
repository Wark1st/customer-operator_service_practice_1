import { z } from "zod";

export const zSignUpTrpcValidation = z.object({
  FIO: z
    .string()
    .min(1, "Поле ФИО должно быть не пустым")
    .regex(
      /^[А-ЯЁ][а-яё]+(?:\s[А-ЯЁ][а-яё]+){2}$/,
      "Поле ФИО должно быть заполнено в формате Фамилия Имя Отчество"
    ),
  login: z.string().min(1),
  password: z.string().min(1),
  position: z.string(),
});
