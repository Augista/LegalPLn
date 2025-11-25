# Legal AI Suite - Quick Start Guide

## 30-Second Setup

\`\`\`bash
# 1. Setup backend
cd backend
chmod +x setup.sh
./setup.sh

# 2. Start backend
python main.py

# 3. In another terminal, start frontend
cd ..
npm run dev

# 4. Visit http://localhost:3000
\`\`\`

## 5-Minute Full Setup

### Backend

\`\`\`bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Copy and edit environment
cp .env.example .env
# Edit .env: set PYANNOTE_HF_TOKEN if needed

# Create sample data
python create_sample_data.py

# Start server (runs on http://localhost:8000)
python main.py
\`\`\`

### Frontend

\`\`\`bash
cd ..

# Create env file
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > app/.env.local

# Install and run
npm install
npm run dev

# Visit http://localhost:3000
\`\`\`

## Test Everything Works

\`\`\`bash
# In new terminal, test backend
curl http://localhost:8000/health

# Test API endpoints
curl -X POST http://localhost:8000/api/assistant/chat \
  -H "Content-Type: application/json" \
  -d '{"query":"Apa itu hukum?"}'

# Test frontend connection
curl http://localhost:3000/test-integration
\`\`\`

## Key Endpoints

- **Legal Assistant**: POST \`/api/assistant/chat\`
- **Document Analysis**: POST \`/api/documents/analyze\`
- **Legal Search**: POST \`/api/search/semantic\`
- **Meeting Transcription**: POST \`/api/transcription/transcribe\`
- **API Docs**: http://localhost:8000/docs

## Configuration

### For Fine-tuned Models

1. Place LoRA adapters in: \`backend/models/lora-adapters/legal-indonesian\`
2. Update \`backend/.env\`:
   \`\`\`
   LORA_ADAPTER_PATH=./models/lora-adapters/legal-indonesian
   \`\`\`

### For Speaker Diarization

1. Get HuggingFace token: https://huggingface.co/settings/tokens
2. Set in \`backend/.env\`:
   \`\`\`
   PYANNOTE_HF_TOKEN=your_token_here
   \`\`\`

## Features Ready to Use

✅ Legal AI Assistant with LoRA fine-tuned models
✅ Document analysis with risk assessment
✅ Semantic search through legal database
✅ Meeting transcription with speaker diarization
✅ White/clean UI theme
✅ Responsive design (mobile & desktop)
✅ Real-time streaming responses
✅ Noise cancellation
✅ Indonesian language support

## Next Steps

1. Upload your legal documents to database
2. Fine-tune LLM with your domain data
3. Customize prompts in backend services
4. Deploy to production
5. Monitor performance

## Support

- Backend API docs: http://localhost:8000/docs
- Common issues: See backend/README.md
- Deployment: See backend/DEPLOYMENT.md
- Integration: See FRONTEND_BACKEND_INTEGRATION.md
