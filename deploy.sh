#!/bin/bash

# Simple deployment script for Document Processor
echo "🚀 Deploying Document Processor to Firebase Functions..."

# Set your Gemini API key here (replace with your actual key)
export GEMINI_API_KEY="your_gemini_api_key_here"

# Deploy using Firebase CLI
echo "📦 Deploying function..."
firebase deploy --only functions

echo "✅ Deployment complete!"
echo "🔗 Your function will be available at:"
echo "https://us-central1-aeologic-ai.cloudfunctions.net/process_document"
