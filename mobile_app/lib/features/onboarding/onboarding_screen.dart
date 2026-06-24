import 'package:flutter/material.dart';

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
