"use client"

import { useState } from "react"
import { LayoutGrid, MessageSquare, FileText, Search, Mic, Menu, X, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface NavigationProps {
  currentPage: string
  setCurrentPage: (page: "dashboard" | "assistant" | "analysis" | "search" | "transcription") => void
}

export default function Navigation({ currentPage, setCurrentPage }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
    { id: "assistant", label: "Legal AI Assistant", icon: MessageSquare },
    { id: "analysis", label: "Document Analysis", icon: FileText },
    { id: "search", label: "Legal Search", icon: Search },
    { id: "transcription", label: "Meeting Transcription", icon: Mic },
  ]

  const handleNavClick = (page: string) => {
    setCurrentPage(page as any)
    setIsOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-card rounded-lg border border-border hover:bg-muted transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Navigation */}
      <aside
        className={`
          fixed md:static top-0 left-0 h-screen w-64 bg-white border-r border-border
          transition-transform duration-300 z-40
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="flex flex-col h-full p-6">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-4 pt-2">
            <div className="w-20 h-10 rounded-lg flex items-center justify-center shadow-sm">
              <Image src="/plniconplus.png" alt="Logo" width={40} height={30} 
              />
            </div>
            <div>
              <h1 className="text-xs font-bold text-foreground">PLN Legal & Meeting AI Assistant</h1>
              <p className="text-xs text-muted-foreground">Alpro</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                    ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }
                  `}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="border-t border-border pt-4 space-y-3">
            <div className="px-4 py-2 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">UserName..</p>
            </div>
            <Button variant="outline" size="sm" className="w-full hover:bg-muted bg-transparent">
              <LogOut size={18} className="mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setIsOpen(false)} />}
    </>
  )
}
