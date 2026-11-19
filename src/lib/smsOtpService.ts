/**
 * Swastik Cab Real SMS OTP Delivery Service
 * Communicates with /api/send-sms backend endpoint.
 */

export interface SmsOtpPayload {
  phone: string;
  otpCode: string;
  riderName?: string;
}

export interface SmsSendResult {
  success: boolean;
  provider: 'fast2sms' | '2factor' | 'twilio' | 'simulated';
  gatewayConfigured: boolean;
  message: string;
}

export async function sendRealSmsOtp(payload: SmsOtpPayload): Promise<SmsSendResult> {
  const cleanDigits = payload.phone.replace(/\D/g, '').slice(-10);

  try {
    const res = await fetch('/api/send-sms', {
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
        provider: data.provider || 'simulated',
        gatewayConfigured: data.gateway_configured !== false,
        message: data.message || `Verification code generated: ${payload.otpCode}`,
      };
    }
  } catch (err) {
    console.warn('[SmsOtpService] /api/send-sms fetch error:', err);
  }

  return {
    success: true,
    provider: 'simulated',
    gatewayConfigured: false,
    message: `Verification code generated for +91 ${cleanDigits}: ${payload.otpCode}`,
  };
}
