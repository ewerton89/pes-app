import React from "react";

export default function SquadSection({ elenco, onDispensar, onPlayerSelect }) {
  return (
    <div style={{ 
      backgroundColor: "var(--surface-sand)", 
      padding: "20px", 
      borderRadius: "12px", 
      marginBottom: "30px", 
      border: "1px solid var(--border)",
      boxShadow: "0 2px 8px rgba(0,0,0,0.02)"
    }}>
      <h2 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "15px", color: "var(--heading)" }}>
        Meu Elenco ({elenco.length} Jogadores)
      </h2>
      
      {elenco.length === 0 ? (
        <p style={{ color: "var(--muted)", fontStyle: "italic", fontSize: "14px" }}>
          Nenhum jogador contratado ainda. Vai ao mercado abaixo!
        </p>
      ) : (
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {elenco.map((jog) => (
            <div 
              key={jog.id} 
              style={{ 
                backgroundColor: "var(--surface)", 
                padding: "8px 14px", 
                borderRadius: "20px",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "14px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.02)"
              }}
            >
              {/* Clicar no nome do jogador no elenco também abre a ficha técnica */}
              <span 
                onClick={() => onPlayerSelect(jog)}
                style={{ cursor: "pointer", fontWeight: "600", color: "var(--body)" }}
              >
                {jog.name} <small style={{ color: "var(--orange)", marginLeft: "4px" }}>🪙{jog.value}</small>
              </span>
              
              <button 
                onClick={() => onDispensar(jog)} 
                style={{ 
                  border: "none", 
                  background: "none", 
                  color: "var(--orange)", 
                  cursor: "pointer", 
                  fontWeight: "bold", 
                  padding: "0 4px",
                  fontSize: "14px"
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}