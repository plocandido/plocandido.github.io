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

const pro = (...names: string[]): Skill[] => names.map((name) => ({ name, level: 'profissional' }));
const est = (...names: string[]): Skill[] => names.map((name) => ({ name, level: 'estudo' }));
const tbd = (...names: string[]): Skill[] => names.map((name) => ({ name, level: 'a-definir' }));

// 'profissional' = confirmado nas experiências do LinkedIn (13/12/2026).
// 'estudo' = visto na pós-graduação, sem uso profissional citado. 'a-definir' = o Pedro classifica.
export const skillGroups: { title: string; slug: string; items: Skill[] }[] = [
  {
    title: 'Monitoramento e Observabilidade',
    slug: 'observabilidade',
    items: [...pro('BMC TrueSight', 'Elastic Stack (Elasticsearch, Logstash, Kibana)', 'Zabbix', 'Grafana', 'Gestão de fornecedor e SLA'), ...tbd('BMC PATROL', 'BMC Helix')],
  },
  {
    title: 'ServiceNow e ITSM',
    slug: 'itsm',
    items: pro('ServiceNow CMDB', 'ServiceNow ITSM', 'Gestão de mudanças, incidentes e requisições', 'ITIL', 'Auditoria de infraestrutura'),
  },
  {
    title: 'Power BI e Microsoft Fabric',
    slug: 'dados',
    items: [...pro('Power BI', 'Microsoft Fabric', 'Governança de workspaces e RBAC', 'Gestão de capacidade', 'Gateways on-premises', 'Dashboards e indicadores', 'Modelagem de dados'), ...tbd('Power Query', 'Linguagem M', 'DAX')],
  },
  {
    title: 'Infraestrutura e Cloud',
    slug: 'infraestrutura',
    items: [...pro('Windows Server', 'Linux', 'VMware ESXi e vCenter', 'Active Directory (AD DS)', 'Microsoft Entra ID', 'Microsoft 365', 'Citrix', 'DNS, DHCP e GPO', 'IIS', 'Veeam Backup', 'Redes (firewalls, VLANs, VPNs)', 'SailPoint IdentityIQ'), ...tbd('Apache')],
  },
  {
    title: 'Automação',
    slug: 'automacao',
    items: [...pro('Python', 'PowerShell', 'Bash', 'Power Automate'), ...tbd('APIs REST', 'Git e GitHub')],
  },
  {
    title: 'Engenharia de Dados',
    slug: 'engenharia',
    items: [...est('Data Lake', 'ETL e ELT', 'Apache Spark'), ...tbd('Apache Airflow', 'Apache NiFi', 'Apache Hop', 'Pentaho', 'Docker', 'Kubernetes', 'Parquet', 'Avro', 'DataOps', 'Azure Data Lake', 'Data Warehouse')],
  },
];

export const areas = [
  { title: 'Observabilidade', text: 'Gestão do serviço de monitoramento (TrueSight, Elastic, Zabbix, Grafana), alertas e investigação de incidentes.' },
  { title: 'ServiceNow e ITIL', text: 'Inventário no CMDB, gestão de mudanças, incidentes e requisições, e auditorias de infraestrutura.' },
  { title: 'Power BI e Fabric', text: 'Administração e governança da plataforma: workspaces, acessos, gateways e capacidade.' },
  { title: 'Infraestrutura', text: 'Windows Server, Linux, VMware, AD, Entra ID, Microsoft 365 e Citrix em ambientes críticos.' },
];
