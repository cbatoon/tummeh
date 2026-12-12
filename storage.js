import AsyncStorage from '@react-native-async-storage/async-storage';

export const loadCurrentUser = async () => {
  try {
    const username = await AsyncStorage.getItem('currentUser');
    return username;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const saveCurrentUser = async username => {
  try {
    if (username == null) {
      await AsyncStorage.removeItem('currentUser');
    } else {
      await AsyncStorage.setItem('currentUser', username);
    }
  } catch (e) {
    console.log(e);
  }
};

export const loadProfile = async username => {
  try {
    const json = await AsyncStorage.getItem('profile-' + username);
    return json ? JSON.parse(json) : null;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const saveProfile = async profile => {
  try {
    await AsyncStorage.setItem('profile-' + profile.username, JSON.stringify(profile));
  } catch (e) {
    console.log(e);
  }
};

export const loadDishes = async username => {
  try {
    const json = await AsyncStorage.getItem('dishes-' + username);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.log(e);
    return [];
  }
};

export const saveDishes = async (username, dishes) => {
  try {
    await AsyncStorage.setItem('dishes-' + username, JSON.stringify(dishes));
  } catch (e) {
    console.log(e);
  }
};

// have to save location/restaurant to cache so that the app does not send too many requests to overpass api
// crazy right???
export const loadRestaurantCache = async () => {
  try {
    const json = await AsyncStorage.getItem('restaurantCache');
    return json ? JSON.parse(json) : null;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const saveRestaurantCache = async cache => {
  try {
    await AsyncStorage.setItem('restaurantCache', JSON.stringify(cache));
  } catch (e) {
    console.log(e);
  }
};