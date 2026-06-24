import 'api_service.dart';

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
