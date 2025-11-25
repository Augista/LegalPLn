# """
# Utility module for loading and managing AI models
# Handles lazy loading and error recovery
# """

# import logging
# from typing import Optional
# from app.services.llm_service import llm_service
# from app.services.embedding_service import embedding_service
# from app.services.transcription_service import transcription_service

# logger = logging.getLogger(__name__)

# class ModelManager:
#     """Centralized model loading and management"""
    
#     def __init__(self):
#         self.llm_ready = False
#         self.embedding_ready = False
#         self.transcription_ready = False
    
#     def load_all_models(self) -> dict:
#         """Load all models and return status"""
#         status = {
#             "llm": self._load_llm(),
#             "embedding": self._load_embedding(),
#             "transcription": self._load_transcription()
#         }
#         return status
    
#     def _load_llm(self) -> dict:
#         """Load LLM service"""
#         try:
#             logger.info("Loading LLM service...")
#             llm_service.load_model()
#             self.llm_ready = True
#             return {"status": "ready", "error": None}
#         except Exception as e:
#             logger.error(f"Failed to load LLM: {e}")
#             return {"status": "error", "error": str(e)}
    
#     def _load_embedding(self) -> dict:
#         """Load embedding service"""
#         try:
#             logger.info("Loading embedding service...")
#             embedding_service.load_model()
#             embedding_service.load_legal_documents()
#             self.embedding_ready = True
#             return {"status": "ready", "error": None}
#         except Exception as e:
#             logger.error(f"Failed to load embeddings: {e}")
#             return {"status": "error", "error": str(e)}
    
#     def _load_transcription(self) -> dict:
#         """Load transcription service"""
#         try:
#             logger.info("Loading transcription service...")
#             transcription_service.load_model()
#             self.transcription_ready = True
#             return {"status": "ready", "error": None}
#         except Exception as e:
#             logger.error(f"Failed to load transcription: {e}")
#             return {"status": "error", "error": str(e)}
    
#     def get_status(self) -> dict:
#         """Get current model status"""
#         return {
#             "llm": "ready" if self.llm_ready else "not_loaded",
#             "embedding": "ready" if self.embedding_ready else "not_loaded",
#             "transcription": "ready" if self.transcription_ready else "not_loaded"
#         }

# # Global model manager instance
# model_manager = ModelManager()
