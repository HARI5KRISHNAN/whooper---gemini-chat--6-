// Simple script to test Gemini API connection
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Use the API key directly for testing
const apiKey = 'AIzaSyAkU4yRwQPwljYGos5HcZxo1GBlHSSw1cQ';
const genAI = new GoogleGenerativeAI(apiKey);

async function testGeminiAPI() {
  try {
    console.log('Testing Gemini API connection...');
    
    // Create a model instance with the correct model name
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    // Generate a simple response
    const result = await model.generateContent('Write a short greeting');
    const response = result.response.text();
    
    console.log('API connection successful!');
    console.log('Response:', response);
    return true;
  } catch (error) {
    console.error('API connection failed:', error.message);
    console.error('Error details:', error);
    return false;
  }
}

// Run the test
testGeminiAPI();