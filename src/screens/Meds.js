import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View, Share, ActivityIndicator } from 'react-native';
import { S, C } from '../theme';
import { drugInfo, checkInteractions } from '../api';

export default function Meds({ meds, logs, delMed }) {
  const [open, setOpen] = useState(null); const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(false); const [inter, setInter] = useState([]);

  const show = async m => {
    if (open === m.id) return setOpen(null);
    setOpen(m.id); setInfo(null); setInter([]); setLoading(true);
    const [i, x] = await Promise.all([drugInfo(m.name), checkInteractions(m, meds)]);
    setInfo(i || 'none'); setInter(x); setLoading(false);
  };
  const Row = ({ t, v }) => v ? <Text style={{ marginTop: 6, fontSize: 13 }}><Text style={{ fontWeight: '700' }}>{t}: </Text>{v}</Text> : null;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={S.h1}>My medicines</Text>
      {meds.length === 0 && <Text style={S.mute}>Nothing added yet.</Text>}
      {meds.map(m => (
        <View key={m.id} style={S.card}>
          <Text style={S.h2}>{m.name}</Text>
          <Text style={S.mute}>{m.dose} • {m.times.join(', ')} • {m.endDate ? `until ${m.endDate}` : 'ongoing'}</Text>
          <View style={{ flexDirection: 'row', marginTop: 10 }}>
            <TouchableOpacity style={S.chip} onPress={() => show(m)}><Text>ℹ️ Info & interactions</Text></TouchableOpacity>
            <TouchableOpacity style={S.chip} onPress={() => delMed(m.id)}><Text style={{ color: C.warn }}>Delete</Text></TouchableOpacity>
          </View>
          {open === m.id && (loading ? <ActivityIndicator /> : (
            <View>
              {inter.length > 0 && <Text style={{ color: C.warn, fontWeight: '700' }}>⚠️ Label mentions possible interaction with: {inter.join(', ')}. Ask your doctor/pharmacist.</Text>}
              {info === 'none' ? <Text style={S.mute}>No label found in openFDA for this name.</Text> : info && <>
                <Row t="Purpose" v={info.purpose} /><Row t="Dosage" v={info.dosage} />
                <Row t="Warnings" v={info.warnings} /><Row t="Side effects" v={info.sideEffects} />
                <Row t="Interactions" v={info.interactions} />
                <Text style={[S.mute, { marginTop: 8 }]}>Source: openFDA drug labels. Not medical advice.</Text></>}
            </View>))}
        </View>
      ))}
      <TouchableOpacity style={[S.btn, { marginTop: 10 }]} onPress={() => Share.share({ message: JSON.stringify({ meds, logs }, null, 2), title: 'MediRemind backup' })}>
        <Text style={S.btnT}>Export backup (JSON)</Text></TouchableOpacity>
    </ScrollView>
  );
}
