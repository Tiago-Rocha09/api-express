import { connection } from "../db/index.js";
import express from "express";
import multer from "multer";
import { OrderHistoryRepositoryKnex } from "../repositories/orderHistory/orderHistory.repository.knex.js";
import { ProposalItemRepositoryKnex } from "../repositories/proposalItem/proposalItem.repository.knex.js";
import { ProposalRepositoryKnex } from "../repositories/proposal/proposal.repository.knex.js";
import { ProposalService } from "../services/proposal.service.js";
import { ProposalController } from "../controllers/proposal.controller.js";
import {
  createProposalSchema,
  transformData,
} from "../schemas/create-proposal.schema.js";
import { SupplierRepositoryKnex } from "../repositories/supplier/supplier.repository.knex.js";
import { OrderRepositoryKnex } from "../repositories/order/order.repository.knex.js";
import { OrderItemRepositoryKnex } from "../repositories/orderItem/orderItem.repository.knex.js";
import { clientS3 } from "../db/s3.js";
import { FileUploadS3Gateway } from "../gateway/fileUpload/fileUpload.gateway.s3.js";
import { checkAuth } from "../midlewares/auth.js";
import { FileUploadRepositoryKnex } from "../repositories/fileUpload/fileUpload.repository.knex.js";
import { createProposalFromQuoteSchema } from "../schemas/create-proposal-from-quote.schema.js";

const proposalRouter = express.Router();

const upload = multer({ dest: "uploads/" });

const supplierRepository = new SupplierRepositoryKnex(connection);
const orderItemRepository = new OrderItemRepositoryKnex(connection);
const orderHistoryRepository = new OrderHistoryRepositoryKnex(connection);
const orderRepository = new OrderRepositoryKnex(
  connection,
  orderItemRepository,
  orderHistoryRepository
);
const fileUploadGateway = new FileUploadS3Gateway(clientS3);
const proposalItemRepository = new ProposalItemRepositoryKnex(connection);
const proposalFileRepository = new FileUploadRepositoryKnex(connection);
const proposalRepository = new ProposalRepositoryKnex(
  connection,
  proposalItemRepository,
  orderHistoryRepository,
  supplierRepository,
  orderRepository,
  fileUploadGateway,
  proposalFileRepository
);
const proposalService = new ProposalService(
  proposalRepository,
  proposalItemRepository
);
const proposalController = new ProposalController(proposalService);

proposalRouter.post("/", [upload.array("files")], (req, res) => {
  try {
    const transformedData = transformData(req.body);

    createProposalSchema.parse(transformedData);

    return proposalController.create(transformedData, res, req.files);
  } catch (e) {
    console.log(e.errors);

    return res
      .status(400)
      .json({ message: e.errors.map((err) => err.message) });
  }
});

proposalRouter.post("/quote", [upload.array("files")], (req, res) => {
  try {
    const transformedData = transformData(req.body);

    createProposalFromQuoteSchema.parse(transformedData);

    return proposalController.createFromQuote(transformedData, res, req.files);
  } catch (e) {
    console.log(e.errors);

    return res
      .status(400)
      .json({ message: e.errors.map((err) => err.message) });
  }
});

proposalRouter.patch("/accept-item/:proposalItemId", checkAuth(), (req, res) =>
  proposalController.acceptProposalItem(req, res)
);

proposalRouter.patch("/accept/:proposalId", checkAuth(), (req, res) =>
  proposalController.acceptProposal(req, res)
);

proposalRouter.get("/payment-condition/select", (req, res) =>
  proposalController.selectPaymentConditions(req, res)
);
export default proposalRouter;
