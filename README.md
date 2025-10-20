# Challenge - Mobile (React Native + Firebase)

Este repositório contém a versão adaptada do seu projeto para usar **Firebase Authentication** (email/senha) e **Cloud Firestore** para CRUD de usuários.

## Estrutura criada
```
src/
 ├── components/
 ├── screens/
 ├── services/
 └── navigation/
```

## Como configurar o Firebase
1. Acesse https://console.firebase.google.com e crie um projeto.
2. Adicione um app web (ícone </>) e copie a configuração mostrada (apiKey, authDomain, projectId, ...).
3. Cole a configuração em `src/services/firebaseConfig.ts` (substitua os placeholders).

## Dependências principais
Execute no terminal do projeto (onde está `package.json`):
```
npm install firebase @react-navigation/native @react-navigation/stack react-native-toast-message
npx expo install react-native-screens react-native-safe-area-context
```

## Executando
- Se for um projeto Expo: `expo start`
- Se for React Native CLI: `npx react-native run-android` / `npx react-native run-ios`

## Observações
- A coleção utilizada no Firestore é `usuarios`.
- O arquivo `src/services/firebaseConfig.ts` contém placeholders — substitua com sua config do Firebase.
- Se desejar, eu posso também atualizar o `package.json` com os scripts e dependências automaticamente.

---

## 👨‍💻 Autores

- **Irana Pereira** – RM98593
- **Lucas Vinicius** – RM98480
- **Mariana Melo** – RM98121
- **Mateus Iago** – RM550270

---
