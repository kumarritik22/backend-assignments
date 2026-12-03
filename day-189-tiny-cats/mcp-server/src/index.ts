import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import { getAllCatsTool, recommendCatsTool } from "./tools/recommendCats.tool.ts";

// Create server instance
const server = new McpServer({
    name: "tiny-cats",
    version: "1.0.0",
});

server.registerTool(
    "recommend_cats",
    {
        title: "recommend_cats",
        description: "Recommend a best cat breed based on inputs provided to you.",
        inputSchema: z.object({
            kidsFriendly: z.boolean(),
            apartmentFriendly: z.boolean(),
        }),
    },
    async ({ kidsFriendly, apartmentFriendly }) => {
        const result = await recommendCatsTool(kidsFriendly, apartmentFriendly);

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(result),
                },
            ],
        };
    }
);

server.registerTool(
    "get_all_cats",
    {
        title: "all cats",
        description: "All cats data",
    },
    async () => {
        const result = await getAllCatsTool();

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(result),
                },
            ],
        };
    }
);

const transporter = new StdioServerTransport();

await server.connect(transporter);

console.error("Tiny cats mcp running...");