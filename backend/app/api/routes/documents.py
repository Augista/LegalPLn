# from fastapi import APIRouter, UploadFile, File, HTTPException, Query
# from app.models.schemas import DocumentAnalysisRequest, AnalysisResult
# from app.services.document_service import document_service
# import logging
# import os
# from app.config import settings

# logger = logging.getLogger(__name__)
# router = APIRouter()

# @router.post("/analyze", response_model=AnalysisResult)
# async def analyze_document(
#     file: UploadFile = File(...), 
#     doc_type: str = Query("contract", description="Document type: contract, regulation, or judgment")
# ):
#     """
#     Analyze legal documents for risks and compliance
    
#     - **file**: PDF, DOCX, or TXT document (max 50MB)
#     - **doc_type**: Type of document (contract, regulation, judgment)
    
#     Returns analysis with risk assessment, key points, and recommendations
#     """
#     try:
#         allowed_types = settings.allowed_document_types.split(',')
#         file_ext = file.filename.split('.')[-1].lower()
        
#         if file_ext not in allowed_types:
#             raise HTTPException(status_code=400, detail=f"File type .{file_ext} not allowed")
        
#         # Check file size
#         contents = await file.read()
#         file_size_mb = len(contents) / (1024 * 1024)
#         if file_size_mb > settings.max_document_size:
#             raise HTTPException(status_code=413, detail=f"File too large (max {settings.max_document_size}MB)")
        
#         # Save uploaded file
#         os.makedirs(settings.document_upload_path, exist_ok=True)
#         file_path = os.path.join(settings.document_upload_path, file.filename)
        
#         with open(file_path, "wb") as f:
#             f.write(contents)
        
#         # Extract text based on file type
#         if file_ext == 'pdf':
#             text = await document_service.extract_text_from_pdf(file_path)
#         elif file_ext == 'docx':
#             text = await document_service.extract_text_from_docx(file_path)
#         else:
#             text = await document_service.extract_text_from_txt(file_path)
        
#         if not text or len(text.strip()) == 0:
#             raise HTTPException(status_code=400, detail="No readable text found in document")
        
#         # Analyze document
#         analysis = await document_service.analyze_document(text, doc_type)
        
#         return AnalysisResult(
#             document_name=file.filename,
#             analysis_type=doc_type,
#             **analysis
#         )
#     except HTTPException:
#         raise
#     except Exception as e:
#         logger.error(f"Error analyzing document: {e}")
#         raise HTTPException(status_code=500, detail=f"Error analyzing document: {str(e)}")

# @router.get("/health")
# async def health():
#     """Check document analysis service status"""
#     return {
#         "service": "Document Analysis",
#         "status": "ready",
#         "max_file_size_mb": settings.max_document_size,
#         "supported_formats": settings.allowed_document_types.split(','),
#         "features": ["risk_assessment", "key_point_extraction", "contract_analysis"]
#     }
