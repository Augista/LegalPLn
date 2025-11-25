# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware
# from contextlib import asynccontextmanager
# from dotenv import load_dotenv
# import logging

# from app.api.routes import assistant, documents, search, transcription

# # Load environment variables
# load_dotenv()

# # Configure logging
# logging.basicConfig(level=logging.INFO)
# logger = logging.getLogger(__name__)

# @asynccontextmanager
# async def lifespan(app: FastAPI):
#     """Manage app lifecycle - load models on startup"""
#     logger.info("Starting Legal AI Suite Backend...")
#     yield
#     logger.info("Shutting down Legal AI Suite Backend...")

# app = FastAPI(
#     title="Legal AI Suite Backend",
#     description="AI-powered legal assistant with LLM, document analysis, semantic search, and meeting transcription",
#     version="1.0.0",
#     lifespan=lifespan
# )

# # Configure CORS
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:3000", "http://localhost:8000", "*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Include routers
# app.include_router(assistant.router, prefix="/api/assistant", tags=["Legal Assistant"])
# app.include_router(documents.router, prefix="/api/documents", tags=["Document Analysis"])
# app.include_router(search.router, prefix="/api/search", tags=["Legal Search"])
# app.include_router(transcription.router, prefix="/api/transcription", tags=["Meeting Transcription"])

# @app.get("/health")
# async def health_check():
#     """Health check endpoint"""
#     return {"status": "healthy", "service": "Legal AI Suite Backend"}

# if __name__ == "__main__":
#     import uvicorn
#     uvicorn.run(app, host="0.0.0.0", port=8000)
