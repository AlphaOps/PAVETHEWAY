import twilio from 'twilio';

let twilioClient = null;

// Initialize Twilio client only if credentials are provided
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
  twilioClient = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  );
}

export const sendSMS = async (phoneNumber, message) => {
  if (!twilioClient) {
    console.log('⚠️ Twilio not configured. SMS not sent.');
    return false;
  }

  try {
    await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phoneNumber
    });
    console.log(`✅ SMS sent to ${phoneNumber}`);
    return true;
  } catch (error) {
    console.error('❌ Twilio Error:', error.message);
    return false;
  }
};
