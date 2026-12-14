import { useState, useMemo } from "react";

export function ContribuintesSection({
  contribuintes = [],
  onIrParaCadastroEtnia,
}) {
  const [filtroTexto, setFiltroTexto] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("Todos");

  const tiposDisponiveis = useMemo(() => {
    const setTipos = new Set(["Todos"]);
    contribuintes.forEach((c) => {
      (c.registros || []).forEach((r) => {
        if (r?.tipo) setTipos.add(r.tipo);
      });
    });
    return Array.from(setTipos);
  }, [contribuintes]);

  const contribuintesFiltrados = useMemo(() => {
    const termo = filtroTexto.trim().toLowerCase();

    return contribuintes
      .map((contrib) => {
        const registrosFiltrados = (contrib.registros || []).filter((reg) => {
          const bateTipo = filtroTipo === "Todos" || reg.tipo === filtroTipo;
          const bateRegistro =
            !termo ||
            String(reg.titulo || "").toLowerCase().includes(termo) ||
            String(reg.tipo || "").toLowerCase().includes(termo) ||
            String(reg.detalhes || "").toLowerCase().includes(termo);
          return bateTipo && bateRegistro;
        });

        const batePessoa =
          !termo ||
          String(contrib.nome || "").toLowerCase().includes(termo) ||
          String(contrib.vinculo || "").toLowerCase().includes(termo) ||
          String(contrib.instituicao || "").toLowerCase().includes(termo);

        if (filtroTipo !== "Todos") {
          if (registrosFiltrados.length === 0) return null;
          return { ...contrib, registrosExibidos: registrosFiltrados };
        }

        if (!batePessoa && registrosFiltrados.length === 0) return null;

        return {
          ...contrib,
          registrosExibidos:
            termo && !batePessoa ? registrosFiltrados : contrib.registros || [],
        };
      })
      .filter(Boolean);
  }, [contribuintes, filtroTexto, filtroTipo]);

  return (
    <section className="sobre-box">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "1.5rem",
        }}
      >
        <div>
          <span className="badge-urucum">Curadoria Participativa • Comunidade Pindorama</span>
          <h2>Mural de Contribuintes ({contribuintes.length})</h2>
          <p style={{ marginBottom: 0 }}>
            Toda pessoa que cadastra um povo ou contribuição no acervo aparece aqui com seus
            registros.
          </p>
        </div>

        <button
          type="button"
          className="btn-primario-org"
          onClick={onIrParaCadastroEtnia}
        >
          + Cadastrar Povo / Etnia
        </button>
      </div>

      <div className="painel-busca" style={{ marginBottom: "1.5rem" }}>
        <input
          type="text"
          className="input-busca"
          placeholder="Filtrar por contribuinte, povo, vínculo, instituição ou registro..."
          value={filtroTexto}
          onChange={(e) => setFiltroTexto(e.target.value)}
        />

        <div className="filtros-regiao">
          {tiposDisponiveis.map((tipo) => (
            <button
              key={tipo}
              type="button"
              className={filtroTipo === tipo ? "chip-regiao ativo" : "chip-regiao"}
              onClick={() => setFiltroTipo(tipo)}
            >
              {tipo}
            </button>
          ))}
        </div>
      </div>

      {contribuintesFiltrados.length === 0 ? (
        <div className="estado-vazio">
          <h3>Nenhum contribuinte encontrado com esse filtro</h3>
          <p>Limpe a busca ou troque o filtro para visualizar todos os registros.</p>
          <button
            type="button"
            className="btn-secundario"
            onClick={() => {
              setFiltroTexto("");
              setFiltroTipo("Todos");
            }}
          >
            Limpar Filtros
          </button>
        </div>
      ) : (
        <div className="sobre-pilares" style={{ marginTop: "0.5rem" }}>
          {contribuintesFiltrados.map((contrib, idx) => (
            <div
              key={contrib.id || `${contrib.nome}-${idx}`}
              className={idx % 2 === 0 ? "pilar-card verde" : "pilar-card amarelo"}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "0.35rem",
                }}
              >
                <h3 style={{ margin: 0 }}>{contrib.nome}</h3>
                <span className="tag tag-regiao">
                  {contrib.registrosExibidos?.length || 0}{" "}
                  {(contrib.registrosExibidos?.length || 0) === 1
                    ? "registro"
                    : "registros"}
                </span>
              </div>

              <p style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: "0.6rem" }}>
                {contrib.vinculo}
                {contrib.instituicao ? ` • ${contrib.instituicao}` : ""}
              </p>

              {Array.isArray(contrib.registrosExibidos) &&
                contrib.registrosExibidos.length > 0 && (
                  <ul className="modal-lista-rel">
                    {contrib.registrosExibidos.map((reg, rIdx) => (
                      <li key={`${reg.titulo}-${rIdx}`}>
                        <strong>{reg.tipo}:</strong> {reg.titulo}{" "}
                        {reg.data ? (
                          <span style={{ opacity: 0.7 }}>({reg.data})</span>
                        ) : null}
                        {reg.detalhes ? (
                          <div style={{ fontSize: "0.82rem", marginTop: "0.25rem", opacity: 0.9 }}>
                            {reg.detalhes}
                          </div>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}