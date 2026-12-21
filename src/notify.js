import * as N from 'expo-notifications';
import { Platform } from 'react-native';

N.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true, shouldShowBanner: true, shouldShowList: true,
    shouldPlaySound: true, shouldSetBadge: false,
  }),
});

export async function setupNotifications() {
  if (Platform.OS === 'android') {
    await N.setNotificationChannelAsync('meds', {
      name: 'Medicine reminders', importance: N.AndroidImportance.MAX, vibrationPattern: [0, 300, 200, 300],
    });
  }
  const { status } = await N.requestPermissionsAsync();
  return status === 'granted';
}

// One repeating daily notification per dose time
export async function scheduleMed(med) {
  const ids = [];
  for (const t of med.times) {
    const [hour, minute] = t.split(':').map(Number);
    ids.push(await N.scheduleNotificationAsync({
      content: { title: `💊 Time for ${med.name}`, body: `${med.dose || 'Take your dose'} • ${t}`, sound: true },
      trigger: { type: N.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: 'meds' },
    }));
  }
  return ids;
}
export const cancelIds = async (ids = []) => { for (const i of ids) await N.cancelScheduledNotificationAsync(i); };
