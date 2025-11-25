"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function RecordingSettings() {
  return (
    <Card className="bg-muted/30 border-border">
      <CardHeader>
        <CardTitle className="text-base">Recording Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Microphone</label>
            <select className="w-full px-3 py-2 bg-card border border-border rounded text-foreground text-sm">
              <option>Default Microphone</option>
              <option>Built-in Microphone</option>
              <option>External USB Mic</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Audio Quality</label>
            <select className="w-full px-3 py-2 bg-card border border-border rounded text-foreground text-sm">
              <option>High (48kHz)</option>
              <option>Standard (16kHz)</option>
              <option>Low (8kHz)</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Language</label>
            <select className="w-full px-3 py-2 bg-card border border-border rounded text-foreground text-sm">
              <option>Indonesian</option>
              <option>English</option>
            </select>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-4 h-4" />
            <span className="text-sm text-muted-foreground">Enable noise cancellation</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-4 h-4" />
            <span className="text-sm text-muted-foreground">Auto-detect speaker changes</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-4 h-4" />
            <span className="text-sm text-muted-foreground">Save local backup</span>
          </label>
        </div>

        <div className="mt-4 p-3 bg-primary/10 rounded border border-primary/20">
          <p className="text-xs text-primary">
            Tip: Untuk hasil terbaik, pastikan mikrofon berada 15-30cm dari mulut dan gunakan headphone untuk mengurangi
            echo.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
