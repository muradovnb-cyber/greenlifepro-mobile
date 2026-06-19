import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/theme';

const SCHEDULE = [
  { date: 'Сегодня', time: '10:00', type: 'Полив + осмотр', plants: 'Фикус, Монстера', employee: 'Анна К.', done: false },
  { date: 'Завтра', time: '11:00', type: 'Полив', plants: 'Орхидея, Спатифиллум', employee: 'Иван М.', done: false },
  { date: '21 июня', time: '09:30', type: 'Удобрение', plants: 'Все растения', employee: 'Анна К.', done: false },
  { date: '18 июня', time: '10:00', type: 'Плановый осмотр', plants: 'Все растения', employee: 'Иван М.', done: true },
  { date: '15 июня', time: '11:30', type: 'Полив', plants: 'Монстера, Кактус', employee: 'Анна К.', done: true },
];

export default function ScheduleScreen() {
  const upcoming = SCHEDULE.filter(x => !x.done);
  const past = SCHEDULE.filter(x => x.done);

  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <Text style={s.title}>Расписание</Text>
        <Text style={s.sub}>Плановые визиты специалистов</Text>
      </View>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}>
        <Text style={s.section}>Предстоящие</Text>
        {upcoming.map((v, i) => (
          <View key={i} style={[s.card, { borderColor: '#1a7a40' }]}>
            <View style={s.dateRow}>
              <Text style={s.date}>{v.date}</Text>
              <Text style={s.time}>{v.time}</Text>
            </View>
            <Text style={s.type}>{v.type}</Text>
            <Text style={s.detail}>🌿 {v.plants}</Text>
            <Text style={s.detail}>👤 {v.employee}</Text>
          </View>
        ))}

        <Text style={[s.section, { marginTop: 24 }]}>История</Text>
        {past.map((v, i) => (
          <View key={i} style={[s.card, { opacity: 0.6 }]}>
            <View style={s.dateRow}>
              <Text style={s.date}>{v.date}</Text>
              <Text style={[s.time, { color: COLORS.green4 }]}>✓ Выполнен</Text>
            </View>
            <Text style={s.type}>{v.type}</Text>
            <Text style={s.detail}>🌿 {v.plants}</Text>
            <Text style={s.detail}>👤 {v.employee}</Text>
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
  section: { fontSize: 16, fontWeight: '700', color: COLORS.gray, marginBottom: 12 },
  card: { backgroundColor: '#0a1a0f', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#1a3a22', marginBottom: 10 },
  dateRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  date: { fontSize: 15, fontWeight: '700', color: COLORS.white },
  time: { fontSize: 14, color: COLORS.gray, fontWeight: '600' },
  type: { fontSize: 16, fontWeight: '700', color: COLORS.green4, marginBottom: 6 },
  detail: { fontSize: 13, color: COLORS.gray, marginBottom: 3 },
});
