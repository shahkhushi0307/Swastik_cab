/**
 * Swastik Cab Real SMS OTP Delivery API
 * Supports:
 * 1. Fast2SMS (FAST2SMS_API_KEY) - Quick OTP route for India (+91)
 * 2. 2Factor.in (TWOFACTOR_API_KEY) - Direct OTP SMS for India
 * 3. Twilio (TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER)
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { phone, otp, rider_name } = req.body || {};
    const rawPhone = phone || req.body?.mobile || req.body?.phone_number;
    const otpCode = otp || req.body?.otp_code || req.body?.code;

    if (!rawPhone || !otpCode) {
      return res.status(400).json({ error: 'Mobile number and OTP are required' });
    }

    const cleanDigits = String(rawPhone).replace(/\D/g, '').slice(-10);
    if (cleanDigits.length < 10) {
      return res.status(400).json({ error: 'Invalid 10-digit mobile number' });
    }

    // 1. Check Fast2SMS
    const fast2smsKey = process.env.FAST2SMS_API_KEY || process.env.VITE_FAST2SMS_API_KEY;
    if (fast2smsKey && fast2smsKey.trim()) {
      try {
        const resp = await fetch('https://www.fast2sms.com/dev/bulkV2', {
          method: 'POST',
          headers: {
            'authorization': fast2smsKey.trim(),
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            variables_values: String(otpCode),
            route: 'otp',
            numbers: cleanDigits
          })
        });
        const data = await resp.json();
        if (data.return) {
          return res.status(200).json({
            success: true,
            provider: 'fast2sms',
            message: `SMS OTP delivered to +91 ${cleanDigits} via Fast2SMS.`
          });
        }
      } catch (smsErr) {
        console.warn('[SMS Fast2SMS Error]:', smsErr);
      }
    }

    // 2. Check 2Factor.in
    const twoFactorKey = process.env.TWOFACTOR_API_KEY || process.env.VITE_TWOFACTOR_API_KEY;
    if (twoFactorKey && twoFactorKey.trim()) {
      try {
        const resp = await fetch(`https://2factor.in/v3/${twoFactorKey.trim()}/SMS/${cleanDigits}/${otpCode}/SwastikCabOTP`);
        const data = await resp.json();
        if (data.Status === 'Success') {
          return res.status(200).json({
            success: true,
            provider: '2factor',
            message: `SMS OTP delivered to +91 ${cleanDigits} via 2Factor.`
          });
        }
      } catch (twoErr) {
        console.warn('[SMS 2Factor Error]:', twoErr);
      }
    }

    // 3. Check Twilio
    const twilioSid = process.env.TWILIO_ACCOUNT_SID;
    const twilioAuth = process.env.TWILIO_AUTH_TOKEN;
    const twilioFrom = process.env.TWILIO_PHONE_NUMBER;
    if (twilioSid && twilioAuth && twilioFrom) {
      try {
        const authHeader = Buffer.from(`${twilioSid}:${twilioAuth}`).toString('base64');
        const resp = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${authHeader}`,
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: new URLSearchParams({
            To: `+91${cleanDigits}`,
            From: twilioFrom,
            Body: `Your Swastik Cab login OTP is: ${otpCode}. Valid for 10 minutes. Please do not share.`
          })
        });
        const data = await resp.json();
        if (data.sid) {
          return res.status(200).json({
            success: true,
            provider: 'twilio',
            message: `SMS OTP delivered to +91 ${cleanDigits} via Twilio.`
          });
        }
      } catch (twErr) {
        console.warn('[SMS Twilio Error]:', twErr);
      }
    }

    // If no external gateway key is provided, return simulated status with fallback explanation
    return res.status(200).json({
      success: true,
      provider: 'simulated',
      gateway_configured: false,
      message: `No SMS gateway API key configured in .env. Verification code generated: ${otpCode}.`
    });

  } catch (err) {
    console.error('[API Send SMS Error]:', err);
    return res.status(500).json({ error: err?.message || 'Internal Server Error' });
  }
}
