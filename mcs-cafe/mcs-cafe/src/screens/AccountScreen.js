import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Title } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { colors, spacing } from '../theme';

const ROLES = { cliente: 'Cliente', funcionario: 'Funcionário', admin: 'Administrador' };

export default function AccountScreen() {
  const { user, profile, logout } = useAuth();
  const role = (profile && profile.role) || 'cliente';

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ padding: spacing.md }}>
        <Title>Conta</Title>
        <Card style={{ marginTop: spacing.md, marginBottom: spacing.lg }}>
          <Text style={{ color: colors.cream, fontSize: 18, fontWeight: '700' }}>{(profile && profile.name) || 'Sem nome'}</Text>
          <Text style={{ color: colors.muted, marginTop: 4 }}>{user.email}</Text>
          <Text style={{ color: colors.gold, marginTop: spacing.sm, fontWeight: '700' }}>{ROLES[role] || role}</Text>
        </Card>
        <Button title="Sair" variant="danger" onPress={logout} />
      </View>
    </SafeAreaView>
  );
}
