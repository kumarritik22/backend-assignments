import express from "express";
import { aiRecommendationController } from "../controller/aiRecommendation.controller.ts";

const router = express.Router();

router.post("/recommendedByAi", aiRecommendationController);

export default router;