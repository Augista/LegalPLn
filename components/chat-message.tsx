"use client"

import { Copy, ThumbsUp, ThumbsDown, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface ChatMessageProps {
  message: {
    id: string
    role: "user" | "assistant"
    content: string
    timestamp: Date
    sources?: string[]
    confidence?: number
  }
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isUser = message.role === "user"

  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-sm">⚖</span>
        </div>
      )}

      <div className={`flex flex-col max-w-2xl ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`rounded-lg px-4 py-3 ${
            isUser
              ? "bg-primary text-primary-foreground rounded-br-none"
              : "bg-muted/50 text-foreground rounded-bl-none"
          }`}
        >
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{message.content}</p>
        </div>

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {message.sources.map((source, i) => (
              <button
                key={i}
                className="text-xs px-2 py-1 bg-muted/30 text-muted-foreground hover:bg-muted/50 rounded transition-colors flex items-center gap-1"
              >
                {source}
                <ExternalLink size={12} />
              </button>
            ))}
          </div>
        )}

        {/* Metadata & Actions */}
        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
          {!isUser && message.confidence && <span>Confidence: {message.confidence}%</span>}
          {!isUser && (
            <>
              <span>•</span>
              <Button variant="ghost" size="sm" className="h-6 px-2 text-xs hover:bg-muted" onClick={handleCopy}>
                <Copy size={14} className="mr-1" />
                {copied ? "Copied" : "Copy"}
              </Button>
              <span>•</span>
              <Button variant="ghost" size="sm" className="h-6 px-2 text-xs hover:bg-muted">
                <ThumbsUp size={14} className="mr-1" />
                Helpful
              </Button>
              <Button variant="ghost" size="sm" className="h-6 px-2 text-xs hover:bg-muted">
                <ThumbsDown size={14} className="mr-1" />
                Not useful
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
