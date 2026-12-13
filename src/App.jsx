import { useState, useEffect } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { EtniaCard } from './components/EtniaCard'
import { EtniaForm } from './components/EtniaForm'
import { EtniaModal } from './components/EtniaModal'
import { TerrasSection } from './components/TerrasSection'
import { GlossarioSection } from './components/GlossarioSection'
import { Footer } from './components/Footer'
import { ETNIAS_FALLBACK } from './data/acervoFallback'

const STORAGE_ETNIAS_KEY = 'pindorama_etnias_v1'

function lerEtniasLocais() {
  try {
    const raw = localStorage.getItem(STORAGE_ETNIAS_KEY)
    if (!raw) return ETNIAS_FALLBACK
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : ETNIAS_FALLBACK
  } catch {
    return ETNIAS_FALLBACK
  }
}

function gravarEtniasLocais(lista) {
  try {
    localStorage.setItem(STORAGE_ETNIAS_KEY, JSON.stringify(lista))
  } catch {}
}

function App() {
  const [etnias, setEtnias] = useState(() => lerEtniasLocais())
  const [abaAtiva, setAbaAtiva] = useState('acervo')
  const [busca, setBusca] = useState('')
  const [filtroRegiao, setFiltroRegiao] = useState('Todas')
  const [etniaSelecionada, setEtniaSelecionada] = useState(null)
  const [etniaEditando, setEtniaEditando] = useState(null)

  useEffect(() => {
    fetch('http://localhost:8080/etnias')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((dados) => {
        if (Array.isArray(dados) && dados.length > 0) {
          setEtnias(dados)
          gravarEtniasLocais(dados)
        }
      })
      .catch(() => {
        setEtnias(lerEtniasLocais())
      })
  }, [])

  function concluirSalvarLocal(dadosEtnia, isEdicao) {
    let novaLista
    if (isEdicao) {
      novaLista = etnias.map((e) => (e.id === dadosEtnia.id ? dadosEtnia : e))
    } else {
      const novoItem = { ...dadosEtnia, id: dadosEtnia.id || Date.now() }
      novaLista = [...etnias, novoItem]
    }
    setEtnias(novaLista)
    gravarEtniasLocais(novaLista)
    setEtniaEditando(null)
    setAbaAtiva('acervo')
  }

  function salvarEtnia(dadosEtnia) {
    const isEdicao = Boolean(dadosEtnia.id)
    const url = isEdicao
      ? `http://localhost:8080/etnias/${dadosEtnia.id}`
      : 'http://localhost:8080/etnias'
    const metodo = isEdicao ? 'PUT' : 'POST'

    fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dadosEtnia)
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((etniaSalva) => {
        concluirSalvarLocal(etniaSalva, isEdicao)
      })
      .catch(() => {
        concluirSalvarLocal(dadosEtnia, isEdicao)
      })
  }

  function iniciarEdicaoEtnia(etnia) {
    setEtniaEditando(etnia)
    setAbaAtiva('cadastrar')
  }

  function concluirExclusaoLocal(id) {
    const novaLista = etnias.filter((etnia) => etnia.id !== id)
    setEtnias(novaLista)
    gravarEtniasLocais(novaLista)
    if (etniaSelecionada && etniaSelecionada.id === id) {
      setEtniaSelecionada(null)
    }
  }

  function excluirEtnia(id) {
    fetch('http://localhost:8080/etnias/' + id, {
      method: 'DELETE'
    })
      .then((res) => (res.ok ? res : Promise.reject()))
      .then(() => concluirExclusaoLocal(id))
      .catch(() => concluirExclusaoLocal(id))
  }

  const etniasFiltradas = etnias.filter((etnia) => {
    const termo = busca.toLowerCase()
    const bateBusca =
      etnia.nome?.toLowerCase().includes(termo) ||
      etnia.troncoLinguistico?.toLowerCase().includes(termo) ||
      etnia.estado?.toLowerCase().includes(termo)

    const bateRegiao =
      filtroRegiao === 'Todas' ||
      etnia.regiao?.toLowerCase() === filtroRegiao.toLowerCase()

    return bateBusca && bateRegiao
  })

  return (
    <div className="app-wrapper">
      <Navbar
        abaAtiva={abaAtiva}
        setAbaAtiva={(novaAba) => {
          setEtniaEditando(null)
          setAbaAtiva(novaAba)
        }}
      />

      {abaAtiva === 'acervo' && (
        <Hero
          totalEtnias={etnias.length}
          onAbrirCadastro={() => {
            setEtniaEditando(null)
            setAbaAtiva('cadastrar')
          }}
        />
      )}

      <main className="container" id="explorar">
        {abaAtiva === 'acervo' && (
          <>
            <div className="painel-busca">
              <div className="busca-linha">
                <input
                  type="text"
                  className="input-busca"
                  placeholder="Pesquisar povo, língua ou estado..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                />
              </div>

              <div className="filtros-regiao">
                {['Todas', 'Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'].map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    className={filtroRegiao === reg ? 'chip-regiao ativo' : 'chip-regiao'}
                    onClick={() => setFiltroRegiao(reg)}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>

            {etniasFiltradas.length === 0 ? (
              <div className="estado-vazio">
                <h3>Nenhum povo encontrado com esse filtro</h3>
                <p>Experimente outra região ou cadastre uma nova etnia no acervo.</p>
                <button
                  type="button"
                  className="btn-primario-org"
                  onClick={() => setAbaAtiva('cadastrar')}
                >
                  + Cadastrar Nova Etnia
                </button>
              </div>
            ) : (
              <div className="lista-etnias">
                {etniasFiltradas.map((etnia) => (
                  <EtniaCard
                    key={etnia.id}
                    etnia={etnia}
                    onEditar={iniciarEdicaoEtnia}
                    onExcluir={excluirEtnia}
                    onVerDetalhes={setEtniaSelecionada}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {abaAtiva === 'cadastrar' && (
          <EtniaForm
            etniaEditando={etniaEditando}
            onSalvar={salvarEtnia}
            onCancelar={() => {
              setEtniaEditando(null)
              setAbaAtiva('acervo')
            }}
          />
        )}

        {abaAtiva === 'terras' && <TerrasSection etnias={etnias} />}

        {abaAtiva === 'glossario' && <GlossarioSection etnias={etnias} />}

        {abaAtiva === 'sobre' && (
          <section className="sobre-box">
            <span className="badge-urucum">Projeto Final • Programa Transforma Futuros</span>
            <h2>Por que Pindorama?</h2>
            <p>
              Na língua tupi-guarani, <strong>Pindorama</strong> significa <em>"Terra das Palmeiras"</em>, nome pelo qual os povos originários chamavam este território antes da colonização.
            </p>
            <p>
              <strong>Problema &amp; Impacto Social:</strong> Combater a desinformação e a invisibilidade histórica sobre a diversidade dos povos indígenas brasileiros, democratizando o acesso estruturado a dados sobre etnias, territórios demarcados e línguas nativas para <strong>estudantes universitários, pesquisadores, educadores e público adulto</strong>.
            </p>

            <div className="sobre-pilares">
              <div className="pilar-card verde">
                <h3>ODS 4 — Educação de Qualidade</h3>
                <p>Acervo digital aberto sobre mais de 270 línguas indígenas, troncos linguísticos, glossário vivo e história regional.</p>
              </div>
              <div className="pilar-card amarelo">
                <h3>ODS 10 — Redução das Desigualdades</h3>
                <p>Valorização da memória, dos territórios originários e da pluralidade cultural contra estereótipos históricos.</p>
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
        etnia={etniaSelecionada}
        onFechar={() => setEtniaSelecionada(null)}
      />

      <Footer />
    </div>
  )
}

export default App