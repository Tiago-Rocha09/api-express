import CryptoJS from "crypto-js";
import crypto from "crypto";
import { OAuth2Client } from "google-auth-library";

import { Errors } from "../util/error.js";
import { connection } from "../db/index.js";
import { createToken } from "../util/jwt.js";
import { Success } from "../util/success.js";

const ENCRYPT_KEY = process.env.AUTH_ENCRYPT_KEY;
const CLIENT_ID = process.env.GOOGLE_CLIENTE_ID;

async function hashPassword(password) {
  const keyutf = CryptoJS.enc.Utf8.parse(ENCRYPT_KEY);
  const iv = CryptoJS.enc.Base64.parse(ENCRYPT_KEY);
  let hash = CryptoJS.AES.encrypt(password, keyutf, { iv }).toString();
  return hash;
}

async function createUser(req, res) {
  const { name, email, cnpj, responsavel, contato, indicacao } = req.body;
  let { password } = req.body;

  if (!password || !contato || !responsavel || !cnpj || !email || !name) {
    return res.sendError(Errors.MISSING_FIELD, 400);
  }

  password = await hashPassword(password);
  try {
    const results = await connection("users").insert({
      name,
      email,
      cnpj,
      responsavel,
      phone: contato,
      password,
      root: 0,
      status: 1,
      indicacao,
    });

    if (results?.length > 0) {
      const user = {
        name: name,
        email: email,
        root: 0,
        plano: false,
      };

      return res.json({
        success: true,
        status: 200,
        msg: Success.SIGNIN,
        token: createToken(results[0]),
        user,
      });
    } else {
      return res.sendError(Errors.SIGNIN_GENERIC_ERROR, 500);
    }
  } catch (e) {
    return res.sendError(Errors.SIGNIN_GENERIC_ERROR, 500);
  }
}

async function signin(req, res) {
  const { cpfEmail, organizer } = req.body;
  let { password } = req.body;

  if (!cpfEmail || !password) {
    return res.sendError(Errors.MISSING_FIELD, 400);
  }

  password = await hashPassword(password);
  try {
    const results = await connection("users")
      .select({
        id: "id",
        email: "email",
        name: "name",
        plano: "plano",
        root: "root",
      })
      .whereRaw("(cnpj = ? OR email = ?) AND password = ?", [
        cpfEmail,
        cpfEmail,
        password,
      ]);

    if (results?.length > 0) {
      const user = {
        name: results[0].name,
        email: results[0].email,
        root: results[0].root,
        plano: results[0].plano,
      };
      return res.json({
        success: true,
        status: 200,
        msg: Success.SIGNIN,
        token: createToken(results[0].id),
        user,
      });
    } else {
      return res.json({
        success: false,
        status: 400,
        msg: Errors.WRONG_PASSWORD,
        data: results[0],
      });
    }
  } catch (e) {
    return res.sendError(Errors.SIGNIN_GENERIC_ERROR, 500);
  }
}

async function checkTokenPasswordRecovery(req, res) {
  const { token } = req.query;

  try {
    const result = await checkTokenPasswordRecoveryLocal({ token });
    if (result?.userId) {
      return res.json({
        success: true,
        status: 200,
        msg: Success.RECOVERY_CODE_VALID,
      });
    } else if (result?.error) {
      return res.sendError(Errors.RECOVERY_GENERIC_ERROR, 500);
    } else {
      return res.sendError(Errors.RECOVERY_CODE_NOT_FOUND, 400);
    }
  } catch (e) {
    console.log(e);
    logger.error({
      origin: "eventozz",
      controller: "auth",
      function: "checkTokenPasswordRecovery",
      msg: "Erro controller auth",
      body: req.query,
      error: e,
    });
    return res.sendError(Errors.RECOVERY_GENERIC_ERROR, 500);
  }
}

async function checkTokenPasswordRecoveryLocal({ token }) {
  try {
    const results = await connection("recupera_senha")
      .select({
        id: "id",
        userId: "user_id",
      })
      .where({
        code: token,
      });

    if (results?.length > 0) {
      return {
        userId: results[0].userId,
      };
    } else {
      return false;
    }
  } catch (e) {
    logger.error({
      origin: "eventozz",
      controller: "auth",
      function: "checkTokenPasswordRecoveryLocal",
      msg: "Erro controller auth",
      body: { token },
      error: e,
    });
    return {
      error: true,
    };
  }
}

async function updatePassword(req, res) {
  let { token, password } = req.body;

  if (!token || !password) {
    return res.sendError(Errors.MISSING_FIELD, 400);
  }

  try {
    password = await hashPassword(password);
    const result = await checkTokenPasswordRecoveryLocal({ token });
    if (result?.userId) {
      await connection("usuarios")
        .where({
          id: result.userId,
        })
        .update({
          password: password,
        });

      await connection("recupera_senha")
        .where({
          code: token,
        })
        .del();

      return res.json({
        success: true,
        status: 200,
        msg: Success.RECOVERY_PASSWORD_COMPLETED,
      });
    } else if (result?.error) {
      return res.sendError(Errors.RECOVERY_GENERIC_ERROR, 500);
    } else {
      return res.sendError(Errors.RECOVERY_CODE_NOT_FOUND, 400);
    }
  } catch (e) {
    logger.error({
      origin: "eventozz",
      controller: "auth",
      function: "updatePassword",
      msg: "Erro controller auth",
      body: req.body,
      error: e,
    });
    return {
      error: true,
    };
  }
}

export { signin, createUser, checkTokenPasswordRecovery, updatePassword };
