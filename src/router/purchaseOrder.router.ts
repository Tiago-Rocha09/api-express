import express from "express";
import multer from "multer";
import { connection } from "../db/index.js";
import { checkAuth } from "../midlewares/auth.js";
import { OrderRepositoryKnex } from "../repositories/order/order.repository.knex.js";
import { OrderItemRepositoryKnex } from "../repositories/orderItem/orderItem.repository.knex.js";
import { OrderHistoryRepositoryKnex } from "../repositories/orderHistory/orderHistory.repository.knex.js";
import { PurchaseOrderController } from "../controllers/purchaseOrder.controller.js";
import { PurchaseOrderService } from "../services/purchaseOrder.service.js";
import { PurchaseOrderRepositoryKnex } from "../repositories/purchaseOrder/purchaseOrder.repository.knex.js";
import { ProposalItemRepositoryKnex } from "../repositories/proposalItem/proposalItem.repository.knex.js";
import { PurchaseOrderItemRepositoryKnex } from "../repositories/purchaseOrderItem/purchaseOrderItem.repository.knex.js";
import { attachFileSchema, transformData } from "../schemas/attach-file.schema.js";
import { FileUploadS3Gateway } from "../gateway/fileUpload/fileUpload.gateway.s3.js";
import { clientS3 } from "../db/s3.js";
import { FileUploadRepositoryKnex } from "../repositories/fileUpload/fileUpload.repository.knex.js";

const upload = multer({ dest: "uploads/" });

const purchaseOrderRouter = express.Router();

const orderHistoryRepository = new OrderHistoryRepositoryKnex(connection);
const orderItemRepository = new OrderItemRepositoryKnex(connection);
const proposalItemRepository = new ProposalItemRepositoryKnex(connection);
const fileUploadGateway = new FileUploadS3Gateway(clientS3);
const fileUploadRepository = new FileUploadRepositoryKnex(connection);
const purchaseOrderItemRepository = new PurchaseOrderItemRepositoryKnex(
  connection
);
const orderRepository = new OrderRepositoryKnex(
  connection,
  orderItemRepository,
  orderHistoryRepository
);

const purchaseOrderRepository = new PurchaseOrderRepositoryKnex(
  connection,
  orderHistoryRepository,
  proposalItemRepository,
  purchaseOrderItemRepository,
  orderRepository
);

const purchaseOrderService = new PurchaseOrderService(
  purchaseOrderRepository,
  orderRepository,
  orderItemRepository,
  orderHistoryRepository,
  purchaseOrderItemRepository,
  fileUploadGateway,
  fileUploadRepository
);
const purchaseOrderController = new PurchaseOrderController(
  purchaseOrderService
);

purchaseOrderRouter.post("/:orderId", checkAuth(), (req, res) =>
  purchaseOrderController.create(req, res)
);

purchaseOrderRouter.get("/", checkAuth(), (req, res) =>
  purchaseOrderController.list(req, res)
);

purchaseOrderRouter.get("/:purchaseOrderId", checkAuth(), (req, res) =>
  purchaseOrderController.findById(req, res)
);

purchaseOrderRouter.post(
  "/:purchaseOrderId/file",
  [checkAuth(), upload.array("files")],
  (req, res) => {
    try {
      const transformedData = transformData(req.body);

      attachFileSchema.parse(transformedData);

      purchaseOrderController.attachFile(transformedData, req, res, req.files);
    } catch (e) {
      console.log(e.errors);

      return res
        .status(400)
        .json({ message: e.errors.map((err) => err.message) });
    }
  }
);

export default purchaseOrderRouter;
