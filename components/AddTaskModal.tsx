import React, { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, Text, TextInput, View } from 'react-native';
import { useTasks } from '../lib/TaskContext';

export default function AddTaskModal({
  visible, onClose, defaultTomorrow = false
}: { visible: boolean; onClose: () => void; defaultTomorrow?: boolean; }) {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');

  const submit = () => {
    if (!title.trim()) return;
    addTask(title, notes, defaultTomorrow);
    setTitle(''); setNotes(''); onClose?.();
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose} transparent>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.2)' }}>
        <View style={{ backgroundColor: '#fff', padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 8 }}>
            Add {defaultTomorrow ? "Tomorrow's" : "Today's"} Task
          </Text>
          <TextInput
            placeholder="Task title"
            value={title} onChangeText={setTitle}
            style={{ borderWidth: 1, borderColor: '#eee', borderRadius: 12, padding: 12, marginBottom: 10 }}
          />
          <TextInput
            placeholder="Notes (optional)"
            value={notes} onChangeText={setNotes} multiline
            style={{ borderWidth: 1, borderColor: '#eee', borderRadius: 12, padding: 12, height: 90 }}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 12 }}>
            <Pressable onPress={onClose}><Text>Cancel</Text></Pressable>
            <Pressable onPress={submit}><Text style={{ fontWeight: '600' }}>Add</Text></Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
