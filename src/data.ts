import {
  ChallengeItem,
  ProgramCard,
  MonthCampaign,
  HealthAction,
  CheckupCard,
  BenefitItem,
  StepItem,
  ProgramItem,
  LectureCategory,
  NrTraining,
  FaqItem
} from "./types";

export const CHALLENGES: ChallengeItem[] = [
  {
    id: "low-participation",
    title: "Baixa participação",
    description: "Palestras avulsas costumam ter baixa adesão dos colaboradores devido à falta de engajamento prévio."
  },
  {
    id: "no-planning",
    title: "Falta de planejamento",
    description: "Ações de saúde feitas de última hora geram sobrecarga no RH e perdem o sentido estratégico."
  },
  {
    id: "poor-docs",
    title: "Pouca documentação",
    description: "Dificuldade em comprovar a realização das campanhas para auditorias ou fiscalizações de SST."
  },
  {
    id: "campaign-org",
    title: "Dificuldade em organizar campanhas",
    description: "O RH muitas vezes não tem tempo ou materiais adequados para desenhar e divulgar ações de conscientização."
  },
  {
    id: "no-preventive",
    title: "Pouca adesão a exames preventivos",
    description: "Colaboradores negligenciam exames básicos, o que pode levar a afastamentos e sinistros altos no plano de saúde."
  },
  {
    id: "demonstration-needs",
    title: "Necessidade de demonstrar ações de saúde",
    description: "Dificuldade em traduzir ações de saúde em relatórios e indicadores claros para a diretoria."
  }
];

export const PROGRAM_CARDS: ProgramCard[] = [
  {
    id: "p1",
    title: "Planejamento Anual",
    description: "Cronograma completo estruturado logo no início do contrato, alinhado às necessidades da sua empresa.",
    category: "Gestão"
  },
  {
    id: "p2",
    title: "Campanhas Mensais",
    description: "Temas de saúde relevantes trabalhados mês a mês com foco em conscientização contínua.",
    category: "Educação"
  },
  {
    id: "p3",
    title: "Palestras Especializadas",
    description: "Encontros conduzidos por profissionais qualificados sobre temas críticos de bem-estar e saúde.",
    category: "Educação"
  },
  {
    id: "p4",
    title: "Dinâmicas Educativas e Prevenção",
    description: "Pílulas periódicas de conteúdo prático e dinâmico para integrar a saúde à rotina operacional.",
    category: "Operação"
  },
  {
    id: "p5",
    title: "Apoio Total na SIPAT",
    description: "Estruturação completa da Semana Interna de Prevenção de Acidentes com atividades engajadoras.",
    category: "Operação"
  },
  {
    id: "p6",
    title: "Comunicação Interna",
    description: "Disponibilização de materiais de divulgação (banners, e-mails, cards de WhatsApp) para o RH usar.",
    category: "Comunicação"
  },
  {
    id: "p7",
    title: "Material Educativo",
    description: "Folhetos, cartilhas digitais e informativos claros desenvolvidos por especialistas em SST.",
    category: "Comunicação"
  },
  {
    id: "p8",
    title: "Voucher Saúde",
    description: "Facilidade para colaboradores realizarem exames preventivos em clínicas parceiras com tarifas exclusivas.",
    category: "Benefício"
  },
  {
    id: "p9",
    title: "Check-up Preventivo",
    description: "Baterias de exames preventivos focados em rastrear riscos à saúde antes de se tornarem problemas graves.",
    category: "Prevenção"
  },
  {
    id: "p10",
    title: "Indicadores Corporativos",
    description: "Métricas consolidadas de participação, adesão e principais fatores de risco identificados.",
    category: "Métricas"
  },
  {
    id: "p11",
    title: "Relatórios de Resultados",
    description: "Dossiê completo entregue ao RH detalhando as ações realizadas e o impacto gerado na equipe.",
    category: "Métricas"
  },
  {
    id: "p12",
    title: "Evidências para Auditorias",
    description: "Documentação robusta e organizada, pronta para apresentar em auditorias internas ou do eSocial.",
    category: "Conformidade"
  }
];

