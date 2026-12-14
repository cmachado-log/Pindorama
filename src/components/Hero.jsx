import { useState, useEffect } from 'react'
import {
  ETNIAS_FALLBACK,
  resolverImagemEtnia,
  aplicarFallbackImagemEtnia,
} from '../data/acervoFallback'

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export function Hero({ totalEtnias, etnias = [], onAbrirCadastro }) {
  const [indiceSlide, setIndiceSlide] = useState(0)
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 900)
  const [etniasInternas, setEtniasInternas] = useState(() =>
    etnias && etnias.length > 0 ? etnias : ETNIAS_FALLBACK
  )

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 900)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (etnias && etnias.length > 0) {
      setEtniasInternas(etnias)
      return
    }

    if (!API_BASE_URL) {
      setEtniasInternas(ETNIAS_FALLBACK)
      return
    }

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 2500)

    fetch(`${API_BASE_URL}/etnias`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((dados) => {
        clearTimeout(timer)
        if (Array.isArray(dados) && dados.length > 0) {
          setEtniasInternas(dados)
        } else {
          setEtniasInternas(ETNIAS_FALLBACK)
        }
      })
      .catch(() => {
        clearTimeout(timer)
        setEtniasInternas(ETNIAS_FALLBACK)
      })

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [etnias])

  const slides = etniasInternas
    .map((item) => ({
      ...item,
      imagemResolvida: resolverImagemEtnia(item),
    }))
    .filter((item) => Boolean(item.imagemResolvida))

  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setInterval(() => {
      setIndiceSlide((prev) => (prev + 1) % slides.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [slides.length])

  const slideAtual = slides[indiceSlide] || slides[0]

  return (
    <section
      className="hero-org"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: isMobile ? '2rem 1.2rem 2.6rem' : undefined,
      }}
    >
      <div className="hero-gif-camada" aria-hidden="true">
        <img
          src="/hero/pindorama_floresta_hero_loop.gif?v=2"
          alt=""
          className="hero-gif-fundo"
          onError={(e) => {
            e.currentTarget.parentElement.style.display = 'none'
          }}
        />
        <div className="hero-gif-veio" />
      </div>

      {isMobile && slideAtual && (
        <>
          <img
            src={slideAtual.imagemResolvida}
            alt={slideAtual.nome}
            onError={(e) => aplicarFallbackImagemEtnia(e, slideAtual)}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.42,
              pointerEvents: 'none',
              transition: 'opacity 0.6s ease',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(22, 42, 30, 0.58) 0%, rgba(22, 42, 30, 0.78) 100%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        </>
      )}

      <div
        className="hero-inner"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? 'stretch' : 'center',
          justifyContent: 'space-between',
          gap: isMobile ? '1.25rem' : '3rem',
          width: '100%',
        }}
      >
        <div
          className="hero-copy"
          style={{
            flex: 1,
            width: '100%',
            maxWidth: isMobile ? '100%' : '620px',
            minWidth: 0,
          }}
        >
          <span className="badge-sol">Enciclopédia Cultural • ODS 4 &amp; 10</span>
          <h2
            style={{
              fontSize: isMobile ? '1.75rem' : undefined,
              lineHeight: 1.22,
              width: '100%',
              maxWidth: '100%',
              wordBreak: 'normal',
              overflowWrap: 'break-word',
              margin: '0.85rem 0',
            }}
          >
            Descubra a riqueza, as línguas e as histórias dos povos indígenas
          </h2>
          <p
            style={{
              fontSize: isMobile ? '0.98rem' : undefined,
              lineHeight: 1.65,
              width: '100%',
              maxWidth: '100%',
            }}
          >
            Um espaço vivo para conhecer as nações originárias, seus territórios demarcados e o
            vocabulário das línguas que resistem no Brasil há milhares de anos.
          </p>
          <div
            className="hero-botoes"
            style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              gap: '0.75rem',
              width: isMobile ? '100%' : 'auto',
              marginTop: '1.35rem',
            }}
          >
            <a
              href="#explorar"
              className="btn-primario-org"
              style={{
                width: isMobile ? '100%' : 'auto',
                textAlign: 'center',
                justifyContent: 'center',
              }}
            >
              Conhecer os povos ({totalEtnias || etniasInternas.length})
            </a>
            <button
              type="button"
              className="btn-contorno-org"
              onClick={onAbrirCadastro}
              style={{
                width: isMobile ? '100%' : 'auto',
                textAlign: 'center',
                justifyContent: 'center',
              }}
            >
              + Cadastrar Etnia
            </button>
          </div>
        </div>

        {!isMobile && (
          <div
            className="hero-ilustracao"
            style={{
              flex: '0 0 430px',
              width: '430px',
              maxWidth: '100%',
            }}
          >
            <div
              className="hero-slideshow"
              style={{
                width: '100%',
                minHeight: '330px',
                borderRadius: '22px',
                overflow: 'hidden',
                position: 'relative',
                background: '#0f1f16',
              }}
            >
              {slideAtual ? (
                <>
                  <img
                    src={slideAtual.imagemResolvida}
                    alt={slideAtual.nome}
                    onError={(e) => aplicarFallbackImagemEtnia(e, slideAtual)}
                    style={{
                      width: '100%',
                      height: '330px',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(13,26,18,0.88) 0%, rgba(13,26,18,0.15) 60%)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      padding: '1.1rem 1.25rem',
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', color: '#e5a93b', fontWeight: 700 }}>
                      {slideAtual.regiao} • {slideAtual.estado}
                    </span>
                    <strong style={{ fontSize: '1.15rem', color: '#faf6ee' }}>
                      {slideAtual.nome}
                    </strong>
                  </div>
                </>
              ) : (
                <div
                  style={{
                    height: '330px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#e5a93b',
                    padding: '1.5rem',
                    textAlign: 'center',
                  }}
                >
                  Pindorama • Acervo Cultural dos Povos Originários
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}