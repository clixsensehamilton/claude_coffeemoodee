# Coffee Connoisseur — Architecture

## Data Flow

```
User types / attaches image
        ↓
useChat hook (hooks/useChat.ts)
        ↓
services/openai.ts  →  Firebase Cloud Function (functions/src/index.ts)  →  OpenAI GPT-4o API
                                ↓
                        Response returned
                                ↓
              Chat bubble rendered + saved to AsyncStorage
```

## Auth Flow

```
App launch → _layout.tsx checks auth state (useAuth)
    ├─ Not signed in → redirect to /(auth)/login
    └─ Signed in → redirect to /(app)/chat
```

## Conversation Memory

- **Key**: `chat_history_{userId}` (or `chat_history_guest`)
- **Store**: AsyncStorage (device-local)
- **Limit**: Last 20 messages sent to GPT-4o to control token usage
- **Clear**: Profile screen → "Clear Conversation History"

## Image Handling

```
expo-image-picker → base64 string (in-memory)
        ↓
ChatInput sends: { uri (display only), base64 (for API) }
        ↓
useChat.send() → services/openai.ts → Cloud Function
        ↓
Cloud Function builds GPT-4o content array: [image_url + text]
```

## Component Tree

```
app/_layout.tsx (auth gate, status bar)
├── app/(auth)/_layout.tsx
│   ├── login.tsx
│   └── signup.tsx
└── app/(app)/_layout.tsx (Tab navigation)
    ├── chat.tsx
    │   ├── components/chat/ChatBubble.tsx
    │   ├── components/chat/ChatInput.tsx
    │   │   ├── components/chat/MenuImageButton.tsx
    │   │   └── components/chat/MenuImagePreview.tsx
    │   └── components/ui/LoadingDots.tsx
    └── profile.tsx
        └── components/ui/Avatar.tsx
```

## Key Decisions

| Decision | Choice | Reason |
|---|---|---|
| API key storage | Firebase Cloud Functions env config | Never expose to client |
| Conversation history | AsyncStorage (device-local) | No backend cost, sufficient for MVP |
| Image format | base64 string | Required by OpenAI Vision API |
| History limit | 20 messages | Balance context vs. token cost |
| Guest mode | null user → "guest" storage key | Low-friction onboarding |