export const CALENDAR_CAMPAIGNS: MonthCampaign[] = [
  {
    month: "Janeiro",
    campaign: "Janeiro Branco",
    description: "Foco na Saúde Mental e Emocional no ambiente de trabalho.",
    color: "#E2E8F0",
    freeMaterialUrl: "https://janeirobranco.bitrix24.site/",
    freeMaterialLabel: "Acessar Material",
    recommendedLectures: [
      "Cuidados com a Saúde Mental",
      "Treinamento Segurança Psicológica no Trabalho",
      "Palestra/Treinamento NR1 - Os riscos e estratégias possíveis",
      "Plantão de Acolhimento Psicológico",
      "Treinamento Inteligência Emocional",
      "Workshop Vida em Equilíbrio Planejamento Pessoal e Profissional"
    ],
    recommendedActionCombo: "Sessão de massagem",
    recommendedActionDescription: "Massagem relaxante para alívio do estresse e descompressão da equipe."
  },
  {
    month: "Março",
    campaign: "Saúde da Mulher",
    description: "Prevenção e conscientização sobre a saúde integral feminina.",
    color: "#FCE7F3",
    recommendedLectures: [
      "Março – Empoderamento feminino",
      "Saúde Integral Feminina e Prevenção",
      "Prevenção de Câncer e Autocuidado",
      "Nutrição e Bem-estar da Mulher"
    ],
    recommendedActionCombo: "Ação de Bem-Estar e Cuidados",
    recommendedActionDescription: "Incentivo ao autocuidado e exames preventivos para a saúde da mulher."
  },
  {
    month: "Abril",
    campaign: "Abril Verde",
    description: "Segurança e Saúde no Trabalho - Prevenção de acidentes.",
    color: "#DCFCE7",
    recommendedLectures: [
      "Palestra Comportamento Seguro",
      "Palestra/Treinamento NR1 - Os riscos e estratégias possíveis",
      "Cultura de Segurança",
      "Prevenção de Acidentes",
      "Uso Correto de EPIs",
      "Percepção de Riscos"
    ],
    recommendedActionCombo: "Blitz Ergonômica & Aferição de Pressão in loco",
    recommendedActionDescription: "Triagem física no local e orientação prática postural nos postos de trabalho."
  },
  {
    month: "Maio",
    campaign: "Hábitos Saudáveis",
    description: "Promoção de alimentação balanceada, hidratação e combate ao sedentarismo.",
    color: "#FEF9C3",
    recommendedLectures: [
      "Workshop Vida em Equilíbrio Planejamento Pessoal e Profissional",
      "Qualidade de Vida e Nutrição",
      "Ginástica Laboral",
      "Postura Correta",
      "Hidratação e Energia no Trabalho"
    ],
    recommendedActionCombo: "Avaliação de Bioimpedância Corporal in loco",
    recommendedActionDescription: "Mapeamento presencial de percentual de gordura, massa magra e índice metabólico."
  },
  {
    month: "Julho",
    campaign: "Prevenção de DST/HPV",
    description: "Incentivo à imunização e diagnóstico precoce contra o HPV.",
    color: "#F3E8FF",
    freeMaterialUrl: "https://vencerocancer.org.br/publicacao/cartilha-vacina-hpv/",
    freeMaterialLabel: "Cartilha Vacina HPV",
    recommendedLectures: [
      "ISTs (Infecções Sexualmente Transmissíveis)",
      "Vacinação do Adulto",
      "Hepatites Virais",
      "Prevenção do HPV"
    ],
    recommendedActionCombo: "Vouchers para Vacinação / Triagem Preventiva",
    recommendedActionDescription: "Acesso facilitado com desconto a imunizantes do adulto e testes com total sigilo."
  },
  {
    month: "Agosto",
    campaign: "Saúde Cardiovascular",
    description: "Conscientização sobre hipertensão, infarto e hábitos saudáveis.",
    color: "#FEE2E2",
    recommendedLectures: [
      "Prevenção de Doenças Cardiovasculares",
      "Estresse e Saúde do Coração",
      "Hipertensão e Cuidados Diários"
    ],
    recommendedActionCombo: "Circuito Cardiovascular (Pressão + Glicemia in loco)",
    recommendedActionDescription: "Triagem preventiva rápida no dia do evento para rastreio de hipertensão e diabetes."
  },
  {
    month: "Setembro",
    campaign: "Setembro Amarelo",
    description: "Valorização da vida e prevenção ativa ao suicídio.",
    color: "#FEF08A",
    freeMaterialUrl: "/blog/setembro-amarelo-2026",
    freeMaterialLabel: "Acessar Material",
    recommendedLectures: [
      "Setembro Amarelo – Valorização da Vida",
      "Cuidados com a Saúde Mental",
      "Treinamento Inteligência Emocional",
      "Plantão de Acolhimento Psicológico",
      "Treinamento Segurança Psicológica no Trabalho"
    ],
    recommendedActionCombo: "Sessão de massagem & Dinâmica de Descompressão",
    recommendedActionDescription: "Ação de acolhimento físico e psicoemocional com massagem na empresa."
  },
  {
    month: "Outubro",
    campaign: "Outubro Rosa",
    description: "Combate e prevenção precoce ao câncer de mama.",
    color: "#FCE7F3",
    freeMaterialUrl: "/blog/outubro-rosa-nas-empresas",
    freeMaterialLabel: "Acessar Material",
    recommendedLectures: [
      "Outubro Rosa – Autocuidado feminino",
      "Prevenção ao Câncer de Mama e Colo de Útero",
      "Autocuidado e Diagnóstico Precoce",
      "Saúde Integral da Mulher"
    ],
    recommendedActionCombo: "Desconto em Folha para Check-up Feminino ou Ambulatório Móvel",
    recommendedActionDescription: "Vouchers para exames preventivos ou coleta presencial na sede da empresa."
  },
  {
    month: "Novembro",
    campaign: "Novembro Azul",
    description: "Saúde do Homem e combate ao câncer de próstata.",
    color: "#DBEAFE",
    freeMaterialUrl: "/blog/novembro-azul-nas-empresas",
    freeMaterialLabel: "Acessar Artigo",
    recommendedLectures: [
      "Novembro Azul – Autocuidado masculino",
      "Saúde do Homem e Prevenção ao Câncer de Próstata",
      "Cuidado Integral Masculino",
      "Prevenção e Estilo de Vida"
    ],
    recommendedActionCombo: "Coleta de Exame de PSA in loco ou Desconto em Folha",
    recommendedActionDescription: "Exame de sangue preventivo para próstata (PSA Total) realizado na empresa ou em clínica credenciada."
  },
  {
    month: "Dezembro",
    campaign: "Dezembro Vermelho",
    description: "Mobilização nacional na prevenção do HIV/Aids e outras ISTs.",
    color: "#FEE2E2",
    recommendedLectures: [
      "Palestra/Treinamento tema Diversidade e Inclusão",
      "ISTs e Prevenção ao HIV/Aids",
      "Vacinação do Adulto",
      "Conscientização e Solidariedade"
    ],
    recommendedActionCombo: "Distribuição de Kits Preventivos e Testes Rápidos",
    recommendedActionDescription: "Ação educativa de conscientização com sigilo absoluto e orientações práticas de saúde."
  }
];

