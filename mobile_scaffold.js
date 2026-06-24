const fs = require('fs');
const path = require('path');

const libDir = path.join(__dirname, 'mobile_app', 'lib');

const files = {
  'core/services/api_service.dart': `import 'package:dio/dio.dart';

class ApiService {
  final Dio _dio = Dio(BaseOptions(baseUrl: 'http://localhost:5000/api'));

  Future<Response> get(String path) async {
    return await _dio.get(path);
  }

  Future<Response> post(String path, dynamic data) async {
    return await _dio.post(path, data: data);
  }
}
`,
  'core/services/auth_service.dart': `import 'api_service.dart';

class AuthService {
  final ApiService _apiService = ApiService();

  Future<bool> sendOtp(String phoneNumber) async {
    try {
      await _apiService.post('/auth/send-otp', {'phoneNumber': phoneNumber});
      return true;
    } catch (e) {
      return false;
    }
  }

  Future<String?> verifyOtp(String phoneNumber, String code) async {
    try {
      final res = await _apiService.post('/auth/verify-otp', {'phoneNumber': phoneNumber, 'code': code});
      return res.data['token'];
    } catch (e) {
      return null;
    }
  }
}
`,
  'providers/auth_provider.dart': `import 'package:flutter_riverpod/flutter_riverpod.dart';

class AuthState {
  final bool isAuthenticated;
  final String? token;
  AuthState({this.isAuthenticated = false, this.token});
}

class AuthNotifier extends StateNotifier<AuthState> {
  AuthNotifier() : super(AuthState());

  void login(String token) {
    state = AuthState(isAuthenticated: true, token: token);
  }

  void logout() {
    state = AuthState(isAuthenticated: false, token: null);
  }
}

final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) => AuthNotifier());
`,
  'providers/cart_provider.dart': `import 'package:flutter_riverpod/flutter_riverpod.dart';

class CartItem {
  final String id;
  final String name;
  final double price;
  int quantity;
  CartItem({required this.id, required this.name, required this.price, this.quantity = 1});
}

class CartNotifier extends StateNotifier<List<CartItem>> {
  CartNotifier() : super([]);

  void addItem(CartItem item) {
    state = [...state, item];
  }

  void clearCart() {
    state = [];
  }
}

final cartProvider = StateNotifierProvider<CartNotifier, List<CartItem>>((ref) => CartNotifier());
`,
  'features/splash/splash_screen.dart': `import 'package:flutter/material.dart';

class SplashScreen extends StatelessWidget {
  const SplashScreen({Key? key}) : super(key: key);
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Text('Al-Rash Arabian', style: TextStyle(fontSize: 32, fontWeight: FontWeight.bold, color: Theme.of(context).colorScheme.primary)),
      ),
    );
  }
}
`,
  'features/onboarding/onboarding_screen.dart': `import 'package:flutter/material.dart';

class OnboardingScreen extends StatelessWidget {
  const OnboardingScreen({Key? key}) : super(key: key);
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('Welcome to Luxury Dining', style: TextStyle(fontSize: 24)),
            ElevatedButton(onPressed: () {}, child: Text('Get Started'))
          ],
        ),
      ),
    );
  }
}
`,
  'features/item_details/item_details_screen.dart': `import 'package:flutter/material.dart';

class ItemDetailsScreen extends StatelessWidget {
  const ItemDetailsScreen({Key? key}) : super(key: key);
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Item Details')),
      body: Column(
        children: [
          Expanded(child: Center(child: Text('Delicious Food Here'))),
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: ElevatedButton(onPressed: () {}, child: Text('Add to Cart - \$12.99')),
          )
        ],
      ),
    );
  }
}
`,
  'features/cart/cart_screen.dart': `import 'package:flutter/material.dart';

class CartScreen extends StatelessWidget {
  const CartScreen({Key? key}) : super(key: key);
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Your Cart')),
      body: Center(child: Text('Cart is empty')),
      bottomNavigationBar: Padding(
        padding: const EdgeInsets.all(16.0),
        child: ElevatedButton(onPressed: () {}, child: Text('Proceed to Checkout')),
      ),
    );
  }
}
`,
  'features/checkout/checkout_screen.dart': `import 'package:flutter/material.dart';

class CheckoutScreen extends StatelessWidget {
  const CheckoutScreen({Key? key}) : super(key: key);
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Checkout')),
      body: Center(child: ElevatedButton(onPressed: () {}, child: Text('Pay with Tap'))),
    );
  }
}
`,
  'features/orders/orders_screen.dart': `import 'package:flutter/material.dart';

class OrdersScreen extends StatelessWidget {
  const OrdersScreen({Key? key}) : super(key: key);
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Order History')),
      body: Center(child: Text('No past orders')),
    );
  }
}
`,
  'features/reservations/reservations_screen.dart': `import 'package:flutter/material.dart';

class ReservationsScreen extends StatelessWidget {
  const ReservationsScreen({Key? key}) : super(key: key);
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Book a Table')),
      body: Center(child: Text('Reservation form')),
    );
  }
}
`,
  'core/theme/app_theme.dart': `import 'package:flutter/material.dart';

class AppTheme {
  static ThemeData get darkTheme {
    return ThemeData(
      brightness: Brightness.dark,
      primaryColor: const Color(0xFFC5A880),
      scaffoldBackgroundColor: const Color(0xFF1E1E1E),
    );
  }
}
`,
  'core/widgets/food_card.dart': `import 'package:flutter/material.dart';

class FoodCard extends StatelessWidget {
  final String name;
  final double price;
  const FoodCard({Key? key, required this.name, required this.price}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        title: Text(name),
        trailing: Text('\\$price'),
      ),
    );
  }
}
`,
  'core/widgets/modern_button.dart': `import 'package:flutter/material.dart';

class ModernButton extends StatelessWidget {
  final String text;
  final VoidCallback onPressed;
  const ModernButton({Key? key, required this.text, required this.onPressed}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: onPressed,
      child: Text(text),
    );
  }
}
`
};

const writeFiles = (dir, files) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  for (const [name, content] of Object.entries(files)) {
    const filePath = path.join(dir, name);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, content);
  }
};

writeFiles(libDir, files);

console.log('Mobile app scaffold completed.');
