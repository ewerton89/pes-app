import React, { useState } from "react";

export default function PlayersList({ players, onContratar, onPlayerSelect }) {
  // 🌟 Estado para controlar qual página o utilizador está a ver
  const [paginaAtual, setPaginaAtual] = useState(1);
  const jogadoresPorPagina = 10;

  // Lógica para calcular quais jogadores vão aparecer nesta página
  const indiceUltimoJogador = paginaAtual * jogadoresPorPagina;
  const indicePrimeiroJogador = indiceUltimoJogador - jogadoresPorPagina;
  const jogadoresDaPagina = players.slice(indicePrimeiroJogador, indiceUltimoJogador);

  // Calcula o total de páginas necessário
  const totalPaginas = Math.ceil(players.length / jogadoresPorPagina);

  // Função para mudar de página e fazer o scroll subir de volta
  const mudarPagina = (numeroDaPagina) => {
    setPaginaAtual(numeroDaPagina);
  };

  // Se o filtro mudar e a página atual ficar vazia, volta para a página 1
  if (paginaAtual > totalPaginas && totalPaginas > 0) {
    setPaginaAtual(1);
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Lista de Atletas</h2>
      
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        border: "1px solid var(--border)",
        padding: "10px",
        borderRadius: "8px",
        backgroundColor: "var(--surface)"
      }}>
        {jogadoresDaPagina.length === 0 ? (
          <p style={{ color: "var(--muted)", textAlign: "center", padding: "20px" }}>
            Nenhum jogador encontrado.
          </p>
        ) : (
          jogadoresDaPagina.map((player) => (
            <div 
              key={player.id} 
              style={{
                padding: "10px",
                backgroundColor: "var(--canvas)",
                borderRadius: "6px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                border: "1px solid var(--border)"
              }}
            >
              <div 
                onClick={() => onPlayerSelect(player)}
                style={{ cursor: "pointer", transition: "opacity 0.2s" }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = 0.7}
                onMouseLeave={(e) => e.currentTarget.style.opacity = 1}
              >
                <strong>{player.name}</strong> 
                <span style={{ marginLeft: "10px", color: "var(--muted)", fontSize: "14px" }}>
                  ({player.position})
                </span>
              </div>
              
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ fontSize: "14px", color: "#e67e22", fontWeight: "bold" }}>
                  🪙 {player.value ? player.value.toFixed(2) : "0.00"}
                </div>

                <div style={{ 
                  backgroundColor: "var(--blue)", 
                  color: "white", 
                  padding: "4px 8px", 
                  borderRadius: "4px",
                  fontWeight: "bold",
                  fontSize: "14px"
                }}>
                  OVR: {player.overall}
                </div>

                <button
                  onClick={() => onContratar(player)}
                  style={{
                    backgroundColor: "var(--green)",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: "13px"
                  }}
                >
                  Contratar
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 🌟 Painel de Controlo da Paginação */}
      {totalPaginas > 1 && (
        <div style={{ 
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center", 
          gap: "15px", 
          marginTop: "15px" 
        }}>
          <button
            disabled={paginaAtual === 1}
            onClick={() => mudarPagina(paginaAtual - 1)}
            style={{
              padding: "6px 12px",
              backgroundColor: paginaAtual === 1 ? "var(--border)" : "var(--ink)",
              color: paginaAtual === 1 ? "var(--muted)" : "white",
              border: "none",
              borderRadius: "4px",
              cursor: paginaAtual === 1 ? "not-allowed" : "pointer"
            }}
          >
            ◀ Anterior
          </button>

          <span style={{ fontSize: "14px", fontWeight: "600" }}>
            Página {paginaAtual} de {totalPaginas}
          </span>

          <button
            disabled={paginaAtual === totalPaginas}
            onClick={() => mudarPagina(paginaAtual + 1)}
            style={{
              padding: "6px 12px",
              backgroundColor: paginaAtual === totalPaginas ? "var(--border)" : "var(--ink)",
              color: paginaAtual === totalPaginas ? "var(--muted)" : "white",
              border: "none",
              borderRadius: "4px",
              cursor: paginaAtual === totalPaginas ? "not-allowed" : "pointer"
            }}
          >
            Próximo ▶
          </button>
        </div>
      )}
    </div>
  );
}