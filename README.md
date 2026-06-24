# Al-Rash Arabian Restaurant

A premium restaurant application featuring a Flutter mobile app, an Express/Node.js backend, and a React-based admin panel.

## Features
- **Mobile App**: Arabic dishes browsing, table booking, takeaway/delivery ordering, live order tracking, Tap payments, Twilio phone login.
- **Backend**: Express.js REST API with MongoDB for data persistence, Redis queue (planned) for background jobs.
- **Admin Panel**: Web dashboard for managing orders, menu items, categories, and customers.

## Getting Started

### Prerequisites
- Node.js (v16+)
- Flutter SDK (for mobile)
- MongoDB
- Docker (optional, for local services)

### Setup Backend
1. `cd backend`
2. `npm install`
3. Configure `.env` based on the provided template in `backend/.env`.
4. Start the server: `npm run dev`

### Setup Mobile App
1. `cd mobile_app`
2. `flutter pub get`
3. Run the app: `flutter run`

### Setup Admin Panel
1. `cd admin_panel`
2. `npm install`
3. Start the dev server: `npm run dev`
