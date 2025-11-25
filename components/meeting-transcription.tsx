"use client"

import { useState, useRef } from "react"
import { Mic, Upload, Pause, Download, Copy, Loader, Settings, Users, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import TranscriptionDisplay from "@/components/transcription-display"
import RecordingSettings from "@/components/recording-settings"

interface TranscriptionSegment {
  id: string
  speaker: string
  speakerId: string
  timestamp: string
  duration: number
  text: string
  confidence: number
}

interface TranscriptionSession {
  id: string
  title: string
  duration: number
  speakers: string[]
  segments: TranscriptionSegment[]
  createdAt: Date
  status: "recording" | "processing" | "completed"
  confidence: number
}

export default function MeetingTranscription() {
  const [sessions, setSessions] = useState<TranscriptionSession[]>([])
  const [selectedSession, setSelectedSession] = useState<TranscriptionSession | null>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [copied, setCopied] = useState(false)

  const handleStartRecording = async () => {
    setIsRecording(true)

    // TODO: Connect to FastAPI backend with WebRTC
    // Initialize WebRTC connection to your FastAPI server
    // const response = await fetch('http://localhost:8000/api/start-transcription', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ meetingId: Date.now() })
    // })

    // Simulate recording session
    setTimeout(() => {
      const newSession: TranscriptionSession = {
        id: Date.now().toString(),
        title: `Meeting ${new Date().toLocaleDateString("id-ID")}`,
        duration: 0,
        speakers: ["Pembicara 1", "Pembicara 2"],
        segments: [],
        createdAt: new Date(),
        status: "recording",
        confidence: 0,
      }
      setSessions((prev) => [newSession, ...prev])
      setSelectedSession(newSession)
    }, 500)
  }

  const handleStopRecording = async () => {
    setIsRecording(false)

    if (selectedSession) {
      // TODO: Send audio to FastAPI backend for processing
      // const response = await fetch('http://localhost:8000/api/process-transcription', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ sessionId: selectedSession.id })
      // })

      // Simulate transcription processing
      const mockSegments: TranscriptionSegment[] = [
        {
          id: "1",
          speaker: "Pembicara 1",
          speakerId: "speaker_1",
          timestamp: "00:00:00",
          duration: 12,
          text: "Selamat pagi semua. Terima kasih telah hadir di rapat strategis hari ini. Kita akan membahas tentang implementasi sistem legal AI di perusahaan kita.",
          confidence: 96,
        },
        {
          id: "2",
          speaker: "Pembicara 2",
          speakerId: "speaker_2",
          timestamp: "00:00:15",
          duration: 10,
          text: "Terima kasih atas kesempatan ini. Saya ingin menjelaskan roadmap implementasi yang telah kami persiapkan.",
          confidence: 94,
        },
        {
          id: "3",
          speaker: "Pembicara 1",
          speakerId: "speaker_1",
          timestamp: "00:00:28",
          duration: 8,
          text: "Baik, silakan lanjutkan dengan detail lengkapnya.",
          confidence: 95,
        },
        {
          id: "4",
          speaker: "Pembicara 2",
          speakerId: "speaker_2",
          timestamp: "00:00:38",
          duration: 15,
          text: "Phase pertama akan fokus pada training tim legal kami dengan menggunakan model AI yang telah di-fine-tune untuk domain hukum Indonesia.",
          confidence: 92,
        },
      ]

      const updatedSession: TranscriptionSession = {
        ...selectedSession,
        status: "completed",
        duration: 52,
        segments: mockSegments,
        confidence: 94,
      }

      setSessions((prev) => prev.map((s) => (s.id === selectedSession.id ? updatedSession : s)))
      setSelectedSession(updatedSession)
    }
  }

  const handleFileUpload = async (file: File) => {
    setUploadedFile(file)

    // TODO: Send audio file to FastAPI backend
    // const formData = new FormData()
    // formData.append('file', file)
    // const response = await fetch('http://localhost:8000/api/transcribe-file', {
    //   method: 'POST',
    //   body: formData
    // })

    // Simulate file processing
    const newSession: TranscriptionSession = {
      id: Date.now().toString(),
      title: file.name,
      duration: 0,
      speakers: [],
      segments: [],
      createdAt: new Date(),
      status: "processing",
      confidence: 0,
    }

    setSessions((prev) => [newSession, ...prev])

    setTimeout(() => {
      const completedSession: TranscriptionSession = {
        ...newSession,
        status: "completed",
        duration: 315,
        speakers: ["Pembicara 1", "Pembicara 2", "Pembicara 3"],
        confidence: 93,
        segments: [
          {
            id: "1",
            speaker: "Pembicara 1",
            speakerId: "speaker_1",
            timestamp: "00:00:00",
            duration: 18,
            text: "Selamat pagi semua peserta rapat. Kami berkumpul hari ini untuk membahas strategi pengembangan legal AI suite yang akan memberikan dampak signifikan bagi departemen legal kami.",
            confidence: 96,
          },
          {
            id: "2",
            speaker: "Pembicara 2",
            speakerId: "speaker_2",
            timestamp: "00:00:20",
            duration: 12,
            text: "Terima kasih kepemimpinan kami yang telah memberikan kesempatan ini. Tim kami telah menyiapkan presentasi komprehensif mengenai implementasi.",
            confidence: 94,
          },
          {
            id: "3",
            speaker: "Pembicara 3",
            speakerId: "speaker_3",
            timestamp: "00:00:35",
            duration: 10,
            text: "Saya akan menambahkan perspektif dari tim engineering mengenai infrastruktur teknis yang diperlukan.",
            confidence: 95,
          },
        ],
      }

      setSessions((prev) => prev.map((s) => (s.id === newSession.id ? completedSession : s)))
      setSelectedSession(completedSession)
    }, 2000)
  }

  const handleDownloadTranscript = (session: TranscriptionSession) => {
    const content = `
MEETING TRANSCRIPTION REPORT
============================

Title: ${session.title}
Date: ${session.createdAt.toLocaleDateString("id-ID")}
Duration: ${Math.floor(session.duration / 60)}m ${session.duration % 60}s
Speakers: ${session.speakers.join(", ")}
Overall Confidence: ${session.confidence}%

TRANSCRIPT
----------

${session.segments
  .map(
    (seg) => `
[${seg.timestamp}] ${seg.speaker} (Confidence: ${seg.confidence}%)
${seg.text}
`,
  )
  .join("\n")}
    `.trim()

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(content))
    element.setAttribute("download", `Transcription_${Date.now()}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const handleCopyTranscript = (session: TranscriptionSession) => {
    const content = session.segments.map((s) => `${s.speaker}: ${s.text}`).join("\n")
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col h-full p-4 md:p-8 max-w-6xl mx-auto w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Meeting Transcription</h1>
        <p className="text-muted-foreground">
          Transkripsi rapat real-time dengan AI, speaker diarization, dan dukungan integrasi Zoom & Teams
        </p>
      </div>

      {selectedSession ? (
        // Transcription View
        <div className="flex-1 overflow-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-1">{selectedSession.title}</h2>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock size={16} />
                  {Math.floor(selectedSession.duration / 60)}m {selectedSession.duration % 60}s
                </span>
                <span className="flex items-center gap-1">
                  <Users size={16} />
                  {selectedSession.speakers.length} speakers
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => handleCopyTranscript(selectedSession)} variant="outline">
                <Copy size={18} className="mr-2" />
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button
                onClick={() => handleDownloadTranscript(selectedSession)}
                className="bg-primary hover:bg-primary/90"
              >
                <Download size={18} className="mr-2" />
                Download
              </Button>
              <Button onClick={() => setSelectedSession(null)} variant="outline">
                Back
              </Button>
            </div>
          </div>

          <Tabs defaultValue="transcript" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="transcript">Transcript</TabsTrigger>
              <TabsTrigger value="speakers">Speakers</TabsTrigger>
            </TabsList>

            <TabsContent value="transcript">
              <TranscriptionDisplay session={selectedSession} />
            </TabsContent>

            <TabsContent value="speakers">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Peserta Rapat</CardTitle>
                  <CardDescription>Daftar pembicara yang terdeteksi dalam rapat</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedSession.speakers.map((speaker, i) => {
                      const speakerSegments = selectedSession.segments.filter((s) => s.speaker === speaker)
                      const totalWords = speakerSegments.reduce((acc, s) => acc + s.text.split(" ").length, 0)
                      const avgConfidence =
                        speakerSegments.reduce((acc, s) => acc + s.confidence, 0) / speakerSegments.length

                      return (
                        <Card key={i} className="bg-muted/30 border-border">
                          <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold text-foreground">{speaker}</p>
                                <p className="text-sm text-muted-foreground">
                                  {speakerSegments.length} contributions • ~{totalWords} words
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-medium text-foreground">{avgConfidence.toFixed(1)}%</p>
                                <p className="text-xs text-muted-foreground">Avg. Confidence</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      ) : (
        // Recording/Upload View
        <div className="flex-1 overflow-auto space-y-6">
          <Tabs defaultValue="record" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="record">Record Meeting</TabsTrigger>
              <TabsTrigger value="upload">Upload Audio</TabsTrigger>
            </TabsList>

            {/* Record Tab */}
            <TabsContent value="record" className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Live Meeting Transcription</span>
                    <Button variant="ghost" size="sm" onClick={() => setShowSettings(!showSettings)}>
                      <Settings size={20} />
                    </Button>
                  </CardTitle>
                  <CardDescription>
                    Mulai merekam untuk transkripsi real-time dengan speaker diarization
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {showSettings && <RecordingSettings />}

                  <div className="flex flex-col items-center justify-center py-12 space-y-6">
                    <div
                      className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                        isRecording ? "bg-red-500/20 animate-pulse" : "bg-primary/20"
                      }`}
                    >
                      <Mic className={`${isRecording ? "text-red-500" : "text-primary"}`} size={48} />
                    </div>

                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {isRecording ? "Recording in Progress..." : "Ready to Record"}
                      </h3>
                      <p className="text-muted-foreground">
                        {isRecording
                          ? "Meeting is being transcribed in real-time"
                          : "Click below to start recording your meeting"}
                      </p>
                    </div>

                    <Button
                      onClick={isRecording ? handleStopRecording : handleStartRecording}
                      className={`px-8 py-6 text-lg ${
                        isRecording
                          ? "bg-red-500 hover:bg-red-600 text-white"
                          : "bg-primary hover:bg-primary/90 text-primary-foreground"
                      }`}
                    >
                      {isRecording ? (
                        <>
                          <Pause size={24} className="mr-2" />
                          Stop Recording
                        </>
                      ) : (
                        <>
                          <Mic size={24} className="mr-2" />
                          Start Recording
                        </>
                      )}
                    </Button>

                    {isRecording && (
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">
                          Make sure your microphone is properly connected and configured
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-muted/30 border-border">
                      <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground mb-1">Real-time Processing</p>
                        <p className="text-lg font-semibold text-foreground">AI Powered</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-muted/30 border-border">
                      <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground mb-1">Speaker Detection</p>
                        <p className="text-lg font-semibold text-foreground">Auto Diarization</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-muted/30 border-border">
                      <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground mb-1">Language Support</p>
                        <p className="text-lg font-semibold text-foreground">Indonesian</p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Upload Tab */}
            <TabsContent value="upload" className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Upload Audio File</CardTitle>
                  <CardDescription>Upload file audio dari rapat sebelumnya untuk ditranskripsi</CardDescription>
                </CardHeader>
                <CardContent>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer hover:border-primary/50 transition-colors bg-card/50"
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                        <Upload className="text-primary" size={32} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Upload Audio File</h3>
                        <p className="text-muted-foreground mb-3">Format: MP3, WAV, M4A | Maksimal 500MB</p>
                      </div>
                      <Button className="bg-primary hover:bg-primary/90">
                        <Upload size={20} className="mr-2" />
                        Select File
                      </Button>
                    </div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
                    className="hidden"
                    accept="audio/*"
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Previous Sessions */}
          {sessions.length > 0 && (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Rapat Sebelumnya</CardTitle>
                <CardDescription>Akses transkripsi dari rapat yang sudah diproses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sessions.map((session) => (
                    <button
                      key={session.id}
                      onClick={() => setSelectedSession(session)}
                      className="w-full text-left p-4 rounded-lg border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{session.title}</p>
                          <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                            <span>{session.createdAt.toLocaleDateString("id-ID")}</span>
                            <span>•</span>
                            <span>{Math.floor(session.duration / 60)}m</span>
                            <span>•</span>
                            <span>{session.speakers.length} speakers</span>
                          </div>
                        </div>
                        {session.status === "completed" && (
                          <div className="text-right">
                            <p className="text-sm font-medium text-green-500">Completed</p>
                            <p className="text-xs text-muted-foreground">{session.confidence}% confidence</p>
                          </div>
                        )}
                        {session.status === "processing" && <Loader className="animate-spin text-primary" size={24} />}
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
