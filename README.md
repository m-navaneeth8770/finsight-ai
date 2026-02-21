# FinSight AI

Live at;- https://finsight-ai-lovat.vercel.app/

AI-powered financial intelligence platform built with Next.js 14 and Tailwind CSS.

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your Gemini API key from: https://aistudio.google.com/app/apikey

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Features

- Upload financial documents (PDF, TXT)
- AI-powered text extraction
- Automated financial analysis using Google Gemini
- Structured insights dashboard
- Risk detection and anomaly identification

## Project Structure

```
/app
  /components    - Reusable UI components
  /api          - API routes
    /analyze    - AI analysis endpoint (Gemini)
    /extract    - Document extraction endpoint
  /analyze      - Document analysis page
  layout.tsx    - Root layout
  page.tsx      - Homepage
  globals.css   - Global styles
/lib
  utils.ts      - Utility functions
```

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Google Gemini API
- PDF.js for PDF parsing
- Dark mode enabled
