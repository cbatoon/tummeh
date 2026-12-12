import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Image,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FormField from '../components/Onboarding/RegistrationForm';
import { loadProfile, saveProfile, saveCurrentUser } from '../storage';

function OnboardingScreen({ setCurrentScreen, setProfile, setDishes }) {
  const insets = useSafeAreaInsets(); 
  const [step, setStep] = useState('welcome');
  const [showPassword, setShowPassword] = useState(false);
  const [takenError, setTakenError] = useState('');
  const [userData, setUserData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
  });

  const updateField = (field, value) => {
    setUserData({
      ...userData,
      [field]: value,
    });
    setTakenError('');
  };

  const nameError = userData.name.trim() == '' ? 'Enter your name' : null;
  const usernameError =
    userData.username.trim().length < 3 ? 'At least 3 characters' : null;
  const emailError = !/^\S+@\S+\.\S+$/.test(userData.email.trim())
    ? 'Enter a valid email'
    : null;
  const passwordError =
    userData.password.length < 8 ? 'At least 8 characters' : null;
  const isValid = !nameError && !usernameError && !emailError && !passwordError;

  const handleSubmit = async () => {
    const existing = await loadProfile(userData.username.trim().toLowerCase());
    if (existing != null) {
      setTakenError('That username is taken');
      return;
    }

    const profile = {
      name: userData.name.trim(),
      username: userData.username.trim().toLowerCase(),
      email: userData.email.trim().toLowerCase(),
      password: userData.password,
      createdAt: new Date().toISOString(),
    };
    await saveProfile(profile);
    await saveCurrentUser(profile.username);
    setProfile(profile);
    setDishes([]);
    setCurrentScreen('home');
  };

  if (step == 'welcome') {
    return (
      <View style={styles.container}>
        <View style={styles.hero}>
          <Image
            source={require('../assets/usagi_eating.png')}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.fade} />
        </View>

        <View style={styles.content}>
          <Text style={styles.brand}>tummeh</Text>
          <Text style={styles.headline}>Rank</Text>
          <Text style={styles.tagline}>
            Keep a ranked list of every dish you've tried and want to try
          </Text>

          <Pressable style={[styles.button, styles.welcomeButton]} onPress={() => setStep('form')}>
            <Text style={styles.buttonText}>Get started</Text>
          </Pressable>

          <Pressable onPress={() => setCurrentScreen('login')}>
            <Text style={styles.loginText}>
              Already have an account? <Text style={styles.loginLink}>Log in</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={[styles.form, { paddingTop: insets.top + 12 }]}
      keyboardShouldPersistTaps="handled"
    >
      <Pressable onPress={() => setStep('welcome')} hitSlop={12}>
        <Text style={styles.backArrow}>‹</Text>
      </Pressable>

      <Text style={styles.title}>Welcome!</Text>

      <FormField
        placeholder="Name"
        value={userData.name}
        onChangeText={text => updateField('name', text)}
        error={userData.name !== '' && nameError}
      />
      <FormField
        placeholder="Username"
        autoCapitalize="none"
        autoCorrect={false}
        value={userData.username}
        onChangeText={text => updateField('username', text)}
        error={takenError !== '' ? takenError : userData.username !== '' && usernameError}
      />
      <FormField
        placeholder="Email"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        value={userData.email}
        onChangeText={text => updateField('email', text)}
        error={userData.email !== '' && emailError}
      />
      <View>
        <FormField
          placeholder="Password"
          secureTextEntry={!showPassword}
          value={userData.password}
          onChangeText={text => updateField('password', text)}
          error={userData.password !== '' && passwordError}
        />
        <Pressable
          style={styles.showButton}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Text style={styles.showText}>{showPassword ? 'Hide' : 'Show'}</Text>
        </Pressable>
      </View>

      <Pressable
        style={[
          styles.button,
          styles.formButton,
          !isValid && styles.disabledButton,
        ]}
        disabled={!isValid}
        onPress={handleSubmit}
      >
        <Text style={[styles.buttonText, !isValid && styles.disabledButtonText]}>
          Start ranking
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  hero: {
    height: '60%',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 180,
    experimental_backgroundImage:
      'linear-gradient(to bottom, rgba(255,255,255,0), #FFFFFF)',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 32,
    marginTop: -30,
  },
  brand: {
    fontFamily: 'Georgia',
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  headline: {
    fontFamily: 'Georgia',
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 18,
  },
  tagline: {
    fontSize: 17,
    fontWeight: '600',
    color: '#3D3115',
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 10,
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 'auto',
    marginBottom: 18,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E2E2E2',
  },
  activeDot: {
    backgroundColor: '#3D3115',
  },

  form: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 12,
    backgroundColor: '#FFFFFF',
  },
  backArrow: {
    fontSize: 44,
    color: '#1A1A1A',
    lineHeight: 48,
  },
  title: {
    fontFamily: 'Georgia',
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 48,
  },
  subtitle: {
    fontSize: 17,
    color: '#8A8A8A',
    marginTop: 8,
    marginBottom: 36,
  },
  showButton: {
    position: 'absolute',
    right: 0,
    top: 12,
  },
  showText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#6B6B6B',
  },

  button: {
    alignSelf: 'stretch',
    backgroundColor: '#F2D16B',
    paddingVertical: 18,
    borderRadius: 32,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 24,
  },
  welcomeButton: {
    marginBottom: 16,
  },
  loginText: {
    fontSize: 15,
    color: '#6B6B6B',
    marginBottom: 24,
  },
  loginLink: {
    fontWeight: 'bold',
    color: '#3D3115',
    textDecorationLine: 'underline',
  },
  formButton: {
    marginTop: 48,
    marginHorizontal: 20,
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
});

export default OnboardingScreen;