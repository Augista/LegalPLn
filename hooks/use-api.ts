"use client"

import { useState, useCallback } from "react"
import { apiClient } from "@/lib/api-client"

export function useAssistantChat() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendMessage = useCallback(async (query: string, history: any[] = []) => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiClient.sendChatMessage(query, history)
      return response
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || err.message
      setError(errorMsg)
      console.error("Chat error:", errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { sendMessage, loading, error }
}

export function useDocumentAnalysis() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const analyzeDocument = useCallback(async (file: File, docType = "contract") => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiClient.analyzeDocument(file, docType)
      return response
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || err.message
      setError(errorMsg)
      console.error(" Document analysis error:", errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { analyzeDocument, loading, error }
}

export function useLegalSearch() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const search = useCallback(async (query: string, docType?: string, minRelevance?: number) => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiClient.searchLegalDocuments(query, docType, minRelevance)
      return response
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || err.message
      setError(errorMsg)
      console.error(" Search error:", errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { search, loading, error }
}

export function useTranscription() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const transcribe = useCallback(async (file: File, enableDiarization = true) => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiClient.transcribeAudio(file, enableDiarization)
      return response
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || err.message
      setError(errorMsg)
      console.error("Transcription error:", errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { transcribe, loading, error }
}
