import { useState, useMemo, useEffect } from 'react'

const DICIONARIO_COTIDIANO = [
  // GUARANI MBYA
  {
    id: 'cot-1',
    palavra: 'Y',
    equivalentePt: 'Água / Rio',
    pronuncia: 'ü (som gutural curto)',
    lingua: 'Guarani Mbya • Tronco Tupi-Guarani',
    povoNome: 'Guarani Mbya',
    significado: 'Palavra do dia a dia usada para água potável, chuva ou curso de rio. Está na origem de vários nomes de cidades e rios no Brasil (como Iguaçu, "água grande").',
    origemBanco: false,
  },
  {
    id: 'cot-2',
    palavra: 'Javy ju',
    equivalentePt: 'Bom dia / Que bom que acordamos',
    pronuncia: 'ja-vü jú',
    lingua: 'Guarani Mbya • Tronco Tupi-Guarani',
    povoNome: 'Guarani Mbya',
    significado: 'Saudação matinal cotidiana nas aldeias. Expressa gratidão por despertar bem e reencontrar os parentes no novo dia.',
    origemBanco: false,
  },
  {
    id: 'cot-3',
    palavra: 'Aguyjevete',
    equivalentePt: 'Muito obrigado / Gratidão plena',
    pronuncia: 'a-gui-je-ve-té',
    lingua: 'Guarani Mbya • Tronco Tupi-Guarani',
    povoNome: 'Guarani Mbya',
    significado: 'Expressão usada para agradecer um alimento, uma visita ou uma palavra boa; significa desejar que tudo floresça com plenitude.',
    origemBanco: false,
  },
  {
    id: 'cot-4',
    palavra: 'Tata',
    equivalentePt: 'Fogo / Brasa',
    pronuncia: 'ta-tá',
    lingua: 'Guarani Mbya • Tronco Tupi-Guarani',
    povoNome: 'Guarani Mbya',
    significado: 'Fogo doméstico usado para cozinhar, aquecer a casa nos dias frios e reunir a família ao redor da conversa.',
    origemBanco: false,
  },
  {
    id: 'cot-5',
    palavra: 'Avaxi',
    equivalentePt: 'Milho',
    pronuncia: 'a-va-xí',
    lingua: 'Guarani Mbya • Tronco Tupi-Guarani',
    povoNome: 'Guarani Mbya',
    significado: 'Alimento essencial do cotidiano alimentar e das festas tradicionais, cultivado em diferentes cores e variedades.',
    origemBanco: false,
  },
  {
    id: 'cot-6',
    palavra: 'Kyrĩ',
    equivalentePt: 'Criança / Pequeno',
    pronuncia: 'kü-rĩ',
    lingua: 'Guarani Mbya • Tronco Tupi-Guarani',
    povoNome: 'Guarani Mbya',
    significado: 'Forma carinhosa usada no dia a dia para chamar as crianças da aldeia.',
    origemBanco: false,
  },

  // XOKLENG (LAKLÃNÕ)
  {
    id: 'cot-7',
    palavra: 'Kóin',
    equivalentePt: 'Sol / Dia claro',
    pronuncia: 'kó-in',
    lingua: 'Língua Xokleng • Tronco Macro-Jê',
    povoNome: 'Xokleng (Laklãnõ)',
    significado: 'O Sol que ilumina e aquece; palavra central na identidade dos Laklãnõ ("Povo que vive onde nasce o sol").',
    origemBanco: false,
  },
  {
    id: 'cot-8',
    palavra: 'Góy',
    equivalentePt: 'Água / Rio',
    pronuncia: 'gói',
    lingua: 'Língua Xokleng • Tronco Macro-Jê',
    povoNome: 'Xokleng (Laklãnõ)',
    significado: 'Usada no cotidiano para se referir à água de beber e aos rios do Vale do Itajaí em Santa Catarina.',
    origemBanco: false,
  },
  {
    id: 'cot-9',
    palavra: 'Zág',
    equivalentePt: 'Pinhão / Araucária',
    pronuncia: 'zág',
    lingua: 'Língua Xokleng • Tronco Macro-Jê',
    povoNome: 'Xokleng (Laklãnõ)',
    significado: 'O pinheiro-do-paraná e sua semente (pinhão), alimento tradicional assado na brasa durante o inverno catarinense.',
    origemBanco: false,
  },
  {
    id: 'cot-10',
    palavra: 'Pã',
    equivalentePt: 'Fogo / Lenha acesa',
    pronuncia: 'pã',
    lingua: 'Língua Xokleng • Tronco Macro-Jê',
    povoNome: 'Xokleng (Laklãnõ)',
    significado: 'Elemento cotidiano indispensável para preparar alimentos e aquecer as famílias na serra.',
    origemBanco: false,
  },
  {
    id: 'cot-11',
    palavra: 'Laklãnõ',
    equivalentePt: 'Nós, o povo do sol / Gente nossa',
    pronuncia: 'la-klã-nõ',
    lingua: 'Língua Xokleng • Tronco Macro-Jê',
    povoNome: 'Xokleng (Laklãnõ)',
    significado: 'Como o próprio povo se chama na língua materna no dia a dia, afirmando pertencimento e união comunitária.',
    origemBanco: false,
  },

  // KAINGANG
  {
    id: 'cot-12',
    palavra: 'Goj',
    equivalentePt: 'Água / Rio',
    pronuncia: 'gói',
    lingua: 'Língua Kaingang • Tronco Macro-Jê',
    povoNome: 'Kaingang',
    significado: 'Palavra cotidiana para água e rios; aparece em nomes de rios do Sul do Brasil como Goio-En ("rio grande").',
    origemBanco: false,
  },
  {
    id: 'cot-13',
    palavra: 'Ẽg kãnhmar',
    equivalentePt: 'Bom dia / Tudo bem com você?',
    pronuncia: 'ẽg kãnh-már',
    lingua: 'Língua Kaingang • Tronco Macro-Jê',
    povoNome: 'Kaingang',
    significado: 'Cumprimento diário usado ao encontrar parentes e vizinhos nas aldeias Kaingang.',
    origemBanco: false,
  },
  {
    id: 'cot-14',
    palavra: 'In',
    equivalentePt: 'Casa / Lar',
    pronuncia: 'ín',
    lingua: 'Língua Kaingang • Tronco Macro-Jê',
    povoNome: 'Kaingang',
    significado: 'Moradia da família no cotidiano da comunidade.',
    origemBanco: false,
  },
  {
    id: 'cot-15',
    palavra: 'Fóg',
    equivalentePt: 'Pessoa não indígena',
    pronuncia: 'fóg',
    lingua: 'Língua Kaingang • Tronco Macro-Jê',
    povoNome: 'Kaingang',
    significado: 'Termo corriqueiro usado para se referir a pessoas de fora da comunidade indígena.',
    origemBanco: false,
  },
  {
    id: 'cot-16',
    palavra: 'Kófa',
    equivalentePt: 'Ancião / Pessoa mais velha',
    pronuncia: 'kó-fa',
    lingua: 'Língua Kaingang • Tronco Macro-Jê',
    povoNome: 'Kaingang',
    significado: 'Tratamento de respeito dado aos mais velhos, guardiões da língua e dos conselhos da comunidade.',
    origemBanco: false,
  },

  // YANOMAMI
  {
    id: 'cot-17',
    palavra: 'Awei',
    equivalentePt: 'Sim / Tudo bem / Combinado',
    pronuncia: 'a-wêi',
    lingua: 'Língua Yanomami • Família Yanomami',
    povoNome: 'Yanomami',
    significado: 'Uma das palavras mais ouvidas no dia a dia Yanomami; serve para concordar, confirmar ou responder positivamente.',
    origemBanco: false,
  },
  {
    id: 'cot-18',
    palavra: 'Ma',
    equivalentePt: 'Não / Nada',
    pronuncia: 'má',
    lingua: 'Língua Yanomami • Família Yanomami',
    povoNome: 'Yanomami',
    significado: 'Negação direta usada nas conversas cotidianas.',
    origemBanco: false,
  },
  {
    id: 'cot-19',
    palavra: 'Mau u',
    equivalentePt: 'Água / Rio',
    pronuncia: 'ma-ú u',
    lingua: 'Língua Yanomami • Família Yanomami',
    povoNome: 'Yanomami',
    significado: 'Água limpa dos igarapés e rios amazônicos usada para beber, cozinhar e tomar banho.',
    origemBanco: false,
  },
  {
    id: 'cot-20',
    palavra: 'Urihi',
    equivalentePt: 'Floresta / Terra onde vivemos',
    pronuncia: 'u-ri-hí',
    lingua: 'Língua Yanomami • Família Yanomami',
    povoNome: 'Yanomami',
    significado: 'Mais do que "mato", significa a floresta viva que alimenta, abriga e mantém o clima e a saúde de todos.',
    origemBanco: false,
  },
  {
    id: 'cot-21',
    palavra: 'Kami yamaki',
    equivalentePt: 'Nós todos / Nossa comunidade',
    pronuncia: 'ka-mí ya-ma-kí',
    lingua: 'Língua Yanomami • Família Yanomami',
    povoNome: 'Yanomami',
    significado: 'Expressão coletiva que reforça que as decisões e o cuidado com a terra são feitos em conjunto.',
    origemBanco: false,
  },

  // PATAXÓ (PATXÔHÃ)
  {
    id: 'cot-22',
    palavra: 'Txopai',
    equivalentePt: 'Olá / Tudo bem com você?',
    pronuncia: 'txo-pái',
    lingua: 'Língua Patxôhã • Tronco Macro-Jê',
    povoNome: 'Pataxó',
    significado: 'Saudação popular usada no dia a dia ao encontrar alguém na aldeia ou receber visitantes.',
    origemBanco: false,
  },
  {
    id: 'cot-23',
    palavra: 'Hãhãe',
    equivalentePt: 'Terra / Chão sagrado',
    pronuncia: 'hã-hã-e',
    lingua: 'Língua Patxôhã • Tronco Macro-Jê',
    povoNome: 'Pataxó',
    significado: 'A terra onde se pisa, planta e constrói a vida comunitária no sul da Bahia.',
    origemBanco: false,
  },
  {
    id: 'cot-24',
    palavra: 'Pataxóhã / Patxôhã',
    equivalentePt: 'Linguagem de guerreiro',
    pronuncia: 'pa-txô-hã',
    lingua: 'Língua Patxôhã • Tronco Macro-Jê',
    povoNome: 'Pataxó',
    significado: 'Nome da língua do povo Pataxó, retomada com orgulho nas escolas indígenas e nas conversas diárias.',
    origemBanco: false,
  },
  {
    id: 'cot-25',
    palavra: 'Nãg',
    equivalentePt: 'Mãe',
    pronuncia: 'nãg',
    lingua: 'Língua Patxôhã • Tronco Macro-Jê',
    povoNome: 'Pataxó',
    significado: 'Palavra familiar de carinho e respeito usada no cotidiano doméstico.',
    origemBanco: false,
  },
  {
    id: 'cot-26',
    palavra: 'Awê',
    equivalentePt: 'Canto e dança de união',
    pronuncia: 'a-wê',
    lingua: 'Língua Patxôhã • Tronco Macro-Jê',
    povoNome: 'Pataxó',
    significado: 'Expressão viva de alegria, agradecimento e força coletiva cantada em roda pela comunidade.',
    origemBanco: false,
  },
]


