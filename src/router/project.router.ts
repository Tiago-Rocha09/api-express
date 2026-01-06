import { connection } from "../db/index.js";
import express from "express";
import { checkAuth } from "../midlewares/auth.js";
import { validate } from "../midlewares/validate.middleware.js";
import { createProjectSchema } from "../schemas/create-project.schema.js";
import { ProjectRepositoryKnex } from "../repositories/project/project.repository.knex.js";
import { ProjectService } from "../services/project.service.js";
import { ProjectController } from "../controllers/project.controller.js";
import { projectPermissions } from "../midlewares/projectPermission.js";

const projectRouter = express.Router();

const projectRepository = new ProjectRepositoryKnex(connection);
const projectService = new ProjectService(projectRepository);
const projectController = new ProjectController(projectService);

projectRouter.post(
  "/",
  [checkAuth(), validate(createProjectSchema)],
  (req, res) => projectController.create(req, res)
);

projectRouter.get("/", [checkAuth(), projectPermissions()], (req, res) =>
  projectController.list(req, res)
);

projectRouter.get("/select", [checkAuth(), projectPermissions()], (req, res) =>
  projectController.select(req, res)
);

projectRouter.get(
  "/:id",
  [checkAuth(), projectPermissions({ checkUrlParam: "id" })],
  (req, res) => projectController.findById(req, res)
);

projectRouter.put(
  "/:id",
  [
    checkAuth(),
    projectPermissions({ checkUrlParam: "id" }),
    validate(createProjectSchema),
  ],
  (req, res) => projectController.update(req, res)
);

projectRouter.delete(
  "/:id",
  [checkAuth(), projectPermissions({ checkUrlParam: "id" })],
  (req, res) => projectController.delete(req, res)
);

export default projectRouter;
