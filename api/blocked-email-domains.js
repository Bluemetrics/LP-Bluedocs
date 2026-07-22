// Lista de provedores de e-mail pessoais/gratuitos.
// Leads com esses domínios não são corporativos e devem ser bloqueados no cadastro.
// Mantida em sincronia com a mesma lista embutida em index.html (bloqueio no frontend).
export const BLOCKED_EMAIL_DOMAINS = [
  // Google
  'gmail.com', 'googlemail.com',
  // Microsoft
  'hotmail.com', 'hotmail.com.br', 'outlook.com', 'outlook.com.br', 'live.com',
  'live.com.br', 'msn.com', 'passport.com',
  // Yahoo
  'yahoo.com', 'yahoo.com.br', 'ymail.com', 'rocketmail.com',
  // Apple
  'icloud.com', 'me.com', 'mac.com',
  // AOL / Verizon
  'aol.com',
  // Privacidade
  'proton.me', 'protonmail.com', 'pm.me', 'tutanota.com', 'tuta.io',
  // Outros internacionais
  'gmx.com', 'gmx.net', 'mail.com', 'zoho.com', 'yandex.com', 'yandex.ru',
  'inbox.com', 'fastmail.com', 'hey.com',
  // Provedores brasileiros gratuitos
  'bol.com.br', 'uol.com.br', 'terra.com.br', 'ig.com.br', 'globo.com',
  'globomail.com', 'oi.com.br', 'pop.com.br', 'superig.com.br', 'r7.com',
  'itelefonica.com.br', 'zipmail.com.br', 'click21.com.br', 'ibest.com.br',
  'brturbo.com.br',
];

// Retorna true quando o e-mail usa um provedor pessoal/gratuito (não corporativo).
export function isPersonalEmailDomain(email) {
  if (!email || typeof email !== 'string') return false;
  const domain = email.trim().toLowerCase().split('@')[1];
  if (!domain) return false;
  return BLOCKED_EMAIL_DOMAINS.includes(domain);
}
