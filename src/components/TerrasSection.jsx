import { useState, useEffect, useMemo } from 'react'
import { TERRAS_FALLBACK } from '../data/acervoFallback'

const STORAGE_TERRAS_KEY = 'pindorama_terras_v1'

const LEIS_PROTECAO = [
  {
    sigla: 'CF/88 • Artigos 231 e 232',
    titulo: 'Direitos Originários e Inalienabilidade',
    descricao:
      'A Constituição Federal reconhece aos povos indígenas sua organização social, costumes, línguas e os direitos originários sobre as terras que tradicionalmente ocupam. São bens da União, inalienáveis e indisponíveis, com usufruto exclusivo das riquezas do solo, rios e lagos.',
  },
  {
    sigla: 'CF/88 • Art. 231, §§ 5º e 6º',
    titulo: 'Vedação de Remoção e Nulidade de Atos',
    descricao:
      'É proibida a remoção dos grupos indígenas de suas terras. São nulos e extintos, não produzindo efeitos jurídicos, quaisquer atos que tenham por objeto a ocupação, o domínio ou a posse dessas áreas por terceiros.',
  },
  {
    sigla: 'Lei 6.001/73 & Lei 9.605/98',
    titulo: 'Proteção Territorial e Crimes Ambientais',
    descricao:
      'O Estatuto do Índio e a Lei de Crimes Ambientais tipificam como crime federal a invasão territorial, o garimpo ilegal, o desmatamento não autorizado e qualquer exploração sem consentimento expresso da comunidade e dos órgãos competentes.',
  },
  {
    sigla: 'Convenção 169 da OIT',
    titulo: 'Consulta Livre, Prévia e Informada',
    descricao:
      'Ratificada pelo Brasil (Decreto nº 10.088/2019), assegura o direito fundamental de consulta prévia, livre e informada aos povos originários antes de qualquer obra, projeto ou medida que afete seus territórios ou modos de vida.',
  },
]

