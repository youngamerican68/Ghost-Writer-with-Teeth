# Ghostwriter with Teeth

An AI-powered writing critic that analyzes business writing (pitch decks, landing pages, memos) and provides brutally honest feedback on clarity, strategy, and BS detection.

## Features

- **Color-coded heatmap**: Each paragraph is highlighted green/yellow/red based on severity
- **Three analysis passes**: Clarity, Strategy/Persuasion, and Reality/BS Detection
- **Adjustable brutality**: From "Gentle editor" (0) to "Board-level shark" (10)
- **Actionable feedback**: Specific issues with concrete suggestions for each paragraph
- **Freemium model**: 1 free analysis, then pay to continue

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Stripe** (payments)
- **LLM API** (OpenRouter/OpenAI/Anthropic compatible)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- LLM API key (OpenRouter, OpenAI, or Anthropic)
- Stripe account (for payments)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/ghostwriter-with-teeth.git
   cd ghostwriter-with-teeth
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```

4. Configure your environment variables in `.env.local`:
   - Add your LLM API key (`LLM_API_KEY`)
   - Add your Stripe keys (`STRIPE_SECRET_KEY`, etc.)
   - Set `USE_MOCK_LLM=false` when ready to use real LLM

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## Configuration

### LLM Setup

The app supports any OpenAI-compatible LLM API. Recommended providers:

- **OpenRouter** (recommended): Access to multiple models
  - Get API key: https://openrouter.ai/keys
  - Set `LLM_API_URL=https://openrouter.ai/api/v1/chat/completions`

- **OpenAI**: Direct access to GPT models
  - Get API key: https://platform.openai.com/api-keys
  - Set `LLM_API_URL=https://api.openai.com/v1/chat/completions`

### Stripe Setup

1. Create a Stripe account at https://stripe.com
2. Go to Developers > API keys
3. Copy your test keys to `.env.local`
4. Create a product/price in Stripe Dashboard
5. Copy the price ID to `STRIPE_PRICE_ID`

### Mock Mode

For development without API costs, set `USE_MOCK_LLM=true` in your `.env.local`. This generates realistic placeholder analysis results.

## Project Structure

```
ghostwriter-with-teeth/
├── app/
│   ├── layout.tsx          # Root layout with header/footer
│   ├── page.tsx             # Main single-page app
│   ├── globals.css          # Global styles
│   ├── success/
│   │   └── page.tsx         # Post-payment success page
│   └── api/
│       ├── analyze/
│       │   └── route.ts     # LLM analysis endpoint
│       └── create-checkout-session/
│           └── route.ts     # Stripe checkout endpoint
├── components/
│   ├── TextInputPanel.tsx   # Text input with validation
│   ├── BrutalitySlider.tsx  # 0-10 brutality selector
│   ├── AnalysisResults.tsx  # Results container
│   ├── ParagraphCard.tsx    # Individual paragraph display
│   ├── SummaryBar.tsx       # Analysis summary
│   └── LoadingState.tsx     # Loading skeleton
├── lib/
│   ├── types.ts             # TypeScript types
│   ├── llm.ts               # LLM API client
│   ├── prompts.ts           # Prompt templates
│   └── usage.ts             # Usage tracking
└── .env.example             # Environment template
```

## API Endpoints

### POST /api/analyze

Analyzes text and returns structured feedback.

**Request:**
```json
{
  "text": "Your document text here...",
  "brutalityLevel": 5
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "createdAt": "ISO date",
    "brutalityLevel": 5,
    "originalText": "...",
    "paragraphs": [
      {
        "index": 0,
        "text": "paragraph text",
        "overallSeverity": "yellow",
        "issues": [
          {
            "category": "clarity",
            "severity": "yellow",
            "title": "Issue title",
            "description": "What's wrong",
            "suggestion": "How to fix"
          }
        ]
      }
    ]
  }
}
```

### POST /api/create-checkout-session

Creates a Stripe checkout session for upgrading to Pro.

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

Build for production:
```bash
npm run build
npm start
```

## Future Improvements

- [ ] Add NextAuth for persistent user accounts
- [ ] Add database (Prisma + PostgreSQL) for history
- [ ] Add Stripe webhooks for reliable payment processing
- [ ] Add document type selection (pitch/landing/memo)
- [ ] Add export to PDF/Markdown
- [ ] Add per-word highlighting option

## License

MIT
