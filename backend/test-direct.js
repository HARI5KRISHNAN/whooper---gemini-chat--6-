// Simple direct test of the Gemini API
const { GoogleGenerativeAI } = require('@google/generative-ai');

// API key
const apiKey = 'AIzaSyAkU4yRwQPwljYGos5HcZxo1GBlHSSw1cQ';

// Initialize the API client
const genAI = new GoogleGenerativeAI(apiKey);

// Create a model
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

async function run() {
  console.log('Testing Gemini API with direct approach...');
  
  try {
    // Generate a simple response
    const result = await model.generateContent('Hello, write a short greeting');
    console.log('Success! Response:', result.response.text());
  } catch (error) {
    console.error('Error:', error);
  }
}

run();