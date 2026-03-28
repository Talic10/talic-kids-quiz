import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { MAX_WRONG } from '../utils/ranks';

export default function RocketWidget({ wrongCount }) {
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const prevWrong = useRef(wrongCount);

  useEffect(() => {
    if (wrongCount > prevWrong.current) {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
    }
    prevWrong.current = wrongCount;
  }, [wrongCount]);

  const fuelPct = ((MAX_WRONG - wrongCount) / MAX_WRONG) * 100;
  const fuelColor =
    fuelPct > 60 ? '#4dd46c' : fuelPct > 30 ? '#f9d423' : '#ff4e50';

  return (
    <View style={styles.container}>
      <Animated.Text
        style={[styles.rocket, { transform: [{ translateX: shakeAnim }] }]}
      >
        🚀
      </Animated.Text>

      {/* Flames row */}
      <View style={styles.flamesRow}>
        {Array.from({ length: MAX_WRONG }).map((_, i) => (
          <Text key={i} style={[styles.flame, i < wrongCount && styles.flameOut]}>
            🔥
          </Text>
        ))}
      </View>

      {/* Fuel bar */}
      <View style={styles.fuelRow}>
        <Text style={styles.fuelLabel}>⛽ Fuel</Text>
        <View style={styles.fuelBg}>
          <View
            style={[
              styles.fuelFill,
              { width: `${fuelPct}%`, backgroundColor: fuelColor },
            ]}
          />
        </View>
        <Text style={styles.wrongNum}>{wrongCount}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  rocket: { fontSize: 58, lineHeight: 68 },
  flamesRow: { flexDirection: 'row', gap: 6 },
  flame: { fontSize: 18 },
  flameOut: { opacity: 0.2 },
  fuelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: '100%',
  },
  fuelLabel: { fontSize: 12, color: '#aaa' },
  fuelBg: {
    flex: 1,
    height: 11,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 6,
    overflow: 'hidden',
  },
  fuelFill: { height: '100%', borderRadius: 6 },
  wrongNum: { fontSize: 18, fontWeight: '900', color: '#ff4e50', minWidth: 20 },
});