#!/bin/bash

# Create necessary directories
mkdir -p models data uploads/documents uploads/audio logs

# Download models (optional - on first run)
echo "Legal AI Suite Backend Starting..."

# Start FastAPI server
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
