import { GeneralError } from "../errors/general.error.js";
import { UserRequest } from "../types/userRequest.type.js";
import { CreateQuoteDto } from "../dto/create-quote.dto.js";
import { QuoteRepository } from "../repositories/quote/quote.repository.js";
import { QuoteItemRepository } from "../repositories/quoteItem/quoteIem.repository.js";
import { OrderItemRepository } from "../repositories/orderItem/orderItem.repository.js";

export class QuoteService {
  private quoteRepository: QuoteRepository;
  private quoteItemRepository: QuoteItemRepository;
  private orderItemRepository: OrderItemRepository;

  constructor(
    quoteRepository: QuoteRepository,
    quoteItemRepository: QuoteItemRepository,
    orderItemRepository: OrderItemRepository
  ) {
    this.quoteRepository = quoteRepository;
    this.quoteItemRepository = quoteItemRepository;
    this.orderItemRepository = orderItemRepository;
  }

  async create(body: CreateQuoteDto, user: UserRequest) {
    const orderId = await this.quoteRepository.create(body, user.id);
    if (!orderId) {
      throw new GeneralError("Não foi possível salvar a cotação");
    }

    return {
      message: "Cadastro realizado com sucesso",
      order: orderId,
    };
  }

  async list() {
    const orders = await this.quoteRepository.list();

    return orders;
  }

  async findForNew(projectPermissions: number[]) {
    const quote = await this.quoteRepository.findFullById(projectPermissions);

    if (!quote) {
      throw new GeneralError("Itens não encontrados para nova cotação");
    }
    return quote;
  }

  async findById(id: number, projectPermissions: number[]) {
    const quote = await this.quoteRepository.findFullById(
      projectPermissions,
      id,
    );

    if (!quote) {
      throw new GeneralError("A cotação não existe ou foi deletada");
    }
    return quote;
  }

  async update(quoteId: number, body: CreateQuoteDto, user: UserRequest) {
    const quote = await this.quoteRepository.findById(quoteId);

    if (!quote) {
      throw new GeneralError("O pedido não existe ou foi deletado");
    }

    const quoteUpdated = await this.quoteRepository.update(
      quoteId,
      body,
      user.id
    );
    return { message: "Cotação atualizada!", order: quoteUpdated };
  }

  async delete(quoteId: number, user: UserRequest) {
    const order = await this.quoteRepository.findById(quoteId);

    if (!order) {
      throw new GeneralError("A cotação não existe ou foi deletada");
    }

    await this.quoteRepository.delete(quoteId, user.id);
    return { message: "Cotação deletada" };
  }

  async findByIdForSupplier(quoteId: number) {
    const quote = await this.quoteRepository.findById(quoteId);
    if (!quote) {
      throw new GeneralError("A cotação não existe ou foi deletada");
    }
    const quoteItems = await this.quoteItemRepository.listByQuoteId(quoteId);
    const orderItemIds = quoteItems.map((item) => item.orderItemId);
    const orderItems = await this.orderItemRepository.listByOrderItemIds(
      orderItemIds
    );

    return { quoteId, description: quote.description, items: orderItems };
  }
}
