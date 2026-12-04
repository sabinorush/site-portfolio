export type Localized = { pt: string; en: string }

// Formato internacional só com dígitos, ex.: 5511987654321. Vazio abre o WhatsApp para escolher o contato.
export const WHATSAPP_NUMBER = ''

export const EMAIL = 'gustavosabinodev@outlook.com'

export const socialLinks = {
  linkedin: 'https://www.linkedin.com/in/gustavosabino/',
  github: 'https://github.com/sabinorush',
}

export const whatsappMessages = {
  generic: {
    pt: 'Olá, Gustavo! Vi seu site e quero conversar sobre um projeto.',
    en: "Hi Gustavo! I saw your website and I'd like to talk about a project.",
  },
} satisfies Record<string, Localized>

export const businessTypes: Localized[] = [
  { pt: 'Clínicas e consultórios', en: 'Clinics' },
  { pt: 'Salões e barbearias', en: 'Salons & barbershops' },
  { pt: 'Restaurantes e delivery', en: 'Restaurants & delivery' },
  { pt: 'Lojas e e-commerce', en: 'Shops & e-commerce' },
  { pt: 'Academias e estúdios', en: 'Gyms & studios' },
  { pt: 'Escritórios de advocacia', en: 'Law firms' },
  { pt: 'Imobiliárias', en: 'Real estate' },
  { pt: 'Prestadores de serviço', en: 'Service providers' },
  { pt: 'Distribuidoras', en: 'Distributors' },
  { pt: 'Energia solar', en: 'Solar energy' },
  { pt: 'Transportadoras', en: 'Logistics companies' },
  { pt: 'Indústrias', en: 'Manufacturers' },
]

export type Service = {
  icon: 'Globe' | 'Bot' | 'Plug' | 'LayoutDashboard'
  title: Localized
  pitch: Localized
  includes: Localized[]
  whatsapp: Localized
  highlight?: boolean
}

export const services: Service[] = [
  {
    icon: 'Globe',
    title: { pt: 'Sites e landing pages', en: 'Websites & landing pages' },
    pitch: {
      pt: 'Um site rápido e bonito que aparece no Google e transforma visita em mensagem no seu WhatsApp.',
      en: 'A fast, good-looking site that shows up on Google and turns visits into WhatsApp messages.',
    },
    includes: [
      { pt: 'Design sob medida, sem template genérico', en: 'Custom design, no generic template' },
      { pt: 'Funciona perfeito no celular', en: 'Works perfectly on mobile' },
      { pt: 'Otimizado para o Google (SEO local)', en: 'Optimized for Google (local SEO)' },
      { pt: 'Formulários que já caem no seu CRM', en: 'Forms that land straight in your CRM' },
    ],
    whatsapp: {
      pt: 'Olá, Gustavo! Quero um orçamento de site para a minha empresa.',
      en: "Hi Gustavo! I'd like a quote for a website for my company.",
    },
  },
  {
    icon: 'Bot',
    title: { pt: 'Agentes de IA para atendimento', en: 'AI agents for customer service' },
    pitch: {
      pt: 'Um atendente virtual que responde seus clientes no WhatsApp ou no site, 24 horas por dia, com as informações da sua empresa.',
      en: 'A virtual assistant that answers your customers on WhatsApp or your site, 24/7, using your company information.',
    },
    includes: [
      { pt: 'Responde dúvidas, preços e horários', en: 'Answers questions, prices and hours' },
      { pt: 'Agenda horários e envia lembretes', en: 'Books appointments and sends reminders' },
      { pt: 'Qualifica o lead antes de passar para o vendedor', en: 'Qualifies leads before handing over to sales' },
      { pt: 'Passa a conversa para um humano quando precisa', en: 'Hands off to a human when needed' },
    ],
    whatsapp: {
      pt: 'Olá, Gustavo! Quero saber mais sobre um agente de IA para atender meus clientes.',
      en: "Hi Gustavo! I'd like to know more about an AI agent to serve my customers.",
    },
    highlight: true,
  },
  {
    icon: 'Plug',
    title: { pt: 'Integração com CRM e automações', en: 'CRM integration & automations' },
    pitch: {
      pt: 'Seu WhatsApp, site e planilhas conversando com o CRM: cada lead entra no funil sozinho e nenhum contato se perde.',
      en: 'Your WhatsApp, website and spreadsheets talking to your CRM: every lead enters the pipeline on its own and no contact is lost.',
    },
    includes: [
      { pt: 'Leads do WhatsApp e do site direto no CRM', en: 'WhatsApp and website leads straight into the CRM' },
      { pt: 'Vendedor avisado na hora, com o histórico', en: 'Sales rep notified instantly, with full history' },
      { pt: 'Follow-up automático para não esfriar o lead', en: 'Automatic follow-ups so leads never go cold' },
      { pt: 'Dados sincronizados entre CRM, planilhas e sistemas', en: 'Data synced across CRM, spreadsheets and systems' },
    ],
    whatsapp: {
      pt: 'Olá, Gustavo! Quero integrar meu WhatsApp e meu site com o CRM da minha empresa.',
      en: "Hi Gustavo! I'd like to connect my WhatsApp and website to my company's CRM.",
    },
  },
  {
    icon: 'LayoutDashboard',
    title: { pt: 'Sistemas sob medida', en: 'Custom software' },
    pitch: {
      pt: 'Quando nenhuma ferramenta pronta encaixa no seu processo, eu construo o sistema do jeito que sua empresa trabalha.',
      en: 'When no off-the-shelf tool fits your process, I build the system around the way your company works.',
    },
    includes: [
      { pt: 'CRM próprio, feito para o seu funil', en: 'Your own CRM, built for your pipeline' },
      { pt: 'Painéis com faturamento, metas e clientes', en: 'Dashboards with revenue, goals and customers' },
      { pt: 'Fluxos de aprovação, documentos e etapas', en: 'Approval flows, documents and stages' },
      { pt: 'Portal para seus clientes acompanharem pedidos', en: 'Portal for customers to track their orders' },
    ],
    whatsapp: {
      pt: 'Olá, Gustavo! Quero conversar sobre um sistema sob medida para a minha empresa.',
      en: "Hi Gustavo! I'd like to talk about custom software for my company.",
    },
  },
]