function lerTerrasSalvas() {
  try {
    const raw = localStorage.getItem(STORAGE_TERRAS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function TerrasSection({ etnias = [], terras = [] }) {
  const [terrasBanco, setTerrasBanco] = useState([])
  const [filtroPovo, setFiltroPovo] = useState('TODOS')
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const locais = terras.length > 0 ? terras : lerTerrasSalvas()
    const baseInicial = locais.length > 0 ? locais : TERRAS_FALLBACK
    setTerrasBanco(baseInicial)

    const apiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
    if (!apiUrl) return

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 2000)

    fetch(`${apiUrl}/terras`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : []))
      .then((dados) => {
        clearTimeout(timer)
        if (Array.isArray(dados) && dados.length > 0) {
          setTerrasBanco(dados)
        }
      })
      .catch(() => {
        clearTimeout(timer)
      })

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [terras])

  const listaTerras = useMemo(() => {
    const mapaEtnias = new Map(etnias.map((e) => [e.id, e]))
    const combinadas = []
    const vistas = new Set()

    const adicionarTerra = (item, povoFallback = '', estadoFallback = '', regiaoFallback = '') => {
      const nomeOriginal = String(item?.nome || '').trim()
      if (!nomeOriginal || nomeOriginal.toLowerCase() === 'não sei') return

      const chave = nomeOriginal.toLowerCase()
      if (vistas.has(chave)) return
      vistas.add(chave)

      const povoObj = item?.etnia || mapaEtnias.get(item?.etniaId) || {}
      const povoNome =
        item?.povo || povoObj?.nome || povoFallback || 'Povo Originário'

      combinadas.push({
        id: item?.id || `terra-${chave}`,
        nome: nomeOriginal,
        nomeLimpo: nomeOriginal.replace(/^TI\s+/i, '').trim() || nomeOriginal,
        povoNome,
        regiao: item?.regiao || povoObj?.regiao || regiaoFallback || '',
        municipioEstado:
          item?.municipioEstado ||
          item?.estado ||
          povoObj?.estado ||
          estadoFallback ||
          'Não sei',
        statusDemarcacao:
          item?.statusDemarcacao || item?.situacao || 'Registrada no Acervo',
        areaHectares: item?.areaHectares || '',
        descricao: item?.descricao || '',
      })
    }

    const locaisAtuais = terras.length > 0 ? terras : lerTerrasSalvas()
    for (const t of locaisAtuais) {
      adicionarTerra(t)
    }

    for (const t of terrasBanco) {
      adicionarTerra(t)
    }

    for (const t of TERRAS_FALLBACK) {
      adicionarTerra(t)
    }

    for (const etnia of etnias) {
      if (
        etnia?.terrasIndigenas &&
        String(etnia.terrasIndigenas).trim() !== '' &&
        String(etnia.terrasIndigenas).trim().toLowerCase() !== 'não sei'
      ) {
        const partes = String(etnia.terrasIndigenas)
          .split(',')
          .map((p) => p.trim())
          .filter((p) => p && p.toLowerCase() !== 'não sei')

        for (const parte of partes) {
          adicionarTerra(
            { nome: parte },
            etnia.nome,
            etnia.estado,
            etnia.regiao
          )
        }
      }
    }

    return combinadas
  }, [terrasBanco, terras, etnias])

  const povosFiltro = useMemo(() => {
    const nomes = new Set(listaTerras.map((t) => t.povoNome))
    return ['TODOS', ...Array.from(nomes)]
  }, [listaTerras])

  const terrasFiltradas = useMemo(() => {
    if (filtroPovo === 'TODOS') return listaTerras
    return listaTerras.filter((t) => t.povoNome === filtroPovo)
  }, [listaTerras, filtroPovo])

  return (
    <section
      style={{
        maxWidth: '1120px',
        margin: '0 auto',
        padding: isMobile ? '1.5rem 1rem 4rem' : '2.5rem 1.5rem 5rem',
      }}
    >
      <div
        style={{
          background: '#162a1e',
          color: '#faf6ee',
          borderRadius: isMobile ? '18px' : '24px',
          padding: isMobile ? '1.5rem 1.25rem' : '2.25rem 2.5rem',
          marginBottom: '1.5rem',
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
          Soberania Territorial &amp; Preservação • {listaTerras.length} territórios catalogados
        </span>
        <h1
          style={{
            fontSize: isMobile ? '1.6rem' : '2.1rem',
            margin: '0.4rem 0 0.65rem',
            color: '#faf6ee',
          }}
        >
          Terras Indígenas &amp; Marco Legal de Proteção
        </h1>
        <p style={{ margin: 0, color: 'rgba(250, 246, 238, 0.88)', lineHeight: 1.65 }}>
          Terras indígenas não são apenas áreas ambientais: são espaços sagrados de memória,
          sustento e continuidade cultural protegidos pela Constituição Brasileira e por tratados
          internacionais.
        </p>
      </div>

      <div
        style={{
          background: '#fdf3e7',
          borderLeft: '5px solid #d8643a',
          borderRadius: '14px',
          padding: isMobile ? '1.1rem 1.15rem' : '1.3rem 1.6rem',
          marginBottom: '2.25rem',
          color: '#3d2516',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: isMobile ? 'flex-start' : 'center',
          gap: '1rem',
        }}
      >
        <div>
          <strong
            style={{
              display: 'block',
              fontSize: '1rem',
              marginBottom: '0.35rem',
              color: '#b8431c',
            }}
          >
            Aviso Legal sobre Acesso e Visitação
          </strong>
          <p style={{ margin: 0, fontSize: '0.94rem', lineHeight: 1.6 }}>
            As localizações apresentadas nesta plataforma têm caráter exclusivamente educativo e
            cartográfico. O ingresso em Terras Indígenas por pessoas não indígenas é regulamentado
            por lei e depende de <strong>autorização prévia da FUNAI</strong> e do{' '}
            <strong>consentimento expresso das lideranças da comunidade</strong>.
          </p>
        </div>

        <a
          href="#legislacao-indigena"
          style={{
            flexShrink: 0,
            background: '#d8643a',
            color: '#ffffff',
            textDecoration: 'none',
            padding: '0.55rem 1.05rem',
            borderRadius: '999px',
            fontSize: '0.84rem',
            fontWeight: 700,
          }}
        >
          Ver leis de proteção ↓
        </a>
      </div>

      <div style={{ marginBottom: '3.25rem' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: isMobile ? 'flex-start' : 'center',
            gap: '0.85rem',
            marginBottom: '1.25rem',
          }}
        >
          <h2 style={{ margin: 0, fontSize: isMobile ? '1.35rem' : '1.6rem', color: '#162a1e' }}>
            Territórios Catalogados ({terrasFiltradas.length})
          </h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {povosFiltro.map((povo) => {
              const ativo = filtroPovo === povo
              return (
                <button
                  key={povo}
                  type="button"
                  onClick={() => setFiltroPovo(povo)}
                  style={{
                    background: ativo ? '#162a1e' : '#efe7d6',
                    color: ativo ? '#faf6ee' : '#162a1e',
                    border: 'none',
                    padding: '0.42rem 0.9rem',
                    borderRadius: '999px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {povo === 'TODOS' ? 'Todos os Povos' : povo}
                </button>
              )
            })}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.2rem',
          }}
        >
          {terrasFiltradas.map((terra) => {
            const queryMapa = encodeURIComponent(
              `${terra.nomeLimpo} ${terra.municipioEstado || ''}`
            )
            return (
              <article
                key={terra.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '18px',
                  padding: '1.4rem',
                  border: '1px solid rgba(22, 42, 30, 0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.85rem',
                }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      background: '#efe4cc',
                      color: '#7c510d',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.65rem',
                      borderRadius: '999px',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {terra.povoNome}
                  </span>

                  <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.22rem', color: '#162a1e' }}>
                    {terra.nomeLimpo}
                  </h3>

                  <p style={{ margin: '0 0 0.75rem', fontSize: '0.92rem', color: '#4d5e53' }}>
                    {terra.municipioEstado}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {terra.statusDemarcacao && (
                      <span
                        style={{
                          background: '#e3f1e8',
                          color: '#1b5e36',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          padding: '0.24rem 0.65rem',
                          borderRadius: '999px',
                        }}
                      >
                        {terra.statusDemarcacao}
                      </span>
                    )}
                    {terra.areaHectares && (
                      <span
                        style={{
                          background: '#f5efe2',
                          color: '#6b4d16',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          padding: '0.24rem 0.65rem',
                          borderRadius: '999px',
                        }}
                      >
                        Área: {Number(terra.areaHectares).toLocaleString('pt-BR')} ha
                      </span>
                    )}
                  </div>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${queryMapa}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: '#d8643a',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    textDecoration: 'none',
                    marginTop: '0.25rem',
                  }}
                >
                  Consultar região no mapa ↗
                </a>
              </article>
            )
          })}
        </div>
      </div>

      <div id="legislacao-indigena" style={{ scrollMarginTop: '2rem' }}>
        <h2
          style={{
            fontSize: isMobile ? '1.35rem' : '1.6rem',
            color: '#162a1e',
            marginBottom: '1rem',
          }}
        >
          Legislação que Garante e Protege os Povos Originários
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '1.15rem',
          }}
        >
          {LEIS_PROTECAO.map((lei) => (
            <article
              key={lei.sigla}
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: isMobile ? '1.25rem' : '1.5rem',
                border: '1px solid rgba(22, 42, 30, 0.12)',
                borderTop: '4px solid #162a1e',
                boxShadow: '0 6px 18px rgba(22, 42, 30, 0.04)',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  background: '#e5efe8',
                  color: '#162a1e',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  padding: '0.22rem 0.7rem',
                  borderRadius: '999px',
                  marginBottom: '0.55rem',
                }}
              >
                {lei.sigla}
              </span>
              <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.12rem', color: '#162a1e' }}>
                {lei.titulo}
              </h3>
              <p style={{ margin: 0, fontSize: '0.93rem', lineHeight: 1.62, color: '#2b3f33' }}>
                {lei.descricao}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}