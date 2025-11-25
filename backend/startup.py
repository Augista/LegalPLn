"""
Startup script to initialize models and services
Run before starting the FastAPI server
"""

import logging
from app.services.llm_service import llm_service
from app.services.embedding_service import embedding_service
from app.services.transcription_service import transcription_service
from app.config import settings

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def initialize_services():
    """Initialize all AI services"""
    logger.info("=" * 60)
    logger.info("Initializing Legal AI Suite Services")
    logger.info("=" * 60)
    
    try:
        logger.info("\n1. Initializing LLM Service (LoRA-fine-tuned)...")
        llm_service.load_model()
        logger.info("   ✓ LLM Service initialized")
    except Exception as e:
        logger.error(f"   ✗ Failed to initialize LLM: {e}")
    
    try:
        logger.info("\n2. Initializing Embedding Service...")
        embedding_service.load_model()
        embedding_service.load_legal_documents()
        logger.info("   ✓ Embedding Service initialized")
    except Exception as e:
        logger.error(f"   ✗ Failed to initialize Embeddings: {e}")
    
    try:
        logger.info("\n3. Initializing Transcription Service (Whisper)...")
        transcription_service.load_model()
        logger.info("   ✓ Transcription Service initialized")
    except Exception as e:
        logger.error(f"   ✗ Failed to initialize Transcription: {e}")
    
    logger.info("\n" + "=" * 60)
    logger.info("Service Initialization Complete!")
    logger.info("=" * 60 + "\n")

if __name__ == "__main__":
    initialize_services()
