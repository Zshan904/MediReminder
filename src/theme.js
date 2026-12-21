export const C = { bg: '#F4F7FB', card: '#fff', primary: '#2563EB', ok: '#16A34A', warn: '#DC2626', mute: '#6B7280', text: '#111827' };
import { StyleSheet } from 'react-native';
export const S = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: 16, padding: 14, marginBottom: 10, elevation: 2, shadowOpacity: 0.06, shadowRadius: 6 },
  h1: { fontSize: 24, fontWeight: '800', color: C.text, marginBottom: 10 },
  h2: { fontSize: 16, fontWeight: '700', color: C.text },
  mute: { color: C.mute, fontSize: 13 },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 10, fontSize: 15 },
  btn: { backgroundColor: C.primary, borderRadius: 12, padding: 14, alignItems: 'center' },
  btnT: { color: '#fff', fontWeight: '700' },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, borderWidth: 1, borderColor: '#CBD5E1', marginRight: 8, marginBottom: 8 },
});
