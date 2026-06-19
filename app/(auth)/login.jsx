import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator, Alert } from 'react-native';
import { router } from 'expo-router';
import { api, saveToken } from '../../services/api';
import { COLORS } from '../../constants/theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) { Alert.alert('Ошибка', 'Заполните все поля'); return; }
    setLoading(true);
    try {
      const { token } = await api.login(email, password);
      await saveToken(token);
      router.replace('/(tabs)/home');
    } catch (e) {
      Alert.alert('Ошибка входа', e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={s.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={s.inner}>
        <Text style={s.logo}>🌿</Text>
        <Text style={s.title}>GreenLife Pro</Text>
        <Text style={s.subtitle}>Войдите в свой аккаунт</Text>

        <TextInput
          style={s.input}
          placeholder="Email"
          placeholderTextColor={COLORS.gray}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={s.input}
          placeholder="Пароль"
          placeholderTextColor={COLORS.gray}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={s.btn} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Войти</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
          <Text style={s.link}>Нет аккаунта? <Text style={s.linkAccent}>Зарегистрироваться</Text></Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  inner: { flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  logo: { fontSize: 56, textAlign: 'center', marginBottom: 12 },
  title: { fontSize: 32, fontWeight: '800', color: COLORS.white, textAlign: 'center', marginBottom: 6 },
  subtitle: { fontSize: 15, color: COLORS.gray, textAlign: 'center', marginBottom: 40 },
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
