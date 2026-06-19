import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { getToken, api } from '../services/api';
import { COLORS } from '../constants/theme';

export default function Index() {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    getToken().then(token => {
      if (!token) { setReady(true); return; }
      api.me().then(() => { setAuthed(true); setReady(true); }).catch(() => { setReady(true); });
    });
  }, []);

  if (!ready) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.bg }}>
      <ActivityIndicator color={COLORS.green3} size="large" />
    </View>
  );

  return <Redirect href={authed ? '/(tabs)/home' : '/(auth)/login'} />;
}
