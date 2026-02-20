# CoffeeMoodee — Brand & Design System

## Design Direction: "Warm Intelligence"

CoffeeMoodee feels like a premium AI assistant that happens to love coffee.
Think Claude or Gemini — clean, spacious, conversational — but wrapped in
the warmth of a quiet morning coffee shop. Light, airy, never cold.

---

## Color Palette

### Surfaces
| Token       | Hex       | Usage                          |
|-------------|-----------|--------------------------------|
| `surface`   | `#FDFAF5` | App background (warm off-white)|
| `card`      | `#FFFFFF` | Cards, input bars, headers     |
| `sand-100`  | `#F7F2E8` | AI chat bubbles, hover states  |
| `sand-200`  | `#EDE5D3` | Borders, dividers              |

### Text
| Token       | Hex       | Usage                          |
|-------------|-----------|--------------------------------|
| `sand-900`  | `#1E1208` | Primary text (near-black warm) |
| `sand-800`  | `#3D2E20` | User bubble text, bold labels  |
| `sand-700`  | `#5C4A3A` | Body text                      |
| `sand-500`  | `#9B8B75` | Secondary / captions           |
| `sand-400`  | `#BFB09A` | Placeholder, muted             |
| `sand-300`  | `#D9CCBA` | Disabled, decorative           |

### Accent
| Token          | Hex       | Usage                              |
|----------------|-----------|------------------------------------|
| `amber`        | `#C47A2B` | Send button, active states, CTAs   |
| `amber-light`  | `#F5A84A` | Highlights, hover                  |
| `amber-pale`   | `#FDF0DC` | Avatar background, tinted surfaces |
| `amber-muted`  | `#E8C080` | Avatar border, subtle accents      |

### Semantic
| Token     | Hex       | Usage          |
|-----------|-----------|----------------|
| `success` | `#4A7C59` | Online dot     |
| `error`   | `#C0392B` | Error states   |

---

## Typography

### Fonts
| Font               | Weight  | Usage                             |
|--------------------|---------|-----------------------------------|
| `Lora_700Bold`     | Bold    | App name, screen titles, headings |
| `Lora_400Regular`  | Regular | Display text, brand taglines      |
| `DMSans_700Bold`   | Bold    | Labels, user bubble text          |
| `DMSans_500Medium` | Medium  | Button labels, nav, row labels    |
| `DMSans_400Regular`| Regular | Body text, chat messages, captions|

### Type Scale
| Role         | Font      | Size | Leading |
|--------------|-----------|------|---------|
| Brand name   | Lora Bold | 30   | —       |
| Screen title | Lora Bold | 22   | —       |
| Header title | Lora Bold | 17   | —       |
| Body / chat  | DM Sans   | 15   | 22      |
| Label        | DM Sans M | 15   | —       |
| Caption      | DM Sans   | 12   | —       |
| Micro label  | DM Sans M | 11   | —       |

---

## Component Patterns

### Chat Bubbles
- **AI**: Warm sand background (`#F7F2E8`), `sand-200` border, bottom-left corner flattened
- **User**: Deep espresso (`#3D2E20`), `amber-pale` text, bottom-right corner flattened
- No heavy drop shadows — warmth comes from color, not depth

### Avatar
- Warm `amber-pale` background with `amber-muted` border
- Squircle shape (rounded rectangle, not circle)
- ☕ emoji mark

### Input Bar
- Housed in a warm sand (`#F7F2E8`) rounded pill
- Send button: amber circle with `↑` icon (active) / sand when empty
- Camera replaced with image icon (`image-outline`)

### Buttons (Primary)
- Background: `#C47A2B` (amber)
- Text: `#FDFAF5` (warm white)
- Radius: 14px
- No heavy shadows

### Cards / Rows
- Background: white
- Border: `1px #EDE5D3`
- Radius: 16px
- Row icons: small squircle in `sand-100`, `#7A6958` icon color

---

## Layout Principles

1. **Breathing room** — generous padding (16–20px), never cramped
2. **Warm whites** — `#FDFAF5` not pure white for backgrounds
3. **Borders over shadows** — 1px `#EDE5D3` instead of elevation
4. **Status bar: dark** — dark icons on warm light background
5. **Header style** — white background, Lora title, single bottom border

---

## Voice & Tone

- Friendly, knowledgeable, never condescending
- Short sentences optimized for mobile reading
- Warm but not precious — professional but approachable
- Sign-off energy: "your morning coffee ritual, elevated"

---

## Don'ts

- ❌ Dark headers or dark backgrounds on main screens
- ❌ Heavy drop shadows or elevation
- ❌ Pure `#000000` or `#FFFFFF` — always use warm variants
- ❌ Purple, blue, or cool-tone accents
- ❌ Generic system fonts (Inter, Roboto, SF Pro defaults)
- ❌ Bubbly oversized rounded corners (>20px on cards)
