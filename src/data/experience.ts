// Fonte: perfil do LinkedIn do Pedro (13/12/2026). Não acrescentar nada que não esteja confirmado.
export type Role = {
  title: string;
  period: string;
  place?: string;
  summary?: string;
  bullets: string[];
  tech?: string[];
};
export type Job = { company: string; roles: Role[] };

export const about = [
  'Sou analista de infraestrutura de TI com mais de 12 anos de experiência em ambientes corporativos críticos. Construí minha carreira do suporte técnico à infraestrutura e hoje atuo na Neoenergia com monitoramento e observabilidade, inventário de infraestrutura no ServiceNow e a plataforma Power BI e Microsoft Fabric.',
  'Meu trabalho é dar confiabilidade e visibilidade à operação de TI. Faço a gestão do serviço de monitoramento e observabilidade (BMC TrueSight e Elastic Stack) prestado por equipe terceirizada, acompanhando SLA, cobertura e desempenho do fornecedor, e atuo diretamente na operação quando necessário: ajusto alertas, analiso eventos e investigo incidentes.',
  'Mantenho o CMDB do ServiceNow com dados corretos para que alertas, incidentes e mudanças estejam ligados aos itens de configuração certos. Sigo responsável pela administração e governança do Microsoft Fabric e Power BI, e desenvolvo indicadores e automações para a gestão.',
  'Em paralelo, me especializei em engenharia e arquitetura de dados, com duas pós-graduações pela XP Educação.',
];

