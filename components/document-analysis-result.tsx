"use client"

import { ArrowLeft, Download, AlertCircle, CheckCircle2, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface AnalysisResultProps {
  analysis: {
    id: string
    filename: string
    fileSize: number
    uploadDate: Date
    status: string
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
  onBack: () => void
  onDownload: () => void
}

export default function DocumentAnalysisResult({ analysis, onBack, onDownload }: AnalysisResultProps) {
  const getRiskColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-red-500 bg-red-500/10"
      case "medium":
        return "text-yellow-500 bg-yellow-500/10"
      case "low":
        return "text-blue-500 bg-blue-500/10"
      default:
        return "text-gray-500 bg-gray-500/10"
    }
  }

  const getRiskIcon = (severity: string) => {
    return severity === "high" ? "⚠️" : severity === "medium" ? "⚡" : "ℹ️"
  }

  const highRiskCount = analysis.riskItems?.filter((r) => r.severity === "high").length || 0
  const mediumRiskCount = analysis.riskItems?.filter((r) => r.severity === "medium").length || 0

  return (
    <div className="space-y-6">
      {/* Header with Back Button */}
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-start gap-4 flex-1">
          <Button variant="outline" size="sm" onClick={onBack} className="mt-1 bg-transparent">
            <ArrowLeft size={18} className="mr-2" />
            Kembali
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground mb-2">{analysis.filename}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{(analysis.fileSize / 1024).toFixed(2)} KB</span>
              <span>•</span>
              <span>{analysis.uploadDate.toLocaleDateString("id-ID")}</span>
              {analysis.confidence && (
                <>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 size={16} className="text-green-500" />
                    Confidence: {analysis.confidence}%
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
        <Button onClick={onDownload} className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Download size={18} className="mr-2" />
          Download Report
        </Button>
      </div>

      {/* Summary Card */}
      {analysis.summary && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg">Ringkasan Analisis</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">{analysis.summary}</p>
          </CardContent>
        </Card>
      )}

      {/* Risk Overview */}
      {analysis.riskItems && analysis.riskItems.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <AlertCircle className="text-red-500" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Risiko Tinggi</p>
                  <p className="text-2xl font-bold text-foreground">{highRiskCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <AlertCircle className="text-yellow-500" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Risiko Sedang</p>
                  <p className="text-2xl font-bold text-foreground">{mediumRiskCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Info className="text-blue-500" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Item</p>
                  <p className="text-2xl font-bold text-foreground">{analysis.riskItems.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tabs for Detailed View */}
      <Tabs defaultValue="risks" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="risks">Penilaian Risiko</TabsTrigger>
          <TabsTrigger value="keypoints">Poin Penting</TabsTrigger>
          <TabsTrigger value="recommendations">Rekomendasi</TabsTrigger>
        </TabsList>

        {/* Risk Assessment Tab */}
        <TabsContent value="risks" className="space-y-4">
          {analysis.riskItems && analysis.riskItems.length > 0 ? (
            <div className="space-y-3">
              {analysis.riskItems.map((risk, i) => (
                <Card key={i} className={`bg-card border-border`}>
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-lg ${getRiskColor(risk.severity)}`}
                      >
                        {getRiskIcon(risk.severity)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-foreground">{risk.type}</h3>
                          <span className={`text-xs px-2 py-1 rounded ${getRiskColor(risk.severity)}`}>
                            {risk.severity.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{risk.description}</p>
                        {risk.clause && (
                          <p className="text-xs text-muted-foreground bg-muted/30 px-2 py-1 rounded inline-block">
                            Referensi: {risk.clause}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card border-border">
              <CardContent className="pt-6 text-center py-8">
                <p className="text-muted-foreground">Tidak ada risiko terdeteksi dalam dokumen ini.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Key Points Tab */}
        <TabsContent value="keypoints" className="space-y-3">
          {analysis.keyPoints && analysis.keyPoints.length > 0 ? (
            <div className="space-y-2">
              {analysis.keyPoints.map((point, i) => (
                <Card key={i} className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-sm font-semibold text-primary">
                        {i + 1}
                      </div>
                      <p className="text-foreground">{point}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card border-border">
              <CardContent className="pt-6 text-center py-8">
                <p className="text-muted-foreground">Tidak ada poin penting teridentifikasi.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Recommendations Tab */}
        <TabsContent value="recommendations" className="space-y-3">
          {analysis.recommendations && analysis.recommendations.length > 0 ? (
            <div className="space-y-2">
              {analysis.recommendations.map((rec, i) => (
                <Card key={i} className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 text-sm font-semibold text-green-500">
                        ✓
                      </div>
                      <p className="text-foreground">{rec}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card border-border">
              <CardContent className="pt-6 text-center py-8">
                <p className="text-muted-foreground">Tidak ada rekomendasi pada saat ini.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
