# import numpy as np
# from sentence_transformers import SentenceTransformer
# import json
# import logging
# import faiss
# from app.config import settings
# from typing import List, Dict, Optional

# logger = logging.getLogger(__name__)

# class EmbeddingService:
#     def __init__(self):
#         self.model = None
#         self.faiss_index = None
#         self.documents = None
#         self.embeddings = None
    
#     def load_model(self):
#         """Load multilingual embedding model for legal documents"""
#         try:
#             logger.info(f"Loading embedding model: {settings.embedding_model_name}")
#             self.model = SentenceTransformer(settings.embedding_model_name)
#             logger.info("Embedding model loaded successfully")
#         except Exception as e:
#             logger.error(f"Error loading embedding model: {e}")
#             raise
    
#     def load_legal_documents(self):
#         """Load legal documents database"""
#         try:
#             logger.info(f"Loading legal documents from: {settings.legal_documents_db}")
#             with open(settings.legal_documents_db, 'r', encoding='utf-8') as f:
#                 self.documents = json.load(f)
            
#             # Create embeddings and FAISS index if documents exist
#             if self.documents:
#                 self._create_faiss_index()
            
#             logger.info(f"Loaded {len(self.documents)} legal documents")
#         except Exception as e:
#             logger.warning(f"Could not load legal documents: {e}")
#             self.documents = []
    
#     def _create_faiss_index(self):
#         """Create FAISS index for efficient similarity search"""
#         try:
#             logger.info("Creating FAISS index for documents...")
            
#             # Extract texts from documents
#             texts = [doc.get("content", "") for doc in self.documents]
            
#             # Create embeddings
#             self.embeddings = self.model.encode(texts, convert_to_tensor=False, show_progress_bar=True)
            
#             # Create FAISS index
#             dimension = self.embeddings.shape[1]
#             self.faiss_index = faiss.IndexFlatL2(dimension)
#             self.faiss_index.add(self.embeddings.astype('float32'))
            
#             logger.info(f"FAISS index created with {self.faiss_index.ntotal} documents")
#         except Exception as e:
#             logger.warning(f"Could not create FAISS index: {e}")
    
#     async def search_similar_documents(
#         self, 
#         query: str, 
#         limit: int = 10, 
#         min_relevance: float = 0.5,
#         doc_type: Optional[str] = None
#     ) -> List[Dict]:
#         """Search for semantically similar legal documents using FAISS"""
#         try:
#             if not self.model:
#                 self.load_model()
            
#             if not self.documents:
#                 self.load_legal_documents()
            
#             # Encode query
#             query_embedding = self.model.encode([query], convert_to_tensor=False)[0].astype('float32')
            
#             results = []
            
#             # Use FAISS index if available
#             if self.faiss_index:
#                 distances, indices = self.faiss_index.search(
#                     np.array([query_embedding]), 
#                     limit * 2  # Get more results to filter by relevance
#                 )
                
#                 for idx, distance in zip(indices[0], distances[0]):
#                     if idx < len(self.documents):
#                         doc = self.documents[idx]
#                         # Convert L2 distance to similarity score
#                         similarity = 1 / (1 + distance)
                        
#                         if similarity >= min_relevance:
#                             if doc_type is None or doc.get("document_type") == doc_type:
#                                 results.append({
#                                     "id": doc.get("id", f"doc_{idx}"),
#                                     "title": doc.get("title", "Untitled"),
#                                     "content": doc.get("content", ""),
#                                     "document_type": doc.get("document_type", "unknown"),
#                                     "relevance_score": float(similarity),
#                                     "source_url": doc.get("source_url"),
#                                     "excerpt": doc.get("content", "")[:300] + "..."
#                                 })
#             else:
#                 # Fallback to manual search
#                 for idx, doc in enumerate(self.documents):
#                     if "content" in doc:
#                         doc_embedding = self.model.encode([doc["content"]], convert_to_tensor=False)[0]
#                         similarity = np.dot(query_embedding, doc_embedding) / (
#                             np.linalg.norm(query_embedding) * np.linalg.norm(doc_embedding)
#                         )
                        
#                         if similarity >= min_relevance:
#                             if doc_type is None or doc.get("document_type") == doc_type:
#                                 results.append({
#                                     "id": doc.get("id", f"doc_{idx}"),
#                                     "title": doc.get("title", "Untitled"),
#                                     "content": doc.get("content", ""),
#                                     "document_type": doc.get("document_type", "unknown"),
#                                     "relevance_score": float(similarity),
#                                     "source_url": doc.get("source_url"),
#                                     "excerpt": doc.get("content", "")[:300] + "..."
#                                 })
            
#             # Sort by relevance and limit results
#             results = sorted(results, key=lambda x: x["relevance_score"], reverse=True)[:limit]
            
#             return results
#         except Exception as e:
#             logger.error(f"Error searching documents: {e}")
#             return []
    
#     async def create_embeddings_batch(self, texts: List[str]) -> List[List[float]]:
#         """Create embeddings for batch of texts"""
#         try:
#             if not self.model:
#                 self.load_model()
            
#             embeddings = self.model.encode(texts, convert_to_tensor=False)
#             return embeddings.tolist()
#         except Exception as e:
#             logger.error(f"Error creating embeddings: {e}")
#             raise

# embedding_service = EmbeddingService()
