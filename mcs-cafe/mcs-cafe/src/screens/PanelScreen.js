import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Chip, Empty, Title } from '../components/ui';
import { subscribeAllOrders, updateOrderStatus } from '../services/db';
import { colors, spacing } from '../theme';
import { NEXT_STATUS, STATUS, brl, dateTime } from '../utils/format';

const FILTERS = ['ativos', 'novo', 'preparando', 'pronto', 'entregue', 'cancelado', 'todos'];
const ACTIVE = ['novo', 'preparando', 'pronto'];

export default function PanelScreen() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('ativos');

  useEffect(() => subscribeAllOrders(setOrders), []);

  const stats = useMemo(() => ({
    active: orders.filter((o) => ACTIVE.includes(o.status)).length,
    revenue: orders.filter((o) => o.status === 'entregue').reduce((n, o) => n + (Number(o.total) || 0), 0),
  }), [orders]);

  const list = orders.filter((o) => {
    if (filter === 'todos') return true;
    if (filter === 'ativos') return ACTIVE.includes(o.status);
    return o.status === filter;
  });

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ padding: spacing.md, paddingBottom: spacing.sm }}>
        <Title>Painel</Title>
        <View style={{ flexDirection: 'row', marginTop: spacing.md }}>
          <Card style={{ flex: 1, marginRight: spacing.sm }}>
            <Text style={{ color: colors.muted }}>Pedidos ativos</Text>
            <Text style={{ color: colors.cream, fontSize: 24, fontWeight: '800' }}>{stats.active}</Text>
          </Card>
          <Card style={{ flex: 1 }}>
            <Text style={{ color: colors.muted }}>Entregue</Text>
            <Text style={{ color: colors.gold, fontSize: 24, fontWeight: '800' }}>{brl(stats.revenue)}</Text>
          </Card>
        </View>
      </View>
      <View style={{ height: 52 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.md, alignItems: 'center' }}>
          {FILTERS.map((f) => (
            <Chip key={f} label={f === 'ativos' ? 'Ativos' : f === 'todos' ? 'Todos' : STATUS[f]} active={f === filter} onPress={() => setFilter(f)} />
          ))}
        </ScrollView>
      </View>
      <FlatList
        data={list}
        keyExtractor={(o) => o.id}
        contentContainerStyle={{ padding: spacing.md }}
        ListEmptyComponent={<Empty emoji="" title="Nenhum pedido nesta lista" hint="Novos pedidos aparecem aqui sozinhos." />}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: spacing.md }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: colors.cream, fontWeight: '700', fontSize: 16 }}>{item.name}</Text>
              <Text style={{ color: colors.gold, fontWeight: '800' }}>{STATUS[item.status] || item.status}</Text>
            </View>
            <Text style={{ color: colors.muted, marginTop: 2 }}>{dateTime(item.createdAt)}</Text>
            {(item.items || []).map((i) => (
              <Text key={i.id} style={{ color: colors.cream, marginTop: 4 }}>{i.qty}x {i.name}</Text>
            ))}
            {!!item.note && <Text style={{ color: colors.muted, marginTop: 6 }}>Obs.: {item.note}</Text>}
            <Text style={{ color: colors.cream, fontWeight: '800', marginTop: spacing.sm }}>{brl(item.total)}</Text>
            {NEXT_STATUS[item.status] && (
              <View style={{ flexDirection: 'row', marginTop: spacing.md }}>
                <Button title={`Marcar como ${STATUS[NEXT_STATUS[item.status]].toLowerCase()}`} onPress={() => updateOrderStatus(item.id, NEXT_STATUS[item.status])} style={{ flex: 1, marginRight: spacing.sm }} />
                <Button title="Cancelar" variant="danger" onPress={() => updateOrderStatus(item.id, 'cancelado')} />
              </View>
            )}
          </Card>
        )}
      />
    </SafeAreaView>
  );
}