export const HEALTH_ACTIONS: HealthAction[] = [
  {
    title: "Cupom de desconto para exames",
    description: "Distribuição de vouchers e cupons de desconto exclusivos para os colaboradores realizarem exames de check-up."
  },
  {
    title: "Exames com desconto em folha",
    description: "Exames faturados pela empresa para desconto em folha de pagamento."
  },
  {
    title: "Bioimpedância corporal",
    description: "Avaliação da composição corporal completa (massa magra, taxa de gordura, índice metabólico e hidratação)."
  },
  {
    title: "Aferição de pressão + glicemia in loco",
    description: "Triagem preventiva presencial no dia do evento com aferição de pressão arterial e teste rápido de glicose."
  },
  {
    title: "Ambulatório móvel para exames de check-up incompany",
    description: "Unidade móvel equipada com equipe de enfermagem para coleta e exames preventivos de check-up direto na empresa."
  },
  {
    title: "Sorteio de exames",
    description: "Sorteio de pacotes de exames preventivos completos de check-up para aumentar o engajamento e participação da equipe."
  },
  {
    title: "Ações de massagem relaxante",
    description: "Sessões de massagem na empresa para alívio de tensões musculares, estresse e descompressão."
  }
];

export const CHECKUP_CARDS: CheckupCard[] = [
  {
    title: "Check-up Mulher",
    type: "woman",
    items: [
      "Hemograma Completo",
      "Glicemia de Jejum",
      "Colesterol Total e Frações",
      "Triglicerídeos",
      "Exame de Urina Tipo 1",
      "Orientação para Preventivo Ginecológico"
    ]
  },
  {
    title: "Check-up Homem",
    type: "man",
    items: [
      "Hemograma Completo",
      "Glicemia de Jejum",
      "Colesterol Total e Frações",
      "Triglicerídeos",
      "Exame de Urina Tipo 1",
      "PSA Total (conforme indicação médica/idade)"
    ]
  },
  {
    title: "Check-up Personalizado",
    type: "custom",
    items: [
      "Montado conforme o grau de risco da sua empresa",
      "Focado em riscos ergonômicos ou industriais",
      "Personalizável por faixa etária ou setor",
      "Direcionado por médicos do trabalho parceiros",
      "Inclui exames complementares específicos"
    ]
  }
];

