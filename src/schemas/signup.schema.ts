import { z } from "zod";

export const signUpSchema = z.object({
  body: z.object({
    name: z
      .string({
        required_error: "Nome é obrigatório",
      })
      .min(2, "Um nome válido é obrigatório"),
    email: z
      .string({
        required_error: "Email é obrigatório",
      })
      .email("Email inválido"),
    password: z
      .string({
        required_error: "Senha é obrigatório",
      })
      .min(4, "A senha deve conter no mínimo 4 caracteres"),
    roleId: z
      .number({
        required_error: "Função é obrigatório",
        invalid_type_error: "o Id da função deve ser um número",
      })
      .int("A função informada é inválida"),
    projectIds: z
      .array(z.number().int("O Id do projeto deve ser um número inteiro"), {
        required_error: "Os Ids dos projetos são obrigatórios",
        invalid_type_error: "Os Ids dos projetos devem ser um array de números",
      })
  }),
});
