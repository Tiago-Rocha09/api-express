import { z } from "zod";
import { validateCNPJ, validatePhone } from "../util/strings.js";
import { proposalItemFromQuoteSchema } from "./proposal-item-from-quote.schema.js";

export const createProposalFromQuoteSchema = z.object({
  quoteId: z
    .string({
      required_error: "O número da cotação é obrigatória",
    })
    .transform((val) => parseInt(val, 10)),
  paymentConditionId: z
    .string({
      required_error: "A condição de pagamento é obrigatória",
    })
    .transform((val) => parseInt(val, 10)),
  cnpj: z
    .string({
      required_error: "CNPJ é obrigatório",
      invalid_type_error: "CNPJ deve ser uma string",
    })
    .refine((cnpj) => validateCNPJ(cnpj), {
      message: "CNPJ inválido",
    }),
  companyName: z
    .string({
      required_error: "Razão social é obrigatória",
    })
    .min(2, "Uma razão social válida é obrigatória"),
  email: z
    .string({
      required_error: "Email é obrigatório",
    })
    .email("Email inválido"),
  phone: z
    .string({
      required_error: "Telefone é obrigatório",
    })
    .refine((telefone) => validatePhone(telefone), {
      message: "Telefone inválido",
    }),
  items: z
    .array(proposalItemFromQuoteSchema, {
      required_error: "Os itens da proposta são obrigatórios",
    })
    .nonempty("A lista de items não pode estar vazia"),
});

export const transformData = (body) => {
  const transformedItems = [];
  let i = 0;
  while (`items[${i}].orderItemId` in body) {
    transformedItems.push({
      orderItemId: body[`items[${i}].orderItemId`],
      unitPrice: body[`items[${i}].unitPrice`],
      quantity: body[`items[${i}].quantity`],
      orderId: body[`items[${i}].orderId`],
    });
    delete body[`items[${i}].orderItemId`];
    delete body[`items[${i}].unitPrice`];
    delete body[`items[${i}].quantity`];
    delete body[`items[${i}].orderId`];
    i++;
  }

  return {
    ...body,
    orderId: body.orderId,
    items: transformedItems,
  };
};
