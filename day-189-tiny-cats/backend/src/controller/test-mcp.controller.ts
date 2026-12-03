import type { Request, Response } from "express";
import { getMcpClient } from "../services/mcp.service.ts";
import { generateAiResponse } from "../services/gemini.service.ts";

export const testMcpController = async (req: Request, res: Response) => {
    const client = await getMcpClient();

    const tools = await client.listTools();

    const result = await client.callTool({
        name: "recommend_cats",
        arguments: {
            kidsFriendly: true,
            apartmentFriendly: true
        }
    });

    const textContent = result.content?.[0];

    if (!textContent || textContent.type !== "text") {
        throw new Error("No text content received from MCP tool");
    }

    const catsData = textContent.text;

    const prompt = `
        Available cats: ${catsData}

        Recommend best cat from the given data.
    `;

    const aiResponse = await generateAiResponse(prompt);

    return res.json({
        success: true,
        data: aiResponse
    });
};