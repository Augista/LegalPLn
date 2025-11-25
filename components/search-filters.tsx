"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"

interface SearchFiltersProps {
  filters: {
    type: string[]
    dateRange: string
    relevanceMin: number
  }
  onFiltersChange: (filters: any) => void
}

export default function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const documentTypes = [
    { id: "undang-undang", label: "Undang-Undang" },
    { id: "peraturan", label: "Peraturan" },
    { id: "putusan", label: "Putusan" },
    { id: "regulasi", label: "Regulasi" },
  ]

  const dateRanges = [
    { id: "all", label: "Semua Waktu" },
    { id: "year", label: "Tahun Terakhir" },
    { id: "month", label: "Bulan Terakhir" },
    { id: "week", label: "Minggu Terakhir" },
  ]

  const handleTypeChange = (typeId: string) => {
    const newTypes = filters.type.includes(typeId)
      ? filters.type.filter((t) => t !== typeId)
      : [...filters.type, typeId]
    onFiltersChange({ ...filters, type: newTypes })
  }

  const handleResetFilters = () => {
    onFiltersChange({
      type: [],
      dateRange: "all",
      relevanceMin: 0,
    })
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-base flex items-center justify-between">
          Filter Hasil Pencarian
          <Button variant="ghost" size="sm" onClick={handleResetFilters} className="text-xs">
            Reset
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Document Type Filter */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Jenis Dokumen</h4>
          <div className="space-y-2">
            {documentTypes.map((type) => (
              <label key={type.id} className="flex items-center gap-3 cursor-pointer">
                <Checkbox checked={filters.type.includes(type.id)} onCheckedChange={() => handleTypeChange(type.id)} />
                <span className="text-sm text-muted-foreground">{type.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Date Range Filter */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Periode Waktu</h4>
          <div className="space-y-2">
            {dateRanges.map((range) => (
              <label key={range.id} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="dateRange"
                  value={range.id}
                  checked={filters.dateRange === range.id}
                  onChange={(e) => onFiltersChange({ ...filters, dateRange: e.target.value })}
                  className="w-4 h-4"
                />
                <span className="text-sm text-muted-foreground">{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Relevance Filter */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Minimum Relevansi</h4>
          <div className="space-y-2">
            {[
              { value: 0, label: "Semua (0%+)" },
              { value: 50, label: "Sedang (50%+)" },
              { value: 75, label: "Tinggi (75%+)" },
              { value: 90, label: "Sangat Tinggi (90%+)" },
            ].map((option) => (
              <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="relevance"
                  value={option.value}
                  checked={filters.relevanceMin === option.value}
                  onChange={(e) => onFiltersChange({ ...filters, relevanceMin: Number.parseInt(e.target.value) })}
                  className="w-4 h-4"
                />
                <span className="text-sm text-muted-foreground">{option.label}</span>
              </label>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
