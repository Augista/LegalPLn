"use client"

interface MessageSuggestionsProps {
  suggestions: string[]
  onSuggestClick: (suggestion: string) => void
}

export default function MessageSuggestions({ suggestions, onSuggestClick }: MessageSuggestionsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      {suggestions.map((suggestion, i) => (
        <button
          key={i}
          onClick={() => onSuggestClick(suggestion)}
          className="text-left p-3 rounded-lg border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-colors text-sm text-muted-foreground hover:text-foreground"
        >
          {suggestion}
        </button>
      ))}
    </div>
  )
}