export const integrations: Localized[] = [
  { pt: 'WhatsApp', en: 'WhatsApp' },
  { pt: 'RD Station', en: 'RD Station' },
  { pt: 'HubSpot', en: 'HubSpot' },
  { pt: 'Pipedrive', en: 'Pipedrive' },
  { pt: 'Kommo', en: 'Kommo' },
  { pt: 'Google Agenda', en: 'Google Calendar' },
  { pt: 'Google Planilhas', en: 'Google Sheets' },
  { pt: 'Seu sistema, via API', en: 'Your system, via API' },
]

export const steps: { title: Localized; text: Localized }[] = [
  {
    title: { pt: 'Conversa', en: 'Chat' },
    text: {
      pt: 'Você me conta pelo WhatsApp como funciona seu negócio e o que está travando.',
      en: 'You tell me on WhatsApp how your business works and what is holding it back.',
    },
  },
  {
    title: { pt: 'Proposta', en: 'Proposal' },
    text: {
      pt: 'Te mando uma proposta clara: o que será feito, prazo e valor. Sem letra miúda.',
      en: 'I send you a clear proposal: scope, timeline and price. No fine print.',
    },
  },
  {
    title: { pt: 'Construção', en: 'Build' },
    text: {
      pt: 'Desenvolvo e te mostro o andamento. Você aprova cada etapa antes de seguir.',
      en: 'I build it and show you progress. You approve each step before we move on.',
    },
  },
  {
    title: { pt: 'Entrega e suporte', en: 'Launch & support' },
    text: {
      pt: 'Coloco no ar, te ensino a usar e continuo por perto para ajustes.',
      en: 'I put it live, show you how to use it and stay around for adjustments.',
    },
  },
]

export const differentials: { title: Localized; text: Localized }[] = [
  {
    title: { pt: 'Você fala direto comigo', en: 'You talk directly to me' },
    text: {
      pt: 'Sem intermediário e sem atendimento de agência: quem conversa com você é quem constrói.',
      en: 'No middleman, no agency account manager: the person you talk to is the one building it.',
    },
  },
  {
    title: { pt: 'Engenharia de verdade', en: 'Real engineering' },
    text: {
      pt: 'Sou desenvolvedor back-end. Seu site e seu agente são feitos com código, não montados em ferramenta pronta.',
      en: 'I am a back-end developer. Your site and agent are built with code, not assembled from a no-code tool.',
    },
  },
  {
    title: { pt: 'O projeto é seu', en: 'You own it' },
    text: {
      pt: 'Domínio, código e dados ficam no seu nome. Nada de ficar preso a mensalidade de plataforma.',
      en: 'Domain, code and data stay in your name. No lock-in to a platform subscription.',
    },
  },
]

