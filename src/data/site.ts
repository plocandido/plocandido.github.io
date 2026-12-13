// Dados pessoais do site. Tudo marcado com TODO precisa ser confirmado pelo Pedro.
export const site = {
  name: 'Pedro', // TODO: nome completo como quer ser apresentado
  initials: 'PC',
  role: 'Analista de Infraestrutura de TI',
  focus: ['Microsoft Fabric', 'Power BI', 'Data & Analytics', 'Observabilidade', 'Automação'],
  headline: 'Transformando infraestrutura, dados e tecnologia em soluções inteligentes.',
  summary:
    'Atuação em infraestrutura de TI, observabilidade, Microsoft Fabric, Power BI e automação, conectando tecnologia, dados e eficiência operacional.',
  description:
    'Portfólio de Pedro: infraestrutura de TI, observabilidade, Microsoft Fabric, Power BI e automação.',
  links: {
    github: 'https://github.com/plocandido',
    linkedin: '', // TODO
    email: '', // TODO
    whatsapp: '', // opcional
  },
  // Coloque o PDF em public/curriculo.pdf e mude para true.
  hasResume: false,
  // Chave pública do Web3Forms (não é segredo: só encaminha mensagens para o e-mail cadastrado).
  web3formsKey: '', // TODO
};

export const nav = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/projetos', label: 'Projetos' },
  { href: '/competencias', label: 'Competências' },
  { href: '/contato', label: 'Contato' },
];
