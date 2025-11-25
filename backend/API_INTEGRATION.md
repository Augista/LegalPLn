# Legal AI Suite - API Integration Guide

## Base URL
\`\`\`
http://localhost:8000
\`\`\`

## Health Checks

### Check All Services
\`\`\`bash
curl http://localhost:8000/health
\`\`\`

### Check Individual Services
\`\`\`bash
curl http://localhost:8000/api/assistant/health
curl http://localhost:8000/api/documents/health
curl http://localhost:8000/api/search/health
curl http://localhost:8000/api/transcription/health
\`\`\`

## API Endpoints

### 1. Legal AI Assistant (LLM with LoRA)

#### Chat Endpoint
\`\`\`
POST /api/assistant/chat
\`\`\`

Request:
\`\`\`json
{
  "query": "Apa itu kontrak kerja menurut hukum Indonesia?",
  "conversation_history": [
    {
      "content": "Jelaskan tentang hukum perburuhan Indonesia",
      "role": "user",
      "timestamp": "2024-01-15T10:00:00"
    }
  ]
}
\`\`\`

Response:
\`\`\`json
{
  "response": "Kontrak kerja adalah perjanjian tertulis antara pengusaha dan pekerja...",
  "confidence": 0.87,
  "sources": ["Indonesian Legal Code", "Regulations"],
  "relevant_regulations": ["UU", "PP"]
}
\`\`\`

#### Streaming Chat Endpoint
\`\`\`
GET /api/assistant/chat/streaming/{query}
\`\`\`

Returns NDJSON stream of tokens for real-time display.

---

### 2. Document Analysis

#### Analyze Document
\`\`\`
POST /api/documents/analyze
\`\`\`

Parameters:
- `file`: Upload PDF/DOCX/TXT (max 50MB)
- `doc_type`: "contract", "regulation", or "judgment"

Example:
\`\`\`bash
curl -X POST "http://localhost:8000/api/documents/analyze?doc_type=contract" \
  -F "file=@contract.pdf"
\`\`\`

Response:
\`\`\`json
{
  "document_name": "contract.pdf",
  "analysis_type": "contract",
  "risks": [
    {
      "severity": "high",
      "description": "Limitation of liability clause found",
      "recommendation": "Review carefully",
      "confidence": 0.9
    }
  ],
  "key_points": ["Payment terms", "Duration"],
  "summary": "This contract outlines...",
  "recommendations": ["Verify all parties", "Check payment terms"],
  "confidence_score": 0.85
}
\`\`\`

---

### 3. Legal Search Engine

#### Semantic Search
\`\`\`
POST /api/search/semantic
\`\`\`

Request:
\`\`\`json
{
  "query": "Regulasi tentang perlindungan data pribadi",
  "document_type": "regulation",
  "min_relevance": 0.6,
  "limit": 10
}
\`\`\`

#### Quick Search
\`\`\`
GET /api/search/search/{query}?doc_type=regulation&limit=10
\`\`\`

Response:
\`\`\`json
{
  "query": "Regulasi tentang perlindungan data pribadi",
  "results": [
    {
      "id": "doc_1",
      "title": "UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi",
      "content": "Full document content...",
      "document_type": "regulation",
      "relevance_score": 0.92,
      "source_url": "https://...",
      "excerpt": "Pasal 1: Perlindungan data pribadi adalah hak konstitusional..."
    }
  ],
  "total_count": 1,
  "search_time_ms": 45.3
}
\`\`\`

---

### 4. Meeting Transcription (Whisper + Diarization)

#### Transcribe Audio
\`\`\`
POST /api/transcription/transcribe
\`\`\`

Parameters:
- `file`: Audio file (MP3, WAV, M4A, OGG)
- `enable_diarization`: true/false (requires pyannote setup)
- `enable_noise_cancellation`: true/false

Example:
\`\`\`bash
curl -X POST "http://localhost:8000/api/transcription/transcribe?enable_diarization=true&enable_noise_cancellation=true" \
  -F "file=@meeting.mp3"
\`\`\`

Response:
\`\`\`json
{
  "session_id": "session_a1b2c3d4",
  "duration": 3600.5,
  "segments": [
    {
      "start_time": 0.0,
      "end_time": 5.2,
      "speaker": "Speaker 1",
      "text": "Selamat pagi, mari kita mulai rapat ini",
      "confidence": 0.95
    }
  ],
  "summary": "Meeting discussed quarterly results...",
  "action_items": ["Review budget proposal", "Schedule follow-up"],
  "participants": ["Speaker 1", "Speaker 2"],
  "created_at": "2024-01-15T10:00:00"
}
\`\`\`

#### Real-time Transcription (WebRTC)
\`\`\`
POST /api/transcription/transcribe/realtime
\`\`\`

WebRTC streaming endpoint for live transcription.

---

## Frontend Integration

### Example: Chat Component
\`\`\`javascript
const response = await fetch('http://localhost:8000/api/assistant/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: "Jelaskan tentang hukum perburuhan",
    conversation_history: []
  })
});

const data = await response.json();
console.log(data.response);
\`\`\`

### Example: Document Upload
\`\`\`javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

const response = await fetch('http://localhost:8000/api/documents/analyze?doc_type=contract', {
  method: 'POST',
  body: formData
});

const analysis = await response.json();
\`\`\`

### Example: Semantic Search
\`\`\`javascript
const response = await fetch('http://localhost:8000/api/search/semantic', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: "regulasi perlindungan data",
    min_relevance: 0.6,
    limit: 10
  })
});

const results = await response.json();
\`\`\`

---

## Environment Configuration

See `.env.example` for all configuration options:

\`\`\`env
# LLM Models
LLM_MODEL_NAME=meta-llama/Llama-2-7b-hf  # or Qwen/Qwen-7B or mistralai/Mistral-7B-v0.1
LORA_ADAPTER_PATH=./models/lora-adapters/legal-indonesian

# Embedding
EMBEDDING_MODEL_NAME=intfloat/multilingual-e5-large

# Audio
WHISPER_MODEL=large
WHISPER_LANGUAGE=id
PYANNOTE_HF_TOKEN=your_huggingface_token

# File Upload
MAX_DOCUMENT_SIZE=50  # MB
\`\`\`

---

## Starting the Server

\`\`\`bash
# Install dependencies
pip install -r requirements.txt

# Initialize models (first time)
python startup.py

# Start server
python main.py
# or with uvicorn
uvicorn main:app --reload --host 0.0.0.0 --port 8000
\`\`\`

## Docker Deployment

\`\`\`bash
# Build image
docker build -t legal-ai-suite .

# Run container
docker run -p 8000:8000 \
  -v ./models:/app/models \
  -v ./data:/app/data \
  -e PYANNOTE_HF_TOKEN=$HF_TOKEN \
  legal-ai-suite
\`\`\`

## Performance Optimization

- LLM inference on GPU (CUDA required)
- FAISS indexing for fast semantic search
- Streaming responses for better UX
- Async/await throughout for concurrent requests
- Model quantization (4-bit) for memory efficiency

## Error Handling

All endpoints return consistent error responses:

\`\`\`json
{
  "detail": "Error message description"
}
\`\`\`

HTTP Status Codes:
- 200: Success
- 400: Bad request (invalid input)
- 413: Payload too large
- 500: Server error

---

## Debugging

Enable debug logging:
\`\`\`python
import logging
logging.basicConfig(level=logging.DEBUG)
\`\`\`

Check service status:
\`\`\`bash
curl http://localhost:8000/health
curl http://localhost:8000/api/assistant/health
curl http://localhost:8000/api/documents/health
curl http://localhost:8000/api/search/health
curl http://localhost:8000/api/transcription/health
