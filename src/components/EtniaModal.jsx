import { useState, useEffect, useMemo } from 'react'
import { resolverImagemEtnia, aplicarFallbackImagemEtnia } from '../data/acervoFallback'
import { SugestaoForm } from './SugestaoForm'

const STORAGE_TERRAS_KEY = 'pindorama_terras_v1'

const ACERVO_COMPLEMENTAR = {
  xokleng: {
    bbox: '-49.75,-27.02,-49.45,-26.82',
    marker: '-26.9245,-49.6122',
    localReferencia: 'Vale do Itajaí • José Boiteux, Vitor Meireles e Doutor Pedrinho / SC',
    populacaoEstimada: 'Cerca de 2.300 pessoas em Santa Catarina',
    curiosidades: [
      {
        titulo: 'Autodenominação Laklãnõ',
        texto: 'Na língua xokleng, Laklãnõ significa "Povo que vive onde nasce o sol" ou "Povo do Sol", refletindo sua conexão histórica com as serras atlânticas catarinenses.',
      },
      {
        titulo: 'Cestaria e Arte Plumária',
        texto: 'Dominam técnicas tradicionais de trançado em taquara e fibras naturais, além de adornos plumários utilizados em rituais de passagem e celebrações comunitárias.',
      },
      {
        titulo: 'Ciclo do Pinhão (Zág)',
        texto: 'Historicamente, o deslocamento sazonal pelas matas de araucária acompanhava a colheita do pinhão, alimento fundamental e marcador do calendário ecológico.',
      },
      {
        titulo: 'Resistência na TI Ibirama-Laklãnõ',
        texto: 'Após décadas de conflitos com frentes colonizadoras e os impactos da Barragem Norte, os Xokleng consolidaram escolas bilíngues e centros de memória cultural.',
      },
    ],
  },
  guarani: {
    bbox: '-48.72,-27.83,-48.55,-27.71',
    marker: '-27.7689,-48.6361',
    localReferencia: 'Litoral e Encostas Atlânticas • Palhoça / SC e Sul-Sudeste',
    populacaoEstimada: 'Mais de 85.000 Guarani no Brasil',
    curiosidades: [
      {
        titulo: 'A Busca pela Yvy Marã Ey',
        texto: 'A mobilidade tradicional Guarani Mbya é orientada pela filosofia da "Terra sem Males" (Yvy Marã Ey), um espaço de plenitude espiritual, ecológica e comunitária.',
      },
      {
        titulo: 'A Opy (Casa de Reza)',
        texto: 'No coração de cada aldeia fica a Opy, espaço sagrado onde acontecem cantos, danças e aconselhamentos ao som do mbaraká (chocalho) e do takuapu (bastão de ritmo).',
      },
      {
        titulo: 'Vitalidade da Língua Materna',
        texto: 'O Guarani Mbya é a primeira língua aprendida pelas crianças nas aldeias, mantendo viva a transmissão oral de narrativas sagradas e nomes espirituais.',
      },
      {
        titulo: 'Guardiões das Sementes Tradicionais',
        texto: 'Preservam variedades ancestrais de milho (avaxi ete), batata-doce, mandioca e amendoim cultivadas em sistemas agroflorestais respeitando os ciclos da lua.',
      },
    ],
  },
  kaingang: {
    bbox: '-52.62,-26.95,-52.35,-26.75',
    marker: '-26.8542,-52.4958',
    localReferencia: 'Oeste Catarinense e Planalto Meridional • Ipuaçu / SC',
    populacaoEstimada: 'Cerca de 45.000 pessoas (um dos 5 maiores povos do Brasil)',
    curiosidades: [
      {
        titulo: 'Metades Clânicas Kamé e Kairu',
        texto: 'Toda a sociedade e os seres da natureza são organizados em duas metades complementares: Kamé (associado ao sol e aos traços retos) e Kairu (associado à lua e aos círculos).',
      },
      {
        titulo: 'Grafismos Corporais e Taquara',
        texto: 'Os grafismos pintados com jenipapo e urucum identificam o clã de cada pessoa e também são reproduzidos no trançado de cestos de taquara tingida.',
      },
      {
        titulo: 'Presença em Quatro Estados',
        texto: 'Os Kaingang habitam mais de 30 Terras Indígenas distribuídas entre São Paulo, Paraná, Santa Catarina e Rio Grande do Sul.',
      },
      {
        titulo: 'O Ritual do Kikikoi',
        texto: 'Cerimônia tradicional de culto aos ancestrais que reúne comunidades inteiras em torno de fogueiras, cantos e danças conduzidas pelos rezadores.',
      },
    ],
  },
  yanomami: {
    bbox: '-64.50,1.50,-61.80,3.90',
    marker: '2.8235,-63.2514',
    localReferencia: 'Floresta Amazônica • Roraima e Amazonas',
    populacaoEstimada: 'Cerca de 31.000 pessoas no Brasil',
    curiosidades: [
      {
        titulo: 'O Shabono (Casa Coletiva)',
        texto: 'As comunidades vivem em grandes construções circulares abertas ao centro chamadas Shabono, feitas com madeira e palha da floresta, onde cada família mantém seu próprio fogo.',
      },
      {
        titulo: 'A Cosmologia da Urihi',
        texto: 'Para os Yanomami, a floresta (Urihi) não é um recurso inerte, mas uma entidade viva habitada pelos xapiri (espíritos da natureza) com os quais os xamãs dialogam.',
      },
      {
        titulo: 'Maior Território Indígena do Brasil',
        texto: 'Com mais de 9,6 milhões de hectares, a Terra Indígena Yanomami é vital para a regulação climática e a biodiversidade da Amazônia.',
      },
      {
        titulo: 'Diplomacia Florestal Contemporânea',
        texto: 'Lideranças Yanomami tornaram-se referência internacional na defesa dos direitos humanos, da saúde indígena e da proteção ambiental contra o garimpo ilegal.',
      },
    ],
  },
  pataxo: {
    bbox: '-39.28,-17.02,-39.02,-16.75',
    marker: '-16.8764,-39.1381',
    localReferencia: 'Costa do Descobrimento • Porto Seguro e Prado / BA',
    populacaoEstimada: 'Cerca de 13.500 pessoas (Bahia e Minas Gerais)',
    curiosidades: [
      {
        titulo: 'Retomada da Língua Patxôhã',
        texto: 'Por meio de pesquisa com anciãos e registros históricos, professores e lideranças Pataxó revitalizaram o Patxôhã ("linguagem de guerreiro"), hoje ensinado nas escolas indígenas.',
      },
      {
        titulo: 'O Ritual do Awê',
        texto: 'O Awê é a principal expressão coletiva de canto, dança circular e celebração espiritual Pataxó, fortalecendo os laços comunitários e a memória ancestral.',
      },
      {
        titulo: 'Arte em Madeira e Biojoias',
        texto: 'São reconhecidos nacionalmente pela escultura em madeiras de manejo sustentável e biojoias produzidas com sementes nativas da Mata Atlântica.',
      },
      {
        titulo: 'Protagonismo no Monte Pascoal',
        texto: 'Na região de Porto Seguro e na Reserva da Jaqueira, os Pataxó desenvolvem projetos de preservação ambiental e educação intercultural visitados por estudantes do mundo inteiro.',
      },
    ],
  },
}

