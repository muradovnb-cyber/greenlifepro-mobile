import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/theme';

const PLANTS = [
  { name: 'Монстера', emoji: '🌿', status: 'Здорова', lastWater: '2 дня назад', nextWater: 'Завтра', light: 'Рассеянный' },
  { name: 'Фикус', emoji: '🌳', status: 'Здоров', lastWater: '3 дня назад', nextWater: 'Сегодня', light: 'Яркий' },
  { name: 'Орхидея', emoji: '🌸', status: 'Нужен полив', lastWater: '7 дней назад', nextWater: 'Срочно', light: 'Рассеянный' },
  { name: 'Кактус', emoji: '🌵', status: 'Здоров', lastWater: '14 дней назад', nextWater: 'Через 7 дней', light: 'Яркий' },
  { name: 'Спатифиллум', emoji: '🌷', status: 'Здоров', lastWater: '4 дня назад', nextWater: 'Послезавтра', light: 'Тень' },
];

const statusColor = s => s.includes('Нужен') || s.includes('Срочно') ? '#ef4444' : COLORS.green4;

export default function PlantsScreen() {
  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <Text style={s.title}>Мои растения</Text>
        <Text style={s.sub}>{PLANTS.length} растений под уходом</Text>
      </View>
      <ScrollView contentContainerStyle={s.list}>
        {PLANTS.map((p, i) => (
          <View key={i} style={s.card}>
            <View style={s.cardTop}>
              <Text style={s.emoji}>{p.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={s.name}>{p.name}</Text>
                <Text style={[s.status, { color: statusColor(p.status) }]}>{p.status}</Text>
              </View>
            </View>
            <View style={s.divider} />
            <View style={s.row}>
              <View style={s.info}><Text style={s.infoLabel}>💧 Полит</Text><Text style={s.infoVal}>{p.lastWater}</Text></View>
              <View style={s.info}><Text style={s.infoLabel}>⏰ Следующий</Text><Text style={[s.infoVal, { color: p.nextWater === 'Срочно' ? '#ef4444' : COLORS.white }]}>{p.nextWater}</Text></View>
              <View style={s.info}><Text style={s.infoLabel}>☀️ Свет</Text><Text style={s.infoVal}>{p.light}</Text></View>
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
  title: { fontSize: 28, fontWeight: '800', color: COLORS.white },
  sub: { fontSize: 14, color: COLORS.gray, marginTop: 4 },
  list: { paddingHorizontal: 20, paddingBottom: 20, gap: 12 },
  card: { backgroundColor: '#0a1a0f', borderRadius: 18, padding: 18, borderWidth: 1, borderColor: '#1a3a22' },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 14 },
  emoji: { fontSize: 40 },
  name: { fontSize: 18, fontWeight: '700', color: COLORS.white },
  status: { fontSize: 13, fontWeight: '600', marginTop: 3 },
  divider: { height: 1, backgroundColor: '#1a3a22', marginBottom: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  info: { alignItems: 'center', flex: 1 },
  infoLabel: { fontSize: 11, color: COLORS.gray, marginBottom: 3 },
  infoVal: { fontSize: 13, fontWeight: '600', color: COLORS.white, textAlign: 'center' },
});
