import cors from "cors";
import express from "express";
import { type AppContext, createAppContext } from "./lib/ctx";
import { applyTrpcToExpressApp } from "./lib/trpc";
import { trpcRouter } from "./router";

void (async () => {
  let ctx: AppContext | null = null;
  try {
    ctx = createAppContext();
    const expressApp = express();

    expressApp.use(cors());

    applyTrpcToExpressApp(expressApp, ctx, trpcRouter);

    expressApp.listen(8080, () => {
      console.log("Сервер запущен по адресу http://localhost:8080");
    });
  } catch (error) {
    console.error(error);
    await ctx?.stop();
  }
})();

// import express from "express";
// import cors from "cors";
// import { trpcRouter } from "./router";
// import { applyTrpcToExpressApp } from "./lib/trpc";

// const expressAPP = express();

// expressAPP.use(cors());

// applyTrpcToExpressApp(expressAPP, trpcRouter);

// expressAPP.listen(8080, () => {
//   console.log("Сервер запущен по адресу http://localhost:8080");
// });
