// const { genJWT } = require('../util/jwt')
import CryptoJS from "crypto-js";
import { Errors } from "../util/error.js";
import { connection } from "../db/index.js";
import { createToken } from "../util/jwt.js";
import { Success } from "../util/success.js";
import { onlyUnsignedNumbers } from "../util/strings.js";

const ENCRYPT_KEY = process.env.AUTH_ENCRYPT_KEY;

async function hashPassword(password) {
  const keyutf = CryptoJS.enc.Utf8.parse(ENCRYPT_KEY);
  const iv = CryptoJS.enc.Base64.parse(ENCRYPT_KEY);
  let hash = CryptoJS.AES.encrypt(password, keyutf, { iv }).toString();
  return hash;
}

async function signup(req, res) {
  const { email, name, cnpj, responsavel, password, phone, plano } = req.body;

  if (!name || !password || !email || !plano) {
    return res.sendError(Errors.MISSING_FIELD, 400);
  }
  const hash = await hashPassword(password);

  try {
    const result = await connection("users").insert({
      name,
      cnpj: onlyUnsignedNumbers(cnpj) || null,
      responsavel: responsavel || null,
      email,
      phone: onlyUnsignedNumbers(phone) || null,
      password: hash,
      root: 0,
      status: 1,
      plano,
    });

    if (result?.length > 0) {
      return res.json({
        status: 200,
        success: true,
        msg: Success.SIGNUP,
        token: createToken(result[0]),
      });
    } else {
      return res.sendError(Errors.SIGNUP_GENERIC_ERROR, 500);
    }
  } catch (e) {
    return res.sendError(Errors.SIGNUP_GENERIC_ERROR + " " + e, 500);
  }
}

async function updateUser(req, res) {
  const { email, name, cnpj, responsavel, phone, plano } = req.body;
  const { userId } = req.params;
  if (!userId || !name || !email || !plano) {
    return res.sendError(Errors.MISSING_FIELD, 400);
  }

  try {
    await connection("users")
      .where({
        id: userId,
      })
      .update({
        name,
        cnpj: onlyUnsignedNumbers(cnpj) || null,
        responsavel: responsavel || null,
        email,
        phone: onlyUnsignedNumbers(phone) || null,
        plano,
      });
    return res.json({
      success: true,
      msg: "Usuário atualizado",
    });
  } catch (e) {
    console.log({ e });
    return res.sendError("Erro ao atualizar o usuário", 500);
  }
}

async function rootUpdatePassword(req, res) {
  try {
    const { userId: rootUserId } = req;
    const { userId, rootPassword, password } = req.body;

    if (!rootPassword || !password || !userId) {
      return res.sendError(Errors.MISSING_FIELD, 400);
    }
    const hashRoot = await hashPassword(rootPassword);
    const checkRoot = await connection("users").select("id").where({
      id: rootUserId,
      password: hashRoot,
    });

    if (checkRoot?.length > 0) {
      const hash = await hashPassword(password);

      await connection("users")
        .where({
          id: userId,
        })
        .update({
          password: hash,
        });
      return res.json({
        success: true,
        msg: "Senha atualizada",
      });
    } else {
      return res.sendError("Senha do usuário não confere", 400);
    }
  } catch (e) {
    return res.sendError(Errors.SIGNUP_GENERIC_ERROR + " " + e, 500);
  }
}

async function newInstance(req, res) {
  const { name } = req.query;
  let { userId } = req;

  if (!name) {
    return res.sendError(Errors.MISSING_FIELD, 400);
  }

  try {
    const result = await connection("instances").insert({
      name,
      user_id: userId,
    });

    if (result?.length > 0) {
      return res.json({
        status: 200,
        success: true,
        msg: "Instancia Criada",
      });
    } else {
      return res.sendError(Errors.SIGNUP_GENERIC_ERROR, 500);
    }
  } catch (e) {
    console.log(e);
    return res.sendError(Errors.SIGNUP_GENERIC_ERROR + " " + e, 500);
  }
}

export { signup, newInstance, rootUpdatePassword, updateUser };
