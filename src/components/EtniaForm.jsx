import { useState } from "react";

const PERFIL_CONTRIBUINTE_KEY = "pindorama_perfil_contribuinte_v1";
const NAO_SEI = "Não sei";

function lerPerfilSalvo() {
  try {
    const raw = localStorage.getItem(PERFIL_CONTRIBUINTE_KEY);
    return raw ? JSON.parse(raw) : { nome: "", vinculo: "Estudante", instituicao: "" };
  } catch {
    return { nome: "", vinculo: "Estudante", instituicao: "" };
  }
}

export function EtniaForm({ onSalvar, onCancelar, avisoPendente, onVoltarAcervo }) {
  const perfilSalvo = lerPerfilSalvo();

  const [nome, setNome] = useState("");
  const [regiao, setRegiao] = useState("Sul");
  const [estado, setEstado] = useState("");
  const [troncoLinguistico, setTroncoLinguistico] = useState("");
  const [terrasIndigenas, setTerrasIndigenas] = useState("");
  const [populacaoEstimada, setPopulacaoEstimada] = useState("");
  const [imagemUrl, setImagemUrl] = useState("");
  const [nomeArquivo, setNomeArquivo] = useState("");
  const [historia, setHistoria] = useState("");

  const [contribuinteNome, setContribuinteNome] = useState(perfilSalvo.nome || "");
  const [contribuinteVinculo, setContribuinteVinculo] = useState(
    perfilSalvo.vinculo || "Estudante"
  );
  const [contribuinteInstituicao, setContribuinteInstituicao] = useState(
    perfilSalvo.instituicao || ""
  );

  function alternarNaoSei(valorAtual, setter) {
    setter(valorAtual === NAO_SEI ? "" : NAO_SEI);
  }

  function handleUploadArquivo(e) {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;

    setNomeArquivo(arquivo.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImagemUrl(reader.result);
      }
    };
    reader.readAsDataURL(arquivo);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!nome.trim() || !contribuinteNome.trim()) return;

    const estadoFinal = estado.trim() || NAO_SEI;
    const troncoFinal = troncoLinguistico.trim() || NAO_SEI;
    const terrasFinal = terrasIndigenas.trim() || NAO_SEI;
    const popFinal = populacaoEstimada.trim() || NAO_SEI;

    try {
      localStorage.setItem(
        PERFIL_CONTRIBUINTE_KEY,
        JSON.stringify({
          nome: contribuinteNome.trim(),
          vinculo: contribuinteVinculo,
          instituicao: contribuinteInstituicao.trim(),
        })
      );
    } catch {}

    onSalvar({
      nome: nome.trim(),
      regiao,
      estado: estadoFinal,
      troncoLinguistico: troncoFinal,
      terrasIndigenas: terrasFinal,
      populacaoEstimada: popFinal,
      imagemUrl: imagemUrl.trim(),
      historia:
        historia.trim() ||
        `Registro cultural de ${nome.trim()}. Terras indígenas: ${terrasFinal}. Tronco linguístico: ${troncoFinal}. Localidade: ${estadoFinal}. População estimada: ${popFinal}.`,
      contribuinteNome: contribuinteNome.trim(),
      contribuinteVinculo,
      contribuinteInstituicao: contribuinteInstituicao.trim() || "Comunidade Pindorama",
    });

    setNome("");
    setEstado("");
    setTroncoLinguistico("");
    setTerrasIndigenas("");
    setPopulacaoEstimada("");
    setImagemUrl("");
    setNomeArquivo("");
    setHistoria("");
  }

  const estiloBotaoNaoSei = (ativo) => ({
    padding: "0.2rem 0.62rem",
    borderRadius: "999px",
    fontSize: "0.74rem",
    fontWeight: 700,
    cursor: "pointer",
    border: ativo ? "1.5px solid #162a1e" : "1px solid #cbbda2",
    backgroundColor: ativo ? "#e5a93b" : "#f3ecde",
    color: "#162a1e",
  });

  const estiloTopoCampo = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "0.5rem",
  };

  if (avisoPendente) {
    return (
      <div className="formulario">
        <div className="form-cabecalho">
          <span className="badge-urucum">Registro Enviado para Análise</span>
          <h2>Registro recebido e em análise pela equipe</h2>
          <p>
            O registro do povo <strong>{avisoPendente.nome}</strong> não é publicado
            instantaneamente. Um membro da equipe do site irá analisar e aprovar o
            registro antes de ele aparecer no acervo.
          </p>
        </div>

        <div
          style={{
            padding: "1.25rem",
            borderRadius: "16px",
            backgroundColor: "#f3ecde",
            border: "1.5px solid #e2d7c1",
            marginBottom: "1.5rem",
            color: "#162a1e",
          }}
        >
          <p style={{ margin: "0 0 0.45rem" }}>
            <strong>Enviado por:</strong> {avisoPendente.contribuinteNome} (
            {avisoPendente.contribuinteVinculo})
          </p>
          <p style={{ margin: 0 }}>
            <strong>Status:</strong> Aguardando análise e aprovação da equipe Pindorama.
          </p>
        </div>

        <div className="form-acoes">
          {onVoltarAcervo && (
            <button
              type="button"
              className="btn-primario-org"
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
    <form className="formulario" onSubmit={handleSubmit}>
      <div className="form-cabecalho">
        <span className="badge-urucum">Curadoria Colaborativa • Sujeito à Aprovação</span>
        <h2>Cadastrar Novo Povo / Etnia</h2>
        <p>
          Ao enviar, o registro não aparece instantaneamente: um membro da equipe do
          site irá analisar e aprovar o registro. Se não souber algum campo, clique em{" "}
          <strong>"Não sei"</strong>.
        </p>
      </div>

      <div className="campos-grid">
        <div className="campo-grupo">
          <label>Nome do Povo / Etnia *</label>
          <input
            type="text"
            required
            placeholder="Ex.: Terena, Xavante, Guarani Kaiowá..."
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        <div className="campo-grupo">
          <label>Região do Brasil *</label>
          <select
            className="input-select"
            value={regiao}
            onChange={(e) => setRegiao(e.target.value)}
          >
            <option value="Norte">Norte</option>
            <option value="Nordeste">Nordeste</option>
            <option value="Centro-Oeste">Centro-Oeste</option>
            <option value="Sudeste">Sudeste</option>
            <option value="Sul">Sul</option>
          </select>
        </div>

        <div className="campo-grupo">
          <div style={estiloTopoCampo}>
            <label>Estado / Cidade</label>
            <button
              type="button"
              style={estiloBotaoNaoSei(estado === NAO_SEI)}
              onClick={() => alternarNaoSei(estado, setEstado)}
            >
              Não sei
            </button>
          </div>
          <input
            type="text"
            placeholder="Ex.: SC / Tubarão, MS, AM..."
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          />
        </div>

        <div className="campo-grupo">
          <div style={estiloTopoCampo}>
            <label>Tronco Linguístico / Língua</label>
            <button
              type="button"
              style={estiloBotaoNaoSei(troncoLinguistico === NAO_SEI)}
              onClick={() => alternarNaoSei(troncoLinguistico, setTroncoLinguistico)}
            >
              Não sei
            </button>
          </div>
          <input
            type="text"
            placeholder="Ex.: Macro-Jê, Tupi-Guarani / Mbyá..."
            value={troncoLinguistico}
            onChange={(e) => setTroncoLinguistico(e.target.value)}
          />
        </div>

        <div className="campo-grupo">
          <div style={estiloTopoCampo}>
            <label>Terras Indígenas</label>
            <button
              type="button"
              style={estiloBotaoNaoSei(terrasIndigenas === NAO_SEI)}
              onClick={() => alternarNaoSei(terrasIndigenas, setTerrasIndigenas)}
            >
              Não sei
            </button>
          </div>
          <input
            type="text"
            placeholder="Ex.: TI Laklãnõ, TI Morro dos Cavalos..."
            value={terrasIndigenas}
            onChange={(e) => setTerrasIndigenas(e.target.value)}
          />
        </div>

        <div className="campo-grupo">
          <div style={estiloTopoCampo}>
            <label>População Estimada</label>
            <button
              type="button"
              style={estiloBotaoNaoSei(populacaoEstimada === NAO_SEI)}
              onClick={() => alternarNaoSei(populacaoEstimada, setPopulacaoEstimada)}
            >
              Não sei
            </button>
          </div>
          <input
            type="text"
            placeholder="Ex.: ~2.500 pessoas ou 12.000..."
            value={populacaoEstimada}
            onChange={(e) => setPopulacaoEstimada(e.target.value)}
          />
        </div>
      </div>

      <div className="campo-grupo campo-espaco">
        <label>Imagem de Capa (Cole um link/URL ou envie um arquivo do computador)</label>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.65rem",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            style={{ flex: "1 1 280px" }}
            placeholder="Cole aqui o link da imagem (https://...) ou escolha um arquivo ao lado"
            value={imagemUrl.startsWith("data:") ? "" : imagemUrl}
            onChange={(e) => {
              setNomeArquivo("");
              setImagemUrl(e.target.value);
            }}
          />

          <label className="btn-secundario" style={{ cursor: "pointer", margin: 0 }}>
            {nomeArquivo ? `Arquivo: ${nomeArquivo}` : "Escolher arquivo"}
            <input
              type="file"
              accept="image/*"
              onChange={handleUploadArquivo}
              style={{ display: "none" }}
            />
          </label>

          {imagemUrl && (
            <button
              type="button"
              className="btn-secundario"
              onClick={() => {
                setImagemUrl("");
                setNomeArquivo("");
              }}
            >
              Limpar imagem
            </button>
          )}
        </div>

        {imagemUrl && (
          <div style={{ marginTop: "0.75rem" }}>
            <img
              src={imagemUrl}
              alt="Prévia da capa"
              style={{
                width: "100%",
                maxWidth: "280px",
                height: "145px",
                objectFit: "cover",
                borderRadius: "14px",
                border: "1.5px solid #dcd0b8",
                display: "block",
              }}
            />
          </div>
        )}
      </div>

      <div className="campo-grupo campo-espaco">
        <div style={estiloTopoCampo}>
          <label>História, Língua e Cultura *</label>
          <button
            type="button"
            style={estiloBotaoNaoSei(historia === NAO_SEI)}
            onClick={() => alternarNaoSei(historia, setHistoria)}
          >
            Não sei
          </button>
        </div>
        <textarea
          required
          placeholder="Descreva a história, organização social, território e aspectos culturais..."
          value={historia}
          onChange={(e) => setHistoria(e.target.value)}
        />
      </div>

      <div
        style={{
          marginTop: "1.6rem",
          padding: "1.25rem",
          borderRadius: "18px",
          backgroundColor: "#f3ecde",
          border: "1.5px solid #e2d7c1",
        }}
      >
        <span className="badge-urucum" style={{ marginBottom: "0.4rem" }}>
          Identificação do(a) Contribuinte
        </span>
        <p style={{ fontSize: "0.9rem", color: "#3c4a3f", marginBottom: "1rem" }}>
          Seu nome ficará associado ao envio enquanto a equipe analisa e aprova o registro.
        </p>

        <div className="campos-grid">
          <div className="campo-grupo">
            <label>Seu Nome Completo *</label>
            <input
              type="text"
              required
              placeholder="Ex.: Cristian Machado"
              value={contribuinteNome}
              onChange={(e) => setContribuinteNome(e.target.value)}
            />
          </div>

          <div className="campo-grupo">
            <label>Vínculo / Papel *</label>
            <select
              className="input-select"
              value={contribuinteVinculo}
              onChange={(e) => setContribuinteVinculo(e.target.value)}
            >
              <option value="Estudante">Estudante</option>
              <option value="Pesquisador(a)">Pesquisador(a)</option>
              <option value="Educador(a) / Professor(a)">Educador(a) / Professor(a)</option>
              <option value="Liderança / Comunidade Indígena">
                Liderança / Comunidade Indígena
              </option>
              <option value="Colaborador(a) Cultural">Colaborador(a) Cultural</option>
            </select>
          </div>
        </div>

        <div className="campo-grupo campo-espaco">
          <label>Instituição, Aldeia ou Cidade / UF</label>
          <input
            type="text"
            placeholder="Ex.: Tubarão / SC, UFSC, Aldeia..."
            value={contribuinteInstituicao}
            onChange={(e) => setContribuinteInstituicao(e.target.value)}
          />
        </div>
      </div>

      <div className="form-acoes">
        <button type="button" className="btn-secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="btn-primario-org">
          Enviar para Análise da Equipe
        </button>
      </div>
    </form>
  );
}