export const BENEFITS: BenefitItem[] = [
  {
    title: "Redução do absenteísmo",
    description: "Reduz as faltas e licenças médicas ao identificar precocemente fatores de risco à saúde dos colaboradores."
  },
  {
    title: "Promoção ativa da saúde",
    description: "Cria uma cultura corporativa focada no bem-estar, autocuidado e hábitos de vida mais saudáveis."
  },
  {
    title: "Valorização das pessoas",
    description: "Aumenta o orgulho em pertencer e demonstra o cuidado real da empresa para com seus profissionais."
  },
  {
    title: "Maior engajamento",
    description: "Equipes integradas e participativas em ações dinâmicas, melhorando o clima organizacional."
  },
  {
    title: "Facilidade para o RH",
    description: "O programa entrega tudo pronto: do planejamento à execução, tirando a sobrecarga do seu time."
  },
  {
    title: "Planejamento estruturado",
    description: "Esqueça ações de última hora. Seu calendário anual de saúde estará definido e pronto para execução."
  },
  {
    title: "Campanhas organizadas",
    description: "Logística, palestrantes, materiais gráficos e digitais totalmente coordenados pela Reque SST."
  },
  {
    title: "Documentação completa",
    description: "Geração automática de listas de presença, relatórios de SIPAT e evidências para auditorias e eSocial."
  },
  {
    title: "Cultura de prevenção forte",
    description: "Transforma a obrigação legal em uma estratégia real de produtividade, inovação e retenção de talentos."
  }
];

