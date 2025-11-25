# from fastapi import APIRouter, HTTPException, BackgroundTasks
# from fastapi.responses import StreamingResponse
# from app.models.schemas import AssistantRequest, AssistantResponse
# from app.services.llm_service import llm_service
# import logging
# import json

# logger = logging.getLogger(__name__)
# router = APIRouter()

# @router.post("/chat", response_model=AssistantResponse)
# async def chat(request: AssistantRequest):
#     """
#     Legal AI Assistant - Get legal advice from fine-tuned LLM with LoRA
    
#     - **query**: Your legal question in Indonesian or English
#     - **conversation_history**: Previous messages for context
    
#     Returns legal consultation with confidence score, sources, and relevant regulations
#     """
#     try:
#         if not llm_service.model:
#             llm_service.load_model()
        
#         history = None
#         if request.conversation_history:
#             history = [msg.dict() if hasattr(msg, 'dict') else msg for msg in request.conversation_history]
        
#         response = await llm_service.generate_response(request.query, history)
#         return AssistantResponse(**response)
#     except Exception as e:
#         logger.error(f"Error in chat endpoint: {e}")
#         raise HTTPException(status_code=500, detail=f"Error processing query: {str(e)}")

# @router.get("/chat/streaming/{query}")
# async def chat_streaming(query: str):
#     """
#     Streaming endpoint for real-time response generation
    
#     Stream legal consultation responses for better UX
#     """
#     try:
#         if not llm_service.model:
#             llm_service.load_model()
        
#         async def generate():
#             # Simulate streaming response
#             response = await llm_service.generate_response(query)
            
#             # Stream response word by word
#             words = response["response"].split()
#             for word in words:
#                 chunk = {
#                     "type": "text",
#                     "content": word + " ",
#                     "confidence": response["confidence"]
#                 }
#                 yield json.dumps(chunk).encode() + b"\n"
            
#             # Send final metadata
#             final = {
#                 "type": "complete",
#                 "sources": response["sources"],
#                 "regulations": response["relevant_regulations"]
#             }
#             yield json.dumps(final).encode() + b"\n"
        
#         return StreamingResponse(generate(), media_type="application/x-ndjson")
#     except Exception as e:
#         logger.error(f"Error in streaming endpoint: {e}")
#         raise HTTPException(status_code=500, detail=str(e))

# @router.get("/health")
# async def health():
#     """Check if LLM service is ready"""
#     return {
#         "service": "Legal Assistant",
#         "status": "ready" if llm_service.model else "loading",
#         "model": "LoRA-fine-tuned LLM (Llama/Qwen/Mistral)",
#         "device": llm_service.device,
#         "features": ["legal_qa", "contextual_response", "regulation_extraction", "streaming"]
#     }
