import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { to, otp, rider_name } = req.body || {};
    const recipient = to || req.body?.to_email || req.body?.email;
    const otpCode = otp || req.body?.otp_code || req.body?.code;
    const riderName = rider_name || req.body?.name || 'Valued Rider';

    if (!recipient || !otpCode) {
      return res.status(400).json({ error: 'Recipient email and OTP are required' });
    }

    const smtpUser = process.env.SMTP_USER || 'swastikcab3@gmail.com';
    const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');

    if (!smtpPass) {
      return res.status(500).json({ error: 'SMTP credentials missing from environment' });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
        <div style="text-align: center; margin-bottom: 20px;">
          <h2 style="color: #0f172a; margin: 0;">Swastik Cab</h2>
          <p style="color: #64748b; font-size: 14px; margin-top: 4px;">Reliable Rides, Anytime Anywhere</p>
        </div>
        <div style="background: #f8fafc; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0;">
          <p style="color: #475569; font-size: 14px; margin: 0 0 10px 0;">Hello ${riderName},</p>
          <p style="color: #475569; font-size: 14px; margin: 0 0 10px 0;">Your login verification code is:</p>
          <div style="font-size: 34px; font-weight: 700; letter-spacing: 6px; color: #f59e0b; margin: 10px 0;">${otpCode}</div>
          <p style="color: #94a3b8; font-size: 12px; margin: 10px 0 0 0;">Valid for 10 minutes. Please do not share this code with anyone.</p>
        </div>
        <p style="color: #64748b; font-size: 13px; line-height: 1.5;">If you did not request this OTP, you can safely ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
        <p style="color: #94a3b8; font-size: 11px; text-align: center; margin: 0;">© Swastik Cab Services • Sent from ${smtpUser}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"Swastik Cab" <${smtpUser}>`,
      to: recipient,
      subject: `Swastik Cab - Your Login Verification Code: ${otpCode}`,
      text: `Your Swastik Cab login OTP is: ${otpCode}`,
      html: htmlBody,
    });

    return res.status(200).json({ success: true, message: `OTP sent from ${smtpUser} to ${recipient}` });
  } catch (err) {
    console.error('[API Send OTP Error]:', err);
    return res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
}
