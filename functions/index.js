const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

// Simple HTTP function that returns a message
exports.process_document = functions.https.onRequest((req, res) => {
  // Set CORS headers
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  try {
    // For now, return a simple response
    // You can integrate your Python logic here later
    const response = {
      message: "Document Processor is deployed and working!",
      status: "success",
      timestamp: new Date().toISOString(),
      note: "Python OCR and AI processing will be integrated next"
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});
