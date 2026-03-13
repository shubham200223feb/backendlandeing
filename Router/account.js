import express from "express";
import { Login, signup } from "../controllers/controllersaccount.js";
const router=express.Router();
router.post("/login",Login);
router.post("/signup",signup)
export default router;
