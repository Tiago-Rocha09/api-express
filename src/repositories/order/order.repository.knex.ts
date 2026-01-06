import { Knex } from "knex";
import { OrderRepository } from "./order.repository.js";
import { CreateOrderDto } from "dto/create-order.dto.js";
import { Order } from "../../entities/order.entity.js";
import { OrderItemRepository } from "../orderItem/orderItem.repository.js";
import { OrderResponseDto } from "../../dto/order-response.dto.js";
import { OrderHistoryRepository } from "../orderHistory/orderHistory.repository.js";
import { OrderHistory } from "../../entities/orderHistory.entity.js";
import { SelectOptionDto } from "../../dto/select-option.dto.js";
import { OrderStatus } from "../../entities/orderStatus.entity.js";
import { UpdateOrderStatusDto } from "../../dto/update-order-status.dto.js";
import { OrderStatusResponseDto } from "../../dto/order-status-response.dto.js";
import { GeneralError } from "../../errors/general.error.js";
import { OrderPriority } from "../../entities/orderPriority.entity.js";

export class OrderRepositoryKnex implements OrderRepository {
  private connection: Knex;
  private orderItemRepository: OrderItemRepository;
  private orderHistoryRepository: OrderHistoryRepository;

  constructor(
    connection: Knex,
    orderItemRepository: OrderItemRepository,
    orderHistoryRepository: OrderHistoryRepository
  ) {
    this.connection = connection;
    this.orderItemRepository = orderItemRepository;
    this.orderHistoryRepository = orderHistoryRepository;
  }

  async create(data: CreateOrderDto, userId: number): Promise<Order["id"]> {
    const trx = await this.connection.transaction();
    try {
      const order = new Order({ ...data, status: Order.StatusOrderCreated });

      const result = await trx("pedidos").insert(order.toInsertQuery());
      order.id = result[0];

      for (let i = 0; i < data.items.length; i++) {
        const item = data.items[i];
        await this.orderItemRepository.create(item, order.id, trx);
      }

      await this.orderHistoryRepository.create(
        {
          description: "Pedido criado",
          orderId: order.id,
          type: OrderHistory.HistoryTypes.CREATED,
          userId,
        },
        trx
      );

      await this.orderHistoryRepository.create(
        {
          description: "Status atualizado",
          type: OrderHistory.HistoryTypes.STATUS_UPDATED,
          orderId: order.id,
          userId,
          statusId: Order.StatusOrderCreated,
        },
        trx
      );

      await trx.commit();
      return order.id;
    } catch (error) {
      await trx.rollback();
      console.log(error);

      return null;
    }
  }

  async list(projectPermissions: number[]): Promise<OrderResponseDto[]> {
    try {
      const result = await this.connection("pedidos")
        .join("projetos", "projetos.id", "=", "pedidos.id_projeto")
        .leftJoin("status_pedido", "status_pedido.id", "=", "pedidos.id_status")
        .leftJoin(
          "prioridade_pedido",
          "prioridade_pedido.id",
          "=",
          "pedidos.id_prioridade"
        )
        .select({
          id: "pedidos.id",
          projectId: "projetos.id",
          projectName: "projetos.nome",
          date: "pedidos.data",
          processNumber: "pedidos.numero_do_processo",
          observation: "pedidos.observacao",
          statusId: "status_pedido.id",
          statusName: "status_pedido.descricao",
          priorityId: "prioridade_pedido.id",
          priorityName: "prioridade_pedido.descricao",
          createdAt: "pedidos.criado_em",
        })
        .whereNull("pedidos.deletado_em")
        .whereIn("projetos.id", projectPermissions)
        .orderBy("numero_do_processo");

      return result;
    } catch (error) {
      console.log(error);

      return [];
    }
  }

