"use client"

import type React from "react"

import { useState } from "react"
import { Search, Filter, Loader, BookOpen, Scale, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import SearchResultCard from "@/components/search-result-card"
import SearchFilters from "@/components/search-filters"

interface SearchResult {
  id: string
  title: string
  type: "peraturan" | "putusan" | "regulasi" | "undang-undang"
  content: string
  relevance: number
  source: string
  publishDate: string
  tags: string[]
  excerpt: string
}

export default function LegalSearchEngine() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<SearchResult[]>([])
  const [hasSearched, setHasSearched] = useState(false)
  const [filters, setFilters] = useState({
    type: [] as string[],
    dateRange: "all" as string,
    relevanceMin: 0,
  })
  const [showFilters, setShowFilters] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setIsSearching(true)
    setHasSearched(true)

    // TODO: Connect to FastAPI backend
    // Replace this with actual API call to your FastAPI semantic search endpoint
    // const response = await fetch('http://localhost:8000/api/semantic-search', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     query: searchQuery,
    //     filters: filters
    //   })
    // })
    // const data = await response.json()
    // setResults(data.results)

    // Simulated search results for demo
    setTimeout(() => {
      const mockResults: SearchResult[] = [
        {
          id: "1",
          title: "Undang-Undang Nomor 13 Tahun 2003 Tentang Ketenagakerjaan",
          type: "undang-undang",
          content:
            "Undang-undang ini mengatur tentang segala aspek ketenagakerjaan di Indonesia, termasuk hak dan kewajiban pekerja dan pengusaha.",
          relevance: 98,
          source: "Kementerian Hukum dan HAM",
          publishDate: "2003-03-25",
          tags: ["Ketenagakerjaan", "Hak Pekerja", "Kesejahteraan"],
          excerpt: "Setiap pekerja berhak memperoleh penghasilan yang memenuhi ketentuan pengupahan yang berlaku...",
        },
        {
          id: "2",
          title: "Peraturan Menteri Tenaga Kerja Nomor 1 Tahun 1999 Tentang Upah Minimum",
          type: "peraturan",
          content: "Peraturan ini mengatur tentang penetapan upah minimum untuk melindungi penghasilan pekerja.",
          relevance: 92,
          source: "Kementerian Tenaga Kerja",
          publishDate: "1999-01-15",
          tags: ["Upah", "Minimum", "Kesejahteraan Pekerja"],
          excerpt:
            "Upah minimum ditetapkan berdasarkan kebutuhan hidup layak dan dengan mempertimbangkan produktivitas...",
        },
        {
          id: "3",
          title: "Putusan Mahkamah Konstitusi Nomor 027/PUU-I/2003 Tentang Upah Minimum",
          type: "putusan",
          content: "Putusan yang menegaskan hak pekerja untuk mendapatkan upah minimum yang layak.",
          relevance: 85,
          source: "Mahkamah Konstitusi RI",
          publishDate: "2004-11-23",
          tags: ["Upah Minimum", "Hak Konstitusional", "Pekerja"],
          excerpt:
            "Mahkamah berpendapat bahwa setiap pekerja berhak mendapatkan penghasilan minimum yang mampu memenuhi...",
        },
        {
          id: "4",
          title: "Regulasi OJJK Nomor 25/POJK.03/2018 Tentang Standar Likuiditas",
          type: "regulasi",
          content: "Regulasi yang mengatur tentang standar likuiditas untuk lembaga keuangan.",
          relevance: 72,
          source: "Otoritas Jasa Keuangan",
          publishDate: "2018-08-10",
          tags: ["Keuangan", "Likuiditas", "Regulasi"],
          excerpt:
            "Setiap lembaga keuangan wajib mempertahankan posisi likuiditas yang sehat sesuai dengan ketentuan...",
        },
      ]

      setResults(mockResults)
      setIsSearching(false)
    }, 1500)
  }

  const popularSearches = [
    "Kontrak Kerja",
    "Hak Cipta",
    "Perjanjian Jual Beli",
    "Pernikahan",
    "Sewa Menyewa",
    "Perceraian",
  ]

  return (
    <div className="flex flex-col h-full p-4 md:p-8 max-w-6xl mx-auto w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Legal Search Engine</h1>
        <p className="text-muted-foreground">
          Cari dokumen hukum dengan pemahaman konteks mendalam menggunakan teknologi semantic search
        </p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-8 space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari peraturan, putusan, atau regulasi..."
              className="w-full bg-card border-border pl-4 pr-12 py-6 text-base"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Search size={20} />
            </div>
          </div>
          <Button
            type="submit"
            disabled={isSearching}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
          >
            {isSearching ? (
              <>
                <Loader className="animate-spin mr-2" size={20} />
                Searching
              </>
            ) : (
              <>
                <Search size={20} className="mr-2" />
                Search
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="border-border"
          >
            <Filter size={20} className="mr-2" />
            Filters
          </Button>
        </div>

        {/* Search Filters */}
        {showFilters && <SearchFilters filters={filters} onFiltersChange={setFilters} />}
      </form>

      {/* Results Section */}
      {hasSearched ? (
        <div className="flex-1 overflow-auto space-y-4">
          {results.length > 0 ? (
            <>
              <div className="mb-4">
                <p className="text-sm text-muted-foreground">
                  Ditemukan <span className="font-semibold text-foreground">{results.length}</span> hasil untuk "
                  {searchQuery}"
                </p>
              </div>
              <div className="space-y-3">
                {results.map((result) => (
                  <SearchResultCard key={result.id} result={result} searchQuery={searchQuery} />
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mb-4">
                <Search className="text-muted-foreground" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Tidak ada hasil ditemukan</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Coba ubah kata kunci pencarian Anda atau gunakan filter untuk memperluas hasil pencarian
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setResults([])
                  setHasSearched(false)
                }}
                variant="outline"
              >
                Kembali ke Pencarian
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 overflow-auto">
          <div className="space-y-8">
            {/* Empty State with Suggestions */}
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Scale className="text-primary" size={40} />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Temukan Dokumen Hukum</h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Gunakan teknologi semantic search kami untuk menemukan regulasi, putusan, dan peraturan yang paling
                relevan dengan kebutuhan Anda
              </p>
            </div>

            {/* Popular Searches */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Pencarian Populer</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {popularSearches.map((search, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSearchQuery(search)
                      // Trigger search
                      setTimeout(() => {
                        const form = document.querySelector("form")
                        if (form) {
                          form.dispatchEvent(new Event("submit", { bubbles: true }))
                        }
                      }, 0)
                    }}
                    className="text-left p-4 rounded-lg border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-colors"
                  >
                    <p className="font-medium text-foreground">{search}</p>
                    <p className="text-xs text-muted-foreground mt-1">Popular search</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Search Tips */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <BookOpen size={20} className="text-primary" />
                    Tips Pencarian
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>• Gunakan kata kunci spesifik untuk hasil yang lebih akurat</p>
                  <p>• Kombinasikan beberapa istilah untuk pencarian yang lebih detail</p>
                  <p>• Filter berdasarkan jenis dokumen atau periode waktu</p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileText size={20} className="text-accent" />
                    Tipe Dokumen
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>
                    • <span className="text-foreground font-medium">Undang-Undang:</span> Hukum dasar Indonesia
                  </p>
                  <p>
                    • <span className="text-foreground font-medium">Peraturan:</span> Regulasi pelaksana
                  </p>
                  <p>
                    • <span className="text-foreground font-medium">Putusan:</span> Keputusan pengadilan
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
