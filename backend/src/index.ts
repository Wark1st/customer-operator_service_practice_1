import express from "express";
import * as trpcExpress from "@trpc/server/adapters/express";
import { trpcRouter } from "./trpc";
import cors from "cors";

const expressAPP = express();

expressAPP.use(cors());

expressAPP.use(
  "/trpc",
  trpcExpress.createExpressMiddleware({
    router: trpcRouter,
  })
);

expressAPP.listen(8080, () => {
  console.log("Сервер запущен по адресу http://localhost:8080");
});
