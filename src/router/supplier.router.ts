import { connection } from "../db/index.js";
import express from "express";
import { SupplierController } from "../controllers/supplier.controller.js";
import { SupplierRepositoryKnex } from "../repositories/supplier/supplier.repository.knex.js";
import { SupplierService } from "../services/supplier.service.js";

const supplierRouter = express.Router();

const supplierRepository = new SupplierRepositoryKnex(connection);
const supplierService = new SupplierService(supplierRepository);
const supplierController = new SupplierController(supplierService);

supplierRouter.get("/find", (req, res) =>
  supplierController.findByCnpj(req, res)
);

export default supplierRouter;
