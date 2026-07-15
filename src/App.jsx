import { useState, useEffect } from "react";
import playersData from "./data/players.json";
import PlayersList from "./components/PlayersList";
import PositionFilter from "./components/PositionFilter";
import MatchSimulator from "./components/MatchSimulator";
import PlayerModal from "./components/PlayerModal";
import SquadSection from "./components/SquadSection";
import TacticsManager from "./components/TacticsManager";
import ActionLogs from "./components/ActionLogs";
import SportsDock from "./components/SportsDock";
import UserProfile from "./components/UserProfile";
import LeagueTable from "./components/LeagueTable";
import TransferOffers from "./components/TransferOffers"; // 🌟 Inclusão do componente de propostas

function App() {
  const [abaAtual, setAbaAtual] = useState("profile");
  const [busca, setBusca] = useState("");
  const [posicao, setPosicao] = useState("TODAS");
  const [jogadorSelecionado, setJogadorSelecionado] = useState(null);
  const [tema, setTema] = useState(() => localStorage.getItem("mp_theme") || "dark");

  const oponentesPadrao = [
    { nome: "Bomba Patch FC", pts: 0, j: 0, v: 0, e: 0, d: 0, gm: 0, gs: 0 },
    { nome: "Manchado Veterans", pts: 0, j: 0, v: 0, e: 0, d: 0, gm: 0, gs: 0 },
    { nome: "Clube do Vinil", pts: 0, j: 0, v: 0, e: 0, d: 0, gm: 0, gs: 0 },
    { nome: "Futebol Raiz AC", pts: 0, j: 0, v: 0, e: 0, d: 0, gm: 0, gs: 0 }
  ];

  const [perfis, setPerfis] = useState(() => {
    const perfisGuardados = localStorage.getItem("mp_perfis");
    return perfisGuardados ? JSON.parse(perfisGuardados) : [
      { 
        id: "default_1", name: "Treinador Master", club: "Manchado FC", coins: 200.00, color: "var(--green)", 
        elenco: [], titulares: [], formacao: "4-4-2", rodada: 1, ofertas: [],
        tabela: [{ nome: "Manchado FC", isUser: true, pts: 0, j: 0, v: 0, e: 0, d: 0, gm: 0, gs: 0 }, ...oponentesPadrao]
      }
    ];
  });
  const [perfilAtivoId, setPerfilAtivoId] = useState(() => localStorage.getItem("mp_perfil_ativo_id") || "default_1");

  const [logs, setLogs] = useState(() => {
    const logsGuardados = localStorage.getItem("mp_logs");
    return logsGuardados ? JSON.parse(logsGuardados) : [];
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", tema);
    localStorage.setItem("mp_theme", tema);
  }, [tema]);

  useEffect(() => { localStorage.setItem("mp_perfis", JSON.stringify(perfis)); }, [perfis]);
  useEffect(() => { localStorage.setItem("mp_perfil_ativo_id", perfilAtivoId); }, [perfilAtivoId]);
  useEffect(() => { localStorage.setItem("mp_logs", JSON.stringify(logs)); }, [logs]);

  const perfilAtivo = perfis.find(p => p.id === perfilAtivoId) || perfis[0];
  
  const elenco = perfilAtivo.elenco || [];
  const titulares = perfilAtivo.titulares || [];
  const formacao = perfilAtivo.formacao || "4-4-2";
  const coins = perfilAtivo.coins || 0;
  const rodadaAtual = perfilAtivo.rodada || 1;
  const tabelaLiga = perfilAtivo.tabela || [];
  const ofertasNegocio = perfilAtivo.ofertas || [];
  const totalRodadas = 8;

  const atualizarPerfilAtivo = (dadosNovos) => {
    setPerfis(prev => prev.map(p => p.id === perfilAtivoId ? { ...p, ...dadosNovos } : p));
  };

  const adicionarLog = (mensagem) => {
    const agora = new Date();
    const horaFormatada = agora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs((prev) => [{ id: Date.now() + Math.random(), mensagem, hora: horaFormatada }, ...prev]);
  };

  const criarNovoPerfil = (name, club, color) => {
    const novoId = "perfil_" + Date.now();
    const novaTabela = [{ nome: club, isUser: true, pts: 0, j: 0, v: 0, e: 0, d: 0, gm: 0, gs: 0 }, ...oponentesPadrao];
    const novo = { id: novoId, name, club, color, coins: 200.00, elenco: [], titulares: [], formacao: "4-4-2", rodada: 1, ofertas: [], tabela: novaTabela };
    setPerfis([...perfis, novo]);
    setPerfilAtivoId(novoId);
    adicionarLog(`✨ Iniciou uma nova carreira com o clube ${club}.`);
  };

  // 🌟 SIMULADOR DE RODADA EXPANDIDO COM GERADOR DE OFERTAS MERCADO
  const simularRodadaDaLiga = () => {
    if (titulares.length !== 11) return;

    const indexOponente = (rodadaAtual - 1) % oponentesPadrao.length;
    const oponenteNome = oponentesPadrao[indexOponente].nome;

    const ovrMedio = elenco.filter(j => titulares.includes(j.id)).reduce((acc, j) => acc + j.overall, 0) / 11;
    const golsUser = Math.floor(Math.random() * (ovrMedio > 75 ? 4 : 2));
    const golsOpo = Math.floor(Math.random() * 3);

    let recompensa = 0;
    let logMsg = "";

    let novaTabela = tabelaLiga.map(time => {
      let t = { ...time };
      if (t.isUser) {
        t.j += 1; t.gm += golsUser; t.gs += golsOpo;
        if (golsUser > golsOpo) { t.v += 1; t.pts += 3; recompensa = 30; logMsg = `🏆 Vitória contra ${oponenteNome} (${golsUser}-${golsOpo})! +🪙30.00.`; }
        else if (golsUser === golsOpo) { t.e += 1; t.pts += 1; recompensa = 15; logMsg = `🤝 Empate contra ${oponenteNome} (${golsUser}-${golsOpo})! +🪙15.00.`; }
        else { t.d += 1; logMsg = `❌ Derrota contra ${oponenteNome} (${golsUser}-${golsOpo})! Sem bónus.`; }
      }
      if (t.nome === oponenteNome) {
        t.j += 1; t.gm += golsOpo; t.gs += golsUser;
        if (golsOpo > golsUser) t.v += 1; else if (golsOpo === golsUser) t.e += 1; else t.d += 1;
      }
      return t;
    });

    const timesFaltando = novaTabela.filter(t => !t.isUser && t.nome !== oponenteNome);
    if (timesFaltando.length >= 2) {
      const g1 = Math.floor(Math.random() * 3); const g2 = Math.floor(Math.random() * 3);
      novaTabela = novaTabela.map(t => {
        if (t.nome === timesFaltando[0].nome) { t.j += 1; t.gm += g1; t.gs += g2; if (g1 > g2) t.pts += 3; else if (g1 === g2) t.pts += 1; }
        if (t.nome === timesFaltando[1].nome) { t.j += 1; t.gm += g2; t.gs += g1; if (g2 > g1) t.pts += 3; else if (g1 === g2) t.pts += 1; }
        return t;
      });
    }

    // 💼 Inteligência de Propostas Dinâmicas do Original: 40% de chance se tiver jogadores no elenco
    let novasOfertas = [...ofertasNegocio];
    if (elenco.length > 0 && Math.random() < 0.40) {
      const jogadorAlvo = elenco[Math.floor(Math.random() * elenco.length)];
      const timeComprador = oponentesPadrao[Math.floor(Math.random() * oponentesPadrao.length)].nome;
      const valorProposta = (jogadorAlvo.value || 10) * (0.9 + Math.random() * 0.4);
      
      if (!novasOfertas.some(o => o.jogadorId === jogadorAlvo.id)) {
        novasOfertas.push({
          id: "offer_" + Date.now() + Math.random(), // ID Único da Oferta
          jogadorId: jogadorAlvo.id,                // 🌟 CORRIGIDO: Vincula ao ID real do jogador
          jogadorNome: jogadorAlvo.name,
          jogadorPosicao: jogadorAlvo.position,
          jogadorObjeto: jogadorAlvo,
          clubeProponente: timeComprador,
          valorOferecido: valorProposta
        });
        adicionarLog(`💼 [Mercado] O ${timeComprador} enviou uma proposta oficial por ${jogadorAlvo.name}!`);
      }
    }

    atualizarPerfilAtivo({
      coins: coins + recompensa,
      rodada: rodadaAtual + 1,
      tabela: novaTabela,
      ofertas: novasOfertas
    });

    adicionarLog(`⚽ [Liga Rodada ${rodadaAtual}] ${logMsg}`);
  };

  // AÇÕES DO COMPONENTE DE PROPOSTAS
  const aceitarVendaJogador = (oferta) => {
    atualizarPerfilAtivo({
      coins: coins + oferta.valorOferecido,
      titulares: titulares.filter(tId => tId !== oferta.jogadorObjeto.id),
      elenco: elenco.filter(j => j.id !== oferta.jogadorObjeto.id),
      ofertas: ofertasNegocio.filter(o => o.id !== oferta.id)
    });
    adicionarLog(`💰 Negócio Fechado! Vendeste ${oferta.jogadorNome} ao ${oferta.clubeProponente} por 🪙${oferta.valorOferecido.toFixed(2)}.`);
  };

  const recusarVendaJogador = (ofertaId) => {
    atualizarPerfilAtivo({ ofertas: ofertasNegocio.filter(o => o.id !== ofertaId) });
    adicionarLog(`🙅‍♂️ Proposta de transferência recusada.`);
  };

  const alternarTitularidade = (id) => {
    const jogador = elenco.find(j => j.id === id);
    let novosTitulares = [...titulares];
    if (titulares.includes(id)) {
      novosTitulares = novosTitulares.filter((tId) => tId !== id);
      if (jogador) adicionarLog(`📋 ${jogador.name} movido para os reservas.`);
    } else {
      if (titulares.length >= 11) { alert("O teu 11 Inicial já está cheio!"); return; }
      novosTitulares.push(id);
      if (jogador) adicionarLog(`🏃‍♂️ ${jogador.name} subiu para os titulares.`);
    }
    atualizarPerfilAtivo({ titulares: novosTitulares });
  };

  const contratarJogador = (jogador) => {
    if (elenco.some((j) => j.id === jogador.id)) return;
    const custo = jogador.value || 0;
    if (coins < custo) return;
    atualizarPerfilAtivo({ coins: coins - custo, elenco: [...elenco, jogador] });
    adicionarLog(`🛒 Contratou ${jogador.name} por 🪙${custo.toFixed(2)}.`);
  };

  const dispensarJogador = (jogador) => {
    const custo = jogador.value || 0;
    atualizarPerfilAtivo({
      coins: coins + custo,
      titulares: titulares.filter((tId) => tId !== jogador.id),
      elenco: elenco.filter((j) => j.id !== jogador.id)
    });
    adicionarLog(`💰 Dispensou ${jogador.name} por 🪙${custo.toFixed(2)}.`);
  };

  const jogadoresFiltrados = playersData.filter((player) => {
    const bateNome = player.name.toLowerCase().includes(busca.toLowerCase());
    const batePosicao = posicao === "TODAS" || player.position === posicao;
    return bateNome && batePosicao;
  });

  return (
    <div style={{ width: "100%", maxWidth: "1280px", margin: "0 auto", paddingBottom: "130px" }}>
      
      {/* Top Header Premium */}
      <header style={{
        display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px",
        backgroundColor: "color-mix(in srgb, var(--surface) 60%, transparent)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)", borderRadius: "0 0 16px 16px", marginBottom: "25px", position: "relative"
      }}>
        <div style={{ position: "absolute", top: 0, left: "24px", right: "24px", height: "3px", backgroundColor: perfilAtivo.color, borderRadius: "0 0 4px 4px" }} />
        <div>
          <h1 style={{ margin: 0, fontSize: "24px", fontWeight: "800", color: "var(--heading)", letterSpacing: "-0.5px" }}>⚡ MANCHADO PATCH</h1>
          <small style={{ color: "var(--muted)", fontWeight: "700" }}>{perfilAtivo.club} ({perfilAtivo.name})</small>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <div style={{ fontSize: "18px", fontWeight: "700", color: "var(--yellow)", backgroundColor: "color-mix(in srgb, var(--yellow) 10%, var(--surface-soft))", padding: "8px 16px", borderRadius: "10px", border: "1px solid var(--border)" }}>
            🪙 {coins.toFixed(2)}
          </div>
          <button onClick={() => setTema(p => p === "light" ? "dark" : "light")} style={{ background: "var(--surface-soft)", border: "1px solid var(--border)", color: "var(--heading)", padding: "8px 16px", borderRadius: "10px", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}>
            {tema === "light" ? "🌙 Escuro" : "☀️ Claro"}
          </button>
        </div>
      </header>

      {/* Rota de Páginas Dinâmicas */}
      <main className="sports-page-active">
        
        {abaAtual === "table" && (
          <div className="sports-page-active">
            <LeagueTable 
              tabela={tabelaLiga} 
              rodadaAtual={rodadaAtual} 
              totalRodadas={totalRodadas} 
              onSimularRodada={simularRodadaDaLiga}
              elencoValido={titulares.length === 11}
            />
          </div>
        )}

        {abaAtual === "market" && (
          <>
            {/* 💼 Painel Avançado de Ofertas e Propostas Integrado no Topo do Mercado */}
            <TransferOffers 
              ofertas={ofertasNegocio}
              onAceitarOferta={aceitarVendaJogador}
              onRecusarOferta={recusarVendaJogador}
            />

            <SquadSection elenco={elenco} onDispensar={dispensarJogador} onPlayerSelect={setJogadorSelecionado} />
            <TacticsManager formacao={formacao} onFormacaoChange={(f) => atualizarPerfilAtivo({ formacao: f })} elenco={elenco} titulares={titulares} onToggleTitular={alternarTitularidade} />
            <div style={{ marginBottom: "20px" }}>
              <input type="text" placeholder="Buscar jogador pelo nome..." value={busca} onChange={(e) => setBusca(e.target.value)} style={{ width: "100%", padding: "14px", fontSize: "16px", borderRadius: "8px", border: "1px solid var(--border)", boxSizing: "border-box", backgroundColor: "var(--surface)", color: "var(--heading)" }} />
            </div>
            <PositionFilter posicaoSelecionada={posicao} onPosicaoChange={setPosicao} listaJogadores={playersData} />
            <PlayersList players={jogadoresFiltrados} onContratar={contratarJogador} onPlayerSelect={setJogadorSelecionado} />
          </>
        )}

        {/* DENTRO DO MAIN DO App.jsx */}
        {abaAtual === "matches" && (
          <MatchSimulator 
            elenco={jogadoresTitularesObjetos} // Passa os objetos reais dos 11 titulares
            coins={coins} 
            onWinRecompensa={receberRecompensaPartida} // Usa a função global que já gera logs
          />
        )}

        {abaAtual === "profile" && (
          <UserProfile perfis={perfis} perfilAtivoId={perfilAtivoId} onSelecionarPerfil={setPerfilAtivoId} onCriarPerfil={criarNovoPerfil} />
        )}

      </main>

      <ActionLogs logs={logs} onClearLogs={() => setLogs([])} />
      <SportsDock currentTab={abaAtual} onTabChange={setAbaAtual} activeProfile={perfilAtivo} />
      {jogadorSelecionado && <PlayerModal player={jogadorSelecionado} onClose={() => setJogadorSelecionado(null)} />}
    </div>
  );
}

export default App;