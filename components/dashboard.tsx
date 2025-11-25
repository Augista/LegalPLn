"use client"

import { ArrowRight, Zap, FileUp, Briefcase, MessageCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface DashboardProps {
  setCurrentPage: (page: "dashboard" | "assistant" | "analysis" | "search" | "transcription") => void
}

export default function Dashboard({ setCurrentPage }: DashboardProps) {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3 text-balance">PLN Legal & Meeting AI Assistant</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Konsultasi hukum cerdas dengan teknologi AI terdepan. Analisis dokumen otomatis, pencarian semantik, dan
          transkripsi rapat real-time.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <Card className="bg-white border-border hover:shadow-md hover:border-primary/30 transition-all">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Dokumen Dianalisis</p>
                <p className="text-3xl font-bold text-foreground">342</p>
              </div>
              <FileUp className="text-primary" size={28} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-border hover:shadow-md hover:border-primary/30 transition-all">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Konsultasi Terjawab</p>
                <p className="text-3xl font-bold text-foreground">1,240</p>
              </div>
              <MessageCircle className="text-accent" size={28} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-border hover:shadow-md hover:border-primary/30 transition-all">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Akurasi Analisis</p>
                <p className="text-3xl font-bold text-foreground">94.2%</p>
              </div>
              <Zap className="text-orange-500" size={28} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* Legal AI Assistant */}
        <Card
          className="bg-white border-border hover:shadow-lg hover:border-primary/50 transition-all duration-300 cursor-pointer group"
          onClick={() => setCurrentPage("assistant")}
        >
          <CardHeader>
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <MessageCircle className="text-primary" size={24} />
              </div>
              <ArrowRight className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
            </div>
            <CardTitle className="text-xl">Legal AI Assistant</CardTitle>
            <CardDescription className="text-muted-foreground">
              Konsultasi hukum instant dengan chatbot berbasis AI
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                Tanya jawab hukum real-time
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                Referensi peraturan otomatis
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                Dukungan hukum Indonesia
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Document Analysis */}
        <Card
          className="bg-white border-border hover:shadow-lg hover:border-accent/50 transition-all duration-300 cursor-pointer group"
          onClick={() => setCurrentPage("analysis")}
        >
          <CardHeader>
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <FileUp className="text-accent" size={24} />
              </div>
              <ArrowRight className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
            </div>
            <CardTitle className="text-xl">Document Analysis</CardTitle>
            <CardDescription className="text-muted-foreground">Analisis otomatis kontrak dan regulasi</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                Ekstraksi poin penting kontrak
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                Deteksi klausul risiko
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                Rekomendasi revisi cerdas
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Legal Search Engine */}
        <Card
          className="bg-white border-border hover:shadow-lg hover:border-orange-500/50 transition-all duration-300 cursor-pointer group"
          onClick={() => setCurrentPage("search")}
        >
          <CardHeader>
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                <Briefcase className="text-orange-500" size={24} />
              </div>
              <ArrowRight className="text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
            </div>
            <CardTitle className="text-xl">Legal Search Engine</CardTitle>
            <CardDescription className="text-muted-foreground">Pencarian semantik dokumen hukum</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                Pemahaman konteks mendalam
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                Hasil pencarian akurat & relevan
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                Akses ke database peraturan lengkap
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Meeting Transcription */}
        <Card
          className="bg-white border-border hover:shadow-lg hover:border-green-500/50 transition-all duration-300 cursor-pointer group"
          onClick={() => setCurrentPage("transcription")}
        >
          <CardHeader>
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                <Zap className="text-green-500" size={24} />
              </div>
              <ArrowRight className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
            </div>
            <CardTitle className="text-xl">Meeting Transcription</CardTitle>
            <CardDescription className="text-muted-foreground">Transkripsi rapat real-time dengan AI</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                Transkripsi real-time Bahasa Indonesia
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                Speaker diarization otomatis
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                Integrasi Zoom & Microsoft Teams
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-white border-border">
        <CardHeader>
          <CardTitle>Aktivitas Terbaru</CardTitle>
          <CardDescription>Riwayat interaksi terakhir Anda</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { type: "Konsultasi", title: "Pertanyaan tentang kontrak kerja", time: "2 jam lalu", status: "Terjawab" },
              { type: "Analisis", title: "Review UU No. 8 Tahun 1997", time: "4 jam lalu", status: "Selesai" },
              { type: "Pencarian", title: "Regulasi pajak penghasilan", time: "6 jam lalu", status: "Ditemukan 234" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div>
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.type} • {item.time}
                  </p>
                </div>
                <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">{item.status}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
