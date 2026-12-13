import { useState, useEffect } from 'react'

export function EtniaForm({ etniaEditando, onSalvar, onCancelar }) {
  const [nome, setNome] = useState('')
  const [regiao, setRegiao] = useState('')
  const [estado, setEstado] = useState('')
  const [troncoLinguistico, setTroncoLinguistico] = useState('')
  const [historia, setHistoria] = useState('')
  const [imagemCapaUrl, setImagemCapaUrl] = useState('')

  useEffect(() => {
    if (etniaEditando) {
      setNome(etniaEditando.nome || '')
      setRegiao(etniaEditando.regiao || '')
      setEstado(etniaEditando.estado || '')
      setTroncoLinguistico(etniaEditando.troncoLinguistico || '')
      setHistoria(etniaEditando.historia || '')
      setImagemCapaUrl(etniaEditando.imagemCapaUrl || '')
    } else {
      setNome('')
      setRegiao('')
      setEstado('')
      setTroncoLinguistico('')
      setHistoria('')
      setImagemCapaUrl('')
    }
  }, [etniaEditando])

  function handleSubmit(e) {
    e.preventDefault()
    onSalvar({
      id: etniaEditando?.id,
      nome,
      regiao,
      estado,
      troncoLinguistico,
      historia,
      imagemCapaUrl
    })
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <div className="form-cabecalho">
        <span className="badge-urucum">{etniaEditando ? 'Editando Registro' : 'Novo Registro'}</span>
        <h2>{etniaEditando ? `Editar Povo ${etniaEditando.nome}` : 'Cadastrar Povo Originário'}</h2>
        <p>Preencha as informações culturais, geográficas e históricas para o acervo.</p>
      </div>

      <div className="campos-grid">
        <div className="campo-grupo">
          <label>Nome do Povo / Etnia</label>
          <input type="text" placeholder="Ex: Guarani Mbya, Xokleng, Yanomami" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>

        <div className="campo-grupo">
          <label>Região</label>
          <select value={regiao} onChange={(e) => setRegiao(e.target.value)} required className="input-select">
            <option value="">Selecione a região...</option>
            <option value="Norte">Norte</option>
            <option value="Nordeste">Nordeste</option>
            <option value="Centro-Oeste">Centro-Oeste</option>
            <option value="Sudeste">Sudeste</option>
            <option value="Sul">Sul</option>
          </select>
        </div>

        <div className="campo-grupo">
          <label>Estado(s)</label>
          <input type="text" placeholder="Ex: Santa Catarina, Amazonas" value={estado} onChange={(e) => setEstado(e.target.value)} required />
        </div>

        <div className="campo-grupo">
          <label>Tronco Linguístico</label>
          <input type="text" placeholder="Ex: Tupi-Guarani, Macro-Jê, Aruak" value={troncoLinguistico} onChange={(e) => setTroncoLinguistico(e.target.value)} required />
        </div>
      </div>

      <div className="campo-grupo campo-espaco">
        <label>Link da Imagem de Capa (Opcional)</label>
        <input type="url" placeholder="https://..." value={imagemCapaUrl} onChange={(e) => setImagemCapaUrl(e.target.value)} />
      </div>

      <div className="campo-grupo campo-espaco">
        <label>História, Língua e Tradições</label>
        <textarea placeholder="Conte sobre o modo de vida, território, arte e memória deste povo..." value={historia} onChange={(e) => setHistoria(e.target.value)} required />
      </div>

      <div className="form-acoes">
        <button type="button" className="btn-secundario" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn-primario-org">{etniaEditando ? 'Salvar Alterações' : 'Salvar no Acervo'}</button>
      </div>
    </form>
  )
}
