# from pydantic_settings import BaseSettings
# import os

# class Settings(BaseSettings):
#     # LLM Configuration
#     llm_model_name: str = "meta-llama/Llama-2-7b-hf"
#     lora_adapter_path: str = "./models/lora-adapters/legal-indonesian"
#     max_tokens: int = 2048
#     temperature: float = 0.7
    
#     # Embedding Configuration
#     embedding_model_name: str = "intfloat/multilingual-e5-large"
#     embedding_dimension: int = 1024
    
#     # Database paths
#     faiss_index_path: str = "./data/legal_documents_index.faiss"
#     legal_documents_db: str = "./data/legal_documents.json"
    
#     # Whisper Configuration
#     whisper_model: str = "large"
#     whisper_language: str = "id"
    
#     # Pyannote Configuration
#     pyannote_hf_token: str = ""
    
#     # Audio Configuration
#     sample_rate: int = 16000
#     noise_cancellation_threshold: float = 0.3
    
#     # Document Configuration
#     document_upload_path: str = "./uploads/documents"
#     max_document_size: int = 50  # MB
    
#     class Config:
#         env_file = ".env"
#         case_sensitive = False

# settings = Settings()
