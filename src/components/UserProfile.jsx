import React, { useState } from "react";

export default function UserProfile({ perfis, perfilAtivoId, onSelecionarPerfil, onCriarPerfil }) {
  const [novoNome, setNovoNome] = useState("");
  const [novoClube, setNovoClube] = useState("");
  const [corSelecionada, setCorSelecionada] = useState("var(--green)");

  const perfilAtivo = perfis.find(p => p.id === perfilAtivoId) || perfis[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!novoNome.trim() || !novoClube.trim()) {
      alert("Por favor, preenche o teu nome de Treinador e o nome do Clube!");
      return;
    }
    onCriarPerfil(novoNome.trim(), novoClube.trim(), corSelecionada);
    setNovoNome("");
    setNovoClube("");
  };

  const coresDisponiveis = [
    { nome: "Verde", valor: "var(--green)" },
    { nome: "Azul", valor: "var(--blue)" },
    { nome: "Laranja", valor: "var(--orange)" },
    { nome: "Amarelo", valor: "var(--yellow)" }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "25px", animation: "sportsPageIn 0.28s ease both" }}>
      
      {/* Painel do Perfil Ativo */}
      {perfilAtivo && (
        <div style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          padding: "24px",
          boxShadow: "var(--shadow-soft)",
          display: "flex",
          alignItems: "center",
          gap: "20px",
          position: "relative",
          overflow: "hidden"
        }}>
          {/* Faixa decorativa com a cor do clube */}
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            bottom: 0,
            width: "6px",
            backgroundColor: perfilAtivo.color || "var(--green)"
          }} />

          {/* Avatar dinâmico baseado em iniciais */}
          <div style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            backgroundColor: perfilAtivo.color || "var(--green)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            fontWeight: "800",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
          }}>
            {perfilAtivo.club.substring(0, 2).toUpperCase()}
          </div>

          <div style={{ flex: 1 }}>
            <span style={{ fontSize: "12px", fontWeight: "700", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Treinador Ativo
            </span>
            <h3 style={{ fontSize: "20px", fontWeight: "800", color: "var(--heading)", margin: "2px 0 4px 0" }}>
              {perfilAtivo.name}
            </h3>
            <div style={{ display: "flex", gap: "12px", fontSize: "14px", color: "var(--body)" }}>
              <span>🏟️ <strong>{perfilAtivo.club}</strong></span>
              <span>•</span>
              <span style={{ color: "var(--green-strong)", fontWeight: "700" }}>
                🪙 {parseFloat(perfilAtivo.coins || 0).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Seletor de Perfis Salvos */}
      <div style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "var(--shadow-soft)"
      }}>
        <h4 style={{ fontSize: "15px", fontWeight: "700", color: "var(--heading)", marginBottom: "12px" }}>
          📂 Trocar de Carreira / Gravação
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {perfis.map((p) => (
            <div
              key={p.id}
              onClick={() => onSelecionarPerfil(p.id)}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 16px",
                backgroundColor: p.id === perfilAtivoId ? "var(--surface-soft)" : "var(--canvas)",
                borderRadius: "10px",
                border: p.id === perfilAtivoId ? `1.5px solid ${p.color}` : "1px solid var(--border)",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              <div>
                <strong style={{ color: "var(--heading)" }}>{p.club}</strong>
                <span style={{ marginLeft: "8px", fontSize: "13px", color: "var(--muted)" }}>({p.name})</span>
              </div>
              <span style={{ fontWeight: "700", color: "var(--green-strong)", fontSize: "14px" }}>
                🪙 {parseFloat(p.coins || 0).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Criar Novo Perfil */}
      <div style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "var(--shadow-soft)"
      }}>
        <h4 style={{ fontSize: "15px", fontWeight: "700", color: "var(--heading)", marginBottom: "15px" }}>
          🎮 Iniciar Nova Carreira (Master League)
        </h4>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "var(--muted)" }}>Nome do Treinador</label>
            <input
              type="text"
              value={novoNome}
              onChange={(e) => setNovoNome(e.target.value)}
              placeholder="Ex: Vanderlei Luxemburgo"
              style={{ padding: "10px", borderRadius: "8px", border: "1px solid var(--border)", backgroundColor: "var(--canvas)", color: "var(--heading)" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "var(--muted)" }}>Nome do Clube</label>
            <input
              type="text"
              value={novoClube}
              onChange={(e) => setNovoClube(e.target.value)}
              placeholder="Ex: Manchado Patch FC"
              style={{ padding: "10px", borderRadius: "8px", border: "1px solid var(--border)", backgroundColor: "var(--canvas)", color: "var(--heading)" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "var(--muted)" }}>Cor Identitária da Equipa</label>
            <div style={{ display: "flex", gap: "10px" }}>
              {coresDisponiveis.map((c) => (
                <button
                  key={c.valor}
                  type="button"
                  onClick={() => setCorSelecionada(c.valor)}
                  style={{
                    flex: 1,
                    padding: "8px",
                    backgroundColor: c.valor,
                    color: "#fff",
                    border: corSelecionada === c.valor ? "2px solid var(--ink)" : "2px solid transparent",
                    borderRadius: "8px",
                    fontWeight: "700",
                    fontSize: "12px",
                    cursor: "pointer"
                  }}
                >
                  {c.nome}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            style={{
              marginTop: "5px",
              padding: "12px",
              backgroundColor: "var(--ink)",
              color: "var(--surface)",
              border: "none",
              borderRadius: "8px",
              fontWeight: "700",
              cursor: "pointer"
            }}
          >
            + Criar e Entrar na Carreira
          </button>
        </form>
      </div>

    </div>
  );
}