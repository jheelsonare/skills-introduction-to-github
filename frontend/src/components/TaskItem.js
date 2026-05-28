import React from 'react';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function TaskItem({ item, onToggle, onEdit, onDelete }) {
  return (
    <View style={styles.row}>
      <Pressable style={styles.content} onPress={() => onToggle(item.id)}>
        <View style={[styles.checkbox, item.completed && styles.checkboxDone]} />
        <View>
          <Text style={[styles.title, item.completed && styles.done]}>{item.title}</Text>
          <Text style={styles.category}>{item.category}</Text>
        </View>
      </Pressable>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(item)} style={styles.actionButton}>
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.actionButton}>
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#1f2937',
    marginBottom: 10
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#93c5fd'
  },
  checkboxDone: {
    backgroundColor: '#22c55e',
    borderColor: '#22c55e'
  },
  title: {
    color: '#f9fafb',
    fontWeight: '600'
  },
  done: {
    textDecorationLine: 'line-through',
    opacity: 0.7
  },
  category: {
    color: '#9ca3af',
    fontSize: 12
  },
  actions: {
    flexDirection: 'row',
    gap: 6
  },
  actionButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: '#374151'
  },
  actionText: {
    color: '#e5e7eb',
    fontSize: 12
  }
});