export const STEPS: StepItem[] = [
  {
    number: 1,
    title: "Diagnóstico",
    description: "Analisamos o perfil da sua empresa, quantidade de colaboradores e histórico de saúde ocupacional."
  },
  {
    number: 2,
    title: "Planejamento Anual",
    description: "Desenhamos um cronograma sob medida, escolhendo as campanhas e exames ideais para o seu segmento."
  },
  {
    number: 3,
    title: "Execução das Campanhas",
    description: "Nossa equipe entrega os materiais de divulgação interna e alinha o cronograma com seu time."
  },
  {
    number: 4,
    title: "Ações de Saúde",
    description: "Profissionais de saúde vão até a sua empresa realizar as aferições, testes rápidos e orientações."
  },
  {
    number: 5,
    title: "Check-ups Preventivos",
    description: "Disponibilização de vouchers de exames preventivos ou realização de check-ups na empresa/clínica."
  },
  {
    number: 6,
    title: "Relatórios de Entrega",
    description: "Consolidação de todas as evidências, fotos, listas de presença e dados de participação."
  },
  {
    number: 7,
    title: "Indicadores de Impacto",
    description: "Apresentamos o retorno estratégico com métricas que guiarão as próximas ações preventivas da empresa."
  }
];

export const PROGRAM_ITEMS: ProgramItem[] = [
  {
    id: "palestras",
    title: "Palestras & Conscientização Anual",
    description: "Palestras presenciais ou online com materiais educativos (digitais e impressos) para a divulgação e engajamento do RH.",
    badge: "Comunicação e Educação"
  },
  {
    id: "planejamento",
    title: "Planejamento Estratégico Sob Medida",
    description: "Diagnóstico e mapeamento das necessidades corporativas para direcionar as ações e o cronograma anual.",
    badge: "Gestão Estratégica"
  },
  {
    id: "unidade-movel",
    title: "Atendimento com Unidade Móvel Clínica",
    description: "Estrutura clínica móvel completa estacionada na sua empresa para realização de exames e triagens sem deslocamento.",
    badge: "Estrutura In-Company"
  },
  {
    id: "triagens",
    title: "Ações Práticas de Saúde In Loco",
    description: "Aferições de pressão arterial, testes de glicemia, avaliação de IMC e bioimpedância realizadas por profissionais de saúde.",
    badge: "Triagens Preventivas"
  },
  {
    id: "checkups",
    title: "Check-ups e Vouchers Preventivos",
    description: "Baterias de exames preventivos (Homem, Mulher e Personalizado) com descontos exclusivos ou faturamento flexível.",
    badge: "Prevenção Diagnóstica"
  },
  {
    id: "relatorios",
    title: "Relatórios Gerenciais & Indicadores",
    description: "Consolidação detalhada dos dados de adesão, participação e perfil de saúde geral dos colaboradores.",
    badge: "Métricas e Inteligência"
  },
  {
    id: "esocial",
    title: "Evidências para eSocial e CIPA",
    description: "Geração automática de relatórios, fotos, certificados e listas de presença válidos para auditorias e fiscalizações.",
    badge: "Conformidade Legal"
  },
  {
    id: "suporte-rh",
    title: "Suporte Técnico e Operacional ao RH",
    description: "Equipe especializada dedicada para auxiliar o departamento de RH no agendamento e operacionalização das ações.",
    badge: "Suporte Dedicado"
  }
];