const cacheAudioUrl = new Map()
let audioPlayerAtual = null

function falarComSpeechSynthesis(texto, vozSelecionada = null, velocidade = 0.72, tom = 0.68) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const fala = new SpeechSynthesisUtterance(texto)
  fala.lang = 'pt-BR'
  fala.rate = velocidade
  fala.pitch = tom
  if (vozSelecionada) {
    fala.voice = vozSelecionada
  }
  window.speechSynthesis.speak(fala)
}

async function falarPalavra(texto, vozSelecionada = null, velocidade = 0.72, tom = 0.68) {
  const apiKey = (import.meta.env.VITE_TTS_API_KEY || '').trim()
  const voiceId = (import.meta.env.VITE_TTS_VOICE_ID || '').trim()
  const modelId = (import.meta.env.VITE_TTS_MODEL_ID || 'eleven_multilingual_v2').trim()

  if (audioPlayerAtual) {
    audioPlayerAtual.pause()
    audioPlayerAtual.currentTime = 0
  }

  if (apiKey && voiceId && texto) {
    const chaveCache = voiceId + '::' + modelId + '::' + texto.toLowerCase()
    try {
      let audioUrl = cacheAudioUrl.get(chaveCache)
      if (!audioUrl) {
        const resp = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + voiceId, {
          method: 'POST',
          headers: {
            'xi-api-key': apiKey,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg',
          },
          body: JSON.stringify({
            text: texto,
            model_id: modelId,
            voice_settings: {
              stability: 0.45,
              similarity_boost: 0.8,
            },
          }),
        })
        if (!resp.ok) throw new Error('Falha na API TTS')
        const blob = await resp.blob()
        audioUrl = URL.createObjectURL(blob)
        cacheAudioUrl.set(chaveCache, audioUrl)
      }

      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
      audioPlayerAtual = new Audio(audioUrl)
      audioPlayerAtual.playbackRate = Math.min(1.2, Math.max(0.5, velocidade))
      await audioPlayerAtual.play()
      return
    } catch {
      // Se falhar ou estiver offline, cai para a voz local abaixo
    }
  }

  falarComSpeechSynthesis(texto, vozSelecionada, velocidade, tom)
}

