import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, ScrollView, Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAgeGroup, DIFF_XP } from '../utils/ranks';
import RankLadder from '../components/RankLadder';

export default function ResultScreen({ navigation, route }) {
  const { profile, allProfiles, show, diff, score, wrong, won } = route.params;

  const xpEarned = won ? DIFF_XP[diff] + score : Math.floor(score * 0.5);
  const [updatedProfile, setUpdatedProfile] = useState({ ...profile });
  const [rankedUp, setRankedUp] = useState(false);
  const popAnim    = useRef(new Animated.Value(0)).current;
  const bannerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    updateXPLocally();
    Animated.spring(popAnim, { toValue: 1, useNativeDriver: true, tension: 80, friction: 6 }).start();
  }, []);

  async function updateXPLocally() {
    const oldGroup = getAgeGroup(profile.age);
    const newProfile = { ...profile, xp: profile.xp + xpEarned };
    const newGroup = getAgeGroup(newProfile.age);

    setUpdatedProfile(newProfile);

    if (newGroup.name !== oldGroup.name) {
      setRankedUp(true);
      setTimeout(() => {
        Animated.spring(bannerAnim, { toValue: 1, useNativeDriver: true }).start();
      }, 600);
    }

    // Save to AsyncStorage
    try {
      const stored = await AsyncStorage.getItem('profiles');
      const profiles = stored ? JSON.parse(stored) : allProfiles;
      const updated = profiles.map((p) =>
        p.id === profile.id ? newProfile : p
      );
      await AsyncStorage.setItem('profiles', JSON.stringify(updated));
    } catch (_) {}
  }

  const grade = won
    ? score >= 200 ? 'Legendary! 👑'
    : score >= 120 ? 'Amazing! ⭐'
    : 'Well done! 🎉'
    : 'Fuel ran out! 💨';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>

        {/* Rocket */}
        <Animated.Text style={[styles.rocket, { transform: [{ scale: popAnim }] }]}>
          {won ? '🚀' : '💨'}
        </Animated.Text>

        <Text style={styles.title}>{grade}</Text>
        <Text style={styles.sub}>
          {won
            ? `You scored ${score} points — the rocket made it!`
            : `${score} points scored. Better luck next time!`}
        </Text>

        {/* XP earned */}
        <View style={styles.xpBox}>
          <Text style={styles.xpNum}>+{xpEarned} XP</Text>
          <Text style={styles.xpLbl}>experience earned</Text>
        </View>

        {/* Rank up banner */}
        {rankedUp && (
          <Animated.View style={[styles.rankupBanner, { transform: [{ scale: bannerAnim }] }]}>
            <Text style={styles.rankupTitle}>
              🎉 RANK UP! {getAgeGroup(updatedProfile.age).icon} {getAgeGroup(updatedProfile.age).name}!
            </Text>
            <Text style={styles.rankupSub}>Congrats {profile.name}! You've levelled up!</Text>
          </Animated.View>
        )}

        {/* Rank ladder */}
        <RankLadder profile={updatedProfile} />

        {/* Buttons */}
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.replace('Quiz', route.params)}
        >
          <Text style={styles.btnText}>Play Again 🚀</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnOutline}
          onPress={() => navigation.navigate('Show', {
            profile: updatedProfile,
            allProfiles,
          })}
        >
          <Text style={styles.btnOutlineText}>Change Show</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnOutline}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.btnOutlineText}>Change Player</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: '#0a0a1a' },
  scroll: { padding: 16, gap: 14, paddingBottom: 40, alignItems: 'stretch' },
  rocket: { fontSize: 74, textAlign: 'center', marginTop: 16 },
  title:  { fontSize: 30, fontWeight: '900', color: '#fff', textAlign: 'center' },
  sub:    { fontSize: 13, color: '#aaa', textAlign: 'center' },
  xpBox: {
    backgroundColor: 'rgba(249,212,35,0.15)',
    borderWidth: 2,
    borderColor: 'rgba(249,212,35,0.4)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  xpNum: { fontSize: 38, fontWeight: '900', color: '#f9d423' },
  xpLbl: { fontSize: 12, color: '#aaa' },
  rankupBanner: {
    backgroundColor: '#f9d423',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  rankupTitle: { fontSize: 20, fontWeight: '900', color: '#1a1a2e' },
  rankupSub:   { fontSize: 13, color: '#1a1a2e', marginTop: 4, opacity: 0.8 },
  btn: { backgroundColor: '#f9d423', borderRadius: 50, padding: 14, alignItems: 'center' },
  btnText: { color: '#1a1a2e', fontSize: 16, fontWeight: '800' },
  btnOutline: { borderWidth: 2, borderColor: 'rgba(255,255,255,0.25)', borderRadius: 50, padding: 12, alignItems: 'center' },
  btnOutlineText: { color: '#fff', fontSize: 14, fontWeight: '700' },
});