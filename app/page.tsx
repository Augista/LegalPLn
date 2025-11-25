"use client"

import { useState } from "react"
import Dashboard from "@/components/dashboard"
import LegalAssistant from "@/components/legal-assistant"
import DocumentAnalyzer from "@/components/document-analyzer"
import LegalSearchEngine from "@/components/legal-search-engine"
import MeetingTranscription from "@/components/meeting-transcription"
import Navigation from "@/components/navigation"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<"dashboard" | "assistant" | "analysis" | "search" | "transcription">(
    "dashboard",
  )

  const renderPage = () => {
    switch (currentPage) {
      case "assistant":
        return <LegalAssistant />
      case "analysis":
        return <DocumentAnalyzer />
      case "search":
        return <LegalSearchEngine />
      case "transcription":
        return <MeetingTranscription />
      default:
        return <Dashboard setCurrentPage={setCurrentPage} />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 overflow-auto">{renderPage()}</main>
    </div>
  )
}
