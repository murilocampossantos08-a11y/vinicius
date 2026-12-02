import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Empty, Input, ProductArt, Title } from '../components/ui';
import { removeProduct, saveProduct, seedProducts, subscribeProducts } from '../services/db';
import { colors, spacing } from '../theme';
import { brl } from '../utils/format';

const EMPTY = { id: null, name: '', description: '', price: '', category: '', imageUrl: '' };

export default function ProductsScreen() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => subscribeProducts(setProducts), []);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const edit = (p) => {
    setForm({ id: p.id, name: p.name || '', description: p.description || '', price: String(p.price ?? ''), category: p.category || '', imageUrl: p.imageUrl || '' });
    setOpen(true);
  };

  const save = async () => {
    const price = parseFloat(String(form.price).replace(',', '.'));
    if (!form.name.trim() || Number.isNaN(price)) return Alert.alert('Dados incompletos', 'Informe o nome e um preço válido.');
    setBusy(true);
    try {
      const current = products.find((p) => p.id === form.id);
      await saveProduct({
        id: form.id || undefined,
        name: form.name.trim(),
        description: form.description.trim(),
        price,
        category: form.category.trim() || 'Cafés',
        imageUrl: form.imageUrl.trim(),
        available: current ? current.available !== false : true,
      });
      setForm(EMPTY);
      setOpen(false);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível salvar o produto.');
    } finally {
      setBusy(false);
    }
  };

  const toggle = (p) => saveProduct({ id: p.id, available: p.available === false });

  const confirmRemove = (p) =>
    Alert.alert('Remover produto', `Remover "${p.name}" do cardápio?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => removeProduct(p.id) },
    ]);

  const seed = async () => {
    setBusy(true);
    try {
      await seedProducts();
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível carregar o cardápio de exemplo.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <FlatList
        data={products}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xl }}
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <Title style={{ marginBottom: spacing.md }}>Produtos</Title>
            {open ? (
              <Card style={{ marginBottom: spacing.md }}>
                <Input label="Nome" value={form.name} onChangeText={set('name')} />
                <Input label="Descrição" value={form.description} onChangeText={set('description')} />
                <Input label="Preço" value={form.price} onChangeText={set('price')} keyboardType="decimal-pad" />
                <Input label="Categoria" value={form.category} onChangeText={set('category')} placeholder="Cafés ou Café da manhã" />
                <Input label="Link da imagem (opcional)" value={form.imageUrl} onChangeText={set('imageUrl')} autoCapitalize="none" />
                <Button title={form.id ? 'Salvar alterações' : 'Adicionar produto'} onPress={save} loading={busy} />
                <Button title="Cancelar" variant="ghost" onPress={() => { setForm(EMPTY); setOpen(false); }} style={{ marginTop: spacing.sm }} />
              </Card>
            ) : (
              <>
                <Button title="Novo produto" onPress={() => setOpen(true)} />
                <Button title="Carregar cardápio de exemplo" variant="ghost" onPress={seed} loading={busy} style={{ marginTop: spacing.sm }} />
              </>
            )}
          </View>
        }
        ListEmptyComponent={<Empty emoji="" title="Nenhum produto cadastrado" hint="Adicione um produto ou carregue o cardápio de exemplo." />}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: spacing.md, opacity: item.available === false ? 0.6 : 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <ProductArt p={item} size={64} />
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={{ color: colors.cream, fontWeight: '700', fontSize: 16 }}>{item.name}</Text>
                <Text style={{ color: colors.muted }}>{item.category}</Text>
                <Text style={{ color: colors.gold, fontWeight: '800', marginTop: 2 }}>{brl(item.price)}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.md }}>
              <Pressable onPress={() => edit(item)}><Text style={{ color: colors.gold, fontWeight: '600' }}>Editar</Text></Pressable>
              <Pressable onPress={() => toggle(item)}><Text style={{ color: colors.cream }}>{item.available === false ? 'Disponibilizar' : 'Ocultar'}</Text></Pressable>
              <Pressable onPress={() => confirmRemove(item)}><Text style={{ color: colors.danger }}>Remover</Text></Pressable>
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}
