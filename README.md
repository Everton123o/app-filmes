# 🎬 CineBusca — Aplicativo de Busca de Filmes

Interface estilo Netflix/IMDb para busca de filmes usando a [OMDb API](https://www.omdbapi.com/).

---

## 🚀 Como rodar

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar a chave da API OMDb

Crie um arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
```

Edite o `.env` e coloque sua chave:

```
VITE_OMDB_API_KEY=sua_chave_aqui
```

> 🔑 Obtenha uma chave **gratuita** em: https://www.omdbapi.com/apikey.aspx

### 3. Rodar em desenvolvimento

```bash
npm run dev
```

Acesse em: **http://localhost:5173**

---

## 🏗️ Estrutura do projeto

```
movie-app/
├── src/
│   ├── components/
│   │   └── MovieCard.jsx      # Card individual de filme
│   ├── services/
│   │   └── api.js             # Funções de chamada à OMDb API
│   ├── styles/
│   │   ├── App.css            # Estilos globais e layout
│   │   └── MovieCard.css      # Estilos do card
│   ├── App.jsx                # Componente principal
│   └── main.jsx               # Entry point React
├── .env.example               # Exemplo de variáveis de ambiente
├── index.html
├── package.json
└── vite.config.js
```

---

## ✨ Funcionalidades

- 🔍 Busca por nome de filme
- 🎴 Grid responsivo de cards
- 🖼️ Poster, título, ano, nota IMDb, descrição e gênero
- 💀 Skeleton loading enquanto carrega
- ⚠️ Tratamento de erros amigável
- 📱 Responsivo (mobile e desktop)
- 🎨 Tema escuro estilo Netflix

---

## 🛠️ Tecnologias

- React 18 + Vite
- JavaScript (ES6+)
- Axios
- CSS puro com variáveis CSS

---

## 📦 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build para produção |
| `npm run preview` | Preview do build |
