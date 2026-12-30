import { Router } from "express";
import categoryController from "../controllers/categoryController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const categoryRouter = Router();

categoryRouter.post("/categories", auth.authUser, admin.checkAdmin, categoryController.CreateCategories);
categoryRouter.get("/allcategories", categoryController.GetAllCategories);

export default categoryRouter;