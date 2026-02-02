# NavLog

Um App simples para listagem de usuários com Login e Navegação feito em React Native 

## 📌 Descrição do Projeto

Este projeto foi desenvolvido como parte de um teste técnico com duração de 7 dias. O objetivo é criar um aplicativo em **React Native (Expo)** que consome uma API pública, exibe usuários em lista, permite visualizar detalhes e possui sistema básico de **Login e Registro com armazenamento local utilizando MMKV**.

O app consome a API pública:

```
https://jsonplaceholder.typicode.com/users
```

---

## 🗺️ Fluxo de Navegação

O fluxo principal do app segue a seguinte ordem:

```
Registry → HomeScreen → ScreenDetails → Profile
```

* **Registry** → tela inicial contendo opções de Login e Registro
* **HomeScreen** → exibe lista de usuários da API
* **ScreenDetails** → exibe detalhes do usuário selecionado
* **Profile** → dados locais do usuário logado (salvos com MMKV)

---

## 🏗️ Estrutura do Projeto

Os principais arquivos do app são:

| Arquivo             | Função                                  |
| ------------------- | --------------------------------------- |
| `Registry.js`       | Tela inicial com Login/Register         |
| `LoginScreen.js`    | Validação de credenciais salvas no MMKV |
| `RegisterScreen.js` | Cria usuário local e salva com MMKV     |
| `HomeScreen.js`     | Lista usuários da API + busca           |
| `ScreenDetails.js`  | Mostra Nome, Email, Telefone e Website  |
| `Profile.js`        | Perfil e Logout                         |
| `CRUDMMKV.js`       | Funções de persistência com MMKV        |
| `Alarme.js`         | Função extra (ex.: alertas ou testes)   |
| `style.js`          | Estilos centralizados                   |

---

## 💾 Armazenamento Local com MMKV

No projeto foi utilizada a biblioteca:

```
npm install react-native-mmkv
```

**Por que MMKV?**

* Muito mais rápido que AsyncStorage
* Ideal para salvar dados simples como Login
* Persistência local mesmo após fechar o app

**Exemplo usado no projeto:**

```js
import { MMKV } from "react-native-mmkv";
export const storage = new MMKV();

storage.set("email", email);
storage.getString("email");
storage.delete("email");
```

O MMKV foi utilizado para:
✅ Salvar usuário
✅ Validar login
✅ Manter sessão

---

## 🧭 Bibliotecas de Navegação

Foi utilizado o React Navigation com Stack + Bottom Tabs:

```
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context
npm install @expo/vector-icons
```

---

## 🛠️ Tecnologias Utilizadas

* **React Native (Expo)**
* **React Navigation**
* **MMKV**
* **API REST**
* **Axios ou Fetch**
* **JavaScript**

---

## 📆 Linha do Tempo do Desenvolvimento

| Dia               | Resumo                                        |
| ----------------- | --------------------------------------------- |
| **Dia 1 (14/10)** | Criação do projeto e configuração das rotas   |
| **Dia 2 (15/10)** | Lista de usuários + sistema de busca          |
| **Dia 3 (16/10)** | Implementação Login/Registro com MMKV         |
| **Dia 4 (17/10)** | Tela de detalhes, perfil e refinamento visual |

---

## 🖼️ Prints

**Home** <img width="1866" height="928" alt="Tela 1" src="https://github.com/user-attachments/assets/a001982b-5c0e-41fb-98a0-868710f6fc54" />

**Busca** <img width="1824" height="893" alt="Tela 2" src="https://github.com/user-attachments/assets/e86d49a1-cd18-4cc7-a2f2-cb3b9291d1b9" />

**Tela Final** <img width="1869" height="889" alt="Tela 23" src="https://github.com/user-attachments/assets/a33a466f-c6e7-4df2-9d8c-a3b4df113120" />

---

## ▶️ Como Rodar o Projeto

```
npm install
npm start
```

Abrir no app **Expo Go** ou emulador.

---

## ✅ Extras Implementados

* Barra de busca funcional
* Login e Registro local
* Armazenamento persistente
* Layout simples porém organizado

---

Moncapé feito em Figma
<img width="942" height="751" alt="Moncapé feito em Figma" src="https://github.com/user-attachments/assets/a40fa96b-8aec-4dbc-a4e6-8db48b78a6d3" />
