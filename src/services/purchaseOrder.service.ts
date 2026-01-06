import { GeneralError } from "../errors/general.error.js";
import { OrderRepository } from "../repositories/order/order.repository.js";
import { UserRequest } from "../types/userRequest.type.js";
import { OrderItemRepository } from "../repositories/orderItem/orderItem.repository.js";
import { OrderHistoryRepository } from "../repositories/orderHistory/orderHistory.repository.js";
import { PurchaseOrderRepository } from "../repositories/purchaseOrder/purchaseOrder.repository.js";
import { PaginatedListDto } from "../dto/paginated-list.dto.js";
import { PurchaseOrderItemRepository } from "../repositories/purchaseOrderItem/purchaseOrderItem.repository.js";
import { FileUpload } from "../entities/fileUpload.entity.js";
import { FileUploadRepository } from "../repositories/fileUpload/fileUpload.repository.js";
import { FileUploadGateway } from "../gateway/fileUpload/fileUpload.gateway.js";
import { PurchaseOrder } from "../entities/purchaseOrder.entity.js";
import { AttachFileDto } from "../dto/attach-file.dto.js";

export class PurchaseOrderService {
  private purchaseOrderRepository: PurchaseOrderRepository;
  private orderRepository: OrderRepository;
  private orderItemRepository: OrderItemRepository;
  private purchaseOrderItemRepository: PurchaseOrderItemRepository;
  private orderHistoryRepository: OrderHistoryRepository;
  private fileUploadGateway: FileUploadGateway;
  private fileUploadRepository: FileUploadRepository;

  constructor(
    purchaseOrderRepository: PurchaseOrderRepository,
    orderRepository: OrderRepository,
    orderItemRepository: OrderItemRepository,
    orderHistoryRepository: OrderHistoryRepository,
    purchaseOrderItemRepository: PurchaseOrderItemRepository,
    fileUploadGateway: FileUploadGateway,
    fileUploadRepository: FileUploadRepository
  ) {
    this.purchaseOrderRepository = purchaseOrderRepository;
    this.orderRepository = orderRepository;
    this.orderItemRepository = orderItemRepository;
    this.orderHistoryRepository = orderHistoryRepository;
    this.purchaseOrderItemRepository = purchaseOrderItemRepository;
    this.fileUploadGateway = fileUploadGateway;
    this.fileUploadRepository = fileUploadRepository;
  }

  async create(orderId: number, user: UserRequest) {
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }

    const orderUpdated = await this.purchaseOrderRepository.create(
      orderId,
      user.id
    );

    if (!orderUpdated) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }
    orderUpdated.items = await this.orderItemRepository.listByOrderIds([
      orderUpdated.id,
    ]);
    orderUpdated.history = await this.orderHistoryRepository.listByOrderId(
      order.id
    );
    return { message: "Ordem de compra criada!", order: orderUpdated };
  }

  async list(query: PaginatedListDto) {
    const purchaseOrders = await this.purchaseOrderRepository.list(query);

    const purchaseOrderIds = purchaseOrders.items.map((order) => order.id);

    const orderItems = await this.purchaseOrderItemRepository.listByOrderIds(
      purchaseOrderIds
    );

    const orderItemsByOrderId = orderItems.reduce((acc, item) => {
      if (!acc[item.purchaseOrderId]) {
        acc[item.purchaseOrderId] = [];
      }
      acc[item.purchaseOrderId].push(item);
      return acc;
    }, {});

    return {
      ...purchaseOrders,
      items: await Promise.all(
        purchaseOrders.items.map(async (purchaseOrder) => {
          const items = orderItemsByOrderId[purchaseOrder.id] || [];
          const files =
            (await this.fileUploadRepository.listByRelatedRegisterId(
              purchaseOrder.id,
              PurchaseOrder.TYPE_FILE_UPLOAD
            )) || [];
          return { ...purchaseOrder, items, files };
        })
      ),
    };
  }

  async findById(id: number) {
    const purchaseOrder = await this.purchaseOrderRepository.findById(id);

    if (!purchaseOrder) {
      throw new GeneralError("A ordem de compra não existe ou foi deletada");
    }
    purchaseOrder.items = await this.purchaseOrderItemRepository.listByOrderId(
      purchaseOrder.id
    );

    purchaseOrder.files =
      await this.fileUploadRepository.listByRelatedRegisterId(
        purchaseOrder.id,
        PurchaseOrder.TYPE_FILE_UPLOAD
      );

    return purchaseOrder;
  }

  async attachFile(
    purchaseOrderId: number,
    body: AttachFileDto,
    files: Express.Multer.File[]
  ) {
    const purchaseOrder = await this.purchaseOrderRepository.findById(
      purchaseOrderId
    );

    if (!purchaseOrder) {
      throw new GeneralError("A ordem de compra não existe ou foi deletada");
    }

    if (files?.length) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const proposalFile = new FileUpload({
          name: file.originalname,
          relatedRegisterId: purchaseOrderId,
          type: PurchaseOrder.TYPE_FILE_UPLOAD,
          observation: body.observation || null,
        });

        await this.fileUploadGateway.create(
          file,
          proposalFile.generateFileName()
        );
        await this.fileUploadRepository.create(proposalFile);
      }
    }

    purchaseOrder.items = await this.purchaseOrderItemRepository.listByOrderId(
      purchaseOrder.id
    );

    purchaseOrder.files =
      await this.fileUploadRepository.listByRelatedRegisterId(
        purchaseOrderId,
        PurchaseOrder.TYPE_FILE_UPLOAD
      );

    return purchaseOrder;
  }
}
