# Al-Rash Arabian Restaurant

A premium restaurant application featuring a Flutter mobile app, an Express/Node.js backend, and a React-based admin panel.

## Features

### Customer Mobile App
- **Authentication**: Secure phone number login with Twilio OTP.
- **Menu & Browsing**: Browse Arabic dishes by category, view beautiful food photography, search items, and customize with add-ons.
- **Cart & Checkout**: Advanced cart management, coupon system, and seamless Tap payment checkout.
- **Order Management**: Choose between delivery, pickup, or table reservation. Live order status tracking.
- **User Profile**: Order history, favorites list, address management, and push notifications.

### Admin Panel
- **Menu Management**: Add/edit menu items, manage categories, control stock/availability, and upload food images.
- **Order Board**: Live dashboard to manage active orders, update order states, and assign drivers.
- **Reservations**: Accept or reject table reservations and manage time slots.
- **Customers & Analytics**: View customer details, manage coupons/offers, and view a detailed sales and analytics dashboard.

### Backend Infrastructure
- **Security & Validation**: JWT based auth, role-based access control, helmet, CORS, and request validation.
- **Payments & Comm**: Tap payment charge creation and webhook confirmation. Twilio integration for SMS/OTP.
- **Performance**: Scalable MVC architecture, ready for Redis caching and background job queues (BullMQ).

## Tech Stack

### Mobile App
- **Framework**: Flutter
- **Language**: Dart
- **State Management**: Riverpod
- **Routing**: GoRouter
- **Networking**: Dio
- **Storage**: flutter_secure_storage
- **UI/Animation**: Rive, Lottie, Google Fonts

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT, bcrypt
- **Security**: Helmet, CORS
- **Payments**: Tap Payments API
- **SMS/OTP**: Twilio Verify API

### Admin Panel
- **Framework**: React / Next.js
- **Styling**: Tailwind CSS
- **State**: React Query / Context API

### DevOps
- **Containerization**: Docker & Docker Compose
- **Background Jobs**: Redis + BullMQ (planned)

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

#### Building the APK
To generate a production-ready Android APK:
1. Ensure you are in the mobile app directory: `cd mobile_app`
2. Run the build command: `flutter build apk --release`
3. The compiled APK will be located at: `mobile_app/build/app/outputs/flutter-apk/app-release.apk`
*(You can move this APK to the root directory for distribution)*

### Setup Admin Panel
1. `cd admin_panel`
2. `npm install`
3. Start the dev server: `npm run dev`
