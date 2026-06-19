import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { api } from '../../services/api';
import { COLORS } from '../../constants/theme';

const Card = ({ emoji, title, value, sub }) => (
  <View style={s.card}>
    <Text style={s.cardEmoji}>{emoji}</Text>
    <Text style={s.cardValue}>{value}</Text>
    <Text style={s.cardTitle}>{title}</Text>
    {sub ? <Text style={s.cardSub}>{sub}</Text> : null}
  </View>
);

export default function HomeScreen() {
  const [user, setUser] = useState(null);
  const [sub, setSub] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  async function load() {
    try {
      const me = await api.me();
      setUser(me.user);
      const s = await api.subscriptions();
      setSub(s.subscription);
    } catch {}
  }

  useEffect(() => { load(); }, []);

  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const planNames = { light: 'Лайт', standard: 'Стандарт', max: 'Макс' };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.green4} />}>
        <View style={s.header}>
          <Text style={s.greeting}>Привет, {user?.name?.split(' ')[0] || '👋'}</Text>
          <Text style={s.headerSub}>Ваши растения ждут заботы</Text>
        </View>

        {sub ? (
          <View style={s.subCard}>
            <View style={s.subBadge}><Text style={s.subBadgeText}>Активна</Text></View>
            <Text style={s.subPlan}>Подписка {planNames[sub.plan] || sub.plan}</Text>
            <Text style={s.subDetail}>📍 {sub.address || 'Адрес не указан'}</Text>
            <Text style={s.subDetail}>📅 Следующий визит: скоро</Text>
          </View>
        ) : (
          <View style={[s.subCard, { borderColor: COLORS.gold }]}>
            <Text style={s.subPlan}>Нет активной подписки</Text>
            <Text style={s.subDetail}>Выберите план ухода за растениями</Text>
          </View>
        )}

        <Text style={s.sectionTitle}>Обзор</Text>
        <View style={s.grid}>
          <Card emoji="🌱" title="Растений" value={sub?.plant_count ?? '—'} sub="под уходом" />
          <Card emoji="✅" title="Визитов" value="12" sub="за месяц" />
          <Card emoji="💧" title="Поливов" value="48" sub="выполнено" />
          <Card emoji="⭐" title="Рейтинг" value="4.9" sub="сервиса" />
        </View>

        <Text style={s.sectionTitle}>Советы</Text>
        {[
          { e: '☀️', t: 'Освещение', d: 'Проверьте, что растения получают достаточно света' },
          { e: '💧', t: 'Полив', d: 'Следующий плановый полив через 2 дня' },
          { e: '🌡️', t: 'Температура', d: 'Оптимальная температура 18–24°C' },
        ].map((tip, i) => (
          <View key={i} style={s.tipCard}>
            <Text style={s.tipEmoji}>{tip.e}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.tipTitle}>{tip.t}</Text>
              <Text style={s.tipDesc}>{tip.d}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 20 },
  greeting: { fontSize: 28, fontWeight: '800', color: COLORS.white },
  headerSub: { fontSize: 14, color: COLORS.gray, marginTop: 4 },
  subCard: {
    marginHorizontal: 20,
    backgroundColor: '#0a1a0f',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#1a7a40',
    marginBottom: 24,
  },
  subBadge: { backgroundColor: '#1a7a40', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 3, alignSelf: 'flex-start', marginBottom: 8 },
  subBadgeText: { color: COLORS.green4, fontSize: 12, fontWeight: '700' },
  subPlan: { fontSize: 20, fontWeight: '700', color: COLORS.white, marginBottom: 8 },
  subDetail: { fontSize: 14, color: COLORS.gray, marginBottom: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.white, marginHorizontal: 24, marginBottom: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 14, marginBottom: 24, gap: 10 },
  card: {
    backgroundColor: '#0a1a0f',
    borderRadius: 16,
    padding: 16,
    width: '46%',
    borderWidth: 1,
    borderColor: '#1a3a22',
    alignItems: 'center',
  },
  cardEmoji: { fontSize: 28, marginBottom: 8 },
  cardValue: { fontSize: 24, fontWeight: '800', color: COLORS.white },
  cardTitle: { fontSize: 13, color: COLORS.gray, marginTop: 2 },
  cardSub: { fontSize: 11, color: COLORS.green4, marginTop: 2 },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0a1a0f',
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1a3a22',
    gap: 14,
  },
  tipEmoji: { fontSize: 28 },
  tipTitle: { fontSize: 15, fontWeight: '700', color: COLORS.white, marginBottom: 3 },
  tipDesc: { fontSize: 13, color: COLORS.gray, lineHeight: 18 },
});
