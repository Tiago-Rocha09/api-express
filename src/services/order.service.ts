import { GeneralError } from "../errors/general.error.js";
import { CreateOrderDto } from "../dto/create-order.dto.js";
import { OrderRepository } from "../repositories/order/order.repository.js";
import { UserRequest } from "../types/userRequest.type.js";
import { OrderItemRepository } from "../repositories/orderItem/orderItem.repository.js";
import { OrderHistoryRepository } from "../repositories/orderHistory/orderHistory.repository.js";
import { UpdateOrderStatusDto } from "../dto/update-order-status.dto.js";
import { ProposalRepository } from "../repositories/proposal/proposal.repository.js";
import { AddOrderCommentStatusDto } from "../dto/add-order-comment.dto.js";
import { CommentRepository } from "../repositories/comment/comment.repository.js";
import { Comment } from "../entities/comment.entity.js";
import { Order } from "../entities/order.entity.js";

export class OrderService {
  private orderRepository: OrderRepository;
  private orderItemRepository: OrderItemRepository;
  private orderHistoryRepository: OrderHistoryRepository;
  private proposalRepository: ProposalRepository;
  private commentRepository: CommentRepository;

  constructor(
    orderRepository: OrderRepository,
    orderItemRepository: OrderItemRepository,
    orderHistoryRepository: OrderHistoryRepository,
    proposalRepository: ProposalRepository,
    commentRepository: CommentRepository
  ) {
    this.orderRepository = orderRepository;
    this.orderItemRepository = orderItemRepository;
    this.orderHistoryRepository = orderHistoryRepository;
    this.proposalRepository = proposalRepository;
    this.commentRepository = commentRepository;
  }

  async create(body: CreateOrderDto, user: UserRequest) {
    const orderId = await this.orderRepository.create(body, user.id);
    if (!orderId) {
      throw new GeneralError("Não foi possível salvar o pedido");
    }

    return {
      message: "Cadastro realizado com sucesso",
      order: orderId,
    };
  }

  async list(projectPermissions: number[]) {
    const orders = await this.orderRepository.list(projectPermissions);

    const orderIds = orders.map((order) => order.id);

    const orderItems = await this.orderItemRepository.listByOrderIds(orderIds);

    const orderItemsByOrderId = orderItems.reduce((acc, item) => {
      if (!acc[item.orderId]) {
        acc[item.orderId] = [];
      }
      acc[item.orderId].push(item);
      return acc;
    }, {});

    return orders.map((order) => {
      const items = orderItemsByOrderId[order.id] || [];
      return { ...order, items };
    });
  }

  async findById(id: number) {
    const order = await this.orderRepository.findById(id);

    if (!order) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }
    order.items = await this.orderItemRepository.listByOrderId(order.id);

    order.history = await this.orderHistoryRepository.listByOrderId(order.id);

    order.comments = await this.commentRepository.listByRelatedRegisterId(
      order.id,
      Order.TypeComment
    );

    return order;
  }

  async listProposalsByOrderId(id: number) {
    const order = await this.orderRepository.findById(id);

    if (!order) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }

    order.items = await this.orderItemRepository.listByOrderId(order.id);

    order.proposals = await this.proposalRepository.listByOrderId(order.id);

    order.comments = await this.commentRepository.listByRelatedRegisterId(
      order.id,
      Order.TypeComment
    );

    return order;
  }

  async update(id: number, body: CreateOrderDto, user: UserRequest) {
    const order = await this.orderRepository.findById(id);

    if (!order) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }

    const orderUpdated = await this.orderRepository.update(id, body, user.id);
    return { message: "Pedido atualizado!", order: orderUpdated };
  }

  async delete(orderId: number, user: UserRequest) {
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }

    await this.orderRepository.delete(orderId, user.id);
    return { message: "Pedido deletado" };
  }

  async findByIdForSupplier(id: number) {
    const order = await this.orderRepository.findById(id);
    if (!order) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }
    order.items = await this.orderItemRepository.listByOrderIds([order.id]);

    return order;
  }

  async selectStatus() {
    const status = await this.orderRepository.selectStatus();

    return status;
  }

  async selectPriority() {
    const status = await this.orderRepository.selectPriority();

    return status;
  }

  async updateStatus(
    orderId: number,
    data: UpdateOrderStatusDto,
    user: UserRequest
  ) {
    const checkOrder = await this.orderRepository.findById(orderId);

    if (!checkOrder) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }
    const order = await this.orderRepository.updateStatus(
      orderId,
      data,
      user.id
    );
    if (!order) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }
    order.items = await this.orderItemRepository.listByOrderIds([order.id]);
    order.history = await this.orderHistoryRepository.listByOrderId(order.id);
    order.comments = await this.commentRepository.listByRelatedRegisterId(
      order.id,
      Order.TypeComment
    );

    return order;
  }

  async addComment(
    orderId: number,
    data: AddOrderCommentStatusDto,
    user: UserRequest
  ) {
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }
    const comment = new Comment({
      createdBy: user.id,
      type: Order.TypeComment,
      relatedRegisterId: orderId,
      comment: data.comment,
    });
    await this.commentRepository.create(comment);
    if (!order) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }
    order.items = await this.orderItemRepository.listByOrderIds([order.id]);
    order.history = await this.orderHistoryRepository.listByOrderId(order.id);
    order.comments = await this.commentRepository.listByRelatedRegisterId(
      order.id,
      Order.TypeComment
    );

    return order;
  }
}
