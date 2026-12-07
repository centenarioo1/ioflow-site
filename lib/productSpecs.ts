// lib/productSpecs.ts

export interface ProductSpecParam {
  label: string;
  valor: string;
}

export interface ProductUsageStep {
  titulo: string;
  instrucao: string;
}

export interface ProductTechSpec {
  resumoTecnico: string;
  composicao: string[];
  parametros: ProductSpecParam[];
  modoDeUso: ProductUsageStep[];
  indicadoPara: string[];
  dicaTecnica: string;
}

export const PRODUCT_SPECS: Record<string, ProductTechSpec> = {
  // 1. SUBSTRATOS & AERAÇÃO
  '58257070448': {
    resumoTecnico:
      'O Substrato Rico BIOFLOW® (Húmus Mix) foi formulado para entregar o equilíbrio ideal entre retenção de umidade, oxigenação radicular e nutrição orgânica natural desde o primeiro dia. Sua fração de 20% de húmus de minhoca puro atua como tampão microbiológico e reservatório gradual de nutrientes, reduzindo a necessidade de adubações pesadas na fase vegetativa e mantendo o solo vivo e solto por todo o ciclo.',
    composicao: [
      '40% Fibra de Coco Lavada (retenção hídrica equilibrada e baixa salinidade)',
      '30% Perlita Expandida Grossa (aeração permanente sem compactação)',
      '20% Húmus Puro de Minhoca (microbiologia ativa e ácidos húmicos/fúlvicos)',
      '10% Casca de Arroz Carbonizada (drenagem rápida e silício orgânico SiO₂)',
    ],
    parametros: [
      { label: 'pH Ideal de Manejo', valor: '6,0 – 6,5' },
      { label: 'EC Alvo (Fertirrigação)', valor: '500 a 2.000 µS/cm (conforme fase)' },
      { label: 'Natureza Física', valor: 'Substrato pronto, leve e aerado' },
      { label: 'Aplicação', valor: 'Direto no vaso ou canteiro' },
    ],
    modoDeUso: [
      {
        titulo: 'Plantio Direto em Vasos',
        instrucao: 'Preencha o vaso diretamente com o Substrato Rico sem compactar em excesso. Regue suavemente até umedecer todo o perfil.',
      },
      {
        titulo: 'Manejo de Rega e Nutrição',
        instrucao: 'Regue a cada 2 a 3 dias respeitando a secagem parcial do vaso. Intercale 1 rega com água pura desclorada e 1 fertirrigação.',
      },
      {
        titulo: 'Protocolo BIOFLOW®',
        instrucao: 'Por conter 20% de húmus nativo, aplique desconto de -5 mL/L no Bio-Green® durante a fase vegetativa.',
      },
    ],
    indicadoPara: [
      'Vasos internos e externos',
      'Hortaliças, ervas aromáticas e flores',
      'Frutíferas em vaso e pomar doméstico',
      'Cultivadores que buscam praticidade com solo vivo equilibrado',
    ],
    dicaTecnica:
      'Intercale as regas entre solução nutritiva e água pura desclorada para evitar acúmulo de sais e manter a microbiota do húmus ativa.',
  },

  '23299389409': {
    resumoTecnico:
      'O Super-Solo Completo BIOFLOW® (Solo Vivo) é um substrato pré-nutrido de liberação gradual projetado para quem deseja cultivar com máxima simplicidade — bastando regar com água limpa e ativadores biológicos. Sua fórmula combina base física ultra-aerada com matéria orgânica maturada, Bokashi e Biochar (carvão vegetal ativado), criando um ecossistema microbiano estável que sustenta a planta da muda à floração.',
    composicao: [
      'Turfa de Sphagnum e Fibra de Coco Lavada (base estrutural leve)',
      'Perlita Expandida Grossa e Casca de Arroz Carbonizada (oxigenação e silício)',
      'Húmus de Minhoca Puro + Bokashi Orgânico (inóculo microbiológico vivo)',
      'Biochar (Carvão Vegetal Ativado) + Minerais Naturais de liberação lenta',
    ],
    parametros: [
      { label: 'pH Ideal de Manejo', valor: '6,2 – 6,8' },
      { label: 'EC Alvo', valor: '300 a 1.600 µS/cm (reduzido no vegetativo)' },
      { label: 'Natureza Física', valor: 'Solo vivo pré-fertilizado pronto para uso' },
      { label: 'Rendimento', valor: 'Preenche integralmente vasos conforme litragem (5L/10L/20L)' },
    ],
    modoDeUso: [
      {
        titulo: 'Montagem do Vaso',
        instrucao: 'Utilize puro diretamente no vaso definitivo (preferencialmente vasos a partir de 10L para maior estabilidade biológica).',
      },
      {
        titulo: 'Fase Vegetativa',
        instrucao: 'O solo já fornece o Nitrogênio necessário nas primeiras semanas. Mantenha a biologia ativa com Bio-EM1 (10 mL/L) e Bio-Melaço (5 mL/L).',
      },
      {
        titulo: 'Fase de Floração',
        instrucao: 'A partir da transição floral, reforce o aporte de Fósforo e Potássio com Bio-Potassium® para maximizar densidade e aroma.',
      },
    ],
    indicadoPara: [
      'Cultivo orgânico em vasos, varandas, jardins e estufas',
      'Flores ornamentais, frutíferas em vaso, ervas e hortaliças',
      'Vasos médios e grandes sem necessidade de correções diárias',
    ],
    dicaTecnica:
      'Use sempre água descansada por 24h (sem cloro) para preservar as bactérias e fungos benéficos colonizados no Biochar e no Bokashi.',
  },

  '58256436680': {
    resumoTecnico:
      'O BioMix BIOFLOW® combina 50% de Turfa de Sphagnum, 40% de Perlita Expandida e 10% de Casca de Arroz Carbonizada em uma matriz leve, estável e altamente oxigenada. É a base clássica para germinação, enraizamento de mudas e cultivos onde você deseja controlar a nutrição com precisão ou montar sua própria receita de solo rico.',
    composicao: [
      '50% Turfa de Sphagnum selecionada (alta CTC e retenção equilibrada de água)',
      '40% Perlita Expandida Grossa (bolsas de ar permanentes na zona radicular)',
      '10% Casca de Arroz Carbonizada (drenagem rápida e aporte de silício SiO₂)',
    ],
    parametros: [
      { label: 'pH Natural', valor: 'Levemente ácido e estável (ideal para absorção)' },
      { label: 'Natureza Física', valor: 'Substrato leve de baixa carga nutricional' },
      { label: 'Drenagem / Aeração', valor: 'Alta porosidade sem compactação' },
      { label: 'Aplicação', valor: 'Puro com fertirrigação ou base para misturas' },
    ],
    modoDeUso: [
      {
        titulo: 'Germinação e Mudas',
        instrucao: 'Use puro em sementeiras, copos de transplante ou vasos iniciais para evitar o sufocamento das raízes jovens.',
      },
      {
        titulo: 'Base para Solo Rico',
        instrucao: 'Misture 70% a 80% de BioMix com 20% a 30% de Húmus de Minhoca Puro para obter um substrato orgânico equilibrado.',
      },
      {
        titulo: 'Fertirrigação',
        instrucao: 'Quando usado puro, inicie a nutrição líquida com Bio-Start® e Bio-Green® já a partir da primeira semana após a germinação.',
      },
    ],
    indicadoPara: [
      'Sementeiras, mudas e transplantes',
      'Vasos internos, varandas e estufas',
      'Montagem personalizada de Solo Rico ou Super Solo',
    ],
    dicaTecnica:
      'Para resultado aromático superior sem perder velocidade, adicione 20% de Húmus de Minhoca ao BioMix e siga a tabela de Solo Rico.',
  },

  '23599409706': {
    resumoTecnico:
      'O Coco Mix 50/50 BIOFLOW® é um substrato 100% inerte desenvolvido para hidroponia passiva e fertirrigação de alta precisão. Composto em partes iguais por Fibra de Coco Lavada (dessalinizada e com baixa condutividade elétrica) e Perlita Expandida Grossa, garante oxigenação radicular extrema e resposta nutricional imediata sem interferir nos sais da solução.',
    composicao: [
      '50% Fibra de Coco Granulada Lavada e Dessalinizada (EC baixo, livre de taninos)',
      '50% Perlita Expandida Grossa Mineral (drenagem ultrarrápida e aeração máxima)',
    ],
    parametros: [
      { label: 'pH Recomendado', valor: '5,8 – 6,0 (Veg) | 6,0 – 6,3 (Flora)' },
      { label: 'EC / Condutividade', valor: '600 – 1.400 µS/cm (Veg) | 1.600 – 2.200 µS/cm (Flora)' },
      { label: 'Reserva Nativa', valor: '0% (100% Inerte e estéril)' },
      { label: 'Frequência de Rega', valor: 'Diária ou a cada 2 dias com fertirrigação' },
    ],
    modoDeUso: [
      {
        titulo: 'Fertirrigação Contínua',
        instrucao: 'Por ser 100% inerte, aplique a solução nutritiva completa BIOFLOW® em todas as regas durante o ciclo ativo.',
      },
      {
        titulo: 'Controle de Runoff (Escoamento)',
        instrucao: 'Regue até escorrer cerca de 10% a 20% pelo fundo do vaso. Se a água do pratinho ultrapassar 2.400 µS/cm, faça uma rega leve com água pura.',
      },
      {
        titulo: 'Limpeza Final com Água Pura',
        instrucao: 'Nas últimas 2 semanas antes da colheita, regue apenas com água pura e Bio-EM1 (5 mL/L) para consumir sais residuais.',
      },
    ],
    indicadoPara: [
      'Hidroponia passiva e sistemas de gotejamento',
      'Cultivadores que buscam crescimento acelerado e controle total de EC/pH',
      'Estufas, vasos e cultivos de alta performance',
    ],
    dicaTecnica:
      'Nunca regue apenas com água pura durante o pico vegetativo ou floral no Coco Mix 50/50 — mantenha a calda calibrada em µS/cm.',
  },

  '58224280842': {
    resumoTecnico:
      'Os Plugs Enraizadores de Lã de Rocha BIOFLOW® são cubos estéreis projetados para oferecer a relação exata entre retenção de água e oxigênio na fase mais sensível da planta. Facilitam a germinação uniforme de sementes e o enraizamento rápido de mudas e ramos (estaquia), permitindo o transplante direto para qualquer substrato ou sistema hidropônico sem causar estresse radicular.',
    composicao: [
      '100% Lã de Rocha mineral estéril de alta porosidade',
    ],
    parametros: [
      { label: 'pH de Hidratação', valor: 'Ajustar água para 5,5 – 5,8 antes de usar' },
      { label: 'Apresentações', valor: '20, 40, 60 ou 80 unidades' },
      { label: 'Esterilidade', valor: 'Livre de patógenos, fungos e sementes invasoras' },
    ],
    modoDeUso: [
      {
        titulo: 'Hidratação Prévia',
        instrucao: 'Mergulhe os plugs em água limpa com pH ajustado (5,5 a 5,8) e opcionalmente 10 mL/L de Bio-Start® por alguns minutos.',
      },
      {
        titulo: 'Germinação ou Estaquia',
        instrucao: 'Escorra o excesso sem espremer a lã de rocha, insira a semente ou estaca no orifício central e mantenha em estufa úmida.',
      },
      {
        titulo: 'Transplante Sem Estresse',
        instrucao: 'Assim que as raízes brancas apontarem na base e laterais do cubo, transfira o plug inteiro diretamente para o vaso ou sistema hidropônico.',
      },
    ],
    indicadoPara: [
      'Germinação de sementes',
      'Enraizamento de mudas e ramos (estaquia)',
      'Sistemas hidropônicos, Coco Mix e solo vivo',
    ],
    dicaTecnica:
      'Nunca aperte ou esprema o cubo de lã de rocha encharcado — isso destrói a estrutura de microfibras que retém o oxigênio para as raízes.',
  },

  // 2. CONDICIONADORES DE SOLO & AERAÇÃO
  '58221639971': {
    resumoTecnico:
      'Os Chips de Coco Lavado BIOFLOW® são cubos selecionados de casca de coco tratados e lavados para remover excesso de sais e taninos. Sua estrutura em pedaços cria macro-bolsas de ar no vaso, garantindo drenagem imediata, alta oxigenação e durabilidade estrutural para plantas epífitas e tropicais.',
    composicao: [
      '100% Casca de Coco em cubos (chips) lavada e com baixa condutividade elétrica (EC baixo)',
    ],
    parametros: [
      { label: 'Salinidade', valor: 'Baixa (lavado e livre de taninos agressivos)' },
      { label: 'Volumes', valor: '5L, 10L e 20L' },
      { label: 'Uso Puro ou Mistura', valor: '100% puro ou 20% a 40% em misturas' },
    ],
    modoDeUso: [
      {
        titulo: 'Orquídeas e Epífitas (Uso Puro)',
        instrucao: 'Utilize puro ou combinado com carvão vegetal e casca de pinus para fixação firme e ventilação das raízes aéreas.',
      },
      {
        titulo: 'Mistura em Substratos',
        instrucao: 'Adicione de 20% a 40% ao substrato habitual para evitar compactação em vasos grandes.',
      },
      {
        titulo: 'Camada de Drenagem',
        instrucao: 'Pode ser usado no fundo dos vasos para facilitar o escoamento da água da rega.',
      },
    ],
    indicadoPara: [
      'Orquídeas, antúrios, bromélias e samambaias',
      'Folhagens tropicais (costela-de-adão, jiboias, filodendros)',
      'Rosas do deserto e plantas que não toleram encharcamento',
    ],
    dicaTecnica:
      'Em orquídeas, regue apenas quando os chips estiverem quase secos ao toque — eles retêm umidade por dentro mantendo o exterior aerado.',
  },

  '58206260102': {
    resumoTecnico:
      'A Bio-Perlita BIOFLOW® é um mineral vulcânico expandido em altas temperaturas, formando grânulos brancos ultraleves e altamente porosos de granulometria grossa. Totalmente inerte e estéril, ela não se decompõe nem altera o pH do solo, garantindo drenagem rápida e oxigenação permanente ao redor das raízes.',
    composicao: [
      '100% Rocha Vulcânica Expandida (Perlita Expandida Grossa)',
    ],
    parametros: [
      { label: 'pH', valor: 'Neutro e estável (não altera o solo)' },
      { label: 'Reserva Nutricional', valor: 'Inerte (0% sais ou nutrientes)' },
      { label: 'Proporção Recomendada', valor: '10% a 30% no preparo de substratos' },
    ],
    modoDeUso: [
      {
        titulo: 'Mistura para Vasos e Hortas',
        instrucao: 'Misture de 10% a 30% de Perlita Expandida ao substrato ou terra vegetal para eliminar o risco de compactação.',
      },
      {
        titulo: 'Produção de Mudas e Estacas',
        instrucao: 'Combine em até 50% com fibra de coco ou turfa para criar um meio ultraleve para enraizamento rápido.',
      },
      {
        titulo: 'Cactos e Suculentas',
        instrucao: 'Aumente a proporção para 30% a 50% na mistura para garantir drenagem instantânea.',
      },
    ],
    indicadoPara: [
      'Vasos internos, estufas e vasos auto-irrigáveis',
      'Cactos, suculentas, rosas do deserto e orquídeas',
      'Sementeiras e produção de mudas',
    ],
    dicaTecnica:
      'Umedeça levemente a perlita com um borrifador antes de misturá-la ao substrato para evitar poeira mineral durante o manuseio.',
  },

  '58256222893': {
    resumoTecnico:
      'A Bio-Fibra BIOFLOW® (Fibra de Coco Triturada Lavada) passa por rigoroso processo de lavagem e estabilização para eliminar sais e taninos em excesso, entregando pH equilibrado entre 5,5 e 6,2. Sua textura granulada retém água na medida certa mantendo bolsas de ar que impedem o apodrecimento radicular.',
    composicao: [
      '100% Fibra de Coco Granulada Lavada e Estabilizada',
    ],
    parametros: [
      { label: 'Faixa de pH', valor: '5,5 – 6,2 (estabilizado)' },
      { label: 'Salinidade', valor: 'Baixo EC (lavada e dessalinizada)' },
      { label: 'Proporção em Misturas', valor: '20% a 40% do volume total' },
    ],
    modoDeUso: [
      {
        titulo: 'Condicionamento de Substratos',
        instrucao: 'Misture de 20% a 40% de Fibra de Coco ao solo, húmus ou terra vegetal para aumentar a retenção hídrica sem encharcar.',
      },
      {
        titulo: 'Hidroponia Passiva',
        instrucao: 'Combine 50% de Fibra de Coco Lavada com 50% de Perlita Expandida Grossa.',
      },
      {
        titulo: 'Rosas do Deserto e Folhagens',
        instrucao: 'Use em conjunto com casca de arroz carbonizada e perlita para raízes firmes e bem oxigenadas.',
      },
    ],
    indicadoPara: [
      'Rosas do deserto, orquídeas e plantas tropicais',
      'Hortas em vasos, jardineiras e sementeiras',
      'Base para formulação de substratos profissionais',
    ],
    dicaTecnica:
      'Diferente do pó de coco comum não tratado, a fibra lavada BIOFLOW® pode ser usada imediatamente sem risco de queimar mudas por excesso de sódio.',
  },

  '22199406873': {
    resumoTecnico:
      'A Bio-Arroz Carbon BIOFLOW® é obtida pela carbonização controlada da casca de arroz, processo que esteriliza o material e preserva sua estrutura leve e porosa rica em sílica natural (SiO₂). Melhora drasticamente a drenagem e aeração do solo, além de fortalecer a parede celular das plantas contra estresses térmicos e pragas.',
    composicao: [
      '100% Casca de Arroz Carbonizada rica em Silício orgânico (SiO₂) e Carbono',
    ],
    parametros: [
      { label: 'Esterilidade', valor: 'Livre de pragas, fungos e sementes invasoras' },
      { label: 'Proporção Recomendada', valor: '20% a 40% na mistura de substratos' },
      { label: 'Benefício Extra', valor: 'Fonte natural de Silício (caules mais rígidos)' },
    ],
    modoDeUso: [
      {
        titulo: 'Mistura de Substratos',
        instrucao: 'Incorpore de 20% a 40% de Casca de Arroz Carbonizada à terra vegetal, turfa, fibra de coco ou húmus.',
      },
      {
        titulo: 'Sementeiras e Mudas',
        instrucao: 'Utilize na composição de bandejas de mudas para facilitar o arranque e evitar tombamento por excesso de umidade.',
      },
    ],
    indicadoPara: [
      'Todos os tipos de substratos para vasos e canteiros',
      'Cactos, suculentas, rosas do deserto e orquídeas',
      'Produção de mudas e hortas domésticas',
    ],
    dicaTecnica:
      'Combine 10% a 20% de Casca de Arroz Carbonizada com Perlita e Húmus para um solo que não compacta mesmo após meses de regas.',
  },

  '58223984765': {
    resumoTecnico:
      'A Casca de Pinus Polida Natural BIOFLOW® passa por seleção e polimento para oferecer acabamento limpo, livre de farpas e alta durabilidade. Funciona tanto como cobertura morta (mulching) — reduzindo a evaporação da água e bloqueando ervas daninhas — quanto como substrato aerado para orquídeas e epífitas.',
    composicao: [
      '100% Casca de Pinus selecionada, tratada e polida',
    ],
    parametros: [
      { label: 'Camada Decorativa', valor: '2 cm a 4 cm sobre o solo do vaso' },
      { label: 'Mistura no Substrato', valor: '20% a 30% do volume' },
      { label: 'Volumes', valor: '5L, 10L e 20L' },
    ],
    modoDeUso: [
      {
        titulo: 'Cobertura de Vasos e Canteiros',
        instrucao: 'Espalhe uma camada de 2 a 4 cm na superfície do solo para manter a umidade fresca e inibir o nascimento de mato.',
      },
      {
        titulo: 'Cultivo de Orquídeas',
        instrucao: 'Use pura ou misturada com chips de coco e carvão vegetal para fixação e aeração das raízes.',
      },
      {
        titulo: 'Camada de Drenagem',
        instrucao: 'Coloque no fundo dos vasos antes do substrato para garantir escoamento rápido da água.',
      },
    ],
    indicadoPara: [
      'Orquídeas, bromélias, antúrios e samambaias',
      'Acabamento paisagístico em vasos internos e jardins',
      'Proteção térmica do solo contra sol forte',
    ],
    dicaTecnica:
      'Ao usar como cobertura superficial (mulching), deixe um pequeno espaço livre de 2 cm ao redor do caule principal para manter o colo da planta arejado.',
  },

  // 3. ADUBOS ORGÂNICOS
  '58222090745': {
    resumoTecnico:
      'A Bio-Mamona BIOFLOW® (Torta / Farelo de Mamona) é um fertilizante orgânico puramente vegetal obtido após a extração do óleo das sementes de mamona. Riquíssima em Nitrogênio orgânico de liberação gradual e matéria orgânica, promove folhas verde-intensas, estimula a vida microbiana do solo e auxilia naturalmente na proteção das raízes contra nematoides.',
    composicao: [
      '100% Torta / Farelo de Mamona puríssimo de origem vegetal',
    ],
    parametros: [
      { label: 'Nutriente Principal', valor: 'Nitrogênio Orgânico (N) de liberação lenta' },
      { label: 'Mistura em Substrato', valor: '5% a 10% do volume (ou 100 a 300 g/m²)' },
      { label: 'Natureza Física', valor: 'Farelo fino de fácil incorporação' },
    ],
    modoDeUso: [
      {
        titulo: 'Adubação de Plantio e Misturas',
        instrucao: 'Misture de 100 g a 300 g por m² em canteiros ou de 5% a 10% do volume na montagem de super solos.',
      },
      {
        titulo: 'Manutenção em Vasos e Canteiros',
        instrucao: 'Aplique de 50 g a 200 g por m² (ou 1 colher de sopa para cada 5L de vaso) ao redor da planta, incorporando levemente e regando em seguida.',
      },
    ],
    indicadoPara: [
      'Hortas, folhosas e árvores frutíferas',
      'Cactos, suculentas e plantas ornamentais',
      'Enriquecimento de Super Solo Vivo',
    ],
    dicaTecnica:
      'A torta de mamona é tóxica se ingerida por animais domésticos — sempre incorpore levemente ao solo e regue após a aplicação, mantendo fora do alcance de pets.',
  },

  '58206771793': {
    resumoTecnico:
      'O Bio-Húmus BIOFLOW® é 100% húmus de minhoca californiana puro, sem mistura de terra vegetal ou areia. Rico em ácidos húmicos, fúlvicos e microrganismos benéficos, ele aumenta a Capacidade de Troca Catiônica (CTC) do solo, melhora a retenção de água e fornece nutrição equilibrada sem nenhum risco de queimar raízes sensíveis.',
    composicao: [
      '100% Húmus de Minhoca selecionado, maturado e peneirado (isento de terra)',
    ],
    parametros: [
      { label: 'pH', valor: 'Neutro e equilibrado' },
      { label: 'Uso em Vasos', valor: '20% a 30% do volume do substrato' },
      { label: 'Uso em Canteiros', valor: '600 g a 1 kg por m²' },
    ],
    modoDeUso: [
      {
        titulo: 'Mistura em Substratos',
        instrucao: 'Misture de 20% a 30% de Bio-Húmus ao BioMix ou fibra de coco para criar um solo vivo rico e equilibrado.',
      },
      {
        titulo: 'Cobertura de Manutenção',
        instrucao: 'Espalhe uma camada superficial de cerca de 2 cm ao redor da planta a cada 30 a 60 dias e regue normalmente.',
      },
      {
        titulo: 'Hidroponia Semi-Orgânica',
        instrucao: 'Adicione 10% de Bio-Húmus em misturas inertes (Coco Mix ou Perlita) para intensificar o perfume das flores e o sabor dos frutos.',
      },
    ],
    indicadoPara: [
      'Todos os tipos de plantas, hortas, flores e frutíferas',
      'Mudas, cactos, suculentas e plantas ornamentais',
      'Recuperação de solos cansados ou compactados',
    ],
    dicaTecnica:
      'Por ser 100% maturado e sem cheiro, pode ser aplicado diretamente próximo às raízes jovens sem risco de queima osmótica.',
  },

  '23799380532': {
    resumoTecnico:
      'O Bio-Aves BIOFLOW® (Esterco de Galinha Compostado) passa por compostagem controlada para eliminar excesso de amônia, sementes de mato e odores fortes. É uma das fontes orgânicas mais completas de Nitrogênio, Fósforo e Cálcio de liberação gradual, ideal para revitalizar solos cansados e impulsionar hortas e pomares.',
    composicao: [
      '100% Esterco de Galinha (cama de frango) curtido, compostado e estabilizado',
    ],
    parametros: [
      { label: 'Proporção em Vasos', valor: '1 parte de Bio-Aves para 10 partes de substrato' },
      { label: 'Hortas e Canteiros', valor: '1 kg a 2 kg por m²' },
      { label: 'Frutíferas Adultas', valor: '2 kg a 5 kg na projeção da copa' },
    ],
    modoDeUso: [
      {
        titulo: 'Preparo de Hortas e Canteiros',
        instrucao: 'Incorpore de 1 kg a 2 kg por metro quadrado cerca de 10 dias antes do plantio ou semeadura.',
      },
      {
        titulo: 'Vasos e Jardineiras',
        instrucao: 'Misture na proporção de 1 parte de Bio-Aves para 10 partes de terra ou substrato antes de plantar.',
      },
      {
        titulo: 'Árvores Frutíferas',
        instrucao: 'Espalhe de 2 kg a 5 kg na projeção da copa, incorpore levemente à camada superficial e regue bem.',
      },
    ],
    indicadoPara: [
      'Hortaliças de folhas e frutos (alface, tomate, couve)',
      'Pomares domésticos, citros e frutíferas',
      'Gramados e preparo de Super Solo Vivo',
    ],
    dicaTecnica:
      'Ao preparar Super Solo Vivo em casa com Bio-Aves e Torta de Mamona, umedeça a mistura e deixe maturar por 10 a 15 dias antes do transplante.',
  },

  // 4. NUTRIENTES & BIOESTIMULANTES LÍQUIDOS
  '58206317707': {
    resumoTecnico:
      'O Bio-Start® BIOFLOW® é um bioestimulante organomineral concentrado de arranque desenvolvido para indução radicular acelerada, ancoragem de mudas e proteção contra o estresse de transplante. Combina substâncias húmicas purificadas, extrato de Aloe barbadensis (babosa), fósforo bio-assimilável (P₂O₅) e complexo biofermentado de carbono solúvel.',
    composicao: [
      'Substâncias Húmicas Purificadas (Ácidos Húmicos e Fúlvicos Solúveis)',
      'Matriz Fito-Ativa Protegida (Extrato concentrado de Aloe barbadensis)',
      'Fósforo Mineral Bio-Assimilável (P₂O₅ Ortofosfato Solúvel)',
      'Complexo Biofermentado de Carbono Solúvel (polissacarídeos e metabólitos ativos)',
    ],
    parametros: [
      { label: 'Dosagem Tabela 16 Semanas', valor: '10 mL/L (S1) → 20 mL/L (S2) → 40 mL/L (S3-S4) → 10-20 mL/L (S5-S12)' },
      { label: 'Rendimento por Litro (1L)', valor: 'Prepara de 25L a 100L de calda (ou até 500L no protocolo leve)' },
      { label: 'Aplicação', valor: 'Via solo / fertirrigação em qualquer substrato' },
    ],
    modoDeUso: [
      {
        titulo: 'Diluição e Preparo',
        instrucao: 'Agite bem o frasco antes de usar. Dilua em água limpa e sem cloro seguindo a semana do ciclo (10 a 40 mL/L no cronograma oficial de 16 semanas).',
      },
      {
        titulo: 'Mudas, Ramos e Transplante',
        instrucao: 'Aplique na rega logo após o transplante para reduzir o estresse do transplante e acelerar a formação de raízes novas e fortes.',
      },
      {
        titulo: 'Finalização com Água Pura',
        instrucao: 'Suspenda a aplicação nas semanas finais de maturação (S13 a S16).',
      },
    ],
    indicadoPara: [
      'Germinação, mudas, estaquia e transplantes',
      'Solo Inerte (Coco Mix), Solo Rico (BioMix + Húmus) e Super Solo',
      'Recuperação de plantas após estresse hídrico ou térmico',
    ],
    dicaTecnica:
      'Regule o pH da calda final (entre 5,8 e 6,5) sempre depois de misturar todos os fertilizantes na água sem cloro.',
  },

  '58256489886': {
    resumoTecnico:
      'O Bio-Green® BIOFLOW® é um fertilizante organomineral fluido desenvolvido para a fase vegetativa, expansão acelerada de biomassa foliar e fortalecimento de caules e galhos. Une nitrogênio orgânico de matriz proteica vegetal, ácidos húmicos e fúlvicos quelantes e Sulfato de Magnésio (MgSO₄) para fotossíntese máxima sem queimar raízes.',
    composicao: [
      'Nitrogênio Orgânico de Matriz Proteica Vegetal (peptídeos e aminoácidos essenciais)',
      'Extratos Húmicos e Fúlvicos Selecionados (quelantes naturais)',
      'Fonte Mineral Magnésica e Sulfatada (Sulfato de Magnésio — MgSO₄)',
      'Matriz Orgânica Humificada e Complexo Carbônico de Biofermentação',
    ],
    parametros: [
      { label: 'pH Recomendado da Calda', valor: '6,0 – 6,4' },
      { label: 'Pico Vegetativo (S4-S6)', valor: '40 mL/L (Inerte) | 35 mL/L (Rico) | 30 mL/L (Super Solo)' },
      { label: 'EC Alvo Vegetativo', valor: '1.000 – 1.600 µS/cm (Inerte) | 800 – 1.400 µS/cm (Rico)' },
    ],
    modoDeUso: [
      {
        titulo: 'Substrato Inerte (Coco Mix 50/50)',
        instrucao: 'S2: 10 mL/L | S3: 20 mL/L | S4-S6: 40 mL/L | S7: 20 mL/L | S8-S9: 10 mL/L | S10: 5 mL/L.',
      },
      {
        titulo: 'Substrato Rico em Húmus (-5 mL/L)',
        instrucao: 'Aplique o desconto de 5 mL/L em relação ao inerte (pico de 35 mL/L nas semanas 4 a 6).',
      },
      {
        titulo: 'Super Solo Vivo (-10 mL/L)',
        instrucao: 'Aplique o desconto de 10 mL/L (entre na semana 3 com 10 mL/L e pico de 30 mL/L nas semanas 4 a 6).',
      },
    ],
    indicadoPara: [
      'Fase vegetativa, formação de copa e galhamento resistente',
      'Folhosas, hortaliças e plantas ornamentais de folhagem',
      'Cultivo em Coco Mix, BioMix, Solo Rico e Super Solo',
    ],
    dicaTecnica:
      'Ajuste o pH da solução nutritiva para 6,0 – 6,4 após homogeneizar o Bio-Green® na água desclorada para máxima absorção de Nitrogênio e Magnésio.',
  },

  '58256489392': {
    resumoTecnico:
      'O Bio-Potassium® BIOFLOW® é um fertilizante organomineral fluido de alta densidade PK (Fósforo e Potássio) formulado para a fase de floração, frutificação, firmeza de botões florais e intensificação do perfume das flores e da doçura dos frutos. Sua combinação de Monofosfato Potássico Solúvel (KH₂PO₄), Potássio vegetal biodisponível com Silício solúvel (SiO₂) e bio-conversor carbônico garante alta solubilidade sem acúmulo salino.',
    composicao: [
      'Matriz Mineral Solúvel PK Purificada (Monofosfato Potássico Solúvel — KH₂PO₄)',
      'Extrato Mineral Vegetal Purificado (Potássio biodisponível + Silício solúvel SiO₂)',
      'Bio-Conversor Carbônico de Maturação (carboidratos redutores, açúcares e metabólitos)',
    ],
    parametros: [
      { label: 'Dosagem Floração (S9 a S13)', valor: '20 mL/L (S9) → 40 mL/L (S10) → 60 mL/L (S11-S12) → 80 mL/L (S13)' },
      { label: 'EC Alvo Floração Plena', valor: '1.600 – 2.200 µS/cm' },
      { label: 'pH Recomendado', valor: '6,0 – 6,5 (até 6,8 em solo vivo)' },
    ],
    modoDeUso: [
      {
        titulo: 'Início e Expansão Floral (S9-S12)',
        instrucao: 'Adicione à água sem cloro a partir do surgimento dos botões florais: 20 mL/L na semana 9, 40 mL/L na 10 e 60 mL/L nas semanas 11 e 12.',
      },
      {
        titulo: 'Pico de Floração e Frutificação (Semana 13)',
        instrucao: 'Aplique a dose máxima de 80 mL/L de água para maximizar o tamanho, a firmeza das flores, o enchimento dos frutos e o aroma natural.',
      },
      {
        titulo: 'Finalização com Água Pura (Semanas 14-16)',
        instrucao: 'Suspenda o uso nas últimas 2 a 3 semanas, regando apenas com água pura para uma colheita limpa.',
      },
    ],
    indicadoPara: [
      'Floração, enchimento de frutos e maturação',
      'Todos os substratos (Inerte, Solo Rico e Super Solo em carga cheia na floração)',
      'Frutíferas, flores ornamentais, hortas e jardins',
    ],
    dicaTecnica:
      'Mesmo em Super Solo Vivo, na floração a demanda por Potássio e Fósforo dispara — mantenha a dose cheia de Bio-Potassium® para flores firmes e aromáticas.',
  },

  '58206330358': {
    resumoTecnico:
      'O Bio-Melaço BIOFLOW® é melaço de cana-de-açúcar 100% natural, rico em açúcares redutores e minerais como potássio, cálcio e magnésio. Atua como combustível energético para os microrganismos benéficos do solo (especialmente em conjunto com o Bio-EM1), acelerando a ciclagem de nutrientes e potencializando aromas na floração.',
    composicao: [
      '100% Melaço denso de cana-de-açúcar puro (carboidratos, açúcares naturais e minerais)',
    ],
    parametros: [
      { label: 'Diluição na Rega', valor: '5 mL a 10 mL por litro de água sem cloro' },
      { label: 'Ativação de EM-1', valor: '5% Melaço + 5% EM-1 + 90% Água sem cloro' },
      { label: 'Volume', valor: '1 Litro' },
    ],
    modoDeUso: [
      {
        titulo: 'Rega Direta no Solo',
        instrucao: 'Dilua de 5 mL/L (fase vegetativa) a 10 mL/L (floração) em água morna ou temperatura ambiente sem cloro e aplique no substrato.',
      },
      {
        titulo: 'Ativação de Biofertilizantes e Chás',
        instrucao: 'Misture em partes iguais com Bio-EM1 (ex: 250 mL melaço + 250 mL EM-1 + 4,5L água sem cloro) e fermente anaerobicamente por 5 a 7 dias.',
      },
    ],
    indicadoPara: [
      'Solo Rico em Húmus e Super Solo Vivo',
      'Multiplicação e ativação de EM-1 e chás de compostagem',
      'Realce de sabor e aroma em floração e frutificação',
    ],
    dicaTecnica:
      'Dissolva o melaço primeiro em um copo com água morna (não fervente) antes de misturar ao balde principal para garantir solubilização total.',
  },

  '58256234535': {
    resumoTecnico:
      'O Bio-EM1 BIOFLOW® é um inoculante microbiológico concentrado com consórcio de microrganismos eficazes (bactérias ácido-láticas, leveduras e actinomicetos) que restauram a vitalidade do solo, aceleram a compostagem orgânica e aumentam a eficiência de absorção de todos os fertilizantes.',
    composicao: [
      'Consórcio vivo de Microrganismos Eficientes (EM-1) em meio estabilizado',
    ],
    parametros: [
      { label: 'Dosagem Padrão na Rega', valor: '5 mL a 10 mL por litro de água sem cloro' },
      { label: 'Fórmula de Ativação (EM-A)', valor: '5% EM-1 + 5% Melaço + 90% Água sem cloro (5-7 dias)' },
      { label: 'Volume', valor: '1 Litro' },
    ],
    modoDeUso: [
      {
        titulo: 'Inoculação Direta na Rega',
        instrucao: 'Dilua 10 mL de Bio-EM1 por litro de água sem cloro durante o ciclo e reduza para 5 mL/L na maturação final.',
      },
      {
        titulo: 'Compostagem e Bokashi',
        instrucao: 'Borrife a solução diluída sobre camadas de matéria orgânica ou resíduos de poda para acelerar a decomposição sem mau cheiro.',
      },
    ],
    indicadoPara: [
      'Ativação biológica de Super Solo, Solo Rico e composteiras',
      'Recuperação de solos cansados ou salinizados',
      'Sinergia com toda a linha líquida BIOFLOW®',
    ],
    dicaTecnica:
      'O cloro da água da torneira mata as bactérias benéficas do EM-1 — deixe a água descansar em balde aberto por 24h antes de diluir.',
  },

  '23499908504': {
    resumoTecnico:
      'O Ribumin LX Technes® é um condicionador de solo e enraizador organomineral Classe "A" 100% fluido, formulado com turfas nobres ricas em ácidos húmicos e fúlvicos solúveis e enriquecido com extrato de algas. Aumenta a CTC do solo, reduz o estresse salino por acúmulo de adubos e promove enraizamento rápido e vigoroso.',
    composicao: [
      'Ácidos Húmicos e Fúlvicos Solúveis de turfas nobres',
      'Extrato de Algas Marinhas rico em fitormônios naturais',
    ],
    parametros: [
      { label: 'Dosagem Média', valor: '2 mL a 5 mL por litro de água' },
      { label: 'Solubilidade', valor: '100% fluido (não entope gotejadores)' },
      { label: 'Volumes', valor: '1 Litro e 5 Litros' },
    ],
    modoDeUso: [
      {
        titulo: 'Fertirrigação e Rega',
        instrucao: 'Dilua de 2 mL a 5 mL por litro de água na rega regular ou sistema de gotejo.',
      },
      {
        titulo: 'Recuperação Pós-Transplante',
        instrucao: 'Aplique nas primeiras regas após o transplante para reduzir o estresse e acelerar a emissão de raízes secundárias.',
      },
    ],
    indicadoPara: [
      'Vasos, estufas, hortas e frutíferas',
      'Descompactação e redução de salinidade em substratos',
      'Compatível com turfa, fibra de coco, perlita e solo vivo',
    ],
    dicaTecnica:
      'Excelente aliado para destravar nutrientes retidos no substrato e recuperar plantas que sofreram com excesso de adubação mineral.',
  },

  // 5. INSUMOS MINERAIS
  '58222490590': {
    resumoTecnico:
      'O Calcário Calcítico BIOFLOW® (PRNT 85%) é uma fonte mineral puríssima de Carbonato de Cálcio (CaCO₃ mínimo de 95%) com elevado teor de Cálcio (37% a 40%) e baixíssimo Magnésio (< 1%). Corrige a acidez do solo neutralizando o alumínio tóxico e também atua como suplemento mineral de cálcio na nutrição animal (aves poedeiras, bovinos, suínos e ovinos).',
    composicao: [
      'Carbonato de Cálcio Natural (CaCO₃ mínimo 95%)',
      'Teor de Cálcio (Ca): 37% a 40% | Magnésio (Mg): < 1%',
      'PRNT (Poder Relativo de Neutralização Total): 85%',
    ],
    parametros: [
      { label: 'Uso em Solo / Substrato', valor: '2 g a 5 g por litro de solo (ou 100 g/m²)' },
      { label: 'Uso em Aves Poedeiras', valor: '3,5% a 4,5% na ração (35 g a 45 g/kg)' },
      { label: 'Uso em Bovinos / Suínos', valor: '1% a 2% (bovinos) | 0,8% a 1,5% (suínos/ovinos)' },
    ],
    modoDeUso: [
      {
        titulo: 'Correção de Solo e Substratos',
        instrucao: 'Misture de 2 g a 5 g por litro de substrato no preparo do vaso ou 100 g/m² em canteiros, incorporando bem antes do plantio.',
      },
      {
        titulo: 'Suplementação Animal (Ração)',
        instrucao: 'Misture homogeneamente à ração diária conforme a espécie (3,5%-4,5% para poedeiras para casca forte de ovos; 1%-2% para bovinos).',
      },
    ],
    indicadoPara: [
      'Solos ácidos que precisam de cálcio sem elevar o magnésio',
      'Hortas, frutíferas e substratos orgânicos',
      'Nutrição animal multiespécie (aves, gado, suínos, ovinos)',
    ],
    dicaTecnica:
      'Aplique o calcário preferencialmente 15 a 30 dias antes de adubar com fósforo (NPK ou superfosfato) para evitar insolubilização dos nutrientes.',
  },

  '58274014080': {
    resumoTecnico:
      'O Calcário Dolomítico PRNT 80% BIOFLOW® é o corretivo de acidez mais completo para jardinagem e agricultura, pois eleva o pH do solo, neutraliza o alumínio tóxico (Al³⁺) e fornece Cálcio (estrutura celular e raízes) e Magnésio (núcleo da clorofila para folhas verde-escuras) em equilíbrio.',
    composicao: [
      'Cálcio (Ca / CaO): 25% a 32% (30% a 35% CaO)',
      'Magnésio (Mg / MgO): 12% a 20% (14% a 20% MgO)',
      'PN: 85% a 100% | PRNT: 80% (alta reatividade)',
    ],
    parametros: [
      { label: 'Preparo de Substrato', valor: '3 g a 5 g por litro de solo' },
      { label: 'Manutenção em Vasos', valor: '5 g (1 colher de chá) por vaso de 5L a cada 60-90 dias' },
      { label: 'Canteiros e Gramados', valor: '100 g a 250 g por m²' },
    ],
    modoDeUso: [
      {
        titulo: 'Preparo de Vasos e Solo Vivo',
        instrucao: 'Misture de 3 g a 5 g por litro de solo/substrato antes do plantio e mantenha regas regulares para ativar a reação.',
      },
      {
        titulo: 'Cobertura em Vasos e Canteiros',
        instrucao: 'Aplique 5 g para cada 5 litros de vaso (ou 100-200 g/m² em canteiros), incorporando aos primeiros centímetros do solo.',
      },
      {
        titulo: 'Covas de Frutíferas',
        instrucao: 'Use de 200 g a 500 g por cova no preparo de plantio.',
      },
    ],
    indicadoPara: [
      'Preparo de Solo Vivo, hortas, flores e frutíferas',
      'Rosas do deserto, suculentas, samambaias e gramados',
      'Solos com deficiência simultânea de Cálcio e Magnésio',
    ],
    dicaTecnica:
      'Aplique 15 a 30 dias antes da adubação com NPK ou fertilizantes orgânicos — a umidade das regas acelera a correção do pH.',
  },

  '58222500632': {
    resumoTecnico:
      'O Superfosfato Simples Granulado (SSP) BIOFLOW® entrega três macronutrientes essenciais em um único grânulo de alta solubilidade: Fósforo (P₂O₅), Cálcio (Ca) e Enxofre (S). É a escolha técnica ideal para a fase de plantio, enraizamento profundo, indução floral e pegamento de frutos.',
    composicao: [
      'Fósforo Solúvel em Água (P₂O₅): 18% a 21%',
      'Cálcio (Ca): 16% a 18%',
      'Enxofre (S) na forma de sulfato: 10% a 12%',
    ],
    parametros: [
      { label: 'Preparo de Substrato', valor: '3 g a 5 g por litro de solo' },
      { label: 'Vasos (Cobertura)', valor: '5 g por 5L de vaso a cada 30-45 dias' },
      { label: 'Canteiros / Frutíferas', valor: '30 g a 50 g/m² | 20 g a 40 g por vaso > 20L' },
    ],
    modoDeUso: [
      {
        titulo: 'No Plantio (Incorporação)',
        instrucao: 'Misture de 3 g a 5 g por litro de substrato na montagem do vaso ou cova e regue em seguida.',
      },
      {
        titulo: 'Cobertura Pré-Floração',
        instrucao: 'Espalhe 1 colher de chá (5 g) por 5 litros de vaso nas bordas, longe do caule, a cada 30 a 45 dias e regue.',
      },
    ],
    indicadoPara: [
      'Plantio de mudas, estacas e formação de raízes fortes',
      'Rosas do deserto, orquídeas, flores ornamentais e frutíferas',
      'Hortas e canteiros de jardinagem',
    ],
    dicaTecnica:
      'O fósforo tem pouca mobilidade no solo — sempre que possível, incorpore o Superfosfato Simples na altura das raízes durante o preparo do vaso.',
  },

  '58223994973': {
    resumoTecnico:
      'O Cloreto de Potássio Granulado (KCl) BIOFLOW® é a fonte mineral mais concentrada de Potássio solúvel (60% K₂O) disponível para jardinagem e pomares. Essencial para o transporte de açúcares, enchimento e doçura dos frutos (Brix), intensificação de cores nas flores e resistência da planta à falta de água.',
    composicao: [
      'Potássio Solúvel em Água (K₂O): 60%',
      'Cloro (Cl): 45% a 47%',
    ],
    parametros: [
      { label: 'Preparo de Substrato', valor: '1 g a 2 g por litro de solo' },
      { label: 'Vasos (Cobertura)', valor: '2,5 g (½ colher de chá) por 5L a cada 30-45 dias' },
      { label: 'Canteiros / Frutíferas', valor: '15 g a 25 g/m² | 15 g a 30 g por vaso > 20L' },
    ],
    modoDeUso: [
      {
        titulo: 'Floração e Enchimento de Frutos',
        instrucao: 'Aplique ½ colher de chá (2,5 g) para cada 5 litros de vaso, distribuindo pelas bordas longe do caule a cada 30 a 45 dias.',
      },
      {
        titulo: 'Canteiros e Pomares',
        instrucao: 'Incorpore de 15 g a 25 g por m² levemente nos primeiros centímetros do solo e regue em seguida.',
      },
    ],
    indicadoPara: [
      'Árvores frutíferas (citrus, maracujá, banana, morango)',
      'Hortaliças de fruto e tubérculos (tomate, pimentão, batata)',
      'Rosas do deserto e flores na fase de formação de botões',
    ],
    dicaTecnica:
      'Por ter altíssima concentração (60% K₂O), respeite rigorosamente a dose baixa por vaso e regue logo após aplicar para evitar salinização pontual.',
  },

  '58224006046': {
    resumoTecnico:
      'O NPK 20-05-20 Granulado BIOFLOW® é uma formulação mineral de alta solubilidade com alto teor de Nitrogênio (20%) e Potássio (20%) equilibrados com Fósforo (5%). Desenvolvido para adubação de cobertura, acelera a brotação foliar, fortalece gramados com verde intenso e sustenta o crescimento contínuo de frutíferas.',
    composicao: [
      'Nitrogênio Total (N): 20%',
      'Fósforo Solúvel em Água (P₂O₅): 5%',
      'Potássio Solúvel em Água (K₂O): 20%',
    ],
    parametros: [
      { label: 'Manutenção em Vasos', valor: '5 g (1 colher de chá) por 5L a cada 30 dias' },
      { label: 'Gramados e Paisagismo', valor: '20 g a 30 g por m²' },
      { label: 'Hortaliças e Canteiros', valor: '25 g a 40 g por m²' },
    ],
    modoDeUso: [
      {
        titulo: 'Vasos e Floreiras',
        instrucao: 'Espalhe 1 colher de chá (5 g) para cada 5 litros de vaso nas bordas, longe do caule, a cada 30 dias e regue bem.',
      },
      {
        titulo: 'Gramados e Hortas',
        instrucao: 'Distribua de 20 g a 40 g por m² de maneira uniforme no início da manhã ou fim da tarde e regue abundantemente logo em seguida.',
      },
    ],
    indicadoPara: [
      'Gramados, jardins paisagísticos e folhosas',
      'Hortaliças e pomares em fase de crescimento e produção',
      'Manutenção periódica de plantas em vasos',
    ],
    dicaTecnica:
      'Aplique sempre no início da manhã ou final da tarde com o solo úmido e regue logo após para evitar perdas de Nitrogênio por volatilização.',
  },

  '58223997552': {
    resumoTecnico:
      'O NPK 08-28-16 Granulado BIOFLOW® concentra 28% de Fósforo (P₂O₅) e 16% de Potássio (K₂O) aliados a 8% de Nitrogênio (N). É a formulação mineral ideal para plantio, estímulo radicular, indução de floração abundante (especialmente em Rosas do Deserto e Orquídeas) e melhor pegamento de flores e frutos sem alongar ramos em excesso.',
    composicao: [
      'Nitrogênio Total (N): 8%',
      'Fósforo Solúvel em Água (P₂O₅): 28%',
      'Potássio Solúvel em Água (K₂O): 16%',
    ],
    parametros: [
      { label: 'Preparo de Substrato', valor: '3 g a 5 g por litro de solo' },
      { label: 'Vasos (Pré-Floração)', valor: '5 g (1 colher de chá) por 5L a cada 30 dias' },
      { label: 'Canteiros / Frutíferas', valor: '30 g a 50 g/m² | 20 g a 40 g por vaso > 20L' },
    ],
    modoDeUso: [
      {
        titulo: 'Plantio e Transplante',
        instrucao: 'Misture de 3 g a 5 g por litro de substrato antes do plantio e regue abundantemente.',
      },
      {
        titulo: 'Indução Floral em Vasos',
        instrucao: 'Aplique 1 colher de chá (5 g) por 5 litros de vaso nas bordas, longe do caule ou caudex, a cada 30 dias antes e durante a floração.',
      },
    ],
    indicadoPara: [
      'Rosas do deserto, orquídeas, antúrios e flores ornamentais',
      'Frutíferas em vaso ou solo (citrus, maracujá, jabuticaba, morango)',
      'Hortaliças de fruto (tomate, pimentão, abóbora)',
    ],
    dicaTecnica:
      'Em Rosas do Deserto, mantenha os grânulos sempre na borda do vaso longe do caudex e regue logo após aplicar.',
  },
};

