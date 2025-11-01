import { Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const generateSummary = async (req: Request, res: Response) => {
    try {
        const { transcript } = req.body;

        if (!transcript) {
            return res.status(400).json({ error: 'Transcript is required' });
        }

        // Get API key from environment variables
        const apiKey = process.env.GEMINI_API_KEY;
        
        if (!apiKey) {
            return res.status(500).json({ error: 'API key not found in environment variables' });
        }

        // Initialize the Gemini AI client with explicit API version
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ 
            model: 'gemini-pro',
            apiVersion: 'v1beta' // Explicitly set API version
        });

        const prompt = `Provide a concise summary of the following meeting transcript. Use bullet points for key decisions and action items:\n\n${transcript}`;

        try {
            console.log('Sending request to Gemini API...');
            const result = await model.generateContent(prompt);
            const summary = result.response.text();
            console.log('Successfully received summary from Gemini API');
            
            return res.status(200).json({ summary });
        } catch (genError: any) {
            console.error('Gemini API error:', genError);
            return res.status(500).json({ 
                error: 'Failed to generate summary', 
                details: genError.message || 'Unknown error with Gemini API'
            });
        }
    } catch (error: any) {
        console.error('Error generating summary:', error);
        return res.status(500).json({ error: 'Failed to generate summary' });
    }
};