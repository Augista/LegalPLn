# """
# Utility for loading and managing legal documents database
# Supports creating embeddings for new documents
# """

# import json
# import logging
# from pathlib import Path
# from typing import List, Dict
# from app.config import settings
# from app.services.embedding_service import embedding_service

# logger = logging.getLogger(__name__)

# class DataLoader:
#     """Manage legal documents database"""
    
#     @staticmethod
#     def create_sample_legal_documents() -> List[Dict]:
#         """Create sample Indonesian legal documents for testing"""
#         return [
#             {
#                 "id": "doc_1",
#                 "title": "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
#                 "content": "PEMBUKAAN: Bahwa sesungguhnya kemerdekaan itu ialah hak segala bangsa...",
#                 "document_type": "constitution",
#                 "source_url": "https://www.dpr.go.id/",
#                 "embedding": []
#             },
#             {
#                 "id": "doc_2",
#                 "title": "UU No. 8 Tahun 1997 tentang Dokumen Perusahaan",
#                 "content": "Pasal 1: Perusahaan adalah setiap bentuk usaha yang melakukan kegiatan ekonomi...",
#                 "document_type": "regulation",
#                 "source_url": "https://www.peraturan.bpk.go.id/",
#                 "embedding": []
#             },
#             {
#                 "id": "doc_3",
#                 "title": "UU No. 13 Tahun 2003 tentang Ketenagakerjaan",
#                 "content": "Pasal 1: Hubungan kerja adalah hubungan antara pengusaha dengan pekerja/buruh...",
#                 "document_type": "regulation",
#                 "source_url": "https://www.peraturan.bpk.go.id/",
#                 "embedding": []
#             },
#             {
#                 "id": "doc_4",
#                 "title": "UU No. 8 Tahun 1999 tentang Perlindungan Konsumen",
#                 "content": "Pasal 1: Konsumen adalah setiap orang pemakai barang dan/atau jasa...",
#                 "document_type": "regulation",
#                 "source_url": "https://www.peraturan.bpk.go.id/",
#                 "embedding": []
#             },
#             {
#                 "id": "doc_5",
#                 "title": "Kitab Undang-Undang Hukum Perdata (KUHPer) - Pasal 1 hingga 50",
#                 "content": "Pasal 1: Hukum adalah peraturan-peraturan yang mengikat dan dapat dipaksakan...",
#                 "document_type": "civil_code",
#                 "source_url": "https://www.peraturan.bpk.go.id/",
#                 "embedding": []
#             }
#         ]
    
#     @staticmethod
#     def initialize_legal_documents_db():
#         """Initialize legal documents database with sample data"""
#         db_path = Path(settings.legal_documents_db)
        
#         if not db_path.exists():
#             logger.info(f"Creating sample legal documents database at {db_path}")
#             documents = DataLoader.create_sample_legal_documents()
            
#             # Create embeddings for documents
#             try:
#                 if embedding_service.model:
#                     contents = [doc["content"] for doc in documents]
#                     embeddings = embedding_service.model.encode(contents, convert_to_tensor=False)
                    
#                     for i, doc in enumerate(documents):
#                         doc["embedding"] = embeddings[i].tolist()
                    
#                     logger.info("Document embeddings created")
#             except Exception as e:
#                 logger.warning(f"Could not create embeddings: {e}")
            
#             # Save to file
#             db_path.parent.mkdir(parents=True, exist_ok=True)
#             with open(db_path, 'w', encoding='utf-8') as f:
#                 json.dump(documents, f, ensure_ascii=False, indent=2)
            
#             logger.info(f"Created {len(documents)} sample legal documents")
#         else:
#             logger.info("Legal documents database already exists")
    
#     @staticmethod
#     def load_documents() -> List[Dict]:
#         """Load documents from database"""
#         try:
#             with open(settings.legal_documents_db, 'r', encoding='utf-8') as f:
#                 return json.load(f)
#         except Exception as e:
#             logger.error(f"Error loading documents: {e}")
#             return []
    
#     @staticmethod
#     def add_document(document: Dict) -> bool:
#         """Add new document to database"""
#         try:
#             documents = DataLoader.load_documents()
            
#             # Create embedding if embedding service is ready
#             if embedding_service.model:
#                 embedding = embedding_service.model.encode([document["content"]], convert_to_tensor=False)
#                 document["embedding"] = embedding[0].tolist()
            
#             documents.append(document)
            
#             with open(settings.legal_documents_db, 'w', encoding='utf-8') as f:
#                 json.dump(documents, f, ensure_ascii=False, indent=2)
            
#             logger.info(f"Added document: {document.get('id')}")
#             return True
#         except Exception as e:
#             logger.error(f"Error adding document: {e}")
#             return False

# data_loader = DataLoader()