function obterDadosComplementares(etnia) {
  const nomeNorm = (etnia?.nome || '').toLowerCase()
  const popCadastrada =
    etnia?.populacaoEstimada &&
    String(etnia.populacaoEstimada).trim() !== '' &&
    String(etnia.populacaoEstimada).trim().toLowerCase() !== 'não sei'
      ? etnia.populacaoEstimada
      : null

  if (nomeNorm.includes('xokleng') || nomeNorm.includes('laklãnõ')) {
    return {
      ...ACERVO_COMPLEMENTAR.xokleng,
      populacaoEstimada: popCadastrada || ACERVO_COMPLEMENTAR.xokleng.populacaoEstimada,
    }
  }
  if (nomeNorm.includes('guarani')) {
    return {
      ...ACERVO_COMPLEMENTAR.guarani,
      populacaoEstimada: popCadastrada || ACERVO_COMPLEMENTAR.guarani.populacaoEstimada,
    }
  }
  if (nomeNorm.includes('kaingang')) {
    return {
      ...ACERVO_COMPLEMENTAR.kaingang,
      populacaoEstimada: popCadastrada || ACERVO_COMPLEMENTAR.kaingang.populacaoEstimada,
    }
  }
  if (nomeNorm.includes('yanomami')) {
    return {
      ...ACERVO_COMPLEMENTAR.yanomami,
      populacaoEstimada: popCadastrada || ACERVO_COMPLEMENTAR.yanomami.populacaoEstimada,
    }
  }
  if (nomeNorm.includes('patax')) {
    return {
      ...ACERVO_COMPLEMENTAR.pataxo,
      populacaoEstimada: popCadastrada || ACERVO_COMPLEMENTAR.pataxo.populacaoEstimada,
    }
  }

  return {
    bbox: '-58.0,-25.0,-42.0,-8.0',
    marker: '-14.2350,-51.9253',
    localReferencia: `${etnia?.regiao || 'Brasil'} • ${etnia?.estado || 'Território Originário'}`,
    populacaoEstimada: popCadastrada || 'População não informada',
    curiosidades: [
      {
        titulo: 'Patrimônio Cultural Vivo',
        texto: `O povo ${etnia?.nome} integra a sociodiversidade originária do Brasil, preservando saberes próprios ligados ao território em ${etnia?.estado}.`,
      },
      {
        titulo: 'Diversidade Linguística',
        texto: `Pertencente ao tronco ${etnia?.troncoLinguistico}, sua língua carrega formas únicas de nomear a natureza, o parentesco e a memória coletiva.`,
      },
    ],
  }
}

