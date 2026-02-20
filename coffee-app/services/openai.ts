import { Platform } from "react-native";
import { httpsCallable } from "firebase/functions";
import { functions } from "./firebase";
import { COFFEE_CONNOISSEUR_PERSONA } from "../constants/persona";
import type { Message } from "../hooks/useChat";

// On web, route through local proxy to avoid CORS restrictions.
// On native, call OpenAI directly (no CORS).
const OPENAI_ENDPOINT =
  Platform.OS === "web"
    ? "http://localhost:3001"
    : "https://api.openai.com/v1/chat/completions";

interface ChatRequest {
  messages: Message[];
  imageBase64?: string;
}

interface ChatResponse {
  reply: string;
}

const chatWithConnoisseur = httpsCallable<ChatRequest, ChatResponse>(
  functions,
  "chat"
);

/**
 * Sends the conversation to OpenAI.
 * - If EXPO_PUBLIC_OPENAI_API_KEY is set → calls OpenAI directly (dev mode)
 * - Otherwise → calls the Firebase Cloud Function (production)
 */
export async function sendMessage(
  messages: Message[],
  imageBase64?: string
): Promise<string> {
  const devKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY;

  if (devKey) {
    return sendDirect(devKey, messages, imageBase64);
  }

  throw new Error("NO_API_KEY: EXPO_PUBLIC_OPENAI_API_KEY is not set. Check .env.local and restart the server with --clear.");
}

async function sendDirect(
  apiKey: string,
  messages: Message[],
  imageBase64?: string
): Promise<string> {
  const openaiMessages: any[] = [
    { role: "system", content: COFFEE_CONNOISSEUR_PERSONA },
  ];

  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    const isLast = i === messages.length - 1;

    if (isLast && imageBase64 && msg.role === "user") {
      openaiMessages.push({
        role: "user",
        content: [
          {
            type: "image_url",
            image_url: {
              url: `data:image/jpeg;base64,${imageBase64}`,
              detail: "high",
            },
          },
          {
            type: "text",
            text: msg.content || "Please analyze this coffee menu and give me your top recommendations.",
          },
        ],
      });
    } else {
      openaiMessages.push({ role: msg.role, content: msg.content });
    }
  }

  const res = await fetch(OPENAI_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: openaiMessages,
      max_tokens: 600,
      temperature: 0.75,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message ?? `OpenAI error ${res.status}`);
  }

  const data = await res.json();
  return data.choices[0]?.message?.content ?? "Sorry, I couldn't generate a response.";
}
