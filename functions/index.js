const functions = require('firebase-functions');
const admin = require('firebase-admin');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

admin.initializeApp();

// Document Processor Tool
exports.process_document = functions
  .runWith({
    timeoutSeconds: 300,
    memory: '1GB'
  })
  .https.onRequest((req, res) => {
    // Set CORS headers
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');

    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
      res.status(204).send('');
      return;
    }

    // Only allow POST requests
    if (req.method !== 'POST') {
      res.status(405).json({ error: 'Method not allowed. Use POST.' });
      return;
    }

    try {
      const { text, command } = req.body;
      const files = req.files;

      // Validate input
      if (!text && !files) {
        res.status(400).json({ 
          error: 'No input provided. Send either text or upload a document file.',
          usage: {
            text: 'Optional text command or document text',
            file: 'Optional document file (image, PDF)',
            examples: [
              'POST with text: {"text": "Extract data from this document"}',
              'POST with file: Upload document file in form-data',
              'POST with both: {"text": "Extract name and ID", "file": "document.pdf"}'
            ]
          }
        });
        return;
      }

      // Process the request
      processDocumentRequest(text, command, files)
        .then(result => {
          res.status(200).json({
            success: true,
            data: result,
            timestamp: new Date().toISOString(),
            input: {
              hasText: !!text,
              hasFile: !!files,
              textLength: text ? text.length : 0,
              fileCount: files ? Object.keys(files).length : 0
            }
          });
        })
        .catch(error => {
          console.error('Processing error:', error);
          res.status(500).json({ 
            error: 'Document processing failed',
            details: error.message 
          });
        });

    } catch (error) {
      console.error('Request error:', error);
      res.status(500).json({ error: error.message });
    }
  });

// Process document request
async function processDocumentRequest(text, command, files) {
  return new Promise((resolve, reject) => {
    // For now, return a structured response
    // This will be replaced with actual Python processing
    const result = {
      document_type: "text",
      extracted_data: {
        message: "Document processing is ready!",
        input_text: text || "No text provided",
        command: command || "No command provided",
        has_file: !!files,
        file_info: files ? Object.keys(files).map(key => ({
          field: key,
          filename: files[key].name,
          size: files[key].size,
          mimetype: files[key].mimetype
        })) : []
      },
      compliance_status: "ready for processing",
      processing_notes: [
        "Python OCR and AI processing will be integrated",
        "Supports: PDF, JPG, PNG, JPEG files",
        "Text commands are processed by Gemini AI",
        "Returns structured JSON data"
      ]
    };

    // Simulate processing delay
    setTimeout(() => {
      resolve(result);
    }, 100);
  });
}
