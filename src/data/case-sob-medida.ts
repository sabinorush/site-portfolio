// Copy of the "Sistema sob medida" case (Figma 9:184 Loja virtual and the "Sob medida · variações" page).
// One object per solution; optional blocks are left out when a solution does not have them.
import type { FlowNodeProps } from '@/components/FlowNode'
import type { LayerCellProps } from '@/components/LayerCell'
import type { MetricProps } from '@/components/Metric'
import type { TelegramAlertTone } from '@/components/TelegramAlert'

export type SolutionId = 'loja-virtual' | 'site-uma-pagina' | 'site-crm' | 'automacao'

type Kpi = { label: string; value: string }

export type StoreProductId = 'tenis' | 'mochila' | 'camiseta' | 'bone'

export type StoreMock = {
  kind: 'store'
  tabs: { vitrine: string; checkout: string }
  vitrine: {
    heading: string
    seeAll: string
    products: { id: StoreProductId; name: string; price: string; options: string; badge?: { label: string; tone: 'new' | 'sale' } }[]
  }
  checkout: {
    heading: string
    options: { name: string; detail: string; selected?: boolean; positive?: boolean }[]
    /** Read by screen readers after the chosen option, which is marked only visually in Figma. */
    selectedLabel: string
    action: string
    summary: {
      heading: string
      lines: { label: string; value: string; positive?: boolean }[]
      total: { label: string; value: string }
    }
  }
}

export type LocalSiteMock = {
  kind: 'local-site'
  search: { query: string; url: string; title: string; description: string; address: string }
  page: { name: string; info: string; services: { name: string; price: string }[]; primaryAction: string; secondaryAction: string }
}

export type CrmMock = {
  kind: 'crm'
  landing: { eyebrow: string; title: string; fields: string[]; action: string }
  lead: { heading: string; name: string; details: string[] }
}

export type LogMock = {
  kind: 'log'
  rows: { time: string; text: string }[]
}

export type ProductMock = StoreMock | LocalSiteMock | CrmMock | LogMock

export type Solution = {
  id: SolutionId
  title: string
  challenge: string
  flow: FlowNodeProps[]
  product: {
    title: string
    /** Panel meta. The store panel has tabs instead (see StoreMock.tabs). */
    meta?: string
    mock: ProductMock
    kpis: Kpi[]
  }
  problems: { title: string; rows: { problem: string; solution: string }[] }
  layers: { title: string; meta: string; items: Omit<LayerCellProps, 'as' | 'className'>[] }
  metrics?: { title: string; meta: string; rows: Omit<MetricProps, 'className'>[][] }
  alerts?: { title: string; meta: string; bot: string; items: { tone: TelegramAlertTone; message: string; time: string }[] }
  /** Card shown in "Outros sistemas" while another solution is open. */
  offer: { title: string; body: string; chain: string }
}

const core = 'Núcleo'

