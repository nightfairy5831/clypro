export interface Conversation {
  id: string;
  contactName: string;
  contactAvatar: string;
  channel: "whatsapp" | "instagram" | "facebook" | "webchat";
  lastMessage: string;
  timestamp: string;
  unread: number;
  status: "active" | "waiting" | "resolved";
  assignedAgent: string;
  department: string;
  messages: Message[];
}

export interface Message {
  id: string;
  sender: "customer" | "agent" | "ai";
  senderName: string;
  content: string;
  timestamp: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  avatar: string;
  channel: string;
  tags: string[];
  lastContact: string;
  totalConversations: number;
  status: "active" | "inactive";
}

export interface AIAgent {
  id: string;
  name: string;
  department: string;
  status: "active" | "paused" | "training";
  messagesHandled: number;
  resolutionRate: number;
  avgResponseTime: string;
  description: string;
  language: string;
}

export interface KBArticle {
  id: string;
  title: string;
  category: string;
  content: string;
  views: number;
  helpful: number;
  lastUpdated: string;
  author: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar: string;
  status: "online" | "away" | "offline";
  activeConversations: number;
  resolvedToday: number;
  avgResponseTime: string;
  satisfaction: number;
}

export const conversations: Conversation[] = [
  {
    id: "conv-1",
    contactName: "Maria Silva",
    contactAvatar: "MS",
    channel: "whatsapp",
    lastMessage: "Olá, preciso de ajuda com meu pedido #4521",
    timestamp: "2 min atrás",
    unread: 3,
    status: "active",
    assignedAgent: "Ana Costa",
    department: "Suporte",
    messages: [
      { id: "m1", sender: "customer", senderName: "Maria Silva", content: "Olá, boa tarde!", timestamp: "14:30" },
      { id: "m2", sender: "ai", senderName: "Assistente IA", content: "Olá Maria! Bem-vinda ao nosso suporte. Como posso ajudá-la hoje?", timestamp: "14:30" },
      { id: "m3", sender: "customer", senderName: "Maria Silva", content: "Preciso de ajuda com meu pedido #4521. Ainda não recebi e já faz 5 dias.", timestamp: "14:31" },
      { id: "m4", sender: "ai", senderName: "Assistente IA", content: "Entendo sua preocupação, Maria. Vou verificar o status do seu pedido #4521. Um momento, por favor.", timestamp: "14:31" },
      { id: "m5", sender: "agent", senderName: "Ana Costa", content: "Olá Maria, sou a Ana do suporte. Verifiquei seu pedido e ele está em trânsito. A previsão de entrega é amanhã.", timestamp: "14:33" },
      { id: "m6", sender: "customer", senderName: "Maria Silva", content: "Olá, preciso de ajuda com meu pedido #4521", timestamp: "14:35" },
    ],
  },
  {
    id: "conv-2",
    contactName: "João Pereira",
    contactAvatar: "JP",
    channel: "instagram",
    lastMessage: "Vocês têm esse produto em estoque?",
    timestamp: "15 min atrás",
    unread: 1,
    status: "active",
    assignedAgent: "Carlos Mendes",
    department: "Vendas",
    messages: [
      { id: "m7", sender: "customer", senderName: "João Pereira", content: "Oi! Vi esse produto no perfil de vocês. Ainda tem em estoque?", timestamp: "14:20" },
      { id: "m8", sender: "ai", senderName: "Assistente IA", content: "Olá João! Obrigado pelo interesse. Qual produto você está procurando?", timestamp: "14:20" },
      { id: "m9", sender: "customer", senderName: "João Pereira", content: "Vocês têm esse produto em estoque?", timestamp: "14:22" },
    ],
  },
  {
    id: "conv-3",
    contactName: "Ana Rodrigues",
    contactAvatar: "AR",
    channel: "facebook",
    lastMessage: "Obrigada pela ajuda! Problema resolvido.",
    timestamp: "1h atrás",
    unread: 0,
    status: "resolved",
    assignedAgent: "Fernanda Lima",
    department: "Suporte Técnico",
    messages: [
      { id: "m10", sender: "customer", senderName: "Ana Rodrigues", content: "Estou com problema para acessar minha conta.", timestamp: "13:00" },
      { id: "m11", sender: "agent", senderName: "Fernanda Lima", content: "Olá Ana! Vou ajudá-la com o acesso. Pode me informar o email cadastrado?", timestamp: "13:02" },
      { id: "m12", sender: "customer", senderName: "Ana Rodrigues", content: "Obrigada pela ajuda! Problema resolvido.", timestamp: "13:15" },
    ],
  },
  {
    id: "conv-4",
    contactName: "Pedro Santos",
    contactAvatar: "PS",
    channel: "webchat",
    lastMessage: "Qual o prazo para devoluções?",
    timestamp: "30 min atrás",
    unread: 2,
    status: "waiting",
    assignedAgent: "Bot IA",
    department: "Atendimento",
    messages: [
      { id: "m13", sender: "customer", senderName: "Pedro Santos", content: "Olá, gostaria de saber sobre a política de devoluções.", timestamp: "14:05" },
      { id: "m14", sender: "ai", senderName: "Assistente IA", content: "Olá Pedro! Nossa política de devoluções permite a troca ou devolução em até 30 dias após a compra. Posso ajudar com algo mais específico?", timestamp: "14:05" },
      { id: "m15", sender: "customer", senderName: "Pedro Santos", content: "Qual o prazo para devoluções?", timestamp: "14:07" },
    ],
  },
  {
    id: "conv-5",
    contactName: "Carla Mendes",
    contactAvatar: "CM",
    channel: "whatsapp",
    lastMessage: "Quero fazer um orçamento para 50 unidades",
    timestamp: "45 min atrás",
    unread: 1,
    status: "active",
    assignedAgent: "Ricardo Oliveira",
    department: "Vendas",
    messages: [
      { id: "m16", sender: "customer", senderName: "Carla Mendes", content: "Boa tarde! Represento a empresa TechBR e gostaríamos de um orçamento.", timestamp: "13:50" },
      { id: "m17", sender: "ai", senderName: "Assistente IA", content: "Olá Carla! Que bom receber seu contato. Vou transferi-la para nosso setor de vendas corporativas.", timestamp: "13:50" },
      { id: "m18", sender: "agent", senderName: "Ricardo Oliveira", content: "Olá Carla, sou o Ricardo da equipe de vendas corporativas. Ficarei feliz em preparar um orçamento. Quais produtos e quantidades vocês precisam?", timestamp: "13:52" },
      { id: "m19", sender: "customer", senderName: "Carla Mendes", content: "Quero fazer um orçamento para 50 unidades", timestamp: "13:55" },
    ],
  },
  {
    id: "conv-6",
    contactName: "Lucas Ferreira",
    contactAvatar: "LF",
    channel: "instagram",
    lastMessage: "Quando abre a loja nova?",
    timestamp: "2h atrás",
    unread: 0,
    status: "resolved",
    assignedAgent: "Ana Costa",
    department: "Informações",
    messages: [
      { id: "m20", sender: "customer", senderName: "Lucas Ferreira", content: "Quando abre a loja nova?", timestamp: "12:30" },
      { id: "m21", sender: "ai", senderName: "Assistente IA", content: "Olá Lucas! Nossa nova loja está prevista para inauguração em Abril de 2026. Fique atento às nossas redes sociais para novidades!", timestamp: "12:30" },
    ],
  },
  {
    id: "conv-7",
    contactName: "Fernanda Alves",
    contactAvatar: "FA",
    channel: "facebook",
    lastMessage: "Preciso alterar o endereço de entrega",
    timestamp: "3h atrás",
    unread: 0,
    status: "waiting",
    assignedAgent: "Fernanda Lima",
    department: "Suporte",
    messages: [
      { id: "m22", sender: "customer", senderName: "Fernanda Alves", content: "Preciso alterar o endereço de entrega", timestamp: "11:00" },
      { id: "m23", sender: "agent", senderName: "Fernanda Lima", content: "Olá Fernanda! Claro, posso ajudar. Qual é o número do pedido?", timestamp: "11:05" },
    ],
  },
  {
    id: "conv-8",
    contactName: "Bruno Costa",
    contactAvatar: "BC",
    channel: "webchat",
    lastMessage: "O sistema está dando erro na finalização",
    timestamp: "4h atrás",
    unread: 0,
    status: "active",
    assignedAgent: "Carlos Mendes",
    department: "Suporte Técnico",
    messages: [
      { id: "m24", sender: "customer", senderName: "Bruno Costa", content: "O sistema está dando erro na finalização", timestamp: "10:30" },
      { id: "m25", sender: "ai", senderName: "Assistente IA", content: "Sinto muito pelo inconveniente, Bruno. Vou transferir para nosso suporte técnico especializado.", timestamp: "10:30" },
      { id: "m26", sender: "agent", senderName: "Carlos Mendes", content: "Olá Bruno, vou investigar esse erro. Pode me enviar uma captura de tela?", timestamp: "10:32" },
    ],
  },
];

