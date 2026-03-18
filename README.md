# ROCA Condomínio Empresarial — Landing Page

Landing page interativa com efeito de time-lapse de construção controlado por scroll.

## Tecnologias

- **React 18** — Componentes funcionais + hooks
- **Vite** — Build tool rápido
- **CSS puro** — Zero dependências de animação externas

## Desenvolvimento local

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

O site estará disponível em `http://localhost:5173`

## Build para produção

```bash
npm run build
```

Os ficheiros otimizados serão gerados na pasta `dist/`.

## Deploy

### Vercel (recomendado)

1. Cria uma conta em [vercel.com](https://vercel.com)
2. Instala a Vercel CLI: `npm i -g vercel`
3. Na pasta do projeto, executa: `vercel`
4. Segue as instruções — o site ficará online em segundos

Ou faz push para o GitHub e conecta o repositório diretamente no dashboard da Vercel.

### Netlify

1. Cria uma conta em [netlify.com](https://netlify.com)
2. Faz `npm run build`
3. Arrasta a pasta `dist/` para o Netlify Drop (app.netlify.com/drop)

Ou conecta o repositório GitHub no dashboard do Netlify com:
- **Build command:** `npm run build`
- **Publish directory:** `dist`

### GitHub Pages

1. Instala: `npm install -D gh-pages`
2. Adiciona ao `package.json`:
   ```json
   "homepage": "https://teu-usuario.github.io/roca-landing",
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
3. No `vite.config.js`, adiciona `base: '/roca-landing/'`
4. Executa: `npm run build && npm run deploy`

## Personalização

### Substituir imagens placeholder pelas fotos reais

No ficheiro `src/App.jsx`, procura o array `PHASE_VISUALS` e substitui os backgrounds SVG inline por imagens reais:

```jsx
const PHASE_VISUALS = [
  {
    bg: `url('/images/fase1.jpg') center/cover`,
    overlay: 'none',
  },
  // ... etc
];
```

Coloca as imagens na pasta `public/images/`.

### Alterar cores da marca

Edita o objeto `B` no topo do `App.jsx`:

```jsx
const B = {
  red: "#C8102E",     // Cor principal ROCA
  redDark: "#9B0D23", // Hover
  // ...
};
```

### Alterar textos

Edita o array `PHASES` para alterar os textos de cada fase da construção.

## Estrutura do projeto

```
roca-project/
├── index.html          # HTML entry point
├── package.json        # Dependências e scripts
├── vite.config.js      # Configuração Vite
├── public/
│   └── favicon.svg     # Ícone do site
├── src/
│   ├── main.jsx        # React entry point
│   └── App.jsx         # Componente principal (landing page)
└── README.md
```
