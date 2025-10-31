import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTasks } from '../lib/TaskContext';
import { Task } from '../lib/storage';

export default function TaskItem({ task }: { task: Task }) {
  const { toggleComplete, deleteTask, moveToTomorrow } = useTasks();
  return (
    <View style={{
      padding: 14, borderRadius: 14, marginBottom: 10,
      backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.08,
      shadowRadius: 8, elevation: 2
    }}>
      <Pressable onPress={() => toggleComplete(task.id)}>
        <Text style={{
          fontSize: 16,
          textDecorationLine: task.completed ? 'line-through' : 'none',
          opacity: task.completed ? 0.5 : 1
        }}>
          {task.title}
        </Text>
      </Pressable>
      {!!task.notes && <Text style={{ marginTop: 6, fontSize: 13, opacity: 0.7 }}>{task.notes}</Text>}
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
        {!task.completed && (
          <Pressable onPress={() => moveToTomorrow(task.id)}>
            <Text style={{ fontSize: 12, opacity: 0.8 }}>↦ Move to Tomorrow</Text>
          </Pressable>
        )}
        <Pressable onPress={() => deleteTask(task.id)}>
          <Text style={{ fontSize: 12, color: '#c62828' }}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}
