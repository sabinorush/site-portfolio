// Copy of the Projetos section (Figma "Projetos · faixa clara" 101:981 desktop, 127:1917 mobile, and the
// highlight states of each project). The text drawn inside the phones lives with each journey's screens.
import type { ContactSubject, ProjectSlug } from '@/lib/page-events'

export type JourneyStepCopy = {
  // Caption under the phone.
  title: string
  caption: string
  // Label of the step's tab on mobile.
  tab: string
}

export type ProjectCopy = {
  // Category line, as in "Sob medida · E-commerce · Exemplo".
  meta: string
  highlight: {
    // The title breaks where Figma breaks it.
    titleLines: readonly [string, string]
    challenge: string
    deliveries: readonly string[]
    stack: readonly [string, string]
    cta: { label: string; subject: ContactSubject }
    steps: readonly [JourneyStepCopy, JourneyStepCopy, JourneyStepCopy]
  }
  card: { title: string; description: string }
}

// Anchor of the grid ("Molduras"), so the hero chat can scroll to the other projects.
export const projetosGridId = 'projetos-grade'

export const projetosCopy = {
  eyebrow: 'Projetos',
  title: 'Exemplos do que eu construo.',
  intro:
    'Um projeto de exemplo para cada tipo de trabalho. Abra uma moldura para ver o problema, o caminho dos dados e as decisões técnicas.',
  highlightTag: 'Em destaque',
  journeyLabel: 'Jornada em 3 passos',
  tabsLabel: 'Passos da jornada',
  cardLink: 'Ver projeto →',
  // Accessible name of a grid card, followed by the project title.
  cardAction: 'Ver projeto:',
  contact: {
    title: 'Tem um projeto parecido?',
    text: 'Conte em poucas linhas o que você precisa. Eu respondo pessoalmente.',
    action: 'Falar sobre um projeto',
    subject: 'outro' satisfies ContactSubject,
  },
} as const

