"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Loader } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import ChatMessage from "@/components/chat-message"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  sources?: string[]
  confidence?: number
}

export default function LegalAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Selamat datang di PLN Legal & Meeting AI Assistant! Saya siap membantu Anda dengan konsultasi hukum Indonesia. Anda dapat menanyakan tentang peraturan, kontrak, atau masalah hukum lainnya. Bagaimana saya dapat membantu Anda hari ini?",
      timestamp: new Date(),
      confidence: 100,
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (message?: string) => {
    const textToSend = message || input
    if (!textToSend.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // TODO: Connect to FastAPI backend
    // Replace this with actual API call to your FastAPI server
    try {
      // Example: const response = await fetch('http://localhost:8000/api/legal-assistant', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ query: textToSend })
      // })

      // Simulated response for now
      setTimeout(() => {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: `Berdasarkan database hukum kami, untuk pertanyaan Anda tentang "${textToSend.substring(0, 30)}...", berikut adalah penjelasan:\n\n1. Konteks Hukum: Pertanyaan Anda berkaitan dengan hukum positif Indonesia.\n\n2. Dasar Hukum: Regulasi ini diatur dalam peraturan perundang-undangan yang berlaku.\n\n3. Rekomendasi: Sebaiknya konsultasikan dengan ahli hukum untuk kasus spesifik Anda.\n\nDapat saya bantu dengan informasi lebih lanjut?`,
          timestamp: new Date(),
          sources: ["UU No. 1 Tahun 1974", "KUHP", "KUHAP"],
          confidence: 87,
        }
        setMessages((prev) => [...prev, assistantMessage])
        setIsLoading(false)
      }, 1500)
    } catch (error) {
      console.error("Error sending message:", error)
      setIsLoading(false)
    }
  }

  const suggestions = [
    "Apa saja syarat sah pernikahan di Indonesia?",
    "Bagaimana cara membuat akta jual beli?",
    "Apa hak dan kewajiban karyawan menurut UU Ketenagakerjaan?",
    "Bagaimana prosedur perceraian di pengadilan?",
  ]

  return (
    <div className="flex flex-col h-full p-4 md:p-8 max-w-4xl mx-auto w-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Legal AI Assistant</h1>
        <p className="text-muted-foreground">Konsultasi hukum instan dengan AI berbasis pengetahuan hukum Indonesia</p>
      </div>

      {/* Chat Container */}
      <div className="flex-1 overflow-y-auto mb-6 space-y-4 bg-card/50 rounded-lg p-4 border border-border">
        {messages.length === 1 && (
          <div className="h-full flex items-center justify-center">
            <div className="text-center max-w-sm">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚖</span>
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Mulai Konsultasi Hukum</h2>
              <p className="text-muted-foreground text-sm mb-6">
                Tanyakan pertanyaan hukum Anda, dan AI kami akan memberikan jawaban berdasarkan regulasi Indonesia
              </p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}

        {isLoading && (
          <div className="flex gap-3 items-end">
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <span className="text-sm">⚖</span>
            </div>
            <div className="bg-muted/50 rounded-lg px-4 py-3 max-w-xs">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                <div
                  className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                />
                <div
                  className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                  style={{ animationDelay: "0.4s" }}
                />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions - Show only when no substantial conversation */}
      {messages.length <= 1 && (
        <div className="mb-6">
          <p className="text-sm text-muted-foreground mb-3">Pertanyaan yang sering diajukan:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestions.map((suggestion, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(suggestion)}
                className="text-left p-3 rounded-lg border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-colors text-sm text-muted-foreground hover:text-foreground"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="space-y-3">
        <div className="flex gap-3">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !isLoading) {
                e.preventDefault()
                handleSendMessage()
              }
            }}
            placeholder="Tanyakan pertanyaan hukum Anda... (Shift+Enter untuk baris baru)"
            className="min-h-16 bg-card border-border resize-none"
            disabled={isLoading}
          />
          <Button
            onClick={() => handleSendMessage()}
            disabled={!input.trim() || isLoading}
            className="self-end bg-primary hover:bg-primary/90 text-primary-foreground"
            size="lg"
          >
            {isLoading ? <Loader className="animate-spin" size={20} /> : <Send size={20} />}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Disclaimer: Konsultasi ini untuk tujuan edukasi. Untuk masalah hukum serius, konsultasikan dengan ahli hukum
          profesional.
        </p>
      </div>
    </div>
  )
}
