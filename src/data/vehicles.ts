export const LEAD_FORM_URL = 'https://forms.gle/WHGsVGRRyU7viVc66';

export const HERO_IMAGE = '/src/assets/images/hero_sophia_ev_1797028167928.jpg';
export const INTERIOR_IMAGE = '/src/assets/images/interior_eco_cabin_1797028171241.jpg';

export type PowertrainType = 'eletrico' | 'hibrido';

export interface VehicleSpec {
  label: string;
  value: string;
}

export interface Vehicle {
  id: string;
  name: string;
  powertrain: PowertrainType;
  powertrainLabel: string;
  bodyStyle: string;
  headlineMetric: string;
  headlineMetricLabel: string;
  shortDescription: string;
  overview: string;
  image: string;
  imageAlt: string;
  specs: VehicleSpec[];
  highlights: string[];
  startingInfo: string;
}

export const HERO_METRICS = [
  {
    value: '10 anos',
    label: 'Garantia total nas baterias',
  },
  {
    value: '8 anos',
    label: 'Garantia nos demais componentes',
  },
  {
    value: '0 g/km',
    label: 'Emissão de CO₂ na linha elétrica',
  },
  {
    value: 'Até 60%',
    label: 'Menor custo de manutenção periódica',
  },
] as const;

export const VEHICLES: Vehicle[] = [
  {
    id: 'aura-e',
    name: 'SOPHIA Aura E',
    powertrain: 'eletrico',
    powertrainLabel: '100% Elétrico',
    bodyStyle: 'SUV Médio',
    headlineMetric: '540 km',
    headlineMetricLabel: 'Autonomia',
    shortDescription:
      'Espaço familiar amplo, condução silenciosa e eficiência energética para rotina urbana e viagens.',
    overview:
      'Desenvolvido sobre plataforma elétrica dedicada, o SOPHIA Aura E combina piso plano, isolamento acústico refinado e gerenciamento térmico inteligente de bateria para manter desempenho constante em qualquer clima.',
    image: '/src/assets/images/model_aura_suv_1797028167911.jpg',
    imageAlt:
      'SOPHIA Aura E, SUV médio 100% elétrico prata-sálvia estacionado em mirante costeiro cercado por colinas verdes sob luz natural da manhã',
    startingInfo: 'Condições sob consulta com taxa diferenciada',
    specs: [
      {label: 'Motorização', value: 'Elétrico síncrono traseiro'},
      {label: 'Potência', value: '286 cv'},
      {label: 'Autonomia estimada', value: '540 km (WLTP)'},
      {label: 'Recarga rápida DC (20–80%)', value: '28 minutos'},
      {label: 'Bateria', value: '77 kWh · LFP refrigerada'},
      {label: 'Garantia das baterias', value: '10 anos total'},
      {label: 'Garantia do veículo', value: '8 anos total'},
    ],
    highlights: [
      'Teto panorâmico com filtro térmico e proteção UV',
      'Frenagem regenerativa ajustável em 3 níveis com condução one-pedal',
      'Assistente de permanência em faixa e controle de cruzeiro adaptativo',
      'Revestimento interno produzido com materiais sustentáveis e livres de origem animal',
    ],
  },
  {
    id: 'lumen-s',
    name: 'SOPHIA Lumen S',
    powertrain: 'eletrico',
    powertrainLabel: '100% Elétrico',
    bodyStyle: 'Sedã Fastback',
    headlineMetric: '610 km',
    headlineMetricLabel: 'Autonomia',
    shortDescription:
      'Aerodinâmica limpa, resposta imediata ao acelerador e a maior autonomia da coleção SOPHIA Motors.',
    overview:
      'O SOPHIA Lumen S une linhas fastback de baixo arrasto a um conjunto elétrico de alta densidade energética. Pensado para quem percorre longas distâncias com zero emissão local e baixíssimo custo por quilômetro.',
    image: '/src/assets/images/model_lumen_sedan_1797028169655.jpg',
    imageAlt:
      'SOPHIA Lumen S, sedã fastback 100% elétrico branco perolado em frente a uma estufa botânica de vidro sob luz clara do dia',
    startingInfo: 'Pronta entrega e agendamento de test-drive',
    specs: [
      {label: 'Motorização', value: 'Elétrico de alta eficiência'},
      {label: 'Potência', value: '340 cv'},
      {label: 'Autonomia estimada', value: '610 km (WLTP)'},
      {label: 'Recarga rápida DC (20–80%)', value: '24 minutos'},
      {label: 'Bateria', value: '86 kWh · gerenciamento térmico ativo'},
      {label: 'Garantia das baterias', value: '10 anos total'},
      {label: 'Garantia do veículo', value: '8 anos total'},
    ],
    highlights: [
      'Atualizações remotas de software (OTA) para navegação e gestão de energia',
      'Painel panorâmico minimalista com integração nativa a smartphone',
      'Bomba de calor de alta eficiência que preserva a autonomia em viagens',
      'Sensores 360° com câmera de alta definição e frenagem autônoma de emergência',
    ],
  },
  {
    id: 'terra-h',
    name: 'SOPHIA Terra H',
    powertrain: 'hibrido',
    powertrainLabel: 'Híbrido Plug-in',
    bodyStyle: 'SUV Crossover',
    headlineMetric: '1.080 km',
    headlineMetricLabel: 'Autonomia combinada',
    shortDescription:
      'Trajetos diários no modo 100% elétrico com liberdade total em qualquer estrada brasileira.',
    overview:
      'O SOPHIA Terra H oferece a transição mais versátil para a mobilidade limpa. Durante a semana, roda silenciosamente no modo elétrico; em rotas longas, o sistema híbrido gerencia automaticamente a combinação mais econômica.',
    image: '/src/assets/images/model_terra_hybrid_1797028170077.jpg',
    imageAlt:
      'SOPHIA Terra H, SUV crossover híbrido plug-in cinza mineral estacionado em terraço de pedra e madeira com vista para vale montanhoso verde',
    startingInfo: 'Avaliação facilitada do seu usado na troca',
    specs: [
      {label: 'Motorização', value: 'Híbrido plug-in (elétrico + combustão)'},
      {label: 'Potência combinada', value: '310 cv'},
      {label: 'Autonomia modo elétrico', value: '115 km'},
      {label: 'Autonomia combinada', value: '1.080 km'},
      {label: 'Recarga doméstica AC', value: '3h15 (0–100%)'},
      {label: 'Garantia das baterias', value: '10 anos total'},
      {label: 'Garantia do veículo', value: '8 anos total'},
    ],
    highlights: [
      'Seleção inteligente entre modos Elétrico, Híbrido e Economia de Estrada',
      'Recarga simples em tomada residencial dedicada ou wallbox compacto',
      'Porta-malas generoso de 535 litros sem perda de espaço para as baterias',
      'Sete airbags e estrutura reforçada em aço de alta resistência',
    ],
  },
  {
    id: 'clara-h',
    name: 'SOPHIA Clara H',
    powertrain: 'hibrido',
    powertrainLabel: 'Híbrido Flex',
    bodyStyle: 'Hatch Urbano',
    headlineMetric: '23,4 km/L',
    headlineMetricLabel: 'Consumo urbano',
    shortDescription:
      'Agilidade na cidade com recarga automática nas frenagens e manutenção simples e acessível.',
    overview:
      'Ideal para quem busca economia imediata sem alterar a rotina de abastecimento. O SOPHIA Clara H recupera energia a cada desaceleração e prioriza o motor elétrico no trânsito urbano, reduzindo drasticamente o consumo e as emissões.',
    image: '/src/assets/images/model_clara_compact_1797028171025.jpg',
    imageAlt:
      'SOPHIA Clara H, hatch urbano híbrido branco-gelo estacionado em avenida arborizada e iluminada com fachadas claras',
    startingInfo: 'Condições especiais de lançamento para pessoa física e CNPJ',
    specs: [
      {label: 'Motorização', value: 'Híbrido autorrecarregável Flex'},
      {label: 'Potência combinada', value: '168 cv'},
      {label: 'Consumo urbano médio', value: '23,4 km/L'},
      {label: 'Recarga da bateria', value: '100% regenerativa (sem cabo)'},
      {label: 'Transmissão', value: 'e-CVT eletrônica contínua'},
      {label: 'Garantia das baterias', value: '10 anos total'},
      {label: 'Garantia do veículo', value: '8 anos total'},
    ],
    highlights: [
      'Dispensa ponto de carregamento externo graças à regeneração contínua',
      'Excelente visibilidade panorâmica e raio de giro reduzido para manobras',
      'Revisões com preço fixo e intervalos ampliados',
      'Compatível com etanol renovável para pegada de carbono ainda menor',
    ],
  },
];

