# Projeto Full Stack - Lista de Tarefas

## Descrição

Aplicação full stack desenvolvida com Node.js e React Native para gerenciamento de tarefas.
O sistema permite criar, listar, atualizar e deletar tarefas através de uma API REST, consumida por um aplicativo mobile.

---

## 🛠️ Tecnologias Utilizadas

### 🔹 Backend

* Node.js
* Express
* SQLite

### 🔹 Frontend (Mobile)

* React Native (Expo)
* Axios

---

## 📁 Estrutura do Projeto

```
projeto-fullstack-tarefas/
│
├── backend/        # API Node.js
├── mobile/         # App React Native
├── README.md
└── .gitignore
```

---

## ⚙️ Funcionalidades

* ✅ Criar tarefas
* 📋 Listar tarefas
* ✏️ Atualizar tarefas
* ❌ Deletar tarefas

---

## ▶️ Como Rodar o Projeto

### 🔹 Backend

```bash
cd backend
npm install
node server.js
```

Servidor rodando em:
http://localhost:3000

---

### 🔹 Mobile

```bash
cd mobile
npm install
npx expo start
```

---

## 🔗 Integração

O aplicativo mobile consome a API através de requisições HTTP.

⚠️ Importante: no arquivo `App.js`, substitua:

```
http://localhost:3000
```

por:

```
http://SEU_IP:3000
```

---

## 📡 Endpoints da API

| Método | Rota         | Descrição        |
| ------ | ------------ | ---------------- |
| GET    | /tarefas     | Listar tarefas   |
| POST   | /tarefas     | Criar tarefa     |
| PUT    | /tarefas/:id | Atualizar tarefa |
| DELETE | /tarefas/:id | Deletar tarefa   |

---

## 💡 Observações

* Projeto desenvolvido para fins educacionais
* Estrutura organizada em backend e frontend

---

## 👨‍💻 Autor

George Monteiro,
Estudante de Análise e Desenvolvimento de Sistemas
Focado em Cloud Computing e Segurança

---
