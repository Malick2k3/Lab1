import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

const fruits = [
  'Apple',
  'Banana',
  'Cherry',
  'Date',
  'Elderberry',
  'Fig',
  'Grape',
];

export default function Exercise4() {
  return (
    <ScrollView style={styles.scrollView}>
      {fruits.map((fruit, index) => (
        <View
          key={index}
          style={[
            styles.item,
            { backgroundColor: index % 2 === 0 ? '#e0f7fa' : '#ffe0b2' },
          ]}
        >
          <Text style={styles.itemText}>{fruit}</Text>
        </View>
      ))}
      {fruits.length > 5 && (
        <Text style={styles.endOfListText}>End of List</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    margin: 10,
  },
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  itemText: {
    fontSize: 18,
  },
  endOfListText: {
    textAlign: 'center',
    padding: 20,
    fontSize: 16,
    fontStyle: 'italic',
    color: '#888',
  },
});
