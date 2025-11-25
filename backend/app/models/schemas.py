# from pydantic import BaseModel
# from typing import List, Optional
# from datetime import datetime

# # Legal Assistant Schemas
# class AssistantMessage(BaseModel):
#     content: str
#     role: str  # "user" or "assistant"
#     timestamp: datetime

# class AssistantRequest(BaseModel):
#     query: str
#     conversation_history: Optional[List[AssistantMessage]] = []

# class AssistantResponse(BaseModel):
#     response: str
#     confidence: float
#     sources: Optional[List[str]] = []
#     relevant_regulations: Optional[List[str]] = []

# # Document Analysis Schemas
# class DocumentAnalysisRequest(BaseModel):
#     file_name: str
#     file_content: Optional[str] = None
#     document_type: str  # "contract", "regulation", "judgment"

# class RiskItem(BaseModel):
#     severity: str  # "high", "medium", "low"
#     description: str
#     recommendation: str
#     confidence: float

# class AnalysisResult(BaseModel):
#     document_name: str
#     analysis_type: str
#     risks: List[RiskItem]
#     key_points: List[str]
#     summary: str
#     recommendations: List[str]
#     confidence_score: float

# # Legal Search Schemas
# class SearchRequest(BaseModel):
#     query: str
#     document_type: Optional[str] = None
#     min_relevance: Optional[float] = 0.5
#     limit: int = 10

# class SearchResult(BaseModel):
#     id: str
#     title: str
#     content: str
#     document_type: str
#     relevance_score: float
#     source_url: Optional[str] = None
#     excerpt: str

# class SearchResponse(BaseModel):
#     query: str
#     results: List[SearchResult]
#     total_count: int
#     search_time_ms: float

# # Meeting Transcription Schemas
# class TranscriptionSegment(BaseModel):
#     start_time: float
#     end_time: float
#     speaker: str
#     text: str
#     confidence: float

# class TranscriptionRequest(BaseModel):
#     audio_file_path: Optional[str] = None
#     enable_diarization: bool = True
#     enable_noise_cancellation: bool = True

# class TranscriptionResponse(BaseModel):
#     session_id: str
#     duration: float
#     segments: List[TranscriptionSegment]
#     summary: str
#     action_items: List[str]
#     participants: List[str]
#     created_at: datetime
