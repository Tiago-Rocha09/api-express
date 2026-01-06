import { Errors } from "../util/error.js";
import { checkToken } from "../util/jwt.js";

function checkAuth() {
  return async function (req, res, next) {
    try {
      const { authorization } = req.headers;
      if (!authorization) return res.sendError(Errors.NOT_AUTHENTICATED, 401);

      const token = authorization?.split(" ")[1];
      const { userId } = checkToken(token);
      res.set("user-id", userId);
      if (userId) {
        req.user = { id: Number(userId) };
        next();
      } else {
        return res.sendError(Errors.NOT_AUTHENTICATED, 401);
      }
    } catch (error) {
      console.log(error);
      return res.sendError(Errors.NOT_AUTHENTICATED, 401);
    }
  };
}

export { checkAuth };
