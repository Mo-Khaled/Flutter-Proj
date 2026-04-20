import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: RegistrationScreen(),
    );
  }
}

class RegistrationScreen extends StatefulWidget {
  const RegistrationScreen({super.key});

  @override
  State<RegistrationScreen> createState() => _RegistrationScreenState();
}

class _RegistrationScreenState extends State<RegistrationScreen> {
  final _formKey = GlobalKey<FormState>();

  final _username = TextEditingController();
  final _email = TextEditingController();
  final _password = TextEditingController();
  final _confirm = TextEditingController();

  void _signUp() {
    if (_formKey.currentState!.validate()) {
      ScaffoldMessenger.of(
        context,
      ).showSnackBar(const SnackBar(content: Text('Signed up successfully')));
    }
  }

  String? _emailValidator(String? value) {
    if (value == null || value.isEmpty) return 'Enter an email';

    if (!value.contains('@') || !value.contains('.')) {
      return 'Provide a valid email address';
    }

    return null;
  }

  InputDecoration _fieldStyle() {
    return const InputDecoration(
      border: OutlineInputBorder(),
      filled: true,
      fillColor: Colors.white,
    );
  }

  @override
  void dispose() {
    _username.dispose();
    _email.dispose();
    _password.dispose();
    _confirm.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey[200],
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Form(
          key: _formKey,
          child: ListView(
            children: [
              const SizedBox(height: 30),

              const Center(
                child: Text(
                  'Registration',
                  style: TextStyle(fontSize: 26, fontWeight: FontWeight.bold),
                ),
              ),

              const SizedBox(height: 30),

              const Text('Username'),
              const SizedBox(height: 5),
              TextFormField(
                controller: _username,
                decoration: _fieldStyle(),
                validator: (v) =>
                    v == null || v.isEmpty ? 'Enter a username' : null,
              ),

              const SizedBox(height: 15),

              const Text('Email'),
              const SizedBox(height: 5),
              TextFormField(
                controller: _email,
                decoration: _fieldStyle(),
                validator: _emailValidator,
              ),

              const SizedBox(height: 15),

              const Text('Password'),
              const SizedBox(height: 5),
              TextFormField(
                controller: _password,
                obscureText: true,
                decoration: _fieldStyle(),
                validator: (v) =>
                    v == null || v.isEmpty ? 'Enter a password' : null,
              ),

              const SizedBox(height: 15),

              const Text('Password again'),
              const SizedBox(height: 5),
              TextFormField(
                controller: _confirm,
                obscureText: true,
                decoration: _fieldStyle(),
                validator: (v) {
                  if (v == null || v.isEmpty) return 'Confirm your password';
                  if (v != _password.text) return "Passwords doesn't match";
                  return null;
                },
              ),

              const SizedBox(height: 30),

              ElevatedButton(
                onPressed: _signUp,
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.blue,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 15),
                  shape: const RoundedRectangleBorder(
                    borderRadius: BorderRadius.zero,
                  ),
                ),
                child: const Text('Sign Up'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
