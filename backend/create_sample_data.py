# """
# Script to create sample data and initialize the application
# Run this before starting the server for the first time
# """

# import logging
# import sys
# from pathlib import Path

# # Add parent directory to path
# sys.path.insert(0, str(Path(__file__).parent))

# from app.utils.data_loader import data_loader
# from app.services.embedding_service import embedding_service
# from app.config import settings

# logging.basicConfig(
#     level=logging.INFO,
#     format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
# )
# logger = logging.getLogger(__name__)

# def create_directories():
#     """Create necessary directories"""
#     directories = [
#         Path(settings.document_upload_path),
#         Path("./uploads/audio"),
#         Path("./models/lora-adapters"),
#         Path("./data"),
#         Path("./logs")
#     ]
    
#     for directory in directories:
#         directory.mkdir(parents=True, exist_ok=True)
#         logger.info(f"Created/verified directory: {directory}")

# def initialize_data():
#     """Initialize sample data"""
#     logger.info("=" * 60)
#     logger.info("Initializing Legal AI Suite Data")
#     logger.info("=" * 60)
    
#     # Create directories
#     logger.info("\n1. Creating directories...")
#     create_directories()
    
#     # Load embedding model for creating document embeddings
#     logger.info("\n2. Loading embedding model...")
#     try:
#         embedding_service.load_model()
#         logger.info("   ✓ Embedding model loaded")
#     except Exception as e:
#         logger.warning(f"   ⚠ Could not load embedding model: {e}")
    
#     # Initialize legal documents database
#     logger.info("\n3. Initializing legal documents database...")
#     data_loader.initialize_legal_documents_db()
    
#     logger.info("\n" + "=" * 60)
#     logger.info("Data Initialization Complete!")
#     logger.info("=" * 60)

# if __name__ == "__main__":
#     try:
#         initialize_data()
#         logger.info("\nSetup completed successfully!")
#         logger.info("You can now start the server with: python main.py")
#     except Exception as e:
#         logger.error(f"Setup failed: {e}")
#         sys.exit(1)
