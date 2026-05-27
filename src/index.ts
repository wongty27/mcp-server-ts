import { McpServer } from "@modelcontextprotocol/server";

import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/server";

const server = new McpServer(
  {
    version: "0.1.0",
    name: "MCP Gateway",
    websiteUrl: "mcp.example.com",
    description: "Template for Typescript MCP Server.",
  },
  {},
);

async function main() {
  const transport = new WebStandardStreamableHTTPServerTransport();
  await server.connect(transport);
}

main();
