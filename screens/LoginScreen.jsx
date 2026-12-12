import React, { useState } from 'react';
import { Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import FormField from '../components/Onboarding/RegistrationForm';
import { loadProfile, loadDishes, saveCurrentUser } from '../storage';

function LoginScreen({ setCurrentScreen, setProfile, setDishes }) {
  const [userData, setUserData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');

  const updateField = (field, value) => {
    setUserData({
      ...userData,
      [field]: value,
    });
    setError('');
  };

  const isValid =
    userData.username.trim() !== '' && userData.password.trim() !== '';

  const handleSubmit = async () => {
    const username = userData.username.trim().toLowerCase();
    const saved = await loadProfile(username);

    if (saved != null && saved.password == userData.password) {
      const savedDishes = await loadDishes(username);
      await saveCurrentUser(username);
      setProfile(saved);
      setDishes(savedDishes);
      setCurrentScreen('home');
    } else {
      setError('Wrong username or password');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Welcome back!</Text>

      <FormField
        placeholder="Username"
        autoCapitalize="none"
        autoCorrect={false}
        value={userData.username}
        onChangeText={text => updateField('username', text)}
      />
      <FormField
        placeholder="Password"
        secureTextEntry={true}
        value={userData.password}
        onChangeText={text => updateField('password', text)}
      />

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <Pressable
        style={[styles.button, !isValid && styles.disabledButton]}
        disabled={!isValid}
        onPress={handleSubmit}
      >
        <Text style={[styles.buttonText, !isValid && styles.disabledButtonText]}>
          Log in
        </Text>
      </Pressable>

      <Pressable onPress={() => setCurrentScreen('onboarding')}>
        <Text style={styles.link}>New here? Create an account</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontFamily: 'Georgia',
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 36,
  },
  error: {
    color: '#C0392B',
    fontSize: 14,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#F2D16B',
    paddingVertical: 18,
    borderRadius: 32,
    alignItems: 'center',
    marginTop: 24,
  },
  disabledButton: {
    backgroundColor: '#E5DFC8',
  },
  buttonText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#3D3115',
  },
  disabledButtonText: {
    color: '#FFFFFF',
  },
  link: {
    fontSize: 15,
    color: '#6B6B6B',
    textAlign: 'center',
    textDecorationLine: 'underline',
    marginTop: 20,
  },
});

export default LoginScreen;