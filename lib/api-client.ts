import axios, { type AxiosInstance } from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

class APIClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        "Content-Type": "application/json",
      },
    })
  }

  // Legal Assistant
  async sendChatMessage(query: string, conversationHistory: any[] = []) {
    const response = await this.client.post("/api/assistant/chat", {
      query,
      conversation_history: conversationHistory,
    })
    return response.data
  }

  async getAssistantHealth() {
    const response = await this.client.get("/api/assistant/health")
    return response.data
  }

  // Document Analysis
  async analyzeDocument(file: File, docType = "contract") {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("doc_type", docType)

    const response = await this.client.post("/api/documents/analyze", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    return response.data
  }

  // Legal Search
  async searchLegalDocuments(query: string, docType?: string, minRelevance = 0.5, limit = 10) {
    const response = await this.client.post("/api/search/semantic", {
      query,
      document_type: docType,
      min_relevance: minRelevance,
      limit,
    })
    return response.data
  }

  async getSearchHealth() {
    const response = await this.client.get("/api/search/health")
    return response.data
  }

  // Meeting Transcription
  async transcribeAudio(file: File, enableDiarization = true) {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("enable_diarization", String(enableDiarization))

    const response = await this.client.post("/api/transcription/transcribe", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    return response.data
  }

  async getTranscriptionHealth() {
    const response = await this.client.get("/api/transcription/health")
    return response.data
  }

  // General health
  async getBackendHealth() {
    const response = await this.client.get("/health")
    return response.data
  }
}

export const apiClient = new APIClient()
