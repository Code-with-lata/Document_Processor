#!/usr/bin/env python3
"""
Local test script for the Document Processor Firebase Function
Run this to test the function locally before deployment
"""

import os
import sys
import json
from unittest.mock import Mock

# Add the functions directory to the path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'functions'))

# Set up environment variables for testing
os.environ['GEMINI_API_KEY'] = 'test_key'  # Replace with your actual key for real testing

def test_text_processing():
    """Test the function with text input"""
    print("Testing text processing...")
    
    # Import the function
    from main import process_document
    
    # Create a mock request
    mock_request = Mock()
    mock_request.method = 'POST'
    mock_request.files = {}
    mock_request.is_json = True
    mock_request.get_json.return_value = {"text": "This is a test document for processing"}
    mock_request.data = b""
    
    try:
        response = process_document(mock_request)
        print(f"Response status: {response.status}")
        print(f"Response data: {response.data}")
        return True
    except Exception as e:
        print(f"Error: {e}")
        return False

def test_cors_preflight():
    """Test CORS preflight handling"""
    print("Testing CORS preflight...")
    
    from main import process_document
    
    # Create a mock OPTIONS request
    mock_request = Mock()
    mock_request.method = 'OPTIONS'
    
    try:
        response = process_document(mock_request)
        print(f"CORS Response status: {response.status}")
        return True
    except Exception as e:
        print(f"CORS Error: {e}")
        return False

def test_no_input():
    """Test handling of no input"""
    print("Testing no input handling...")
    
    from main import process_document
    
    # Create a mock request with no data
    mock_request = Mock()
    mock_request.method = 'POST'
    mock_request.files = {}
    mock_request.is_json = False
    mock_request.data = b""
    
    try:
        response = process_document(mock_request)
        print(f"No input response status: {response.status}")
        print(f"No input response data: {response.data}")
        return response.status == 400  # Should return 400 for no input
    except Exception as e:
        print(f"No input error: {e}")
        return False

if __name__ == "__main__":
    print("=== Document Processor Local Testing ===\n")
    
    # Check if GEMINI_API_KEY is set
    if not os.getenv('GEMINI_API_KEY') or os.getenv('GEMINI_API_KEY') == 'test_key':
        print("⚠️  Warning: GEMINI_API_KEY not set or using test value")
        print("   Set your actual API key for full testing:")
        print("   export GEMINI_API_KEY='your_actual_api_key'")
        print()
    
    tests = [
        test_cors_preflight,
        test_no_input,
        test_text_processing,
    ]
    
    results = []
    for test in tests:
        print(f"Running {test.__name__}...")
        result = test()
        results.append(result)
        print(f"Result: {'✅ PASS' if result else '❌ FAIL'}\n")
    
    print("=== Test Summary ===")
    passed = sum(results)
    total = len(results)
    print(f"Passed: {passed}/{total}")
    
    if passed == total:
        print("🎉 All tests passed! Your function is ready for deployment.")
    else:
        print("⚠️  Some tests failed. Please check the errors above.")
