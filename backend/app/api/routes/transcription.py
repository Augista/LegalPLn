# from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks, Query
# from app.models.schemas import TranscriptionResponse
# from app.services.transcription_service import transcription_service
# import logging
# import os
# from app.config import settings
# import json

# logger = logging.getLogger(__name__)
# router = APIRouter()

# @router.post("/transcribe", response_model=TranscriptionResponse)
# async def transcribe_meeting(
#     file: UploadFile = File(...),
#     enable_diarization: bool = Query(True, description="Enable speaker identification"),
#     enable_noise_cancellation: bool = Query(True, description="Enable noise cancellation")
# ):
#     """
#     Transcribe meeting audio with speaker diarization
    
#     - **file**: Audio file (MP3, WAV, M4A, OGG)
#     - **enable_diarization**: Enable speaker identification (requires pyannote.audio setup)
#     - **enable_noise_cancellation**: Enable noise cancellation preprocessing
    
#     Features:
#     - Indonesian language support (Whisper large model)
#     - Speaker diarization with pyannote.audio
#     - Noise cancellation with spectral gating
#     - Real-time processing ready
#     - Action item extraction
#     """
#     try:
#         if not transcription_service.model:
#             transcription_service.load_model()
        
#         allowed_audio = ['mp3', 'wav', 'm4a', 'ogg', 'flac', 'webm']
#         file_ext = file.filename.split('.')[-1].lower()
        
#         if file_ext not in allowed_audio:
#             raise HTTPException(status_code=400, detail=f"Audio format .{file_ext} not supported")
        
#         # Save uploaded file
#         os.makedirs("./uploads/audio", exist_ok=True)
#         file_path = f"./uploads/audio/{file.filename}"
        
#         contents = await file.read()
#         with open(file_path, "wb") as f:
#             f.write(contents)
        
#         logger.info(f"Processing audio: {file.filename}")
        
#         # Transcribe audio
#         result = await transcription_service.transcribe_audio(
#             file_path,
#             enable_diarization=enable_diarization,
#             enable_noise_cancellation=enable_noise_cancellation
#         )
        
#         logger.info(f"Transcription completed: {result['session_id']}")
        
#         return TranscriptionResponse(**result)
#     except HTTPException:
#         raise
#     except Exception as e:
#         logger.error(f"Error transcribing audio: {e}")
#         raise HTTPException(status_code=500, detail=f"Transcription error: {str(e)}")

# @router.post("/transcribe/realtime")
# async def transcribe_realtime(
#     enable_diarization: bool = Query(True),
#     enable_noise_cancellation: bool = Query(True)
# ):
#     """
#     Endpoint for real-time WebRTC transcription
    
#     Placeholder for WebRTC streaming transcription
#     Ready for integration with frontend WebRTC implementation
#     """
#     return {
#         "message": "Real-time transcription endpoint ready",
#         "webrtc_enabled": settings.webrtc_enabled,
#         "features": ["streaming", "real_time_diarization", "live_noise_cancellation"],
#         "note": "Connect WebRTC stream here"
#     }

# @router.get("/health")
# async def health():
#     """Check transcription service status"""
#     return {
#         "service": "Meeting Transcription",
#         "status": "ready" if transcription_service.model else "loading",
#         "model": "Whisper (Indonesian)",
#         "device": "GPU" if __name__ != "__main__" else "CPU",
#         "features": [
#             "speaker_diarization",
#             "noise_cancellation",
#             "action_item_extraction",
#             "real_time_processing",
#             "multi_language"
#         ],
#         "webrtc_support": settings.webrtc_enabled
#     }
