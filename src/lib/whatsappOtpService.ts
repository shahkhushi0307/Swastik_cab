/**
 * Swastik Cab WhatsApp OTP Delivery Service
 * Communicates with /api/send-whatsapp endpoint and constructs direct wa.me URLs.
 */

export interface WhatsAppOtpPayload {
  phone: string;
  otpCode: string;
  riderName?: string;
}

export function formatWhatsAppOtpMessage(otpCode: string, riderName?: string): string {
  const name = riderName ? `Hello ${riderName},\n\n` : '';
  return `🚖 *Swastik Cab Verification Code*\n\n${name}Your login verification code is: *${otpCode}*\n\nValid for 10 minutes. Please do not share this code with anyone.\n\n_Swastik Cab Services Surat • 24/7 Support: +91 91733 07039_`;
}

export function getWhatsAppDirectUrl(phone: string, otpCode: string, riderName?: string): string {
  const cleanDigits = phone.replace(/\D/g, '').slice(-10);
  const msg = formatWhatsAppOtpMessage(otpCode, riderName);
  return `https://wa.me/91${cleanDigits}?text=${encodeURIComponent(msg)}`;
}

export async function sendRealWhatsAppOtp(payload: WhatsAppOtpPayload): Promise<{ success: boolean; waLink: string; message: string }> {
  const cleanDigits = payload.phone.replace(/\D/g, '').slice(-10);
  const directLink = getWhatsAppDirectUrl(cleanDigits, payload.otpCode, payload.riderName);

  try {
    const res = await fetch('/api/send-whatsapp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone: cleanDigits,
        otp: payload.otpCode,
        rider_name: payload.riderName || 'Rider',
      }),
    });

    if (res.ok) {
      const data = await res.json();
      return {
        success: data.success ?? true,
        waLink: data.wa_link || directLink,
        message: data.message || `WhatsApp OTP sent to +91 ${cleanDigits}`,
      };
    }
  } catch (err) {
    console.warn('[WhatsAppOtpService] API call error, falling back to direct link:', err);
  }

  return {
    success: true,
    waLink: directLink,
    message: `WhatsApp OTP message ready for +91 ${cleanDigits}`,
  };
}
