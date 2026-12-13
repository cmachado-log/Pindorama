import logoPindorama from '../assets/logo.png'

export function Navbar({ abaAtiva, setAbaAtiva }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand" onClick={() => setAbaAtiva('acervo')}>
          <img src={logoPindorama} alt="Logo Pindorama" className="brand-logo" />
          <div>
            <h1>Pindorama</h1>
            <span>Povos Originários do Brasil</span>
          </div>
        </div>

        <nav className="nav-links">
          <button type="button" className={abaAtiva === 'acervo' ? 'nav-pill ativa' : 'nav-pill'} onClick={() => setAbaAtiva('acervo')}>
            Povos &amp; Etnias
          </button>
          <button type="button" className={abaAtiva === 'terras' ? 'nav-pill ativa' : 'nav-pill'} onClick={() => setAbaAtiva('terras')}>
            Terras Indígenas
          </button>
          <button type="button" className={abaAtiva === 'glossario' ? 'nav-pill ativa' : 'nav-pill'} onClick={() => setAbaAtiva('glossario')}>
            Glossário
          </button>
          <button type="button" className={abaAtiva === 'sobre' ? 'nav-pill ativa' : 'nav-pill'} onClick={() => setAbaAtiva('sobre')}>
            Sobre &amp; ODS
          </button>
        </nav>
      </div>
    </header>
  )
}
