# from fastapi import APIRouter, HTTPException, Query
# from app.models.schemas import SearchRequest, SearchResponse
# from app.services.embedding_service import embedding_service
# import time
# import logging

# logger = logging.getLogger(__name__)
# router = APIRouter()

# @router.post("/semantic", response_model=SearchResponse)
# async def semantic_search(request: SearchRequest):
#     """
#     Semantic search through legal documents using embeddings
    
#     - **query**: Your search query in Indonesian
#     - **document_type**: Filter by contract, regulation, judgment, etc. (optional)
#     - **min_relevance**: Minimum relevance score 0.0-1.0 (default 0.5)
#     - **limit**: Maximum results to return (default 10)
    
#     Returns semantically similar legal documents with relevance scores
#     """
#     try:
#         if not embedding_service.model:
#             embedding_service.load_model()
#             embedding_service.load_legal_documents()
        
#         start_time = time.time()
#         logger.info(f"Semantic search for: {request.query}")
        
#         results = await embedding_service.search_similar_documents(
#             request.query,
#             limit=request.limit,
#             min_relevance=request.min_relevance,
#             doc_type=request.document_type
#         )
        
#         search_time_ms = (time.time() - start_time) * 1000
#         logger.info(f"Search completed in {search_time_ms:.2f}ms, found {len(results)} results")
        
#         return SearchResponse(
#             query=request.query,
#             results=results,
#             total_count=len(results),
#             search_time_ms=search_time_ms
#         )
#     except Exception as e:
#         logger.error(f"Error in semantic search: {e}")
#         raise HTTPException(status_code=500, detail=f"Error in semantic search: {str(e)}")

# @router.get("/search/{query}")
# async def quick_search(
#     query: str,
#     doc_type: str = Query(None, description="Document type filter"),
#     limit: int = Query(10, ge=1, le=100, description="Max results")
# ):
#     """
#     Quick search endpoint with URL parameters
    
#     Simple semantic search with query parameters
#     """
#     try:
#         request = SearchRequest(query=query, document_type=doc_type, limit=limit)
#         return await semantic_search(request)
#     except Exception as e:
#         logger.error(f"Error in quick search: {e}")
#         raise HTTPException(status_code=500, detail=str(e))

# @router.get("/health")
# async def health():
#     """Check search service status"""
#     return {
#         "service": "Legal Search Engine",
#         "status": "ready" if embedding_service.model else "loading",
#         "documents_loaded": len(embedding_service.documents) if embedding_service.documents else 0,
#         "model": "Multilingual E5 Large",
#         "features": ["semantic_search", "faiss_indexing", "multi_language", "type_filtering"]
#     }
