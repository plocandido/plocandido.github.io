// Dados pessoais do site. Tudo marcado com TODO precisa ser confirmado pelo Pedro.
export const site = {
  name: 'Pedro Cândido',
  initials: 'PC',
  role: 'Analista de Infraestrutura de TI',
  focus: ['Monitoramento e observabilidade', 'ServiceNow CMDB e ITIL', 'Power BI e Microsoft Fabric', 'Automação', 'Engenharia de dados'],
  headline: 'Transformando infraestrutura, dados e tecnologia em soluções inteligentes.',
  summary:
    'Mais de 12 anos em ambientes corporativos críticos. Hoje atuo com monitoramento e observabilidade, inventário de infraestrutura no ServiceNow e a plataforma Power BI e Microsoft Fabric.',
  description:
    'Pedro Cândido, analista de infraestrutura de TI: monitoramento e observabilidade, ServiceNow CMDB, Power BI e Microsoft Fabric.',
  links: {
    github: 'https://github.com/plocandido',
    linkedin: 'https://www.linkedin.com/in/plocandido',
    email: 'plo.candido@outlook.com',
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