const lojaVirtual: Solution = {
  id: 'loja-virtual',
  title: 'Loja virtual com back-end próprio',
  challenge:
    'Uma loja que vende no balcão e no Instagram quer vender online com a mesma confiança: o tamanho certo, o pagamento que o cliente prefere e a certeza de que o pedido chegou, sem depender de uma plataforma que cobra por venda.',
  flow: [
    { title: 'Vitrine', detail: 'busca, filtros, coleções' },
    { title: 'Produto', detail: 'tamanho, cor, estoque' },
    { title: 'Sacola', detail: 'totais, frete, desconto PIX' },
    { title: 'Checkout', detail: 'PIX · cartão · boleto', type: 'ai', badge: core },
    { title: 'Pedido', detail: 'acompanhado em Minha conta' },
  ],
  product: {
    title: 'Telas da loja',
    mock: {
      kind: 'store',
      tabs: { vitrine: 'Vitrine', checkout: 'Checkout' },
      vitrine: {
        heading: 'Novidades',
        seeAll: 'Ver tudo',
        products: [
          { id: 'tenis', name: 'Tênis Urbano', price: 'R$ 399,90', options: '38 · 39 · 40 · 41', badge: { label: 'Novo', tone: 'new' } },
          { id: 'mochila', name: 'Mochila 20 L', price: 'R$ 249,90', options: 'Preta · Azul' },
          { id: 'camiseta', name: 'Camiseta Básica', price: 'R$ 79,90', options: 'P · M · G · GG', badge: { label: '−20%', tone: 'sale' } },
          { id: 'bone', name: 'Boné Aba Curva', price: 'R$ 119,90', options: 'Único' },
        ],
      },
      checkout: {
        heading: 'Como você prefere pagar?',
        options: [
          { name: 'PIX', detail: '5% de desconto · R$ 693,21', selected: true, positive: true },
          { name: 'Cartão de crédito', detail: 'até 6x sem juros · R$ 729,70' },
          { name: 'Boleto', detail: '5% de desconto · compensa em até 3 dias úteis', positive: true },
        ],
        selectedLabel: 'opção escolhida',
        action: 'Gerar código PIX · R$ 693,21',
        summary: {
          heading: 'Seu pedido',
          lines: [
            { label: 'Tênis Urbano', value: 'R$ 399,90' },
            { label: 'Mochila 20 L', value: 'R$ 249,90' },
            { label: 'Camiseta Básica', value: 'R$ 79,90' },
            { label: 'Entrega', value: 'Grátis' },
            { label: 'Desconto PIX', value: '− R$ 36,49', positive: true },
          ],
          total: { label: 'Total', value: 'R$ 693,21' },
        },
      },
    },
    kpis: [
      { label: 'Pagamento', value: 'PIX, cartão, boleto' },
      { label: 'Versões', value: 'Desktop e celular' },
      { label: 'Testes', value: '3 camadas' },
    ],
  },
  problems: {
    title: 'Problema de produto → solução',
    rows: [
      { problem: 'Cliente não acha o tamanho ou a cor', solution: '→ Variações por tamanho e cor, com estoque de cada uma visível na página.' },
      { problem: 'Produto esgotado perde a venda', solution: '→ "Avise-me quando chegar": e-mail automático quando o estoque volta.' },
      { problem: 'Pagamento recusado vira desistência', solution: '→ Trocar para PIX ou boleto na mesma tela, sem refazer o pedido.' },
      { problem: 'PIX custa menos para a loja', solution: '→ 5% de desconto no PIX e no boleto, calculado igual na tela e no servidor.' },
      { problem: 'Lojista depende de alguém técnico', solution: '→ Painel para cadastrar produtos, ver pedidos e trocar o banner de promoção.' },
    ],
  },
  layers: {
    title: 'Arquitetura em camadas',
    meta: '8 camadas',
    items: [
      { layer: 'Interface', description: 'Loja em Next.js na Vercel e painel administrativo para o lojista.', tools: 'Next.js · Vercel' },
      {
        layer: 'API e regras',
        description: 'Regras de negócio em workflows com compensação: estoque e pedido mudam juntos ou nada muda.',
        tools: 'Node.js · TypeScript',
      },
      {
        layer: 'Autenticação',
        description: 'Token de acesso de 15 minutos com renovação de 7 dias, senha com hash e limite de tentativas no login.',
        tools: 'JWT · argon2 · rate limit',
      },
      {
        layer: 'Bancos de dados',
        description: 'Transação única para baixar estoque e criar o pedido; cache para catálogo e sessões.',
        tools: 'PostgreSQL · Redis',
      },
      {
        layer: 'Filas e eventos',
        description: 'E-mails, alertas de estoque e webhooks processados fora da requisição, com nova tentativa automática.',
        tools: 'Redis · jobs · retry',
      },
      {
        layer: 'Pagamentos e gateways',
        description:
          'PIX, cartão e boleto, frete e e-mail atrás de interfaces próprias; webhooks com assinatura conferida e sem processar duas vezes.',
        tools: 'Mercado Pago · Melhor Envio · Resend',
      },
      {
        layer: 'Segurança e LGPD',
        description:
          'Só os dados necessários, CPF apenas no checkout, consentimento registrado e opção de exportar ou excluir a conta. Preço nunca vem do navegador.',
        tools: 'HTTPS · CORS · Zod',
      },
      {
        layer: 'Observabilidade',
        description: 'Rastreamento, métricas e logs de cada pedido; alertas no Telegram quando algo foge do normal.',
        tools: 'OpenTelemetry · SigNoz · Telegram',
      },
    ],
  },
  metrics: {
    title: 'Métricas que eu acompanho',
    meta: 'SigNoz · valores de exemplo',
    rows: [
      [
        { label: 'Erro no checkout', value: '0,3%', hint: 'alerta acima de 2% em 5 min' },
        { label: 'Resposta da API (p95)', value: '240 ms', hint: 'alerta acima de 800 ms' },
        { label: 'Pagamentos recusados', value: '4,1%', hint: 'separado por PIX, cartão e boleto' },
      ],
      [
        { label: 'Fila de jobs', value: '12', hint: 'alerta se algum job espera mais de 2 min' },
        { label: 'Sacola → pedido', value: '3,8%', hint: 'queda brusca indica problema no checkout' },
        { label: 'Webhooks com falha', value: '0', hint: 'todo pagamento confirmado chega ao pedido' },
      ],
    ],
  },
  alerts: {
    title: 'Alertas no Telegram',
    meta: 'exemplo',
    bot: 'Monitor da loja',
    items: [
      {
        tone: 'danger',
        message: 'Alerta: erro no checkout em 4,2% nos últimos 5 min (limite 2%). Rastro mais lento: pagamento por cartão, 3,1 s.',
        time: '21:14',
      },
      { tone: 'warning', message: 'Fila de e-mails com 38 jobs esperando há mais de 2 min.', time: '21:16' },
      { tone: 'resolved', message: 'Resolvido: erro no checkout voltou a 0,3%. Duração do incidente: 9 min.', time: '21:23' },
    ],
  },
  offer: {
    title: 'Loja virtual',
    body: 'Loja com back-end próprio: PIX, cartão e boleto, estoque por variação e painel para o lojista.',
    chain: 'vitrine → checkout → pedido',
  },
}

