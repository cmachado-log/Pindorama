import { useState } from "react";

export function SugestaoForm({
  etnias = [],
  povoFixo = "",
  tituloBloco = "Enviar Sugestão ou Atualização",
  subtituloBloco = "Compartilhe correções, novos dados, terras indígenas ou atualizações. O envio não aparece instantaneamente: um membro da equipe do site irá analisar e aprovar o registro.",
  onEnviarSugestao,
  onVoltarAcervo,
  compacto = false,
}) {
  const [nomePessoa, setNomePessoa] = useState("");
  const [povoAlvo, setPovoAlvo] = useState(povoFixo || "");
  const [comentario, setComentario] = useState("");
  const [enviado, setEnviado] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!nomePessoa.trim() || !comentario.trim()) return;

    const destino = (povoFixo || povoAlvo || "Geral / Acervo").trim();
    const registro = {
      tipoEnvio: "sugestao",
      povoAlvo: destino,
      contribuinteNome: nomePessoa.trim(),
      contribuinteVinculo: "Colaborador(a)",
      comentarioSugestao: comentario.trim(),
    };

    onEnviarSugestao(registro);
    setEnviado(registro);
    setNomePessoa("");
    if (!povoFixo) setPovoAlvo("");
    setComentario("");
  }

  if (enviado) {
    return (
      <div
        style={{
          padding: compacto ? "1.5rem" : "2rem",
          borderRadius: "20px",
          backgroundColor: "#f3ecde",
          border: "1.5px solid #e2d7c1",
          color: "#162a1e",
        }}
      >
        <span className="badge-urucum">Enviado para Análise</span>
        <h3 style={{ margin: "0.5rem 0 0.5rem" }}>Sugestão recebida</h3>
        <p style={{ margin: "0 0 1rem", lineHeight: 1.6 }}>
          Sua sugestão sobre <strong>{enviado.povoAlvo}</strong> não entra instantaneamente:
          um membro da equipe do site irá analisar e aprovar o registro.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn-primario-org"
            onClick={() => setEnviado(null)}
          >
            Enviar outra sugestão
          </button>
          {onVoltarAcervo && (
            <button
              type="button"
              className="btn-secundario"
              onClick={onVoltarAcervo}
            >
              Voltar ao acervo
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={compacto ? "" : "formulario"}
      style={
        compacto
          ? {
              background: "#ffffff",
              padding: "1.75rem",
              borderRadius: "20px",
              border: "1px solid rgba(22, 42, 30, 0.12)",
              boxShadow: "0 10px 26px rgba(22, 42, 30, 0.05)",
            }
          : undefined
      }
    >
      <div className="form-cabecalho">
        <span className="badge-urucum">Sujeito à Análise da Equipe</span>
        <h2>{tituloBloco}</h2>
        <p>{subtituloBloco}</p>
      </div>

      <div className="campos-grid">
        <div className="campo-grupo">
          <label>Seu Nome *</label>
          <input
            type="text"
            required
            placeholder="Digite seu nome"
            value={nomePessoa}
            onChange={(e) => setNomePessoa(e.target.value)}
          />
        </div>

        {!povoFixo && (
          <div className="campo-grupo">
            <label>Povo / Etnia (opcional)</label>
            <input
              type="text"
              list="lista-povos-sugestao"
              placeholder="Ex.: Guarani, Xokleng ou Geral"
              value={povoAlvo}
              onChange={(e) => setPovoAlvo(e.target.value)}
            />
            <datalist id="lista-povos-sugestao">
              {etnias.map((item) => (
                <option key={item.id} value={item.nome} />
              ))}
            </datalist>
          </div>
        )}
      </div>

      <div className="campo-grupo campo-espaco">
        <label>Comentário, Sugestão ou Atualização *</label>
        <textarea
          required
          placeholder="Escreva aqui sua sugestão, atualização de dados, terra indígena ou observação..."
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
        />
      </div>

      <div className="form-acoes">
        {!compacto && onVoltarAcervo && (
          <button type="button" className="btn-secundario" onClick={onVoltarAcervo}>
            Cancelar
          </button>
        )}
        <button type="submit" className="btn-primario-org">
          Enviar para Análise
        </button>
      </div>
    </form>
  );
}