// Níveis possíveis. Cada tecnologia começa como 'a-definir' até o Pedro classificar.
export const levels = {
  profissional: { label: 'Experiência profissional', color: 'bg-ok' },
  pratico: { label: 'Conhecimento prático', color: 'bg-accent' },
  desenvolvimento: { label: 'Em desenvolvimento', color: 'bg-lab' },
  estudo: { label: 'Em estudo', color: 'bg-study' },
  'a-definir': { label: 'A classificar', color: 'bg-line' },
} as const;

export type Level = keyof typeof levels;
export type Skill = { name: string; level: Level };

const t = (...names: string[]): Skill[] => names.map((name) => ({ name, level: 'a-definir' }));

export const skillGroups: { title: string; slug: string; items: Skill[] }[] = [
  {
    title: 'Infraestrutura e Cloud',
    slug: 'infraestrutura',
    items: t('Windows Server', 'Linux', 'VMware ESXi', 'VMware vCenter', 'Active Directory', 'Microsoft Entra ID', 'Microsoft 365', 'Citrix', 'DNS, DHCP e GPO', 'IIS e Apache', 'Veeam Backup'),
  },
  {
    title: 'Data & Analytics',
    slug: 'dados',
    items: t('Power BI', 'Microsoft Fabric', 'Power Query', 'Linguagem M', 'DAX', 'Governança de workspaces', 'Gestão de capacidade', 'Modelagem de dados', 'Data Warehouse', 'Data Lake', 'Azure Data Lake', 'ETL e ELT'),
  },
  {
    title: 'Observabilidade e Monitoramento',
    slug: 'observabilidade',
    items: t('BMC TrueSight', 'BMC PATROL', 'BMC Helix', 'Zabbix', 'Grafana', 'Inventário de infraestrutura', 'Governança de CIs'),
  },
  {
    title: 'Automação e Desenvolvimento',
    slug: 'automacao',
    items: t('Python', 'PowerShell', 'Bash', 'APIs REST', 'ServiceNow', 'Git e GitHub'),
  },
  {
    title: 'Engenharia de Dados',
    slug: 'engenharia',
    items: t('Apache Airflow', 'Apache NiFi', 'Apache Hop', 'Pentaho', 'Docker', 'Kubernetes', 'Parquet', 'Avro', 'DataOps'),
  },
];

export const areas = [
  { title: 'Infraestrutura', text: 'Servidores, virtualização, identidade e serviços de ambientes corporativos.' },
  { title: 'Observabilidade', text: 'Monitoramento de ambientes físicos e virtuais, inventário e governança de CIs.' },
  { title: 'Power BI e Fabric', text: 'Administração e governança de workspaces, capacidade e modelos de dados.' },
  { title: 'Automação', text: 'Scripts e integrações com PowerShell, Python e APIs REST.' },
];
