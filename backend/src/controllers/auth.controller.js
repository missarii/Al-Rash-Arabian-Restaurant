const jwt = require('jsonwebtoken');
const User = require('../models/User');
const twilioService = require('../services/twilio.service');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.sendOTP = async (req, res) => {
  const { phoneNumber } = req.body;
  
  if (!phoneNumber) {
    return res.status(400).json({ message: 'Phone number is required' });
  }

  try {
    await twilioService.sendOTP(phoneNumber);
    res.status(200).json({ message: 'OTP sent successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error sending OTP', error: error.message });
  }
};

exports.verifyOTP = async (req, res) => {
  const { phoneNumber, code } = req.body;

  if (!phoneNumber || !code) {
    return res.status(400).json({ message: 'Phone number and code are required' });
  }

  try {
    const result = await twilioService.verifyOTP(phoneNumber, code);
    
    if (result.status === 'approved') {
      let user = await User.findOne({ phoneNumber });
      
      if (!user) {
        user = await User.create({ phoneNumber });
      }

      res.status(200).json({
        _id: user._id,
        phoneNumber: user.phoneNumber,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid or expired OTP' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error verifying OTP', error: error.message });
  }
};