export const YEAR_ROUND_LECTURES: LectureCategory[] = [
  {
    id: "lideranca-comportamento",
    category: "Liderança e Comportamento",
    description: "Desenvolvimento de lideranças, inteligência emocional e relações saudáveis no trabalho.",
    items: [
      "Treinamento para Lideranças",
      "Treinamento Segurança Psicológica no Trabalho",
      "Treinamento Inteligência Emocional",
      "Palestra/Treinamento Assédio",
      "Diálogo Equipe Intergeracional",
      "Palestra/Treinamento tema Diversidade e Inclusão",
      "Workshop Vida em Equilíbrio Planejamento Pessoal e Profissional"
    ],
    recommendedAction: "Dinâmica de Integração e Roda de Conversa com Especialista"
  },
  {
    id: "saude-mental",
    category: "Saúde Mental e Emocional",
    description: "Acolhimento psicossocial, gestão de estresse e suporte contínuo às equipes.",
    items: [
      "Cuidados com a Saúde Mental",
      "Plantão de Acolhimento Psicológico",
      "Setembro Amarelo – Valorização da Vida"
    ],
    recommendedAction: "Sessão de massagem & Dinâmica de Descompressão"
  },
  {
    id: "seguranca-trabalho",
    category: "Segurança e Comportamento Seguro",
    description: "Conscientização sobre cultura preventiva, NR1, EPIs e redução de acidentes.",
    items: [
      "Palestra Comportamento Seguro",
      "Palestra/Treinamento NR1 - Os riscos e estratégias possíveis",
      "Cultura de Segurança",
      "Prevenção de Acidentes",
      "Uso Correto de EPIs"
    ],
    recommendedAction: "Aferição de Pressão & Teste de Glicemia in loco"
  },
  {
    id: "campanhas-autocuidado",
    category: "Campanhas e Autocuidado",
    description: "Palestras temáticas de conscientização para datas oficiais e saúde integral.",
    items: [
      "Março – Empoderamento feminino",
      "Outubro Rosa – Autocuidado feminino",
      "Novembro Azul – Autocuidado masculino"
    ],
    recommendedAction: "Vouchers de Check-up Preventivo e Ações de Bem-Estar"
  },
  {
    id: "ergonomia",
    category: "Ergonomia",
    description: "Orientações de postura, prevenção de sobrecarga e adaptação ergonômica presencial e home office.",
    items: [
      "Ergonomia no Trabalho",
      "Postura Correta",
      "Ginástica Laboral",
      "Ergonomia no Home Office"
    ],
    recommendedAction: "Blitz Postural nos Postos de Trabalho & Ginástica Laboral"
  },
  {
    id: "saude-preventiva",
    category: "Saúde Preventiva",
    description: "Orientações fundamentais para imunização e combate a infecções.",
    items: [
      "Vacinação do Adulto",
      "ISTs (Infecções Sexualmente Transmissíveis)",
      "Hepatites Virais"
    ],
    recommendedAction: "Voucher de Exames Preventivos / Testagem Rápida"
  },
  {
    id: "primeiros-socorros",
    category: "Primeiros Socorros",
    description: "Capacitação prática em atendimento imediato e noções de urgência.",
    items: [
      "Noções de Primeiros Socorros"
    ],
    recommendedAction: "Simulação Prática com Boneco de RCP e Primeiros Socorros"
  }
];

