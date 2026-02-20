# Coffee Connoisseur App — Project Rules for Claude

## Stack
- **Framework**: Expo (React Native) with Expo Router v4
- **Styling**: NativeWind v4 (Tailwind CSS syntax)
- **AI**: OpenAI GPT-4o via Firebase Cloud Functions (never call OpenAI directly from client)
- **Auth**: Firebase Auth (email/password + Google)
- **Storage**: AsyncStorage for conversation history
- **Camera**: expo-image-picker

## Conventions
- TypeScript everywhere (strict)
- Functional components + hooks only
- File-based routing via Expo Router (`app/` directory)
- NativeWind classes for all styling — no StyleSheet.create except for dynamic styles
- All AI calls go through `services/openai.ts` → Cloud Function

## Directory Layout
```
coffee-app/        ← ALL app code
  app/             ← Expo Router screens
  components/      ← Reusable UI components
  services/        ← API/storage integrations
  hooks/           ← Custom React hooks
  constants/       ← Persona, colors, config
  functions/       ← Firebase Cloud Functions
```

## Key Files
- `constants/persona.ts` — Coffee Connoisseur system prompt
- `services/openai.ts` — Chat API call to Cloud Function
- `hooks/useChat.ts` — Chat state management
- `hooks/useAuth.ts` — Firebase auth state
- `functions/src/index.ts` — Cloud Function → OpenAI proxy
