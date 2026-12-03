import type { Request, Response } from "express";
import { getMcpClient } from "../services/mcp.service.ts";

export const testMcpController = async (req: Request, res: Response) => {
    const client = await getMcpClient();

    const tools = await client.listTools();

    return res.json({
        success: true,
        tools
    });
};