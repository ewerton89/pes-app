import React from "react";

export default function PositionFilter({ posicaoSelecionada, onPosicaoChange, listaJogadores }) {
  // 🌟 Extraímos todas as posições únicas que existem na nossa base de dados
  const posicoesUnicas = ["TODAS", ...new Set(listaJogadores.map((j) => j.position).filter(Boolean))];

  return (
    <div style={{ marginBottom: "20px" }}>
      <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#343433" }}>
        Filtrar por Posição:
      </label>
      
      <div style={{
        display: "flex",
        gap: "8px",
        flexWrap: "wrap", // Faz os botões quebrarem de linha se não couberem na tela
      }}>
        {posicoesUnicas.map((pos) => {
          const isActive = posicaoSelecionada === pos;
          return (
            <button
              key={pos}
              onClick={() => onPosicaoChange(pos)}
              style={{
                padding: "8px 16px",
                fontSize: "14px",
                fontWeight: "600",
                borderRadius: "20px",
                border: isActive ? "1px solid #0086fc" : "1px solid #e9e4dd",
                backgroundColor: isActive ? "#0086fc" : "#ffffff",
                color: isActive ? "#ffffff" : "#474645",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {pos}
            </button>
          );
        })}
      </div>
    </div>
  );
}