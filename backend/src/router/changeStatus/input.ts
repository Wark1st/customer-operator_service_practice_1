import { z } from "zod";

export const zChangeStatusTrpcValidation = z.object({
  id: z.string(),
  title: z.string().min(1, "Поле сотрудник должно быть не пустым"),
  customer: z
    .string()
    .min(1, "Поле сотрудник должно быть не пустым")
    .regex(
      /^[А-ЯЁ][а-яё]+(?:\s[А-ЯЁ][а-яё]+){2}$/,
      "Поле сотрудник должно быть заполнено в формате Фамилия Имя Отчество"
    ),
  documentDate: z.coerce
    .date({
      required_error: "Поле даты обязательно",
      invalid_type_error: "Некорректный формат даты",
    })
    .max(new Date(), { message: "Дата не может быть будущей" }),
  comment: z.string(),
  organization: z.string(),
  operatorComment: z.string(),
  createdDocument: z.string(),
  createReqAt: z.coerce.date(),
  status: z.string(),
});