const siteUmaPagina: Solution = {
  id: 'site-uma-pagina',
  title: 'Site de uma página que coloca o negócio no Google',
  challenge:
    'Uma barbearia vive de indicação e do Instagram. Quem procura "barbearia perto de mim" no Google não encontra ela, e quem encontra não acha o horário, os preços nem um jeito rápido de agendar.',
  flow: [
    { title: 'Busca no Google', detail: 'barbearia perto de mim' },
    { title: 'Perfil da Empresa', detail: 'mapa, horário, fotos' },
    { title: 'Clique no site', detail: 'pela busca ou pelo perfil' },
    { title: 'Página do negócio', detail: 'serviços, preços, localização', type: 'ai', badge: core },
    { title: 'Contato em um toque', detail: 'WhatsApp · ligar · rota' },
  ],
  product: {
    title: 'Como o cliente encontra',
    meta: 'Google · Página',
    mock: {
      kind: 'local-site',
      search: {
        query: 'barbearia perto de mim',
        url: 'navalhabarbearia.com.br',
        title: 'Barbearia Navalha · Corte e barba no Jaraguá',
        description: 'Aberto hoje até 20h. Corte R$ 45, barba R$ 35. Agende pelo WhatsApp.',
        address: 'Rua das Palmeiras, 120 · Jaraguá · 1,2 km',
      },
      page: {
        name: 'Barbearia Navalha',
        info: 'Jaraguá, São Paulo · aberto até 20h',
        services: [
          { name: 'Corte', price: 'R$ 45' },
          { name: 'Barba', price: 'R$ 35' },
          { name: 'Corte + barba', price: 'R$ 70' },
        ],
        primaryAction: 'Agendar no WhatsApp',
        secondaryAction: 'Como chegar',
      },
    },
    kpis: [
      { label: 'Domínio', value: 'próprio' },
      { label: 'Feito para', value: 'celular' },
      { label: 'Atualização', value: 'sem código' },
    ],
  },
  problems: {
    title: 'Problema do negócio → solução',
    rows: [
      {
        problem: 'Quem procura no Google não acha',
        solution: '→ SEO local: título, descrição e dados de negócio local, ligados ao Perfil da Empresa no Google.',
      },
      { problem: 'Cliente abre no celular e desiste', solution: '→ Página leve, feita primeiro para o celular, que abre rápido até no 4G.' },
      { problem: 'Ninguém sabe preço nem horário', solution: '→ Serviços, preços e horário de funcionamento à vista, sem precisar perguntar.' },
      { problem: 'Contato dá trabalho', solution: '→ Botões de WhatsApp, ligar e rota no mapa sempre a um toque.' },
      { problem: 'Depender de alguém para mudar um preço', solution: '→ Textos, fotos e preços editáveis num painel simples.' },
    ],
  },
  layers: {
    title: 'Como fica no ar',
    meta: '4 partes',
    items: [
      {
        layer: 'Página',
        description: 'Uma página estática gerada antes de publicar: abre rápido e quase não tem o que quebrar.',
        tools: 'Next.js · Tailwind',
      },
      {
        layer: 'Hospedagem e domínio',
        description: 'Hospedagem em CDN com custo baixo, domínio próprio e HTTPS automático.',
        tools: 'Cloudflare Pages · DNS',
      },
      {
        layer: 'Busca no Google',
        description: 'Sitemap, meta tags, dados estruturados de negócio local e cadastro no Search Console.',
        tools: 'Schema.org · Search Console',
      },
      {
        layer: 'Medição',
        description: 'Quantos clicaram em WhatsApp, ligar e rota, para saber se o site traz cliente.',
        tools: 'Google Analytics',
      },
    ],
  },
  offer: {
    title: 'Site de uma página',
    body: 'Rápido, com serviços ou cardápio, contato direto e otimizado para busca local no Google.',
    chain: 'Google → página → contato',
  },
}

