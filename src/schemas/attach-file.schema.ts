import { z } from "zod";

export const attachFileSchema = z.object({
  observation: z
    .string({
      message: "Observação deve ser um texto ou em branco",
    })
    .optional(),
});

export const transformData = (body) => {
  return {
    ...body,
  };
};
