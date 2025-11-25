# import torch
# from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig, pipeline
# from peft import PeftModel, get_peft_model, LoraConfig, TaskType
# import logging
# from app.config import settings
# from typing import List, Dict, Optional

# logger = logging.getLogger(__name__)

# class LLMService:
#     def __init__(self):
#         self.model = None
#         self.tokenizer = None
#         self.device = "cuda" if torch.cuda.is_available() else "cpu"
#         self.pipe = None
#         logger.info(f"Using device: {self.device}")
    
#     def load_model(self):
#         """Load LLM with LoRA adapters for Indonesian legal domain"""
#         try:
#             logger.info(f"Loading model: {settings.llm_model_name}")
            
#             # Quantization config for efficient inference
#             bnb_config = BitsAndBytesConfig(
#                 load_in_4bit=True,
#                 bnb_4bit_use_double_quant=True,
#                 bnb_4bit_quant_type="nf4",
#                 bnb_4bit_compute_dtype=torch.bfloat16
#             )
            
#             # Load base model
#             self.model = AutoModelForCausalLM.from_pretrained(
#                 settings.llm_model_name,
#                 quantization_config=bnb_config,
#                 device_map="auto",
#                 trust_remote_code=True
#             )
            
#             # Load LoRA adapters trained on Indonesian legal data
#             logger.info(f"Loading LoRA adapters from: {settings.lora_adapter_path}")
#             try:
#                 self.model = PeftModel.from_pretrained(
#                     self.model, 
#                     settings.lora_adapter_path
#                 )
#                 logger.info("LoRA adapters loaded successfully")
#             except Exception as e:
#                 logger.warning(f"Could not load LoRA adapters: {e}. Using base model.")
            
#             # Load tokenizer
#             self.tokenizer = AutoTokenizer.from_pretrained(
#                 settings.llm_model_name,
#                 trust_remote_code=True
#             )
            
#             # Set pad token if not set
#             if self.tokenizer.pad_token is None:
#                 self.tokenizer.pad_token = self.tokenizer.eos_token
            
#             self.model.eval()
            
#             self.pipe = pipeline(
#                 "text-generation",
#                 model=self.model,
#                 tokenizer=self.tokenizer,
#                 device_map="auto"
#             )
            
#             logger.info("Model and pipeline loaded successfully")
#         except Exception as e:
#             logger.error(f"Error loading model: {e}")
#             raise
    
#     async def generate_response(self, query: str, conversation_history: Optional[List[Dict]] = None) -> dict:
#         """Generate legal advice using fine-tuned LLM with LoRA"""
#         try:
#             if not self.model:
#                 self.load_model()
            
#             # Build prompt with conversation context
#             prompt = self._build_prompt(query, conversation_history)
            
#             # Generate response
#             with torch.no_grad():
#                 outputs = self.pipe(
#                     prompt,
#                     max_new_tokens=settings.max_tokens,
#                     temperature=settings.temperature,
#                     top_p=0.95,
#                     do_sample=True,
#                     num_return_sequences=1
#                 )
            
#             response_text = outputs[0]["generated_text"]
            
#             # Extract only the generated part (remove prompt)
#             response_only = response_text[len(prompt):].strip()
            
#             return {
#                 "response": response_only,
#                 "confidence": self._calculate_confidence(response_only),
#                 "sources": self._extract_sources(response_only),
#                 "relevant_regulations": self._extract_regulations(response_only)
#             }
#         except Exception as e:
#             logger.error(f"Error generating response: {e}")
#             raise
    
#     def _build_prompt(self, query: str, history: Optional[List[Dict]] = None) -> str:
#         """Build prompt with conversation history for context"""
#         system_prompt = """Anda adalah asisten hukum AI yang ahli dalam hukum Indonesia. 
# Berikan jawaban yang jelas, akurat, dan didukung oleh regulasi yang relevan.
# Fokus pada hukum Indonesia dan konteks lokal.
# Jika tidak yakin, minta klarifikasi dari pengguna.
# Hindari memberikan nasihat hukum yang spesifik untuk kasus individual tanpa konsultasi lebih lanjut dengan pengacara."""
        
#         prompt = system_prompt + "\n\n"
        
#         if history:
#             for msg in history[-5:]:  # Keep last 5 messages for context
#                 role = msg.get('role', 'user').upper()
#                 content = msg.get('content', '')
#                 prompt += f"{role}: {content}\n"
        
#         prompt += f"USER: {query}\nASSISTANT:"
#         return prompt
    
#     def _calculate_confidence(self, text: str) -> float:
#         """Calculate confidence score based on response characteristics"""
#         confidence = 0.75
        
#         # Increase confidence if response mentions specific regulations
#         legal_keywords = ["UU", "PP", "Perpres", "Pasal", "Bab"]
#         if any(keyword in text for keyword in legal_keywords):
#             confidence += 0.1
        
#         # Decrease confidence if response expresses uncertainty
#         uncertainty_words = ["mungkin", "kemungkinan", "tidak yakin", "perkiraan"]
#         if any(word in text.lower() for word in uncertainty_words):
#             confidence -= 0.1
        
#         return min(0.99, max(0.5, confidence))
    
#     def _extract_sources(self, text: str) -> List[str]:
#         """Extract source references from response"""
#         # Simple extraction - in production use NER model
#         sources = []
#         if "Pasal" in text or "Bab" in text:
#             sources.append("Indonesian Legal Code")
#         if "putusan" in text.lower() or "pengadilan" in text.lower():
#             sources.append("Court Decisions")
#         if "regulasi" in text.lower() or "peraturan" in text.lower():
#             sources.append("Regulations")
        
#         return sources
    
#     def _extract_regulations(self, text: str) -> List[str]:
#         """Extract relevant Indonesian regulations mentioned in response"""
#         keywords = ["UU", "PP", "Perpres", "Permenteri", "Keputusan"]
#         regulations = []
        
#         for keyword in keywords:
#             if keyword in text:
#                 regulations.append(keyword)
        
#         return list(set(regulations))[:5]

# llm_service = LLMService()
