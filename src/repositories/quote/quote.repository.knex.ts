import { Knex } from "knex";
import { QuoteRepository } from "./quote.repository.js";
import { Order } from "../../entities/order.entity.js";
import { CreateQuoteDto } from "../../dto/create-quote.dto.js";
import { Quote } from "../../entities/quote.entity.js";
import { QuoteItemRepository } from "../../repositories/quoteItem/quoteIem.repository.js";
import { QuoteResponseDto } from "../../dto/quote-response.dto.js";
import { OrderItemRepository } from "../../repositories/orderItem/orderItem.repository.js";
import { OrderResponseDto } from "../../dto/order-response.dto.js";

export class QuoteRepositoryKnex implements QuoteRepository {
  private connection: Knex;
  private quoteItemRepository: QuoteItemRepository;
  private orderItemRepository: OrderItemRepository;

  constructor(
    connection: Knex,
    quoteItemRepository: QuoteItemRepository,
    orderItemRepository: OrderItemRepository
  ) {
    this.connection = connection;
    this.quoteItemRepository = quoteItemRepository;
    this.orderItemRepository = orderItemRepository;
  }

  async create(data: CreateQuoteDto, userId: number): Promise<Quote["id"]> {
    const trx = await this.connection.transaction();
    try {
      const quote = new Quote({ description: data.description });

      const result = await trx("cotacoes").insert(quote.toInsertQuery());
      quote.id = result[0];

      for (let i = 0; i < data.items.length; i++) {
        const item = data.items[i];
        await this.quoteItemRepository.create(item, quote.id, trx);
      }

      await trx.commit();
      return quote.id;
    } catch (error) {
      await trx.rollback();
      console.log(error);

      return null;
    }
  }

  async list(): Promise<QuoteResponseDto[]> {
    try {
      const result = await this.connection("cotacoes")
        .select({
          id: "cotacoes.id",
          description: "cotacoes.descricao",
          createdAt: "cotacoes.criado_em",
          itemsCount: this.connection.raw(
            "(SELECT COUNT(*) FROM itens_cotacao WHERE itens_cotacao.id_cotacao = cotacoes.id AND itens_cotacao.deletado_em IS NULL)"
          ),
        })
        .whereNull("cotacoes.deletado_em")
        .orderBy("id");

      return result;
    } catch (error) {
      console.log(error);

      return [];
    }
  }

  async findFullById(
    projectPermissions: number[],
    quoteId?: number
  ): Promise<OrderResponseDto[]> {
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
        .whereIn("pedidos.id_status", Order.StatusAvailableToQuote)
        .orderBy("numero_do_processo");

      const orderIds = result.map((order) => order.id);

      const orderItems = await this.orderItemRepository.listByOrderIds(
        orderIds
      );

      const orderItemsByOrderId = orderItems.reduce((acc, item) => {
        if (!acc[item.orderId]) {
          acc[item.orderId] = [];
        }
        acc[item.orderId].push(item);
        return acc;
      }, {});

      const quoteItems = !!quoteId
        ? await this.quoteItemRepository.listByQuoteId(quoteId)
        : [];
      const quoteItemsIds = quoteItems.map((item) => item.orderItemId);

      const orders = result.map((order) => {
        const items = orderItemsByOrderId[order.id] || [];

        const itemsMarked = items.map((item) => ({
          ...item,
          selected: !!quoteItemsIds.includes(item.id),
        }));

        return { ...order, items: itemsMarked };
      });

      return orders;
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async findById(quoteId: number): Promise<any> {
    try {
      const result = await this.connection("cotacoes")
        .select({
          id: "cotacoes.id",
          description: "cotacoes.descricao",
          createdAt: "cotacoes.criado_em",
        })
        .where("id", quoteId)
        .whereNull("cotacoes.deletado_em")
        .first();

      return new Quote(result).toJson();
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async update(
    quoteId: number,
    data: CreateQuoteDto,
    userId: number
  ): Promise<Order["id"]> {
    const trx = await this.connection.transaction();
    try {
      const quote = new Quote({ id: quoteId, description: data.description });

      await trx("cotacoes")
        .update(quote.toInsertQuery())
        .where({ id: quoteId });

      const currentOrderItems = await this.quoteItemRepository.listByQuoteId(
        quoteId
      );

      const newOrderItemsIds = data.items ?? [];
      const currentOrderItemsIds =
        currentOrderItems.map((item) => item.orderItemId) ?? [];

      const deletedOrderItems = currentOrderItemsIds.filter(
        (item) => newOrderItemsIds.indexOf(item) === -1
      );

      const orderItemsToCreate = newOrderItemsIds.filter(
        (item) => currentOrderItemsIds.indexOf(item) === -1
      );

      console.log({ deletedOrderItems });

      if (deletedOrderItems.length) {
        await this.quoteItemRepository.bulkDelete(
          deletedOrderItems,
          quoteId,
          trx,
          userId
        );
      }

      for (let i = 0; i < orderItemsToCreate.length; i++) {
        const item = orderItemsToCreate[i];
        await this.quoteItemRepository.create(item, quoteId, trx);
      }

      await trx.commit();
      return quote.id;
    } catch (error) {
      await trx.rollback();
      console.log(error);

      throw null;
    }
  }

  async delete(quoteId: number, userId: number): Promise<void> {
    const trx = await this.connection.transaction();
    try {
      const time = new Date();
      await trx("cotacoes")
        .where({
          id: quoteId,
        })
        .update({
          deletado_em: time,
          deletado_por: userId,
        });

      await trx.commit();
    } catch (error) {
      await trx.rollback();
      console.log(error);

      return null;
    }
  }
}
