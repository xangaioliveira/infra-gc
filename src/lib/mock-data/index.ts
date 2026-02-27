export const services = [
  {
    id: 1,
    title: 'Painéis Estratégicos',
    description: 'Desenvolvimento de dashboards interativos para monitoramento de concessões e PPPs.',
  },
  {
    id: 2,
    title: 'Consultoria em Gestão',
    description: 'Apoio técnico na análise de indicadores de desempenho e conformidade contratual.',
  },
];

export const clients = [
  { id: 1, name: 'Governo do Estado X', category: 'Público' },
  { id: 2, name: 'Concessionária Y', category: 'Privado' },
];

export const contactInfo = {
  email: 'contato@infragc.com.br',
  phone: '+55 11 99999-9999',
  address: 'São Paulo, SP',
};

export const simulateDelay = (ms: number = 1000) => new Promise((resolve) => setTimeout(resolve, ms));