export const contacts: Contact[] = [
  {
    id: "c1",
    name: "Maria Silva",
    email: "maria.silva@email.com",
    phone: "+55 11 98765-4321",
    company: "Silva & Associados",
    avatar: "MS",
    channel: "WhatsApp",
    tags: ["VIP", "Recorrente"],
    lastContact: "Hoje",
    totalConversations: 12,
    status: "active",
  },
  {
    id: "c2",
    name: "João Pereira",
    email: "joao.pereira@email.com",
    phone: "+55 21 97654-3210",
    company: "Pereira Tech",
    avatar: "JP",
    channel: "Instagram",
    tags: ["Novo"],
    lastContact: "Hoje",
    totalConversations: 2,
    status: "active",
  },
  {
    id: "c3",
    name: "Ana Rodrigues",
    email: "ana.rodrigues@email.com",
    phone: "+55 31 96543-2109",
    company: "Rodrigues Design",
    avatar: "AR",
    channel: "Facebook",
    tags: ["Suporte Técnico"],
    lastContact: "Hoje",
    totalConversations: 5,
    status: "active",
  },
  {
    id: "c4",
    name: "Pedro Santos",
    email: "pedro.santos@email.com",
    phone: "+55 41 95432-1098",
    company: "Santos Imports",
    avatar: "PS",
    channel: "Web Chat",
    tags: ["Devoluções"],
    lastContact: "Hoje",
    totalConversations: 3,
    status: "active",
  },
  {
    id: "c5",
    name: "Carla Mendes",
    email: "carla.mendes@techbr.com",
    phone: "+55 51 94321-0987",
    company: "TechBR Soluções",
    avatar: "CM",
    channel: "WhatsApp",
    tags: ["Corporativo", "VIP"],
    lastContact: "Hoje",
    totalConversations: 8,
    status: "active",
  },
  {
    id: "c6",
    name: "Lucas Ferreira",
    email: "lucas.ferreira@email.com",
    phone: "+55 61 93210-9876",
    company: "Freelancer",
    avatar: "LF",
    channel: "Instagram",
    tags: ["Informações"],
    lastContact: "Hoje",
    totalConversations: 1,
    status: "active",
  },
  {
    id: "c7",
    name: "Fernanda Alves",
    email: "fernanda.alves@email.com",
    phone: "+55 71 92109-8765",
    company: "Alves Decor",
    avatar: "FA",
    channel: "Facebook",
    tags: ["Recorrente"],
    lastContact: "Hoje",
    totalConversations: 7,
    status: "active",
  },
  {
    id: "c8",
    name: "Bruno Costa",
    email: "bruno.costa@email.com",
    phone: "+55 81 91098-7654",
    company: "Costa Digital",
    avatar: "BC",
    channel: "Web Chat",
    tags: ["Suporte Técnico"],
    lastContact: "Hoje",
    totalConversations: 4,
    status: "active",
  },
  {
    id: "c9",
    name: "Juliana Martins",
    email: "juliana.martins@email.com",
    phone: "+55 11 90987-6543",
    company: "Martins Co",
    avatar: "JM",
    channel: "WhatsApp",
    tags: ["Inativo"],
    lastContact: "15 dias atrás",
    totalConversations: 2,
    status: "inactive",
  },
  {
    id: "c10",
    name: "Roberto Lima",
    email: "roberto.lima@email.com",
    phone: "+55 21 89876-5432",
    company: "Lima & Filhos",
    avatar: "RL",
    channel: "Instagram",
    tags: ["Corporativo"],
    lastContact: "7 dias atrás",
    totalConversations: 6,
    status: "inactive",
  },
];

