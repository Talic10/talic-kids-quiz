import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Modal, TextInput, SafeAreaView, FlatList, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAgeGroup } from '../utils/ranks';

const PRESET_PROFILES = [
  { id: 'p1', name: 'Mikhyla', age: 10, avatar: '👧', color: '#ff6eb4', xp: 0 },
  { id: 'p2', name: 'Shekinah', age: 12, avatar: '👩', color: '#7c6fff', xp: 0 },
  { id: 'p3', name: 'Mnqobi',  age: 8,  avatar: '👦', color: '#4fc3f7', xp: 0 },
];

const AVATARS = ['👧','👦','🧒','👩','🧑','👨','🦸','🧙','🦊','🐱','🦁','🐸'];
const COLORS  = ['#ff6eb4','#7c6fff','#4fc3f7','#4dd46c','#f9d423','#ff8c42'];

export default function ProfileScreen({ navigation }) {
  const [profiles, setProfiles]       = useState(PRESET_PROFILES);
  const [selected, setSelected]       = useState(null);
  const [modalVisible, setModal]      = useState(false);
  const [newName, setNewName]         = useState('');
  const [newAge, setNewAge]           = useState(null);
  const [newAvatar, setNewAvatar]     = useState('👧');

  useEffect(() => {
    loadProfiles();
  }, []);

  async function loadProfiles() {
    try {
      const stored = await AsyncStorage.getItem('profiles');
      if (stored) setProfiles(JSON.parse(stored));
    } catch (_) {}
  }

  async function saveProfiles(updated) {
    setProfiles(updated);
    await AsyncStorage.setItem('profiles', JSON.stringify(updated));
  }

  async function handleAddProfile() {
    if (!newName.trim()) { Alert.alert('Please enter a name!'); return; }
    if (!newAge)         { Alert.alert('Please pick your age!'); return; }
    const newProfile = {
      id: Date.now().toString(),
      name: newName.trim(),
      age: newAge,
      avatar: newAvatar,
      color: COLORS[profiles.length % COLORS.length],
      xp: 0,
    };
    await saveProfiles([...profiles, newProfile]);
    setModal(false);
    setNewName('');
    setNewAge(null);
    setNewAvatar('👧');
  }

  function handleSelect(profile) {
    setSelected(profile.id);
  }

  function handlePlay() {
    const profile = profiles.find((p) => p.id === selected);
    navigation.navigate('Show', { profile, allProfiles: profiles });
  }

  function renderProfile({ item }) {
    const grp = getAgeGroup(item.age);
    const isSelected = selected === item.id;
    return (
      <TouchableOpacity
        style={[styles.card, isSelected && styles.cardSelected, { borderColor: isSelected ? item.color : 'rgba(255,255,255,0.12)' }]}
        onPress={() => handleSelect(item)}
        activeOpacity={0.8}
      >
        <View style={[styles.avatar, { backgroundColor: item.color + '33', borderColor: item.color }]}>
          <Text style={styles.avatarEmoji}>{item.avatar}</Text>
        </View>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardAge}>Age {item.age}</Text>
        <Text style={styles.cardRank}>{grp.icon} {grp.name}</Text>
        <Text style={styles.cardXP}>{item.xp} XP</Text>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Logo */}
        <View style={styles.logo}>
          <Text style={styles.logoTitle}>Talic Kids Quiz</Text>
          <Text style={styles.logoSub}>Who's playing today? 🚀</Text>
        </View>

        <Text style={styles.sectionTitle}>CHOOSE YOUR PLAYER</Text>

        {/* Profile grid */}
        <FlatList
          data={profiles}
          keyExtractor={(item) => item.id}
          renderItem={renderProfile}
          numColumns={3}
          scrollEnabled={false}
          columnWrapperStyle={styles.row}
          ListFooterComponent={
            <TouchableOpacity style={styles.addCard} onPress={() => setModal(true)}>
              <Text style={styles.addPlus}>+</Text>
            </TouchableOpacity>
          }
        />

        <TouchableOpacity
          style={[styles.btn, !selected && styles.btnDisabled]}
          onPress={handlePlay}
          disabled={!selected}
        >
          <Text style={styles.btnText}>Let's Play! 🚀</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Add Profile Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Create Your Player</Text>

            <TextInput
              style={styles.input}
              placeholder="Your name..."
              placeholderTextColor="#666"
              value={newName}
              onChangeText={setNewName}
              maxLength={12}
            />

            <Text style={styles.sectionTitle}>PICK YOUR AVATAR</Text>
            <View style={styles.avatarGrid}>
              {AVATARS.map((av) => (
                <TouchableOpacity
                  key={av}
                  style={[styles.avOpt, newAvatar === av && styles.avSel]}
                  onPress={() => setNewAvatar(av)}
                >
                  <Text style={styles.avEmoji}>{av}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>YOUR AGE</Text>
            <View style={styles.ageGrid}>
              {Array.from({ length: 12 }, (_, i) => i + 5).map((age) => (
                <TouchableOpacity
                  key={age}
                  style={[styles.ageBtn, newAge === age && styles.ageSel]}
                  onPress={() => setNewAge(age)}
                >
                  <Text style={[styles.ageTxt, newAge === age && styles.ageTxtSel]}>
                    {age}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.btn} onPress={handleAddProfile}>
              <Text style={styles.btnText}>Save Player ✅</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnOutline} onPress={() => setModal(false)}>
              <Text style={styles.btnOutlineText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:  { flex: 1, backgroundColor: '#0a0a1a' },
  scroll: { padding: 16, paddingBottom: 40 },
  logo:  { alignItems: 'center', paddingVertical: 24 },
  logoTitle: { fontSize: 34, fontWeight: '900', color: '#f9d423', letterSpacing: 1 },
  logoSub:   { fontSize: 13, color: '#888', marginTop: 4 },
  sectionTitle: { fontSize: 11, color: '#888', letterSpacing: 1.5, fontWeight: '800', marginBottom: 10, marginTop: 6 },
  row: { gap: 10, marginBottom: 10 },

  card: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 2,
    borderRadius: 18,
    padding: 12,
    alignItems: 'center',
    gap: 4,
  },
  cardSelected: { backgroundColor: 'rgba(249,212,35,0.12)' },
  avatar: { width: 52, height: 52, borderRadius: 26, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  avatarEmoji: { fontSize: 26 },
  cardName: { fontSize: 13, fontWeight: '800', color: '#fff' },
  cardAge:  { fontSize: 10, color: '#aaa' },
  cardRank: { fontSize: 10, color: '#f9d423' },
  cardXP:   { fontSize: 10, color: '#4dd46c' },

  addCard: {
    flex: 1,
    minHeight: 110,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPlus: { fontSize: 30, color: '#aaa' },

  btn: { backgroundColor: '#f9d423', borderRadius: 50, padding: 14, alignItems: 'center', marginTop: 16 },
  btnDisabled: { opacity: 0.4 },
  btnText: { color: '#1a1a2e', fontSize: 16, fontWeight: '800' },
  btnOutline: { borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)', borderRadius: 50, padding: 12, alignItems: 'center', marginTop: 8 },
  btnOutlineText: { color: '#fff', fontSize: 14, fontWeight: '700' },

  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#1a1a2e', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, gap: 8 },
  modalTitle: { fontSize: 22, fontWeight: '900', color: '#fff', textAlign: 'center', marginBottom: 8 },
  input: { backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 2, borderColor: 'rgba(255,255,255,0.15)', borderRadius: 12, padding: 12, color: '#fff', fontSize: 15, fontWeight: '700' },

  avatarGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  avOpt: { width: 48, height: 48, backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 2, borderColor: 'rgba(255,255,255,0.12)', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  avSel: { borderColor: '#f9d423', backgroundColor: 'rgba(249,212,35,0.15)' },
  avEmoji: { fontSize: 22 },

  ageGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  ageBtn: { width: 44, height: 36, backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 2, borderColor: 'rgba(255,255,255,0.12)', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  ageSel: { borderColor: '#4fc3f7', backgroundColor: 'rgba(79,195,247,0.15)' },
  ageTxt: { color: '#aaa', fontSize: 14, fontWeight: '700' },
  ageTxtSel: { color: '#4fc3f7' },
});