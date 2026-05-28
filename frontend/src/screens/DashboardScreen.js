import React, { useMemo, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View
} from 'react-native';
import { TaskItem } from '../components/TaskItem';
import { categories, starterTasks } from '../data/demoData';
import { fetchChecklist } from '../services/api';

export default function DashboardScreen() {
  const isDark = useColorScheme() !== 'light';
  const [tasks, setTasks] = useState(starterTasks);
  const [selectedCategory, setSelectedCategory] = useState('Documents');
  const [newTask, setNewTask] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [checklist, setChecklist] = useState([]);
  const [reminders] = useState([
    'Turn off gas',
    'Switch off geyser/lights',
    'Lock doors',
    'Water plants'
  ]);

  const filteredTasks = useMemo(
    () => tasks.filter((task) => task.category === selectedCategory),
    [selectedCategory, tasks]
  );

  const addTask = () => {
    if (!newTask.trim()) return;
    if (editingTaskId) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTaskId ? { ...task, title: newTask.trim(), category: selectedCategory } : task
        )
      );
      setEditingTaskId(null);
      setNewTask('');
      return;
    }

    setTasks((prev) => [
      {
        id: String(Date.now()),
        title: newTask.trim(),
        category: selectedCategory,
        completed: false
      },
      ...prev
    ]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const editTask = (task) => {
    setEditingTaskId(task.id);
    setNewTask(task.title);
    setSelectedCategory(task.category);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingTaskId === id) {
      setEditingTaskId(null);
      setNewTask('');
    }
  };

  const generateChecklist = async () => {
    const aiChecklist = await fetchChecklist({
      tripType: 'family',
      destination: 'International beach',
      durationDays: 6
    });
    setChecklist(aiChecklist);
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.heading, { color: theme.text }]}>Smart Trip Dashboard</Text>
      <Text style={[styles.subHeading, { color: theme.subText }]}>Task Categories</Text>

      <View style={styles.chipContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[styles.chip, selectedCategory === category && styles.chipSelected]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={styles.chipText}>{category}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.taskComposer}>
        <TextInput
          style={styles.input}
          placeholder="Add a task"
          placeholderTextColor="#9ca3af"
          value={newTask}
          onChangeText={setNewTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>{editingTaskId ? 'Save' : 'Add'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem item={item} onToggle={toggleTask} onEdit={editTask} onDelete={deleteTask} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks in this category yet.</Text>}
      />

      <TouchableOpacity style={styles.aiButton} onPress={generateChecklist}>
        <Text style={styles.aiButtonText}>Generate AI Checklist</Text>
      </TouchableOpacity>

      {checklist.length > 0 && (
        <View style={styles.checklistBox}>
          <Text style={styles.checklistTitle}>Suggested Checklist</Text>
          {checklist.map((item) => (
            <Text key={item} style={styles.checklistItem}>{`• ${item}`}</Text>
          ))}
        </View>
      )}
      <View style={styles.checklistBox}>
        <Text style={styles.checklistTitle}>Before leaving home reminders</Text>
        {reminders.map((item) => (
          <Text key={item} style={styles.checklistItem}>{`• ${item}`}</Text>
        ))}
      </View>
    </SafeAreaView>
  );
}

const darkTheme = {
  background: '#0f172a',
  text: '#f8fafc',
  subText: '#cbd5e1'
};

const lightTheme = {
  background: '#f8fafc',
  text: '#0f172a',
  subText: '#334155'
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  heading: {
    fontSize: 24,
    fontWeight: '700'
  },
  subHeading: {
    marginTop: 16,
    marginBottom: 8,
    fontWeight: '600'
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#334155'
  },
  chipSelected: {
    backgroundColor: '#2563eb'
  },
  chipText: {
    color: '#f8fafc',
    fontSize: 12,
    fontWeight: '600'
  },
  taskComposer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#475569',
    borderRadius: 10,
    paddingHorizontal: 10,
    color: '#f8fafc'
  },
  addButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 10
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600'
  },
  empty: {
    color: '#94a3b8'
  },
  aiButton: {
    marginTop: 10,
    backgroundColor: '#14b8a6',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center'
  },
  aiButtonText: {
    color: '#042f2e',
    fontWeight: '700'
  },
  checklistBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#1e293b'
  },
  checklistTitle: {
    color: '#f8fafc',
    fontWeight: '700',
    marginBottom: 6
  },
  checklistItem: {
    color: '#cbd5e1'
  }
});
