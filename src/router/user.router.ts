import { UserController } from "../controllers/user.controller.js";
import { connection } from "../db/index.js";
import express from "express";
import { validate } from "../midlewares/validate.middleware.js";
import { signUpSchema } from "../schemas/signup.schema.js";
import { UserService } from "../services/user.service.js";
import { UserRepositoryKnex } from "../repositories/user/user.repository.knex.js";
import { loginSchema } from "../schemas/login.schema.js";
import { checkAuth } from "../midlewares/auth.js";
import { updateUserSchema } from "../schemas/update-user.schema.js";
import { updatePasswordSchema } from "../schemas/update-password.schema.js";

const userRouter = express.Router();

const userRepository = new UserRepositoryKnex(connection);
const userService = new UserService(userRepository);
const userController = new UserController(userService);

userRouter.post("/", [checkAuth(), validate(signUpSchema)], (req, res) =>
  userController.signup(req, res)
);

userRouter.post("/login", validate(loginSchema), (req, res) =>
  userController.login(req, res)
);

userRouter.get("/", checkAuth(), (req, res) => userController.list(req, res));

userRouter.get("/:userId", checkAuth(), (req, res) =>
  userController.findById(req, res)
);

userRouter.put(
  "/:userId",
  [checkAuth(), validate(updateUserSchema)],
  (req, res) => userController.update(req, res)
);

userRouter.delete("/:userId", checkAuth(), (req, res) =>
  userController.delete(req, res)
);

userRouter.patch(
  "/:userId/update-password",
  [checkAuth(), validate(updatePasswordSchema)],
  (req, res) => userController.updatePassword(req, res)
);

userRouter.get("/role/select", checkAuth(), (req, res) =>
  userController.selectRole(req, res)
);

export default userRouter;
