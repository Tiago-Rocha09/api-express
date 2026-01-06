import { z } from "zod";

export const supplierSchema = z.object({
  cnpj: z.string({ required_error: "CNPJ é obrigatório" }),
  companyName: z.string({ required_error: "Nome da empresa é obrigatório" }),
  email: z
    .string({ required_error: "Email é obrigatório" })
    .email("O email enviado é inválido"),
  phone: z
    .string({ required_error: "Telefone é obrigatório" })
    .min(10, "Envie o número de telefone completo e com DDD"),
});
