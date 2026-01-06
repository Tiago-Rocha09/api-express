function onlyNumbers(value) {
  return value?.replace(/[^0-9]+/g, "");
}

function onlyUnsignedNumbers(_string) {
  return _string?.replace(/[^0-9]+/g, "");
}

function onlyNumbersAndLetters(_string) {
  return _string?.replace(/[^a-zA-Z0-9]+/g, "");
}

function splitNumberFone(value) {
  return { area_code: value?.slice(0, 2), number: value?.slice(3) };
}

function formatDateBr(value) {
  var ano = value.getFullYear();
  var mes = value.getMonth() + 1;
  var dia = value.getDate();
  if (mes < 10) {
    mes = "0" + mes;
  }
  if (dia < 10) {
    dia = "0" + dia;
  }
  var date = dia + "/" + mes + "/" + ano;
  return date;
}

function convertMoney(string) {
  string = Number(string);
  string = string?.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    style: "currency",
    currency: "BRL",
  });
  return string;
}

function formatDecimal(string) {
  string = Number(string);
  string = string?.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    style: "decimal",
  });
  return string;
}

function switchField(fieldDescription = "") {
  let field = "";

  switch (fieldDescription.toLowerCase()) {
    case "empresa":
      field = "companyName";
      break;
    case "cargo":
      field = "position";
      break;
    case "camisa":
      field = "shirtSize";
      break;

    default:
      field = field;
      break;
  }
  return field;
}

function replaceVariables(str, item) {
  var messageTemp = str.replace(
    /\{Nome do participante}|\${(.*?)\}/gi,
    function (variable) {
      switch (variable) {
        case "{Nome do participante}":
          return item?.name?.split(" ")[0] || "";
        default:
          variable = variable.substring(2, variable.length - 1);
          if (item[variable]) {
            return item[variable];
          }
          return "";
      }
    }
  );
  return messageTemp;
}

function replaceRestVariables(str, item) {
  var messageTemp = str.replace(/\{name}|\${(.*?)\}/gi, function (variable) {
    switch (variable) {
      case "{name}":
        return item?.name?.split(" ")[0] || "";
      default:
        variable = variable.substring(2, variable.length - 1);
        if (item[variable]) {
          return item[variable];
        }
        return "";
    }
  });
  return messageTemp;
}

const phoneNumberFormatter = function (number) {
  if (number?.length > 13) {
    return number;
  }
  let formatted = number;

  if (formatted.startsWith("55")) {
    formatted = formatted.substring(2, formatted.length);
  }
  if (formatted.startsWith("+55")) {
    formatted = formatted.substring(3, formatted.length);
  }
  // 2. Remover caracteres que não são números
  formatted = formatted.replace(/\D/g, "");
  // 3. Remover o 9 caso exista
  // if (formatted.length === 11) {
  //   formatted = formatted.substring(0, 2) + formatted.substring(3);
  // }

  // 3. Verificar se o DDD é menor ou igual a 30 e adicionar/remover o 9
  const ddd = formatted.substring(0, 2);
  if (ddd <= 30) {
    // 4. Adicionar o número 9 após o DDD, se necessário
    if (formatted.length === 10) {
      formatted = formatted.substring(0, 2) + "9" + formatted.substring(2);
    }
  } else {
    if (formatted.length === 11) {
      formatted = formatted.substring(0, 2) + formatted.substring(3);
    }
  }
  // 4. Adicionar o código do Brasil (55) caso não exista
  formatted = "55" + formatted;
  // 5. Adicionar @s.whatsapp.net

  return formatted;
};

const phoneNumberFormatterSms = function (number) {
  if (number?.length > 14) {
    return number;
  }
  let formatted = number;

  if (formatted.startsWith("55")) {
    formatted = formatted.substring(2, formatted.length);
  }
  if (formatted.startsWith("+55")) {
    formatted = formatted.substring(3, formatted.length);
  }
  formatted = formatted.replace(/\D/g, "");
  if (formatted.length === 10) {
    formatted = formatted.substring(0, 2) + "9" + formatted.substring(2);
  }
  // 4. Adicionar o código do Brasil (55) caso não exista
  formatted = "55" + formatted;
  // 5. Adicionar @s.whatsapp.net

  return formatted;
};

const phoneNumberFormatterCron = function (number) {
  let formatted = number;

  if (formatted.startsWith("55")) {
    formatted = formatted.substring(2, formatted.length);
  }
  if (formatted.startsWith("+55")) {
    formatted = formatted.substring(3, formatted.length);
  }
  // 2. Remover caracteres que não são números
  formatted = formatted.replace(/\D/g, "");
  // 3. Remover o 9 caso exista
  // if (formatted.length === 11) {
  //   formatted = formatted.substring(0, 2) + formatted.substring(3);
  // }

  // 3. Verificar se o DDD é menor ou igual a 30 e adicionar/remover o 9
  const ddd = formatted.substring(0, 2);
  if (ddd <= 30) {
    // 4. Adicionar o número 9 após o DDD, se necessário
    if (formatted.length === 10) {
      formatted = formatted.substring(0, 2) + "9" + formatted.substring(2);
    }
  } else {
    if (formatted.length === 11) {
      formatted = formatted.substring(0, 2) + formatted.substring(3);
    }
  }

  formatted = "55" + formatted;

  return formatted;
};

function validateCNPJ(cnpj: string): boolean {
  cnpj = cnpj.replace(/[^\d]+/g, "");

  if (cnpj.length !== 14) return false;

  let soma = 0;
  let pesos = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  // Validação do primeiro dígito verificador
  for (let i = 0; i < 12; i++) {
    soma += parseInt(cnpj.charAt(i)) * pesos[i + 1];
  }

  let resto = soma % 11;
  let digito1 = resto < 2 ? 0 : 11 - resto;

  if (digito1 !== parseInt(cnpj.charAt(12))) return false;

  // Validação do segundo dígito verificador
  soma = 0;
  for (let i = 0; i < 13; i++) {
    soma += parseInt(cnpj.charAt(i)) * pesos[i];
  }

  resto = soma % 11;
  let digito2 = resto < 2 ? 0 : 11 - resto;

  if (digito2 !== parseInt(cnpj.charAt(13))) return false;

  return true;
}

function validatePhone(phone: string): boolean {
  if (!phone) {
    return false;
  }
  const onlyNumbers = phone.replace(/\D/g, ""); // Remove todos os caracteres não numéricos
  return onlyNumbers?.length >= 10;
}

export {
  onlyNumbers,
  splitNumberFone,
  formatDateBr,
  convertMoney,
  formatDecimal,
  onlyUnsignedNumbers,
  switchField,
  replaceVariables,
  phoneNumberFormatter,
  replaceRestVariables,
  phoneNumberFormatterSms,
  phoneNumberFormatterCron,
  onlyNumbersAndLetters,
  validateCNPJ,
  validatePhone,
};
