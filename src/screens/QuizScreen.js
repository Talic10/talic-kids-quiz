import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  ScrollView, TouchableOpacity, Animated,
} from 'react-native';
import * as Speech from 'expo-speech';
import { QUESTIONS } from '../data/questions';
import { DIFF_XP, MAX_WRONG } from '../utils/ranks';
import RocketWidget from '../components/RocketWidget';
import OptionButton from '../components/OptionButton';

export default function QuizScreen({ navigation, route }) {
  const { profile, allProfiles, show, diff, voiceOn } = route.params;

  const pool = QUESTIONS[show.id][diff];
  const [questions]  = useState(() => [...pool].sort(() => Math.random() - 0.5).slice(0, 5));
  const [curQ, setCurQ]           = useState(0);
  const [score, setScore]         = useState(0);
  const [wrong, setWrong]         = useState(0);
  const [optStates, setOptStates] = useState([null, null, null, null]);
  const [answered, setAnswered]   = useState(false);
  const [showFact, setShowFact]   = useState(false);
  const [listening, setListening] = useState(false);
  const factAnim = useRef(new Animated.Value(0)).current;
  const voiceRef = useRef(null);

  const q = questions[curQ];

  // Voice mode: use expo-speech to listen (basic implementation)
  // For production, use @react-native-voice/voice
  useEffect(() => {
    if (voiceOn && !answered) {
      setListening(true);
    }
    return () => setListening(false);
  }, [curQ, voiceOn, answered]);

  function handleAnswer(idx) {
    if (answered) return;
    setAnswered(true);
    setListening(false);

    const correct = q.a;
    const newStates = q.opts.map((_, i) =>
      i === idx ? (idx === correct ? 'correct' : 'wrong') :
      i === correct ? 'correct' : null
    );
    setOptStates(newStates);

    if (idx === correct) {
      const pts = diff === 'easy' ? 20 : diff === 'medium' ? 30 : 50;
      setScore((s) => s + pts);
      setTimeout(advance, 1100);
    } else {
      const newWrong = wrong + 1;
      setWrong(newWrong);
      // Show fast fact
      setShowFact(true);
      Animated.timing(factAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();

      if (newWrong >= MAX_WRONG) {
        setTimeout(() => goToResult(score, newWrong), 2200);
      } else {
        setTimeout(advance, 2400);
      }
    }
  }

  function advance() {
    const next = curQ + 1;
    if (next >= 5) {
      goToResult(score, wrong);
    } else {
      setCurQ(next);
      setOptStates([null, null, null, null]);
      setAnswered(false);
      setShowFact(false);
      factAnim.setValue(0);
    }
  }

  function goToResult(finalScore, finalWrong) {
    navigation.replace('Result', {
      profile,
      allProfiles,
      show,
      diff,
      score: finalScore,
      wrong: finalWrong,
      won: finalWrong < MAX_WRONG,
    });
  }

  // Progress pips
  const pips = Array.from({ length: 5 }, (_, i) =>
    i < curQ ? 'done' : i === curQ ? 'cur' : 'empty'
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.hdr}>
          <Text style={styles.showLbl}>{show.icon} {show.name} · {diff.charAt(0).toUpperCase() + diff.slice(1)}</Text>
          <View style={styles.scoreBadge}>
            <Text style={styles.scoreText}>Score: {score}</Text>
          </View>
        </View>

        {/* Progress pips */}
        <View style={styles.pipRow}>
          {pips.map((state, i) => (
            <View key={i} style={[styles.pip,
              state === 'done' && styles.pipDone,
              state === 'cur'  && styles.pipCur]} />
          ))}
        </View>

        {/* Rocket */}
        <RocketWidget wrongCount={wrong} />

        {/* Question */}
        <Text style={styles.qNum}>Question {curQ + 1} of 5</Text>
        <View style={styles.qBox}>
          <Text style={styles.qText}>{q.q}</Text>
        </View>

        {/* Options */}
        <View style={styles.opts}>
          {q.opts.map((opt, i) => (
            <OptionButton
              key={i}
              index={i}
              text={opt}
              state={optStates[i]}
              onPress={() => handleAnswer(i)}
              disabled={answered}
            />
          ))}
        </View>

        {/* Fast Fact */}
        {showFact && (
          <Animated.View style={[styles.factBox, { opacity: factAnim }]}>
            <Text style={styles.factLabel}>💡 Fast Fact</Text>
            <Text style={styles.factText}>{q.fact}</Text>
          </Animated.View>
        )}

        {/* Voice hint */}
        {voiceOn && !answered && (
          <View style={styles.voiceHint}>
            <Text style={styles.voiceHintText}>
              {listening ? '🎤 Listening... shout A, B, C or D!' : '🎤 Voice mode on'}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: '#0a0a1a' },
  scroll: { padding: 16, gap: 12, paddingBottom: 40 },
  hdr:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  showLbl: { fontSize: 12, color: '#aaa' },
  scoreBadge: { backgroundColor: 'rgba(249,212,35,0.18)', borderWidth: 1, borderColor: 'rgba(249,212,35,0.45)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  scoreText: { fontSize: 12, color: '#f9d423', fontWeight: '800' },
  pipRow: { flexDirection: 'row', gap: 5 },
  pip: { flex: 1, height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.12)' },
  pipDone: { backgroundColor: '#4dd46c' },
  pipCur:  { backgroundColor: '#f9d423' },
  qNum:  { fontSize: 11, color: '#aaa' },
  qBox:  { backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 20, minHeight: 80, justifyContent: 'center' },
  qText: { fontSize: 16, fontWeight: '700', color: '#fff', lineHeight: 24, textAlign: 'center' },
  opts:  { gap: 8 },
  factBox: {
    backgroundColor: 'rgba(79,195,247,0.12)',
    borderWidth: 2,
    borderColor: 'rgba(79,195,247,0.4)',
    borderRadius: 16,
    padding: 16,
  },
  factLabel: { fontSize: 10, color: '#4fc3f7', fontWeight: '800', letterSpacing: 1, marginBottom: 6 },
  factText:  { fontSize: 13, color: '#ddd', lineHeight: 20 },
  voiceHint: { backgroundColor: 'rgba(249,212,35,0.1)', borderRadius: 10, padding: 10, alignItems: 'center' },
  voiceHintText: { fontSize: 12, color: '#f9d423', fontWeight: '700' },
});