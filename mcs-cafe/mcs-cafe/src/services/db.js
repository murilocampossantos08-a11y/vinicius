import {
  addDoc, collection, deleteDoc, doc, onSnapshot, query, serverTimestamp, setDoc, updateDoc, where, writeBatch,
} from 'firebase/firestore';
import { db } from '../config/firebase';

export const createProfile = (uid, { name, email }) =>
  setDoc(doc(db, 'usuarios', uid), { name, email, role: 'cliente', createdAt: serverTimestamp() });

export const subscribeProfile = (uid, cb) =>
  onSnapshot(
    doc(db, 'usuarios', uid),
    (snap) => cb(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    () => cb(null),
  );

export const subscribeProducts = (cb) =>
  onSnapshot(
    collection(db, 'produtos'),
    (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => String(a.name).localeCompare(String(b.name)))),
    () => cb([]),
  );

export const saveProduct = (product) => {
  const { id, ...data } = product;
  return id ? setDoc(doc(db, 'produtos', id), data, { merge: true }) : addDoc(collection(db, 'produtos'), data);
};

export const removeProduct = (id) => deleteDoc(doc(db, 'produtos', id));

export const seedProducts = async () => {
  const items = [
    { name: 'Espresso', description: 'Dose curta e intensa.', price: 6, category: 'Cafés', available: true },
    { name: 'Café coado', description: 'Café filtrado na hora.', price: 5, category: 'Cafés', available: true },
    { name: 'Cappuccino', description: 'Espresso, leite vaporizado e espuma.', price: 12, category: 'Cafés', available: true },
    { name: 'Latte', description: 'Espresso com bastante leite.', price: 13, category: 'Cafés', available: true },
    { name: 'Mocha', description: 'Espresso, chocolate e leite.', price: 15, category: 'Cafés', available: true },
    { name: 'Pão de queijo', description: 'Porção com 4 unidades.', price: 10, category: 'Café da manhã', available: true },
    { name: 'Bolo de cenoura', description: 'Fatia com cobertura de chocolate.', price: 11, category: 'Café da manhã', available: true },
    { name: 'Croissant', description: 'Folhado amanteigado.', price: 9, category: 'Café da manhã', available: true },
  ];
  const batch = writeBatch(db);
  items.forEach((item) => batch.set(doc(collection(db, 'produtos')), item));
  await batch.commit();
};

export const createOrder = ({ uid, name, items, total, note }) =>
  addDoc(collection(db, 'pedidos'), {
    uid, name, items, total, note: note || '', status: 'novo', createdAt: serverTimestamp(),
  });

const byDateDesc = (a, b) => {
  const ta = a.createdAt && a.createdAt.seconds ? a.createdAt.seconds : Number.MAX_SAFE_INTEGER;
  const tb = b.createdAt && b.createdAt.seconds ? b.createdAt.seconds : Number.MAX_SAFE_INTEGER;
  return tb - ta;
};

export const subscribeMyOrders = (uid, cb) =>
  onSnapshot(
    query(collection(db, 'pedidos'), where('uid', '==', uid)),
    (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(byDateDesc)),
    () => cb([]),
  );

export const subscribeAllOrders = (cb) =>
  onSnapshot(
    collection(db, 'pedidos'),
    (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(byDateDesc)),
    () => cb([]),
  );

export const updateOrderStatus = (id, status) => updateDoc(doc(db, 'pedidos', id), { status });
