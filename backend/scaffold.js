const fs = require('fs');
const path = require('path');

const controllers = {
  'payment.controller.js': `exports.createCharge = async (req, res) => { res.status(200).json({ message: 'Charge created' }); };`,
  'reservation.controller.js': `exports.createReservation = async (req, res) => { res.status(201).json({ message: 'Reservation created' }); };`,
  'admin.controller.js': `exports.getStats = async (req, res) => { res.status(200).json({ users: 10, orders: 5 }); };`
};

const routes = {
  'order.routes.js': `const express = require('express'); const router = express.Router(); const { createOrder } = require('../controllers/order.controller'); router.post('/', createOrder); module.exports = router;`,
  'payment.routes.js': `const express = require('express'); const router = express.Router(); const { createCharge } = require('../controllers/payment.controller'); router.post('/charge', createCharge); module.exports = router;`,
  'reservation.routes.js': `const express = require('express'); const router = express.Router(); const { createReservation } = require('../controllers/reservation.controller'); router.post('/', createReservation); module.exports = router;`,
  'admin.routes.js': `const express = require('express'); const router = express.Router(); const { getStats } = require('../controllers/admin.controller'); router.get('/stats', getStats); module.exports = router;`,
  'webhook.routes.js': `const express = require('express'); const router = express.Router(); router.post('/tap', (req, res) => { res.status(200).send('Webhook received'); }); module.exports = router;`
};

const services = {
  'tap.service.js': `exports.createCharge = async () => ({ id: 'ch_mock', status: 'INITIATED' });`,
  'order.service.js': `exports.processOrder = async () => true;`,
  'payment.service.js': `exports.verifyPayment = async () => true;`,
  'email.service.js': `exports.sendEmail = async () => true;`,
  'notification.service.js': `exports.sendPush = async () => true;`
};

const middlewares = {
  'auth.middleware.js': `module.exports = (req, res, next) => { next(); };`,
  'admin.middleware.js': `module.exports = (req, res, next) => { next(); };`,
  'error.middleware.js': `module.exports = (err, req, res, next) => { res.status(500).json({ error: err.message }); };`,
  'webhook-signature.middleware.js': `module.exports = (req, res, next) => { next(); };`
};

const writeFiles = (dir, files) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, name), content);
  }
};

const baseDir = path.join(__dirname, 'src');
writeFiles(path.join(baseDir, 'controllers'), controllers);
writeFiles(path.join(baseDir, 'routes'), routes);
writeFiles(path.join(baseDir, 'services'), services);
writeFiles(path.join(baseDir, 'middleware'), middlewares);

console.log('Backend scaffold completed.');