export const aiAgents: AIAgent[] = [
  {
    id: "ai-1",
    name: "Assistente de Vendas",
    department: "Vendas",
    status: "active",
    messagesHandled: 1247,
    resolutionRate: 78,
    avgResponseTime: "< 1s",
    description: "Agente especializado em qualificação de leads, apresentação de produtos e condução do processo de venda. Identifica necessidades do cliente e sugere produtos adequados.",
    language: "Português (BR)",
  },
  {
    id: "ai-2",
    name: "Suporte Técnico",
    department: "Suporte Técnico",
    status: "active",
    messagesHandled: 2890,
    resolutionRate: 85,
    avgResponseTime: "< 1s",
    description: "Agente focado em resolução de problemas técnicos, troubleshooting de produtos e serviços. Acessa base de conhecimento para fornecer soluções precisas.",
    language: "Português (BR)",
  },
  {
    id: "ai-3",
    name: "Atendimento Geral",
    department: "Atendimento",
    status: "active",
    messagesHandled: 5432,
    resolutionRate: 92,
    avgResponseTime: "< 1s",
    description: "Agente de primeira linha que faz triagem, responde dúvidas frequentes e direciona clientes para setores especializados quando necessário.",
    language: "Português (BR)",
  },
  {
    id: "ai-4",
    name: "Agente Financeiro",
    department: "Financeiro",
    status: "active",
    messagesHandled: 876,
    resolutionRate: 71,
    avgResponseTime: "< 2s",
    description: "Agente especializado em questões de pagamento, faturas, reembolsos e negociações. Opera com regras de compliance financeiro.",
    language: "Português (BR)",
  },
  {
    id: "ai-5",
    name: "Onboarding Bot",
    department: "Sucesso do Cliente",
    status: "paused",
    messagesHandled: 342,
    resolutionRate: 88,
    avgResponseTime: "< 1s",
    description: "Agente de boas-vindas que guia novos clientes no processo de configuração e primeiros passos com a plataforma.",
    language: "Português (BR)",
  },
  {
    id: "ai-6",
    name: "Agente de Pesquisa",
    department: "Qualidade",
    status: "training",
    messagesHandled: 0,
    resolutionRate: 0,
    avgResponseTime: "-",
    description: "Agente em treinamento para coletar feedback dos clientes após atendimentos e gerar relatórios de satisfação.",
    language: "Português (BR)",
  },
];

