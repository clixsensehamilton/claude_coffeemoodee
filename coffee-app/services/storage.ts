import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Message } from "../hooks/useChat";
import { MAX_HISTORY_MESSAGES } from "../constants/persona";

function historyKey(userId: string): string {
  return `chat_history_${userId}`;
}

export async function loadHistory(userId: string): Promise<Message[]> {
  try {
    const raw = await AsyncStorage.getItem(historyKey(userId));
    if (!raw) return [];
    return JSON.parse(raw) as Message[];
  } catch {
    return [];
  }
}

export async function saveHistory(
  userId: string,
  messages: Message[]
): Promise<void> {
  try {
    // Keep only the last MAX_HISTORY_MESSAGES to control token usage
    const trimmed = messages.slice(-MAX_HISTORY_MESSAGES);
    await AsyncStorage.setItem(historyKey(userId), JSON.stringify(trimmed));
  } catch {
    // Storage failures are non-fatal — history will just not persist
  }
}

export async function clearHistory(userId: string): Promise<void> {
  await AsyncStorage.removeItem(historyKey(userId));
}
