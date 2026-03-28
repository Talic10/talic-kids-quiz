import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function OptionButton({ index, text, state, onPress, disabled }) {
  const containerStyle = [
    styles.btn,
    state === 'correct' && styles.correct,
    state === 'wrong' && styles.wrong,
  ];

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
    >
      <View style={styles.letter}>
        <Text style={styles.letterText}>{LETTERS[index]}</Text>
      </View>
      <Text style={styles.optText}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: 14,
    padding: 14,
  },
  correct: {
    borderColor: '#4dd46c',
    backgroundColor: 'rgba(77,212,108,0.2)',
  },
  wrong: {
    borderColor: '#ff4e50',
    backgroundColor: 'rgba(255,78,80,0.2)',
  },
  letter: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterText: { color: '#fff', fontSize: 12, fontWeight: '900' },
  optText: { color: '#fff', fontSize: 14, fontWeight: '700', flex: 1 },
});