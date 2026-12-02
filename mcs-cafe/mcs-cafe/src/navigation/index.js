import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { colors } from '../theme';
import LoginScreen from '../screens/LoginScreen';
import MenuScreen from '../screens/MenuScreen';
import CartScreen from '../screens/CartScreen';
import OrdersScreen from '../screens/OrdersScreen';
import PanelScreen from '../screens/PanelScreen';
import ProductsScreen from '../screens/ProductsScreen';
import AccountScreen from '../screens/AccountScreen';

const Tab = createBottomTabNavigator();

const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.bg, card: colors.surface, border: colors.border, primary: colors.gold, text: colors.cream },
};

const icon = (name) => ({ color, size }) => <Ionicons name={name} size={size} color={color} />;

const screenOptions = {
  headerShown: false,
  tabBarActiveTintColor: colors.gold,
  tabBarInactiveTintColor: colors.muted,
  tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
};

export default function Navigation() {
  const { user, profile, loading } = useAuth();
  const { count } = useCart();

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.gold} size="large" />
      </View>
    );
  }

  if (!user) return <LoginScreen />;

  const role = (profile && profile.role) || 'cliente';

  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator screenOptions={screenOptions}>
        {role === 'cliente' && (
          <>
            <Tab.Screen name="Cardápio" component={MenuScreen} options={{ tabBarIcon: icon('cafe') }} />
            <Tab.Screen name="Carrinho" component={CartScreen} options={{ tabBarIcon: icon('cart'), tabBarBadge: count > 0 ? count : undefined }} />
            <Tab.Screen name="Pedidos" component={OrdersScreen} options={{ tabBarIcon: icon('receipt') }} />
          </>
        )}
        {(role === 'funcionario' || role === 'admin') && (
          <Tab.Screen name="Painel" component={PanelScreen} options={{ tabBarIcon: icon('stats-chart') }} />
        )}
        {role === 'admin' && (
          <Tab.Screen name="Produtos" component={ProductsScreen} options={{ tabBarIcon: icon('pricetags') }} />
        )}
        <Tab.Screen name="Conta" component={AccountScreen} options={{ tabBarIcon: icon('person') }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
