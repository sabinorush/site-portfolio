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

## Design

O Figma é a fonte de verdade: páginas Fundamentos (tokens), Componentes, **portfolio-desktop-v2** (home em 1440, um quadro por projeto em destaque, respostas do agente e entrada animada) e **portfolio-mobile-v2** (home em 390, menu aberto e um quadro por projeto em destaque).

- **Cores:** utilitários com o caminho da variável do Figma, como `bg-bg-surface`, `text-text-secondary` e `border-border-default`.
- **Tipografia:** um utilitário por estilo de texto, como `text-body-m`, `text-heading-h3` e `text-display-h1-mobile lg:text-display-h1`.
- **Espaçamento:** a escala de 4px do Tailwind, que é a mesma do Figma.
- **Breakpoint:** layout mobile abaixo de `lg` e desktop a partir de `lg`.

## Estrutura

```
src/
├── components/   # componentes do design system (Button, ChatBubble, QuestionChip, Tag, SiteHeader…)
├── sections/     # uma seção da página por arquivo, com subpastas para as partes de cada uma
├── data/         # todo o texto do site, tipado (site.ts tem nome, links e e-mail)
├── lib/          # cn() em utils.ts, eventos entre seções (page-events.ts), entrada animada (entry.ts)
├── styles/       # tokens e estilos de texto de uma seção só (projetos.css, secoes.css)
└── index.css     # tokens, estilos de texto e regras globais
```

O texto fica em `src/data` para que uma versão em inglês possa voltar sem mexer nos componentes.

O formulário de Contato envia para o Formspree (endpoint em `src/data/site.ts`).
