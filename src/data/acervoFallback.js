const VERSAO_IMG = "v=2";

function comVersao(caminho) {
  return `${caminho}?${VERSAO_IMG}`;
}

export const IMAGEM_PADRAO = comVersao("/imagens/xokleng1.png");
export const IMAGEM_BANNER_PADRAO = comVersao("/imagens/yanomami.png");

export const ETNIAS_FALLBACK = [
  {
    id: 1,
    nome: "Xokleng / Laklãnõ",
    regiao: "Sul",
    estado: "Santa Catarina",
    troncoLinguistico: "Macro-Jê",
    terrasIndigenas: "Terra Indígena Ibirama-Laklãnõ",
    populacaoEstimada: "Cerca de 2.300 pessoas em Santa Catarina",
    historia:
      "Povo originário com presença histórica no Sul do Brasil, especialmente em Santa Catarina, com forte vínculo territorial e cultural.",
    imagemUrl: comVersao("/imagens/xokleng1.png"),
    contribuinteNome: "Acervo Pindorama",
    contribuinteVinculo: "Pesquisador(a) / Projeto",
    contribuinteInstituicao: "Tubarão / SC",
  },
  {
    id: 2,
    nome: "Guarani",
    regiao: "Sul",
    estado: "SC / PR / RS",
    troncoLinguistico: "Tupi-Guarani",
    terrasIndigenas: "TI Morro dos Cavalos, TI Massiambu, TI Rio das Cobras, TI Guarani de Araçaí",
    populacaoEstimada: "Mais de 85.000 Guarani no Brasil",
    historia:
      "Povos presentes no Sul e em outras regiões do Brasil, com língua, espiritualidade e organização comunitária próprias.",
    imagemUrl: comVersao("/imagens/guarani.png"),
    contribuinteNome: "Acervo Pindorama",
    contribuinteVinculo: "Pesquisador(a) / Projeto",
    contribuinteInstituicao: "Santa Catarina",
  },
  {
    id: 3,
    nome: "Kaingang",
    regiao: "Sul",
    estado: "SC / PR / RS / SP",
    troncoLinguistico: "Macro-Jê",
    terrasIndigenas: "TI Xapecó, TI Mangueirinha, TI Nonoai, TI Vanuíre",
    populacaoEstimada: "Cerca de 45.000 pessoas no Brasil",
    historia:
      "Um dos povos originários mais populosos do Sul do Brasil, com forte presença territorial e cultural.",
    imagemUrl: comVersao("/imagens/kaingang.png"),
    contribuinteNome: "Acervo Pindorama",
    contribuinteVinculo: "Educador(a)",
    contribuinteInstituicao: "Região Sul",
  },
  {
    id: 4,
    nome: "Pataxó",
    regiao: "Nordeste",
    estado: "Bahia / Minas Gerais",
    troncoLinguistico: "Macro-Jê",
    terrasIndigenas: "TI Barra Velha, TI Comexatibá, TI Mata Medonha, TI Fazenda Bahiana",
    populacaoEstimada: "Cerca de 13.500 pessoas",
    historia:
      "Povos originários do sul da Bahia com trajetória de resistência, retomada territorial e valorização de saberes ancestrais.",
    imagemUrl: comVersao("/imagens/pataxo.png"),
    contribuinteNome: "Acervo Pindorama",
    contribuinteVinculo: "Pesquisador(a)",
    contribuinteInstituicao: "Bahia / Brasil",
  },
  {
    id: 5,
    nome: "Yanomami",
    regiao: "Norte",
    estado: "Amazonas / Roraima",
    troncoLinguistico: "Yanomami",
    terrasIndigenas: "Terra Indígena Yanomami",
    populacaoEstimada: "Cerca de 31.000 pessoas no Brasil",
    historia:
      "Povo da Amazônia setentrional com rica cosmologia, línguas próprias e modos de vida integrados à floresta.",
    imagemUrl: comVersao("/imagens/yanomami.png"),
    contribuinteNome: "Acervo Pindorama",
    contribuinteVinculo: "Pesquisador(a)",
    contribuinteInstituicao: "Amazônia",
  },
  {
    id: 6,
    nome: "Kayapó",
    regiao: "Centro-Oeste",
    estado: "Mato Grosso / Pará",
    troncoLinguistico: "Macro-Jê",
    terrasIndigenas: "TI Menkragnoti, TI Kayapó, TI Baú, TI Capoto/Jarina",
    populacaoEstimada: "Cerca de 12.000 pessoas",
    historia:
      "Povo Mebêngôkre com ampla presença territorial na Amazônia meridional e no Centro-Oeste, reconhecido pela proteção florestal e organização comunitária.",
    imagemUrl: comVersao("/imagens/yanomami.png"),
    contribuinteNome: "Acervo Pindorama",
    contribuinteVinculo: "Pesquisador(a)",
    contribuinteInstituicao: "Mato Grosso / Pará",
  },
];

