// Test the summary generation endpoint directly
const http = require('http');

async function testSummaryEndpoint() {
  console.log('Testing summary generation endpoint...');
  
  const testTranscript = `
    John: Let's discuss the Q3 marketing plan.
    Sarah: I think we should focus on social media.
    John: Agreed. We need to increase our budget there.
    Mike: What about the new product launch?
    Sarah: We should schedule it for August.
    John: Let's finalize that. Action item for Sarah to create the launch plan.
    Mike: I'll handle the PR outreach.
  `;

  const options = {
    hostname: 'localhost',
    port: 5001,  // Updated port to match server configuration
    path: '/api/ai/summary',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const postData = JSON.stringify({ transcript: testTranscript });

  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const parsedData = JSON.parse(data);
          if (res.statusCode === 200) {
            console.log('Success! Summary generated:');
            console.log(parsedData.summary);
          } else {
            console.error('Error:', parsedData.error);
            if (parsedData.details) {
              console.error('Details:', parsedData.details);
            }
          }
          resolve(parsedData);
        } catch (e) {
          console.error('Failed to parse response:', e);
          reject(e);
        }
      });
    });

    req.on('error', (error) => {
      console.error('Request failed:', error);
      reject(error);
    });

    req.write(postData);
    req.end();
  });
}

testSummaryEndpoint().catch(err => {
  // Handle unhandled promise rejection
  console.error('Unhandled error:', err);
});