export const projects: Record<ProjectSlug, ProjectCopy> = {
  loja: {
    meta: 'Sob medida · E-commerce · Exemplo',
    highlight: {
      titleLines: ['Loja virtual com', 'back-end próprio'],
      challenge: 'Vende no balcão e no Instagram e queria vender online sem pagar comissão por venda.',
      deliveries: [
        'Tamanho e cor com estoque por variação',
        'PIX, cartão e boleto, com desconto no PIX',
        'Painel para o lojista, sem depender de técnico',
      ],
      stack: ['Next.js · NestJS · PostgreSQL · Redis · Mercado Pago', 'Testes em 3 camadas: unidade, integração e ponta a ponta'],
      cta: { label: 'Quero uma loja assim', subject: 'loja' },
      steps: [
        { title: 'Escolhe cor e tamanho', caption: 'Estoque separado por variação', tab: 'Produto' },
        { title: 'Paga com PIX', caption: 'O servidor confere preço e desconto', tab: 'Sacola' },
        { title: 'Recebe a confirmação', caption: 'O estoque baixa e o lojista é avisado', tab: 'Pedido' },
      ],
    },
    card: {
      title: 'Loja virtual com back-end próprio',
      description: 'Vendia no balcão e no Instagram. A loja nova vende online sem comissão, com PIX e estoque por variação.',
    },
  },
  landing: {
    meta: 'Sites · Landing page · Exemplo',
    highlight: {
      titleLines: ['Landing page para', 'uma marcenaria'],
      challenge: 'Ninguém achava a marcenaria no Google, e os clientes chegavam só por indicação.',
      deliveries: [
        'Página feita para a busca local da cidade',
        'Pedido de orçamento com medidas e foto',
        'Abre rápido no celular, sem plugin pesado',
      ],
      stack: ['Next.js · Tailwind · Zod · SEO local com dados estruturados', 'Formulário validado no servidor e enviado por e-mail'],
      cta: { label: 'Quero uma landing page assim', subject: 'site' },
      steps: [
        { title: 'Aparece na busca da cidade', caption: 'Título e endereço pensados para a busca', tab: 'Busca' },
        { title: 'Abre rápido no celular', caption: 'Página leve, com fotos otimizadas', tab: 'Página' },
        { title: 'Pede orçamento', caption: 'O pedido chega organizado no e-mail', tab: 'Orçamento' },
      ],
    },
    card: {
      title: 'Landing page para uma marcenaria',
      description:
        'Ninguém achava a marcenaria no Google. A página nova foi feita para a busca local, e agora ela aparece para quem procura na cidade.',
    },
  },
  redesign: {
    meta: 'Sites · Redesign · Exemplo',
    highlight: {
      titleLines: ['Redesign do site', 'de uma padaria'],
      challenge: 'O site antigo era lento, e ninguém achava o horário nem como encomendar.',
      deliveries: [
        'Horário e endereço logo na primeira tela',
        'Encomenda com horário de retirada',
        'Cardápio e fotos trocados pela própria padaria',
      ],
      stack: ['Next.js · Tailwind · PostgreSQL · CMS para cardápio e fotos', 'Imagens otimizadas e página gerada no servidor'],
      cta: { label: 'Quero um redesign assim', subject: 'site' },
      steps: [
        { title: 'Antes', caption: 'Lento e sem caminho para encomendar', tab: 'Antes' },
        { title: 'Depois', caption: 'Horário e pedido na primeira tela', tab: 'Depois' },
        { title: 'Encomenda e retira', caption: 'Os pedidos do dia chegam num painel', tab: 'Encomenda' },
      ],
    },
    card: {
      title: 'Redesign do site de uma padaria',
      description:
        'O site antigo era lento e ninguém achava horário nem encomendas. O novo abre rápido no celular e leva direto ao pedido.',
    },
  },
  whatsapp: {
    meta: 'IA · Agente · Exemplo',
    highlight: {
      titleLines: ['Atendente de IA', 'no WhatsApp'],
      challenge: 'A recepção respondia as mesmas perguntas o dia todo, e as mensagens da noite ficavam para o dia seguinte.',
      deliveries: ['Dúvidas respondidas a qualquer hora', 'Avaliação marcada direto na agenda', 'Urgência passa para a recepção'],
      stack: [
        'Node.js · NestJS · WhatsApp Cloud API · LangChain · Google Agenda API · PostgreSQL',
        'Respostas presas à base da clínica; lembretes em fila',
      ],
      cta: { label: 'Quero um atendente assim', subject: 'ia' },
      steps: [
        { title: 'Responde a qualquer hora', caption: 'Com os dados que a clínica cadastrou', tab: 'Dúvida' },
        { title: 'Marca na agenda', caption: 'Só oferece horário livre de verdade', tab: 'Agenda' },
        { title: 'Passa para a recepção', caption: 'Urgência vai para uma pessoa', tab: 'Recepção' },
      ],
    },
    card: {
      title: 'Atendente de IA no WhatsApp',
      description:
        'A recepção da clínica respondia as mesmas perguntas o dia todo. O agente responde com os dados da clínica e marca na agenda.',
    },
  },
  automacao: {
    meta: 'IA · Automação · Exemplo',
    highlight: {
      titleLines: ['Pedidos direto', 'na planilha'],
      challenge: 'Cada pedido era copiado à mão para a planilha, e o estoque nunca batia.',
      deliveries: ['Pedido vira linha na planilha sozinho', 'Estoque atualizado a cada venda', 'Aviso de estoque baixo para a equipe'],
      stack: ['Node.js · BullMQ · Redis · LangChain · Google Sheets API · Telegram', 'Cada passo em fila, com nova tentativa se uma API falhar'],
      cta: { label: 'Quero automatizar assim', subject: 'ia' },
      steps: [
        { title: 'O pedido chega', caption: 'Do site, do e-mail ou do WhatsApp', tab: 'Pedido' },
        { title: 'Vira linha na planilha', caption: 'A IA lê o pedido e preenche', tab: 'Planilha' },
        { title: 'A equipe é avisada', caption: 'Estoque baixo vira alerta no Telegram', tab: 'Aviso' },
      ],
    },
    card: {
      title: 'Pedidos direto na planilha',
      description:
        'Cada pedido era copiado à mão para a planilha. Agora entra sozinho, o estoque baixa e a equipe recebe o aviso no Telegram.',
    },
  },
  crm: {
    meta: 'Sob medida · Integração · Exemplo',
    highlight: {
      titleLines: ['Site ligado ao', 'CRM com agente'],
      challenge: 'Os contatos do site caíam num e-mail que ninguém olhava, e muitos se perdiam.',
      deliveries: ['Contato do site vira lead no CRM', 'Agente qualifica com as perguntas do time', 'Vendedor avisado na hora'],
      stack: ['Next.js · NestJS · LangGraph · RabbitMQ · API do CRM', 'Webhooks em fila: nenhum contato se perde se o CRM cair'],
      cta: { label: 'Quero integrar assim', subject: 'sob-medida' },
      steps: [
        { title: 'Contato pelo site', caption: 'Os dados vão direto para o CRM', tab: 'Formulário' },
        { title: 'O agente qualifica', caption: 'Pergunta o que o vendedor precisa saber', tab: 'Agente' },
        { title: 'O vendedor é avisado', caption: 'Lead no funil com o resumo da conversa', tab: 'CRM' },
      ],
    },
    card: {
      title: 'Site ligado ao CRM com agente',
      description:
        'Os contatos do site se perdiam no e-mail. Agora viram lead no CRM, o agente qualifica e o vendedor é avisado na hora.',
    },
  },
}

// Order of the grid in Figma; the project in the highlight leaves its slot to the one it swaps with.
export const gridOrder: readonly ProjectSlug[] = ['landing', 'redesign', 'whatsapp', 'automacao', 'crm']
