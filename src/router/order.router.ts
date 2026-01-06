import { connection } from "../db/index.js";
import express from "express";
import { checkAuth } from "../midlewares/auth.js";
import { validate } from "../midlewares/validate.middleware.js";
import { OrderRepositoryKnex } from "../repositories/order/order.repository.knex.js";
import { OrderService } from "../services/order.service.js";
import { OrderController } from "../controllers/order.controller.js";
import { createOrderSchema } from "../schemas/create-order.schema.js";
import { OrderItemRepositoryKnex } from "../repositories/orderItem/orderItem.repository.knex.js";
import { OrderHistoryRepositoryKnex } from "../repositories/orderHistory/orderHistory.repository.knex.js";
import { updateOrderStatusSchema } from "../schemas/update-order-status.schema.js";
import { ProposalRepositoryKnex } from "../repositories/proposal/proposal.repository.knex.js";
import { ProposalItemRepositoryKnex } from "../repositories/proposalItem/proposalItem.repository.knex.js";
import { SupplierRepositoryKnex } from "../repositories/supplier/supplier.repository.knex.js";
import { FileUploadS3Gateway } from "../gateway/fileUpload/fileUpload.gateway.s3.js";
import { FileUploadRepositoryKnex } from "../repositories/fileUpload/fileUpload.repository.knex.js";
import { clientS3 } from "../db/s3.js";
import { addCommentSchema } from "../schemas/add-comment.schema.js";
import { CommentRepositoryKnex } from "../repositories/comment/comment.repository.knex.js";
import { projectPermissions } from "../midlewares/projectPermission.js";

const orderRouter = express.Router();

const orderHistoryRepository = new OrderHistoryRepositoryKnex(connection);
const orderItemRepository = new OrderItemRepositoryKnex(connection);
const proposalItemRepository = new ProposalItemRepositoryKnex(connection);
const supplierRepository = new SupplierRepositoryKnex(connection);
const orderRepository = new OrderRepositoryKnex(
  connection,
  orderItemRepository,
  orderHistoryRepository
);
const fileUploadGateway = new FileUploadS3Gateway(clientS3);
const proposalFileRepository = new FileUploadRepositoryKnex(connection);
const commentRepository = new CommentRepositoryKnex(connection);

const proposalRepository = new ProposalRepositoryKnex(
  connection,
  proposalItemRepository,
  orderHistoryRepository,
  supplierRepository,
  orderRepository,
  fileUploadGateway,
  proposalFileRepository
);
const orderService = new OrderService(
  orderRepository,
  orderItemRepository,
  orderHistoryRepository,
  proposalRepository,
  commentRepository
);
const orderController = new OrderController(orderService);

orderRouter.post("/", [checkAuth(), validate(createOrderSchema)], (req, res) =>
  orderController.create(req, res)
);

orderRouter.get("/", [checkAuth(), projectPermissions()], (req, res) => orderController.list(req, res));

orderRouter.get("/select-status", checkAuth(), (req, res) =>
  orderController.selectStatus(req, res)
);

orderRouter.get("/select-priority", checkAuth(), (req, res) =>
  orderController.selectPriority(req, res)
);

orderRouter.get("/:orderId", checkAuth(), (req, res) =>
  orderController.findById(req, res)
);

orderRouter.get("/:orderId/proposals", checkAuth(), (req, res) =>
  orderController.listProposalsByOrderId(req, res)
);

orderRouter.put(
  "/:orderId",
  [checkAuth(), validate(createOrderSchema)],
  (req, res) => orderController.update(req, res)
);

orderRouter.delete("/:orderId", checkAuth(), (req, res) =>
  orderController.delete(req, res)
);

orderRouter.get("/:orderId/supplier", (req, res) =>
  orderController.findByIdForSupplier(req, res)
);

orderRouter.patch(
  "/:orderId/status",
  [checkAuth(), validate(updateOrderStatusSchema)],
  (req, res) => orderController.updateStatus(req, res)
);

orderRouter.post(
  "/:orderId/comment",
  [checkAuth(), validate(addCommentSchema)],
  (req, res) => orderController.addComment(req, res)
);

export default orderRouter;
