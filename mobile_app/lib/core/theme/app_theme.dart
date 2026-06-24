import 'package:flutter/material.dart';

class AppTheme {
  static ThemeData get darkTheme {
    return ThemeData(
      brightness: Brightness.dark,
      primaryColor: const Color(0xFFC5A880),
      scaffoldBackgroundColor: const Color(0xFF1E1E1E),
    );
  }
}
