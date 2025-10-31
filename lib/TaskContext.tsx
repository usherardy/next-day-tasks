import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { AppState } from 'react-native';
import { isoForToday, isoForTomorrow } from './dates';
import { loadMeta, loadTasks, Meta, saveMeta, saveTasks, Task } from './storage';

type Ctx = {
  tasks: Task[];
  addTask: (title: string, notes?: string, forTomorrow?: boolean) => void;
  toggleComplete: (id: string) => void;
  deleteTask: (id: string) => void;
  moveToTomorrow: (id: string) => void;
};
const TaskContext = createContext<Ctx | null>(null);
export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be inside TaskProvider');
  return ctx;
};

export default function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [meta, setMeta] = useState<Meta>({ lastRollover: null });

  useEffect(() => { (async () => {
    const [t, m] = await Promise.all([loadTasks(), loadMeta()]);
    setTasks(t); setMeta(m); await maybeRollover(t, m);
  })(); }, []);

  useEffect(() => { saveTasks(tasks); }, [tasks]);
  useEffect(() => { saveMeta(meta); }, [meta]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', async (s) => {
      if (s === 'active') await maybeRollover(tasks, meta);
    });
    return () => sub.remove();
  }, [tasks, meta]);

  const maybeRollover = async (curTasks: Task[], curMeta: Meta) => {
    const today = isoForToday();
    if (curMeta.lastRollover === today) return;
    const updated = curTasks.map(t =>
      (!t.completed && new Date(t.dueDate) < new Date(today)) ? { ...t, dueDate: today } : t
    );
    if (JSON.stringify(updated) !== JSON.stringify(curTasks)) setTasks(updated);
    setMeta({ lastRollover: today });
  };

  const addTask = (title: string, notes = '', forTomorrow = false) => {
    const due = forTomorrow ? isoForTomorrow() : isoForToday();
    const newTask: Task = {
      id: Math.random().toString(36).slice(2),
      title: title.trim(),
      notes: notes.trim(),
      dueDate: due,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleComplete = (id: string) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTask = (id: string) =>
    setTasks(prev => prev.filter(t => t.id !== id));
  const moveToTomorrow = (id: string) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, dueDate: isoForTomorrow() } : t));

  const value = useMemo(() => ({ tasks, addTask, toggleComplete, deleteTask, moveToTomorrow }), [tasks]);

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
