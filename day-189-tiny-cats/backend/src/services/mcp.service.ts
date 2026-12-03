import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

let client: Client;

export const getMcpClient = async () => {
    const transport = new StdioClientTransport({
        command: "npm run",
        args: ["tsx", "../mcp-server/src/index.ts"]
    });

    client = new Client({
        name: "tiny-cats-client",
        version: "1.0.0"
    });

    await client.connect(transport);

    return client;
};

