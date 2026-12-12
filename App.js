import React, { useState, useEffect } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import OnboardingScreen from './screens/OnboardingScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import RestaurantScreen from './screens/RestaurantScreen';
import ListsScreen from './screens/ListsScreen';
import ProfileScreen from './screens/ProfileScreen';
import NavBar from './components/ui/NavBar';
import { loadCurrentUser, loadProfile, loadDishes, saveDishes } from './storage';

function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <MainContainer />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function MainContainer() {
  const [currentScreen, setCurrentScreen] = useState('onboarding');
  const [profile, setProfile] = useState(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [dishes, setDishes] = useState([]);

  useEffect(() => {
    const init = async () => {
      const username = await loadCurrentUser();
      if (username) {
        const saved = await loadProfile(username);
        const savedDishes = await loadDishes(username);
        if (saved) {
          setProfile(saved);
          setDishes(savedDishes);
          setCurrentScreen('home');
        }
      }
    };
    init();
  }, []);

  const updateDishes = list => {
    console.log(list);
    setDishes(list);
    saveDishes(profile.username, list);
  };

  const showNavBar =
    currentScreen == 'home' ||
    currentScreen == 'lists' ||
    currentScreen == 'profile';

  return (
    <SafeAreaView
      style={styles.container}
      edges={currentScreen == 'onboarding' ? ['bottom'] : ['top', 'bottom']}
    >
      <View style={styles.screen}>
        {currentScreen == 'onboarding' ? (
          <OnboardingScreen
            setCurrentScreen={setCurrentScreen}
            setProfile={setProfile}
            setDishes={setDishes}
          />
        ) : currentScreen == 'login' ? (
          <LoginScreen
            setCurrentScreen={setCurrentScreen}
            setProfile={setProfile}
            setDishes={setDishes}
          />
        ) : currentScreen == 'home' ? (
          <HomeScreen
            setCurrentScreen={setCurrentScreen}
            setSelectedRestaurant={setSelectedRestaurant}
          />
        ) : currentScreen == 'restaurant' ? (
          <RestaurantScreen
            setCurrentScreen={setCurrentScreen}
            restaurant={selectedRestaurant}
            dishes={dishes}
            updateDishes={updateDishes}
          />
        ) : currentScreen == 'lists' ? (
          <ListsScreen dishes={dishes} updateDishes={updateDishes} />
        ) : (
          <ProfileScreen
            setCurrentScreen={setCurrentScreen}
            profile={profile}
            setProfile={setProfile}
            setDishes={setDishes}
            dishes={dishes}
          />
        )}
      </View>

      {showNavBar && (
        <NavBar
          currentScreen={currentScreen}
          setCurrentScreen={setCurrentScreen}
          profile={profile}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  screen: {
    flex: 1,
  },
});

export default App;