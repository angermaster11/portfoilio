import express from 'express'
import nodemailer from 'nodemailer'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'angermaster11@gmail.com',
    pass: 'uzjoujbhunepsuet',
  },
})

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body

  if (!message) {
    return res.status(400).json({ error: 'Message is required' })
  }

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
})

const PORT = 3000
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})
