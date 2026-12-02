# MCS Café - o que foi alterado

## Causa da falha do build
O App.js importava arquivos da pasta src que não existiam na pasta do projeto (theme, services/db, navigation, telas e CartContext) e o AuthContext.js estava vazio. Por isso o passo "Bundle JavaScript" do EAS falhava. A src foi recriada por completo e o bundle Android foi testado com sucesso (npx expo export --platform android).

## Arquivos criados ou substituídos
- package.json: dependências compatíveis com o Expo do projeto (firebase, async-storage, react-navigation, vector-icons, haptics, safe-area, screens, react-native-web).
- app.json: sem o plugin expo-status-bar (causava erro), com pacote com.mcscafe.app, ícones da pasta assets e o projectId do EAS.
- eas.json: perfil preview gera APK.
- .easignore: envia o .env ao EAS (o .gitignore o bloqueava) e deixa a pasta mcs-cafe-antiga e o node_modules de fora.
- .env e .env.example: sem vírgulas no fim das linhas. No .env faltam apiKey, messagingSenderId e appId, que vêm do Console do Firebase.
- src/theme.js, src/utils/format.js, src/services/db.js
- src/context/AuthContext.js (recuperado do arquivo .crswap) e src/context/CartContext.js
- src/navigation/index.js: cliente (Cardápio, Carrinho, Pedidos, Conta), funcionário (Painel, Conta) e admin (Painel, Produtos, Conta).
- src/screens: LoginScreen, MenuScreen, CartScreen, OrdersScreen, PanelScreen, ProductsScreen e AccountScreen.

## Arquivos mantidos sem alteração
App.js, index.js, firebase.json, firestore.rules, assets, src/components/ui.js, src/config/firebase.js e src/config/firebase.web.js.

## Como gerar o APK (terminal do Codespace, na pasta do projeto)
1. npm install
2. npm install -g eas-cli
3. eas login
4. eas build -p android --profile preview --non-interactive
5. Abra no celular o link do build que aparece no terminal e baixe o APK.

## Firebase
- Ative Authentication com o provedor E-mail/senha e crie o Firestore.
- Publique as regras do arquivo firestore.rules.
- Para virar administrador: crie uma conta no app, abra a coleção usuarios no Firestore e mude o campo role dela para admin (ou funcionario).
- Como administrador, use "Carregar cardápio de exemplo" na aba Produtos.