export const faq: { q: Localized; a: Localized }[] = [
  {
    q: { pt: 'Quanto custa?', en: 'How much does it cost?' },
    a: {
      pt: 'Depende do tamanho do projeto. Me chama no WhatsApp, entendo o que sua empresa precisa e te passo um orçamento fechado, sem compromisso.',
      en: 'It depends on the project size. Message me on WhatsApp, I will understand what you need and send a fixed quote, no strings attached.',
    },
  },
  {
    q: { pt: 'Quanto tempo leva?', en: 'How long does it take?' },
    a: {
      pt: 'Uma landing page costuma ficar pronta em 1 a 2 semanas. Agentes de IA, integrações e sistemas variam conforme o escopo; o prazo vem escrito na proposta.',
      en: 'A landing page usually takes 1 to 2 weeks. AI agents and systems vary with integrations; the timeline is written in the proposal.',
    },
  },
  {
    q: { pt: 'O agente de IA vai substituir meu atendimento?', en: 'Will the AI agent replace my staff?' },
    a: {
      pt: 'Ele cuida do repetitivo (dúvidas, horários, preços, agendamentos) e passa para você ou sua equipe quando a conversa precisa de um humano.',
      en: 'It handles the repetitive part (questions, hours, prices, bookings) and hands the conversation to you or your team when a human is needed.',
    },
  },
  {
    q: { pt: 'Funciona com o CRM que eu já uso?', en: 'Does it work with the CRM I already use?' },
    a: {
      pt: 'Na maioria dos casos, sim. CRMs como RD Station, HubSpot, Pipedrive e Kommo têm API, e é por ela que conecto seu WhatsApp, site e agente de IA.',
      en: 'In most cases, yes. CRMs like RD Station, HubSpot, Pipedrive and Kommo have APIs, which is how I connect your WhatsApp, website and AI agent.',
    },
  },
  {
    q: { pt: 'Não tenho CRM. E agora?', en: "I don't have a CRM. What now?" },
    a: {
      pt: 'A gente avalia junto: dá para começar com um CRM pronto e barato, ou construir um sistema sob medida se o seu processo for muito específico.',
      en: 'We figure it out together: you can start with an affordable off-the-shelf CRM, or I build custom software if your process is very specific.',
    },
  },
  {
    q: { pt: 'Preciso entender de tecnologia?', en: 'Do I need to be tech-savvy?' },
    a: {
      pt: 'Não. Eu cuido da parte técnica, do domínio à hospedagem, e te explico tudo em português claro.',
      en: 'No. I take care of the technical side, from domain to hosting, and explain everything in plain language.',
    },
  },
  {
    q: { pt: 'E depois que ficar pronto?', en: 'What happens after launch?' },
    a: {
      pt: 'Você pode seguir com um plano de manutenção mensal ou me chamar só quando precisar de ajustes.',
      en: 'You can keep a monthly maintenance plan or just call me when you need changes.',
    },
  },
]

export type ChatMessage = { from: 'client' | 'agent'; text: Localized }

export type ChatScript = {
  business: string
  status: Localized
  caption: Localized
  messages: ChatMessage[]
}

export const heroChat: ChatScript = {
  business: 'Barbearia do Rafa',
  status: { pt: 'online agora · 03:12', en: 'online now · 3:12am' },
  caption: { pt: 'Exemplo de agente de IA atendendo de madrugada', en: 'Example AI agent answering at 3am' },
  messages: [
    { from: 'client', text: { pt: 'Oi! Vocês têm horário amanhã à tarde?', en: 'Hi! Do you have anything tomorrow afternoon?' } },
    {
      from: 'agent',
      text: {
        pt: 'Oi! Tenho 14h, 15h30 e 17h com o Rafa. Qual fica melhor pra você?',
        en: 'Hi! I have 2pm, 3:30pm and 5pm with Rafa. Which works best for you?',
      },
    },
    { from: 'client', text: { pt: '15h30. Quanto fica corte e barba?', en: '3:30pm. How much for haircut and beard?' } },
    {
      from: 'agent',
      text: {
        pt: 'Corte + barba sai R$ 70. Agendei amanhã às 15h30 ✅ Te mando um lembrete 1h antes.',
        en: 'Haircut + beard is $25. Booked tomorrow at 3:30pm ✅ I will remind you 1h before.',
      },
    },
  ],
}

