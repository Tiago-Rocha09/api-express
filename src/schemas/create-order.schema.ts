import { z } from "zod";
import { orderItemSchema } from "./order-item.schema.js";

export const createOrderSchema = z.object({
  body: z.object({
    projectId: z
      .number({
        required_error: "Projeto é obrigatório",
        invalid_type_error: "o Id do Projeto deve ser um número",
      })
      .int("O projeto informado é inválido"),
    priorityId: z
      .number({
        required_error: "Prioridade do pedido é obrigatório",
        invalid_type_error: "A prioridade do pedido deve ser um número",
      })
      .int("Prioridade do pedido é inválida"),
    date: z.coerce.date({
      message: "Data da proposta é obrigatória",
      errorMap: (issue, { defaultError }) => ({
        message:
          issue.code === "invalid_date"
            ? "Data da proposta inválida"
            : defaultError,
      }),
    }),
    processNumber: z.string({
      message: "Nùmero do processo é obrigatório",
    }),
    observation: z
      .string({
        message: "A observação deve ser um texto",
      })
      .optional(),

    items: z
      .array(orderItemSchema, {
        required_error: "Os itens do pedido são obrigatórios",
      })
      .nonempty("A lista de items não pode estar vazia"),
  }),
});
