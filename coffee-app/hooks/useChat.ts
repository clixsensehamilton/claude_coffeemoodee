import { useState, useEffect, useCallback } from "react";
import { sendMessage } from "../services/openai";
import { loadHistory, saveHistory } from "../services/storage";
import { GREETING_MESSAGE } from "../constants/persona";

export type MessageRole = "user" | "assistant";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  imageUri?: string;   // local URI for display
  timestamp: number;
}

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function greetingMessage(): Message {
  return {
    id: makeId(),
    role: "assistant",
    content: GREETING_MESSAGE,
    timestamp: Date.now(),
  };
}

export function useChat(userId: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load persisted history on mount
  useEffect(() => {
    loadHistory(userId).then((history) => {
      if (history.length === 0) {
        setMessages([greetingMessage()]);
      } else {
        setMessages(history);
      }
    });
  }, [userId]);

  // Persist on every message change
  useEffect(() => {
    if (messages.length > 0) {
      saveHistory(userId, messages);
    }
  }, [messages, userId]);

  const send = useCallback(
    async (text: string, imageUri?: string, imageBase64?: string) => {
      if (!text.trim() && !imageUri) return;

      const userMessage: Message = {
        id: makeId(),
        role: "user",
        content: text.trim(),
        imageUri,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setLoading(true);
      setError(null);

      try {
        // Build the messages array to send (excluding imageUri — that's UI only)
        const history: Message[] = [...messages, userMessage];

        const reply = await sendMessage(history, imageBase64);

        const assistantMessage: Message = {
          id: makeId(),
          role: "assistant",
          content: reply,
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        console.error("[useChat] sendMessage error:", err);
        const msg = err instanceof Error ? err.message : String(err);
        setError(`Error: ${msg}`);
      } finally {
        setLoading(false);
      }
    },
    [messages]
  );

  function clearChat() {
    setMessages([greetingMessage()]);
  }

  return { messages, loading, error, send, clearChat };
}
