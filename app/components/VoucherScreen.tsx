'use client'

interface VoucherScreenProps {
  onOpenEmail: () => void
}

export default function VoucherScreen({ onOpenEmail }: VoucherScreenProps) {
  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      backgroundColor: 'white',
      padding: '30px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{
        fontSize: '28px',
        marginBottom: '20px',
        color: '#333',
        borderBottom: '2px solid #007bff',
        paddingBottom: '10px'
      }}>
        Tally Prime - Sales Invoice
      </h1>

      <div style={{ marginBottom: '30px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '150px 1fr',
          gap: '15px',
          marginBottom: '20px'
        }}>
          <div><strong>Invoice No:</strong></div>
          <div>INV-2024-001</div>

          <div><strong>Date:</strong></div>
          <div>{new Date().toLocaleDateString()}</div>

          <div><strong>Party Name:</strong></div>
          <div>ABC Company Ltd</div>
        </div>
      </div>

      <div style={{
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '6px',
        marginBottom: '20px'
      }}>
        <h3 style={{ marginBottom: '15px', color: '#555' }}>Available Actions:</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{
            padding: '12px',
            marginBottom: '10px',
            backgroundColor: 'white',
            borderRadius: '4px',
            border: '1px solid #dee2e6'
          }}>
            <strong>Alt+B</strong> - Send Business Email (Opens Custom Email Window)
          </li>
          <li style={{
            padding: '12px',
            marginBottom: '10px',
            backgroundColor: 'white',
            borderRadius: '4px',
            border: '1px solid #dee2e6'
          }}>
            <strong>Esc</strong> - Close Email Window
          </li>
        </ul>
      </div>

      <button
        onClick={onOpenEmail}
        style={{
          padding: '12px 24px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0056b3'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#007bff'}
      >
        📧 Send Custom Email (Alt+B)
      </button>

      <div style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: '#e7f3ff',
        borderRadius: '6px',
        borderLeft: '4px solid #007bff'
      }}>
        <h4 style={{ marginBottom: '10px', color: '#0056b3' }}>💡 How to Use:</h4>
        <ol style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Press <strong>Alt+B</strong> from any voucher screen to open the email popup</li>
          <li>Select a party from the dropdown (or it auto-selects current party)</li>
          <li>Email address auto-fills from party ledger</li>
          <li>Customize the subject and email body as needed</li>
          <li>Press <strong>Alt+S</strong> to send or click the Send button</li>
          <li>Ledger PDF is automatically generated and attached</li>
        </ol>
      </div>
    </div>
  )
}
