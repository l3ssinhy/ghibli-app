# Filmes do Studio Ghibli

Aplicação web simples desenvolvida em React para listar e pesquisar filmes do Studio Ghibli consumindo uma API pública REST.

## Funcionalidades

- Listagem de filmes do Studio Ghibli com pôster, título, diretor e ano de lançamento.
- Busca em tempo real pelo título do filme.
- Mensagem de carregamento enquanto os dados são obtidos da API.
- Tratamento de erro amigável caso a requisição falhe.
- Mensagem informativa quando nenhum filme corresponde ao termo pesquisado.
- Layout responsivo utilizando CSS Grid e Flexbox.

## Tecnologias Utilizadas

- [React](https://react.dev/) (19+)
- [Vite](https://vite.dev/)
- JavaScript (ES6+)
- [Axios](https://axios-http.com/)
- CSS3 puro

## Estrutura de Pastas

```text
ghibli-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── FilmCard.jsx      # Card individual de cada filme
│   │   └── FilmCard.css      # Estilização do card
│   ├── services/
│   │   └── api.js            # Instância configurada do Axios
│   ├── App.jsx               # Busca de dados, estados, filtro e layout principal
│   ├── App.css               # Estilos principais e grid responsivo
│   ├── index.css             # Reset e estilos globais
│   └── main.jsx              # Ponto de entrada do React
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## API Utilizada

O projeto consome a API pública do Studio Ghibli:

- **Base URL:** `https://ghibliapi.vercel.app`
- **Endpoint utilizado:** `GET /films`

Campos exibidos em cada card:
- `image`: pôster do filme
- `title`: título do filme
- `director`: diretor
- `release_date`: ano de lançamento

## Como Rodar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior recomendada).

### Passo a passo

1. Acesse a pasta do projeto:
   ```bash
   cd ghibli-app
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Abra o endereço exibido no terminal (geralmente `http://localhost:5173`) no navegador.
