import express from "express";
import cors from "cors";
import { trpcRouter } from "./router";
import { applyTrpcToExpressApp } from "./lib/trpc";

const expressAPP = express();

expressAPP.use(cors());

applyTrpcToExpressApp(expressAPP, trpcRouter);

expressAPP.listen(8080, () => {
  console.log("Сервер запущен по адресу http://localhost:8080");
});
