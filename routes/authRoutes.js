import express from "express";
import { authController, userController } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", authController);

router.get("/users", userController);


export default router;