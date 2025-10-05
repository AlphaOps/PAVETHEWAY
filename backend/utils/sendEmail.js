import sgMail from '@sendgrid/mail';

export const sendOTPEmail = async (email, otp) => {
  // Set API key fresh each time to ensure it's loaded from env
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  const msg = {
    to: email,
    from: process.env.SENDGRID_FROM_EMAIL,
    subject: 'Your OTP for Civic Issue Management System',
    text: `Your OTP is: ${otp}. This OTP will expire in 5 minutes.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Civic Issue Management System</h2>
        <p>Your One-Time Password (OTP) for login is:</p>
        <div style="background-color: #f3f4f6; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px; margin: 20px 0;">
          ${otp}
        </div>
        <p style="color: #6b7280;">This OTP will expire in 5 minutes.</p>
        <p style="color: #6b7280; font-size: 12px;">If you didn't request this OTP, please ignore this email.</p>
      </div>
    `
  };

  try {
    await sgMail.send(msg);
    console.log(`✅ OTP email sent to ${email}`);
    return true;
  } catch (error) {
    console.error('❌ SendGrid Error:', error.response?.body || error.message);
    throw new Error('Failed to send OTP email');
  }
};

export const sendStatusUpdateEmail = async (email, complaintId, status) => {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  const msg = {
    to: email,
    from: process.env.SENDGRID_FROM_EMAIL,
    subject: `Complaint Status Update - ${status}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Complaint Status Update</h2>
        <p>Your complaint (ID: ${complaintId}) has been updated.</p>
        <p><strong>New Status:</strong> <span style="color: #059669; font-weight: bold;">${status}</span></p>
        <p>Thank you for using our Civic Issue Management System.</p>
      </div>
    `
  };

  try {
    await sgMail.send(msg);
    console.log(`✅ Status update email sent to ${email}`);
  } catch (error) {
    console.error('❌ Failed to send status update email:', error.message);
  }
};
