# Gemini AI Oracle Setup Guide

## Prerequisites

Your GCP project must have Vertex AI API enabled. Follow these steps:

### 1. Enable Vertex AI API

```bash
gcloud services enable aiplatform.googleapis.com
```

### 2. Set Up Application Default Credentials (ADC)

```bash
gcloud auth application-default login
```

This will open a browser and authenticate with your Google account. Your credentials are stored locally and automatically used by the Gemini API client.

## Environment Configuration

### For Local Development

Add this to your `.env.local`:

```
GCP_PROJECT_ID=Uni of Oregon Quackathon-8207
```

Or directly in your GCP project ID from the console.

### For Vercel Deployment

1. Go to Vercel project settings
2. Navigate to **Environment Variables**
3. Add: `GCP_PROJECT_ID=your-project-id`
4. Make sure your Vercel project has access to GCP credentials (via service account or federated auth)

## How It Works

- **Client**: React component at `/src/pages/Gemini.jsx` displays a chat interface
- **API**: Serverless function at `/api/gemini.js` calls Gemini via Vertex AI SDK
- **Auth**: Uses Application Default Credentials (ADC) — no API keys needed
- **Model**: `gemini-2.0-flash` via Google's Generative AI SDK (`@google/genai`)

## Testing

1. Start your dev server: `npm run dev`
2. Navigate to the home page
3. Click **QUEST III: ARIA ORACLE**
4. Type a question and click **SEND**

The chat will appear if:
- ✅ ADC is properly configured (`gcloud auth application-default login`)
- ✅ Vertex AI API is enabled in your GCP project
- ✅ Your GCP account has permission to call Vertex AI models

## Troubleshooting

### "Authentication failed. Ensure ADC is configured"
Run: `gcloud auth application-default login`

### "Permission denied. Check GCP project and API enablement"
1. Verify Vertex AI API is enabled: `gcloud services list --enabled`
2. Ensure your account has `roles/aiplatform.user` role

### "Model not found"
Verify `gemini-2.0-flash` is available in your region.  
Try checking available models with the Google AI Studio or Console.

## Architecture

```
┌─────────────────────┐
│  Browser (React)    │
│  Gemini.jsx         │
│  Chat UI            │
└──────────┬──────────┘
           │ POST /api/gemini
           ↓
┌─────────────────────┐
│ Vercel Function     │
│ api/gemini.js       │
│ Uses ADC            │
└──────────┬──────────┘
           │ @google/genai
           ↓
┌─────────────────────┐
│  Google Vertex AI   │
│  gemini-2.0-flash   │
└─────────────────────┘
```
