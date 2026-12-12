import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import Chip from '../components/ui/Chip';
import RestaurantRow from '../components/ui/RestaurantRow';
import { getCurrentLocation } from '../locationUtil';
import { getNearbyRestaurants, distanceMiles } from '../networking';
import { loadRestaurantCache, saveRestaurantCache } from '../storage';
import { Cuisine, cuisineLabel } from '../enums';

function HomeScreen({ setCurrentScreen, setSelectedRestaurant }) {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState('all');

  const loadRestaurants = async (force = false) => {
    setLoading(true);
    setError(null);

    const location = await getCurrentLocation();
    if (!location) {
      setRestaurants([]);
      setError('Turn on location in Settings to see restaurants near you.');
      setLoading(false);
      return;
    }

    const cache = await loadRestaurantCache();

    const cacheIsFresh =
      cache &&
      Date.now() - cache.time < 30 * 60 * 1000 &&
      distanceMiles(cache.lat, cache.lon, location.lat, location.lon) < 0.3;

    if (cacheIsFresh && !force) {
      setRestaurants(cache.list);
      setLoading(false);
      return;
    }

    try {
    const list = await getNearbyRestaurants(location.lat, location.lon);
    setRestaurants(list);
    if (list.length > 0) saveRestaurantCache({
        time: Date.now(),
        lat: location.lat,
        lon: location.lon,
        list,
      });
    } catch (e) {
      console.log(e);
      if (cache) { 
        setRestaurants(cache.list);
      } else {
        setError("Couldn't load restaurants. Reload to see the nearest restaurants.");
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  const openRestaurant = restaurant => {
    setSelectedRestaurant(restaurant);
    setCurrentScreen('restaurant');
  };

  const nearbyCuisines = Object.values(Cuisine).filter(c =>
    restaurants.some(r => r.cuisine === c),
  );

  const shown = restaurants.filter(r => {
    if (cuisine !== 'all' && r.cuisine !== cuisine) return false;
    return r.name.toLowerCase().includes(search.trim().toLowerCase());
  });

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>tummeh</Text>

      <TextInput
        style={styles.search}
        placeholder="Search a restaurant"
        placeholderTextColor="#9A9A9A"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
      />

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
          <Chip label="All" selected={cuisine === 'all'} onPress={() => setCuisine('all')} />
          {nearbyCuisines.map(c => (
            <Chip
              key={c}
              label={cuisineLabel(c)}
              selected={cuisine === c}
              onPress={() => setCuisine(c)}
            />
          ))}
        </ScrollView>
      </View>

      <Text style={styles.section}>NEAR YOU</Text>
      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={shown}
        keyExtractor={item => item.id}
        refreshing={false}
        onRefresh={() => loadRestaurants(true)}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator style={styles.loader} />
          ) : (
            !error && <Text style={styles.empty}>No restaurants found.</Text>
          )
        }
        renderItem={({ item }) => (
          <RestaurantRow restaurant={item} onPress={openRestaurant} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
  },
  brand: {
    fontFamily: 'Georgia',
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 8,
    marginBottom: 14,
  },
  search: {
    backgroundColor: '#F2F2F2',
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    color: '#1A1A1A',
  },
  chips: {
    marginTop: 12,
    marginBottom: 8,
  },
  section: {
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#1A1A1A',
    marginTop: 8,
  },
  error: {
    color: '#C0392B',
    marginTop: 8,
  },
  loader: {
    marginTop: 30,
  },
  empty: {
    color: '#9A9A9A',
    textAlign: 'center',
    marginTop: 30,
  },
});

export default HomeScreen;