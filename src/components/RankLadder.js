import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AGE_GROUPS, getAgeGroup } from '../utils/ranks';

export default function RankLadder({ profile }) {
  const currentGroup = getAgeGroup(profile.age);

  return (
    <View style={styles.container}>
      {AGE_GROUPS.map((g) => {
        const isCurrent = g.name === currentGroup.name;
        return (
          <View key={g.name} style={styles.row}>
            <Text style={styles.icon}>{g.icon}</Text>
            <Text style={[styles.name, isCurrent && styles.nameCurrent]}>
              {g.name}
            </Text>
            <Text style={styles.range}>
              {g.min}–{g.max} yrs
            </Text>
            {isCurrent && <Text style={styles.you}>← YOU</Text>}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 14,
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  icon: { fontSize: 16, width: 24 },
  name: { fontSize: 13, color: '#888', flex: 1 },
  nameCurrent: { color: '#f9d423', fontWeight: '800' },
  range: { fontSize: 11, color: '#666' },
  you: { fontSize: 11, color: '#f9d423', fontWeight: '800' },
});