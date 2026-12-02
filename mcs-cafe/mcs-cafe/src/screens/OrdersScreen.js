import React, { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Empty, Title } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { subscribeMyOrders } from '../services/db';
import { colors, spacing } from '../theme';
import { STATUS, brl, dateTime } from '../utils/format';

export default function OrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => subscribeMyOrders(user.uid, setOrders), [user.uid]);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ padding: spacing.md }}>
        <Title>Meus pedidos</Title>
      </View>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        contentContainerStyle={{ padding: spacing.md, paddingTop: 0 }}
        ListEmptyComponent={<Empty emoji="" title="Nenhum pedido ainda" hint="Seus pedidos aparecem aqui em tempo real." />}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: spacing.md }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: colors.gold, fontWeight: '800' }}>{STATUS[item.status] || item.status}</Text>
              <Text style={{ color: colors.muted }}>{dateTime(item.createdAt)}</Text>
            </View>
            {(item.items || []).map((i) => (
              <Text key={i.id} style={{ color: colors.cream, marginTop: 4 }}>{i.qty}x {i.name}</Text>
            ))}
            {!!item.note && <Text style={{ color: colors.muted, marginTop: 6 }}>Obs.: {item.note}</Text>}
            <Text style={{ color: colors.cream, fontWeight: '800', marginTop: spacing.sm }}>{brl(item.total)}</Text>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}
