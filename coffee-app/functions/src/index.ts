import { onCall, HttpsError } from "firebase-functions/v2/https";
import { setGlobalOptions } from "firebase-functions/v2";
import OpenAI from "openai";
import { COFFEE_CONNOISSEUR_PERSONA } from "./persona";

setGlobalOptions({ maxInstances: 10, timeoutSeconds: 60, memory: "256MiB" });

// API key from Firebase environment config or process env (for emulator)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface Message {
  role: "user" | "assistant";
  content: string;
  imageUri?: string;
}

interface ChatRequest {
  messages: Message[];
  imageBase64?: string;
}

/**
 * Firebase Cloud Function: callable /chat
 * Proxies conversation to OpenAI GPT-4o, keeping the API key server-side.
 * Deploy: firebase deploy --only functions
 * Set key: firebase functions:secrets:set OPENAI_API_KEY
 */
export const chat = onCall<ChatRequest>(
  { secrets: ["OPENAI_API_KEY"] },
  async (request) => {
    const { messages, imageBase64 } = request.data;

    if (!messages || !Array.isArray(messages)) {
      throw new HttpsError("invalid-argument", "messages array is required");
    }

    // Build the OpenAI messages array
    const openaiMessages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: "system", content: COFFEE_CONNOISSEUR_PERSONA },
    ];

    for (let i = 0; i < messages.length; i++) {
      const msg = messages[i];
      const isLast = i === messages.length - 1;

      if (isLast && imageBase64 && msg.role === "user") {
        // Last user message with an attached menu image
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
              text:
                msg.content ||
                "Please analyze this coffee menu and give me your top recommendations.",
            },
          ],
        });
      } else {
        openaiMessages.push({
          role: msg.role,
          content: msg.content,
        });
      }
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: openaiMessages,
      max_tokens: 600,
      temperature: 0.75,
    });

    const reply =
      completion.choices[0]?.message?.content ??
      "Sorry, I couldn't generate a response.";

    return { reply };
  }
);
