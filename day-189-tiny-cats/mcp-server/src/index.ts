import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";

// Create server instance
const server = new McpServer({
    name: "tiny-cats",
    version: "1.0.0",
});