export const TERRAS_FALLBACK = [
  {
    id: 1,
    nome: "Terra Indígena Ibirama-Laklãnõ",
    povo: "Xokleng / Laklãnõ",
    regiao: "Sul",
    estado: "Santa Catarina",
    situacao: "Homologada",
    descricao: "Território tradicional no Vale do Itajaí ligado ao povo Xokleng / Laklãnõ.",
    imagemUrl: comVersao("/imagens/xokleng1.png"),
  },
  {
    id: 2,
    nome: "TI Morro dos Cavalos",
    povo: "Guarani",
    regiao: "Sul",
    estado: "Santa Catarina",
    situacao: "Homologada",
    descricao: "Área de ocupação tradicional Guarani Mbya em Palhoça, litoral catarinense.",
    imagemUrl: comVersao("/imagens/guarani.png"),
  },
  {
    id: 3,
    nome: "TI Massiambu",
    povo: "Guarani",
    regiao: "Sul",
    estado: "Santa Catarina",
    situacao: "Em identificação / Delimitação",
    descricao: "Território de importância espiritual e ecológica Guarani no litoral sul de SC.",
    imagemUrl: comVersao("/imagens/guarani.png"),
  },
  {
    id: 4,
    nome: "TI Rio das Cobras",
    povo: "Guarani",
    regiao: "Sul",
    estado: "Paraná",
    situacao: "Regularizada",
    descricao: "Terra indígena no Paraná com presença de comunidades Guarani e Kaingang.",
    imagemUrl: comVersao("/imagens/guarani.png"),
  },
  {
    id: 5,
    nome: "TI Xapecó",
    povo: "Kaingang",
    regiao: "Sul",
    estado: "Santa Catarina",
    situacao: "Regularizada",
    descricao: "Território tradicional Kaingang no Oeste catarinense.",
    imagemUrl: comVersao("/imagens/kaingang.png"),
  },
  {
    id: 6,
    nome: "TI Mangueirinha",
    povo: "Kaingang",
    regiao: "Sul",
    estado: "Paraná",
    situacao: "Regularizada",
    descricao: "Área indígena no sudoeste do Paraná com forte presença Kaingang.",
    imagemUrl: comVersao("/imagens/kaingang.png"),
  },
  {
    id: 7,
    nome: "TI Nonoai",
    povo: "Kaingang",
    regiao: "Sul",
    estado: "Rio Grande do Sul",
    situacao: "Regularizada",
    descricao: "Território histórico Kaingang no norte do Rio Grande do Sul.",
    imagemUrl: comVersao("/imagens/kaingang.png"),
  },
  {
    id: 8,
    nome: "TI Barra Velha",
    povo: "Pataxó",
    regiao: "Nordeste",
    estado: "Bahia",
    situacao: "Homologada",
    descricao: "Território tradicional Pataxó ligado à região do Monte Pascoal, na Bahia.",
    imagemUrl: comVersao("/imagens/pataxo.png"),
  },
  {
    id: 9,
    nome: "TI Comexatibá",
    povo: "Pataxó",
    regiao: "Nordeste",
    estado: "Bahia",
    situacao: "Em processo de regularização",
    descricao: "Área no sul da Bahia vinculada às comunidades Pataxó.",
    imagemUrl: comVersao("/imagens/pataxo.png"),
  },
  {
    id: 10,
    nome: "TI Mata Medonha",
    povo: "Pataxó",
    regiao: "Nordeste",
    estado: "Bahia",
    situacao: "Declarada",
    descricao: "Território Pataxó na região de Santa Cruz Cabrália / Porto Seguro, Bahia.",
    imagemUrl: comVersao("/imagens/pataxo.png"),
  },
  {
    id: 11,
    nome: "Terra Indígena Yanomami",
    povo: "Yanomami",
    regiao: "Norte",
    estado: "Amazonas / Roraima",
    situacao: "Homologada",
    descricao: "Extensa área de proteção ambiental e sociocultural na Amazônia setentrional.",
    imagemUrl: comVersao("/imagens/yanomami.png"),
  },
  {
    id: 12,
    nome: "TI Menkragnoti",
    povo: "Kayapó",
    regiao: "Centro-Oeste",
    estado: "Pará",
    situacao: "Homologada",
    descricao: "Território indígena protegido vinculado ao povo Kayapó / Mebêngôkre.",
    imagemUrl: comVersao("/imagens/yanomami.png"),
  },
  {
    id: 13,
    nome: "TI Kayapó",
    povo: "Kayapó",
    regiao: "Centro-Oeste",
    estado: "Pará",
    situacao: "Homologada",
    descricao: "Extensa terra indígena no sul do Pará habitada pelo povo Kayapó.",
    imagemUrl: comVersao("/imagens/yanomami.png"),
  },
  {
    id: 14,
    nome: "TI Capoto/Jarina",
    povo: "Kayapó",
    regiao: "Centro-Oeste",
    estado: "Mato Grosso",
    situacao: "Homologada",
    descricao: "Território no Mato Grosso associado ao povo Kayapó.",
    imagemUrl: comVersao("/imagens/yanomami.png"),
  },
];

