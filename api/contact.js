import nodemailer from 'nodemailer'

export default async function handler(req, res) {
  // Allow CORS for Vercel
  res.setHeader('Access-Control-Allow-Credentials', true)
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  )

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, message } = req.body

  if (!message) {
    return res.status(400).json({ error: 'Message is required' })
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'angermaster11@gmail.com',
      pass: 'uzjoujbhunepsuet',
    },
  })

  const mailOptions = {
    from: 'angermaster11@gmail.com',
    to: 'angermaster11@gmail.com',
    subject: 'PORTFOLIO - MESSAGE',
    text: `You have received a new message from your portfolio.\n\nName: ${name || 'Anonymous'}\nEmail: ${email || 'Not provided'}\n\nMessage:\n${message}`,
  }

  try {
    await transporter.sendMail(mailOptions)
    res.status(200).json({ success: true })
  } catch (error) {
    console.error('Error sending email:', error)
    res.status(500).json({ error: 'Failed to send message' })
  }
}
