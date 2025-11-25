"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, FileText, Loader, AlertCircle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import DocumentAnalysisResult from "@/components/document-analysis-result"

interface AnalysisResult {
  id: string
  filename: string
  fileSize: number
  uploadDate: Date
  status: "analyzing" | "completed" | "error"
  analysisType: string
  summary?: string
  riskItems?: Array<{
    type: string
    severity: "high" | "medium" | "low"
    description: string
    clause?: string
  }>
  keyPoints?: string[]
  recommendations?: string[]
  confidence?: number
}

export default function DocumentAnalyzer() {
  const [files, setFiles] = useState<AnalysisResult[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [selectedFile, setSelectedFile] = useState<AnalysisResult | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0])
    }
  }

  const handleFileUpload = async (file: File) => {
    // Create analysis record
    const newAnalysis: AnalysisResult = {
      id: Date.now().toString(),
      filename: file.name,
      fileSize: file.size,
      uploadDate: new Date(),
      status: "analyzing",
      analysisType: "Contract Analysis",
    }

    setFiles((prev) => [newAnalysis, ...prev])
    setIsAnalyzing(true)

    // TODO: Connect to FastAPI backend
    // Replace this with actual API call to your FastAPI server
    // const formData = new FormData()
    // formData.append('file', file)
    // const response = await fetch('http://localhost:8000/api/analyze-document', {
    //   method: 'POST',
    //   body: formData
    // })

    // Simulated analysis for demo
    setTimeout(() => {
      const updatedAnalysis: AnalysisResult = {
        ...newAnalysis,
        status: "completed",
        summary: `Dokumen "${file.name}" adalah kontrak kerja standar dengan durasi 1 tahun. Dokumen ini mengandung klausul-klausul umum yang sesuai dengan standar industri, namun terdapat beberapa poin yang perlu diperhatikan.`,
        keyPoints: [
          "Kontrak berlaku untuk periode 12 bulan dari tanggal penandatanganan",
          "Kompensasi bulanan Rp 50.000.000 ditambah tunjangan kinerja",
          "Ketentuan non-kompetisi berlaku selama 2 tahun setelah kontrak berakhir",
          "Cuti tahunan 21 hari kerja sesuai UU Ketenagakerjaan",
        ],
        riskItems: [
          {
            type: "Klausul Pembatasan",
            severity: "high",
            description: "Klausul non-kompetisi yang sangat ketat dapat membatasi peluang karir di masa depan",
            clause: "Pasal 8.2 - Non-Competition Clause",
          },
          {
            type: "Ketentuan Terminasi",
            severity: "medium",
            description: "Pemberitahuan pemutusan kontrak hanya memerlukan 30 hari, yang mungkin terlalu singkat",
            clause: "Pasal 5.1 - Termination Notice",
          },
          {
            type: "Indemnitasi",
            severity: "low",
            description: "Klausul indemnitasi standar, namun perlu klarifikasi pada tanggung jawab pihak ketiga",
            clause: "Pasal 10 - Indemnification",
          },
        ],
        recommendations: [
          "Negosiasikan periode non-kompetisi menjadi 1 tahun maksimal",
          'Perjelas definisi "karir yang bersaing" untuk menghindari ambiguitas',
          "Tambahkan klausul severance pay untuk pemutusan tanpa alasan",
          "Tinjau kembali klausul indemnitasi dengan konsultan hukum",
        ],
        confidence: 92,
      }

      setFiles((prev) => prev.map((f) => (f.id === newAnalysis.id ? updatedAnalysis : f)))
      setSelectedFile(updatedAnalysis)
      setIsAnalyzing(false)
    }, 2500)
  }

  const handleFileSelect = () => {
    fileInputRef.current?.click()
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0])
    }
  }

  const handleDownloadReport = (analysis: AnalysisResult) => {
    // Generate PDF or text report
    const reportContent = `
LEGAL DOCUMENT ANALYSIS REPORT
================================

Document: ${analysis.filename}
Analysis Date: ${analysis.uploadDate.toLocaleDateString("id-ID")}
Confidence: ${analysis.confidence}%

SUMMARY
-------
${analysis.summary}

KEY POINTS
----------
${analysis.keyPoints?.map((point, i) => `${i + 1}. ${point}`).join("\n")}

RISK ASSESSMENT
---------------
${analysis.riskItems
  ?.map(
    (risk) => `
⚠ ${risk.type} (${risk.severity.toUpperCase()})
  ${risk.description}
  Reference: ${risk.clause}
`,
  )
  .join("\n")}

RECOMMENDATIONS
----------------
${analysis.recommendations?.map((rec, i) => `${i + 1}. ${rec}`).join("\n")}
    `.trim()

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(reportContent))
    element.setAttribute("download", `Analysis_${analysis.filename}_${Date.now()}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="flex flex-col h-full p-4 md:p-8 max-w-6xl mx-auto w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Document Analysis Tool</h1>
        <p className="text-muted-foreground">
          Upload dan analisis kontrak, peraturan, dan dokumen hukum secara otomatis
        </p>
      </div>

      <div className="flex-1 overflow-auto">
        {files.length === 0 ? (
          // Upload Area
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
              dragActive ? "border-primary bg-primary/10" : "border-border bg-card/50 hover:border-primary/50"
            }`}
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <Upload className="text-primary" size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-2">Upload Dokumen</h2>
                <p className="text-muted-foreground mb-4">
                  Drag and drop dokumen Anda di sini, atau klik untuk memilih file
                </p>
                <p className="text-sm text-muted-foreground mb-6">Format: PDF, DOCX, TXT | Ukuran maksimal: 50MB</p>
              </div>
              <Button onClick={handleFileSelect} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Upload size={20} className="mr-2" />
                Pilih File
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileInputChange}
                className="hidden"
                accept=".pdf,.docx,.txt,.doc"
              />
            </div>
          </div>
        ) : selectedFile ? (
          // Analysis Result View
          <DocumentAnalysisResult
            analysis={selectedFile}
            onBack={() => setSelectedFile(null)}
            onDownload={() => handleDownloadReport(selectedFile)}
          />
        ) : (
          // File List View
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">Dokumen yang Dianalisis</h2>
              <Button onClick={handleFileSelect} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Upload size={18} className="mr-2" />
                Upload Baru
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileInputChange}
                className="hidden"
                accept=".pdf,.docx,.txt,.doc"
              />
            </div>

            <div className="space-y-3">
              {files.map((file) => (
                <Card
                  key={file.id}
                  className="bg-card border-border hover:border-primary/50 cursor-pointer transition-all"
                  onClick={() => file.status === "completed" && setSelectedFile(file)}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FileText className="text-primary" size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">{file.filename}</p>
                          <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                            <span>{(file.fileSize / 1024).toFixed(2)} KB</span>
                            <span>•</span>
                            <span>{file.uploadDate.toLocaleDateString("id-ID")}</span>
                            {file.status === "completed" && file.confidence && (
                              <>
                                <span>•</span>
                                <span>Confidence: {file.confidence}%</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 ml-4">
                        {file.status === "analyzing" && (
                          <div className="flex items-center gap-2 text-primary">
                            <Loader className="animate-spin" size={20} />
                            <span className="text-sm">Menganalisis...</span>
                          </div>
                        )}

                        {file.status === "completed" && <CheckCircle className="text-green-500" size={20} />}

                        {file.status === "error" && <AlertCircle className="text-red-500" size={20} />}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
