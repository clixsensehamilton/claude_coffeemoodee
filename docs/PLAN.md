# Coffee Connoisseur App — Implementation Plan

See repository root README.md for the full project overview.

## Build Phases

### Phase 1 — Foundation ✅
- [x] Init Expo project with Expo Router + NativeWind
- [x] Firebase Auth integration + login/signup screens
- [x] Tab navigation shell

### Phase 2 — Chat Core ✅
- [x] Chat screen layout (bubbles, input bar)
- [x] Firebase Cloud Function + OpenAI integration (text only)
- [x] AsyncStorage conversation memory

### Phase 3 — Image Feature ✅
- [x] expo-image-picker integration
- [x] Image preview in input bar
- [x] GPT-4o vision call via Cloud Function

### Phase 4 — Polish ✅
- [x] Coffee-themed UI (colors, fonts, avatar)
- [x] Loading states, error handling
- [x] Web responsiveness (Expo Web export passes)

## Setup Checklist (before running)

1. **Firebase project**: Enable Auth (Email/Password) + Cloud Functions (Blaze)
2. **Firebase config**: Copy `.env.example` → `.env.local` with your project values
3. **OpenAI key**: `firebase functions:secrets:set OPENAI_API_KEY`
4. **Deploy functions**: `cd coffee-app && firebase deploy --only functions`
5. **Run**: `npx expo start`

## Verification
- `npx expo start` → Expo dev server starts
- Auth flow: sign up → log in → sign out
- Text chat → GPT-4o responds in Coffee Connoisseur persona
- Image: tap camera → attach menu photo → get recommendations
- History persists across app restarts
- Profile screen: clear history, sign out
