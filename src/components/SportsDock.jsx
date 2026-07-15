import React from "react";

// Ícones SVG originais extraídos do código nativo
const HomeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 11.5 12 4l9 7.5M5.5 10v9h13v-9M9.5 19v-5h5v5" />
  </svg>
);

const MarketIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3h10a2 2 0 0 1 2 2v16H8a2 2 0 0 1-2-2V3ZM8 17h10M10 7h5M10 11h5" />
  </svg>
);

const MatchIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 4h8v4a4 4 0 0 1-8 0V4ZM8 6H5v1a4 4 0 0 0 4 4M16 6h3v1a4 4 0 0 1-4 4M12 12v4M8 20h8M9 16h6" />
  </svg>
);

const ProfileIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
  </svg>
);

export default function SportsDock({ currentTab, onTabChange, activeProfile }) {
  const tabs = [
    { id: "table", label: "Campeonato", icon: <HomeIcon /> },
    { id: "market", label: "Mercado", icon: <MarketIcon /> },
    { id: "matches", label: "Jogar", icon: <MatchIcon /> },
    { id: "profile", label: "Meu Perfil", icon: <ProfileIcon />, isProfile: true }
  ];

  return (
    <div style={{
      position: "fixed",
      left: "50%",
      bottom: "24px",
      transform: "translateX(-50%)",
      width: "min(calc(100% - 32px), 620px)",
      height: "70px",
      padding: "8px",
      display: "flex",
      alignItems: "center",
      gap: "4px",
      zIndex: 40,
      borderRadius: "26px",
      backgroundColor: "color-mix(in srgb, var(--surface) 88%, transparent)",
      border: "1px solid var(--border)",
      boxShadow: "var(--shadow-float)",
      backdropFilter: "blur(24px) saturate(150%)",
      WebkitBackdropFilter: "blur(24px) saturate(150%)"
    }}>
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            style={{
              minWidth: "68px",
              flex: 1,
              height: "54px",
              position: "relative",
              border: 0,
              borderRadius: "19px",
              backgroundColor: isActive ? "color-mix(in srgb, var(--green) 14%, var(--surface-soft))" : "transparent",
              color: isActive ? "var(--heading)" : "var(--muted)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "4px",
              cursor: "pointer",
              fontWeight: isActive ? "700" : "500",
              transition: "background .18s ease, color .18s ease"
            }}
          >
            {tab.isProfile && activeProfile?.avatar ? (
              <div style={{
                width: "24px",
                height: "24px",
                borderRadius: "50%",
                overflow: "hidden",
                border: isActive ? "2px solid var(--green)" : "1px solid var(--border)"
              }}>
                <img src={activeProfile.avatar} alt="Avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ) : (
              tab.icon
            )}
            <span style={{ fontSize: "11px" }}>{tab.label}</span>
            
            {isActive && (
              <div style={{
                position: "absolute",
                bottom: "3px",
                width: "18px",
                height: "3px",
                borderRadius: "99px",
                background: "var(--green)",
                boxShadow: "0 0 14px color-mix(in srgb, var(--green) 75%, transparent)"
              }} />
            )}
          </button>
        );
      })}
    </div>
  );
}