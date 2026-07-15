import React, { useState } from "react";

export default function MatchSimulator({ elenco, coins, onWinRecompensa }) {
  // Estados para controlar o estado da partida atual
  const [jogando, setJogando] = useState(false);
  const [resultado, setResultado] = useState(null);

  // Calcula a força do time baseado no OVR dos titulares escalados
  const forcaTime = elenco.length > 0 
    ? Math.round(elenco.reduce((acc, jog) => acc + jog.overall, 0) / elenco.length)
    : 0;

  const simularPartida = () => {
    if (elenco.length === 0) {
      alert("Precisas de escalar pelo menos 1 jogador no teu 11 Inicial para jogar!");
      return;
    }

    setJogando(true);
    setResultado(null);

    // Simula um delay de 1.5 segundos para dar emoção de "carregamento"
    setTimeout(() => {
      // Força do adversário aleatória entre 60 e 85
      const forcaAdversario = Math.floor(Math.random() * (85 - 60 + 1)) + 60;
      
      // Placar aleatório baseado nas forças
      const golsTime = Math.floor(Math.random() * (forcaTime > forcaAdversario ? 4 : 2));
      const golsAdversario = Math.floor(Math.random() * (forcaAdversario > forcaTime ? 4 : 2));

      let premio = 0;
      let statusText = "";
      let corStatus = "";

      if (golsTime > golsAdversario) {
        premio = 25.00;
        statusText = `🏆 VITÓRIA! O teu time dominou o campo. Ganhaste 🪙${premio.toFixed(2)}`;
        corStatus = "var(--green)";
      } else if (golsTime === golsAdversario) {
        premio = 10.00;
        statusText = `🤝 EMPATE! Um jogo tenso e muito equilibrado. Ganhaste 🪙${premio.toFixed(2)}`;
        corStatus = "var(--yellow)";
      } else {
        premio = 0;
        statusText = "❌ DERROTA! O adversário foi superior taticamente. Mais sorte na próxima!";
        corStatus = "var(--orange)";
      }

      // Envia a recompensa para o estado global do App
      onWinRecompensa(premio);

      // Define o resultado para exibir na tela
      setResultado({
        placar: `${golsTime} - ${golsAdversario}`,
        oponenteOvr: forcaAdversario,
        statusText,
        corStatus
      });
      setJogando(false);
    }, 1500);
  };

  return (
    <div style={{
      backgroundColor: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "12px",
      padding: "24px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
      textAlign: "center"
    }}>
      <h2 style={{ fontSize: "20px", fontWeight: "800", marginBottom: "10px", color: "var(--heading)" }}>
        🎮 Simulador de Confrontos
      </h2>
      <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "20px" }}>
        Enfrenta equipas aleatórias da IA para testar a tua tática e acumular moedas.
      </p>

      {/* Painel de Força do Time */}
      <div style={{
        display: "flex",
        justifyContent: "space-around",
        backgroundColor: "var(--surface-sand)",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "25px",
        border: "1px solid var(--border)"
      }}>
        <div>
          <div style={{ fontSize: "12px", color: "var(--muted)", fontWeight: "bold", textTransform: "uppercase" }}>Jogadores Escalados</div>
          <div style={{ fontSize: "22px", fontWeight: "800", color: "var(--ink)" }}>{elenco.length} <span style={{fontSize: "14px", color: "var(--muted)"}}>/11</span></div>
        </div>
        <div style={{ borderLeft: "1px solid var(--border)" }}></div>
        <div>
          <div style={{ fontSize: "12px", color: "var(--muted)", fontWeight: "bold", textTransform: "uppercase" }}>Força Média (OVR)</div>
          <div style={{ fontSize: "22px", fontWeight: "800", color: "var(--blue)" }}>{forcaTime}</div>
        </div>
      </div>

      {/* Botão de Ação */}
      <button
        onClick={simularPartida}
        disabled={jogando || elenco.length === 0}
        style={{
          backgroundColor: elenco.length === 0 ? "var(--border)" : "var(--ink)",
          color: elenco.length === 0 ? "var(--muted)" : "var(--surface)",
          border: "none",
          padding: "14px 28px",
          fontSize: "16px",
          fontWeight: "700",
          borderRadius: "8px",
          cursor: elenco.length === 0 || jogando ? "not-allowed" : "pointer",
          width: "100%",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}
      >
        {jogando ? "⏱️ Simulando 90 minutos..." : "Iniciar Partida Contra IA"}
      </button>

      {/* Painel do Placar e Resultado Dinâmico */}
      {resultado && (
        <div style={{
          marginTop: "25px",
          padding: "20px",
          borderRadius: "8px",
          border: `2px dashed ${resultado.corStatus}`,
          backgroundColor: "var(--canvas)",
          animation: "fadeIn 0.3s ease-in-out"
        }}>
          <div style={{ fontSize: "12px", color: "var(--muted)", fontWeight: "bold" }}>
            CONFRONTO DIRETO (Adversário OVR: {resultado.oponenteOvr})
          </div>
          <div style={{ fontSize: "36px", fontWeight: "900", letterSpacing: "4px", margin: "10px 0", color: "var(--heading)" }}>
            {resultado.placar}
          </div>
          <div style={{ 
            color: "white", 
            backgroundColor: resultado.corStatus, 
            padding: "8px 12px", 
            borderRadius: "6px", 
            fontWeight: "700",
            fontSize: "14px",
            display: "inline-block"
          }}>
            {resultado.statusText}
          </div>
        </div>
      )}
    </div>
  );
}