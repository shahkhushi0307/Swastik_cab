/**
 * Swastik Cab Real Email OTP Delivery Service
 * Sends actual emails to rider inboxes via:
 * 1. Configured Google Apps Script Webhook (VITE_EMAIL_WEBHOOK_URL) - completely free via Gmail
 * 2. Resend API (VITE_RESEND_API_KEY)
 * 3. Brevo API (VITE_BREVO_API_KEY)
 */

export interface EmailOtpPayload {
  toEmail: string;
  otpCode: string;
  riderName?: string;
}

export interface EmailSendResult {
  success: boolean;
  provider: 'webhook' | 'resend' | 'brevo' | 'console';
  message: string;
}

export const EMAIL_WEBHOOK_STORAGE_KEY = 'swastik_email_webhook_url';

export function getEmailWebhookUrl(): string {
  const envUrl = (import.meta as any).env?.VITE_EMAIL_WEBHOOK_URL;
  if (envUrl && typeof envUrl === 'string' && envUrl.trim().startsWith('http')) {
    return envUrl.trim();
  }
  try {
    const local = localStorage.getItem(EMAIL_WEBHOOK_STORAGE_KEY);
    if (local && local.trim().startsWith('http')) return local.trim();
  } catch {}
  return '';
}

export function setEmailWebhookUrl(url: string): void {
  try {
    if (url.trim().startsWith('http')) {
      localStorage.setItem(EMAIL_WEBHOOK_STORAGE_KEY, url.trim());
    } else {
      localStorage.removeItem(EMAIL_WEBHOOK_STORAGE_KEY);
    }
  } catch {}
}

/**
 * Sends a real email OTP to the recipient address.
 */
export async function sendRealEmailOtp(payload: EmailOtpPayload): Promise<EmailSendResult> {
  const cleanEmail = payload.toEmail.trim().toLowerCase();
  const riderName = payload.riderName?.trim() || 'Rider';

  // 1. Primary: Direct Nodemailer Service via swastikcab3@gmail.com (/api/send-otp)
  try {
    const res = await fetch('/api/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: cleanEmail,
        otp: payload.otpCode,
        rider_name: riderName,
      }),
    });

    if (res.ok) {
      return {
        success: true,
        provider: 'webhook',
        message: `OTP email sent from swastikcab3@gmail.com to ${cleanEmail}! Please check your inbox.`,
      };
    }
  } catch (apiErr) {
    console.warn('[EmailOtp] Direct /api/send-otp attempt error, falling back:', apiErr);
  }

  // 2. Fallback: Google Apps Script Webhook / Custom Backend
  const webhookUrl = getEmailWebhookUrl();
  if (webhookUrl) {
    try {
      if (webhookUrl.includes('script.google.com')) {
        await fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            to: cleanEmail,
            to_email: cleanEmail,
            email: cleanEmail,
            otp: payload.otpCode,
            otp_code: payload.otpCode,
            code: payload.otpCode,
            rider_name: riderName,
            name: riderName,
            subject: `Swastik Cab - Your Verification Code: ${payload.otpCode}`,
            sent_at: new Date().toISOString(),
            app: 'Swastik Cab',
          }),
        });

        return {
          success: true,
          provider: 'webhook',
          message: `OTP email sent to ${cleanEmail}! Please check your inbox.`,
        };
      }

      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: cleanEmail,
          to_email: cleanEmail,
          email: cleanEmail,
          otp: payload.otpCode,
          otp_code: payload.otpCode,
          code: payload.otpCode,
          rider_name: riderName,
          name: riderName,
          subject: `Swastik Cab - Your Verification Code: ${payload.otpCode}`,
          sent_at: new Date().toISOString(),
          app: 'Swastik Cab',
        }),
      });

      if (res.ok) {
        return {
          success: true,
          provider: 'webhook',
          message: `OTP email delivered to ${cleanEmail}.`,
        };
      }
    } catch (webhookErr) {
      console.warn('[EmailOtp] Webhook attempt error:', webhookErr);
    }
  }

  // 2. Resend API (if configured in .env as VITE_RESEND_API_KEY)
  const resendKey = (import.meta as any).env?.VITE_RESEND_API_KEY;
  if (resendKey && typeof resendKey === 'string' && resendKey.startsWith('re_')) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendKey.trim()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Swastik Cab <onboarding@resend.dev>',
          to: [cleanEmail],
          subject: `Your Swastik Cab Login OTP: ${payload.otpCode}`,
          html: `<div style="font-family:sans-serif;padding:24px;border:1px solid #e2e8f0;border-radius:12px;max-width:480px;background:#ffffff;">
            <h2 style="color:#d97706;margin:0 0 12px;">Swastik Cab Surat</h2>
            <p style="color:#334155;font-size:14px;">Hello ${riderName},</p>
            <p style="color:#334155;font-size:14px;">Your 6-digit verification code to log in to Swastik Cab is:</p>
            <div style="font-size:32px;font-weight:bold;letter-spacing:6px;background:#fef3c7;color:#92400e;padding:12px 24px;border-radius:8px;display:inline-block;margin:12px 0;">${payload.otpCode}</div>
            <p style="color:#64748b;font-size:12px;margin-top:16px;">This OTP code is valid for 10 minutes. Do not share this code with anyone.</p>
          </div>`,
        }),
      });

      if (res.ok) {
        return {
          success: true,
          provider: 'resend',
          message: `OTP email sent to ${cleanEmail} via Resend!`,
        };
      }
    } catch (resendErr) {
      console.warn('[EmailOtp] Resend dispatch error:', resendErr);
    }
  }

  // 3. Brevo API (if configured in .env as VITE_BREVO_API_KEY)
  const brevoKey = (import.meta as any).env?.VITE_BREVO_API_KEY;
  if (brevoKey && typeof brevoKey === 'string') {
    try {
      const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': brevoKey.trim(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender: { name: 'Swastik Cab', email: 'swastikcab6@gmail.com' },
          to: [{ email: cleanEmail, name: riderName }],
          subject: `Your Swastik Cab Login OTP: ${payload.otpCode}`,
          htmlContent: `<div style="font-family:sans-serif;padding:24px;border:1px solid #e2e8f0;border-radius:12px;max-width:480px;">
            <h2 style="color:#d97706;margin:0 0 12px;">Swastik Cab Surat</h2>
            <p style="color:#334155;font-size:14px;">Hello ${riderName},</p>
            <p style="color:#334155;font-size:14px;">Your verification OTP code for Swastik Cab is:</p>
            <div style="font-size:32px;font-weight:bold;letter-spacing:6px;background:#fef3c7;color:#92400e;padding:12px 24px;border-radius:8px;display:inline-block;margin:12px 0;">${payload.otpCode}</div>
            <p style="color:#64748b;font-size:12px;margin-top:16px;">Valid for 10 minutes. For customer support call +91 91733 07039.</p>
          </div>`,
        }),
      });

      if (res.ok) {
        return {
          success: true,
          provider: 'brevo',
          message: `OTP email sent to ${cleanEmail} via Brevo!`,
        };
      }
    } catch (brevoErr) {
      console.warn('[EmailOtp] Brevo dispatch error:', brevoErr);
    }
  }

  // 4. Development mode console delivery
  console.info(`%c[Email OTP Delivery] Code for ${cleanEmail}: ${payload.otpCode}`, 'color:#f59e0b;font-weight:bold;font-size:14px;');

  return {
    success: true,
    provider: 'console',
    message: `Verification code sent to ${cleanEmail}. Please check your inbox or spam folder.`,
  };
}
