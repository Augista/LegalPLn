# Legal AI Suite - Deployment Guide

## Prerequisites

- Python 3.8+
- 8GB+ RAM (16GB+ recommended for LLM inference)
- GPU (NVIDIA) for optimal performance
- CUDA 11.8+ (if using GPU)

## Local Development

\`\`\`bash
# 1. Clone repository
git clone <repo>
cd backend

# 2. Run setup script
chmod +x setup.sh
./setup.sh

# 3. Update .env with your configuration
nano .env

# 4. Start server
python main.py
\`\`\`

Server will be available at: http://localhost:8000

## Docker Deployment

\`\`\`bash
# Build image
docker build -t legal-ai-suite:latest .

# Run container
docker run -p 8000:8000 \
  --gpus all \
  -v ./models:/app/models \
  -v ./data:/app/data \
  -e PYANNOTE_HF_TOKEN=$HF_TOKEN \
  legal-ai-suite:latest
\`\`\`

## Docker Compose

\`\`\`bash
docker-compose up -d
\`\`\`

## Production Deployment (Vercel/Railway/AWS)

### Environment Variables Required

\`\`\`
LLM_MODEL_NAME=meta-llama/Llama-2-7b-hf
LORA_ADAPTER_PATH=./models/lora-adapters/legal-indonesian
EMBEDDING_MODEL_NAME=intfloat/multilingual-e5-large
WHISPER_MODEL=large
WHISPER_LANGUAGE=id
PYANNOTE_HF_TOKEN=<your_hf_token>
\`\`\`

### Vercel

Create `vercel.json`:
\`\`\`json
{
  "builds": [
    {
      "src": "main.py",
      "use": "@vercel/python"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "main.py"
    }
  ],
  "env": {
    "PYTHON_VERSION": "3.11"
  }
}
\`\`\`

Deploy:
\`\`\`bash
vercel deploy
\`\`\`

### Railway

\`\`\`bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
\`\`\`

### AWS EC2

\`\`\`bash
# 1. Launch EC2 instance (Ubuntu 22.04, t3.xlarge+)

# 2. SSH into instance
ssh -i your-key.pem ubuntu@<ip>

# 3. Install dependencies
sudo apt update
sudo apt install python3.11 python3-pip git

# 4. Clone and setup
git clone <repo>
cd backend
pip install -r requirements.txt

# 5. Run with Gunicorn
pip install gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app --bind 0.0.0.0:8000
\`\`\`

## Performance Tuning

### Model Loading
- Use LORA adapters for faster loading
- Load models on startup (lifespan events)
- Cache embeddings for frequently searched documents

### GPU Optimization
- Enable mixed precision (fp16)
- Use quantization (4-bit with bitsandbytes)
- Batch process embeddings

### Server Optimization
- Use uvicorn workers for concurrency
- Enable caching with Redis (optional)
- Use async/await throughout

## Monitoring

### Health Checks

\`\`\`bash
# Check overall health
curl http://localhost:8000/health

# Check specific services
curl http://localhost:8000/api/assistant/health
curl http://localhost:8000/api/documents/health
curl http://localhost:8000/api/search/health
curl http://localhost:8000/api/transcription/health
\`\`\`

### Logging

Configure logging level in `.env`:
\`\`\`
LOG_LEVEL=INFO
\`\`\`

### Metrics

Enable Prometheus metrics (future enhancement):
\`\`\`python
from prometheus_client import Counter, Histogram
\`\`\`

## Troubleshooting

### Out of Memory
- Reduce batch size
- Use smaller quantization (8-bit)
- Enable CPU offloading

### Slow Inference
- Ensure GPU is being used
- Check temperature (should be managed by CUDA)
- Profile with: `python -m cProfile main.py`

### Model Download Issues
- Verify internet connection
- Check HuggingFace token
- Manually download: `python -c "from transformers import AutoModel; AutoModel.from_pretrained('model_name')"`

## Scaling

### Horizontal Scaling
- Use load balancer (nginx, traefik)
- Deploy multiple instances
- Shared model cache/database

### Vertical Scaling
- Use GPU instances (A100, V100)
- Increase RAM to 32GB+
- Enable distributed inference

## Security

- Use HTTPS in production
- Authenticate API requests
- Rate limiting (FastAPI-Limiter)
- Input validation (Pydantic)
- Secure environment variables
\`\`\`
