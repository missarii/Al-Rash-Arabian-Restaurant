import 'package:flutter_riverpod/flutter_riverpod.dart';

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
