import React, { useState, useEffect } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { S, C } from '../theme';
import { searchDrugs } from '../api';
import { dateStr } from '../storage';

const PRESETS = ['08:00', '13:00', '17:00', '20:00', '22:00'];
const valid = t => /^([01]\d|2[0-3]):[0-5]\d$/.test(t);

export default function AddMed({ addMed, done }) {
  const [name, setName] = useState(''); const [sugg, setSugg] = useState([]);
  const [dose, setDose] = useState(''); const [notes, setNotes] = useState('');
  const [times, setTimes] = useState(['08:00']); const [custom, setCustom] = useState('');
  const [days, setDays] = useState('');

  useEffect(() => { const h = setTimeout(async () => setSugg(await searchDrugs(name)), 400); return () => clearTimeout(h); }, [name]);
  const toggle = t => setTimes(p => (p.includes(t) ? p.filter(x => x !== t) : [...p, t].sort()));

  const submit = async () => {
    if (!name.trim() || !times.length) return Alert.alert('Enter a medicine name and at least one time');
    const start = dateStr();
    const end = days ? dateStr(new Date(Date.now() + (parseInt(days, 10) - 1) * 86400000)) : null;
    await addMed({ id: Date.now().toString(), name: name.trim(), dose, notes, times, startDate: start, endDate: end });
    done();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <Text style={S.h1}>Add medicine</Text>
      <TextInput style={S.input} placeholder="Medicine name (e.g. Metformin)" value={name} onChangeText={setName} />
      {sugg.map(s => (
        <TouchableOpacity key={s} onPress={() => { setName(s); setSugg([]); }}><Text style={{ color: C.primary, marginBottom: 6 }}>🔎 {s}</Text></TouchableOpacity>
      ))}
      <TextInput style={S.input} placeholder="Dose (e.g. 1 tablet, 500 mg)" value={dose} onChangeText={setDose} />
      <Text style={S.h2}>Times</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 }}>
        {[...new Set([...PRESETS, ...times])].sort().map(t => (
          <TouchableOpacity key={t} style={[S.chip, times.includes(t) && { backgroundColor: C.primary }]} onPress={() => toggle(t)}>
            <Text style={{ color: times.includes(t) ? '#fff' : C.text }}>{t}</Text></TouchableOpacity>
        ))}
      </View>
      <TextInput style={S.input} placeholder="Custom time HH:MM (24h) then press Add" value={custom} onChangeText={setCustom}
        onSubmitEditing={() => { if (valid(custom)) { setTimes(p => [...new Set([...p, custom])].sort()); setCustom(''); } }} />
      <TextInput style={S.input} placeholder="Duration in days (blank = ongoing)" keyboardType="number-pad" value={days} onChangeText={setDays} />
      <TextInput style={S.input} placeholder="Notes (e.g. after food)" value={notes} onChangeText={setNotes} />
      <TouchableOpacity style={S.btn} onPress={submit}><Text style={S.btnT}>Save & schedule reminders</Text></TouchableOpacity>
    </ScrollView>
  );
}
