const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
  },
  tapChargeId: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'KWD',
  },
  status: {
    type: String,
    enum: ['INITIATED', 'CAPTURED', 'FAILED', 'DECLINED'],
    default: 'INITIATED',
  },
  receiptUrl: String
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
