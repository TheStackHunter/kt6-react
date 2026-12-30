import "dotenv/config";
import express from "express";
import path from "path";
import prokatRouter from "./src/routes/prokatRoute.js";
import userRouter from "./src/routes/userRoute.js";
import connectDB from "./src/config/db.js";
import cors from "cors";
import { fileURLToPath } from "url";
import fileUpload from "express-fileupload";
import categoryRouter from "./src/routes/categoryRoute.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(fileUpload({}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));
app.use(cors());

app.use("/api/categories", categoryRouter);
app.use("/api/prokats", prokatRouter);
app.use("/api/user", userRouter);

const PORT = process.env.PORT || 7000;

async function start() {
  await connectDB();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Сервер успешно запущен: http://localhost:${PORT}`);
  });
}

start();