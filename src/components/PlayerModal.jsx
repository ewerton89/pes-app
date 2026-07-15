import React from "react";

export default function PlayerModal({ player, onClose }) {
  if (!player) return null;

  // Pegamos os atributos que vêm dentro do JSON do jogador
  const attrs = player.attrs || {};

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
      padding: "20px"
    }}>
      <div style={{
        backgroundColor: "var(--surface)",
        borderRadius: "16px",
        width: "100%",
        maxWidth: "500px",
        padding: "24px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        maxHeight: "90vh",
        overflowY: "auto",
        position: "relative"
      }}>
        {/* Botão de fechar no canto superior */}
        <button 
          onClick={onClose}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            background: "var(--surface-soft)",
            border: "none",
            borderRadius: "50%",
            width: "32px",
            height: "32px",
            cursor: "pointer",
            fontWeight: "bold",
            color: "var(--heading)"
          }}
        >
          X
        </button>

        {/* Cabeçalho do Card */}
        <div style={{ marginBottom: "20px", borderBottom: "1px solid var(--border)", paddingBottom: "15px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: "800", color: "var(--heading)" }}>{player.name}</h2>
          <p style={{ color: "var(--muted)", fontSize: "14px" }}>
            {player.nationality} • {player.club} • {player.age} anos
          </p>
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <span style={{ backgroundColor: "var(--blue)", color: "white", padding: "4px 10px", borderRadius: "6px", fontWeight: "bold", fontSize: "14px" }}>
              POS: {player.position}
            </span>
            <span style={{ backgroundColor: "var(--ink)", color: "white", padding: "4px 10px", borderRadius: "6px", fontWeight: "bold", fontSize: "14px" }}>
              OVR: {player.overall}
            </span>
            <span style={{ backgroundColor: "rgba(230,126,34,0.1)", color: "#e67e22", padding: "4px 10px", borderRadius: "6px", fontWeight: "bold", fontSize: "14px" }}>
              🪙 {player.value || 0}
            </span>
          </div>
        </div>

        {/* Ficha Técnica / Atributos do PES */}
        <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "10px", color: "var(--heading)" }}>Ficha Técnica</h3>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          backgroundColor: "var(--surface-sand)",
          padding: "12px",
          borderRadius: "8px",
          fontSize: "14px",
          marginBottom: "20px"
        }}>
          <div><strong>Pé Favorito:</strong> {player.foot || "N/A"}</div>
          <div><strong>Lado:</strong> {player.favouredSide || "N/A"}</div>
          <div><strong>Altura:</strong> {player.height} cm</div>
          <div><strong>Peso:</strong> {player.weight} kg</div>
          <div><strong>Ataque:</strong> {player.attack || "N/A"}</div>
          <div><strong>Defesa:</strong> {player.defense || "N/A"}</div>
        </div>

        {/* Atributos Principais Habilidades */}
        <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "10px", color: "var(--heading)" }}>Habilidades Físicas e Técnicas</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {Object.entries(attrs).map(([key, val]) => {
            // Função simples para colorir o número ao estilo PES/Bomba Patch (Vermelho/Laranja/Verde)
            let badgeColor = "#27ae60"; // Verde padrão para > 80
            if (val < 70) badgeColor = "#7e7e7d"; // Cinzento
            else if (val < 80) badgeColor = "#e67e22"; // Laranja

            return (
              <div key={key} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "6px 8px",
                borderBottom: "1px solid var(--surface-soft)",
                fontSize: "13px"
              }}>
                <span style={{ textTransform: "capitalize", color: "var(--body)" }}>
                  {key.replace(/([A-Z])/g, ' $1')} {/* Separa nomes como topSpeed para top Speed */}
                </span>
                <span style={{
                  backgroundColor: badgeColor,
                  color: "white",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  fontWeight: "bold",
                  minWidth: "30px",
                  textAlign: "center"
                }}>
                  {val}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}