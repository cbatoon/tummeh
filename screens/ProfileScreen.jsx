import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { saveCurrentUser } from '../storage';

function ProfileScreen({ setCurrentScreen, profile, setProfile, setDishes, dishes }) {
  const handleLogout = async () => {
    await saveCurrentUser(null);
    setProfile(null);
    setDishes([]);
    setCurrentScreen('onboarding');
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#9A9A9A',
  },
  logoutButton: {
    borderWidth: 1.5,
    borderColor: '#F2D16B',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 40,
    marginTop: 30,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3D3115',
  },
});

export default ProfileScreen;