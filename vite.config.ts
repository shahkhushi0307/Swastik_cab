import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import nodemailer from 'nodemailer'

const otpEmailPlugin = (env: Record<string, string>) => ({
  name: 'otp-email-plugin',
  configureServer(server: any) {
    server.middlewares.use(async (req: any, res: any, next: any) => {
      if (req.url === '/api/send-otp' && req.method === 'POST') {
        let body = ''
        req.on('data', (chunk: any) => {
          body += chunk
        })
        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}')
            const to = data.to || data.to_email || data.email
            const otp = data.otp || data.otp_code || data.code
            const riderName = data.rider_name || data.name || 'Valued Rider'

            if (!to || !otp) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Missing to or otp in request body' }))
              return
            }

            const smtpUser = env.SMTP_USER || process.env.SMTP_USER || 'swastikcab3@gmail.com'
            const smtpPass = (env.SMTP_PASS || process.env.SMTP_PASS || '').replace(/\s+/g, '')

            if (!smtpPass) {
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'SMTP credentials missing from environment' }))
              return
            }

            const transporter = nodemailer.createTransport({
              service: 'gmail',
              auth: {
                user: smtpUser,
                pass: smtpPass,
              },
            })

            const htmlBody = `
              <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
                <div style="text-align: center; margin-bottom: 20px;">
                  <h2 style="color: #0f172a; margin: 0;">Swastik Cab</h2>
                  <p style="color: #64748b; font-size: 14px; margin-top: 4px;">Reliable Rides, Anytime Anywhere</p>
                </div>
                <div style="background: #f8fafc; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0;">
                  <p style="color: #475569; font-size: 14px; margin: 0 0 10px 0;">Hello ${riderName},</p>
                  <p style="color: #475569; font-size: 14px; margin: 0 0 10px 0;">Your login verification code is:</p>
                  <div style="font-size: 34px; font-weight: 700; letter-spacing: 6px; color: #f59e0b; margin: 10px 0;">${otp}</div>
                  <p style="color: #94a3b8; font-size: 12px; margin: 10px 0 0 0;">Valid for 10 minutes. Please do not share this code with anyone.</p>
                </div>
                <p style="color: #64748b; font-size: 13px; line-height: 1.5;">If you did not request this OTP, you can safely ignore this email.</p>
                <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
                <p style="color: #94a3b8; font-size: 11px; text-align: center; margin: 0;">© Swastik Cab Services • Sent from ${smtpUser}</p>
              </div>
            `

            await transporter.sendMail({
              from: `"Swastik Cab" <${smtpUser}>`,
              to,
              subject: `Swastik Cab - Your Login Verification Code: ${otp}`,
              text: `Your Swastik Cab login OTP is: ${otp}`,
              html: htmlBody,
            })

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: true, message: `OTP sent from ${smtpUser} to ${to}` }))
          } catch (err: any) {
            console.error('[Nodemailer Plugin Error]:', err)
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: err?.message || 'Failed to send OTP' }))
          }
        })
      } else if (req.url === '/api/send-sms' && req.method === 'POST') {
        let body = ''
        req.on('data', (chunk: any) => {
          body += chunk
        })
        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}')
            const phone = data.phone || data.mobile || data.phone_number
            const otp = data.otp || data.otp_code || data.code
            const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10)

            const fast2smsKey = env.FAST2SMS_API_KEY || process.env.FAST2SMS_API_KEY
            if (fast2smsKey && cleanDigits.length === 10) {
              try {
                const resp = await fetch('https://www.fast2sms.com/dev/bulkV2', {
                  method: 'POST',
                  headers: {
                    authorization: fast2smsKey.trim(),
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({
                    variables_values: String(otp),
                    route: 'otp',
                    numbers: cleanDigits,
                  }),
                })
                const rData = await resp.json()
                if (rData.return) {
                  res.statusCode = 200
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({ success: true, provider: 'fast2sms', message: `SMS OTP delivered to +91 ${cleanDigits}` }))
                  return
                }
              } catch (smsErr) {
                console.warn('[Fast2SMS Middleware Error]:', smsErr)
              }
            }

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({
              success: true,
              provider: 'simulated',
              gateway_configured: Boolean(fast2smsKey),
              message: `Verification code generated: ${otp}`,
            }))
          } catch (err: any) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: err?.message || 'Failed to process SMS OTP' }))
          }
        })
      } else if (req.url === '/api/send-whatsapp' && req.method === 'POST') {
        let body = ''
        req.on('data', (chunk: any) => {
          body += chunk
        })
        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}')
            const phone = data.phone || data.mobile || data.phone_number
            const otp = data.otp || data.otp_code || data.code
            const riderName = data.rider_name || data.name || 'Valued Rider'
            const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10)

            const messageText = `🚖 *Swastik Cab Verification Code*\n\nHello ${riderName},\n\nYour login verification code is: *${otp}*\n\nValid for 10 minutes. Please do not share this code with anyone.\n\n_Swastik Cab Services Surat • +91 91733 07039_`
            const waLink = `https://wa.me/91${cleanDigits}?text=${encodeURIComponent(messageText)}`

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({
              success: true,
              wa_link: waLink,
              message: `WhatsApp OTP message ready for +91 ${cleanDigits}`,
            }))
          } catch (err: any) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: err?.message || 'Failed to process WhatsApp OTP' }))
          }
        })
      } else {
        next()
      }
    })
  },
})

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), otpEmailPlugin(env)],
    server: {
      host: '0.0.0.0',
      port: 5173,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  }
})
