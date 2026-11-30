import { recommendCatsService } from "./cat.service.ts";
import { generateAiResponse } from "./gemini.service.ts";

export const aiRecommendationService = async (kidsFriendly: boolean, apartmentFriendly: boolean) => {
    const matchCatsFromDB = await recommendCatsService(kidsFriendly, apartmentFriendly);

    const prompt = `
        You are an expert cat adoption advisor with extensive knowledge of cat breeds, temperaments, and living requirements.

        Your task is to recommend the most suitable cats based on the user's preferences and the available cat database.

        **User Preferences:**
        - Kids Friendly: ${kidsFriendly}
        - Apartment Friendly: ${apartmentFriendly}

        **Instructions:**

        1. Carefully analyze the user's preferences.
        2. Compare each cat in the provided database against these preferences.
        3. Prioritize cats that match both preferences.
        4. If a cat matches only one preference, consider it a secondary recommendation.
        5. Do not recommend cats that conflict with both preferences unless there are no suitable alternatives.
        6. Consider each cat's breed, description, temperament, and energy level when making recommendations.
        7. Rank the recommended cats from most suitable to least suitable.
        8. Never invent cat details or recommend cats that are not present in the provided database.
        9. Provide a brief, meaningful explanation of why each recommended cat is suitable.

        **Expected Output:**

        Return a valid JSON object in the following structure:

        {
        "recommendations": [
            {
            "catId": "cat_id",
            "name": "Cat name",
            "matchReason": "Explain why this cat matches the user's preferences.",
            "matchScore": 95
            }
        ],
        "summary": "Briefly explain the overall recommendation."
        }

        **Important:**
        - Return only valid JSON.
        - Match scores must be between 0 and 100.
        - Do not include Markdown formatting or code fences.
        - Base all recommendations strictly on the provided data.
        - Do not claim that a cat is guaranteed to be suitable based only on these two preferences.
    `;

    const aiResponse = await generateAiResponse(prompt);

    return aiResponse;
};