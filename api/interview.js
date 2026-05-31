import { GoogleGenAI } from '@google/genai';

// Initialize the Gemini client using your environment variable
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req, res) {
    // Only allow POST requests (data submission)
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { resumeText, jobChoice, customJobText } = req.body;

        // Formulate the prompt for Gemini
        const systemPrompt = `
            You are a cynical, intense tech interviewer from a dystopian corporate world.
            Analyze this candidate's resume text: "${resumeText}".
            They are applying for this role: "${jobChoice === 'job3' ? customJobText : jobChoice}".
            
            Generate the FIRST intense behavioral or technical interview question designed to catch them off guard or test their resume padding.
            Return your response as a clean JSON object with two keys: "question" and "expectedKeywords".
        `;

        // Call the Gemini API
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: systemPrompt,
            config: {
                // Enforce JSON output structure
                responseMimeType: 'application/json',
            }
        });

        const gameData = JSON.parse(response.text);

        // Send the question data back to the frontend
        return res.status(200).json(gameData);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Failed to process interview round' });
    }
}
