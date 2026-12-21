import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { S, C } from '../theme';
import { dateStr, isActive } from '../storage';

function adherence(meds, logs) {
  let due = 0, taken = 0;
  for (let i = 0; i < 7; i++) {
    const d = dateStr(new Date(Date.now() - i * 86400000));
    meds.filter(m => isActive(m, d)).forEach(m => m.times.forEach(t => {
      if (i === 0 && t > new Date().toTimeString().slice(0, 5)) return; // not due yet
      due++; if (logs[d]?.[`${m.id}_${t}`] === 'taken') taken++;
    }));
  }
  return due ? Math.round((taken / due) * 100) : null;
}

export default function Today({ meds, logs, mark }) {
  const date = dateStr();
  const doses = meds.filter(m => isActive(m, date))
    .flatMap(m => m.times.map(t => ({ m, t, key: `${m.id}_${t}` })))
    .sort((a, b) => a.t.localeCompare(b.t));
  const pct = adherence(meds, logs);
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={S.h1}>Today</Text>
      <View style={[S.card, { backgroundColor: C.primary }]}>
        <Text style={{ color: '#fff', fontSize: 13 }}>7-day adherence</Text>
        <Text style={{ color: '#fff', fontSize: 34, fontWeight: '800' }}>{pct === null ? '—' : pct + '%'}</Text>
      </View>
      {doses.length === 0 && <Text style={S.mute}>No doses scheduled. Add a medicine in the “Add” tab.</Text>}
      {doses.map(({ m, t, key }) => {
        const st = logs[date]?.[key];
        return (
          <View key={key} style={[S.card, { borderLeftWidth: 5, borderLeftColor: st === 'taken' ? C.ok : st === 'skipped' ? C.warn : '#CBD5E1' }]}>
            <Text style={S.h2}>{t}  •  {m.name}</Text>
            <Text style={S.mute}>{m.dose}{m.notes ? ` — ${m.notes}` : ''}</Text>
            <View style={{ flexDirection: 'row', marginTop: 10 }}>
              <TouchableOpacity style={[S.chip, st === 'taken' && { backgroundColor: C.ok }]} onPress={() => mark(date, key, 'taken')}>
                <Text style={{ color: st === 'taken' ? '#fff' : C.text }}>✓ Taken</Text></TouchableOpacity>
              <TouchableOpacity style={[S.chip, st === 'skipped' && { backgroundColor: C.warn }]} onPress={() => mark(date, key, 'skipped')}>
                <Text style={{ color: st === 'skipped' ? '#fff' : C.text }}>✗ Skip</Text></TouchableOpacity>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}
