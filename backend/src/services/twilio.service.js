// Mock Twilio Service for Initial Development

exports.sendOTP = async (phoneNumber) => {
  console.log(`[MOCK TWILIO] Sending OTP to ${phoneNumber}`);
  // In a real implementation, call Twilio API
  return { status: 'pending' };
};

exports.verifyOTP = async (phoneNumber, code) => {
  console.log(`[MOCK TWILIO] Verifying OTP ${code} for ${phoneNumber}`);
  // In our mock, '1234' is the magic code for success
  if (code === '1234') {
    return { status: 'approved' };
  }
  return { status: 'rejected' };
};