export const clinicChat: ChatScript = {
  business: 'Clínica Sorriso Leve',
  status: { pt: 'online agora · 21:47', en: 'online now · 9:47pm' },
  caption: { pt: 'Agente agendando fora do horário da recepção', en: 'Agent booking after front-desk hours' },
  messages: [
    { from: 'client', text: { pt: 'Boa noite! Vocês fazem clareamento?', en: 'Good evening! Do you do teeth whitening?' } },
    {
      from: 'agent',
      text: {
        pt: 'Boa noite! Fazemos sim 😊 Começa com uma avaliação gratuita de 30 min. Quer agendar?',
        en: 'Good evening! We do 😊 It starts with a free 30-min assessment. Want to book one?',
      },
    },
    { from: 'client', text: { pt: 'Quero. Sábado de manhã dá?', en: 'Yes. Does Saturday morning work?' } },
    {
      from: 'agent',
      text: {
        pt: 'Sábado tenho 9h ou 10h30 com a Dra. Paula. Qual prefere?',
        en: 'Saturday I have 9am or 10:30am with Dr. Paula. Which one?',
      },
    },
    { from: 'client', text: { pt: '9h', en: '9am' } },
    {
      from: 'agent',
      text: {
        pt: 'Pronto! Avaliação sábado às 9h ✅ Na sexta te mando a confirmação por aqui.',
        en: 'Done! Assessment Saturday at 9am ✅ I will send a confirmation here on Friday.',
      },
    },
  ],
}

export const pizzeriaSite = {
  domain: 'cantinadanonna.com.br',
  name: 'Cantina da Nonna',
  tagline: { pt: 'Pizza de fermentação natural, assada no forno a lenha', en: 'Sourdough pizza, baked in a wood-fired oven' },
  menu: [
    { name: 'Margherita', price: { pt: 'R$ 58', en: '$18' } },
    { name: 'Calabresa', price: { pt: 'R$ 62', en: '$19' } },
    { name: 'Quattro Formaggi', price: { pt: 'R$ 69', en: '$22' } },
    { name: 'Funghi', price: { pt: 'R$ 66', en: '$21' } },
  ],
  hours: { pt: 'Ter a Dom · 18h às 23h', en: 'Tue to Sun · 6pm to 11pm' },
  address: 'Rua das Oliveiras, 120',
}

export const deliveryFlow = {
  business: 'Empório Verde',
  steps: [
    { pt: 'Pedido chega no WhatsApp', en: 'Order arrives on WhatsApp' },
    { pt: 'Agente confirma itens, endereço e pagamento', en: 'Agent confirms items, address and payment' },
    { pt: 'Pedido entra na planilha', en: 'Order is added to the spreadsheet' },
    { pt: 'Equipe recebe aviso para separar', en: 'Team is notified to pick the order' },
    { pt: 'Cliente recebe: “saiu para entrega 🛵”', en: 'Customer gets: “out for delivery 🛵”' },
  ] satisfies Localized[],
  orders: [
    { id: '#1041', customer: 'Marcos', total: { pt: 'R$ 54,90', en: '$18.90' } },
    { id: '#1042', customer: 'Juliana', total: { pt: 'R$ 112,30', en: '$36.30' } },
    { id: '#1043', customer: 'Ana', total: { pt: 'R$ 86,50', en: '$27.50' } },
  ],
}

export const crmFunnel = {
  business: 'Sol Nascente Energia',
  stages: [
    { pt: 'Novo lead', en: 'New lead' },
    { pt: 'Qualificado', en: 'Qualified' },
    { pt: 'Proposta', en: 'Proposal' },
  ] satisfies Localized[],
  lead: {
    name: 'Carlos Mendes',
    detail: { pt: 'Conta de R$ 480/mês · Campinas', en: '$480/month bill · Austin' },
  },
  others: [
    { stage: 0, name: 'Fernanda L.' },
    { stage: 1, name: 'Paulo R.' },
    { stage: 2, name: 'Mariana S.' },
    { stage: 2, name: 'Jorge A.' },
  ],
  // stage: coluna em que o lead está a cada evento
  events: [
    { stage: 0, text: { pt: 'Lead chegou pelo WhatsApp e foi criado no CRM', en: 'Lead came in on WhatsApp and was created in the CRM' } },
    { stage: 1, text: { pt: 'Agente de IA qualificou: residencial, conta de R$ 480', en: 'AI agent qualified: residential, $480 bill' } },
    { stage: 1, text: { pt: 'Vendedor Rafael avisado no WhatsApp com o histórico', en: 'Sales rep Rafael notified on WhatsApp with the history' } },
    { stage: 2, text: { pt: 'Proposta gerada e enviada ao cliente', en: 'Proposal generated and sent to the customer' } },
    { stage: 2, text: { pt: 'Follow-up automático agendado para daqui a 2 dias', en: 'Automatic follow-up scheduled in 2 days' } },
  ] satisfies { stage: number; text: Localized }[],
}

