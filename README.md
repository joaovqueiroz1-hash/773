# FlowLinker — Landing Page

Landing page premium para agência de marketing político digital.

## Features

- **Three.js 3D** — Campo de partículas interativo + wireframes geométricos
- **Parallax** — Scroll-driven com velocidades variadas por seção
- **3D Tilt Cards** — Cards que reagem ao cursor com perspectiva e glow
- **Dock Navigation** — Estilo macOS com efeito magnético nos itens
- **Custom Cursor** — Ponto + anel com mix-blend-mode
- **Film Grain** — Overlay de ruído SVG animado
- **Slider Antes/Depois** — Seção interativa draggable
- **Countdown ao vivo** — Timer em tempo real para o 1º turno
- **Números animados** — Contadores com easing cúbico ao scroll
- **Sistema de Leads** — Modal de contato + painel admin com login
- **Marquee** — Texto em loop infinito entre seções

## Stack

- React 18
- Three.js (r170)
- Vite
- Poppins + Space Mono

## Rodando localmente

```bash
npm install
npm run dev
```

## Admin

- Pressione `Ctrl+Shift+A` ou clique no botão invisível no canto inferior direito
- Login: `contato@marketingpolitico.com.br`

## Deploy

```bash
npm run build
```

O output fica em `dist/` — pode ser deployado em Vercel, Netlify, ou qualquer host estático.

## Personalização

- Cores: edite `--accent` em `src/App.jsx` (CSS variables no topo)
- WhatsApp: edite a constante `WA` no topo do arquivo
- Logo: substitua `public/logo.webp`
- Conteúdo: todos os textos estão inline nos componentes
