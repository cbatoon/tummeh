import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

function Chip({ label, selected, onPress }) {
  return (
    <Pressable style={[styles.chip, selected && styles.selected]} onPress={onPress}>
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    borderRadius: 18,
    paddingVertical: 7,
    paddingHorizontal: 14,
    marginRight: 8,
  },
  selected: {
    backgroundColor: '#F2D16B',
    borderColor: '#F2D16B',
  },
  text: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  selectedText: {
    color: '#3D3115',
    fontWeight: 'bold',
  },
});

export default Chip;