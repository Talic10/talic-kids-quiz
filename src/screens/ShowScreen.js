import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  FlatList, SafeAreaView,
} from 'react-native';
import { SHOWS } from '../data/shows';
import { getAgeGroup } from '../utils/ranks';

export default function ShowScreen({ navigation, route }) {
  const { profile, allProfiles } = route.params;
  const [selected, setSelected] = useState(null);
  const grp = getAgeGroup(profile.age);

  function handleNext() {
    const show = SHOWS.find((s) => s.id === selected);
    navigation.navigate('Difficulty', { profile, allProfiles, show });
  }

  function renderShow({ item }) {
    const isSel = selected === item.id;
    return (
      <TouchableOpacity
        style={[styles.card, isSel && styles.cardSel]}
        onPress={() => setSelected(item.id)}
        activeOpacity={0.8}
      >
        <Text style={styles.showIcon}>{item.icon}</Text>
        <View>
          <Text style={styles.showName}>{item.name}</Text>
          <Text style={styles.showCat}>{item.cat}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.hdr}>
          <View>
            <Text style={styles.hdrHello}>Hey {profile.name}! 👋</Text>
            <Text style={styles.hdrRank}>{grp.icon} {grp.name} · {profile.xp} XP</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>← Back</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>PICK YOUR SHOW</Text>

        <FlatList
          data={SHOWS}
          keyExtractor={(item) => item.id}
          renderItem={renderShow}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={{ gap: 10 }}
          scrollEnabled={false}
        />

        <TouchableOpacity
          style={[styles.btn, !selected && styles.btnDisabled]}
          onPress={handleNext}
          disabled={!selected}
        >
          <Text style={styles.btnText}>Next ➜</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0a1a' },
  container: { flex: 1, padding: 16, gap: 14 },
  hdr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: 8 },
  hdrHello: { fontSize: 18, fontWeight: '800', color: '#fff' },
  hdrRank:  { fontSize: 12, color: '#f9d423', marginTop: 2 },
  back: { color: '#aaa', fontSize: 14 },
  sectionTitle: { fontSize: 11, color: '#888', letterSpacing: 1.5, fontWeight: '800' },
  row: { gap: 10 },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 18,
    padding: 14,
  },
  cardSel: { borderColor: '#4fc3f7', backgroundColor: 'rgba(79,195,247,0.13)' },
  showIcon: { fontSize: 28 },
  showName: { fontSize: 14, fontWeight: '800', color: '#fff' },
  showCat:  { fontSize: 10, color: '#aaa', marginTop: 2 },
  btn: { backgroundColor: '#f9d423', borderRadius: 50, padding: 14, alignItems: 'center', marginTop: 8 },
  btnDisabled: { opacity: 0.4 },
  btnText: { color: '#1a1a2e', fontSize: 16, fontWeight: '800' },
});