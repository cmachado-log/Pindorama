export const IMAGEM_PADRAO = "/imagens/xokleng1.png";
export const IMAGEM_BANNER_PADRAO = "/imagens/yanomami.png";

export const ETNIAS_FALLBACK = [
  {
    id: 1,
    nome: "Xokleng / Laklãnõ",
    regiao: "Sul",
    estado: "Santa Catarina",
    tronco: "Macro-Jê",
    descricao:
      "Povo originário com presença histórica no Sul do Brasil, especialmente em Santa Catarina, com forte vínculo territorial e cultural.",
    imagem: "/imagens/xokleng1.png",
  },
  {
    id: 2,
    nome: "Guarani",
    regiao: "Sul",
    estado: "SC / PR / RS",
    tronco: "Tupi-Guarani",
    descricao:
      "Povos presentes no Sul e em outras regiões do Brasil, com língua, espiritualidade e organização comunitária próprias.",
    imagem: "/imagens/guarani.png",
  },
  {
    id: 3,
    nome: "Kaingang",
    regiao: "Sul",
    estado: "SC / PR / RS / SP",
    tronco: "Macro-Jê",
    descricao:
      "Um dos povos originários mais populosos do Sul do Brasil, com forte presença territorial e cultural.",
    imagem: "/imagens/kaingang.png",
  },
  {
    id: 4,
    nome: "Pataxó",
    regiao: "Nordeste",
    estado: "Bahia",
    tronco: "Macro-Jê",
    descricao:
      "Povos originários do sul da Bahia com trajetória de resistência, retomada territorial e valorização de saberes ancestrais.",
    imagem: "/imagens/pataxo.png",
  },
  {
    id: 5,
    nome: "Yanomami",
    regiao: "Norte",
    estado: "Amazonas / Roraima",
    tronco: "Yanomami",
    descricao:
      "Povo da Amazônia setentrional com rica cosmologia, línguas próprias e modos de vida integrados à floresta.",
    imagem: "/imagens/yanomami.png",
  },
];

export const TERRAS_INDIGENAS_FALLBACK = [
  {
    id: 1,
    nome: "Terra Indígena Laklãnõ / Xokleng",
    regiao: "Sul",
    estado: "Santa Catarina",
    situacao: "Regularizada",
    descricao:
      "Território tradicional em Santa Catarina, relevante para a preservação cultural, histórica e ambiental.",
    imagem: "/imagens/xokleng1.png",
  },
  {
    id: 2,
    nome: "Terras Guarani no Sul",
    regiao: "Sul",
    estado: "SC / PR / RS",
    situacao: "Em demarcação / Regularizada",
    descricao:
      "Áreas e tekohas ligadas à cultura e ao modo de viver Guarani na região Sul.",
    imagem: "/imagens/guarani.png",
  },
  {
    id: 3,
    nome: "Terra Indígena Yanomami",
    regiao: "Norte",
    estado: "Amazonas / Roraima",
    situacao: "Homologada",
    descricao:
      "Extensa área de proteção ambiental e sociocultural na Amazônia.",
    imagem: "/imagens/yanomami.png",
  },
];

export function resolverImagemItem(item, tipo = "etnia") {
  const candidato =
    item?.imagem || item?.imagemUrl || item?.urlImagem || item?.foto || "";

  if (typeof candidato === "string" && candidato.trim() !== "") {
    if (
      candidato.startsWith("/imagens/") ||
      candidato.startsWith("http://") ||
      candidato.startsWith("https://")
    ) {
      return candidato;
    }
  }

  const nome = String(item?.nome || "").toLowerCase();
  if (nome.includes("xokleng") || nome.includes("laklãnõ")) {
    return "/imagens/xokleng1.png";
  }
  if (nome.includes("guarani")) {
    return "/imagens/guarani.png";
  }
  if (nome.includes("kaingang")) {
    return "/imagens/kaingang.png";
  }
  if (nome.includes("pataxó") || nome.includes("pataxo")) {
    return "/imagens/pataxo.png";
  }
  if (nome.includes("yanomami")) {
    return "/imagens/yanomami.png";
  }

  return tipo === "terra" ? "/imagens/guarani.png" : IMAGEM_PADRAO;
}

export function aplicarFallbackImagem(event, tipo = "etnia") {
  const img = event.currentTarget;
  if (!img || img.dataset.fallbackApplied === "true") return;
  img.dataset.fallbackApplied = "true";
  img.src = tipo === "terra" ? "/imagens/guarani.png" : IMAGEM_PADRAO;
}