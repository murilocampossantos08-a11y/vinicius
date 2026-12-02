import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Chip, Empty, ProductArt, Title } from '../components/ui';
import { useCart } from '../context/CartContext';
import { subscribeProducts } from '../services/db';
import { colors, spacing } from '../theme';
import { brl } from '../utils/format';

export default function MenuScreen() {
  const { add } = useCart();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('Todos');

  useEffect(() => subscribeProducts(setProducts), []);

  const available = useMemo(() => products.filter((p) => p.available !== false), [products]);
  const categories = useMemo(() => ['Todos', ...Array.from(new Set(available.map((p) => p.category).filter(Boolean)))], [available]);
  const list = category === 'Todos' ? available : available.filter((p) => p.category === category);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ padding: spacing.md, paddingBottom: spacing.sm }}>
        <Title>Cardápio</Title>
      </View>
      <View style={{ height: 52 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.md, alignItems: 'center' }}>
          {categories.map((c) => <Chip key={c} label={c} active={c === category} onPress={() => setCategory(c)} />)}
        </ScrollView>
      </View>
      <FlatList
        data={list}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xl }}
        ListEmptyComponent={<Empty emoji="" title="Nenhum produto disponível" hint="O cardápio será atualizado em breve." />}
        renderItem={({ item }) => (
          <Card style={{ flexDirection: 'row', marginBottom: spacing.md, alignItems: 'center' }}>
            <ProductArt p={item} size={84} />
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={{ color: colors.cream, fontSize: 17, fontWeight: '700' }}>{item.name}</Text>
              {!!item.description && <Text style={{ color: colors.muted, marginTop: 2 }} numberOfLines={2}>{item.description}</Text>}
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm }}>
                <Text style={{ color: colors.gold, fontSize: 16, fontWeight: '800' }}>{brl(item.price)}</Text>
                <Button title="Adicionar" onPress={() => add(item)} style={{ minHeight: 40, paddingHorizontal: spacing.md }} />
              </View>
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}
