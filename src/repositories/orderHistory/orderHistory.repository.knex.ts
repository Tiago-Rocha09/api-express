import { Knex } from "knex";
import { OrderHistoryRepository } from "./orderHistory.repository.js";
import { CreateOrderHistoryDto } from "../../dto/create-order-history.dto.js";
import { OrderHistory } from "../../entities/orderHistory.entity.js";
import { OrderHistoryResponseDto } from "../../dto/order-history-response.dto.js";

export class OrderHistoryRepositoryKnex implements OrderHistoryRepository {
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async create(
    data: CreateOrderHistoryDto,
    trx: Knex.Transaction
  ): Promise<void> {
    try {
      const orderHistory = new OrderHistory({ ...data });

      await trx("historico_pedido").insert(orderHistory.toInsertQuery());
    } catch (error) {
      await trx.rollback();
      console.log(error);

      throw error;
    }
  }

  async listByOrderId(orderId: number): Promise<OrderHistoryResponseDto[]> {
    try {
      const results = await this.connection("historico_pedido")
        .leftJoin("usuarios", "usuarios.id", "=", "historico_pedido.id_usuario")
        .leftJoin(
          "propostas",
          "propostas.id",
          "=",
          "historico_pedido.id_proposta"
        )
        .leftJoin(
          "ordens_de_compra",
          "ordens_de_compra.id",
          "=",
          "historico_pedido.id_ordem_de_compra"
        )
        .leftJoin(
          "fornecedores",
          "fornecedores.id",
          "=",
          "propostas.id_fornecedor"
        )
        .leftJoin(
          "fornecedores as fornecedores_ordem_de_compra",
          "fornecedores_ordem_de_compra.id",
          "=",
          "ordens_de_compra.id_fornecedor"
        )
        .leftJoin(
          "status_pedido",
          "status_pedido.id",
          "=",
          "historico_pedido.id_status"
        )
        .select({
          id: "historico_pedido.id",
          orderId: "historico_pedido.id_pedido",
          type: "historico_pedido.tipo",
          description: "historico_pedido.descricao",
          userId: "historico_pedido.id_usuario",
          userName: "usuarios.nome",
          supplier: this.connection.raw(
            "(CASE WHEN fornecedores.id IS NOT NULL THEN fornecedores.razao_social ELSE fornecedores_ordem_de_compra.razao_social END)"
          ),
          proposalId: "historico_pedido.id_proposta",
          statusId: "historico_pedido.id_status",
          statusDescription: "status_pedido.descricao",
          observation: "historico_pedido.observacao",
          createdAt: "historico_pedido.criado_em",
        })
        .where({
          "historico_pedido.id_pedido": orderId,
        })
        .orderBy("historico_pedido.criado_em", "desc");

      return results;
    } catch (error) {
      console.log(error);

      return [];
    }
  }
}
