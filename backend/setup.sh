#!/bin/bash

# Legal AI Suite Backend Setup Script

set -e

echo "=================================================="
echo "Legal AI Suite - Backend Setup"
echo "=================================================="

# Create directories
echo -e "\n1. Creating necessary directories..."
mkdir -p models/lora-adapters
mkdir -p data
mkdir -p uploads/documents
mkdir -p uploads/audio
mkdir -p logs
echo "✓ Directories created"

# Install dependencies
echo -e "\n2. Installing Python dependencies..."
if command -v pip3 &> /dev/null; then
    pip3 install -r requirements.txt
else
    pip install -r requirements.txt
fi
echo "✓ Dependencies installed"

# Setup environment
echo -e "\n3. Setting up environment..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✓ Created .env file (please update with your settings)"
else
    echo "✓ .env file already exists"
fi

# Initialize data
echo -e "\n4. Initializing sample data..."
if command -v python3 &> /dev/null; then
    python3 create_sample_data.py
else
    python create_sample_data.py
fi
echo "✓ Data initialized"

echo -e "\n=================================================="
echo "Setup completed!"
echo "=================================================="
echo -e "\nNext steps:"
echo "1. Update .env with your configuration"
echo "2. Set PYANNOTE_HF_TOKEN if using speaker diarization"
echo "3. Run: python main.py"
echo ""