export const BENEFITS = [
  {
    number: '01.',
    title: 'Ecologicamente corretos',
    description:
      'Zero emissão de gases poluentes na condução 100% elétrica e redução expressiva de CO₂ na linha híbrida. Cada cabine adota revestimentos sustentáveis, tecidos reciclados e madeira de manejo certificado.',
  },
  {
    number: '02.',
    title: 'Tecnologia pensada para o dia a dia',
    description:
      'Frenagem regenerativa inteligente, carregamento rápido em corrente contínua, central intuitiva com atualizações remotas e um pacote completo de assistência ativa à direção para trajetos mais seguros.',
  },
  {
    number: '03.',
    title: 'Baixo custo de manutenção',
    description:
      'Sistemas eletrificados possuem menos peças móveis sujeitas a atrito e desgaste. Nos modelos elétricos não há troca de óleo de motor, correias ou velas, além de pastilhas de freio muito mais duráveis.',
  },
  {
    number: '04.',
    title: 'Silêncio e conforto luminoso',
    description:
      'Sem ruído mecânico ou vibrações no trânsito urbano. O isolamento acústico combinado a superfícies claras e tetos panorâmicos transforma cada deslocamento em uma pausa serena.',
  },
] as const;

export const WARRANTY_ITEMS = [
  {
    duration: '10 anos',
    subject: 'Baterias de alta tensão',
    summary:
      'Cobertura total de fábrica para o conjunto de baterias, incluindo módulos de células, sistema de gerenciamento eletrônico (BMS) e controle térmico.',
    points: [
      'Proteção integral contra defeitos de fabricação e degradação prematura',
      'Transferível para o próximo proprietário, preservando o valor de revenda',
      'Diagnóstico eletrônico gratuito nas revisões programadas',
    ],
  },
  {
    duration: '8 anos',
    subject: 'Demais componentes do veículo',
    summary:
      'Garantia total que cobre motorização elétrica e híbrida, inversores de potência, transmissão, suspensão, direção elétrica e sistemas eletrônicos embarcados.',
    points: [
      'Cobertura abrangente sem letras miúdas para peças estruturais e eletrônicas',
      'Rede técnica especializada com ferramentas certificadas para alta tensão',
      'Peças originais com histórico digital vinculado ao chassi do veículo',
    ],
  },
] as const;