export const kbArticles: KBArticle[] = [
  {
    id: "kb-1",
    title: "Como rastrear meu pedido",
    category: "Pedidos",
    content: "Para rastrear seu pedido, acesse a área 'Meus Pedidos' no site ou envie o número do pedido pelo chat...",
    views: 3542,
    helpful: 2890,
    lastUpdated: "28 Mar 2026",
    author: "Equipe Suporte",
  },
  {
    id: "kb-2",
    title: "Política de devolução e troca",
    category: "Devoluções",
    content: "Nossa política permite devoluções em até 30 dias após a compra. O produto deve estar em condições originais...",
    views: 2876,
    helpful: 2340,
    lastUpdated: "25 Mar 2026",
    author: "Equipe Jurídica",
  },
  {
    id: "kb-3",
    title: "Formas de pagamento aceitas",
    category: "Pagamentos",
    content: "Aceitamos cartões de crédito, débito, PIX, boleto bancário e parcelamento em até 12x sem juros...",
    views: 4120,
    helpful: 3780,
    lastUpdated: "30 Mar 2026",
    author: "Equipe Financeira",
  },
  {
    id: "kb-4",
    title: "Como resetar minha senha",
    category: "Conta",
    content: "Para resetar sua senha, clique em 'Esqueci minha senha' na tela de login. Um email será enviado...",
    views: 5210,
    helpful: 4890,
    lastUpdated: "29 Mar 2026",
    author: "Equipe Técnica",
  },
  {
    id: "kb-5",
    title: "Integrações disponíveis com WhatsApp Business",
    category: "Integrações",
    content: "Nossa plataforma oferece integração nativa com WhatsApp Business API. Configure em Configurações > Canais...",
    views: 1890,
    helpful: 1560,
    lastUpdated: "27 Mar 2026",
    author: "Equipe Técnica",
  },
  {
    id: "kb-6",
    title: "Configurando agentes virtuais por setor",
    category: "IA",
    content: "Para configurar um agente virtual, acesse o painel de IA e selecione o departamento desejado...",
    views: 1345,
    helpful: 1120,
    lastUpdated: "26 Mar 2026",
    author: "Equipe IA",
  },
  {
    id: "kb-7",
    title: "Horário de atendimento humano",
    category: "Atendimento",
    content: "Nosso atendimento humano funciona de segunda a sexta, das 8h às 18h. Fora desse horário, nossos agentes de IA...",
    views: 2340,
    helpful: 2100,
    lastUpdated: "28 Mar 2026",
    author: "Equipe Suporte",
  },
  {
    id: "kb-8",
    title: "Níveis de SLA por plano",
    category: "SLA",
    content: "Plano Básico: resposta em até 4h. Plano Profissional: resposta em até 1h. Plano Enterprise: resposta em até 15min...",
    views: 980,
    helpful: 870,
    lastUpdated: "24 Mar 2026",
    author: "Equipe Comercial",
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "t1",
    name: "Ana Costa",
    role: "Atendente Senior",
    department: "Suporte",
    avatar: "AC",
    status: "online",
    activeConversations: 4,
    resolvedToday: 18,
    avgResponseTime: "2min",
    satisfaction: 4.8,
  },
  {
    id: "t2",
    name: "Carlos Mendes",
    role: "Especialista Técnico",
    department: "Suporte Técnico",
    avatar: "CM",
    status: "online",
    activeConversations: 3,
    resolvedToday: 12,
    avgResponseTime: "3min",
    satisfaction: 4.6,
  },
  {
    id: "t3",
    name: "Fernanda Lima",
    role: "Atendente",
    department: "Suporte",
    avatar: "FL",
    status: "online",
    activeConversations: 5,
    resolvedToday: 15,
    avgResponseTime: "2.5min",
    satisfaction: 4.7,
  },
  {
    id: "t4",
    name: "Ricardo Oliveira",
    role: "Consultor de Vendas",
    department: "Vendas",
    avatar: "RO",
    status: "away",
    activeConversations: 2,
    resolvedToday: 8,
    avgResponseTime: "4min",
    satisfaction: 4.9,
  },
  {
    id: "t5",
    name: "Patrícia Souza",
    role: "Gerente de Equipe",
    department: "Gestão",
    avatar: "PS",
    status: "online",
    activeConversations: 1,
    resolvedToday: 5,
    avgResponseTime: "5min",
    satisfaction: 4.5,
  },
  {
    id: "t6",
    name: "Diego Martins",
    role: "Atendente Júnior",
    department: "Atendimento",
    avatar: "DM",
    status: "offline",
    activeConversations: 0,
    resolvedToday: 10,
    avgResponseTime: "3min",
    satisfaction: 4.3,
  },
];

