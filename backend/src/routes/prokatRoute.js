import { Router } from "express";
import prokatController from "../controllers/prokatController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const prokatRouter = Router();

prokatRouter.post("/addprokat", auth.authUser, admin.checkAdmin, prokatController.CreateProkat);
prokatRouter.get("/getprokats", prokatController.GetProkats);
prokatRouter.get("/getprokat/:id", prokatController.GetProkat);
prokatRouter.delete("/deleteprokat/:id", auth.authUser, admin.checkAdmin, prokatController.DeleteProkat);
prokatRouter.patch("/updateprokat/:id", auth.authUser, admin.checkAdmin, prokatController.UpdateProkat);

export default prokatRouter;