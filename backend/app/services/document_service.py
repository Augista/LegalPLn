# import PyPDF2
# from docx import Document
# import logging
# from app.config import settings

# logger = logging.getLogger(__name__)

# class DocumentService:
#     @staticmethod
#     async def extract_text_from_pdf(file_path: str) -> str:
#         """Extract text from PDF document"""
#         try:
#             text = ""
#             with open(file_path, 'rb') as file:
#                 pdf_reader = PyPDF2.PdfReader(file)
#                 for page in pdf_reader.pages:
#                     text += page.extract_text() + "\n"
#             return text
#         except Exception as e:
#             logger.error(f"Error extracting PDF text: {e}")
#             raise
    
#     @staticmethod
#     async def extract_text_from_docx(file_path: str) -> str:
#         """Extract text from Word document"""
#         try:
#             doc = Document(file_path)
#             text = "\n".join([para.text for para in doc.paragraphs])
#             return text
#         except Exception as e:
#             logger.error(f"Error extracting DOCX text: {e}")
#             raise
    
#     @staticmethod
#     async def extract_text_from_txt(file_path: str) -> str:
#         """Extract text from TXT document"""
#         try:
#             with open(file_path, 'r', encoding='utf-8') as file:
#                 return file.read()
#         except Exception as e:
#             logger.error(f"Error extracting TXT text: {e}")
#             raise
    
#     @staticmethod
#     async def analyze_document(text: str, doc_type: str = "contract") -> dict:
#         """Analyze document for risks and key points"""
#         risks = []
#         key_points = []
        
#         # Contract analysis
#         if doc_type == "contract":
#             high_risk_keywords = ["tidak bertanggung jawab", "pembatasan tanggung jawab", "ganti rugi"]
#             medium_risk_keywords = ["pembayaran", "denda", "keterlambatan"]
            
#             for keyword in high_risk_keywords:
#                 if keyword.lower() in text.lower():
#                     risks.append({
#                         "severity": "high",
#                         "description": f"Ditemukan klausul: {keyword}",
#                         "recommendation": "Periksa implikasi hukum dengan cermat",
#                         "confidence": 0.9
#                     })
            
#             for keyword in medium_risk_keywords:
#                 if keyword.lower() in text.lower():
#                     risks.append({
#                         "severity": "medium",
#                         "description": f"Ditemukan klausul keuangan: {keyword}",
#                         "recommendation": "Pastikan persyaratan finansial jelas",
#                         "confidence": 0.8
#                     })
        
#         # Extract key points (first 5 sentences)
#         sentences = text.split('.')[:5]
#         key_points = [s.strip() for s in sentences if s.strip()]
        
#         return {
#             "risks": risks[:5],
#             "key_points": key_points,
#             "summary": text[:500] + "...",
#             "recommendations": [
#                 "Tinjau semua klausul pembayaran",
#                 "Verifikasi tanggal dan deadline",
#                 "Pastikan pihak yang terikat sudah jelas"
#             ],
#             "confidence_score": 0.85
#         }

# document_service = DocumentService()