export const dashboardStats = {
  totalConversations: 1248,
  activeConversations: 47,
  resolvedToday: 89,
  avgResponseTime: "1.8min",
  customerSatisfaction: 4.7,
  aiResolutionRate: 82,
  totalContacts: 3456,
  newContactsToday: 23,
  channelDistribution: [
    { channel: "WhatsApp", percentage: 42, count: 524, color: "#25D366" },
    { channel: "Instagram", percentage: 28, count: 350, color: "#E1306C" },
    { channel: "Facebook", percentage: 18, count: 225, color: "#1877F2" },
    { channel: "Web Chat", percentage: 12, count: 149, color: "#7C3AED" },
  ],
  hourlyActivity: [
    { hour: "08h", count: 12 },
    { hour: "09h", count: 28 },
    { hour: "10h", count: 45 },
    { hour: "11h", count: 52 },
    { hour: "12h", count: 38 },
    { hour: "13h", count: 30 },
    { hour: "14h", count: 55 },
    { hour: "15h", count: 62 },
    { hour: "16h", count: 48 },
    { hour: "17h", count: 35 },
    { hour: "18h", count: 20 },
  ],
  weeklyTrend: [
    { day: "Seg", conversations: 185, resolved: 170 },
    { day: "Ter", conversations: 210, resolved: 195 },
    { day: "Qua", conversations: 195, resolved: 180 },
    { day: "Qui", conversations: 225, resolved: 210 },
    { day: "Sex", conversations: 240, resolved: 220 },
    { day: "Sáb", conversations: 120, resolved: 115 },
    { day: "Dom", conversations: 73, resolved: 70 },
  ],
  departmentPerformance: [
    { department: "Suporte", conversations: 450, resolved: 420, satisfaction: 4.6 },
    { department: "Vendas", conversations: 320, resolved: 285, satisfaction: 4.8 },
    { department: "Suporte Técnico", conversations: 280, resolved: 250, satisfaction: 4.5 },
    { department: "Atendimento", conversations: 198, resolved: 190, satisfaction: 4.7 },
  ],
  recentActivity: [
    { type: "resolved", message: "Ana Costa resolveu conversa com Maria Silva", time: "2 min atrás" },
    { type: "new", message: "Nova conversa via WhatsApp de Pedro Santos", time: "5 min atrás" },
    { type: "ai", message: "IA direcionou conversa para setor de Vendas", time: "8 min atrás" },
    { type: "resolved", message: "Carlos Mendes resolveu ticket técnico #892", time: "12 min atrás" },
    { type: "new", message: "Nova conversa via Instagram de Lucas Ferreira", time: "15 min atrás" },
    { type: "transfer", message: "Conversa transferida de Atendimento para Suporte Técnico", time: "18 min atrás" },
    { type: "ai", message: "IA resolveu automaticamente dúvida sobre rastreamento", time: "22 min atrás" },
    { type: "resolved", message: "Fernanda Lima resolveu conversa com Ana Rodrigues", time: "25 min atrás" },
  ],
};
