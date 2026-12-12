import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { cuisineLabel } from '../../enums';

function RestaurantRow({ restaurant, onPress }) {
  const distance =
  restaurant.distanceMiles != null ? `${restaurant.distanceMiles.toFixed(1)} mi` : '';

  return (
    <Pressable style={styles.row} onPress={() => onPress(restaurant)}>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {restaurant.name}
        </Text>
        <Text style={styles.sub}>
          {cuisineLabel(restaurant.cuisine)} · {distance}
        </Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E6E6E6',
  },


  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  sub: {
    fontSize: 13,
    color: '#6B6B6B',
    marginTop: 2,
  },
  arrow: {
    fontSize: 24,
    color: '#C8C8C8',
  },
});

export default RestaurantRow;