import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Linking,
  StyleSheet,
} from 'react-native';
import Chip from '../components/ui/Chip';
import RatingSection from '../components/Restaurant/RatingSection';
import { DishCategory, cuisineLabel } from '../enums';

function RestaurantScreen({ setCurrentScreen, restaurant, dishes, updateDishes }) {
  const [dishName, setDishName] = useState('');
  const [category, setCategory] = useState(null);
  const [price, setPrice] = useState('');
  const [pendingDish, setPendingDish] = useState(null); 

  const isValid = dishName.trim() !== '' && category != null;

  const openInMaps = () => {
    const label = encodeURIComponent(restaurant.name);
    Linking.openURL(`https://maps.apple.com/?ll=${restaurant.lat},${restaurant.lon}&q=${label}`);
  };

  const handleRate = () => {
    setPendingDish({
      id: `${Date.now()}`,
      name: dishName.trim(),
      category,
      price: price ? Number(price) : null,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
    });
  };

  return (
    <View style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>

        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.sub}>
          {cuisineLabel(restaurant.cuisine)}
          {restaurant.address ? ` · ${restaurant.address}` : ''}
        </Text>

        <Pressable style={styles.mapsButton} onPress={openInMaps}>
          <Text style={styles.mapsText}>Open in Maps</Text>
        </Pressable>

        {pendingDish ? (
          <RatingSection
            newDish={pendingDish}
            dishes={dishes}
            onCancel={() => setPendingDish(null)}
            onSave={newList => {
              setPendingDish(null);
              updateDishes(newList);
              setCurrentScreen('lists');
            }}
          />
        ) : (
          <View>
            <Text style={styles.section}>ADD A DISH</Text>

            <TextInput
              style={styles.input}
              placeholder="Dish name"
              placeholderTextColor="#A8A8A8"
              value={dishName}
              onChangeText={setDishName}
            />

            <Text style={styles.label}>Category</Text>
            <View style={styles.chips}>
              {Object.values(DishCategory).map(c => (
                <View key={c} style={styles.chipWrap}>
                  <Chip label={c} selected={category == c} onPress={() => setCategory(c)} />
                </View>
              ))}
            </View>

            <TextInput
              style={styles.input}
              placeholder="Price $ (optional)"
              placeholderTextColor="#A8A8A8"
              keyboardType="decimal-pad"
              value={price}
              onChangeText={setPrice}
            />

            <Pressable
              style={[styles.button, !isValid && styles.disabledButton]}
              disabled={!isValid}
              onPress={handleRate}
            >
              <Text style={[styles.buttonText, !isValid && styles.disabledButtonText]}>
                Rate it
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  backArrow: {
    fontSize: 44,
    color: '#1A1A1A',
    lineHeight: 48,
  },
  name: {
    fontFamily: 'Georgia',
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 8,
  },
  sub: {
    fontSize: 15,
    color: '#8A8A8A',
    marginTop: 4,
  },
  mapsButton: {
    borderWidth: 1.5,
    borderColor: '#F2D16B',
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 18,
  },
  mapsText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3D3115',
  },
  section: {
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#1A1A1A',
    marginTop: 32,
    marginBottom: 12,
  },
  input: {
    fontSize: 17,
    color: '#1A1A1A',
    paddingVertical: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: '#1A1A1A',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#8A8A8A',
    marginBottom: 8,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  chipWrap: {
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#F2D16B',
    paddingVertical: 18,
    borderRadius: 32,
    alignItems: 'center',
    marginTop: 16,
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

export default RestaurantScreen;