export const NR_TRAININGS: NrTraining[] = [
  {
    code: "NR-01",
    title: "Disposições Gerais e GRO/PGR",
    description: "Capacitação em Gerenciamento de Riscos Ocupacionais e ordens de serviço de segurança.",
    modalities: ["Presencial", "EAD"],
    badge: "Obrigatório Geral"
  },
  {
    code: "NR-05",
    title: "CIPA & Combate ao Assédio",
    description: "Formação de cipeiros e designados com módulo obrigatório de prevenção ao assédio no trabalho.",
    modalities: ["Presencial", "EAD", "Semipresencial"],
    badge: "Comissão Interna"
  },
  {
    code: "NR-06",
    title: "EPI - Equipamentos de Proteção Individual",
    description: "Treinamento sobre uso correto, guarda, higienização e limites de proteção dos EPIs.",
    modalities: ["Presencial", "EAD"],
    badge: "Fundamental"
  },
  {
    code: "NR-10",
    title: "Segurança em Instalações Elétricas",
    description: "Curso Básico e Complementar (SEP) para profissionais que interagem com eletricidade.",
    modalities: ["Presencial", "Semipresencial", "EAD"],
    badge: "Alto Risco"
  },
  {
    code: "NR-11",
    title: "Operador de Máquinas e Transporte",
    description: "Formação e reciclagem para Operador de Empilhadeira, Ponte Rolante, Transpaleteira e Munck.",
    modalities: ["Presencial In-Company", "Prático"],
    badge: "Operacional"
  },
  {
    code: "NR-12",
    title: "Segurança em Máquinas e Equipamentos",
    description: "Capacitação específica para operação segura e procedimentos de parada e manutenção.",
    modalities: ["Presencial", "EAD"],
    badge: "Industrial"
  },
  {
    code: "NR-18",
    title: "Segurança na Construção Civil",
    description: "Treinamento admissional e periódico para canteiros de obras e indústria da construção.",
    modalities: ["Presencial", "EAD"],
    badge: "Construção"
  },
  {
    code: "NR-20",
    title: "Inflamáveis e Combustíveis",
    description: "Cursos Básico, Intermediário e Avançado para manuseio, transporte e estocagem segura.",
    modalities: ["Presencial", "EAD"],
    badge: "Químico"
  },
  {
    code: "NR-23",
    title: "Brigada de Incêndio e Emergências",
    description: "Teoria e prática de combate a princípios de incêndio, abandono de área e primeiros socorros.",
    modalities: ["Presencial In-Company", "Prático"],
    badge: "Emergência"
  },
  {
    code: "NR-33",
    title: "Espaços Confinados (Vigia e Supervisor)",
    description: "Capacitação e reciclagem para entrada, permanência e supervisão em espaços confinados.",
    modalities: ["Presencial In-Company", "Prático"],
    badge: "Alto Risco"
  },
  {
    code: "NR-35",
    title: "Trabalho em Altura",
    description: "Planejamento, organização e execução de atividades acima de 2 metros com simulações práticas.",
    modalities: ["Presencial In-Company", "Prático"],
    badge: "Alto Risco"
  },
  {
    code: "SOCORROS",
    title: "Noções de Primeiros Socorros & RCP",
    description: "Suporte básico de vida, reanimação cardiorrespiratória, desengasgo e atendimento a traumas.",
    modalities: ["Presencial", "EAD", "Semipresencial"],
    badge: "Essencial"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "O programa atende empresas de qualquer porte?",
    answer: "Sim, o Calendário Anual de Saúde e Palestras é altamente flexível. Estruturamos a proposta ideal de acordo com a quantidade de colaboradores e filiais, atendendo desde pequenas empresas até grandes indústrias."
  },
  {
    question: "As campanhas podem ser presenciais ou online?",
    answer: "Ambas. Oferecemos palestras e materiais em formato híbrido (presencial na sua sede ou online por videoconferência/plataforma exclusiva) para garantir que colaboradores remotos ou de turnos variados também participem."
  },
  {
    question: "A unidade móvel atende toda a região?",
    answer: "Nossa Unidade Móvel está equipada e homologada para ir diretamente até a sede da sua empresa, otimizando o tempo dos funcionários e evitando deslocamentos externos. Consulte nossa equipe comercial sobre a área geográfica de cobertura para deslocamento físico."
  },
  {
    question: "É possível personalizar o calendário de campanhas?",
    answer: "Com certeza. Embora sugerimos um calendário nacional consagrado (como Outubro Rosa, Novembro Azul), nós mapeamos as necessidades específicas da sua empresa para focar em temas mais urgentes como ergonomia, estresse ou vacinação conforme seu setor."
  },
  {
    question: "A empresa recebe documentação das ações?",
    answer: "Sim. Todo evento gera evidências documentais como listas de presença, fotos de realização, certificados e relatórios técnicos. Esses arquivos servem de evidências para o eSocial, comitês de CIPA, auditorias de ISO, e fiscalizações trabalhistas."
  },
  {
    question: "Os exames estão inclusos ou podem ser contratados conforme a necessidade?",
    answer: "Os exames preventivos de check-up e serviços adicionais podem ser contratados sob medida na proposta corporativa ou na modalidade sob demanda, onde a empresa ou colaborador adquire pacotes conforme o perfil necessário."
  }
];
