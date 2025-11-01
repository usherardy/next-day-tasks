import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import AddTaskModal from '../../components/AddTaskModal';
import TaskItem from '../../components/TaskItem';
import { useTasks } from '../../lib/TaskContext';
import { isoForToday } from '../../lib/dates';

export default function Today() {
  const { tasks } = useTasks();
  const [showAdd, setShowAdd] = useState(false);
  const today = isoForToday();
  const todayTasks = useMemo(
    () => tasks.filter(t => t.dueDate === today).sort((a,b) => Number(a.completed) - Number(b.completed)),
    [tasks, today]
  );
  return (
    <View style={{ marginTop: 40, flex: 1, padding: 16, backgroundColor: '#f6f7f9' }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>Today</Text>
        <Pressable onPress={() => setShowAdd(true)}><Text style={{ fontSize: 16 }}>＋ Add</Text></Pressable>
      </View>
      {todayTasks.length === 0 ? (
        <Text style={{ opacity: 0.6 }}>No tasks for today. Add one!</Text>
      ) : (
        <FlatList
          data={todayTasks}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => <TaskItem task={item} />}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
      <AddTaskModal visible={showAdd} onClose={() => setShowAdd(false)} />
    </View>
  );
}
