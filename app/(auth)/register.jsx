import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { api, saveToken } from '../../services/api';
import { COLORS } from '../../constants/theme';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!name || !email || !password) { Alert.alert('Ошибка', 'Заполните обязательные поля'); return; }
    setLoading(true);
    try {
      const { token } = await api.register(name, email, password, phone);
      await saveToken(token);
      router.replace('/(tabs)/home');
    } catch (e) {
      Alert.alert('Ошибка регистрации', e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={s.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={s.inner} keyboardShouldPersistTaps="handled">
        <Text style={s.logo}>🌿</Text>
        <Text style={s.title}>Создать аккаунт</Text>
        <Text style={s.subtitle}>Начните ухаживать за растениями</Text>

        <TextInput style={s.input} placeholder="Имя *" placeholderTextColor={COLORS.gray} value={name} onChangeText={setName} />
        <TextInput style={s.input} placeholder="Email *" placeholderTextColor={COLORS.gray} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        <TextInput style={s.input} placeholder="Телефон" placeholderTextColor={COLORS.gray} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <TextInput style={s.input} placeholder="Пароль *" placeholderTextColor={COLORS.gray} value={password} onChangeText={setPassword} secureTextEntry />

        <TouchableOpacity style={s.btn} onPress={handleRegister} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Зарегистрироваться</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={s.link}>Уже есть аккаунт? <Text style={s.linkAccent}>Войти</Text></Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  inner: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 28, paddingVertical: 40 },
  logo: { fontSize: 56, textAlign: 'center', marginBottom: 12 },
  title: { fontSize: 30, fontWeight: '800', color: COLORS.white, textAlign: 'center', marginBottom: 6 },
  subtitle: { fontSize: 15, color: COLORS.gray, textAlign: 'center', marginBottom: 36 },
  input: {
    backgroundColor: '#0f1f14',
    borderWidth: 1,
    borderColor: '#1a3a22',
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    color: COLORS.white,
    marginBottom: 14,
  },
  btn: {
    backgroundColor: COLORS.green2,
    borderRadius: 14,
    padding: 17,
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 17 },
  link: { color: COLORS.gray, textAlign: 'center', fontSize: 14 },
  linkAccent: { color: COLORS.green4, fontWeight: '600' },
});
