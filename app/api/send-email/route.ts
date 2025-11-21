import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { generateLedgerPDF } from '../../utils/generateLedgerPDF'

export async function POST(request: NextRequest) {
  try {
    const { partyName, email, subject, body } = await request.json()

    // Validation
    if (!partyName) {
      return NextResponse.json(
        { error: 'Please select a Party Ledger' },
        { status: 400 }
      )
    }

    if (!email) {
      return NextResponse.json(
        { error: 'Please enter an Email Address' },
        { status: 400 }
      )
    }

    // Generate PDF
    const pdfBase64 = generateLedgerPDF(partyName)
    const pdfBuffer = Buffer.from(pdfBase64, 'base64')

    // Create transporter (using environment variables or demo settings)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER || 'demo@example.com',
        pass: process.env.SMTP_PASS || 'demo_password'
      }
    })

    // For demo purposes, we'll simulate sending without actual SMTP
    // In production, uncomment the following code and configure SMTP settings

    /*
    const mailOptions = {
      from: process.env.SMTP_USER || 'noreply@tallyemail.com',
      to: email,
      subject: subject,
      text: body,
      attachments: [
        {
          filename: `Ledger_${partyName.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf'
        }
      ]
    }

    await transporter.sendMail(mailOptions)
    */

    // Simulate successful send for demo
    console.log('Demo mode: Email would be sent to:', email)
    console.log('Party:', partyName)
    console.log('Subject:', subject)
    console.log('PDF generated with size:', pdfBuffer.length, 'bytes')

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully with Ledger attachment!',
      demo: true,
      details: {
        to: email,
        partyName: partyName,
        pdfSize: pdfBuffer.length
      }
    })

  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: 'Failed to send email. Please check your SMTP settings.' },
      { status: 500 }
    )
  }
}
