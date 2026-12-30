import { Router } from "express";
import auth from "../middleware/auth.js";
import authController from "../controllers/authController.js";
import admin from "../middleware/admin.js";

const userRouter = Router();

userRouter.post("/registration", authController.register);
userRouter.post("/login", authController.login);
userRouter.get("/me", auth.authUser, authController.getMe);
userRouter.patch("/:id", auth.authUser, admin.checkAdmin, authController.patchUser);

export default userRouter;