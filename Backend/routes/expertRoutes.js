import express from "express";
import { getExperts, getExpertById } from "../controllers/expertController.js";

const router = express.Router();

router.get("/", getExperts);        // /experts
router.get("/:id", getExpertById);  // /experts/:id

export default router;