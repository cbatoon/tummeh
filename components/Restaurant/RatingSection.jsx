import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Reaction, REACTION_ORDER } from '../../enums';
import { getSection, insertDish } from '../../ranking';

function RatingSection({ newDish, dishes, onCancel, onSave }) {
  const [reaction, setReaction] = useState(null);
  const [lo, setLo] = useState(0);
  const [hi, setHi] = useState(0);

  const section = reaction ? getSection(dishes, reaction) : [];
  const mid = Math.floor((lo + hi) / 2);
  const opponent = section[mid];

  const reactionColor = r => {
    switch (r) {
      case Reaction.LOVED_IT:
        return '#9ACBB3';
      case Reaction.FINE:
        return '#F5DFA0';
      case Reaction.DIDNT_LIKE:
        return '#EFB1B1';
    }
  };

  const finish = (chosenReaction, index) => {
    onSave(insertDish(dishes, { ...newDish, reaction: chosenReaction }, index));
  };

  const chooseReaction = r => {
    const s = getSection(dishes, r);
    if (s.length == 0) {
      finish(r, 0);
      return;
    }
    setReaction(r);
    setLo(0);
    setHi(s.length);
  };

  const answer = newIsBetter => {
    const newLo = newIsBetter ? lo : mid + 1;
    const newHi = newIsBetter ? mid : hi;
    if (newLo >= newHi) {
      finish(reaction, newLo);
    } else {
      setLo(newLo);
      setHi(newHi);
    }
  };

  return (
    <View>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.dish}>{newDish.name}</Text>
          <Text style={styles.sub}>{newDish.category}</Text>
        </View>
        <Pressable onPress={onCancel}>
          <Text style={styles.cancel}>Cancel</Text>
        </Pressable>
      </View>

      {reaction == null ? (
        <View>
          <Text style={styles.section}>HOW WAS IT?</Text>
          <View style={styles.reactions}>
            {REACTION_ORDER.map(r => (
              <Pressable key={r} style={styles.reaction} onPress={() => chooseReaction(r)}>
                <View style={[styles.circle, { backgroundColor: reactionColor(r) }]} />
                <Text style={styles.reactionLabel}>{r}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : (
        <View>
          <Text style={styles.section}>WHICH WAS BETTER?</Text>
          <View style={styles.versus}>
            <Pressable style={styles.option} onPress={() => answer(true)}>
              <Text style={styles.optionName}>{newDish.name}</Text>
              <Text style={styles.optionSub}>{newDish.restaurantName}</Text>
            </Pressable>
            <Text style={styles.or}>or</Text>
            <Pressable style={styles.option} onPress={() => answer(false)}>
              <Text style={styles.optionName}>{opponent.name}</Text>
              <Text style={styles.optionSub}>{opponent.restaurantName}</Text>
            </Pressable>
          </View>
          <Pressable onPress={() => finish(reaction, mid)}>
            <Text style={styles.tie}>Too close to call</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 32,
  },
  headerText: {
    flex: 1,
  },
  dish: {
    fontFamily: 'Georgia',
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  sub: {
    fontSize: 14,
    color: '#8A8A8A',
    marginTop: 2,
  },
  cancel: {
    fontSize: 15,
    color: '#6B6B6B',
    marginLeft: 12,
  },
  section: {
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#1A1A1A',
    marginTop: 24,
    marginBottom: 14,
  },
  reactions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  reaction: {
    alignItems: 'center',
    width: 100,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  reactionLabel: {
    fontSize: 14,
    color: '#6B6B6B',
    marginTop: 8,
    textAlign: 'center',
  },
  versus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  option: {
    flex: 1,
    backgroundColor: '#FFF6D6',
    borderRadius: 18,
    padding: 14,
    minHeight: 110,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3D3115',
    textAlign: 'center',
  },
  optionSub: {
    fontSize: 12,
    color: '#6B6B6B',
    marginTop: 4,
    textAlign: 'center',
  },
  or: {
    marginHorizontal: 10,
    color: '#9A9A9A',
    fontWeight: 'bold',
  },
  tie: {
    textAlign: 'center',
    color: '#6B6B6B',
    marginTop: 16,
    textDecorationLine: 'underline',
  },
});

export default RatingSection;