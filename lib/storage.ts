import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'ndt.tasks';
const META = 'ndt.meta';

export type Task = {
  id: string;
  title: string;
  notes: string;
  dueDate: string;    // ISO date at start of day
  completed: boolean;
  createdAt: string;  // ISO timestamp
};

export type Meta = { lastRollover: string | null };

export async function loadTasks(): Promise<Task[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}
export async function saveTasks(tasks: Task[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(tasks));
}
export async function loadMeta(): Promise<Meta> {
  const raw = await AsyncStorage.getItem(META);
  return raw ? JSON.parse(raw) : { lastRollover: null };
}
export async function saveMeta(meta: Meta) {
  await AsyncStorage.setItem(META, JSON.stringify(meta));
}