export const salesDashboard = {
  business: 'Distribuidora Rota Norte',
  // faturamento mensal em milhares
  months: [
    { label: { pt: 'Jun', en: 'Jun' }, value: 318 },
    { label: { pt: 'Jul', en: 'Jul' }, value: 342 },
    { label: { pt: 'Ago', en: 'Aug' }, value: 335 },
    { label: { pt: 'Set', en: 'Sep' }, value: 361 },
    { label: { pt: 'Out', en: 'Oct' }, value: 381 },
    { label: { pt: 'Nov', en: 'Nov' }, value: 412 },
  ],
  orders: 1284,
  inactiveClients: 12,
  topClient: { name: 'Mercado Central', value: 38 },
}

export type CaseStudy = {
  id: 'clinic' | 'pizzeria' | 'crm' | 'dashboard' | 'delivery'
  service: Localized
  business: string
  segment: Localized
  problem: Localized
  solution: Localized
  features: Localized[]
  whatsapp: Localized
}

export const cases: CaseStudy[] = [
  {
    id: 'clinic',
    service: { pt: 'Agente de IA', en: 'AI agent' },
    business: clinicChat.business,
    segment: { pt: 'Clínica odontológica', en: 'Dental clinic' },
    problem: {
      pt: 'A recepção passava o dia respondendo as mesmas perguntas, e as mensagens que chegavam à noite ficavam sem resposta até o dia seguinte.',
      en: 'The front desk spent the day answering the same questions, and messages sent at night went unanswered until the next day.',
    },
    solution: {
      pt: 'Um agente de IA no WhatsApp que tira dúvidas sobre tratamentos, marca avaliações direto na agenda e confirma a consulta um dia antes.',
      en: 'An AI agent on WhatsApp that answers treatment questions, books assessments straight into the calendar and confirms the visit a day before.',
    },
    features: [
      { pt: 'Agenda integrada, sem conflito de horário', en: 'Calendar integration, no double bookings' },
      { pt: 'Confirmação automática na véspera', en: 'Automatic confirmation the day before' },
      { pt: 'Casos de urgência vão direto para a recepção', en: 'Urgent cases go straight to the front desk' },
    ],
    whatsapp: {
      pt: 'Olá, Gustavo! Vi o exemplo da clínica e quero um agente de IA parecido para o meu negócio.',
      en: 'Hi Gustavo! I saw the clinic example and want a similar AI agent for my business.',
    },
  },
  {
    id: 'pizzeria',
    service: { pt: 'Site', en: 'Website' },
    business: pizzeriaSite.name,
    segment: { pt: 'Pizzaria', en: 'Pizzeria' },
    problem: {
      pt: 'Só existia no Instagram. Quem procurava no Google não achava cardápio, horário nem endereço, e acabava pedindo no concorrente.',
      en: 'It only existed on Instagram. People searching on Google could not find the menu, hours or address, and ordered elsewhere.',
    },
    solution: {
      pt: 'Um site rápido com cardápio, horários, mapa e botão para pedir pelo WhatsApp, preparado para aparecer nas buscas da região.',
      en: 'A fast site with menu, hours, map and an order-on-WhatsApp button, set up to show up in local searches.',
    },
    features: [
      { pt: 'Cardápio fácil de atualizar', en: 'Menu that is easy to update' },
      { pt: 'Otimizado para buscas locais no Google', en: 'Optimized for local Google searches' },
      { pt: 'Pedido em um toque pelo WhatsApp', en: 'One-tap ordering via WhatsApp' },
    ],
    whatsapp: {
      pt: 'Olá, Gustavo! Vi o exemplo da pizzaria e quero um site parecido para o meu negócio.',
      en: 'Hi Gustavo! I saw the pizzeria example and want a similar website for my business.',
    },
  },
  {
    id: 'crm',
    service: { pt: 'Integração com CRM', en: 'CRM integration' },
    business: crmFunnel.business,
    segment: { pt: 'Energia solar', en: 'Solar energy' },
    problem: {
      pt: 'Os leads chegavam pelo WhatsApp e pelo site, mas só iam para o CRM quando alguém lembrava de cadastrar. Muitos esfriavam antes do primeiro contato.',
      en: 'Leads came in through WhatsApp and the website, but only reached the CRM when someone remembered to add them. Many went cold before the first call.',
    },
    solution: {
      pt: 'Integração que cria o lead no CRM assim que ele chega, um agente de IA que qualifica pelo WhatsApp e move o card no funil, e follow-ups automáticos.',
      en: 'An integration that creates the lead in the CRM the moment it arrives, an AI agent that qualifies it on WhatsApp and moves the card, plus automatic follow-ups.',
    },
    features: [
      { pt: 'Nenhum lead cadastrado à mão', en: 'No more manual lead entry' },
      { pt: 'Vendedor avisado com o contexto da conversa', en: 'Sales rep notified with the conversation context' },
      { pt: 'Funciona com RD Station, HubSpot, Pipedrive ou Kommo', en: 'Works with RD Station, HubSpot, Pipedrive or Kommo' },
    ],
    whatsapp: {
      pt: 'Olá, Gustavo! Vi o exemplo do CRM e quero integrar os leads da minha empresa.',
      en: 'Hi Gustavo! I saw the CRM example and want to connect my company leads.',
    },
  },
  {
    id: 'dashboard',
    service: { pt: 'Sistema sob medida', en: 'Custom software' },
    business: salesDashboard.business,
    segment: { pt: 'Distribuidora', en: 'Distributor' },
    problem: {
      pt: 'Os números de vendas viviam espalhados em planilhas e no ERP. Fechar o mês levava dias, e ninguém percebia quando um cliente parava de comprar.',
      en: 'Sales numbers were scattered across spreadsheets and the ERP. Closing the month took days, and nobody noticed when a customer stopped buying.',
    },
    solution: {
      pt: 'Um painel comercial sob medida que junta os dados num lugar só: faturamento, pedidos, ranking de clientes e alerta de quem está sem comprar.',
      en: 'A custom sales dashboard that brings all data into one place: revenue, orders, customer ranking and alerts for customers who stopped buying.',
    },
    features: [
      { pt: 'Números atualizados todo dia, sem planilha', en: 'Numbers updated daily, no spreadsheets' },
      { pt: 'Alerta de clientes sem comprar há 30 dias', en: 'Alerts for customers inactive for 30 days' },
      { pt: 'Exportação para Excel quando precisar', en: 'Export to Excel whenever you need' },
    ],
    whatsapp: {
      pt: 'Olá, Gustavo! Vi o exemplo do painel e quero um sistema sob medida para a minha empresa.',
      en: 'Hi Gustavo! I saw the dashboard example and want custom software for my company.',
    },
  },
  {
    id: 'delivery',
    service: { pt: 'Automação', en: 'Automation' },
    business: deliveryFlow.business,
    segment: { pt: 'Hortifrúti com delivery', en: 'Grocery delivery' },
    problem: {
      pt: 'Os pedidos chegavam pelo WhatsApp e eram anotados no caderno. Nos dias cheios, algum sempre se perdia ou atrasava.',
      en: 'Orders came in on WhatsApp and were written in a notebook. On busy days, some always got lost or delayed.',
    },
    solution: {
      pt: 'Uma automação que organiza cada pedido numa planilha, avisa a equipe de separação e atualiza o cliente quando o pedido sai para entrega.',
      en: 'An automation that logs each order in a spreadsheet, alerts the picking team and updates the customer when the order is out for delivery.',
    },
    features: [
      { pt: 'Nenhum pedido anotado à mão', en: 'No more handwritten orders' },
      { pt: 'Planilha sempre atualizada', en: 'Spreadsheet always up to date' },
      { pt: 'Cliente informado sem ninguém digitar', en: 'Customers updated without anyone typing' },
    ],
    whatsapp: {
      pt: 'Olá, Gustavo! Vi o exemplo do delivery e quero automatizar os pedidos do meu negócio.',
      en: 'Hi Gustavo! I saw the delivery example and want to automate orders in my business.',
    },
  },
]

export const hardSkills = [
  'TypeScript', 'Node.js', 'NestJS', 'React', 'Next.js',
  'PostgreSQL', 'Docker', 'LLMs / OpenAI / Claude', 'APIs REST', 'Clean Architecture',
]
