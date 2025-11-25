# Legal AI Suite - FastAPI Backend

Complete FastAPI backend implementation for Legal AI Suite with LLM, document analysis, semantic search, and meeting transcription.

## Features

### 1. Legal AI Assistant
- Fine-tuned LLM (Qwen/Llama/Mistral) with LoRA/QLoRA
- Indonesian legal domain specialization
- Conversation history support
- Regulation extraction

### 2. Document Analysis
- PDF, DOCX, TXT support
- Risk assessment and compliance checking
- Contract analysis
- Key points extraction

### 3. Legal Search Engine
- Semantic search with multilingual embeddings
- FAISS indexing for efficient retrieval
- Relevance scoring
- Document filtering

### 4. Meeting Transcription
- Whisper model for Indonesian transcription
- Speaker diarization (pyannote.audio)
- Noise cancellation
- WebRTC ready for real-time streaming

## Installation

### Option 1: Direct Installation

\`\`\`bash
# Install dependencies
pip install -r requirements.txt

# Copy env file
cp .env.example .env

# Edit .env with your configuration
# Add HuggingFace token for Whisper/Pyannote: PYANNOTE_HF_TOKEN=your_token

# Run server
python main.py
\`\`\`

### Option 2: Docker

\`\`\`bash
# Build image
docker build -t legal-ai-backend .

# Run container
docker-compose up -d
\`\`\`

## API Endpoints

### Health Checks
- `GET /health` - Overall health
- `GET /api/assistant/health` - LLM service status
- `GET /api/documents/health` - Document service status
- `GET /api/search/health` - Search service status
- `GET /api/transcription/health` - Transcription service status

### Legal Assistant
- `POST /api/assistant/chat` - Get legal advice

### Document Analysis
- `POST /api/documents/analyze` - Analyze legal documents

### Legal Search
- `POST /api/search/semantic` - Semantic search through legal docs

### Meeting Transcription
- `POST /api/transcription/transcribe` - Transcribe meeting audio

## Model Setup

### Required Models

1. **LLM (choose one)**
   - `meta-llama/Llama-2-7b-hf`
   - `Qwen/Qwen-7B`
   - `mistralai/Mistral-7B-v0.1`

2. **LoRA Adapters**
   - Place trained adapters in `./models/lora-adapters/legal-indonesian`

3. **Embeddings**
   - `intfloat/multilingual-e5-large`

4. **Whisper**
   - Large model automatically downloaded on first use

## Legal Documents Database

Create `./data/legal_documents.json`:

\`\`\`json
[
  {
    "id": "doc_1",
    "title": "UU No. 8 Tahun 1997 tentang Dokumen Perusahaan",
    "content": "...",
    "document_type": "regulation",
    "source_url": "...",
    "embedding": [0.1, 0.2, ...]
  }
]
\`\`\`

## Configuration

Edit `.env` for:
- LLM model and LoRA paths
- Embedding model settings
- Whisper configuration
- Pyannote speaker diarization
- Audio processing parameters

## Development

\`\`\`bash
# Install dev dependencies
pip install pytest pytest-asyncio python-multipart

# Run tests
pytest

# Format code
black app/

# Lint
flake8 app/
\`\`\`

## Notes

- Models are automatically downloaded on first run (requires internet)
- GPU recommended for faster inference
- Pyannote requires HuggingFace token
- WebRTC support ready for real-time transcription
