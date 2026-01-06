import { z } from "zod";

export const addCommentSchema = z.object({
  body: z.object({
    comment: z
      .string({
        message: "O comentário é obrigatório",
      })
      .min(1, "O comentário não pode estar em branco"),
  }),
});
