"use client"

import { Card, CardContent } from "@/components/ui/card"

interface TranscriptionSegment {
  id: string
  speaker: string
  speakerId: string
  timestamp: string
  duration: number
  text: string
  confidence: number
}

interface TranscriptionDisplayProps {
  session: {
    segments: TranscriptionSegment[]
  }
}

export default function TranscriptionDisplay({ session }: TranscriptionDisplayProps) {
  const colors = {
    speaker_1: "border-l-blue-500",
    speaker_2: "border-l-green-500",
    speaker_3: "border-l-orange-500",
  }

  return (
    <div className="space-y-3">
      {session.segments.map((segment) => (
        <Card
          key={segment.id}
          className={`bg-card border-border border-l-4 ${colors[segment.speakerId as keyof typeof colors] || "border-l-gray-500"}`}
        >
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-foreground">{segment.speaker}</span>
                  <span className="text-xs text-muted-foreground">{segment.timestamp}</span>
                </div>
                <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded">{segment.confidence}%</span>
              </div>
              <p className="text-foreground leading-relaxed">{segment.text}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
