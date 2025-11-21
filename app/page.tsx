'use client'

import { useState, useEffect } from 'react'
import EmailForm from './components/EmailForm'
import VoucherScreen from './components/VoucherScreen'

export default function Home() {
  const [showEmailForm, setShowEmailForm] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Alt+B to open email form
      if (e.altKey && e.key.toLowerCase() === 'b') {
        e.preventDefault()
        setShowEmailForm(true)
      }
      // Escape to close
      if (e.key === 'Escape') {
        setShowEmailForm(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <main style={{ minHeight: '100vh', padding: '20px' }}>
      <VoucherScreen onOpenEmail={() => setShowEmailForm(true)} />
      {showEmailForm && (
        <EmailForm onClose={() => setShowEmailForm(false)} />
      )}
    </main>
  )
}
