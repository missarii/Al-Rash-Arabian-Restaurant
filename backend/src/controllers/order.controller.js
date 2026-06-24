exports.createOrder = async (req, res) => {
  res.status(201).json({ message: 'Order created (Mock)' });
};

exports.getOrderById = async (req, res) => {
  res.status(200).json({ message: 'Order details (Mock)', id: req.params.id });
};

exports.updateOrderStatus = async (req, res) => {
  res.status(200).json({ message: 'Order status updated (Mock)' });
};
