# Frontend-Backend Integration Guide

## Setup Overview

This guide explains how to connect your Next.js frontend with the FastAPI backend.

## 1. Backend Setup

### Step 1: Install Backend

\`\`\`bash
cd backend
chmod +x setup.sh
./setup.sh
\`\`\`

### Step 2: Configure Environment

Edit \`backend/.env\`:

\`\`\`env
# Required: Add HuggingFace token for speaker diarization
PYANNOTE_HF_TOKEN=your_huggingface_token

# Optional: Adjust model paths
LLM_MODEL_NAME=meta-llama/Llama-2-7b-hf
LORA_ADAPTER_PATH=./models/lora-adapters/legal-indonesian
\`\`\`

### Step 3: Start Backend

\`\`\`bash
python main.py
# Or with uvicorn directly:
# uvicorn main:app --host 0.0.0.0 --port 8000 --reload
\`\`\`

Backend will be available at: \`http://localhost:8000\`

API Documentation: \`http://localhost:8000/docs\` (Swagger UI)

## 2. Frontend Configuration

### Step 1: Update Environment Variables

Create \`app/.env.local\`:

\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_API_BASE=/api
\`\`\`

For production:
\`\`\`env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
\`\`\`

### Step 2: API Service Setup

Create \`lib/api-client.ts\`:

\`\`\`typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export const apiClient = {
  // Legal Assistant
  chat: async (query: string, history?: any[]) => {
    const response = await fetch(\`\${API_URL}/api/assistant/chat\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, conversation_history: history })
    })
    return response.json()
  },

  chatStreaming: (query: string) => {
    return fetch(\`\${API_URL}/api/assistant/chat/streaming/\${encodeURIComponent(query)}\`)
  },

  // Document Analysis
  analyzeDocument: async (file: File, docType: string = 'contract') => {
    const formData = new FormData()
    formData.append('file', file)
    const response = await fetch(\`\${API_URL}/api/documents/analyze?doc_type=\${docType}\`, {
      method: 'POST',
      body: formData
    })
    return response.json()
  },

  // Semantic Search
  search: async (query: string, docType?: string, minRelevance: number = 0.6) => {
    const response = await fetch(\`\${API_URL}/api/search/semantic\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        document_type: docType,
        min_relevance: minRelevance,
        limit: 10
      })
    })
    return response.json()
  },

  // Meeting Transcription
  transcribeAudio: async (file: File, enableDiarization: boolean = true) => {
    const formData = new FormData()
    formData.append('file', file)
    const response = await fetch(
      \`\${API_URL}/api/transcription/transcribe?enable_diarization=\${enableDiarization}\`,
      {
        method: 'POST',
        body: formData
      }
    )
    return response.json()
  },

  // Health checks
  healthCheck: async () => {
    const response = await fetch(\`\${API_URL}/health\`)
    return response.json()
  }
}
\`\`\`

### Step 3: Component Integration Examples

#### Legal Assistant Component

\`\`\`typescript
'use client'

import { useState } from 'react'
import { apiClient } from '@/lib/api-client'

export function LegalAssistant() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const result = await apiClient.chat(query)
      setResponse(result.response)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Tanyakan pertanyaan hukum..."
        disabled={loading}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Memproses...' : 'Kirim'}
      </button>
      {response && <div className="mt-4">{response}</div>}
    </form>
  )
}
\`\`\`

#### Document Analysis Component

\`\`\`typescript
'use client'

import { useState } from 'react'
import { apiClient } from '@/lib/api-client'

export function DocumentAnalyzer() {
  const [file, setFile] = useState<File | null>(null)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null)
  }

  const handleAnalyze = async () => {
    if (!file) return

    setLoading(true)
    try {
      const result = await apiClient.analyzeDocument(file, 'contract')
      setAnalysis(result)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <input type="file" onChange={handleFileChange} accept=".pdf,.docx,.txt" />
      <button onClick={handleAnalyze} disabled={!file || loading}>
        {loading ? 'Menganalisis...' : 'Analisis'}
      </button>
      {analysis && (
        <div className="mt-4">
          <h3>Hasil Analisis</h3>
          <pre>{JSON.stringify(analysis, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
\`\`\`

## 3. Testing Integration

### Test Backend Health

\`\`\`bash
# Overall health
curl http://localhost:8000/health

# Service-specific health
curl http://localhost:8000/api/assistant/health
curl http://localhost:8000/api/documents/health
curl http://localhost:8000/api/search/health
curl http://localhost:8000/api/transcription/health
\`\`\`

### Test API Endpoints

\`\`\`bash
# Legal Assistant
curl -X POST http://localhost:8000/api/assistant/chat \
  -H "Content-Type: application/json" \
  -d '{"query": "Apa itu kontrak kerja?"}'

# Search
curl -X POST http://localhost:8000/api/search/semantic \
  -H "Content-Type: application/json" \
  -d '{"query": "regulasi ketenagakerjaan", "limit": 5}'

# Document Analysis
curl -X POST http://localhost:8000/api/documents/analyze?doc_type=contract \
  -F "file=@contract.pdf"

# Transcription
curl -X POST http://localhost:8000/api/transcription/transcribe \
  -F "file=@meeting.mp3"
\`\`\`

### Test from Frontend

Create a test file \`app/test-integration/page.tsx\`:

\`\`\`typescript
'use client'

import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api-client'

export default function IntegrationTest() {
  const [status, setStatus] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const testConnection = async () => {
      try {
        const health = await apiClient.healthCheck()
        setStatus(health)
      } catch (error) {
        setStatus({ error: String(error) })
      } finally {
        setLoading(false)
      }
    }

    testConnection()
  }, [])

  if (loading) return <div>Testing connection...</div>

  return (
    <div className="p-8">
      <h1>Backend Integration Test</h1>
      <pre>{JSON.stringify(status, null, 2)}</pre>
    </div>
  )
}
\`\`\`

Visit: \`http://localhost:3000/test-integration\`

## 4. Streaming Responses (Optional)

For real-time streaming responses from LLM:

\`\`\`typescript
export async function* streamChat(query: string) {
  const response = await apiClient.chatStreaming(query)
  const reader = response.body?.getReader()

  if (!reader) return

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    const text = new TextDecoder().decode(value)
    const lines = text.split('\n')

    for (const line of lines) {
      if (line.trim()) {
        yield JSON.parse(line)
      }
    }
  }
}

// Usage in component:
async function handleStreamingChat(query: string) {
  for await (const chunk of streamChat(query)) {
    if (chunk.type === 'text') {
      setResponse(prev => prev + chunk.content)
    } else if (chunk.type === 'complete') {
      setSources(chunk.sources)
    }
  }
}
\`\`\`

## 5. Error Handling

\`\`\`typescript
export async function apiCall<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  try {
    const response = await fetch(url, options)

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.detail || 'API Error')
    }

    return response.json()
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}
\`\`\`

## 6. Production Deployment

### Frontend (Next.js)
- Deploy to Vercel, Netlify, or Railway
- Set \`NEXT_PUBLIC_API_URL\` to backend domain

### Backend (FastAPI)
- Deploy to Vercel, Railway, AWS, or GCP
- Use environment variables for configuration
- Enable HTTPS
- Setup rate limiting
- Configure CORS properly

### Database
- Use PostgreSQL for document storage
- Setup Redis for caching (optional)
- Configure backups

## 7. Performance Tips

1. **Frontend**
   - Lazy load components
   - Use SWR for data fetching with caching
   - Optimize images

2. **Backend**
   - Use LORA for faster model loading
   - Cache embeddings
   - Enable GPU acceleration
   - Use batch processing

3. **Network**
   - Enable gzip compression
   - Use CDN for static files
   - Implement request caching headers

## Troubleshooting

### CORS Errors

Backend CORS is already configured for \`localhost:3000\`. For production:

Edit \`backend/main.py\`:

\`\`\`python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
\`\`\`

### Connection Refused

1. Ensure backend is running: \`python main.py\`
2. Check port 8000 is open: \`netstat -an | grep 8000\`
3. Verify API URL in frontend .env

### Slow Responses

1. Check GPU availability: \`nvidia-smi\`
2. Monitor backend logs
3. Profile with Python cProfile
4. Consider model quantization
\`\`\`
