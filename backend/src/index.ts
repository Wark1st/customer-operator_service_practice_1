import cors from "cors";
import express from "express";
import { type AppContext, createAppContext } from "./lib/ctx";
import { applyTrpcToExpressApp } from "./lib/trpc";
import { trpcRouter } from "./router";
import { applyPassportToExpressApp } from "./lib/passport";
import multer from "multer";
import path from "path";

void (async () => {
  let ctx: AppContext | null = null;
  try {
    ctx = createAppContext();
    const expressApp = express();

    expressApp.use(cors());

    applyPassportToExpressApp(expressApp, ctx);

    applyTrpcToExpressApp(expressApp, ctx, trpcRouter);

    var storage = multer.diskStorage({
      destination: function (req, file, cb) {
        cb(null, "tmp/uploads");
      },
      filename: function (req, file, cb) {
        cb(null, file.originalname);
      },
    });

    const upload = multer({ storage });

    expressApp.post("/uploadFile", upload.single("file"), (req, res) => {
      console.log(req.file);
      res.send({ myResponse: "File uploaded successfully" });
    });

    expressApp.get("/getFile/:docId", (req, res) => {
      try {
        console.log(path.resolve(`tmp/uploads/${req.params.docId}.pdf`));
        res.sendFile(path.resolve(`tmp/uploads/${req.params.docId}.pdf`));
      } catch {
        throw new Error("Файл не найден");
      }
    });

    expressApp.listen(8080, () => {
      console.log("Сервер запущен по адресу http://localhost:8080");
    });
  } catch (error) {
    console.error(error);
    await ctx?.stop();
  }
})();
