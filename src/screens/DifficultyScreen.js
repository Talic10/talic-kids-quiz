import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Switch, Alert,
} from 'react-native';
import { DIFF_XP } from '../utils/ranks';
import * as Speech from 'expo-speech';

const DIFFS = [
  { key: 'easy',   label: 'Easy',      icon: '🌟', desc: 'Great for beginners',   cls: '#4dd46c' },
  { key: 'medium', label: 'Medium',    icon: '🔥', desc: 'A proper challenge',     cls: '#f9d423' },
  { key: 'hard',   label: 'Difficult', icon: '💀', desc: 'True superfans only',    cls: '#ff4e50' },
];

export default function DifficultyScreen({ navigation, route }) {
  const { profile, allProfiles, show } = route.params;
  const [selected, setSelected]   = useState(null);
  const [voiceOn, setVoiceOn]     = useState(false);

  function handleVoiceToggle(val) {
    if (val) {
      Alert.alert(
        '🎤 Voice Quiz',
        "Shout A, B, C or D to answer! Make sure your volume is up.",
        [{ text: 'Got it!', onPress: () => setVoiceOn(true) }]
      );
    } else {
      setVoiceOn(false);
    }
  }

  function handleStart() {
    const diff = DIFFS.find((d) => d.key === selected);
    navigation.navigate('Quiz', { profile, allProfiles, show, diff: selected, voiceOn });
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.showLabel}>{show.icon} {show.name}</Text>
        <Text style={styles.sectionTitle}>CHOOSE DIFFICULTY</Text>

        <View style={styles.list}>
          {DIFFS.map((d) => {
            const isSel = selected === d.key;
            return (
              <TouchableOpacity
                key={d.key}
                style={[styles.card, { borderColor: isSel ? d.cls : 'rgba(255,255,255,0.12)' },
                  isSel && { backgroundColor: d.cls + '22' }]}
                onPress={() => setSelected(d.key)}
                activeOpacity={0.8}
              >
                <Text style={styles.diffIcon}>{d.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.diffLabel}>{d.label}</Text>
                  <Text style={styles.diffDesc}>{d.desc}</Text>
                </View>
                <Text style={styles.diffXP}>+{DIFF_XP[d.key]} XP</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Voice mode toggle */}
        <View style={styles.voiceRow}>
          <Text style={styles.voiceIcon}>🎤</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.voiceLabel}>Voice Quiz Mode</Text>
            <Text style={styles.voiceSub}>
              {voiceOn ? 'Shout A, B, C or D to answer!' : 'Tap to enable voice answers'}
            </Text>
          </View>
          <Switch
            value={voiceOn}
            onValueChange={handleVoiceToggle}
            trackColor={{ false: '#444', true: '#4dd46c' }}
            thumbColor="#fff"
          />
        </View>

        <TouchableOpacity
          style={[styles.btn, !selected && styles.btnDisabled]}
          onPress={handleStart}
          disabled={!selected}
        >
          <Text style={styles.btnText}>Start Quiz! 🚀</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0a1a' },
  container: { flex: 1, padding: 16, gap: 14 },
  back: { color: '#aaa', fontSize: 14, paddingTop: 8 },
  showLabel: { fontSize: 20, fontWeight: '900', color: '#fff' },
  sectionTitle: { fontSize: 11, color: '#888', letterSpacing: 1.5, fontWeight: '800' },
  list: { gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 2,
    borderRadius: 16,
    padding: 14,
  },
  diffIcon:  { fontSize: 26 },
  diffLabel: { fontSize: 16, fontWeight: '800', color: '#fff' },
  diffDesc:  { fontSize: 11, color: '#aaa', marginTop: 2 },
  diffXP:    { fontSize: 12, color: '#f9d423', fontWeight: '800' },
  voiceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 14,
  },
  voiceIcon:  { fontSize: 22 },
  voiceLabel: { fontSize: 14, fontWeight: '700', color: '#fff' },
  voiceSub:   { fontSize: 11, color: '#aaa', marginTop: 2 },
  btn: { backgroundColor: '#f9d423', borderRadius: 50, padding: 14, alignItems: 'center', marginTop: 8 },
  btnDisabled: { opacity: 0.4 },
  btnText: { color: '#1a1a2e', fontSize: 16, fontWeight: '800' },
});