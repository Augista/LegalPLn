# import whisper
# import numpy as np
# import logging
# from app.config import settings
# from typing import Dict, List, Optional
# import librosa
# import soundfile as sf

# logger = logging.getLogger(__name__)

# class TranscriptionService:
#     def __init__(self):
#         self.model = None
#         self.diarizer = None
    
#     def load_model(self):
#         """Load Whisper model for Indonesian audio transcription"""
#         try:
#             logger.info(f"Loading Whisper model: {settings.whisper_model}")
#             self.model = whisper.load_model(settings.whisper_model)
#             logger.info("Whisper model loaded successfully")
            
#             if settings.pyannote_hf_token:
#                 try:
#                     from pyannote.audio import Pipeline
#                     self.diarizer = Pipeline.from_pretrained(
#                         "pyannote/speaker-diarization-3.0",
#                         use_auth_token=settings.pyannote_hf_token
#                     )
#                     logger.info("Pyannote speaker diarization model loaded")
#                 except Exception as e:
#                     logger.warning(f"Could not load pyannote diarizer: {e}")
#         except Exception as e:
#             logger.error(f"Error loading Whisper model: {e}")
#             raise
    
#     async def transcribe_audio(
#         self, 
#         audio_path: str, 
#         enable_diarization: bool = True,
#         enable_noise_cancellation: bool = True
#     ) -> dict:
#         """Transcribe audio with speaker diarization and noise handling"""
#         try:
#             logger.info(f"Transcribing audio: {audio_path}")
            
#             if not self.model:
#                 self.load_model()
            
#             audio, sr = librosa.load(audio_path, sr=settings.sample_rate)
            
#             if enable_noise_cancellation:
#                 audio = await self._apply_noise_cancellation(audio, sr)
#                 logger.info("Noise cancellation applied")
            
#             # Transcribe with Whisper
#             result = self.model.transcribe(
#                 audio_path,
#                 language=settings.whisper_language,
#                 fp16=True,
#                 verbose=False
#             )
            
#             # Process segments
#             segments = []
#             for segment in result["segments"]:
#                 segments.append({
#                     "start_time": segment["start"],
#                     "end_time": segment["end"],
#                     "speaker": f"Speaker 1",  # Will be updated with diarization
#                     "text": segment["text"].strip(),
#                     "confidence": 0.9
#                 })
            
#             if enable_diarization and self.diarizer:
#                 segments = await self._apply_speaker_diarization(audio_path, segments)
#             else:
#                 # Simple speaker alternation fallback
#                 for i, segment in enumerate(segments):
#                     segment["speaker"] = f"Speaker {(i % 2) + 1}"
            
#             # Generate summary and action items
#             full_text = " ".join([s["text"] for s in segments])
#             summary = self._generate_summary(full_text)
#             action_items = self._extract_action_items(full_text)
            
#             # Get unique participants
#             participants = list(set([s["speaker"] for s in segments]))
            
#             return {
#                 "session_id": "session_" + str(hash(audio_path))[:8],
#                 "duration": result.get("duration", 0),
#                 "segments": segments,
#                 "summary": summary,
#                 "action_items": action_items,
#                 "participants": participants,
#                 "created_at": "2024-01-01T00:00:00"
#             }
#         except Exception as e:
#             logger.error(f"Error transcribing audio: {e}")
#             raise
    
#     async def _apply_noise_cancellation(self, audio: np.ndarray, sr: int) -> np.ndarray:
#         """Apply noise cancellation to audio"""
#         try:
#             # Simple noise gate: compute STFT and apply threshold
#             D = librosa.stft(audio)
#             magnitude = np.abs(D)
            
#             # Calculate noise floor (using minimum magnitude over time)
#             noise_floor = np.percentile(magnitude, 10, axis=1, keepdims=True)
#             threshold = noise_floor * (1 + settings.noise_cancellation_threshold)
            
#             # Apply gate
#             mask = magnitude > threshold
#             D_cleaned = D * mask
            
#             # Inverse STFT
#             audio_cleaned = librosa.istft(D_cleaned)
#             return audio_cleaned
#         except Exception as e:
#             logger.warning(f"Error applying noise cancellation: {e}")
#             return audio
    
#     async def _apply_speaker_diarization(self, audio_path: str, segments: List[Dict]) -> List[Dict]:
#         """Apply speaker diarization using pyannote.audio"""
#         try:
#             if not self.diarizer:
#                 return segments
            
#             logger.info("Applying speaker diarization...")
            
#             diarization = self.diarizer(audio_path)
            
#             # Map diarization to segments
#             for segment in segments:
#                 start_time = segment["start_time"]
#                 end_time = segment["end_time"]
                
#                 # Find speaker at this timestamp
#                 mid_time = (start_time + end_time) / 2
                
#                 for turn, _, speaker in diarization.itertracks(yield_label=True):
#                     if turn.start <= mid_time <= turn.end:
#                         segment["speaker"] = f"Speaker {speaker.split('_')[1] if '_' in speaker else speaker}"
#                         break
            
#             logger.info("Speaker diarization completed")
#             return segments
#         except Exception as e:
#             logger.warning(f"Could not apply speaker diarization: {e}")
#             return segments
    
#     def _generate_summary(self, text: str) -> str:
#         """Generate summary from transcription"""
#         # Simple summarization: extract first meaningful section
#         sentences = [s.strip() for s in text.split('.') if s.strip()]
        
#         if len(sentences) > 0:
#             summary = '. '.join(sentences[:3]) + '.'
#             return summary[:300] + "..." if len(summary) > 300 else summary
        
#         return text[:300] + "..." if len(text) > 300 else text
    
#     def _extract_action_items(self, text: str) -> List[str]:
#         """Extract action items from transcription"""
#         action_items = []
#         keywords = ["perlu", "harus", "akan", "tindak lanjut", "follow up", "todo"]
        
#         sentences = text.split('.')
#         for sentence in sentences:
#             if any(keyword in sentence.lower() for keyword in keywords):
#                 cleaned = sentence.strip()
#                 if cleaned and len(cleaned) > 10:
#                     action_items.append(cleaned)
#                     if len(action_items) >= 5:
#                         break
        
#         if not action_items:
#             action_items = ["Review transcription for action items"]
        
#         return action_items

# transcription_service = TranscriptionService()
