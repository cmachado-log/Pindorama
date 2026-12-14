import { useState, useEffect, useCallback } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { EtniaCard } from "./components/EtniaCard";
import { EtniaForm } from "./components/EtniaForm";
import { EtniaModal } from "./components/EtniaModal";
import { SugestaoForm } from "./components/SugestaoForm";
import { TerrasSection } from "./components/TerrasSection";
import { GlossarioSection } from "./components/GlossarioSection";
import { ContribuintesSection } from "./components/ContribuintesSection";
import { Footer } from "./components/Footer";
import {
  ETNIAS_FALLBACK,
  TERRAS_FALLBACK,
  CONTRIBUINTES_INICIAIS,
  resolverImagemEtnia,
  aplicarFallbackImagemEtnia,
} from "./data/acervoFallback";

const STORAGE_ETNIAS_KEY = "pindorama_etnias_v1";
const STORAGE_TERRAS_KEY = "pindorama_terras_v1";
const STORAGE_CONTRIBUINTES_KEY = "pindorama_contribuintes_v2";
const STORAGE_PENDENTES_KEY = "pindorama_etnias_pendentes_v1";
const CHAVE_CURADORIA = "clog2005";
const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

function urlTemChaveCuradoria() {
  try {
    const hash = window.location.hash.replace(/^#/, "").trim();
    const params = new URLSearchParams(window.location.search);
    const pathname = window.location.pathname;

    return (
      hash === CHAVE_CURADORIA ||
      hash === `curadoria-${CHAVE_CURADORIA}` ||
      params.get("chave") === CHAVE_CURADORIA ||
      params.get("acesso") === CHAVE_CURADORIA ||
      pathname.endsWith(`/${CHAVE_CURADORIA}`)
    );
  } catch {
    return false;
  }
}

function normalizarEtnia(item) {
  return {
    ...item,
    imagemUrl: resolverImagemEtnia(item),
  };
}

function lerEtniasLocais() {
  try {
    const raw = localStorage.getItem(STORAGE_ETNIAS_KEY);
    if (!raw) return ETNIAS_FALLBACK.map(normalizarEtnia);
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map(normalizarEtnia);
    }
    return ETNIAS_FALLBACK.map(normalizarEtnia);
  } catch {
    return ETNIAS_FALLBACK.map(normalizarEtnia);
  }
}

function gravarEtniasLocais(lista) {
  try {
    localStorage.setItem(STORAGE_ETNIAS_KEY, JSON.stringify(lista));
  } catch {}
}

function mesclarEtnias(remotas, locais) {
  const mapa = new Map();

  for (const item of Array.isArray(remotas) ? remotas : []) {
    const norm = normalizarEtnia(item);
    mapa.set(String(norm.id ?? norm.nome).toLowerCase(), norm);
  }

  for (const item of Array.isArray(locais) ? locais : []) {
    const norm = normalizarEtnia(item);
    const chave = String(norm.id ?? norm.nome).toLowerCase();
    if (!mapa.has(chave)) {
      mapa.set(chave, norm);
    }
  }

  return Array.from(mapa.values());
}

function lerTerrasLocais() {
  try {
    const raw = localStorage.getItem(STORAGE_TERRAS_KEY);
    if (!raw) return TERRAS_FALLBACK;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : TERRAS_FALLBACK;
  } catch {
    return TERRAS_FALLBACK;
  }
}

function gravarTerrasLocais(lista) {
  try {
    localStorage.setItem(STORAGE_TERRAS_KEY, JSON.stringify(lista));
  } catch {}
}

function lerContribuintesLocais() {
  try {
    localStorage.removeItem("pindorama_contribuintes_v1");
    const raw = localStorage.getItem(STORAGE_CONTRIBUINTES_KEY);
    if (!raw) return CONTRIBUINTES_INICIAIS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return CONTRIBUINTES_INICIAIS;
    return parsed.filter(
      (c) =>
        String(c?.nome || "").toLowerCase() !== "equipe curadoria pindorama" &&
        !String(c?.vinculo || "").toLowerCase().includes("transforma futuros")
    );
  } catch {
    return CONTRIBUINTES_INICIAIS;
  }
}

function gravarContribuintesLocais(lista) {
  try {
    localStorage.setItem(STORAGE_CONTRIBUINTES_KEY, JSON.stringify(lista));
  } catch {}
}

