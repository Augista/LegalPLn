"use client"

import { ExternalLink, BookOpen, FileText, Gavel, Scale } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface SearchResultCardProps {
  result: {
    id: string
    title: string
    type: "peraturan" | "putusan" | "regulasi" | "undang-undang"
    relevance: number
    source: string
    publishDate: string
    tags: string[]
    excerpt: string
  }
  searchQuery: string
}

export default function SearchResultCard({ result, searchQuery }: SearchResultCardProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "undang-undang":
        return <Scale size={18} className="text-blue-500" />
      case "peraturan":
        return <FileText size={18} className="text-green-500" />
      case "putusan":
        return <Gavel size={18} className="text-orange-500" />
      case "regulasi":
        return <BookOpen size={18} className="text-purple-500" />
      default:
        return <FileText size={18} />
    }
  }

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      "undang-undang": "Undang-Undang",
      peraturan: "Peraturan",
      putusan: "Putusan",
      regulasi: "Regulasi",
    }
    return labels[type] || type
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "undang-undang":
        return "bg-blue-500/10 text-blue-700"
      case "peraturan":
        return "bg-green-500/10 text-green-700"
      case "putusan":
        return "bg-orange-500/10 text-orange-700"
      case "regulasi":
        return "bg-purple-500/10 text-purple-700"
      default:
        return "bg-gray-500/10 text-gray-700"
    }
  }

  // Highlight search query in excerpt
  const highlightedExcerpt = result.excerpt.replace(new RegExp(`(${searchQuery})`, "gi"), "<mark>$1</mark>")

  return (
    <Card className="bg-card border-border hover:border-primary/50 transition-all cursor-pointer group">
      <CardContent className="pt-6">
        <div className="space-y-3">
          {/* Header with Type and Relevance */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 flex-1">
              <div className="pt-1">{getTypeIcon(result.type)}</div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                  {result.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
                  <span className={`px-2 py-1 rounded ${getTypeColor(result.type)}`}>{getTypeLabel(result.type)}</span>
                  <span>•</span>
                  <span>{new Date(result.publishDate).toLocaleDateString("id-ID")}</span>
                  <span>•</span>
                  <span>{result.source}</span>
                </div>
              </div>
            </div>

            {/* Relevance Badge */}
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-1">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">{result.relevance}%</span>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">Relevance</span>
            </div>
          </div>

          {/* Excerpt */}
          <p
            className="text-sm text-muted-foreground line-clamp-2"
            dangerouslySetInnerHTML={{
              __html: highlightedExcerpt
                .split("<mark>")
                .map((part, i) => {
                  if (i === 0) return part
                  const [highlighted, rest] = part.split("</mark>")
                  return `<mark class="bg-primary/30 text-primary font-medium">${highlighted}</mark>${rest}`
                })
                .join(""),
            }}
          />

          {/* Tags and Action */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex gap-2 flex-wrap">
              {result.tags.slice(0, 2).map((tag, i) => (
                <Badge key={i} variant="secondary" className="text-xs bg-muted/50 text-muted-foreground hover:bg-muted">
                  {tag}
                </Badge>
              ))}
              {result.tags.length > 2 && (
                <Badge variant="secondary" className="text-xs bg-muted/50 text-muted-foreground hover:bg-muted">
                  +{result.tags.length - 2} more
                </Badge>
              )}
            </div>
            <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
              <ExternalLink size={16} className="mr-1" />
              View
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
