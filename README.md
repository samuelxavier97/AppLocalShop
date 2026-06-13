# AppLocalShop

Aplicativo mobile para descoberta e gestão de lojas locais, desenvolvido com **React Native (Expo)** e **Node.js + Firebase**.

## Funcionalidades

- Listagem de lojas próximas com atualização automática
- Cadastro de novos estabelecimentos
- Edição e exclusão de lojas
- Tela de detalhes com descrição, categoria e distância

## Tecnologias

| Camada | Stack |
|---|---|
| Frontend | React Native + Expo + TypeScript |
| Backend | Node.js + Express + TypeScript |
| Banco de dados | Firebase Firestore |

## Estrutura do projeto

```
AppLocalShop/
├── backend/          # API REST (Express + Firebase Admin)
│   └── src/
│       └── server.ts
└── frontend/         # App mobile (Expo)
    └── src/
        ├── @types/
        ├── components/
        ├── hooks/
        ├── screens/
        └── services/
```

## Como rodar localmente

### Backend

```bash
cd backend
npm install
npm run dev
```

> Necessário um arquivo `firebase-key.json` com as credenciais do Firebase Admin SDK.

### Frontend

```bash
cd frontend
npm install
npx expo start
```

---

Desenvolvido por **Samuel Xavier**
