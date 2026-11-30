import type { Request, Response } from "express";
import { aiRecommendationService } from "../services/aiRecommendation.service.ts";

export const aiRecommendationController = async (req: Request, res: Response) => {
    const { kidsFriendly, apartmentFriendly } = req.body;

    const result = await aiRecommendationService(kidsFriendly, apartmentFriendly);

    return res.status(200).json({
        success: true,
        count: result!.length || 0,
        data: result
    });
};