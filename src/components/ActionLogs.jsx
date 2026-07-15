import React from "react";

export default function ActionLogs({ logs, onClearLogs }) {
  return (
    <div style={{
      backgroundColor: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "12px",
      padding: "20px",
      marginTop: "25px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.02)"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: "700", color: "var(--heading)" }}>
          📜 Histórico de Atividades
        </h3>
        {logs.length > 0 && (
          <button 
            onClick={onClearLogs}
            style={{
              background: "none",
              border: "none",
              color: "var(--orange)",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "600"
            }}
          >
            Limpar Histórico
          </button>
        )}
      </div>

      <div style={{ 
        maxHeight: "150px", 
        overflowY: "auto", 
        display: "flex", 
        flexDirection: "column", 
        gap: "8px",
        paddingRight: "5px"
      }}>
        {logs.length === 0 ? (
          <p style={{ color: "var(--muted)", fontSize: "13px", fontStyle: "italic", textAlign: "center", padding: "10px 0" }}>
            Nenhuma atividade registrada ainda.
          </p>
        ) : (
          logs.map((log) => (
            <div 
              key={log.id} 
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 12px",
                backgroundColor: "var(--canvas)",
                borderRadius: "6px",
                border: "1px solid var(--border)",
                fontSize: "13px"
              }}
            >
              <span style={{ color: "var(--body)" }}>{log.mensagem}</span>
              <span style={{ color: "var(--muted)", fontSize: "11px" }}>{log.hora}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}