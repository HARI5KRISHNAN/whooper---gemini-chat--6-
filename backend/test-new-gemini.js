// Test script for the new Gemini package
const { GoogleGenAI } = require('@google/genai');

// Use the API key directly for testing
const apiKey = 'AIzaSyAkU4yRwQPwljYGos5HcZxo1GBlHSSw1cQ';
const ai = new GoogleGenAI({ apiKey });

async function testGeminiAPI() {
  try {
    console.log('Testing Gemini API connection with new package...');
    
    const response = await ai.models.generateContent({
      model: 'gemini-1.0-pro',
      contents: 'Write a short greeting'
    });
    
    console.log('API connection successful!');
    console.log('Response:', response.text);
    return true;
  } catch (error) {
    console.error('API connection failed:', error.message);
    console.error('Error details:', error);
    return false;
  }
}

// Run the test
testGeminiAPI();