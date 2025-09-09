# Firebase Functions Deployment Guide

This guide will help you deploy the Document Processor to Firebase Functions.

## Prerequisites

1. **Firebase CLI**: Install Firebase CLI
   ```bash
   npm install -g firebase-tools
   ```

2. **Google Cloud SDK**: Install Google Cloud SDK
   ```bash
   # Follow instructions at: https://cloud.google.com/sdk/docs/install
   ```

3. **Firebase Project**: Create a Firebase project at https://console.firebase.google.com/

## Setup

1. **Login to Firebase**:
   ```bash
   firebase login
   ```

2. **Initialize Firebase in your project**:
   ```bash
   firebase init functions
   ```
   - Select your Firebase project
   - Choose Python as the language
   - Use the existing functions directory

3. **Set up environment variables**:
   ```bash
   # Set your Gemini API key
   firebase functions:config:set gemini.api_key="your_gemini_api_key_here"
   ```

4. **Update the code to use Firebase config** (if needed):
   The current code uses environment variables. For production, you might want to use Firebase config:
   ```python
   from firebase_functions import https_fn
   from firebase_admin import initialize_app
   
   # Get config
   config = https_fn.config()
   API_KEY = config.gemini.api_key
   ```

## Deployment

1. **Deploy the function**:
   ```bash
   firebase deploy --only functions
   ```

2. **Deploy everything**:
   ```bash
   firebase deploy
   ```

## Testing

After deployment, you can test your function:

1. **Get the function URL**:
   ```bash
   firebase functions:list
   ```

2. **Test with curl**:
   ```bash
   curl -X POST https://your-region-your-project.cloudfunctions.net/process_document \
     -H "Content-Type: application/json" \
     -d '{"text": "Hello, this is a test document"}'
   ```

## Environment Variables

The function expects the following environment variables:
- `GEMINI_API_KEY`: Your Google Gemini AI API key

## Function Configuration

The function is configured with:
- **Memory**: 1GB
- **Timeout**: 300 seconds (5 minutes)
- **Max Instances**: 5
- **CORS**: Enabled for all origins

## Troubleshooting

1. **Check logs**:
   ```bash
   firebase functions:log
   ```

2. **Local testing**:
   ```bash
   firebase functions:shell
   ```

3. **Common issues**:
   - Make sure all dependencies are in `functions/requirements.txt`
   - Check that environment variables are set correctly
   - Verify the function has sufficient memory and timeout for OCR processing

## Cost Optimization

- The function is configured with `max_instances=5` to control costs
- Consider using Cloud Storage for large file processing
- Monitor usage in the Firebase Console

## Security

- The function accepts CORS from all origins (`*`). For production, restrict this to your domain
- API keys are stored as environment variables
- Consider implementing authentication for production use
