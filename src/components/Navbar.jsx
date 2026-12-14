export function Navbar({ abaAtiva, setAbaAtiva, totalContribuintes }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand" onClick={() => setAbaAtiva("acervo")}>
          <img
            src="/logo-pindorama.png?v=2"
            alt="Pindorama"
            className="brand-logo"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div>
            <h1>Pindorama</h1>
            <span>Povos Originários do Brasil</span>
          </div>
        </div>

        <nav className="nav-links">
          <button
            type="button"
            className={abaAtiva === "acervo" ? "nav-pill ativa" : "nav-pill"}
            onClick={() => setAbaAtiva("acervo")}
          >
            Povos &amp; Etnias
          </button>

          <button
            type="button"
            className={abaAtiva === "terras" ? "nav-pill ativa" : "nav-pill"}
            onClick={() => setAbaAtiva("terras")}
          >
            Terras Indígenas
          </button>

          <button
            type="button"
            className={abaAtiva === "glossario" ? "nav-pill ativa" : "nav-pill"}
            onClick={() => setAbaAtiva("glossario")}
          >
            Glossário
          </button>

          <button
            type="button"
            className={abaAtiva === "sugestao" ? "nav-pill ativa" : "nav-pill"}
            onClick={() => setAbaAtiva("sugestao")}
          >
            Sugestão
          </button>

          <button
            type="button"
            className={abaAtiva === "contribuintes" ? "nav-pill ativa" : "nav-pill"}
            onClick={() => setAbaAtiva("contribuintes")}
          >
            Contribuintes ({totalContribuintes})
          </button>

          <button
            type="button"
            className={abaAtiva === "sobre" ? "nav-pill ativa" : "nav-pill"}
            onClick={() => setAbaAtiva("sobre")}
          >
            Sobre &amp; ODS
          </button>
        </nav>
      </div>
    </header>
  );
}