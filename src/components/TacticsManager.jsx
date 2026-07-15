import React from "react";

export default function TacticsManager({ formacao, onFormacaoChange, elenco, titulares, onToggleTitular }) {
  
  // Mapeamento de quantas vagas existem por posição em cada formação
  const vagasPorFormacao = {
    "4-4-2": { GK: 1, CBT: 2, SB: 2, DMF: 2, AMF: 0, CMF: 0, WG: 0, CF: 2, SS: 0 },
    "4-3-3": { GK: 1, CBT: 2, SB: 2, DMF: 1, AMF: 0, CMF: 2, WG: 2, CF: 1, SS: 0 },
    "3-5-2": { GK: 1, CBT: 3, SB: 0, DMF: 2, AMF: 1, CMF: 2, WG: 0, CF: 2, SS: 0 }
  };

  const limiteTitulares = 11;

  const handleToggle = (jogador) => {
    const isTitular = titulares.some((id) => id === jogador.id);
    
    // Se não for titular e tentar adicionar, checa o limite de 11
    if (!isTitular && titulares.length >= limiteTitulares) {
      alert("O teu 11 Inicial já está cheio! Remove alguém primeiro.");
      return;
    }

    onToggleTitular(jogador.id);
  };

  return (
    <div style={{ 
      backgroundColor: "var(--surface)", 
      padding: "20px", 
      borderRadius: "12px", 
      marginBottom: "25px",
      border: "1px solid var(--border)",
      boxShadow: "0 4px 12px rgba(0,0,0,0.02)"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: "700", color: "var(--heading)" }}>
          Estratégia e Escalação ({titulares.length}/{limiteTitulares} Titulares)
        </h3>
        
        {/* Seletor de Formações */}
        <select 
          value={formacao} 
          onChange={(e) => onFormacaoChange(e.target.value)}
          style={{ 
            padding: "6px 12px", 
            borderRadius: "6px", 
            border: "1px solid var(--border)", 
            backgroundColor: "var(--canvas)",
            fontWeight: "600"
          }}
        >
          <option value="4-4-2">Formação 4-4-2</option>
          <option value="4-3-3">Formação 4-3-3</option>
          <option value="3-5-2">Formação 3-5-2</option>
        </select>
      </div>

      {elenco.length === 0 ? (
        <p style={{ color: "var(--muted)", fontSize: "13px", fontStyle: "italic" }}>
          Contrata atletas para gerires a tua escalação.
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {elenco.map((jogador) => {
            const ehTitular = titulares.includes(jogador.id);
            return (
              <div 
                key={jogador.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 12px",
                  backgroundColor: ehTitular ? "rgba(0, 134, 252, 0.05)" : "var(--canvas)",
                  borderRadius: "8px",
                  border: ehTitular ? "1px solid var(--blue)" : "1px solid var(--border)"
                }}
              >
                <div>
                  <span style={{ 
                    fontWeight: "bold", 
                    color: ehTitular ? "var(--blue)" : "var(--body)",
                    marginRight: "8px"
                  }}>
                    {ehTitular ? "[TITULAR]" : "[RESERVA]"}
                  </span>
                  <strong>{jogador.name}</strong> <small style={{ color: "var(--muted)" }}>({jogador.position})</small>
                </div>

                <button
                  onClick={() => handleToggle(jogador)}
                  style={{
                    padding: "4px 10px",
                    borderRadius: "4px",
                    border: "none",
                    backgroundColor: ehTitular ? "var(--orange)" : "var(--blue)",
                    color: "white",
                    fontSize: "12px",
                    fontWeight: "bold",
                    cursor: "pointer"
                  }}
                >
                  {ehTitular ? "Mover p/ Banco" : "Promover a Titular"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}