function escolherMelhorVozGrave(lista) {
  if (!Array.isArray(lista) || lista.length === 0) return null
  const ptVozes = lista.filter((v) => v.lang && v.lang.toLowerCase().startsWith('pt'))
  const candidatos = ptVozes.length > 0 ? ptVozes : lista

  const preferidas = ['daniel', 'antonio', 'antônio', 'fabio', 'fábio', 'natural', 'google português', 'microsoft']
  for (const chave of preferidas) {
    const achada = candidatos.find((v) => (v.name || '').toLowerCase().includes(chave))
    if (achada) return achada
  }
  return candidatos[0]
}

function normalizarLetraInicial(palavra) {
  return (palavra || '')
    .trim()
    .charAt(0)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
}

export function GlossarioSection({ glossario = [], etnias = [], onAdicionar, onExcluir }) {
  const [busca, setBusca] = useState('')
  const [filtroPovo, setFiltroPovo] = useState('TODOS')
  const [letraAtiva, setLetraAtiva] = useState('TODAS')
  const [mostrarForm, setMostrarForm] = useState(false)
  const [vozesDisponiveis, setVozesDisponiveis] = useState([])
  const [vozEscolhidaUri, setVozEscolhidaUri] = useState('')
  const [velocidadeVoz, setVelocidadeVoz] = useState(0.72)
  const [tomVoz, setTomVoz] = useState(0.68)

  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    function carregarVozes() {
      const lista = window.speechSynthesis.getVoices() || []
      setVozesDisponiveis(lista)
      if (!vozEscolhidaUri && lista.length > 0) {
        const melhor = escolherMelhorVozGrave(lista)
        if (melhor) setVozEscolhidaUri(melhor.voiceURI)
      }
    }
    carregarVozes()
    window.speechSynthesis.onvoiceschanged = carregarVozes
    return () => {
      if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = null
    }
  }, [vozEscolhidaUri])

  const vozAtual = useMemo(
    () => vozesDisponiveis.find((v) => v.voiceURI === vozEscolhidaUri) || null,
    [vozesDisponiveis, vozEscolhidaUri]
  )
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const [palavra, setPalavra] = useState('')
  const [lingua, setLingua] = useState('')
  const [significado, setSignificado] = useState('')
  const [etniaId, setEtniaId] = useState('')

  const todosTermos = useMemo(() => {
    const doBanco = (glossario || []).map((item) => {
      const partes = (item.significado || '').split(';')
      const equivalente = partes.length > 1 ? partes[0].trim() : 'Expressão do Acervo'
      const desc = partes.length > 1 ? partes.slice(1).join(';').trim() : item.significado

      return {
        id: item.id,
        palavra: item.palavra,
        equivalentePt: equivalente,
        pronuncia: '',
        lingua: item.lingua,
        povoNome: item.etnia?.nome || 'Acervo Pindorama',
        significado: desc,
        origemBanco: true,
      }
    })

    const palavrasBancoNorm = new Set(doBanco.map((t) => t.palavra.toLowerCase().trim()))
    const cotidianosSemDuplicar = DICIONARIO_COTIDIANO.filter(
      (u) => !palavrasBancoNorm.has(u.palavra.toLowerCase().trim())
    )

    return [...doBanco, ...cotidianosSemDuplicar].sort((a, b) =>
      a.palavra.localeCompare(b.palavra, 'pt-BR')
    )
  }, [glossario])

  const listaPovosFiltro = useMemo(() => {
    const nomes = new Set(todosTermos.map((t) => t.povoNome))
    return ['TODOS', ...Array.from(nomes)]
  }, [todosTermos])

  const letrasDisponiveis = useMemo(() => {
    const letras = new Set(todosTermos.map((t) => normalizarLetraInicial(t.palavra)))
    return ['TODAS', ...Array.from(letras).sort()]
  }, [todosTermos])

  const termosFiltrados = useMemo(() => {
    const q = busca.toLowerCase().trim()
    return todosTermos.filter((item) => {
      const letra = normalizarLetraInicial(item.palavra)
      const bateLetra = letraAtiva === 'TODAS' || letra === letraAtiva
      const batePovo = filtroPovo === 'TODOS' || item.povoNome === filtroPovo
      const bateTexto =
        !q ||
        item.palavra.toLowerCase().includes(q) ||
        item.equivalentePt.toLowerCase().includes(q) ||
        item.significado.toLowerCase().includes(q) ||
        item.lingua.toLowerCase().includes(q) ||
        item.povoNome.toLowerCase().includes(q)
      return bateLetra && batePovo && bateTexto
    })
  }, [todosTermos, busca, filtroPovo, letraAtiva])

  const gruposPorLetra = useMemo(() => {
    const mapa = {}
    termosFiltrados.forEach((item) => {
      const letra = normalizarLetraInicial(item.palavra) || '#'
      if (!mapa[letra]) mapa[letra] = []
      mapa[letra].push(item)
    })
    return Object.entries(mapa).sort(([a], [b]) => a.localeCompare(b))
  }, [termosFiltrados])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!palavra.trim() || !lingua.trim() || !significado.trim() || !etniaId) return

    if (onAdicionar) {
      await onAdicionar({
        palavra: palavra.trim(),
        lingua: lingua.trim(),
        significado: significado.trim(),
        etnia: { id: Number(etniaId) },
      })
    }

    setPalavra('')
    setLingua('')
    setSignificado('')
    setEtniaId('')
    setMostrarForm(false)
  }

  return (
    <section style={{ maxWidth: '1080px', margin: '0 auto', padding: '2.5rem 1.5rem 5rem' }}>
      {/* CABEÇALHO DO DICIONÁRIO BILÍNGUE */}
      <div
        style={{
          background: '#162a1e',
          color: '#faf6ee',
          borderRadius: '24px',
          padding: isMobile ? '1.5rem 1.25rem' : '2.25rem 2.5rem',
          marginBottom: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        <div style={{ maxWidth: '720px' }}>
          <span
            style={{
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#e5a93b',
            }}
          >
            Dicionário Bilíngue • Línguas Originárias e Português
          </span>
          <h1 style={{ fontSize: isMobile ? '1.55rem' : '2.1rem', margin: '0.35rem 0 0.6rem', color: '#faf6ee' }}>
            Palavras do Dia a Dia &amp; Expressões Populares
          </h1>
          <p style={{ margin: 0, color: 'rgba(250, 246, 238, 0.88)', lineHeight: 1.6 }}>
            Pesquise em português (como <strong>água</strong>, <strong>bom dia</strong>,{' '}
            <strong>sol</strong>, <strong>casa</strong> ou <strong>obrigado</strong>) ou navegue
            de A a Z para descobrir como os povos Xokleng, Guarani Mbya, Kaingang, Yanomami e
            Pataxó falam no cotidiano.
          </p>
        </div>

        {onAdicionar && (
          <button
            type="button"
            onClick={() => setMostrarForm(!mostrarForm)}
            style={{
              background: '#d8643a',
              color: '#ffffff',
              border: 'none',
              padding: '0.8rem 1.4rem',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '0.92rem',
              cursor: 'pointer',
            }}
          >
            {mostrarForm ? 'Fechar formulário' : '+ Adicionar Palavra'}
          </button>
        )}
      </div>

      {/* FORMULÁRIO PARA SALVAR NO MYSQL */}
      {mostrarForm && onAdicionar && (
        <form
          onSubmit={handleSubmit}
          style={{
            background: '#ffffff',
            padding: '1.6rem',
            borderRadius: '18px',
            border: '1px solid rgba(22, 42, 30, 0.14)',
            marginBottom: '2rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.9rem',
          }}
        >
          <input
            type="text"
            placeholder="Palavra na língua indígena (ex: Javy ju)"
            value={palavra}
            onChange={(e) => setPalavra(e.target.value)}
            required
            style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #cbd5ce' }}
          />
          <input
            type="text"
            placeholder="Língua (ex: Guarani Mbya)"
            value={lingua}
            onChange={(e) => setLingua(e.target.value)}
            required
            style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #cbd5ce' }}
          />
          <select
            value={etniaId}
            onChange={(e) => setEtniaId(e.target.value)}
            required
            style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #cbd5ce' }}
          >
            <option value="">Povo falante...</option>
            {etnias.map((et) => (
              <option key={et.id} value={et.id}>
                {et.nome}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Tradução em português; explicação de uso (ex: Bom dia; saudação matinal)"
            value={significado}
            onChange={(e) => setSignificado(e.target.value)}
            required
            style={{
              gridColumn: '1 / -1',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              border: '1px solid #cbd5ce',
            }}
          />
          <button
            type="submit"
            style={{
              background: '#162a1e',
              color: '#faf6ee',
              border: 'none',
              padding: '0.75rem 1.4rem',
              borderRadius: '999px',
              fontWeight: 600,
              cursor: 'pointer',
              justifySelf: 'start',
            }}
          >
            Salvar no Dicionário
          </button>
        </form>
      )}

      {/* BUSCA BILÍNGUE + FILTRO POR POVO + ÍNDICE A-Z */}
      <div
        style={{
          marginBottom: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
          <input
            type="text"
            placeholder="Buscar em português ou na língua indígena (ex: água, bom dia, obrigado, sol, casa)..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            style={{
              flex: '1 1 340px',
              background: '#ffffff',
              padding: '0.85rem 1.25rem',
              borderRadius: '999px',
              border: '1px solid rgba(22, 42, 30, 0.18)',
              fontSize: '0.96rem',
              outline: 'none',
            }}
          />

          <select
            value={filtroPovo}
            onChange={(e) => setFiltroPovo(e.target.value)}
            style={{
              flex: '0 1 280px',
              background: '#ffffff',
              padding: '0.85rem 1.2rem',
              borderRadius: '999px',
              border: '1px solid rgba(22, 42, 30, 0.18)',
              fontSize: '0.92rem',
              fontWeight: 600,
              color: '#162a1e',
              cursor: 'pointer',
            }}
          >
            {listaPovosFiltro.map((povo) => (
              <option key={povo} value={povo}>
                {povo === 'TODOS' ? 'Todos os 5 Povos' : povo}
              </option>
            ))}
          </select>
        </div>

        {/* CONTROLE DE VOZ E VELOCIDADE DO NARRADOR */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.7rem 1rem',
            background: '#ffffff',
            borderRadius: '16px',
            border: '1px solid rgba(22, 42, 30, 0.12)',
          }}
        >
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#162a1e' }}>
            Narrador:
          </span>

          <select
            value={vozEscolhidaUri}
            onChange={(e) => setVozEscolhidaUri(e.target.value)}
            style={{
              flex: '1 1 220px',
              padding: '0.45rem 0.8rem',
              borderRadius: '999px',
              border: '1px solid rgba(22, 42, 30, 0.2)',
              fontSize: '0.85rem',
              color: '#162a1e',
              background: '#faf6ee',
            }}
          >
            {vozesDisponiveis.length === 0 ? (
              <option value="">Voz padrão do sistema</option>
            ) : (
              vozesDisponiveis.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))
            )}
          </select>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 600, color: '#162a1e' }}>
            Velocidade: {velocidadeVoz.toFixed(2)}x
            <input
              type="range"
              min="0.45"
              max="1.15"
              step="0.05"
              value={velocidadeVoz}
              onChange={(e) => setVelocidadeVoz(Number(e.target.value))}
              style={{ cursor: 'pointer' }}
            />
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 600, color: '#162a1e' }}>
            Grave/Tom: {tomVoz.toFixed(2)}
            <input
              type="range"
              min="0.40"
              max="1.10"
              step="0.04"
              value={tomVoz}
              onChange={(e) => setTomVoz(Number(e.target.value))}
              style={{ cursor: 'pointer' }}
            />
          </label>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.75rem 1rem',
            background: '#f2eadb',
            borderRadius: '16px',
            border: '1px solid rgba(22, 42, 30, 0.08)',
          }}
        >
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#5a685f',
              marginRight: '0.4rem',
            }}
          >
            Índice A-Z:
          </span>
          {letrasDisponiveis.map((letra) => {
            const selecionada = letraAtiva === letra
            return (
              <button
                key={letra}
                type="button"
                onClick={() => setLetraAtiva(letra)}
                style={{
                  background: selecionada ? '#162a1e' : 'transparent',
                  color: selecionada ? '#f7d082' : '#162a1e',
                  border: selecionada ? 'none' : '1px solid rgba(22, 42, 30, 0.14)',
                  padding: letra === 'TODAS' ? '0.35rem 0.85rem' : '0.35rem 0.68rem',
                  borderRadius: '10px',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {letra === 'TODAS' ? 'Todas' : letra}
              </button>
            )
          })}
        </div>
      </div>

      {/* LISTA DE VERBETES ESTILO DICIONÁRIO BILÍNGUE (SEM CARDS) */}
      {gruposPorLetra.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#526358', padding: '3rem 1rem', fontSize: '1.05rem' }}>
          Nenhuma palavra encontrada para essa busca.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.75rem' }}>
          {gruposPorLetra.map(([letra, verbetes]) => (
            <div key={letra}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '1rem',
                  borderBottom: '2px solid #162a1e',
                  paddingBottom: '0.45rem',
                  marginBottom: '0.5rem',
                }}
              >
                <span
                  style={{
                    fontSize: '2.35rem',
                    fontWeight: 800,
                    color: '#d8643a',
                    lineHeight: 1,
                  }}
                >
                  {letra}
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#5c6b61' }}>
                  {verbetes.length} {verbetes.length === 1 ? 'palavra' : 'palavras'}
                </span>
              </div>

              <dl style={{ margin: 0 }}>
                {verbetes.map((item, idx) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '1.3rem 0.35rem',
                      borderBottom:
                        idx < verbetes.length - 1
                          ? '1px solid rgba(22, 42, 30, 0.12)'
                          : 'none',
                      display: 'grid',
                      gridTemplateColumns: isMobile ? '1fr' : 'minmax(220px, 280px) 1fr auto',
                      gap: isMobile ? '0.65rem' : '1.35rem',
                      alignItems: 'baseline',
                    }}
                  >
                    {/* COLUNA 1: PALAVRA ORIGINÁRIA + ÁUDIO + EQUIVALENTE EM PORTUGUÊS */}
                    <dt style={{ margin: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                        <strong
                          style={{
                            fontSize: '1.35rem',
                            color: '#162a1e',
                            letterSpacing: '-0.01em',
                          }}
                        >
                          {item.palavra}
                        </strong>
                        <button
                          type="button"
                          onClick={() => falarPalavra(item.palavra, vozAtual, velocidadeVoz, tomVoz)}
                          title="Ouvir pronúncia aproximada"
                          style={{
                            background: '#efe7d6',
                            color: '#162a1e',
                            border: '1px solid rgba(22, 42, 30, 0.16)',
                            borderRadius: '999px',
                            padding: '0.18rem 0.6rem',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          Ouvir
                        </button>
                      </div>
                      {item.pronuncia && (
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.82rem',
                            color: '#6c7a71',
                            fontStyle: 'italic',
                            marginTop: '0.12rem',
                          }}
                        >
                          Fala-se: /{item.pronuncia}/
                        </span>
                      )}
                      <span
                        style={{
                          display: 'inline-block',
                          marginTop: '0.4rem',
                          fontSize: '0.86rem',
                          fontWeight: 700,
                          color: '#b8431c',
                        }}
                      >
                        Em português: {item.equivalentePt}
                      </span>
                    </dt>

                    {/* COLUNA 2: POVO + EXPLICAÇÃO SIMPLES DO DIA A DIA */}
                    <dd style={{ margin: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.45rem',
                          marginBottom: '0.45rem',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            color: '#8a5a10',
                            background: '#efe4cc',
                            padding: '0.16rem 0.65rem',
                            borderRadius: '999px',
                          }}
                        >
                          {item.povoNome}
                        </span>
                        <span
                          style={{
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            color: '#1e422d',
                            background: '#e3eee7',
                            padding: '0.16rem 0.65rem',
                            borderRadius: '999px',
                          }}
                        >
                          {item.lingua}
                        </span>
                      </div>

                      <p
                        style={{
                          margin: 0,
                          fontSize: '0.98rem',
                          lineHeight: 1.65,
                          color: '#26382d',
                        }}
                      >
                        {item.significado}
                      </p>
                    </dd>

                    <div>
                      {item.origemBanco && onExcluir && (
                        <button
                          type="button"
                          onClick={() => onExcluir(item.id)}
                          style={{
                            background: 'transparent',
                            color: '#b8431c',
                            border: '1px solid rgba(184, 67, 28, 0.35)',
                            padding: '0.28rem 0.72rem',
                            borderRadius: '999px',
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Remover
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}