const FALLBACK_SPEC_BY_CATEGORY: Record<string, ProductTechSpec> = {
  substratos: {
    resumoTecnico:
      'Substrato profissional BIOFLOW® desenvolvido para oferecer equilíbrio entre drenagem, aeração radicular e retenção de umidade em vasos, estufas e hortas.',
    composicao: ['Matérias-primas selecionadas e estabilizadas para uso imediato no plantio'],
    parametros: [
      { label: 'Aplicação', valor: 'Pronto para uso direto no vaso' },
      { label: 'pH Estável', valor: '5,8 – 6,5' },
    ],
    modoDeUso: [
      {
        titulo: 'Plantio Direto',
        instrucao: 'Preencha o vaso sem compactar excessivamente e faça a primeira rega lentamente até umedecer todo o volume.',
      },
    ],
    indicadoPara: ['Vasos internos e externos', 'Hortas, flores e frutíferas'],
    dicaTecnica: 'Consulte o Guia de Cultivo BIOFLOW® para ajustar a rega conforme o tipo de planta.',
  },
  fertilizantes: {
    resumoTecnico:
      'Fertilizante fluido BIOFLOW® de alta solubilidade desenvolvido para fertirrigação limpa em solo orgânico, substratos inertes e hidroponia.',
    composicao: ['Nutrientes quelados e bioativadores organominerais solúveis em água'],
    parametros: [
      { label: 'Aplicação', valor: 'Diluído em água sem cloro via rega' },
      { label: 'Solubilidade', valor: '100% solúvel' },
    ],
    modoDeUso: [
      {
        titulo: 'Diluição',
        instrucao: 'Agite antes de usar, dilua em água descansada (sem cloro) conforme a fase do cultivo e ajuste o pH final entre 5,8 e 6,5.',
      },
    ],
    indicadoPara: ['Solo vivo, Coco Mix e hidroponia passiva'],
    dicaTecnica: 'Use a Calculadora Nutricional BIOFLOW® para calcular a dose exata para o tamanho do seu reservatório.',
  },
  adubos: {
    resumoTecnico:
      'Adubo orgânico natural BIOFLOW® de liberação gradual, ideal para enriquecer substratos, hortas e pomares mantendo a microbiologia ativa.',
    composicao: ['Matéria orgânica pura estabilizada de origem natural'],
    parametros: [{ label: 'Liberação', valor: 'Gradual e contínua no solo' }],
    modoDeUso: [
      {
        titulo: 'Incorporação ou Cobertura',
        instrucao: 'Misture ao solo antes do plantio ou aplique ao redor da planta incorporando levemente e regando em seguida.',
      },
    ],
    indicadoPara: ['Hortas, vasos, jardins e pomares'],
    dicaTecnica: 'Mantenha o solo levemente úmido após a aplicação para acelerar a atividade dos microrganismos.',
  },
  minerais: {
    resumoTecnico:
      'Insumo mineral granulado ou em pó de alta pureza BIOFLOW® para correção de solo e suplementação nutricional precisa.',
    composicao: ['Minerais selecionados de alta pureza e solubilidade'],
    parametros: [{ label: 'Aplicação', valor: 'Via solo (incorporação ou cobertura)' }],
    modoDeUso: [
      {
        titulo: 'Aplicação Segura',
        instrucao: 'Aplique nas bordas do vaso longe do caule ou incorpore ao substrato no plantio, regando logo em seguida.',
      },
    ],
    indicadoPara: ['Vasos, canteiros, gramados e frutíferas'],
    dicaTecnica: 'Evite aplicar em excesso próximo ao caule e sempre regue após a adubação de cobertura.',
  },
};

export function getProductSpec(productId: string, category: string): ProductTechSpec {
  if (PRODUCT_SPECS[productId]) {
    return PRODUCT_SPECS[productId];
  }
  const catLower = (category || '').toLowerCase();
  if (catLower.includes('fertil') || catLower.includes('nutri')) return FALLBACK_SPEC_BY_CATEGORY.fertilizantes;
  if (catLower.includes('adub') || catLower.includes('emend')) return FALLBACK_SPEC_BY_CATEGORY.adubos;
  if (catLower.includes('miner')) return FALLBACK_SPEC_BY_CATEGORY.minerais;
  return FALLBACK_SPEC_BY_CATEGORY.substratos;
}
