'use client'

import { useState, useEffect } from 'react'

interface EmailFormProps {
  onClose: () => void
}

// Sample ledger data
const sampleLedgers = [
  { name: 'ABC Company Ltd', email: 'abc@company.com' },
  { name: 'XYZ Traders', email: 'xyz@traders.com' },
  { name: 'PQR Industries', email: 'pqr@industries.com' },
  { name: 'LMN Enterprises', email: 'lmn@enterprises.com' },
  { name: 'DEF Solutions', email: 'def@solutions.com' }
]

export default function EmailForm({ onClose }: EmailFormProps) {
  const [selectedParty, setSelectedParty] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('Tax Invoice & Ledger Statement')
  const [body, setBody] = useState(`Dear Sir/Madam,

Please find attached:
1) Tax Invoice
2) Ledger Statement

Regards,
[Your Company Name]`)
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Alt+S to send
      if (e.altKey && e.key.toLowerCase() === 's') {
        e.preventDefault()
        handleSend()
      }
      // Escape to close
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedParty, email, subject, body])

  const handlePartyChange = (partyName: string) => {
    setSelectedParty(partyName)
    const ledger = sampleLedgers.find(l => l.name === partyName)
    if (ledger) {
      setEmail(ledger.email)
    }
  }

  const handleSend = async () => {
    // Validation
    if (!selectedParty) {
      setMessage('❌ Please select a Party Ledger')
      return
    }
    if (!email) {
      setMessage('❌ Please enter an Email Address')
      return
    }

    setSending(true)
    setMessage('📧 Sending email...')

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          partyName: selectedParty,
          email,
          subject,
          body
        })
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('✅ Email sent successfully with Ledger attachment!')
        setTimeout(() => {
          onClose()
        }, 2000)
      } else {
        setMessage(`❌ Error: ${data.error}`)
      }
    } catch (error) {
      setMessage('❌ Failed to send email. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        width: '90%',
        maxWidth: '600px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        <h2 style={{
          marginBottom: '20px',
          color: '#333',
          borderBottom: '2px solid #007bff',
          paddingBottom: '10px'
        }}>
          📧 Send Custom Email
        </h2>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontWeight: 'bold',
            color: '#555'
          }}>
            Select Party:
          </label>
          <select
            value={selectedParty}
            onChange={(e) => handlePartyChange(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          >
            <option value="">-- Select a Party --</option>
            {sampleLedgers.map(ledger => (
              <option key={ledger.name} value={ledger.name}>
                {ledger.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontWeight: 'bold',
            color: '#555'
          }}>
            Email Address:
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="party@example.com"
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontWeight: 'bold',
            color: '#555'
          }}>
            Subject:
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontWeight: 'bold',
            color: '#555'
          }}>
            Body:
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={8}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontFamily: 'inherit',
              resize: 'vertical'
            }}
          />
        </div>

        {message && (
          <div style={{
            padding: '12px',
            marginBottom: '20px',
            backgroundColor: message.includes('✅') ? '#d4edda' : '#f8d7da',
            color: message.includes('✅') ? '#155724' : '#721c24',
            borderRadius: '4px',
            border: `1px solid ${message.includes('✅') ? '#c3e6cb' : '#f5c6cb'}`
          }}>
            {message}
          </div>
        )}

        <div style={{
          display: 'flex',
          gap: '10px',
          justifyContent: 'flex-end'
        }}>
          <button
            onClick={onClose}
            disabled={sending}
            style={{
              padding: '10px 20px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              cursor: sending ? 'not-allowed' : 'pointer',
              opacity: sending ? 0.6 : 1
            }}
          >
            Cancel (Esc)
          </button>
          <button
            onClick={handleSend}
            disabled={sending}
            style={{
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              cursor: sending ? 'not-allowed' : 'pointer',
              opacity: sending ? 0.6 : 1,
              fontWeight: 'bold'
            }}
          >
            {sending ? 'Sending...' : 'Send Email (Alt+S)'}
          </button>
        </div>

        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
          fontSize: '14px',
          color: '#666'
        }}>
          <strong>Note:</strong> A Ledger Statement PDF will be automatically generated and attached to the email.
        </div>
      </div>
    </div>
  )
}
