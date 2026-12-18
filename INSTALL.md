# YouTube Chat Assistant with Python RAG

## Overview
Chrome extension that lets you chat with YouTube videos in real-time using a Python-based RAG (Retrieval-Augmented Generation) pipeline.

## Architecture
- **Chrome Extension (JavaScript)**: Handles YouTube API integration, transcript fetching, and UI
- **Python RAG Server**: Processes transcripts and generates responses using retrieval-augmented generation

## Setup

### 1. Python Setup
```bash
# Clone/download this project
cd youtube-chat-assistant

# Install Python dependencies
pip install -r python/requirements.txt
```

### 2. Start the Python RAG Server
```bash
python python/rag_server.py
```
The server will run on `http://localhost:5000`

### 3. Chrome Extension Setup
```bash
# Open Chrome and navigate to extensions
chrome://extensions/

# Enable "Developer mode" (toggle in top-right)

# Click "Load unpacked" and select this project directory
```

### 4. Add YouTube API Key
The extension needs a YouTube Data API key to fetch video info and captions:
- Get a free API key from: https://console.cloud.google.com/
- Edit `popup.js` and set: `const YOUTUBE_API_KEY = 'YOUR_KEY_HERE'`
- Or the extension will prompt you when you open it

## How to Use

1. Navigate to any YouTube video (`youtube.com/watch`)
2. Click the extension icon to open the chat popup
3. The extension will attempt to load the video transcript (if available)
4. Type your question in the input field and press Send (or Enter)
5. The Python RAG pipeline will analyze the transcript and return a response

## RAG Pipeline (Python)

The Python server implements a simple but effective RAG pipeline:

**Retrieve**: Finds the most relevant transcript sections based on keyword overlap between your query and the video content.

**Generate**: Creates a concise response based on the retrieved sections. Currently handles:
- "what/about" questions - summarizes the video content
- "how" questions - explains processes from the video
- "when" questions - finds timing references
- "who" questions - identifies people/entities

**Example queries**:
- "What is this video about?"
- "How does this work?"
- "When does X happen?"
- "Who is mentioned?"

## Files Structure
```
youtube-chat-assistant/
├── manifest.json          # Chrome extension manifest
├── popup.html             # Chat UI popup
├── popup.js               # Extension logic (calls Python RAG server)
├── content.js             # YouTube page content script
├── background.js          # Minimal background script
├── INSTALL.md             # This file
└── python/
    ├── rag_server.py      # Python Flask server with RAG pipeline
    ├── requirements.txt   # Python dependencies (flask, flask-cors)
    └── (empty)            # Additional Python modules can be added
```

## Development

### Adding LLM Integration
To integrate with an LLM (OpenAI, Anthropic, etc.), edit `python/rag_server.py` and replace the `generate_response()` function with your LLM call. The function already receives the query and retrieved sections as context.

### Customizing Retrieval
Modify `retrieve_relevant_sections()` in `python/rag_server.py` to use more advanced retrieval:
- sentence-transformers + FAISS for semantic search
- Keyphrase extraction
- Different similarity metrics

## Requirements
- Python 3.8+
- Chrome browser
- YouTube Data API key (free, optional but recommended)