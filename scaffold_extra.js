const fs = require('fs');
const path = require('path');

const docs = {
  'api-spec.md': '# API Specification\n\n## Auth\n- `POST /api/auth/send-otp`\n- `POST /api/auth/verify-otp`\n\n## Menu\n- `GET /api/menu`\n- `GET /api/menu/:id`',
  'database-schema.md': '# Database Schema\n\n- **Users**: _id, phoneNumber, role, otp\n- **MenuItems**: _id, name, price, category\n- **Orders**: _id, userId, items, status',
  'payment-flow.md': '# Payment Flow\n\n1. App calls Tap tokenization.\n2. Sends token to Backend.\n3. Backend calls Tap charge API.\n4. Webhook updates order.',
  'otp-flow.md': '# OTP Flow\n\n1. User enters phone.\n2. Backend -> Twilio Verify.\n3. User enters code -> Backend verifies -> JWT.',
  'deployment-guide.md': '# Deployment Guide\n\n1. Backend to Render / Heroku.\n2. Admin Panel to Vercel.\n3. Mobile app to App Store & Google Play.'
};

const writeFiles = (dir, files) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, name), content);
  }
};

writeFiles(path.join(__dirname, 'docs'), docs);

// Mobile features placeholders
const mobileFeatures = [
  'splash', 'onboarding', 'item_details', 'cart', 'checkout', 'orders', 'reservations', 'favorites', 'profile'
];

const mobileDir = path.join(__dirname, 'mobile_app', 'lib', 'features');
if (!fs.existsSync(mobileDir)) {
  fs.mkdirSync(mobileDir, { recursive: true });
}

mobileFeatures.forEach(feature => {
  const dir = path.join(mobileDir, feature);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(path.join(dir, `${feature}_screen.dart`), `import 'package:flutter/material.dart';\n\nclass ${feature.charAt(0).toUpperCase() + feature.slice(1).replace(/_([a-z])/g, g => g[1].toUpperCase())}Screen extends StatelessWidget {\n  const ${feature.charAt(0).toUpperCase() + feature.slice(1).replace(/_([a-z])/g, g => g[1].toUpperCase())}Screen({Key? key}) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: const Text('${feature}')),\n      body: const Center(child: Text('${feature} screen placeholder')),\n    );\n  }\n}`);
});

console.log('Docs and Mobile scaffold completed.');
