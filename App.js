import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, Platform, StatusBar as RNStatus } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { load, save, KEYS } from './src/storage';
import { setupNotifications, scheduleMed, cancelIds } from './src/notify';
import { C } from './src/theme';
import Today from './src/screens/Today';
import Meds from './src/screens/Meds';
import AddMed from './src/screens/AddMed';

export default function App() {
  const [tab, setTab] = useState('today');
  const [meds, setMeds] = useState([]); const [logs, setLogs] = useState({});

  useEffect(() => { (async () => {
    setMeds(await load(KEYS.MEDS, [])); setLogs(await load(KEYS.LOGS, {})); await setupNotifications();
  })(); }, []);

  const addMed = async m => { const next = [...meds, { ...m, notifIds: await scheduleMed(m) }]; setMeds(next); save(KEYS.MEDS, next); };
  const delMed = async id => { await cancelIds(meds.find(m => m.id === id)?.notifIds); const next = meds.filter(m => m.id !== id); setMeds(next); save(KEYS.MEDS, next); };
  const mark = (d, k, s) => { const next = { ...logs, [d]: { ...(logs[d] || {}), [k]: logs[d]?.[k] === s ? undefined : s } }; setLogs(next); save(KEYS.LOGS, next); };

  const tabs = [['today', '📅 Today'], ['meds', '💊 Medicines'], ['add', '➕ Add']];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg, paddingTop: Platform.OS === 'android' ? RNStatus.currentHeight : 0 }}>
      <StatusBar style="dark" />
      <View style={{ flex: 1 }}>
        {tab === 'today' && <Today meds={meds} logs={logs} mark={mark} />}
        {tab === 'meds' && <Meds meds={meds} logs={logs} delMed={delMed} />}
        {tab === 'add' && <AddMed addMed={addMed} done={() => setTab('today')} />}
      </View>
      <View style={{ flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#E5E7EB' }}>
        {tabs.map(([k, label]) => (
          <TouchableOpacity key={k} style={{ flex: 1, padding: 16, alignItems: 'center' }} onPress={() => setTab(k)}>
            <Text style={{ fontWeight: tab === k ? '800' : '500', color: tab === k ? C.primary : C.mute }}>{label}</Text>
          </TouchableOpacity>))}
      </View>
    </SafeAreaView>
  );
}
