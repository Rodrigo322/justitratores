import type { SiteContentBundle } from "@/types/content";

export const fallbackContent: SiteContentBundle = {
  site: {
    siteName: "Justi Tratores",
    legalName: "Justi Tratores Máquinas Agrícolas Ltda.",
    tagline: "Concessionária New Holland em Goiás com foco em alta produtividade no campo.",
    seoDefaultTitle: "Justi Tratores | Concessionária New Holland em Goiás",
    seoDefaultDescription:
      "A Justi Tratores é concessionária New Holland em Goiás, com portfólio de tratores, colheitadeiras, plantadeiras, pulverizadores, peças genuínas e assistência técnica especializada.",
    whatsapp: "5562999990000",
    phone: "+55 (62) 3322-8800",
    email: "contato@justitratores.com.br",
    address: "Rodovia BR-153, Km 492, Setor Industrial",
    city: "Anápolis",
    state: "GO",
    openingHours: "Segunda a sexta, das 08h às 18h | Sábado, das 08h às 12h",
    latitude: "-16.3283",
    longitude: "-48.9534",
    logoText: "JUSTI TRATORES",
    navItems: [
      { label: "Home", href: "/" },
      { label: "Sobre", href: "/sobre" },
      { label: "Produtos", href: "/produtos" },
      { label: "Serviços", href: "/servicos" },
      { label: "Peças", href: "/pecas" },
      { label: "Blog", href: "/blog" },
      { label: "Contato", href: "/contato" },
    ],
    footerLinks: [
      { label: "Assistência Técnica", href: "/assistencia-tecnica" },
      { label: "Solicitar Orçamento", href: "/contato" },
      { label: "Política de Privacidade", href: "/politica-de-privacidade" },
      { label: "Mapa do Site", href: "/sitemap.xml" },
    ],
    socialLinks: [
      { label: "Instagram", href: "https://www.instagram.com" },
      { label: "Facebook", href: "https://www.facebook.com" },
      { label: "YouTube", href: "https://www.youtube.com" },
    ],
  },
  home: {
    hero: {
      kicker: "Concessionária New Holland em Goiás",
      title: "A força da New Holland",
      highlightedText: "com a confiança da Justi Tratores.",
      subtitle:
        "Tecnologia agrícola, atendimento consultivo e assistência técnica especializada para elevar a produtividade da sua operação do plantio à colheita.",
      backgroundImage:
        "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=2000&q=80",
      primaryCta: { label: "Falar no WhatsApp", href: "https://wa.me/5562999990000" },
      secondaryCta: { label: "Solicitar orçamento", href: "/contato" },
    },
    institutional: {
      title: "Referência em máquinas agrícolas para quem produz em alto nível",
      description:
        "A Justi Tratores conecta a força da engenharia New Holland com uma estrutura local preparada para atender produtores rurais com agilidade, proximidade e planejamento de safra.",
      mediaImage:
        "https://images.unsplash.com/photo-1592982537747-6fd98d0dfdf6?auto=format&fit=crop&w=1400&q=80",
      mediaAlt: "Fachada moderna de concessionária agrícola",
      cta: { label: "Saiba mais", href: "/sobre" },
    },
    authority: {
      title: "Autoridade técnica para operações que não podem parar",
      description:
        "Atuação regional, equipe certificada e logística de peças com foco em disponibilidade mecânica e eficiência operacional em cada janela da lavoura.",
      stats: [
        { label: "Anos de atuação", value: "25+", description: "história no agro goiano" },
        { label: "Máquinas entregues", value: "1.700+", description: "entre tratores e colheitadeiras" },
        { label: "Técnicos especializados", value: "40", description: "certificados New Holland" },
        { label: "Tempo médio de resposta", value: "24h", description: "suporte de campo" },
      ],
      badges: [
        "Concessionária oficial New Holland",
        "Equipe técnica certificada",
        "Peças genuínas com rastreabilidade",
        "Atendimento consultivo de safra",
      ],
    },
    brand: {
      title: "Compromisso com performance e confiança da marca New Holland",
      description:
        "A parceria oficial com a New Holland garante acesso contínuo a inovação, peças originais, treinamento técnico e soluções que aumentam o desempenho da sua operação agrícola.",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
      cta: { label: "Conheça nosso portfólio", href: "/produtos" },
    },
    finalCta: {
      title: "Sua próxima safra começa com decisão técnica",
      description:
        "Fale com a Justi Tratores e receba um atendimento consultivo para escolher máquinas, serviços e peças adequadas ao seu cenário produtivo.",
      primaryCta: { label: "Solicitar orçamento", href: "/contato" },
      secondaryCta: { label: "Falar no WhatsApp", href: "https://wa.me/5562999990000" },
    },
  },
  about: {
    heroTitle: "Solidez regional com padrão de concessionária global",
    heroDescription:
      "A Justi Tratores atua em Goiás com foco em relacionamento de longo prazo, suporte técnico e soluções completas para a evolução do agronegócio.",
    history: [
      "A Justi Tratores nasceu com o propósito de aproximar o produtor rural de soluções agrícolas de alta performance, oferecendo tecnologia e atendimento técnico em uma única estrutura.",
      "Com expansão consistente na região, consolidou-se como referência em máquinas agrícolas New Holland, mantendo padrão de qualidade em vendas, pós-venda e suporte de campo.",
      "Hoje, a empresa atua como parceira estratégica de produtores que buscam produtividade, confiabilidade mecânica e suporte contínuo durante toda a safra.",
    ],
    mission:
      "Entregar soluções agrícolas de alto desempenho com atendimento consultivo, assistência técnica especializada e compromisso real com os resultados do produtor.",
    vision:
      "Ser a concessionária New Holland mais confiável de Goiás, reconhecida por excelência técnica, inovação e relacionamento de longo prazo com o agro.",
    values: ["Confiança", "Compromisso com resultado", "Agilidade", "Excelência técnica", "Ética e transparência"],
    teamHighlights: [
      "Consultores com visão de operação agrícola",
      "Técnicos treinados e certificados pela fábrica",
      "Suporte com planejamento preventivo de safra",
      "Atendimento próximo e orientado por desempenho",
    ],
    structureImage:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80",
  },
  contact: {
    title: "Fale com a Justi Tratores",
    description:
      "Solicite orçamento, agende atendimento técnico ou converse com nossa equipe comercial. Respondemos com rapidez para manter sua operação em movimento.",
    whatsapp: "5562999990000",
    phone: "+55 (62) 3322-8800",
    email: "contato@justitratores.com.br",
    address: "Rodovia BR-153, Km 492, Setor Industrial",
    city: "Anápolis",
    state: "GO",
    openingHours: "Segunda a sexta, das 08h às 18h | Sábado, das 08h às 12h",
    mapEmbedUrl:
      "https://www.google.com/maps?q=An%C3%A1polis+GO&output=embed",
    budgetCta: "Peça um orçamento sob medida para sua operação.",
  },
  categories: [
    {
      _id: "cat-tratores",
      title: "Tratores",
      slug: "tratores",
      shortDescription: "Potência, eficiência e conforto para diferentes perfis de operação.",
      description:
        "Linha de tratores New Holland para preparo de solo, plantio e transporte, com tecnologia embarcada, economia operacional e excelente relação potência/consumo.",
      image:
        "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=1200&q=80",
      icon: "tractor",
      featured: true,
    },
    {
      _id: "cat-colheitadeiras",
      title: "Colheitadeiras",
      slug: "colheitadeiras",
      shortDescription: "Capacidade de colheita com alta performance e menor perda operacional.",
      description:
        "Modelos desenvolvidos para ganhos reais em produtividade na colheita, com tecnologia de monitoramento e recursos avançados de automação.",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      icon: "combine",
      featured: true,
    },
    {
      _id: "cat-plantadeiras",
      title: "Plantadeiras",
      slug: "plantadeiras",
      shortDescription: "Precisão de plantio para padronizar emergência e potencial produtivo.",
      description:
        "Soluções de plantio com controle de distribuição e robustez estrutural para garantir uniformidade e melhor desempenho da lavoura.",
      image:
        "https://images.unsplash.com/photo-1530507629858-e4977d30e5f0?auto=format&fit=crop&w=1200&q=80",
      icon: "planter",
      featured: true,
    },
    {
      _id: "cat-pulverizadores",
      title: "Pulverizadores",
      slug: "pulverizadores",
      shortDescription: "Aplicação precisa para proteger a lavoura com eficiência operacional.",
      description:
        "Pulverizadores com estabilidade, cobertura uniforme e tecnologia de aplicação para reduzir desperdícios e elevar o aproveitamento de insumos.",
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
      icon: "sprayer",
      featured: true,
    },
    {
      _id: "cat-pecas",
      title: "Peças",
      slug: "pecas",
      shortDescription: "Peças genuínas New Holland para desempenho e durabilidade.",
      description:
        "Estoque estratégico de peças originais com rastreabilidade e suporte técnico para manter a confiabilidade do equipamento em operação.",
      image:
        "https://images.unsplash.com/photo-1519933040707-d07dea0ec7ec?auto=format&fit=crop&w=1200&q=80",
      icon: "parts",
      featured: true,
    },
  ],
  products: [
    {
      _id: "prod-t7-tractor",
      title: "Trator New Holland T7.260",
      slug: "trator-new-holland-t7-260",
      categorySlug: "tratores",
      excerpt: "Potência e conforto para operações intensivas de preparo e plantio.",
      description:
        "O T7.260 oferece alto desempenho em diferentes operações, com cabine de ergonomia avançada, transmissão eficiente e integração com agricultura de precisão.",
      gallery: [
        "https://images.unsplash.com/photo-1557062741-778c6e5b363d?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1589923158776-cb4485d99fd6?auto=format&fit=crop&w=1400&q=80",
      ],
      highlights: [
        "Motor de alta eficiência energética",
        "Conforto operacional em longas jornadas",
        "Integração com soluções digitais de monitoramento",
      ],
      specifications: [
        { label: "Potência máxima", value: "260 cv" },
        { label: "Transmissão", value: "PowerShift" },
        { label: "Aplicação", value: "Preparo, plantio e transporte" },
      ],
      seoTitle: "Trator New Holland T7.260 em Goiás | Justi Tratores",
      seoDescription:
        "Conheça o Trator New Holland T7.260 com atendimento comercial e suporte técnico especializado da Justi Tratores em Goiás.",
      featured: true,
    },
    {
      _id: "prod-tt4-tractor",
      title: "Trator New Holland TT4.75",
      slug: "trator-new-holland-tt4-75",
      categorySlug: "tratores",
      excerpt: "Versatilidade e robustez para pequenas e médias propriedades.",
      description:
        "O TT4.75 combina simplicidade operacional e excelente custo-benefício para rotinas de preparo, manejo e transporte em propriedades de diversos portes.",
      gallery: [
        "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1400&q=80",
      ],
      highlights: [
        "Baixo custo operacional",
        "Facilidade de manutenção",
        "Robustez para uso diário",
      ],
      specifications: [
        { label: "Potência máxima", value: "75 cv" },
        { label: "Tração", value: "4x4" },
        { label: "Aplicação", value: "Atividades gerais e apoio" },
      ],
      featured: true,
    },
    {
      _id: "prod-cr-790",
      title: "Colheitadeira New Holland CR 7.90",
      slug: "colheitadeira-new-holland-cr-790",
      categorySlug: "colheitadeiras",
      excerpt: "Alta capacidade de colheita com qualidade de grãos e eficiência.",
      description:
        "A CR 7.90 entrega alta produtividade com tecnologia de trilha avançada, reduzindo perdas e aumentando a qualidade final da colheita.",
      gallery: [
        "https://images.unsplash.com/photo-1482580925140-0a9d7a58a9f0?auto=format&fit=crop&w=1400&q=80",
      ],
      highlights: [
        "Sistema de separação eficiente",
        "Maior capacidade operacional",
        "Confiabilidade em janelas críticas",
      ],
      specifications: [
        { label: "Classe", value: "Alta capacidade" },
        { label: "Tecnologia", value: "Monitoramento de perdas" },
        { label: "Aplicação", value: "Grãos e cereais" },
      ],
      featured: true,
    },
    {
      _id: "prod-plantadeira-pd",
      title: "Plantadeira New Holland PL6000",
      slug: "plantadeira-new-holland-pl6000",
      categorySlug: "plantadeiras",
      excerpt: "Precisão de distribuição para mais uniformidade no estande de plantas.",
      description:
        "A PL6000 foi projetada para manter estabilidade de deposição, reduzir falhas e contribuir para o potencial produtivo da lavoura desde o primeiro dia.",
      gallery: [
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=80",
      ],
      highlights: [
        "Excelente uniformidade de semeadura",
        "Robustez estrutural",
        "Ajustes rápidos em campo",
      ],
      specifications: [
        { label: "Linhas", value: "11 a 23 linhas" },
        { label: "Aplicação", value: "Soja, milho e algodão" },
        { label: "Compatibilidade", value: "Agricultura de precisão" },
      ],
      featured: true,
    },
    {
      _id: "prod-pulverizador-defensor",
      title: "Pulverizador New Holland Defensor 3500",
      slug: "pulverizador-new-holland-defensor-3500",
      categorySlug: "pulverizadores",
      excerpt: "Aplicação uniforme com controle operacional em grandes áreas.",
      description:
        "O Defensor 3500 entrega alta capacidade de pulverização com tecnologia embarcada para melhorar cobertura e reduzir sobreposição.",
      gallery: [
        "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1400&q=80",
      ],
      highlights: [
        "Cobertura homogênea",
        "Alta autonomia de operação",
        "Integração com monitoramento digital",
      ],
      specifications: [
        { label: "Capacidade do tanque", value: "3.500 L" },
        { label: "Barra", value: "36 m" },
        { label: "Aplicação", value: "Defensivos e manejo nutricional" },
      ],
      featured: true,
    },
  ],
  services: [
    {
      _id: "srv-assistencia",
      title: "Assistência técnica especializada",
      slug: "assistencia-tecnica-especializada",
      shortDescription: "Diagnóstico rápido e manutenção com padrão de fábrica.",
      description:
        "Equipe técnica certificada para manutenção corretiva e preventiva de máquinas New Holland, com processos padronizados e foco em disponibilidade mecânica.",
      bullets: [
        "Atendimento em oficina e a campo",
        "Diagnóstico eletrônico avançado",
        "Planos preventivos por hora de uso",
      ],
      image:
        "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
      featured: true,
    },
    {
      _id: "srv-revisoes",
      title: "Revisões programadas",
      slug: "revisoes-programadas",
      shortDescription: "Antecipe riscos e preserve o desempenho do seu equipamento.",
      description:
        "Revisões periódicas alinhadas ao manual técnico e ao perfil operacional da sua máquina, reduzindo paradas não planejadas em momentos críticos.",
      bullets: [
        "Checklist técnico completo",
        "Relatórios de condição do equipamento",
        "Planejamento de safra",
      ],
      image:
        "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
      featured: true,
    },
    {
      _id: "srv-pecas",
      title: "Peças genuínas e logística ágil",
      slug: "pecas-genuinas-logistica",
      shortDescription: "Reposição confiável para manter sua frota produtiva.",
      description:
        "Trabalhamos com estoque estratégico e rastreabilidade completa para garantir desempenho e durabilidade conforme padrão New Holland.",
      bullets: [
        "Peças originais com procedência",
        "Consultoria de aplicação",
        "Disponibilidade por demanda sazonal",
      ],
      image:
        "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80",
      featured: true,
    },
    {
      _id: "srv-suporte",
      title: "Suporte técnico consultivo",
      slug: "suporte-tecnico-consultivo",
      shortDescription: "Recomendação técnica para melhorar rendimento operacional.",
      description:
        "Especialistas analisam indicadores da operação para orientar ajustes de setup, estratégia de manutenção e melhor aproveitamento da máquina.",
      bullets: [
        "Orientação por cultura e operação",
        "Treinamento básico de operador",
        "Acompanhamento técnico pós-entrega",
      ],
      image:
        "https://images.unsplash.com/photo-1597002970845-c94a3eb28648?auto=format&fit=crop&w=1200&q=80",
      featured: true,
    },
  ],
  partCategories: [
    {
      _id: "parts-motor",
      title: "Motor e transmissão",
      slug: "motor-transmissao",
      description: "Componentes essenciais para manter potência, eficiência e durabilidade.",
      image:
        "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    },
    {
      _id: "parts-hidraulico",
      title: "Sistema hidráulico",
      slug: "sistema-hidraulico",
      description: "Bombas, conexões e itens de vedação com padrão original de fábrica.",
      image:
        "https://images.unsplash.com/photo-1581092160612-60c87bf6b8de?auto=format&fit=crop&w=1200&q=80",
    },
    {
      _id: "parts-colheita",
      title: "Componentes de colheita",
      slug: "componentes-colheita",
      description: "Peças para plataformas e sistemas de colheita com alta confiabilidade.",
      image:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    },
  ],
  posts: [
    {
      _id: "post-01",
      title: "Como escolher o trator ideal para cada fase da operação agrícola",
      slug: "como-escolher-trator-ideal",
      excerpt:
        "Entenda os critérios técnicos e econômicos para selecionar tratores com melhor aderência ao seu perfil produtivo.",
      coverImage:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1400&q=80",
      publishedAt: "2026-03-20",
      author: "Equipe Técnica Justi Tratores",
      content: [
        "Escolher o trator correto exige análise de potência, implementos utilizados, topografia e janela operacional. Essa decisão impacta diretamente consumo, rendimento e custo por hectare.",
        "Na prática, propriedades com múltiplas atividades se beneficiam de máquinas versáteis e de boa capacidade hidráulica. Já operações intensivas precisam priorizar desempenho contínuo e conforto para jornadas longas.",
        "Com apoio técnico da concessionária, é possível definir a configuração ideal para sua realidade e reduzir custos ocultos durante a safra.",
      ],
      seoTitle: "Como escolher trator New Holland | Justi Tratores",
      seoDescription:
        "Guia da Justi Tratores para escolher o trator New Holland ideal de acordo com potência, operação e custo por hectare.",
    },
    {
      _id: "post-02",
      title: "Assistência técnica New Holland: por que a manutenção preventiva reduz perdas",
      slug: "assistencia-tecnica-new-holland-manutencao-preventiva",
      excerpt:
        "Saiba como revisões programadas e diagnóstico técnico antecipado evitam paradas em momentos críticos da safra.",
      coverImage:
        "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80",
      publishedAt: "2026-02-12",
      author: "Pós-venda Justi Tratores",
      content: [
        "A manutenção preventiva protege a produtividade ao reduzir riscos de falhas em períodos de alta exigência operacional.",
        "O acompanhamento técnico com checklist estruturado ajuda a identificar desgaste, ajustar componentes e planejar intervenções sem comprometer a agenda de campo.",
        "Concessionárias com equipe certificada garantem procedimentos alinhados ao padrão de fábrica, elevando segurança e vida útil do equipamento.",
      ],
      seoTitle: "Assistência técnica New Holland em Goiás | Justi Tratores",
      seoDescription:
        "Entenda por que a manutenção preventiva da assistência técnica New Holland reduz custos e evita paradas no campo.",
    },
    {
      _id: "post-03",
      title: "Peças genuínas New Holland: impacto real na durabilidade das máquinas",
      slug: "pecas-genuinas-new-holland-durabilidade",
      excerpt:
        "Descubra como peças originais influenciam desempenho, confiabilidade e valor de revenda do equipamento.",
      coverImage:
        "https://images.unsplash.com/photo-1519933040707-d07dea0ec7ec?auto=format&fit=crop&w=1400&q=80",
      publishedAt: "2026-01-15",
      author: "Equipe de Peças Justi Tratores",
      content: [
        "Peças genuínas são desenvolvidas para trabalhar em conjunto com o projeto original da máquina, mantendo desempenho e segurança.",
        "Além de reduzir falhas prematuras, a rastreabilidade garante mais previsibilidade em manutenção e melhor retenção de valor do equipamento ao longo do tempo.",
        "Em operações que não podem parar, procedência e suporte técnico fazem diferença direta no resultado da safra.",
      ],
      seoTitle: "Peças New Holland originais em Goiás | Justi Tratores",
      seoDescription:
        "Veja por que usar peças genuínas New Holland melhora a durabilidade das máquinas agrícolas e reduz riscos operacionais.",
    },
  ],
};

