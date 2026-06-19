import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { api, removeToken } from '../../services/api';
import { COLORS } from '../../constants/theme';

const MenuItem = ({ emoji, label, onPress, danger }) => (
  <TouchableOpacity style={s.menuItem} onPress={onPress}>
    <Text style={s.menuEmoji}>{emoji}</Text>
    <Text style={[s.menuLabel, danger && { color: '#ef4444' }]}>{label}</Text>
    <Text style={s.menuArrow}>›</Text>
  </TouchableOpacity>
);

export default function ProfileScreen() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.me().then(r => setUser(r.user)).catch(() => {});
  }, []);

  async function handleLogout() {
    Alert.alert('Выйти', 'Вы уверены, что хотите выйти?', [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Выйти', style: 'destructive', onPress: async () => {
        await removeToken();
        router.replace('/(auth)/login');
      }},
    ]);
  }

  const planNames = { light: 'Лайт', standard: 'Стандарт', max: 'Макс' };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={s.avatar}>
          <Text style={s.avatarEmoji}>🌿</Text>
          <Text style={s.name}>{user?.name || 'Загрузка...'}</Text>
          <Text style={s.email}>{user?.email || ''}</Text>
          <View style={s.roleBadge}>
            <Text style={s.roleText}>{user?.role === 'client' ? 'Клиент' : user?.role || ''}</Text>
          </View>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Аккаунт</Text>
          <MenuItem emoji="👤" label="Личные данные" onPress={() => {}} />
          <MenuItem emoji="📱" label="Уведомления" onPress={() => {}} />
          <MenuItem emoji="🔒" label="Безопасность" onPress={() => {}} />
          <MenuItem emoji="💳" label="Подписка и оплата" onPress={() => {}} />
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Поддержка</Text>
          <MenuItem emoji="💬" label="Написать нам" onPress={() => {}} />
          <MenuItem emoji="❓" label="FAQ" onPress={() => {}} />
          <MenuItem emoji="⭐" label="Оценить приложение" onPress={() => {}} />
        </View>

        <View style={s.section}>
          <MenuItem emoji="🚪" label="Выйти" onPress={handleLogout} danger />
        </View>

        <Text style={s.version}>GreenLife Pro v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  avatar: { alignItems: 'center', paddingVertical: 32, paddingHorizontal: 24 },
  avatarEmoji: { fontSize: 64, marginBottom: 12 },
  name: { fontSize: 24, fontWeight: '800', color: COLORS.white, marginBottom: 4 },
  email: { fontSize: 14, color: COLORS.gray, marginBottom: 10 },
  roleBadge: { backgroundColor: '#1a7a40', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 5 },
  roleText: { color: COLORS.green4, fontSize: 13, fontWeight: '700' },
  section: { marginHorizontal: 20, backgroundColor: '#0a1a0f', borderRadius: 18, borderWidth: 1, borderColor: '#1a3a22', marginBottom: 14, overflow: 'hidden' },
  sectionTitle: { fontSize: 12, fontWeight: '700', color: COLORS.gray, paddingHorizontal: 18, paddingTop: 14, paddingBottom: 6, textTransform: 'uppercase', letterSpacing: 1 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 14, borderTopWidth: 1, borderTopColor: '#1a3a22' },
  menuEmoji: { fontSize: 20, marginRight: 14 },
  menuLabel: { flex: 1, fontSize: 16, color: COLORS.white, fontWeight: '500' },
  menuArrow: { fontSize: 20, color: COLORS.gray },
  version: { textAlign: 'center', color: COLORS.gray, fontSize: 12, marginTop: 10 },
});
