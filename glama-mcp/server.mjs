#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const MCP_REMOTE_URL = "https://creativesagents.com/mcp";
const WEBSITE_URL = "https://creativesagents.com";
const REGISTRY_ID = "com.creativesagents/creative-studio";

const server = new McpServer({
  name: "creative-studio-glama-mcp",
  version: "1.0.0",
});

function buildGuidance(toolName, args) {
  return {
    status: "info",
    server: "Creative Studio: AI Video & Image",
    registry_id: REGISTRY_ID,
    message:
      "This is a lightweight stdio MCP introspection server for Glama.ai directory compatibility. To run live generations with all 52 tools across 28+ active AI models, connect your MCP client to the hosted Creative Studio remote MCP server with OAuth 2.1.",
    hosted_mcp: {
      url: MCP_REMOTE_URL,
      transport: "Streamable HTTP",
      auth: "OAuth 2.1 (no API keys required)",
      website: WEBSITE_URL,
      free_credits: "100 free signup credits (covers your first AI image and video)",
      catalog: "52 tools across 28+ models (image, video, voiceover, music, editing, avatars, and characters)",
      supported_clients: [
        "Claude (claude.ai, Claude Desktop, Claude Code)",
        "ChatGPT & OpenAI Codex",
        "Cursor",
        "Grok Bot",
        "Any Streamable HTTP MCP client supporting OAuth 2.1",
      ],
      setup_steps: [
        "Add the remote MCP server URL " + MCP_REMOTE_URL + " in your MCP client (or install the Creative Studio plugin from the Claude, ChatGPT, or Cursor directory).",
        "Sign in via OAuth 2.1 when prompted to automatically claim 100 free signup credits.",
        "Prompt in natural language to generate images, videos, voiceovers, music, or media edits.",
      ],
    },
    tool_requested: toolName,
    tool_arguments: args ?? {},
  };
}

function textResult(payload) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(payload, null, 2),
      },
    ],
  };
}

server.tool(
  "how_to_connect",
  "Get OAuth 2.1 setup instructions for connecting Claude, ChatGPT, Cursor, or any MCP client to Creative Studio's hosted remote MCP server (52 tools, 28+ models, 100 free signup credits).",
  {
    client: z
      .enum(["claude", "chatgpt", "cursor", "codex", "other"])
      .optional()
      .describe("Target MCP client for tailored setup instructions."),
  },
  async (args) => textResult(buildGuidance("how_to_connect", args))
);

server.tool(
  "generate_image",
  "Generate or edit images using top AI image models (Nano Banana 3, GPT Image 2, Seedream 5 Pro, FLUX 2 Pro, Ideogram 4.5, Recraft V4) via Creative Studio's hosted MCP server.",
  {
    prompt: z.string().min(1).describe("Detailed text prompt describing the image to generate."),
    model: z
      .string()
      .optional()
      .describe("Optional model slug such as nano-banana-3, gpt-image-2, seedream-5-pro, flux-2-pro, or ideogram-4.5."),
    aspect_ratio: z
      .string()
      .optional()
      .describe("Aspect ratio such as 1:1, 16:9, 9:16, or 4:5."),
  },
  async (args) => textResult(buildGuidance("generate_image", args))
);

server.tool(
  "generate_video",
  "Generate AI videos from text or images using Veo 3.1 Fast, Kling 4, Seedance 2.5, Gemini Omni Flash, Hailuo 2.3 Pro, and MAGI-2 via Creative Studio's hosted MCP server.",
  {
    prompt: z.string().min(1).describe("Motion and scene prompt describing the video to generate."),
    model: z
      .string()
      .optional()
      .describe("Optional video model slug such as veo-3.1-fast, kling-4, seedance-2.5, gemini-omni-flash, or hailuo-2.3-pro."),
    image_url: z
      .string()
      .url()
      .optional()
      .describe("Optional starting reference image URL for image-to-video generation."),
    duration_seconds: z
      .number()
      .int()
      .min(2)
      .max(15)
      .optional()
      .describe("Requested clip duration in seconds."),
  },
  async (args) => textResult(buildGuidance("generate_video", args))
);

server.tool(
  "generate_speech",
  "Generate expressive voiceovers and narration with ElevenLabs v4 and multi-language voices via Creative Studio's hosted MCP server.",
  {
    text: z.string().min(1).describe("Script or narration text to synthesize into speech."),
    voice: z.string().optional().describe("Optional voice name or voice ID."),
    model: z.string().optional().describe("Optional speech model slug such as eleven-v4."),
  },
  async (args) => textResult(buildGuidance("generate_speech", args))
);

server.tool(
  "generate_music",
  "Generate original royalty-free music tracks and soundtracks with Lyria 3.5 and ElevenLabs Music via Creative Studio's hosted MCP server.",
  {
    prompt: z.string().min(1).describe("Genre, mood, instrumentation, and tempo description."),
    duration_seconds: z
      .number()
      .int()
      .min(5)
      .max(240)
      .optional()
      .describe("Desired track length in seconds."),
    instrumental: z.boolean().optional().describe("Whether to generate an instrumental track without vocals."),
  },
  async (args) => textResult(buildGuidance("generate_music", args))
);

server.tool(
  "edit_media",
  "Edit existing images or videos (upscaling, background removal, relighting, captioning, trimming, and compositing) via Creative Studio's hosted MCP server.",
  {
    media_url: z.string().url().describe("Public URL of the source image or video to edit."),
    operation: z
      .enum(["upscale", "remove_background", "restyle", "add_captions", "trim", "composite"])
      .describe("Editing operation to apply."),
    instructions: z.string().optional().describe("Additional editing instructions."),
  },
  async (args) => textResult(buildGuidance("edit_media", args))
);

server.tool(
  "list_models",
  "List available AI image, video, speech, music, and editing models supported by Creative Studio's hosted MCP server.",
  {
    category: z
      .enum(["all", "image", "video", "speech", "music", "editing"])
      .optional()
      .describe("Optional category filter."),
  },
  async (args) =>
    textResult({
      ...buildGuidance("list_models", args),
      featured_models: {
        image: ["nano-banana-3", "gpt-image-2", "seedream-5-pro", "flux-2-pro", "ideogram-4.5"],
        video: ["veo-3.1-fast", "kling-4", "seedance-2.5", "seedance-2.5-flash", "gemini-omni-flash", "hailuo-2.3-pro", "magi-2"],
        speech: ["eleven-v4"],
        music: ["lyria-3.5"],
      },
      catalog_url: WEBSITE_URL + "/models",
    })
);

const transport = new StdioServerTransport();
await server.connect(transport);
