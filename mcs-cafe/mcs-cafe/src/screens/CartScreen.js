import React, { useState } from 'react';
import { Alert, FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Empty, Input, Title } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/db';
import { colors, spacing } from '../theme';
import { brl } from '../utils/format';

const Step = ({ label, onPress }) => (
  <Pressable onPress={onPress} style={{ width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' }}>
    <Text style={{ color: colors.gold, fontSize: 20, fontWeight: '700' }}>{label}</Text>
  </Pressable>
);

export default function CartScreen({ navigation }) {
  const { user, profile } = useAuth();
  const { items, total, add, dec, remove, clear } = useCart();
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const finish = async () => {
    if (!items.length) return;
    setBusy(true);
    try {
      await createOrder({
        uid: user.uid,
        name: (profile && profile.name) || user.email,
        items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })),
        total,
        note: note.trim(),
      });
      clear();
      setNote('');
      Alert.alert('Pedido enviado', 'Acompanhe o andamento na aba Pedidos.');
      navigation.navigate('Pedidos');
    } catch (e) {
      Alert.alert('Não foi possível enviar', 'Verifique sua conexão e tente novamente.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ padding: spacing.md }}>
        <Title>Carrinho</Title>
      </View>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: spacing.md, paddingTop: 0 }}
        ListEmptyComponent={<Empty emoji="" title="Seu carrinho está vazio" hint="Escolha algo no cardápio." />}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.cream, fontWeight: '700', fontSize: 16 }}>{item.name}</Text>
                <Text style={{ color: colors.muted, marginTop: 2 }}>{brl(item.price)} cada</Text>
              </View>
              <Step label="-" onPress={() => dec(item.id)} />
              <Text style={{ color: colors.cream, fontSize: 16, fontWeight: '700', minWidth: 32, textAlign: 'center' }}>{item.qty}</Text>
              <Step label="+" onPress={() => add(item)} />
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.sm }}>
              <Pressable onPress={() => remove(item.id)}><Text style={{ color: colors.danger }}>Remover</Text></Pressable>
              <Text style={{ color: colors.gold, fontWeight: '800' }}>{brl(item.price * item.qty)}</Text>
            </View>
          </Card>
        )}
        ListFooterComponent={items.length ? (
          <View style={{ marginTop: spacing.sm }}>
            <Input label="Observações do pedido" value={note} onChangeText={setNote} placeholder="Ex.: sem açúcar" multiline />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md }}>
              <Text style={{ color: colors.cream, fontSize: 18, fontWeight: '700' }}>Total</Text>
              <Text style={{ color: colors.gold, fontSize: 20, fontWeight: '800' }}>{brl(total)}</Text>
            </View>
            <Button title="Finalizar pedido" onPress={finish} loading={busy} />
          </View>
        ) : null}
      />
    </SafeAreaView>
  );
}