export const CONTRIBUINTES_INICIAIS = [];

export function resolverImagemEtnia(item, tipo = "etnia") {
  const candidato =
    item?.imagemUrl || item?.imagem || item?.urlImagem || item?.foto || "";

  if (typeof candidato === "string" && candidato.trim() !== "") {
    if (
      candidato.startsWith("data:image/") ||
      candidato.startsWith("http://") ||
      candidato.startsWith("https://")
    ) {
      return candidato;
    }
    if (candidato.startsWith("/imagens/")) {
      return candidato.includes("v=")
        ? candidato
        : `${candidato}${candidato.includes("?") ? "&" : "?"}${VERSAO_IMG}`;
    }
  }

  const nome = String(item?.nome || "").toLowerCase();
  if (nome.includes("xokleng") || nome.includes("laklãnõ")) {
    return comVersao("/imagens/xokleng1.png");
  }
  if (nome.includes("guarani")) {
    return comVersao("/imagens/guarani.png");
  }
  if (nome.includes("kaingang")) {
    return comVersao("/imagens/kaingang.png");
  }
  if (nome.includes("pataxó") || nome.includes("pataxo")) {
    return comVersao("/imagens/pataxo.png");
  }
  if (nome.includes("yanomami") || nome.includes("kayapó") || nome.includes("kayapo")) {
    return comVersao("/imagens/yanomami.png");
  }

  return tipo === "terra"
    ? comVersao("/imagens/guarani.png")
    : IMAGEM_PADRAO;
}

export function aplicarFallbackImagemEtnia(event, item, tipo = "etnia") {
  const img = event.currentTarget;
  if (!img || img.dataset.fallbackApplied === "true") return;
  img.dataset.fallbackApplied = "true";
  img.src = resolverImagemEtnia(item, tipo);
}