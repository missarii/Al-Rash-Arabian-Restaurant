import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AlRashApp extends StatelessWidget {
  const AlRashApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Al-Rash Arabian Restaurant',
      theme: ThemeData(
        scaffoldBackgroundColor: const Color(0xFF1E1E1E), // Dark theme base
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFFC5A880), // Gold
          secondary: Color(0xFF800020), // Burgundy
          surface: Color(0xFF2C2C2C), // Cards
        ),
        textTheme: GoogleFonts.outfitTextTheme(Theme.of(context).textTheme).apply(
          bodyColor: const Color(0xFFFFFDD0), // Cream
          displayColor: const Color(0xFFC5A880), // Gold
        ),
      ),
      home: const Scaffold(
        body: Center(
          child: Text('Al-Rash App Setup Completed', style: TextStyle(fontSize: 24)),
        ),
      ),
    );
  }
}
