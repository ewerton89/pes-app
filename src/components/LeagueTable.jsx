import React from "react";

export default function LeagueTable({ tabela, rodadaAtual, totalRodadas, onSimularRodada, elencoValido }) {
  // Ordena a tabela por Pts, depois por Vitórias, depois por Saldo de Golos
  const tabelaOrdenada = [...tabela].sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.v !== a.v) return b.v - a.v;
    return (b.gm - b.gs) - (a.gm - a.gs);
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px", animation: "sportsPageIn 0.28s ease both" }}>
      
      {/* Widget de Controlo da Rodada */}
      <div style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "var(--shadow-soft)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "var(--muted)", textTransform: "uppercase" }}>Estado do Torneio</span>
          <h3 style={{ fontSize: "18px", fontWeight: "800", color: "var(--heading)" }}>
            Rodada {rodadaAtual} <span style={{ color: "var(--muted)", fontSize: "14px" }}>de {totalRodadas}</span>
          </h3>
        </div>

        <button
          onClick={onSimularRodada}
          disabled={rodadaAtual > totalRodadas || !elencoValido}
          style={{
            backgroundColor: !elencoValido || rodadaAtual > totalRodadas ? "var(--surface-sand)" : "var(--ink)",
            color: !elencoValido || rodadaAtual > totalRodadas ? "var(--muted)" : "var(--surface)",
            border: "none",
            padding: "12px 24px",
            borderRadius: "10px",
            fontWeight: "700",
            cursor: !elencoValido || rodadaAtual > totalRodadas ? "not-allowed" : "pointer"
          }}
        >
          {rodadaAtual > totalRodadas ? "🏆 Campeonato Concluído" : "⚽ Simular Rodada da Liga"}
        </button>
      </div>

      {!elencoValido && (
        <div style={{ padding: "12px", backgroundColor: "color-mix(in srgb, var(--orange) 12%, transparent)", color: "var(--orange)", borderRadius: "8px", fontSize: "13px", fontWeight: "600", border: "1px solid var(--border)" }}>
          ⚠️ Atenção: Precisas de ter exatamente 11 jogadores escalados como Titulares no Mercado para poderes simular e jogar na Liga!
        </div>
      )}

      {/* Tabela de Classificação Premium */}
      <div style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "var(--shadow-soft)",
        overflowX: "auto"
      }}>
        <h4 style={{ fontSize: "16px", fontWeight: "800", color: "var(--heading)", marginBottom: "15px" }}>
          📊 Tabela de Classificação Geral
        </h4>
        
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted)", fontWeight: "700" }}>
              <th style={{ padding: "10px 5px", width: "40px" }}>#</th>
              <th style={{ padding: "10px" }}>Clube</th>
              <th style={{ padding: "10px", textTransform: "uppercase", width: "45px" }}>Pts</th>
              <th style={{ padding: "10px", textTransform: "uppercase", width: "40px" }}>J</th>
              <th style={{ padding: "10px", textTransform: "uppercase", width: "40px" }}>V</th>
              <th style={{ padding: "10px", textTransform: "uppercase", width: "40px" }}>E</th>
              <th style={{ padding: "10px", textTransform: "uppercase", width: "40px" }}>D</th>
              <th style={{ padding: "10px", textTransform: "uppercase", width: "50px" }}>SG</th>
            </tr>
          </thead>
          <tbody>
            {tabelaOrdenada.map((time, index) => {
              const isUser = time.isUser;
              const saldo = time.gm - time.gs;
              return (
                <tr 
                  key={time.nome} 
                  style={{ 
                    borderBottom: "1px solid var(--border)",
                    backgroundColor: isUser ? "color-mix(in srgb, var(--green) 6%, transparent)" : "transparent",
                    fontWeight: isUser ? "700" : "500",
                    color: isUser ? "var(--heading)" : "var(--body)"
                  }}
                >
                  <td style={{ padding: "12px 5px", fontWeight: "800", color: index < 3 ? "var(--green-strong)" : "var(--muted)" }}>
                    {index + 1}
                  </td>
                  <td style={{ padding: "12px" }}>
                    {time.nome} {isUser && "⭐"}
                  </td>
                  <td style={{ padding: "12px", fontWeight: "800", color: "var(--heading)" }}>{time.pts}</td>
                  <td style={{ padding: "12px" }}>{time.j}</td>
                  <td style={{ padding: "12px" }}>{time.v}</td>
                  <td style={{ padding: "12px" }}>{time.e}</td>
                  <td style={{ padding: "12px" }}>{time.d}</td>
                  <td style={{ padding: "12px", color: saldo > 0 ? "var(--green-strong)" : saldo < 0 ? "var(--orange)" : "var(--muted)" }}>
                    {saldo > 0 ? `+${saldo}` : saldo}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}