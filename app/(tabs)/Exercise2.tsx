import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ProfileCard() {
  return (
    <View style={styles.profileCard}>
      <Image
        source={{ uri: 'https://placehold.co/100x100' }}
        style={styles.profileImage}
      />
      <Text style={styles.nameText}>John Doe</Text>
      <Text style={styles.bioText}>Software Developer</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: '#f0f0f0',
    padding: 16,
    margin: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  nameText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
  },
  bioText: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});
