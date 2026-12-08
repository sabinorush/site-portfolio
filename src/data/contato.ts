import type { ContactSubject } from '@/lib/page-events'
import { site } from './site'

// Copy of the Figma "Contato · faixa clara" (95:909 desktop, 127:2117 mobile). The form states after
// "Enviar mensagem" are not in Figma.

export const contato = {
  eyebrow: 'Contato',
  title: 'Vamos conversar.',
  lead: 'Conte o que você precisa em poucas linhas.',
  channels: [
    { label: 'E-mail', value: site.email, href: `mailto:${site.email}`, event: 'email' },
    { label: 'LinkedIn', value: 'Ver perfil', href: site.linkedinUrl, event: 'linkedin' },
    { label: 'GitHub', value: 'Ver perfil', href: site.githubUrl, event: 'github' },
  ],
  form: {
    title: 'Mande uma mensagem',
    name: { label: 'Nome', placeholder: 'Seu nome' },
    email: { label: 'E-mail', placeholder: 'voce@empresa.com' },
    subjectLabel: 'Sobre o que é?',
    subjects: [
      { value: 'site', label: 'Site ou landing page' },
      { value: 'loja', label: 'Loja virtual' },
      { value: 'ia', label: 'Agente ou automação com IA' },
      { value: 'sob-medida', label: 'Sistema sob medida' },
      { value: 'outro', label: 'Outro assunto' },
    ] satisfies { value: ContactSubject; label: string }[],
    message: { label: 'Mensagem', placeholder: 'Conte em poucas linhas o que você precisa.' },
    submitLabel: 'Enviar mensagem',
    sendingLabel: 'Enviando…',
    note: 'Vai direto para o meu e-mail.',
    // Subject line of the e-mail Formspree sends; the chip label is appended when one is picked.
    mailSubject: 'Contato pelo site',
    success: {
      title: 'Mensagem enviada.',
      body: 'Obrigado por escrever. Respondo no e-mail que você deixou.',
      againLabel: 'Enviar outra mensagem',
    },
    errorBefore: 'Não foi possível enviar agora. Tente de novo ou escreva direto para ',
    errorAfter: '.',
  },
} as const
