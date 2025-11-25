"use client"

import { useEffect, useState } from "react"
import { apiClient } from "@/lib/api-client"
import { AlertCircle, CheckCircle, Clock } from "lucide-react"

interface ServiceStatus {
  name: string
  status: "ready" | "loading" | "error"
  details?: string
}

export function BackendStatus() {
  const [services, setServices] = useState<ServiceStatus[]>([
    { name: "Legal Assistant", status: "loading" },
    { name: "Document Analysis", status: "loading" },
    { name: "Legal Search", status: "loading" },
    { name: "Meeting Transcription", status: "loading" },
  ])

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const assistantHealth = await apiClient.getAssistantHealth()
        const searchHealth = await apiClient.getSearchHealth()
        const transcriptionHealth = await apiClient.getTranscriptionHealth()

        setServices([
          {
            name: "Legal Assistant",
            status: assistantHealth.status,
            details: assistantHealth.model,
          },
          {
            name: "Document Analysis",
            status: "ready",
            details: "Ready to process documents",
          },
          {
            name: "Legal Search",
            status: searchHealth.status,
            details: `${searchHealth.documents_loaded} documents loaded`,
          },
          {
            name: "Meeting Transcription",
            status: transcriptionHealth.status,
            details: transcriptionHealth.features?.join(", "),
          },
        ])
      } catch (error) {
        console.error("Status check failed:", error)
        setServices((prev) =>
          prev.map((service) => ({
            ...service,
            status: "error",
            details: "Backend connection failed",
          })),
        )
      }
    }

    checkStatus()
    const interval = setInterval(checkStatus, 30000) // Check every 30 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-900">Backend Services</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {services.map((service) => (
          <div key={service.name} className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 bg-white">
            <div className="mt-0.5">
              {service.status === "ready" && <CheckCircle className="w-5 h-5 text-green-600" />}
              {service.status === "loading" && <Clock className="w-5 h-5 text-yellow-600 animate-spin" />}
              {service.status === "error" && <AlertCircle className="w-5 h-5 text-red-600" />}
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">{service.name}</p>
              <p className="text-sm text-gray-600">{service.details}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
