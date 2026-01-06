export const Errors = {
  MISSING_FIELD: "Não recebemos todos os dados da sua requisição",
  EMAIL_ALREADY_REGISTERED: "Já existe uma conta com este email",
  CPF_ALREADY_REGISTERED: "Já existe uma conta com este CPF",
  CPF_ALREADY_REGISTERED_GOOGLE:
    "Já existe uma conta com este CPF. Faça login com o google",
  CPF_ALREADY_REGISTERED_NATIVE:
    "Já existe uma conta com este CPF. Faça login com email e senha",
  SIGNUP_GENERIC_ERROR: "Erro ao salvar o novo login",
  UNABLE_REGISTER_TOKEN: "Não foi possível registrar seu token de acesso",
  INVALID_GOOGLE_TOKEN: "Token de acesso google inválido",
  SIGNIN_GENERIC_ERROR: "Erro ao buscar o login",
  WRONG_PASSWORD: "Usuário/senha incorretos",
  NOT_AUTHENTICATED: "Login expirado ou inválido",
  PAGARME_INVALID_REQUEST: "Não foi possível realizar a requisição",
  PAGARME_UNAUTHORIZED: "Não foi possível identificar o vendedor",
  PAGARME_REQUEST_FAILED: "Não foi possível concluir a requisição",
  PAGARME_INVALID_PARAMETERS:
    "Alguns parâmetros não foram enviados no formato correto",
  PAGARME_TOO_MANY_REDIRECTS: "Não foi possível finalizar a requisição",
  PAGARME_SERVER_ERROR: "Erro interno no gateway de pagamento",
  EVENTS_NOT_FOUND: "Não foi possivel encontrar nenhum evento",
  TICKETS_NOT_FOUND: "Nenhum ingresso disponível",
  SELLERS_NOT_FOUND: "Não foi possivel encontrar nenhum vendedor",
  FAILED_SAVE_PURCHASE: "Não foi possível salvar a compra no momento",
  FAILED_SYNC_PDV: "Não foi possível sincronizar as compras no momento",
  FAILED_CART_UPDATE: "Não foi possivel atualizar os ingressos do carrinho",
  FAILED_ON_LOAD_PAYMENT_METHODS:
    "Não foi possível lisitar as formas de pagamento disponíveis",
  FAILED_FIND_COUPON: "Não foi possível encontrar o cupom",
  FAILED_FIND_SELLERS: "Não foi possível encontrar os vendedores",
  FAILED_CREATE_SELLER: "Não foi possível adicionar o vendedor",
  FAILED_GET_SOLD_TICKETS_NUMBER:
    "Não foi possível verificar a quantidade de ingressos vendidos",
  FAILED_SAVE_COURTESY:
    "Não foi possível salvar os ingressos de cortesia no momento",
  FAILED_UPDATE_IMAGE_BACKGROUND_QRCODE:
    "Não foi possível salvar a nova imagem",
  FAILED_SAVE_QRCODE_SETTINGS:
    "Não foi possível salvar as configurações do qrcode",
  FAILED_SAVE_SETTINGS: "Não foi possível salvar as configurações",
  FAILED_LIST: "Não foi possível listar",
  FAILED_GET_FINANCIAL_SUMMARY: "Não foi possível gerar o resumo financeiro",
  FAILED_SAVE_FINANCIAL_TRANFER:
    "Não foi possível salvar a transferência no momento",

  UNABLE_IDENTIFY_USER: "Não foi possível identificar o usuário",
  UNABLE_UPDATE_STATUS_FLUXO_CADASTRO: "Não foi possível atualizar o status",
  ACCESS_DENIED_USER: "O usuário não tem permissão para acessar essa função",
  UNABLE_GET_ADDRESS_USER: "Não foi possível buscar o endereço do usuário",
  UNABLE_CHECK_PHONE: "Não foi possível verificar se o número possui WhatsApp",
  UNABLE_FIND_COUPON: "Este cupom não é válido ou já esgotou",
  UNABLE_FIND_EVENT_TICKETS:
    "Não foi possivel buscar os ingressos desse evento",
  UNABLE_FIND_EVENT: "Não foi possivel buscar os evento",
  UNABLE_CREATE_EVENT: "Não foi possivel criar o evento no momento",
  UNABLE_UPDATE_EVENT: "Não foi possivel editar o evento no momento",
  UNABLE_SEARCH_EVENTZZ: "Não foi possivel criar o evento no momento",

  UNAVAILABLE_TICKETS:
    "A quantidade de ingressos informada não está mais disponível",

  DIVERGENCE_IN_EVENT_DATA: "Não foi possível finalizar a compra no momento.",

  NOT_ORGANIZER: "O usuário não possui conta de organizador",
  CHECK_IS_ORGANIZER_GENERIC_ERROR:
    "Não foi possível verificar se o usuário já possui conta como organizador",
  TICKET_NOT_FOUND: "Ingresso não encontrado",
  PURCHASE_NOT_FOUND: "Compra não encontrado",
  PURCHASE_TICKETS_NOT_FOUND: "Os ingresso da compra não foram encontrado",
  FAILED_SEND_TICKET: "Não foi possível enviar o ingresso",
  FAILED_SEND_PURCHASE_TICKETS:
    "Não foi possível enviar os ingressos da compra",
  FAILED_SEND_PIX_PAYMENT_INFO:
    "Não foi possível enviar os dados da cobrança pix",

  ACCOUNT_NOT_FOUND: "Não existe uma conta cadastrada com esse email",
  ACCOUNT_NOT_NATIVE:
    "Utilize a opção Entrar com o Google para fazer login com esse email",
  RECOVERY_GENERIC_ERROR: "Erro na solicitação de recuperação de senha",
  RECOVERY_EMAIL_NOT_SENT: "Não foi possível enviar o email de recuperação",
  RECOVERY_CODE_NOT_FOUND:
    "Não foi possível encontrar a solicitação de recuperação para esse usuário",

  //Mensagens do app do organizador
  EVENT_LIST: "Não foi possível buscar a lista de ingressozz",
  PURCHASE_LIST: "Não foi possível buscar a lista de compras",
  FAILED_TICKET_CHECK: "O ingresso não foi encontrado",
  FAILED_CHECK_: "Não foi possível validar o ingresso",
  FAILED_TICKET_UPDATE: "Não foi possível atualizar o ingresso",
  UNABLE_GET_QRCODE: "Não foi possível obter o qrcode",
  UNABLE_FOUND_INSTANCE: "Não foi possível encontrar a instância",
  UNABLE_START_INSTANCE: "Não foi possível iniciar a instância",
  UNABLE_GET_INSTANCE_ID: "Não foi possível obter o id da instância",
  FAILED_CREATE_QUEUE:
    "Não foi possível criar a fila de mensagens da instância",
  FAILED_LOGOUT: "Não foi possível deslogar",

  FAILED_SUBSCRIPTION: "Não foi possível finalizar a inscrição no momento",
  FAILED_CREATE_CUSTOM_PLAN:
    "Não foi possível finalizar a criação do plano customizado no momento",
  FAILED_UPDATE_CUSTOM_PLAN:
    "Não foi possível finalizar a edição do plano customizado no momento",
  PAYMENT_METHOD_UNAVAILABLE:
    "A forma de pagamento escolhida não está disponível para essa assinatura",
  FAILED_GET_PAYMENT_METHOD:
    "Não foi possível buscar as informações para a forma de pagamento escolhida",
  GENERIC_ERROR: "Não foi possível completar a solicitação",
  PROJECT_DENIED_USER: "O usuário não tem permissão para acessar esse projeto",
};
