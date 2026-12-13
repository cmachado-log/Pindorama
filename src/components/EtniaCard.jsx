export function EtniaCard({ etnia, onEditar, onExcluir, onVerDetalhes }) {
  return (
    <article
      className="painel-etnia"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '430px',
        borderRadius: '24px',
        overflow: 'hidden',
        backgroundColor: '#162a1e',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        marginBottom: '2rem',
        boxShadow: '0 18px 40px rgba(22, 42, 30, 0.22)',
      }}
    >
      {etnia.imagemCapaUrl && (
        <img
          src={etnia.imagemCapaUrl}
          alt={`Cultura ${etnia.nome}`}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 25%',
            zIndex: 0,
          }}
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      )}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(13, 26, 18, 0.96) 0%, rgba(13, 26, 18, 0.78) 48%, rgba(13, 26, 18, 0.15) 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: '1.25rem',
          right: '1.25rem',
          zIndex: 3,
          display: 'flex',
          gap: '0.5rem',
        }}
      >
        <button
          type="button"
          onClick={() => onEditar(etnia)}
          style={{
            background: 'rgba(13, 26, 18, 0.72)',
            backdropFilter: 'blur(6px)',
            color: '#faf6ee',
            border: '1px solid rgba(250, 246, 238, 0.3)',
            padding: '0.45rem 0.95rem',
            borderRadius: '999px',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Editar
        </button>
        <button
          type="button"
          onClick={() => onExcluir(etnia.id)}
          style={{
            background: 'rgba(216, 100, 58, 0.9)',
            color: '#ffffff',
            border: 'none',
            padding: '0.45rem 0.95rem',
            borderRadius: '999px',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Remover
        </button>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '2.25rem 2.5rem',
          maxWidth: '780px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '0.85rem',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
          <span
            style={{
              background: 'rgba(229, 169, 59, 0.25)',
              border: '1px solid rgba(229, 169, 59, 0.55)',
              color: '#f7d082',
              padding: '0.3rem 0.85rem',
              borderRadius: '999px',
              fontSize: '0.82rem',
              fontWeight: 600,
            }}
          >
            {etnia.regiao} • {etnia.estado}
          </span>
          <span
            style={{
              background: 'rgba(250, 246, 238, 0.16)',
              border: '1px solid rgba(250, 246, 238, 0.3)',
              color: '#faf6ee',
              padding: '0.3rem 0.85rem',
              borderRadius: '999px',
              fontSize: '0.82rem',
              fontWeight: 500,
            }}
          >
            Tronco {etnia.troncoLinguistico}
          </span>
        </div>

        <h2
          style={{
            fontSize: '2.2rem',
            lineHeight: 1.15,
            color: '#faf6ee',
            margin: 0,
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.5)',
          }}
        >
          {etnia.nome}
        </h2>

        <p
          style={{
            color: 'rgba(250, 246, 238, 0.92)',
            fontSize: '1.02rem',
            lineHeight: 1.6,
            margin: 0,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {etnia.historia}
        </p>

        <button
          type="button"
          onClick={() => onVerDetalhes(etnia)}
          style={{
            marginTop: '0.4rem',
            background: '#d8643a',
            color: '#ffffff',
            border: 'none',
            padding: '0.75rem 1.4rem',
            borderRadius: '999px',
            fontSize: '0.92rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Conhecer dossiê completo, terras e glossário →
        </button>
      </div>
    </article>
  )
}