function lerPendentesLocais() {
  try {
    const raw = localStorage.getItem(STORAGE_PENDENTES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function gravarPendentesLocais(lista) {
  try {
    localStorage.setItem(STORAGE_PENDENTES_KEY, JSON.stringify(lista));
  } catch {}
}

function App() {
  const [etnias, setEtnias] = useState(() => lerEtniasLocais());
  const [terras, setTerras] = useState(() => lerTerrasLocais());
  const [contribuintes, setContribuintes] = useState(() => lerContribuintesLocais());
  const [pendentes, setPendentes] = useState(() => lerPendentesLocais());
  const [modoEquipeAtivo, setModoEquipeAtivo] = useState(() => urlTemChaveCuradoria());
  const [abaAtiva, setAbaAtiva] = useState(() =>
    urlTemChaveCuradoria() ? "curadoria_equipe" : "acervo"
  );
  const [busca, setBusca] = useState("");
  const [filtroRegiao, setFiltroRegiao] = useState("Todas");
  const [etniaSelecionada, setEtniaSelecionada] = useState(null);
  const [avisoPendente, setAvisoPendente] = useState(null);

  const ativarModoEquipe = useCallback((chaveInformada) => {
    if (chaveInformada === CHAVE_CURADORIA) {
      setPendentes(lerPendentesLocais());
      setModoEquipeAtivo(true);
      setAvisoPendente(null);
      setAbaAtiva("curadoria_equipe");
      return true;
    }
    return false;
  }, []);

  useEffect(() => {
    window.abrirCuradoriaPindorama = (chave = CHAVE_CURADORIA) => {
      return ativarModoEquipe(chave);
    };

    const verificarUrl = () => {
      if (urlTemChaveCuradoria()) {
        ativarModoEquipe(CHAVE_CURADORIA);
      }
    };

    verificarUrl();
    window.addEventListener("hashchange", verificarUrl);
    window.addEventListener("popstate", verificarUrl);

    return () => {
      delete window.abrirCuradoriaPindorama;
      window.removeEventListener("hashchange", verificarUrl);
      window.removeEventListener("popstate", verificarUrl);
    };
  }, [ativarModoEquipe]);

  useEffect(() => {
    if (!API_BASE_URL) {
      setEtnias(lerEtniasLocais());
      setTerras(lerTerrasLocais());
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);

    fetch(`${API_BASE_URL}/etnias`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((dados) => {
        clearTimeout(timer);
        if (Array.isArray(dados) && dados.length > 0) {
          const mescladas = mesclarEtnias(dados, lerEtniasLocais());
          setEtnias(mescladas);
          gravarEtniasLocais(mescladas);
        }
      })
      .catch(() => {
        clearTimeout(timer);
        setEtnias(lerEtniasLocais());
      });

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  function registrarEnvioPendente(dadosEtnia) {
    const itemPendente = {
      ...normalizarEtnia(dadosEtnia),
      tipoEnvio: dadosEtnia.tipoEnvio || "novo_povo",
      id: `pendente-${Date.now()}`,
      statusAprovacao: "pendente_analise",
      dataEnvio: new Date().toLocaleDateString("pt-BR"),
    };

    const listaAtualizada = [itemPendente, ...lerPendentesLocais()];
    gravarPendentesLocais(listaAtualizada);
    setPendentes(listaAtualizada);
    setAvisoPendente(itemPendente);
  }

  function enviarParaAnalise(dadosEtnia) {
    const itemComImagem = normalizarEtnia(dadosEtnia);

    if (!API_BASE_URL) {
      registrarEnvioPendente(itemComImagem);
      return;
    }

    fetch(`${API_BASE_URL}/etnias/pendentes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...itemComImagem, statusAprovacao: "pendente_analise" }),
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((salvo) => registrarEnvioPendente({ ...itemComImagem, ...salvo }))
      .catch(() => registrarEnvioPendente(itemComImagem));
  }

  function enviarSugestaoParaAnalise(dadosSugestao) {
    const itemSugestao = {
      tipoEnvio: "sugestao",
      nome: dadosSugestao.povoAlvo || "Sugestão / Atualização",
      povoAlvo: dadosSugestao.povoAlvo || "Geral / Acervo",
      comentarioSugestao: dadosSugestao.comentarioSugestao,
      contribuinteNome: dadosSugestao.contribuinteNome,
      contribuinteVinculo: dadosSugestao.contribuinteVinculo || "Colaborador(a)",
      id: `sugestao-${Date.now()}`,
      statusAprovacao: "pendente_analise",
      dataEnvio: new Date().toLocaleDateString("pt-BR"),
    };

    const listaAtualizada = [itemSugestao, ...lerPendentesLocais()];
    gravarPendentesLocais(listaAtualizada);
    setPendentes(listaAtualizada);
  }

  function registrarNoMuralContribuintes(registroContrib, nomeContrib, vinculoContrib, instituicaoContrib) {
    const nomeLimpo = nomeContrib || "Colaborador(a) Pindorama";
    const indiceExistente = contribuintes.findIndex(
      (c) => c.nome?.toLowerCase() === nomeLimpo.toLowerCase()
    );

    let contribuintesAtualizados;
    if (indiceExistente >= 0) {
      contribuintesAtualizados = contribuintes.map((c, i) =>
        i === indiceExistente
          ? { ...c, registros: [registroContrib, ...(c.registros || [])] }
          : c
      );
    } else {
      contribuintesAtualizados = [
        {
          id: `contrib-${Date.now()}`,
          nome: nomeLimpo,
          vinculo: vinculoContrib || "Colaborador(a)",
          instituicao: instituicaoContrib || "Comunidade Pindorama",
          registros: [registroContrib],
        },
        ...contribuintes,
      ];
    }

    setContribuintes(contribuintesAtualizados);
    gravarContribuintesLocais(contribuintesAtualizados);
  }

  function aprovarRegistroPendente(itemPendente) {
    if (!modoEquipeAtivo || !itemPendente) return;

    if (itemPendente.tipoEnvio === "sugestao") {
      const alvoLower = String(itemPendente.povoAlvo || "").toLowerCase();
      const temPovoCorrespondente = etnias.some(
        (e) => String(e.nome || "").toLowerCase() === alvoLower
      );

      if (temPovoCorrespondente && itemPendente.comentarioSugestao) {
        const etniasAtualizadas = etnias.map((e) => {
          if (String(e.nome || "").toLowerCase() !== alvoLower) return e;
          const historiaAtualizada = `${e.historia}\n\nAtualização (${itemPendente.contribuinteNome}): ${itemPendente.comentarioSugestao}`;
          const itemAtualizado = { ...e, historia: historiaAtualizada };
          if (etniaSelecionada && etniaSelecionada.id === e.id) {
            setEtniaSelecionada(itemAtualizado);
          }
          return itemAtualizado;
        });
        setEtnias(etniasAtualizadas);
        gravarEtniasLocais(etniasAtualizadas);
      }

      registrarNoMuralContribuintes(
        {
          tipo: "Sugestão / Atualização",
          titulo: `${itemPendente.povoAlvo}: ${itemPendente.comentarioSugestao}`,
          data: new Date().toLocaleDateString("pt-BR"),
        },
        itemPendente.contribuinteNome,
        itemPendente.contribuinteVinculo,
        itemPendente.contribuinteInstituicao
      );

      const restantes = pendentes.filter((p) => p.id !== itemPendente.id);
      setPendentes(restantes);
      gravarPendentesLocais(restantes);
      return;
    }

    const novaEtnia = normalizarEtnia({
      ...itemPendente,
      id: Date.now(),
      statusAprovacao: "aprovado",
    });

    const novasEtnias = [novaEtnia, ...etnias];
    setEtnias(novasEtnias);
    gravarEtniasLocais(novasEtnias);

    if (
      novaEtnia.terrasIndigenas &&
      String(novaEtnia.terrasIndigenas).trim() !== "" &&
      String(novaEtnia.terrasIndigenas).trim().toLowerCase() !== "não sei"
    ) {
      const partes = String(novaEtnia.terrasIndigenas)
        .split(",")
        .map((p) => p.trim())
        .filter((p) => p && p.toLowerCase() !== "não sei");

      const novasTerrasAdicionadas = partes.map((nomeTerra, idx) => ({
        id: `terra-${Date.now()}-${idx}`,
        nome: nomeTerra,
        povo: novaEtnia.nome,
        regiao: novaEtnia.regiao,
        estado: novaEtnia.estado,
        situacao: "Aprovada pela Equipe",
        descricao: `Terra indígena vinculada ao povo ${novaEtnia.nome}.`,
        imagemUrl: novaEtnia.imagemUrl,
      }));

      const terrasAtualizadas = [...novasTerrasAdicionadas, ...terras];
      setTerras(terrasAtualizadas);
      gravarTerrasLocais(terrasAtualizadas);
    }

    registrarNoMuralContribuintes(
      {
        tipo: "Povo/Etnia",
        titulo: novaEtnia.nome,
        data: new Date().toLocaleDateString("pt-BR"),
      },
      novaEtnia.contribuinteNome,
      novaEtnia.contribuinteVinculo,
      novaEtnia.contribuinteInstituicao
    );

    const restantes = pendentes.filter((p) => p.id !== itemPendente.id);
    setPendentes(restantes);
    gravarPendentesLocais(restantes);
  }

  function rejeitarRegistroPendente(idPendente) {
    if (!modoEquipeAtivo) return;
    const restantes = pendentes.filter((p) => p.id !== idPendente);
    setPendentes(restantes);
    gravarPendentesLocais(restantes);
  }

  const etniasFiltradas = etnias.filter((etnia) => {
    const termo = busca.toLowerCase();
    const bateBusca =
      etnia.nome?.toLowerCase().includes(termo) ||
      etnia.troncoLinguistico?.toLowerCase().includes(termo) ||
      etnia.estado?.toLowerCase().includes(termo) ||
      etnia.terrasIndigenas?.toLowerCase().includes(termo);

    const bateRegiao =
      filtroRegiao === "Todas" ||
      etnia.regiao?.toLowerCase() === filtroRegiao.toLowerCase();

    return bateBusca && bateRegiao;
  });

  return (
    <div className="app-wrapper">
      <Navbar
        abaAtiva={abaAtiva}
        totalContribuintes={contribuintes.length}
        setAbaAtiva={(novaAba) => {
          setAvisoPendente(null);
          setAbaAtiva(novaAba);
        }}
      />

      {abaAtiva === "acervo" && (
        <Hero
          totalEtnias={etnias.length}
          etnias={etnias}
          onAbrirCadastro={() => {
            setAvisoPendente(null);
            setAbaAtiva("cadastrar");
          }}
        />
      )}

      <main className="container" id="explorar">
        {abaAtiva === "curadoria_equipe" && modoEquipeAtivo && (
          <section className="sobre-box">
            <span className="badge-urucum">Painel Interno da Equipe</span>
            <h2>Registros e Sugestões Pendentes ({pendentes.length})</h2>
            <p>
              Apenas registros e sugestões aprovados aqui entram no acervo público, nas terras
              indígenas e no mural de contribuintes.
            </p>

            {pendentes.length === 0 ? (
              <p>Nenhum registro aguardando aprovação no momento.</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "1.25rem" }}>
                {pendentes.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: "1.15rem",
                      borderRadius: "16px",
                      backgroundColor: "#f3ecde",
                      border: "1.5px solid #e2d7c1",
                    }}
                  >
                    <h3 style={{ margin: "0 0 0.35rem" }}>
                      {item.tipoEnvio === "sugestao"
                        ? `Sugestão / Atualização — ${item.povoAlvo || item.nome}`
                        : item.nome}
                    </h3>
                    {item.tipoEnvio === "sugestao" ? (
                      <p style={{ margin: "0 0 0.45rem" }}>
                        <strong>Comentário:</strong> {item.comentarioSugestao}
                      </p>
                    ) : (
                      <>
                        <p style={{ margin: "0 0 0.35rem" }}>
                          <strong>Região / Local:</strong> {item.regiao} • {item.estado}
                        </p>
                        <p style={{ margin: "0 0 0.35rem" }}>
                          <strong>Terras Indígenas:</strong> {item.terrasIndigenas}
                        </p>
                      </>
                    )}
                    <p style={{ margin: "0 0 0.75rem" }}>
                      <strong>Enviado por:</strong> {item.contribuinteNome}
                    </p>
                    <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="btn-primario-org"
                        onClick={() => aprovarRegistroPendente(item)}
                      >
                        Aprovar
                      </button>
                      <button
                        type="button"
                        className="btn-secundario"
                        onClick={() => rejeitarRegistroPendente(item.id)}
                      >
                        Rejeitar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn-secundario"
                onClick={() => {
                  setModoEquipeAtivo(false);
                  setAbaAtiva("acervo");
                  if (window.location.hash) {
                    window.history.replaceState(null, "", window.location.pathname + window.location.search);
                  }
                }}
              >
                Sair do modo equipe e voltar ao acervo
              </button>
            </div>
          </section>
        )}

        {abaAtiva === "acervo" && (
          <>
            <div className="painel-busca">
              <div className="busca-linha">
                <input
                  type="text"
                  className="input-busca"
                  placeholder="Pesquisar povo, língua, terra indígena ou estado..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                />
              </div>

              <div className="filtros-regiao">
                {["Todas", "Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"].map(
                  (reg) => (
                    <button
                      key={reg}
                      type="button"
                      className={
                        filtroRegiao === reg ? "chip-regiao ativo" : "chip-regiao"
                      }
                      onClick={() => setFiltroRegiao(reg)}
                    >
                      {reg}
                    </button>
                  )
                )}
              </div>
            </div>

            {etniasFiltradas.length === 0 ? (
              <div className="estado-vazio">
                <h3>Nenhum povo encontrado com esse filtro</h3>
                <p>Experimente outra região ou envie o registro de um novo povo.</p>
                <button
                  type="button"
                  className="btn-primario-org"
                  onClick={() => setAbaAtiva("cadastrar")}
                >
                  + Registrar Novo Povo
                </button>
              </div>
            ) : (
              <div className="lista-etnias">
                {etniasFiltradas.map((etnia) => (
                  <EtniaCard
                    key={etnia.id}
                    etnia={{ ...etnia, imagemUrl: resolverImagemEtnia(etnia) }}
                    onImagemErro={(e) => aplicarFallbackImagemEtnia(e, etnia)}
                    onVerDetalhes={setEtniaSelecionada}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {abaAtiva === "cadastrar" && (
          <EtniaForm
            avisoPendente={avisoPendente}
            onSalvar={enviarParaAnalise}
            onVoltarAcervo={() => {
              setAvisoPendente(null);
              setAbaAtiva("acervo");
            }}
            onCancelar={() => {
              setAvisoPendente(null);
              setAbaAtiva("acervo");
            }}
          />
        )}

        {abaAtiva === "sugestao" && (
          <SugestaoForm
            etnias={etnias}
            onEnviarSugestao={enviarSugestaoParaAnalise}
            onVoltarAcervo={() => setAbaAtiva("acervo")}
          />
        )}

        {abaAtiva === "terras" && <TerrasSection etnias={etnias} terras={terras} />}

        {abaAtiva === "glossario" && <GlossarioSection etnias={etnias} />}

        {abaAtiva === "contribuintes" && (
          <ContribuintesSection
            contribuintes={contribuintes}
            onIrParaCadastroEtnia={() => {
              setAvisoPendente(null);
              setAbaAtiva("cadastrar");
            }}
          />
        )}

        {abaAtiva === "sobre" && (
          <section className="sobre-box">
            <span className="badge-urucum">Acervo Pindorama</span>
            <h2>Por que Pindorama?</h2>
            <p>
              Na língua tupi-guarani, <strong>Pindorama</strong> significa{" "}
              <em>"Terra das Palmeiras"</em>, nome pelo qual os povos originários chamavam
              este território antes da colonização.
            </p>
            <p>
              <strong>Problema &amp; Impacto Social:</strong> Combater a desinformação e a
              invisibilidade histórica sobre a diversidade dos povos indígenas brasileiros,
              democratizando o acesso estruturado a dados sobre etnias, territórios
              demarcados e línguas nativas para{" "}
              <strong>
                estudantes universitários, pesquisadores, educadores e público adulto
              </strong>
              .
            </p>

            <div className="sobre-pilares">
              <div className="pilar-card verde">
                <h3>ODS 4 — Educação de Qualidade</h3>
                <p>
                  Acervo digital aberto sobre mais de 270 línguas indígenas, troncos
                  linguísticos, glossário vivo e história regional.
                </p>
              </div>
              <div className="pilar-card amarelo">
                <h3>ODS 10 — Redução das Desigualdades</h3>
                <p>
                  Valorização da memória, dos territórios originários e da pluralidade
                  cultural contra estereótipos históricos.
                </p>
              </div>
            </div>

            <div className="tech-area">
              <span className="tech-titulo">Arquitetura Full-Stack (3 CRUDs Relacionados):</span>
              <div className="tech-badges">
                <span>Java + Spring Boot (REST API)</span>
                <span>MySQL (Etnias, Terras &amp; Glossário)</span>
                <span>ReactJS + Vite (Componentizado)</span>
              </div>
            </div>
          </section>
        )}
      </main>

      <EtniaModal
        etnia={
          etniaSelecionada
            ? { ...etniaSelecionada, imagemUrl: resolverImagemEtnia(etniaSelecionada) }
            : null
        }
        onFechar={() => setEtniaSelecionada(null)}
        onEnviarSugestao={enviarSugestaoParaAnalise}
      />

      <Footer />
    </div>
  );
}

export default App;