import { GoogleGenerativeAI } from '@google/genai';

/**
 * Vercel serverless function for Gemini API calls
 * Uses Application Default Credentials (ADC) for authentication
 * Model: gemini-2.0-flash
 */
export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    // Initialize the Google Generative AI client
    // Automatically uses Application Default Credentials (ADC)
    const client = new GoogleGenerativeAI();

    // Call Gemini 2.0 Flash model
    const response = await client.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    });

    // Extract the text response
    const textContent = response.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!textContent) {
      return res.status(500).json({
        error: 'No response from Gemini API',
      });
    }

    res.status(200).json({
      answer: textContent,
    });
  } catch (error) {
    console.error('Gemini API Error:', error);

    // Provide helpful error messages
    let errorMessage = 'Failed to get response from Gemini';

    if (error.message?.includes('UNAUTHENTICATED')) {
      errorMessage = 'Authentication failed. Ensure ADC is configured (gcloud auth application-default login)';
    } else if (error.message?.includes('PERMISSION_DENIED')) {
      errorMessage = 'Permission denied. Check GCP project and API enablement.';
    } else if (error.message?.includes('NOT_FOUND')) {
      errorMessage = 'Model not found. Ensure gemini-2.0-flash is available in your region.';
    } else if (error.message) {
      errorMessage = error.message;
    }

    res.status(500).json({
      error: errorMessage,
    });
  }
}
