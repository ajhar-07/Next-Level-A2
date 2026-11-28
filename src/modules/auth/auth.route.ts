import { Router } from "express";
import { authController } from "./auth.controller";
import app from "../../app";
import Auth from "../../middleware/auth.middleware";

const router=Router()
// app.use(Auth())
router.post('/signup',authController.signupUser)
router.post('/login',authController.loginUser)

export const authRouter=router