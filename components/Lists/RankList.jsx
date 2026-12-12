import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';

function RankList({ dish, onDoubleTap, onRemove }) {
  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .runOnJS(true)
    .onEnd(() => {
      onDoubleTap(dish);
    });

  const scoreColor =
    dish.score >= 6.7 ? '#2E7D32' : dish.score >= 3.4 ? '#B7791F' : '#9A9A9A';

  return (
    <GestureDetector gesture={doubleTap}>
      <View style={styles.row}>
        <Text style={styles.rank}>{dish.rank}</Text>
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {dish.name}
            {dish.favorite && <Text style={styles.heart}> ♥</Text>}
          </Text>
          <Text style={styles.sub} numberOfLines={1}>
            {dish.restaurantName} · {dish.category}
            {dish.price ? ` · $${dish.price}` : ''}
          </Text>
        </View>
        <View style={[styles.score, { borderColor: scoreColor }]}>
          <Text style={[styles.scoreText, { color: scoreColor }]}>
            {dish.score.toFixed(1)}
          </Text>
        </View>
        <Pressable style={styles.remove} onPress={() => onRemove(dish)} hitSlop={10}>
          <Text style={styles.x}>✕</Text>
        </Pressable>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E6E6E6',
  },
  rank: {
    width: 30,
    fontSize: 17,
    fontWeight: 'bold',
    color: '#6B6B6B',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  heart: {
    color: '#E0566B',
  },
  sub: {
    fontSize: 13,
    color: '#6B6B6B',
    marginTop: 2,
  },
  score: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  scoreText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  remove: {
    marginLeft: 14,
  },
  x: {
    fontSize: 16,
    color: '#B0B0B0',
  },
});

export default RankList;