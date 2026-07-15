import React from "react";

export default function TransferOffers({ ofertas = [], onAceitarOferta, onRecusarOferta }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "25px", animation: "sportsPageIn 0.28s ease both" }}>
      <h4 style={{ fontSize: "16px", fontWeight: "800", color: "var(--heading)", display: "flex", alignItems: "center", gap: "8px" }}>
        💼 Central de Negociações e Propostas ({ofertas.length})
      </h4>

      {ofertas.length === 0 ? (
        <div style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "20px",
          textAlign: "center",
          color: "var(--muted)",
          fontSize: "14px",
          boxShadow: "var(--shadow-soft)"
        }}>
          Nenhuma proposta oficial recebida nas últimas rodadas. Avança no campeonato para atrair o interesse de outros clubes!
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {ofertas.map((oferta) => (
            <div
              key={oferta.id}
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "14px",
                padding: "16px",
                boxShadow: "var(--shadow-soft)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "15px",
                position: "relative",
                overflow: "hidden"
              }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: "4px", backgroundColor: "var(--blue)" }} />
              
              <div>
                <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--blue)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Proposta de: {oferta.clubeProponente}
                </span>
                <h5 style={{ fontSize: "15px", fontWeight: "750", color: "var(--heading)", margin: "2px 0 6px 0" }}>
                  Interesse em: {oferta.jogadorNome} ({oferta.jogadorPosicao})
                </h5>
                <div style={{ fontSize: "13px", color: "var(--body)" }}>
                  Oferecem: <strong style={{ color: "var(--green-strong)" }}>🪙 {oferta.valorOferecido.toFixed(2)}</strong>
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  onClick={() => onRecusarOferta(oferta.id)}
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--orange) 10%, var(--surface-soft))",
                    color: "var(--orange)",
                    border: "1px solid var(--border)",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    fontWeight: "700",
                    fontSize: "13px",
                    cursor: "pointer"
                  }}
                >
                  Recusar
                </button>
                <button
                  onClick={() => onAceitarOferta(oferta)}
                  style={{
                    backgroundColor: "var(--ink)",
                    color: "var(--surface)",
                    border: "none",
                    padding: "8px 16px",
                    borderRadius: "8px",
                    fontWeight: "700",
                    fontSize: "13px",
                    cursor: "pointer"
                  }}
                >
                  Aceitar Venda
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}