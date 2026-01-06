import { connection } from "../db/index.js";
import express from "express";
import { checkAuth } from "../midlewares/auth.js";
import { ProductRepositoryKnex } from "../repositories/product/product.repository.knex.js";
import { ProductService } from "../services/product.service.js";
import { ProductController } from "../controllers/product.controller.js";
import { validate } from "../midlewares/validate.middleware.js";
import { createProductSchema } from "../schemas/create-product.schema.js";

const productRouter = express.Router();

const productRepository = new ProductRepositoryKnex(connection);
const productService = new ProductService(productRepository);
const productController = new ProductController(productService);

productRouter.get("/", checkAuth(), (req, res) =>
  productController.list(req, res)
);

productRouter.get("/select", checkAuth(), (req, res) =>
  productController.select(req, res)
);

productRouter.get("/:productId", checkAuth(), (req, res) =>
  productController.findById(req, res)
);

productRouter.put(
  "/:productId",
  [checkAuth(), validate(createProductSchema)],
  (req, res) => productController.update(req, res)
);

productRouter.post(
  "/",
  [checkAuth(), validate(createProductSchema)],
  (req, res) => productController.create(req, res)
);

productRouter.delete("/:productId", checkAuth(), (req, res) =>
  productController.delete(req, res)
);

export default productRouter;