export const jobs: Job[] = [
  {
    company: 'Neoenergia',
    roles: [
      {
        title: 'Analista de Infraestrutura de TI – Monitoramento, Observabilidade e Inventário CMDB',
        period: 'set 2026 – atual',
        place: 'Natal, RN',
        summary: 'Monitoramento e observabilidade da infraestrutura, inventário de ativos e plataforma Power BI e Fabric, combinando gestão de serviço e atuação técnica.',
        bullets: [
          'Gestão do serviço de monitoramento e observabilidade (BMC TrueSight e Elastic Stack) prestado por equipe terceirizada: SLA, entregas, cobertura e indicadores do fornecedor.',
          'Atuação na operação quando necessário: monitoramento de novos ativos, ajuste de alertas e thresholds, análise de eventos e investigação de incidentes com logs e dashboards no Kibana.',
          'Inventário de infraestrutura no ServiceNow CMDB: cadastro, saneamento e relacionamento de itens de configuração.',
          'Controle de GMUDs, solicitações e incidentes com dashboards em Power BI e relatórios no ServiceNow, identificando desvios de procedimento.',
          'Administração e governança do Microsoft Fabric e Power BI: workspaces, RBAC, gateways on-premises e monitoramento de capacidade e consumo.',
        ],
        tech: ['BMC TrueSight', 'Elastic Stack', 'Kibana', 'ServiceNow CMDB', 'Power BI', 'Microsoft Fabric', 'Power Automate'],
      },
      {
        title: 'Analista de Infraestrutura de TI – App & Services',
        period: 'abr 2023 – set 2026',
        place: 'Natal, RN',
        summary: 'Sustentação de aplicações e serviços de infraestrutura corporativa, com foco em operação, governança e automação.',
        bullets: [
          'Gestão de incidentes, requisições e mudanças no ServiceNow seguindo a ITIL.',
          'Administração de Windows Server, Fileserver, Microsoft 365, DNS, IIS, AD DS, Entra ID e Citrix em ambientes críticos.',
          'Gestão de identidades e acessos com SailPoint IdentityIQ, automatizando o controle de acesso integrado a AD e SAP.',
          'Gestão do licenciamento Microsoft e atuação em auditorias internas e externas de infraestrutura.',
          'Assumi a administração e a governança do Microsoft Fabric e Power BI e desenvolvi dashboards e automações com Power BI e Power Automate.',
        ],
        tech: ['Windows Server', 'AD DS', 'Entra ID', 'Microsoft 365', 'Citrix', 'SailPoint IdentityIQ', 'ServiceNow'],
      },
    ],
  },
  {
    company: 'Sesc RN',
    roles: [
      {
        title: 'Analista de Infraestrutura de TI',
        period: 'abr 2018 – abr 2023',
        place: 'Natal, RN',
        bullets: [
          'Implantei o monitoramento da infraestrutura com Zabbix e Grafana, com alertas automatizados no Microsoft Teams.',
          'Conduzi a migração do datacenter para ambiente VMware em alta disponibilidade, sem downtime.',
          'Administrei Windows Server e Linux com VMware ESXi e vCenter, AD, DNS, DHCP e GPO.',
          'Administrei a rede corporativa (firewalls, switches, VLANs e VPNs) entre a matriz e as filiais.',
          'Implantei backup e recuperação com Veeam e automatizei rotinas com Python, PowerShell e Bash.',
        ],
        tech: ['Zabbix', 'Grafana', 'VMware', 'Windows Server', 'Linux', 'Veeam', 'Python', 'PowerShell'],
      },
    ],
  },
  {
    company: 'LAMPP-IT Solutions',
    roles: [
      {
        title: 'Técnico de Suporte Pleno',
        period: 'fev 2017 – abr 2018',
        place: 'Natal, RN',
        bullets: [
          'Gestão de incidentes e requisições com base em ITIL e cumprimento de SLA.',
          'Suporte a sistemas críticos e microinformática; troubleshooting em redes LAN, Wi-Fi e VPN.',
          'Suporte técnico em audiências e eventos.',
        ],
      },
    ],
  },
  {
    company: 'Digicontrol',
    roles: [
      {
        title: 'Técnico de suporte',
        period: 'mai 2016 – jan 2017',
        place: 'Natal, RN',
        bullets: [
          'Atendimento técnico a clientes por telefone e e-mail.',
          'Suporte remoto a equipamentos (rádios e computadores), com diagnóstico e resolução de problemas.',
          'Gestão do ciclo de chamados técnicos e apoio a processos administrativos.',
        ],
      },
    ],
  },
  {
    company: 'Superintendência de Tecnologia da Informação – UFRN',
    roles: [
      {
        title: 'Técnico de suporte',
        period: 'abr 2015 – jan 2017',
        place: 'Natal, RN',
        bullets: [
          'Instalação, manutenção e configuração de equipamentos.',
          'Suporte a ativos de rede e cabeamento estruturado, e apoio à operação da infraestrutura institucional.',
        ],
      },
    ],
  },
  {
    company: 'TP',
    roles: [
      {
        title: 'Técnico de suporte',
        period: 'ago 2014 – set 2015',
        place: 'Natal, RN',
        bullets: [
          'Suporte técnico nacional às máquinas de cartão da Rede (Itaú Unibanco): atendimento remoto e resolução de incidentes em POS, PINPAD e aplicações de pagamento.',
        ],
      },
    ],
  },
  {
    company: 'IFRN',
    roles: [
      {
        title: 'Técnico de laboratório de informática',
        period: 'out 2013 – mar 2014',
        place: 'São Gonçalo do Amarante, RN',
        bullets: [
          'Manutenção e configuração de equipamentos de TI.',
          'Administração de ativos de rede e cabeamento estruturado do campus.',
          'Implantação e documentação do sistema de chamados GLPI.',
        ],
      },
    ],
  },
];

export const education = [
  { title: 'Pós-graduação em Engenharia e Arquitetura de Dados', org: 'XP Educação', period: '2024 – 2025' },
  { title: 'Pós-graduação em Engenharia e Arquitetura de Dados com IA', org: 'XP Educação', period: '2024 – 2025', note: 'Projeto aplicado: automação do monitoramento de acesso remoto (VPN), conceito A.' },
  { title: 'Licenciatura em Computação', org: 'Ufersa', period: '2014 – 2017' },
  { title: 'Técnico em Redes de Computadores', org: 'IFRN', period: '2012 – 2013' },
  { title: 'Formação Avançada em Automação Industrial', org: 'IMD/UFRN', period: '2013' },
  { title: 'Técnico em Informática para Internet', org: 'IMD/UFRN', period: '2010 – 2011' },
];

export const certifications = ['ITIL', 'Microsoft Azure Fundamentals (AZ-900)', 'MCP', 'DevOps Essentials'];
