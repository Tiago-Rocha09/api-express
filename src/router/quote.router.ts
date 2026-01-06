import { connection } from "../db/index.js";
import express from "express";
import { checkAuth } from "../midlewares/auth.js";
import { validate } from "../midlewares/validate.middleware.js";
import { QuoteController } from "../controllers/quote.controller.js";
import { QuoteService } from "../services/quote.service.js";
import { createQuoteSchema } from "../schemas/create-quote.schema.js";
import { QuoteRepositoryKnex } from "../repositories/quote/quote.repository.knex.js";
import { QuoteItemRepositoryKnex } from "../repositories/quoteItem/quoteItem.repository.knex.js";
import { projectPermissions } from "../midlewares/projectPermission.js";
import { OrderItemRepositoryKnex } from "../repositories/orderItem/orderItem.repository.knex.js";

const quoteRouter = express.Router();

const quoteItemRepository = new QuoteItemRepositoryKnex(connection);
const orderItemRepository = new OrderItemRepositoryKnex(connection);
const quoteRepository = new QuoteRepositoryKnex(
  connection,
  quoteItemRepository,
  orderItemRepository
);

const quoteService = new QuoteService(
  quoteRepository,
  quoteItemRepository,
  orderItemRepository
);
const quoteController = new QuoteController(quoteService);

quoteRouter.post("/", [checkAuth(), validate(createQuoteSchema)], (req, res) =>
  quoteController.create(req, res)
);

quoteRouter.get("/", checkAuth(), (req, res) => quoteController.list(req, res));

quoteRouter.get("/new", [checkAuth(), projectPermissions()], (req, res) =>
  quoteController.findForNew(req, res)
);

quoteRouter.get("/:quoteId", [checkAuth(), projectPermissions()], (req, res) =>
  quoteController.findById(req, res)
);

quoteRouter.put(
  "/:quoteId",
  [checkAuth(), validate(createQuoteSchema)],
  (req, res) => quoteController.update(req, res)
);

quoteRouter.delete("/:quoteId", checkAuth(), (req, res) =>
  quoteController.delete(req, res)
);

quoteRouter.get("/:quoteId/supplier", (req, res) =>
  quoteController.findByIdForSupplier(req, res)
);

// Salvar proposta criada a partir de cotação

export default quoteRouter;