const siteCrm: Solution = {
  id: 'site-crm',
  title: 'Site que entrega leads prontos para o CRM',
  challenge:
    'Uma escola de idiomas investe em anúncios no Google e no Instagram, mas não sabe qual campanha vira matrícula. O formulário do site cai num e-mail que ninguém olha no fim de semana.',
  flow: [
    { title: 'Anúncio ou busca', detail: 'Google Ads · Instagram' },
    { title: 'Landing page', detail: 'curso, preço, aula grátis' },
    { title: 'Formulário', detail: 'nome, WhatsApp, curso + origem' },
    { title: 'Integração', detail: 'webhook → fila → API do CRM', type: 'ai', badge: core },
    { title: 'Vendedor avisado', detail: 'lead no CRM + aviso na hora' },
  ],
  product: {
    title: 'Página e lead',
    meta: 'Landing · CRM',
    mock: {
      kind: 'crm',
      landing: {
        eyebrow: 'Aula experimental grátis',
        title: 'Inglês para negócios em 6 meses',
        fields: ['Nome', 'WhatsApp', 'Curso: Inglês para negócios'],
        action: 'Quero minha aula',
      },
      lead: {
        heading: 'Novo lead no CRM · 09:12',
        name: 'Juliana Alves',
        details: ['origem: google / cpc', 'campanha: ingles-negocios', 'curso: Inglês para negócios', 'vendedor: Rafael · avisado'],
      },
    },
    kpis: [
      { label: 'Origem', value: 'em todo lead' },
      { label: 'Aviso', value: 'em minutos' },
      { label: 'Duplicados', value: 'barrados' },
    ],
  },
  problems: {
    title: 'Problema do negócio → solução',
    rows: [
      {
        problem: 'Não sabe qual anúncio traz matrícula',
        solution: '→ Origem, campanha e anúncio gravados em cada lead, do clique até a matrícula.',
      },
      { problem: 'Formulário cai num e-mail esquecido', solution: '→ Lead criado no CRM na hora, sem ninguém digitar nada.' },
      { problem: 'Lead esfria no fim de semana', solution: '→ Vendedor avisado em minutos, com o que a pessoa preencheu.' },
      { problem: 'Formulário longo afasta', solution: '→ Três campos, validação na hora e o resto perguntado na conversa.' },
      { problem: 'Spam e lead repetido', solution: '→ Proteção contra robôs, e o mesmo telefone nunca vira dois leads.' },
    ],
  },
  layers: {
    title: 'Arquitetura em camadas',
    meta: '4 camadas',
    items: [
      {
        layer: 'Landing page',
        description: 'Uma página por curso ou campanha, rápida e medida, com o formulário no topo.',
        tools: 'Next.js · Vercel',
      },
      {
        layer: 'Captura e origem',
        description: 'Campanha e clique do anúncio guardados com o lead; consentimento da LGPD registrado.',
        tools: 'UTM · gclid · Zod',
      },
      {
        layer: 'Integração com o CRM',
        description: 'Webhook entra numa fila e vai para a API do CRM com nova tentativa; nunca entra duas vezes.',
        tools: 'Node.js · fila · RD Station',
      },
      {
        layer: 'Medição',
        description: 'Matrícula enviada de volta ao Google e ao Meta, para os anúncios otimizarem pelo que vende.',
        tools: 'GA4 · API de conversões',
      },
    ],
  },
  metrics: {
    title: 'Leads que eu acompanho',
    meta: 'valores de exemplo',
    rows: [
      [
        { label: 'Leads no mês', value: '128', hint: 'site e anúncios' },
        { label: 'Google Ads', value: '46', hint: 'R$ 18 por lead' },
        { label: 'Instagram', value: '39', hint: 'R$ 22 por lead' },
      ],
      [
        { label: 'Orgânico', value: '31', hint: 'busca e indicação' },
        { label: 'Primeiro contato', value: '6 min', hint: 'meta: até 15 min' },
        { label: 'Viraram matrícula', value: '17', hint: '13% dos leads' },
      ],
    ],
  },
  alerts: {
    title: 'Avisos para o vendedor',
    meta: 'exemplo',
    bot: 'Leads da escola',
    items: [
      {
        tone: 'resolved',
        message: 'Novo lead: Juliana, Inglês para negócios. Origem: Google Ads, campanha ingles-negocios.',
        time: '09:12',
      },
      { tone: 'warning', message: 'Juliana está sem contato há 15 min. Passando para o próximo vendedor.', time: '09:27' },
      {
        tone: 'resolved',
        message: 'Matrícula fechada: Juliana, Inglês para negócios. Conversão enviada ao Google Ads.',
        time: '16:40',
      },
    ],
  },
  offer: {
    title: 'Site + CRM',
    body: 'Todo formulário do site vira lead no CRM, com origem e campanha, e o vendedor é avisado na hora.',
    chain: 'formulário → webhook → CRM',
  },
}

