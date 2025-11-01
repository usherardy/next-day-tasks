import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import AddTaskModal from '../../components/AddTaskModal';
import TaskItem from '../../components/TaskItem';
import { useTasks } from '../../lib/TaskContext';
import { isoForTomorrow } from '../../lib/dates';

export default function Tomorrow() {
  const { tasks } = useTasks();
  const [showAdd, setShowAdd] = useState(false);
  const tomorrow = isoForTomorrow();
  const tomorrowTasks = useMemo(
    () => tasks.filter(t => t.dueDate === tomorrow).sort((a,b) => Number(a.completed) - Number(b.completed)),
    [tasks, tomorrow]
  );
  return (
    <View style={{ marginTop:40, flex: 1, padding: 16, backgroundColor: '#f6f7f9' }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>Tomorrow</Text>
        <Pressable onPress={() => setShowAdd(true)}><Text style={{ fontSize: 16 }}>＋ Add</Text></Pressable>
      </View>
      {tomorrowTasks.length === 0 ? (
        <Text style={{ opacity: 0.6 }}>No tasks for tomorrow. Add one!</Text>
      ) : (
        <FlatList
          data={tomorrowTasks}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => <TaskItem task={item} />}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
      <AddTaskModal visible={showAdd} onClose={() => setShowAdd(false)} defaultTomorrow />
    </View>
  );
}
