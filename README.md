# Coffee Connoisseur App

A mobile-first AI chat app where users photograph a coffee menu and receive personalized recommendations from an AI Coffee Connoisseur powered by GPT-4o Vision.

## Quick Start

```bash
cd coffee-app
npx expo start
```

## Features
- AI Coffee Connoisseur powered by OpenAI GPT-4o
- Photograph any coffee menu → get personalized picks
- Persistent conversation history (AsyncStorage)
- Firebase Auth (email/password + Google)
- Works on iOS, Android, and Web

## Project Structure

```
.claude/          ← Claude project rules (CLAUDE.md)
docs/             ← Architecture docs and plan
coffee-app/       ← All Expo app code
```

## Setup

### 1. Firebase
- Create a Firebase project at console.firebase.google.com
- Enable Authentication (Email/Password + Google)
- Enable Cloud Functions (Blaze plan required)
- Copy your Firebase config to `coffee-app/services/firebase.ts`

### 2. OpenAI API Key
```bash
cd coffee-app/functions
npm install
firebase functions:config:set openai.key="sk-..."
```

### 3. Deploy Cloud Functions
```bash
firebase deploy --only functions
```

### 4. Run the App
```bash
cd coffee-app
npx expo start
```

## Tech Stack
| Layer | Choice |
|---|---|
| Mobile + Web | Expo (React Native) |
| Styling | NativeWind v4 |
| Routing | Expo Router v4 |
| AI | OpenAI GPT-4o |
| Auth | Firebase Auth |
| Memory | AsyncStorage |
| API Proxy | Firebase Cloud Functions |
| Camera | expo-image-picker |