const automacao: Solution = {
  id: 'automacao',
  title: 'Pedidos andando sozinhos entre os sistemas',
  challenge:
    'Uma distribuidora recebe pedidos por e-mail e WhatsApp. Alguém copia cada um para a planilha, depois para o ERP, e avisa o estoque por mensagem. Um erro de digitação vira entrega errada, e ninguém sabe onde o pedido parou.',
  flow: [
    { title: 'Pedido chega', detail: 'e-mail · WhatsApp · formulário' },
    { title: 'Leitura', detail: 'itens, quantidades, cliente' },
    { title: 'Conferência', detail: 'catálogo, preço, estoque' },
    { title: 'Lançamento', detail: 'ERP + planilha de separação', type: 'ai', badge: core },
    { title: 'Avisos', detail: 'equipe e cliente a cada etapa' },
  ],
  product: {
    title: 'Um pedido de ponta a ponta',
    meta: 'execução',
    mock: {
      kind: 'log',
      rows: [
        { time: '08:12', text: 'Pedido #1043 recebido por e-mail: Mercado Bom Preço' },
        { time: '08:12', text: '14 itens lidos e conferidos com o catálogo' },
        { time: '08:13', text: 'Lançado no ERP com o número 58211' },
        { time: '08:13', text: 'Planilha de separação atualizada' },
        { time: '08:13', text: 'Estoque avisado no grupo da equipe' },
        { time: '10:40', text: 'Cliente avisado: pedido saiu para entrega' },
      ],
    },
    kpis: [
      { label: 'Copiar e colar', value: 'nenhum' },
      { label: 'Erros', value: 'param antes' },
      { label: 'Histórico', value: 'completo' },
    ],
  },
  problems: {
    title: 'Problema do negócio → solução',
    rows: [
      { problem: 'Copiar e colar entre sistemas', solution: '→ O pedido é lido uma vez e lançado no ERP e na planilha automaticamente.' },
      {
        problem: 'Erro de digitação vira entrega errada',
        solution: '→ Produto, preço e estoque conferidos antes de lançar; o que não bate vai para uma pessoa.',
      },
      { problem: 'Estoque fica sabendo tarde', solution: '→ Aviso no grupo da equipe com a lista de separação assim que o pedido entra.' },
      { problem: 'Cliente liga perguntando do pedido', solution: '→ Mensagem automática a cada mudança de etapa.' },
      {
        problem: 'Ninguém percebe quando a automação falha',
        solution: '→ Fila com nova tentativa e alerta para uma pessoa quando não resolve sozinha.',
      },
    ],
  },
  layers: {
    title: 'Arquitetura em camadas',
    meta: '4 camadas',
    items: [
      {
        layer: 'Gatilhos',
        description: 'E-mail, webhook do WhatsApp, formulário ou horário agendado iniciam o fluxo.',
        tools: 'IMAP · webhooks · cron',
      },
      {
        layer: 'Orquestração',
        description: 'Fluxos no n8n para o que muda muito; serviço em Node.js para o que precisa de regra e teste.',
        tools: 'n8n · Node.js',
      },
      {
        layer: 'Integrações',
        description: 'ERP, planilha, WhatsApp e e-mail atrás de interfaces próprias: trocar um não quebra o resto.',
        tools: 'API do ERP · Google Sheets',
      },
      {
        layer: 'Confiabilidade',
        description: 'Cada passo em fila, com nova tentativa e sem lançar o mesmo pedido duas vezes.',
        tools: 'Redis · retry · idempotência',
      },
    ],
  },
  metrics: {
    title: 'Execuções que eu acompanho',
    meta: 'valores de exemplo',
    rows: [
      [
        { label: 'Pedidos hoje', value: '86', hint: '62 por e-mail, 24 por WhatsApp' },
        { label: 'Tempo até o ERP', value: '40 s', hint: 'do recebimento ao lançamento' },
        { label: 'Para conferência', value: '3', hint: 'itens que não bateram' },
      ],
      [
        { label: 'Falhas com nova tentativa', value: '2', hint: 'resolvidas sozinhas' },
        { label: 'Falhas para uma pessoa', value: '0', hint: 'alerta se passar de 10 min' },
        { label: 'Avisos enviados', value: '172', hint: 'equipe e clientes' },
      ],
    ],
  },
  alerts: {
    title: 'Alertas no Telegram',
    meta: 'exemplo',
    bot: 'Monitor dos pedidos',
    items: [
      {
        tone: 'danger',
        message: 'Pedido #1051 não entrou no ERP: produto PRD-220 sem cadastro. Separação pausada.',
        time: '11:02',
      },
      { tone: 'warning', message: 'API do ERP lenta: 3 pedidos na fila há mais de 5 min.', time: '11:20' },
      { tone: 'resolved', message: 'Pedido #1051 lançado depois do cadastro do produto. Fila zerada.', time: '11:34' },
    ],
  },
  offer: {
    title: 'Automação de processos',
    body: 'Pedidos, planilhas e avisos para a equipe andando sozinhos, sem copiar e colar entre sistemas.',
    chain: 'pedido → planilha → aviso',
  },
}

export const caseSobMedida = {
  /** Order of the cards in "Outros sistemas"; the open solution is left out. */
  solutions: [lojaVirtual, siteUmaPagina, siteCrm, automacao],
  defaultSolution: 'loja-virtual' as SolutionId,
  sectionLabel: 'Case: sistema sob medida',
  othersTitle: 'Outros sistemas sob medida que eu construo',
  offerAction: 'Ver solução →',
}
