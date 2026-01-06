import "dotenv/config";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { errorHandler } from "./midlewares/error.js";
import router from "./router/router.js";
import "./initializeFirebase.js";
import orderRouter from "./router/order.router.js";
import productRouter from "./router/product.router.js";
import projectRouter from "./router/project.router.js";
import userRouter from "./router/user.router.js";
import supplierRouter from "./router/supplier.router.js";
import proposalRouter from "./router/proposal.router.js";
import purchaseOrderRouter from "./router/purchaseOrder.router.js";
import quoteRouter from "./router/quote.router.js";

dotenv.config();

const app = express();
app.use(express.json({ limit: "100mb" }));
app.use(express.urlencoded({ limit: "100mb", extended: true }));

app.use(
  cors({
    origin: "*",
  })
);

app.use(function (req, res, next) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-Requested-With,content-type,is-root,user-id,user-plan"
  );
  res.setHeader("Access-Control-Expose-Headers", "is-root, user-id, user-plan");
  next();
});

const swaggerDefinition = {
  info: {
    title: "API Zap+",
    version: "1.2.0",
    description: "Documentations of API Zap+",
  },
  host: "https://api.zapmais.app",
  basePath: "/",
};

const swaggerOptions = {
  swaggerDefinition,
  apis: ["./router.js", "./routerDoc.js"],
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

app.use(errorHandler);

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/", router);
app.use("/order", orderRouter);
app.use("/product", productRouter);

app.use("/project", projectRouter);
app.use("/user", userRouter);
app.use("/supplier", supplierRouter);
app.use("/proposal", proposalRouter);
app.use("/purchase-order", purchaseOrderRouter);
app.use("/quote", quoteRouter);

console.log("Porta -> ", process.env.PORT || 3330);
app.listen(process.env.PORT || 3330, () => {
  console.log("Server starter");
});
