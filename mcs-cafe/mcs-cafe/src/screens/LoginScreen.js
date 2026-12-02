import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Input, Title } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { colors, spacing } from '../theme';
import { authError } from '../utils/format';

export default function LoginScreen() {
  const { login, register, resetPassword } = useAuth();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError('');
    setInfo('');
    if (!email.trim() || !pass) return setError('Preencha e-mail e senha.');
    if (mode === 'register' && !name.trim()) return setError('Informe seu nome.');
    setBusy(true);
    try {
      if (mode === 'login') await login(email, pass);
      else await register({ email, pass, name });
    } catch (e) {
      setError(authError(e));
    } finally {
      setBusy(false);
    }
  };

  const reset = async () => {
    setError('');
    setInfo('');
    if (!email.trim()) return setError('Informe seu e-mail para recuperar a senha.');
    try {
      await resetPassword(email);
      setInfo('Enviamos um link de recuperação para o seu e-mail.');
    } catch (e) {
      setError(authError(e));
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: spacing.lg }} keyboardShouldPersistTaps="handled">
          <Title style={{ color: colors.gold, fontSize: 34 }}>MCS Café</Title>
          <Text style={{ color: colors.muted, marginBottom: spacing.lg, marginTop: 4 }}>
            {mode === 'login' ? 'Entre para fazer seu pedido.' : 'Crie sua conta em poucos segundos.'}
          </Text>
          {mode === 'register' && <Input label="Nome" value={name} onChangeText={setName} autoCapitalize="words" />}
          <Input label="E-mail" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoCorrect={false} />
          <Input label="Senha" value={pass} onChangeText={setPass} secureTextEntry autoCapitalize="none" />
          {!!error && <Text style={{ color: colors.danger, marginBottom: spacing.md }}>{error}</Text>}
          {!!info && <Text style={{ color: colors.success, marginBottom: spacing.md }}>{info}</Text>}
          <Button title={mode === 'login' ? 'Entrar' : 'Criar conta'} onPress={submit} loading={busy} />
          {mode === 'login' && (
            <Pressable onPress={reset} style={{ paddingVertical: spacing.md, alignItems: 'center' }}>
              <Text style={{ color: colors.muted }}>Esqueci minha senha</Text>
            </Pressable>
          )}
          <Pressable
            onPress={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); setInfo(''); }}
            style={{ paddingVertical: spacing.sm, alignItems: 'center' }}>
            <Text style={{ color: colors.gold, fontWeight: '600' }}>
              {mode === 'login' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Entrar'}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
