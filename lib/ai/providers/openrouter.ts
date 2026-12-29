import OpenAI from "openai";
import type {
  ChatCompletionMessageParam,
} from "openai/resources/chat/completions";

// OpenRouter exposes an OpenAI-compatible API, so we use the official
// `openai` package pointed at OpenRouter's base URL.

const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

export interface OpenRouterConfig {
  apiKey: string;
  model: string;
}

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ProviderChatOptions {
  messages: ChatMessage[];
  /** JSON schema describing the expected structured output. */
  responseSchema?: Record<string, unknown>;
  temperature?: number;
  maxTokens?: number;
  /** Milliseconds before the request is aborted. */
  timeoutMs?: number;
}

export interface ProviderChatResult {
  content: string;
  model: string;
}

export class OpenRouterProvider {
  private readonly client: OpenAI;
  private readonly model: string;

  constructor(config: OpenRouterConfig) {
    this.model = config.model;
    this.client = new OpenAI({
      apiKey: config.apiKey,
      baseURL: OPENROUTER_BASE_URL,
      defaultHeaders: {
        "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
        "X-Title": "Shopcart",
      },
    });
  }

  async chat(options: ProviderChatOptions): Promise<ProviderChatResult> {
    const messages = options.messages.map(
      (m) =>
        ({
          role: m.role,
          content: m.content,
        }) satisfies ChatCompletionMessageParam
    );

    const completion = await this.client.chat.completions.create({
      model: this.model,
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 2048,
      response_format: options.responseSchema
        ? {
            type: "json_schema",
            json_schema: {
              name: "outfit_recommendation",
              schema: options.responseSchema,
              strict: true,
            },
          }
        : undefined,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("OpenRouter returned an empty response");
    }

    return {
      content,
      model: completion.model,
    };
  }
}
