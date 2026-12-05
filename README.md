# Gustavo Sabino · site pessoal

Site de um engenheiro de software back-end com laboratório de soluções: serve de currículo para recrutadores e explica, por dentro, soluções para pequenas e médias empresas (agente de IA no WhatsApp, integração com CRM e sistemas sob medida).

**No ar:** https://site-portfolio-3b0.pages.dev (Cloudflare Pages, deploy a cada push na `main`).

## Stack

- React 19 + TypeScript, Vite 7
- Tailwind CSS v4, com os tokens do design no `@theme` de `src/index.css`
- `motion` para as animações, sempre respeitando `prefers-reduced-motion`
- Fontes Geist e Geist Mono

## Comandos

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # checagem de tipos + build em dist/
npm run lint
npm run preview
```

`/preview.html` (só no `npm run dev`) é uma galeria com todos os componentes, para comparar com o Figma.

## Design

O Figma é a fonte de verdade: páginas Fundamentos (tokens), Componentes, Home / Desktop (1440), Home / Mobile (390), Estados (quadros das animações) e Sob medida · variações.

- **Cores:** utilitários com o caminho da variável do Figma, como `bg-bg-surface`, `text-text-secondary` e `border-border-default`.
- **Tipografia:** um utilitário por estilo de texto, como `text-body-m`, `text-heading-h3` e `text-display-h1-mobile lg:text-display-h1`.
- **Espaçamento:** a escala de 4px do Tailwind, que é a mesma do Figma.
- **Breakpoint:** layout mobile abaixo de `lg` e desktop a partir de `lg`.

## Estrutura

```
src/
├── components/   # componentes do design system (Button, Panel, ChatBubble, FlowDiagram…)
├── sections/     # uma seção da página por arquivo, com subpastas para as partes de cada uma
├── data/         # todo o texto do site, tipado (site.ts tem nome, links e e-mail)
├── dev/          # galeria de componentes do /preview.html
├── lib/utils.ts  # cn(): junta classes e conhece os utilitários de texto
└── index.css     # tokens, estilos de texto e regras globais
```

O texto fica em `src/data` para que uma versão em inglês possa voltar sem mexer nos componentes.