  async findById(orderId: number): Promise<OrderResponseDto> {
    try {
      const result = await this.connection("pedidos")
        .join("projetos", "projetos.id", "=", "pedidos.id_projeto")
        .leftJoin("status_pedido", "status_pedido.id", "=", "pedidos.id_status")
        .leftJoin(
          "prioridade_pedido",
          "prioridade_pedido.id",
          "=",
          "pedidos.id_prioridade"
        )
        .select({
          id: "pedidos.id",
          projectId: "projetos.id",
          projectName: "projetos.nome",
          date: "pedidos.data",
          processNumber: "pedidos.numero_do_processo",
          observation: "pedidos.observacao",
          statusId: "status_pedido.id",
          statusName: "status_pedido.descricao",
          priorityId: "prioridade_pedido.id",
          priorityName: "prioridade_pedido.descricao",
          createdAt: "pedidos.criado_em",
        })
        .where({ "pedidos.id": orderId })
        .whereNull("pedidos.deletado_em")
        .first();

      return result;
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async update(
    orderId: number,
    data: CreateOrderDto,
    userId: number
  ): Promise<Order["id"]> {
    const trx = await this.connection.transaction();
    try {
      const order = new Order({ id: orderId, ...data });
      console.log(order.toUpdateQuery());
      await trx("pedidos")
        .where({
          id: orderId,
        })
        .update(order.toUpdateQuery());

      const currentOrderItems = await this.orderItemRepository.listByOrderId(
        orderId
      );

      const newOrderItemsIds = data.items?.map((item) => item.id) ?? [];
      const currentOrderItemsIds =
        currentOrderItems.map((item) => item.id) ?? [];

      const deletedOrderItems = currentOrderItemsIds.filter(
        (item) => newOrderItemsIds.indexOf(item) === -1
      );

      if (deletedOrderItems.length) {
        await this.orderItemRepository.bulkDelete(
          deletedOrderItems,
          trx,
          userId
        );
      }

      for (let i = 0; i < data.items.length; i++) {
        const item = data.items[i];
        await this.orderItemRepository.updateOrderItems(item, order.id, trx);
      }

      await this.orderHistoryRepository.create(
        {
          description: "Pedido atualizado",
          orderId: order.id,
          type: OrderHistory.HistoryTypes.UPDATED,
          userId,
        },
        trx
      );

      await trx.commit();
      return order.id;
    } catch (error) {
      await trx.rollback();
      console.log(error);

      throw null;
    }
  }

  async delete(orderId: number, userId: number): Promise<void> {
    const trx = await this.connection.transaction();
    try {
      const time = new Date();
      await trx("pedidos")
        .where({
          id: orderId,
        })
        .update({
          deletado_em: time,
          deletado_por: userId,
        });

      await this.orderHistoryRepository.create(
        {
          description: "Pedido Deletado",
          orderId,
          type: OrderHistory.HistoryTypes.DELETED,
          userId,
        },
        trx
      );
      await trx.commit();
    } catch (error) {
      await trx.rollback();
      console.log(error);

      return null;
    }
  }

  async selectStatus(): Promise<SelectOptionDto[]> {
    try {
      const result = await this.connection("status_pedido")
        .select({
          id: "id",
          description: "descricao",
        })
        .where({ ativo: 1 })
        .whereNull("deletado_em");

      return result.map((item) => new OrderStatus(item).toSelectJson());
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async selectPriority(): Promise<SelectOptionDto[]> {
    try {
      const result = await this.connection("prioridade_pedido")
        .select({
          id: "id",
          description: "descricao",
          priority: "prioridade",
        })
        .where({ ativo: 1 })
        .whereNull("deletado_em")
        .orderBy("prioridade");

      return result.map((item) => new OrderPriority(item).toSelectJson());
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async findStatusById(statusId: number): Promise<OrderStatusResponseDto> {
    try {
      const result = await this.connection("status_pedido")
        .select({
          id: "id",
          description: "descricao",
          active: "ativo",
        })
        .where({ id: statusId })
        .whereNull("deletado_em")
        .first();

      return result;
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async updateStatus(
    orderId: number,
    data: UpdateOrderStatusDto,
    userId: number
  ): Promise<OrderResponseDto> {
    const trx = await this.connection.transaction();
    try {
      const status = await this.findStatusById(data.statusId);

      if (!status) {
        throw new GeneralError("O status não existe ou foi deletado");
      }

      await trx("pedidos")
        .where({
          id: orderId,
        })
        .update({
          id_status: data.statusId,
        });

      await this.orderHistoryRepository.create(
        {
          description: "Status atualizado",
          type: OrderHistory.HistoryTypes.STATUS_UPDATED,
          orderId,
          userId,
          statusId: data.statusId,
          observation: data.observation,
        },
        trx
      );

      const orderOpdated = await this.findById(orderId);
      await trx.commit();
      return orderOpdated;
    } catch (error) {
      await trx.rollback();
      console.log(error);

      throw error;
    }
  }
}
