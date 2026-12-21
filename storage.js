import AsyncStorage from '@react-native-async-storage/async-storage';
export const KEYS = { MEDS: 'meds_v1', LOGS: 'logs_v1' };
export const load = async (k, fallback) => {
  try { const v = await AsyncStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
};
export const save = (k, v) => AsyncStorage.setItem(k, JSON.stringify(v));
export const dateStr = (d = new Date()) => d.toLocaleDateString('en-CA'); // YYYY-MM-DD (local)
export const isActive = (m, date) => m.startDate <= date && (!m.endDate || date <= m.endDate);