function lerTerrasLocaisModal() {
  try {
    const raw = localStorage.getItem(STORAGE_TERRAS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function EtniaModal({ etnia, onFechar, onEnviarSugestao }) {
  const [terrasBanco, setTerrasBanco] = useState([])
  const [glossarioRelacionado, setGlossarioRelacionado] = useState([])

  useEffect(() => {
    if (!etnia) return

    document.body.style.overflow = 'hidden'

    const apiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
    if (apiUrl) {
      fetch(`${apiUrl}/terras`)
        .then((res) => (res.ok ? res.json() : []))
        .then((dados) => {
          if (Array.isArray(dados)) {
            setTerrasBanco(dados.filter((t) => t.etnia?.id === etnia.id || t.etniaId === etnia.id))
          }
        })
        .catch(() => setTerrasBanco([]))

      fetch(`${apiUrl}/glossario`)
        .then((res) => (res.ok ? res.json() : []))
        .then((dados) => {
          if (Array.isArray(dados)) {
            setGlossarioRelacionado(dados.filter((g) => g.etnia?.id === etnia.id || g.etniaId === etnia.id))
          }
        })
        .catch(() => setGlossarioRelacionado([]))
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [etnia])

  const terrasRelacionadas = useMemo(() => {
    if (!etnia) return []
    const itens = []
    const vistos = new Set()

    const adicionar = (nomeTerra, municipioEstado, situacaoJuridica, areaHectares) => {
      const limpo = String(nomeTerra || '').trim()
      if (!limpo || limpo.toLowerCase() === 'não sei') return
      const chave = limpo.toLowerCase()
      if (vistos.has(chave)) return
      vistos.add(chave)

      itens.push({
        id: `terra-modal-${chave}`,
        nome: limpo,
        municipioEstado: municipioEstado || etnia.estado || 'Brasil',
        situacaoJuridica: situacaoJuridica || 'Registrada no Acervo',
        areaHectares: areaHectares || '',
      })
    }

    if (
      etnia.terrasIndigenas &&
      String(etnia.terrasIndigenas).trim() !== '' &&
      String(etnia.terrasIndigenas).trim().toLowerCase() !== 'não sei'
    ) {
      const partes = String(etnia.terrasIndigenas)
        .split(',')
        .map((p) => p.trim())
        .filter((p) => p && p.toLowerCase() !== 'não sei')
      for (const parte of partes) {
        adicionar(parte, etnia.estado, 'Vinculada ao Povo')
      }
    }

    const locais = lerTerrasLocaisModal()
    for (const t of locais) {
      const mesmoPovo =
        String(t?.povo || '').toLowerCase() === String(etnia.nome || '').toLowerCase()
      const jaCitada =
        etnia.terrasIndigenas &&
        String(etnia.terrasIndigenas).toLowerCase().includes(String(t?.nome || '').toLowerCase())
      if (mesmoPovo || jaCitada) {
        adicionar(
          t.nome,
          t.municipioEstado || t.estado || etnia.estado,
          t.statusDemarcacao || t.situacao || 'Registrada no Acervo',
          t.areaHectares
        )
      }
    }

    for (const t of terrasBanco) {
      adicionar(
        t.nome,
        t.municipioEstado || t.estado || etnia.estado,
        t.statusDemarcacao || t.situacaoJuridica || 'Registrada no Acervo',
        t.areaHectares
      )
    }

    return itens
  }, [etnia, terrasBanco])

  if (!etnia) return null

  const infoExtra = obterDadosComplementares(etnia)
  const srcCapa = resolverImagemEtnia(etnia)
  const buscaMapa = encodeURIComponent(
    terrasRelacionadas[0]?.nome
      ? `${terrasRelacionadas[0].nome}, ${etnia.estado}, Brasil`
      : `${etnia.estado}, Brasil`
  )

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#faf6ee',
        overflowY: 'auto',
        color: '#162a1e',
      }}
    >
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          backgroundColor: 'rgba(22, 42, 30, 0.96)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(229, 169, 59, 0.25)',
          padding: '0.9rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <button
          type="button"
          onClick={onFechar}
          style={{
            background: '#d8643a',
            color: '#ffffff',
            border: 'none',
            padding: '0.55rem 1.2rem',
            borderRadius: '999px',
            fontWeight: 600,
            fontSize: '0.9rem',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
          ← Voltar ao acervo
        </button>

        <span
          style={{
            color: '#efe5ce',
            fontSize: '0.88rem',
            fontWeight: 500,
            opacity: 0.9,
          }}
        >
          Dossiê Cultural • <strong>{etnia.nome}</strong>
        </span>
      </header>

      <section
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '480px',
          backgroundColor: '#162a1e',
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden',
        }}
      >
        {srcCapa && (
          <img
            src={srcCapa}
            alt={etnia.nome}
            onError={(e) => aplicarFallbackImagemEtnia(e, etnia)}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 25%',
            }}
          />
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, rgba(13, 26, 18, 0.98) 0%, rgba(13, 26, 18, 0.72) 52%, rgba(13, 26, 18, 0.2) 100%)',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: '1180px',
            width: '100%',
            margin: '0 auto',
            padding: '3rem 2rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
            <span
              style={{
                background: 'rgba(229, 169, 59, 0.25)',
                border: '1px solid rgba(229, 169, 59, 0.55)',
                color: '#f7d082',
                padding: '0.35rem 0.95rem',
                borderRadius: '999px',
                fontSize: '0.85rem',
                fontWeight: 600,
              }}
            >
              Região {etnia.regiao} • {etnia.estado}
            </span>
            <span
              style={{
                background: 'rgba(250, 246, 238, 0.16)',
                border: '1px solid rgba(250, 246, 238, 0.3)',
                color: '#faf6ee',
                padding: '0.35rem 0.95rem',
                borderRadius: '999px',
                fontSize: '0.85rem',
              }}
            >
              Tronco Linguístico: <strong>{etnia.troncoLinguistico}</strong>
            </span>
            <span
              style={{
                background: 'rgba(216, 100, 58, 0.28)',
                border: '1px solid rgba(216, 100, 58, 0.55)',
                color: '#ffd6c7',
                padding: '0.35rem 0.95rem',
                borderRadius: '999px',
                fontSize: '0.85rem',
              }}
            >
              {infoExtra.populacaoEstimada}
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
              color: '#faf6ee',
              margin: '0 0 0.75rem 0',
              lineHeight: 1.1,
            }}
          >
            {etnia.nome}
          </h1>

          {etnia.cultura && (
            <p
              style={{
                fontSize: '1.12rem',
                color: '#e5a93b',
                maxWidth: '820px',
                margin: 0,
                fontWeight: 500,
                lineHeight: 1.55,
              }}
            >
              {etnia.cultura}
            </p>
          )}
        </div>
      </section>

      <main
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '2.75rem 2rem 4.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '2.5rem',
          alignItems: 'start',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
          <section
            style={{
              background: '#ffffff',
              padding: '2rem',
              borderRadius: '20px',
              border: '1px solid rgba(22, 42, 30, 0.1)',
              boxShadow: '0 10px 26px rgba(22, 42, 30, 0.05)',
            }}
          >
            <span
              style={{
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#d8643a',
              }}
            >
              Memória &amp; Trajetória
            </span>
            <h2 style={{ fontSize: '1.65rem', margin: '0.35rem 0 1rem', color: '#162a1e' }}>
              História e Identidade
            </h2>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.85, color: '#2b3f33', margin: 0 }}>
              {etnia.historia}
            </p>
          </section>

          <section>
            <span
              style={{
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#d8643a',
              }}
            >
              Enciclopédia Cultural
            </span>
            <h2 style={{ fontSize: '1.65rem', margin: '0.35rem 0 1.1rem', color: '#162a1e' }}>
              Curiosidades &amp; Saberes Tradicionais
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {infoExtra.curiosidades.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#ffffff',
                    padding: '1.4rem 1.6rem',
                    borderRadius: '16px',
                    borderLeft: '4px solid #e5a93b',
                    boxShadow: '0 6px 18px rgba(22, 42, 30, 0.04)',
                  }}
                >
                  <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.1rem', color: '#162a1e' }}>
                    0{idx + 1}. {item.titulo}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.65, color: '#384a3e' }}>
                    {item.texto}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            style={{
              background: '#162a1e',
              color: '#faf6ee',
              padding: '2rem',
              borderRadius: '20px',
            }}
          >
            <span
              style={{
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#e5a93b',
              }}
            >
              Língua Viva • Tronco {etnia.troncoLinguistico}
            </span>
            <h2 style={{ fontSize: '1.55rem', margin: '0.35rem 0 1.1rem', color: '#faf6ee' }}>
              Glossário &amp; Expressões Originárias ({glossarioRelacionado.length})
            </h2>

            {glossarioRelacionado.length === 0 ? (
              <p style={{ color: 'rgba(250, 246, 238, 0.72)', fontStyle: 'italic', margin: 0 }}>
                Nenhuma expressão cadastrada na aba Glossário para este povo ainda.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {glossarioRelacionado.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      background: 'rgba(250, 246, 238, 0.08)',
                      border: '1px solid rgba(250, 246, 238, 0.14)',
                      padding: '1.1rem 1.25rem',
                      borderRadius: '14px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.35rem' }}>
                      <strong style={{ fontSize: '1.15rem', color: '#f7d082' }}>{item.palavra}</strong>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          background: 'rgba(216, 100, 58, 0.35)',
                          padding: '0.18rem 0.65rem',
                          borderRadius: '999px',
                        }}
                      >
                        {item.lingua}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.6, color: 'rgba(250, 246, 238, 0.92)' }}>
                      {item.significado}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid rgba(22, 42, 30, 0.1)',
              boxShadow: '0 10px 26px rgba(22, 42, 30, 0.06)',
            }}
          >
            <div style={{ padding: '1.4rem 1.6rem 1rem' }}>
              <span
                style={{
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#d8643a',
                }}
              >
                Geografia &amp; Presença
              </span>
              <h3 style={{ margin: '0.25rem 0 0.2rem', fontSize: '1.35rem', color: '#162a1e' }}>
                Localização Territorial
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: '#526358' }}>
                {infoExtra.localReferencia}
              </p>
            </div>

            <div style={{ width: '100%', height: '320px', background: '#e8e2d5' }}>
              <iframe
                title={`Mapa de localização ${etnia.nome}`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${infoExtra.bbox}&layer=mapnik&marker=${infoExtra.marker}`}
              />
            </div>

            <div
              style={{
                padding: '0.85rem 1.6rem',
                background: '#f5efe2',
                fontSize: '0.82rem',
                color: '#3d4f43',
              }}
            >
              <a href={`https://www.google.com/maps/search/?api=1&query=${buscaMapa}`} target="_blank" rel="noreferrer" style={{ color: '#d8643a', fontWeight: 700, textDecoration: 'none' }}>Abrir localização completa no Google Maps ↗</a>
            </div>
          </div>

          <div
            style={{
              background: '#ffffff',
              padding: '1.75rem',
              borderRadius: '20px',
              border: '1px solid rgba(22, 42, 30, 0.1)',
              boxShadow: '0 10px 26px rgba(22, 42, 30, 0.05)',
            }}
          >
            <span
              style={{
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#d8643a',
              }}
            >
              Territórios Demarcados
            </span>
            <h3 style={{ margin: '0.25rem 0 1rem', fontSize: '1.35rem', color: '#162a1e' }}>
              Terras Indígenas ({terrasRelacionadas.length})
            </h3>

            {terrasRelacionadas.length === 0 ? (
              <p style={{ fontSize: '0.9rem', color: '#5c6b61', fontStyle: 'italic', margin: 0 }}>
                Nenhuma Terra Indígena cadastrada para este povo ainda.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {terrasRelacionadas.map((terra) => (
                  <div
                    key={terra.id}
                    style={{
                      background: '#faf6ee',
                      border: '1px solid rgba(22, 42, 30, 0.1)',
                      borderLeft: '4px solid #d8643a',
                      padding: '1rem 1.15rem',
                      borderRadius: '12px',
                    }}
                  >
                    <strong style={{ display: 'block', fontSize: '1.05rem', color: '#162a1e', marginBottom: '0.25rem' }}>
                      {terra.nome}
                    </strong>
                    <div style={{ fontSize: '0.88rem', color: '#384a3e', marginBottom: '0.45rem' }}>
                      {terra.municipioEstado}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      <span
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          background: '#e5efe8',
                          color: '#162a1e',
                          padding: '0.2rem 0.65rem',
                          borderRadius: '999px',
                        }}
                      >
                        {terra.situacaoJuridica}
                      </span>
                      {terra.areaHectares && (
                        <span
                          style={{
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            background: '#efe5ce',
                            color: '#5a4318',
                            padding: '0.2rem 0.65rem',
                            borderRadius: '999px',
                          }}
                        >
                          Área: {terra.areaHectares}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {onEnviarSugestao && (
            <SugestaoForm
              compacto
              povoFixo={etnia.nome}
              tituloBloco={`Sugestão sobre ${etnia.nome}`}
              subtituloBloco="Deixe seu nome e um comentário com sugestão ou atualização para este dossiê. O envio não aparece instantaneamente: um membro da equipe do site irá analisar e aprovar o registro."
              onEnviarSugestao={onEnviarSugestao}
            />
          )}
        </aside>
      </main>
    </div>
  )
}