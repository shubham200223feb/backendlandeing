import express from "express";
import { feedback, feedbackdata } from "../controllers/controllerfeedback.js";
const router= express.Router();

router.post("/feedback",feedback)
router.get("/feedbackdata",feedbackdata)

export default router;
