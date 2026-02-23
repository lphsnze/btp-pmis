import { useState, useEffect } from "react";

// ─── Données initiales ───────────────────────────────────────────────────────
const INITIAL_PROJECTS = [
  {
    id: 1,
    nom: "Tour Horizon – Bordeaux",
    type: "MOE",
    statut: "Actif",
    budgetInitial: 12500000,
    ac: 4820000,
    pv: 5200000,
    ev: 4680000,
    avancement: 38,
    dateDebut: "2024-03-01",
    dateFin: "2026-08-30",
    dateFinPrev: "2026-10-15",
    partyPrenantes: ["Maître d'ouvrage SCI Horizon", "Bureau BET Ingénierie", "OPC Planit"],
    risques: [
      { id: 1, desc: "Retard livraison acier", prob: 4, impact: 4, statut: "Ouvert" },
      { id: 2, desc: "Intempéries hiver", prob: 3, impact: 3, statut: "Mitigé" },
      { id: 3, desc: "Pénurie main-d'œuvre", prob: 2, impact: 5, statut: "Ouvert" },
    ],
    taches: [
      { id: 1, nom: "Études de sol", wbs: "1.1", duree: 30, cout: 85000, statut: "Complétée", debut: "2024-03-01", fin: "2024-03-31" },
      { id: 2, nom: "Plans architecte", wbs: "1.2", duree: 60, cout: 220000, statut: "Complétée", debut: "2024-04-01", fin: "2024-05-31" },
      { id: 3, nom: "Fondations", wbs: "2.1", duree: 90, cout: 1800000, statut: "Complétée", debut: "2024-06-01", fin: "2024-08-30" },
      { id: 4, nom: "Gros œuvre R1-R10", wbs: "2.2", duree: 180, cout: 4200000, statut: "En cours", debut: "2024-09-01", fin: "2025-03-01" },
      { id: 5, nom: "Façades & Menuiseries", wbs: "3.1", duree: 120, cout: 2800000, statut: "Non entamée", debut: "2025-03-15", fin: "2025-07-15" },
      { id: 6, nom: "Lots techniques CVC", wbs: "3.2", duree: 90, cout: 1400000, statut: "Non entamée", debut: "2025-07-01", fin: "2025-09-30" },
      { id: 7, nom: "Finitions & Réception", wbs: "4.1", duree: 60, cout: 950000, statut: "Non entamée", debut: "2026-06-01", fin: "2026-08-30" },
    ],
    jalons: [
      { nom: "Lancement chantier", date: "2024-06-01", statut: "Atteint" },
      { nom: "Hors d'eau hors d'air", date: "2025-07-01", statut: "En cours" },
      { nom: "Livraison", date: "2026-08-30", statut: "Prévu" },
    ],
    documents: [
      { nom: "Contrat MOE.pdf", type: "Contrat", date: "2024-02-15", taille: "2.4 MB" },
      { nom: "Planning contractuel v3.xlsx", type: "Planning", date: "2024-03-10", taille: "1.1 MB" },
      { nom: "Registre des risques.xlsx", type: "Risques", date: "2024-11-20", taille: "0.8 MB" },
    ],
  },
  {
    id: 2,
    nom: "Éco-Quartier Verdana",
    type: "MOA",
    statut: "Actif",
    budgetInitial: 28000000,
    ac: 3100000,
    pv: 2800000,
    ev: 3050000,
    avancement: 11,
    dateDebut: "2024-09-01",
    dateFin: "2028-06-30",
    dateFinPrev: "2028-04-20",
    partyPrenantes: ["Ville de Nantes", "Promoteur Verde SA", "AMO Conseil"],
    risques: [
      { id: 1, desc: "Recours administratif riverains", prob: 3, impact: 5, statut: "Ouvert" },
      { id: 2, desc: "Inflation matériaux", prob: 4, impact: 3, statut: "Mitigé" },
    ],
    taches: [
      { id: 1, nom: "Études préliminaires", wbs: "1.1", duree: 60, cout: 120000, statut: "Complétée", debut: "2024-09-01", fin: "2024-10-31" },
      { id: 2, nom: "Permis de construire", wbs: "1.2", duree: 90, cout: 80000, statut: "Complétée", debut: "2024-11-01", fin: "2025-01-31" },
      { id: 3, nom: "DCE & Appel d'offres", wbs: "2.1", duree: 120, cout: 350000, statut: "En cours", debut: "2025-02-01", fin: "2025-05-31" },
      { id: 4, nom: "Travaux Tranche 1", wbs: "3.1", duree: 365, cout: 8000000, statut: "Non entamée", debut: "2025-07-01", fin: "2026-06-30" },
    ],
    jalons: [
      { nom: "Obtention PC", date: "2025-02-15", statut: "Atteint" },
      { nom: "1ère pierre", date: "2025-07-15", statut: "Prévu" },
      { nom: "Livraison Tr.1", date: "2026-06-30", statut: "Prévu" },
    ],
    documents: [
      { nom: "Programme MOA.pdf", type: "Programme", date: "2024-09-10", taille: "5.2 MB" },
      { nom: "Budget prévisionnel.xlsx", type: "Budget", date: "2024-10-05", taille: "0.9 MB" },
    ],
  },
  {
    id: 3,
    nom: "Réhabilitation Usine Textile",
    type: "MOE",
    statut: "Pause",
    budgetInitial: 4200000,
    ac: 1050000,
    pv: 1400000,
    ev: 980000,
    avancement: 23,
    dateDebut: "2024-01-15",
    dateFin: "2025-12-31",
    dateFinPrev: "2026-05-20",
    partyPrenantes: ["Collectivité territoriale", "Architecte DPLG"],
    risques: [
      { id: 1, desc: "Amiante découverte", prob: 5, impact: 5, statut: "Ouvert" },
      { id: 2, desc: "Financement incertain", prob: 3, impact: 5, statut: "Ouvert" },
    ],
    taches: [
      { id: 1, nom: "Diagnostic bâtiment", wbs: "1.1", duree: 45, cout: 95000, statut: "Complétée", debut: "2024-01-15", fin: "2024-03-01" },
      { id: 2, nom: "Désamiantage", wbs: "1.2", duree: 90, cout: 380000, statut: "En cours", debut: "2024-03-15", fin: "2024-06-15" },
      { id: 3, nom: "Gros œuvre réhab", wbs: "2.1", duree: 180, cout: 1800000, statut: "Non entamée", debut: "2024-07-01", fin: "2024-12-31" },
    ],
    jalons: [
      { nom: "Diagnostic terminé", date: "2024-03-01", statut: "Atteint" },
      { nom: "Fin désamiantage", date: "2024-06-15", statut: "En cours" },
    ],
    documents: [
      { nom: "Rapport diagnostic.pdf", type: "Diagnostic", date: "2024-03-05", taille: "8.7 MB" },
    ],
  },
];

// ─── Helpers EVM ─────────────────────────────────────────────────────────────
const calcEVM = (p) => {
  const { budgetInitial: bac, pv, ev, ac } = p;
  const spi = ev / pv;
  const cpi = ev / ac;
  const cv = ev - ac;
  const sv = ev - pv;
  const eac = bac / cpi;
  const etc = eac - ac;
  const vac = bac - eac;
  return { spi, cpi, cv, sv, eac, etc, vac, bac };
};

const fmtEur = (v) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);

const fmtPct = (v) => `${(v * 100).toFixed(1)}%`;

const statusColor = (val, type) => {
  if (type === "spi") {
    if (val < 0.95) return "#ef4444";
    if (val > 1.05) return "#22c55e";
    return "#f59e0b";
  }
  if (type === "cpi") {
    if (val < 0.95) return "#ef4444";
    if (val > 1.05) return "#22c55e";
    return "#f59e0b";
  }
};

const riskScore = (r) => r.prob * r.impact;
const riskColor = (s) => {
  if (s >= 15) return "#ef4444";
  if (s >= 8) return "#f59e0b";
  return "#22c55e";
};

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [view, setView] = useState("dashboard");
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProj, setNewProj] = useState({ nom: "", type: "MOE", budgetInitial: "", dateDebut: "", dateFin: "" });
  const [notification, setNotification] = useState(null);
  const [showRapport, setShowRapport] = useState(false);

  const notify = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const openProject = (p) => {
    setSelectedProject(p);
    setView("project");
    setActiveTab("overview");
  };

  const createProject = () => {
    if (!newProj.nom || !newProj.budgetInitial) return notify("Champs obligatoires manquants", "error");
    const bac = parseFloat(newProj.budgetInitial);
    const p = {
      id: Date.now(),
      ...newProj,
      budgetInitial: bac,
      statut: "Actif",
      ac: 0, pv: 0, ev: 0,
      avancement: 0,
      dateFinPrev: newProj.dateFin,
      partyPrenantes: [],
      risques: [],
      taches: [],
      jalons: [],
      documents: [],
    };
    setProjects([...projects, p]);
    setShowNewProject(false);
    setNewProj({ nom: "", type: "MOE", budgetInitial: "", dateDebut: "", dateFin: "" });
    notify("Projet créé avec succès");
  };

  const proj = selectedProject ? projects.find(p => p.id === selectedProject.id) : null;
  const evm = proj ? calcEVM(proj) : null;

  // Stats globales
  const actifs = projects.filter(p => p.statut === "Actif").length;
  const enRetard = projects.filter(p => {
    const e = calcEVM(p);
    return e.spi < 0.95;
  }).length;
  const ecartTotal = projects.reduce((sum, p) => {
    const e = calcEVM(p);
    return sum + e.vac;
  }, 0);

  return (
    <div style={styles.app}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>⬡</span>
          <span style={styles.logoText}>BTP<span style={{ color: "#f59e0b" }}>PMIS</span></span>
        </div>
        <nav style={styles.nav}>
          {[
            { id: "dashboard", icon: "◈", label: "Tableau de bord" },
            { id: "projects", icon: "◫", label: "Projets" },
          ].map(item => (
            <button
              key={item.id}
              style={{ ...styles.navBtn, ...(view === item.id ? styles.navBtnActive : {}) }}
              onClick={() => setView(item.id)}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              {item.label}
            </button>
          ))}
          {proj && (
            <div style={styles.navSeparator}>
              <span style={styles.navSepLabel}>Projet actif</span>
              <div style={styles.navProjName}>{proj.nom}</div>
              {[
                { id: "overview", icon: "◉", label: "Vue d'ensemble" },
                { id: "planning", icon: "◷", label: "Planning / WBS" },
                { id: "evm", icon: "◈", label: "Suivi EVM" },
                { id: "risks", icon: "⚠", label: "Risques" },
                { id: "docs", icon: "◱", label: "Documents" },
                { id: "rapport", icon: "◧", label: "Rapport hebdo" },
              ].map(tab => (
                <button
                  key={tab.id}
                  style={{ ...styles.navBtn, ...styles.navSubBtn, ...(view === "project" && activeTab === tab.id ? styles.navBtnActive : {}) }}
                  onClick={() => { setView("project"); setActiveTab(tab.id); }}
                >
                  <span style={styles.navIcon}>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </nav>
        <div style={styles.sidebarFooter}>
          <div style={styles.userAvatar}>PM</div>
          <div>
            <div style={styles.userName}>Chef de Projet</div>
            <div style={styles.userRole}>Administrateur</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={styles.main}>
        {/* Notification */}
        {notification && (
          <div style={{ ...styles.notification, background: notification.type === "error" ? "#ef4444" : "#22c55e" }}>
            {notification.msg}
          </div>
        )}

        {/* DASHBOARD */}
        {view === "dashboard" && (
          <div style={styles.page}>
            <div style={styles.pageHeader}>
              <h1 style={styles.pageTitle}>Tableau de Bord Portefeuille</h1>
              <button style={styles.btnPrimary} onClick={() => setShowNewProject(true)}>+ Nouveau Projet</button>
            </div>

            {/* KPIs */}
            <div style={styles.kpiGrid}>
              {[
                { label: "Projets actifs", value: actifs, sub: `${projects.length} total`, color: "#3b82f6" },
                { label: "En retard (SPI<0.95)", value: enRetard, sub: "Projets critiques", color: "#ef4444" },
                { label: "Budget portefeuille", value: fmtEur(projects.reduce((s, p) => s + p.budgetInitial, 0)), sub: "Budget total engagé", color: "#8b5cf6" },
                { label: "Écart budget cumulé", value: fmtEur(ecartTotal), sub: ecartTotal < 0 ? "Dépassement" : "Économie", color: ecartTotal < 0 ? "#ef4444" : "#22c55e" },
              ].map((k, i) => (
                <div key={i} style={{ ...styles.kpiCard, borderTop: `3px solid ${k.color}` }}>
                  <div style={{ ...styles.kpiValue, color: k.color }}>{k.value}</div>
                  <div style={styles.kpiLabel}>{k.label}</div>
                  <div style={styles.kpiSub}>{k.sub}</div>
                </div>
              ))}
            </div>

            {/* Projects table */}
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>Liste des Projets</h2>
              <table style={styles.table}>
                <thead>
                  <tr>
                    {["Projet", "Type", "Budget", "Avancement", "SPI", "CPI", "Statut", ""].map(h => (
                      <th key={h} style={styles.th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {projects.map(p => {
                    const e = calcEVM(p);
                    return (
                      <tr key={p.id} style={styles.tr}>
                        <td style={{ ...styles.td, fontWeight: 600 }}>{p.nom}</td>
                        <td style={styles.td}><span style={{ ...styles.badge, background: p.type === "MOA" ? "#3b82f620" : "#8b5cf620", color: p.type === "MOA" ? "#3b82f6" : "#8b5cf6" }}>{p.type}</span></td>
                        <td style={styles.td}>{fmtEur(p.budgetInitial)}</td>
                        <td style={styles.td}>
                          <div style={styles.progressWrap}>
                            <div style={{ ...styles.progressBar, width: `${p.avancement}%` }} />
                          </div>
                          <span style={{ fontSize: 12, color: "#94a3b8" }}>{p.avancement}%</span>
                        </td>
                        <td style={{ ...styles.td, color: statusColor(e.spi, "spi"), fontWeight: 700 }}>{e.spi.toFixed(2)}</td>
                        <td style={{ ...styles.td, color: statusColor(e.cpi, "cpi"), fontWeight: 700 }}>{e.cpi.toFixed(2)}</td>
                        <td style={styles.td}>
                          <span style={{ ...styles.badge, background: p.statut === "Actif" ? "#22c55e20" : p.statut === "Pause" ? "#f59e0b20" : "#ef444420", color: p.statut === "Actif" ? "#22c55e" : p.statut === "Pause" ? "#f59e0b" : "#ef4444" }}>{p.statut}</span>
                        </td>
                        <td style={styles.td}>
                          <button style={styles.btnSm} onClick={() => openProject(p)}>Ouvrir →</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PROJECTS LIST */}
        {view === "projects" && (
          <div style={styles.page}>
            <div style={styles.pageHeader}>
              <h1 style={styles.pageTitle}>Gestion des Projets</h1>
              <button style={styles.btnPrimary} onClick={() => setShowNewProject(true)}>+ Nouveau Projet</button>
            </div>
            <div style={styles.projGrid}>
              {projects.map(p => {
                const e = calcEVM(p);
                return (
                  <div key={p.id} style={styles.projCard}>
                    <div style={styles.projCardHeader}>
                      <span style={{ ...styles.badge, background: p.type === "MOA" ? "#3b82f620" : "#8b5cf620", color: p.type === "MOA" ? "#3b82f6" : "#8b5cf6" }}>{p.type}</span>
                      <span style={{ ...styles.badge, background: p.statut === "Actif" ? "#22c55e20" : "#f59e0b20", color: p.statut === "Actif" ? "#22c55e" : "#f59e0b" }}>{p.statut}</span>
                    </div>
                    <h3 style={styles.projCardTitle}>{p.nom}</h3>
                    <div style={styles.projCardBudget}>{fmtEur(p.budgetInitial)}</div>
                    <div style={styles.progressWrap}>
                      <div style={{ ...styles.progressBar, width: `${p.avancement}%` }} />
                    </div>
                    <div style={styles.projCardMeta}>{p.avancement}% réalisé</div>
                    <div style={styles.projCardKpis}>
                      <div style={styles.miniKpi}>
                        <span style={styles.miniKpiLabel}>SPI</span>
                        <span style={{ ...styles.miniKpiVal, color: statusColor(e.spi, "spi") }}>{e.spi.toFixed(2)}</span>
                      </div>
                      <div style={styles.miniKpi}>
                        <span style={styles.miniKpiLabel}>CPI</span>
                        <span style={{ ...styles.miniKpiVal, color: statusColor(e.cpi, "cpi") }}>{e.cpi.toFixed(2)}</span>
                      </div>
                      <div style={styles.miniKpi}>
                        <span style={styles.miniKpiLabel}>EAC</span>
                        <span style={styles.miniKpiVal}>{fmtEur(e.eac)}</span>
                      </div>
                    </div>
                    <button style={{ ...styles.btnPrimary, width: "100%", marginTop: 12 }} onClick={() => openProject(p)}>Ouvrir le projet</button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PROJECT VIEW */}
        {view === "project" && proj && (
          <div style={styles.page}>
            <div style={styles.pageHeader}>
              <div>
                <button style={styles.btnBack} onClick={() => setView("dashboard")}>← Retour</button>
                <h1 style={styles.pageTitle}>{proj.nom}</h1>
                <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                  <span style={{ ...styles.badge, background: proj.type === "MOA" ? "#3b82f620" : "#8b5cf620", color: proj.type === "MOA" ? "#3b82f6" : "#8b5cf6" }}>{proj.type}</span>
                  <span style={{ ...styles.badge, background: proj.statut === "Actif" ? "#22c55e20" : "#f59e0b20", color: proj.statut === "Actif" ? "#22c55e" : "#f59e0b" }}>{proj.statut}</span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div style={styles.tabs}>
              {[
                { id: "overview", label: "Vue d'ensemble" },
                { id: "planning", label: "WBS & Planning" },
                { id: "evm", label: "Suivi EVM" },
                { id: "risks", label: "Risques" },
                { id: "docs", label: "Documents" },
                { id: "rapport", label: "Rapport Hebdo" },
              ].map(tab => (
                <button
                  key={tab.id}
                  style={{ ...styles.tab, ...(activeTab === tab.id ? styles.tabActive : {}) }}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* OVERVIEW */}
            {activeTab === "overview" && (
              <div>
                <div style={styles.kpiGrid}>
                  {[
                    { label: "Budget Initial (BAC)", value: fmtEur(evm.bac), color: "#3b82f6" },
                    { label: "Coût à terminaison (EAC)", value: fmtEur(evm.eac), color: evm.eac > evm.bac ? "#ef4444" : "#22c55e" },
                    { label: "Indice délais (SPI)", value: evm.spi.toFixed(2), color: statusColor(evm.spi, "spi") },
                    { label: "Indice coûts (CPI)", value: evm.cpi.toFixed(2), color: statusColor(evm.cpi, "cpi") },
                  ].map((k, i) => (
                    <div key={i} style={{ ...styles.kpiCard, borderTop: `3px solid ${k.color}` }}>
                      <div style={{ ...styles.kpiValue, color: k.color }}>{k.value}</div>
                      <div style={styles.kpiLabel}>{k.label}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Avancement Global</h3>
                    <div style={styles.bigProgress}>
                      <div style={{ ...styles.bigProgressBar, width: `${proj.avancement}%` }} />
                    </div>
                    <div style={{ textAlign: "center", fontSize: 36, fontWeight: 800, color: "#f59e0b", marginTop: 8 }}>{proj.avancement}%</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 16 }}>
                      {[
                        { l: "Date début", v: proj.dateDebut },
                        { l: "Date fin contractuelle", v: proj.dateFin },
                        { l: "Date fin prévisionnelle", v: proj.dateFinPrev },
                        { l: "Écart planning", v: proj.dateFinPrev > proj.dateFin ? "⚠ Retard" : "✓ Dans les délais" },
                      ].map((item, i) => (
                        <div key={i} style={styles.metaItem}>
                          <div style={styles.metaLabel}>{item.l}</div>
                          <div style={styles.metaVal}>{item.v}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Jalons Clés</h3>
                    <div style={styles.milestoneList}>
                      {proj.jalons.map((j, i) => (
                        <div key={i} style={styles.milestone}>
                          <div style={{ ...styles.milestoneDot, background: j.statut === "Atteint" ? "#22c55e" : j.statut === "En cours" ? "#f59e0b" : "#475569" }} />
                          <div>
                            <div style={styles.milestoneName}>{j.nom}</div>
                            <div style={styles.milestoneDate}>{j.date} — <span style={{ color: j.statut === "Atteint" ? "#22c55e" : j.statut === "En cours" ? "#f59e0b" : "#94a3b8" }}>{j.statut}</span></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Parties Prenantes</h3>
                    {proj.partyPrenantes.map((pp, i) => (
                      <div key={i} style={styles.ppItem}>
                        <div style={styles.ppAvatar}>{pp[0]}</div>
                        <span>{pp}</span>
                      </div>
                    ))}
                  </div>

                  <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Alertes & Recommandations</h3>
                    {evm.spi < 0.95 && <div style={styles.alert}>⚠ SPI={evm.spi.toFixed(2)} — Retard planning significatif. Actions correctives requises.</div>}
                    {evm.cpi < 0.95 && <div style={styles.alert}>⚠ CPI={evm.cpi.toFixed(2)} — Dépassement budgétaire. Réviser les coûts.</div>}
                    {evm.spi >= 0.95 && evm.cpi >= 0.95 && <div style={styles.alertOk}>✓ Projet conforme aux objectifs délais et coûts.</div>}
                    {proj.risques.filter(r => riskScore(r) >= 15).length > 0 && (
                      <div style={styles.alert}>🔴 {proj.risques.filter(r => riskScore(r) >= 15).length} risque(s) critique(s) nécessitent une attention immédiate.</div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* WBS & PLANNING */}
            {activeTab === "planning" && (
              <div>
                <div style={styles.card}>
                  <h3 style={styles.cardTitle}>WBS — Work Breakdown Structure</h3>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        {["WBS", "Tâche", "Durée (j)", "Coût", "Début", "Fin", "Statut"].map(h => (
                          <th key={h} style={styles.th}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {proj.taches.map(t => (
                        <tr key={t.id} style={styles.tr}>
                          <td style={{ ...styles.td, fontFamily: "monospace", color: "#f59e0b" }}>{t.wbs}</td>
                          <td style={{ ...styles.td, fontWeight: 500 }}>{t.nom}</td>
                          <td style={styles.td}>{t.duree}j</td>
                          <td style={styles.td}>{fmtEur(t.cout)}</td>
                          <td style={styles.td}>{t.debut}</td>
                          <td style={styles.td}>{t.fin}</td>
                          <td style={styles.td}>
                            <span style={{
                              ...styles.badge,
                              background: t.statut === "Complétée" ? "#22c55e20" : t.statut === "En cours" ? "#3b82f620" : "#47556920",
                              color: t.statut === "Complétée" ? "#22c55e" : t.statut === "En cours" ? "#3b82f6" : "#94a3b8"
                            }}>{t.statut}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Gantt simplifié */}
                <div style={styles.card}>
                  <h3 style={styles.cardTitle}>Diagramme de Gantt</h3>
                  <GanttChart taches={proj.taches} />
                </div>
              </div>
            )}

            {/* EVM */}
            {activeTab === "evm" && (
              <div>
                <div style={styles.kpiGrid}>
                  {[
                    { label: "PV (Valeur planifiée)", value: fmtEur(proj.pv), color: "#3b82f6" },
                    { label: "EV (Valeur acquise)", value: fmtEur(proj.ev), color: "#22c55e" },
                    { label: "AC (Coût réel)", value: fmtEur(proj.ac), color: "#f59e0b" },
                    { label: "BAC (Budget total)", value: fmtEur(evm.bac), color: "#8b5cf6" },
                    { label: "SPI", value: evm.spi.toFixed(2), color: statusColor(evm.spi, "spi") },
                    { label: "CPI", value: evm.cpi.toFixed(2), color: statusColor(evm.cpi, "cpi") },
                    { label: "CV (Écart coûts)", value: fmtEur(evm.cv), color: evm.cv >= 0 ? "#22c55e" : "#ef4444" },
                    { label: "SV (Écart délais)", value: fmtEur(evm.sv), color: evm.sv >= 0 ? "#22c55e" : "#ef4444" },
                    { label: "EAC (Coût à terminaison)", value: fmtEur(evm.eac), color: evm.eac > evm.bac ? "#ef4444" : "#22c55e" },
                    { label: "ETC (Reste à dépenser)", value: fmtEur(evm.etc), color: "#94a3b8" },
                    { label: "VAC (Écart à terminaison)", value: fmtEur(evm.vac), color: evm.vac >= 0 ? "#22c55e" : "#ef4444" },
                  ].map((k, i) => (
                    <div key={i} style={{ ...styles.kpiCard, borderTop: `3px solid ${k.color}` }}>
                      <div style={{ ...styles.kpiValue, fontSize: 20, color: k.color }}>{k.value}</div>
                      <div style={styles.kpiLabel}>{k.label}</div>
                    </div>
                  ))}
                </div>

                <div style={styles.card}>
                  <h3 style={styles.cardTitle}>Courbe S — Earned Value Analysis</h3>
                  <SCurveChart pv={proj.pv} ev={proj.ev} ac={proj.ac} bac={evm.bac} avancement={proj.avancement} />
                </div>

                <div style={styles.card}>
                  <h3 style={styles.cardTitle}>Interprétation automatique</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div style={styles.interpretCard}>
                      <div style={styles.interpretTitle}>Performance Délais</div>
                      <div style={{ ...styles.interpretVal, color: statusColor(evm.spi, "spi") }}>
                        {evm.spi < 0.95 ? "🔴 EN RETARD" : evm.spi > 1.05 ? "🟢 EN AVANCE" : "🟡 CONFORME"}
                      </div>
                      <div style={styles.interpretDesc}>
                        {evm.spi < 0.95 ? `Le projet accuse un retard de ${fmtPct(1 - evm.spi)} par rapport au planning.` :
                          evm.spi > 1.05 ? `Le projet est en avance de ${fmtPct(evm.spi - 1)} sur le planning.` :
                            "Le projet respecte le planning dans les tolérances acceptables."}
                      </div>
                    </div>
                    <div style={styles.interpretCard}>
                      <div style={styles.interpretTitle}>Performance Coûts</div>
                      <div style={{ ...styles.interpretVal, color: statusColor(evm.cpi, "cpi") }}>
                        {evm.cpi < 0.95 ? "🔴 DÉPASSEMENT" : evm.cpi > 1.05 ? "🟢 ÉCONOMIE" : "🟡 CONFORME"}
                      </div>
                      <div style={styles.interpretDesc}>
                        {evm.cpi < 0.95 ? `Dépassement budgétaire estimé à ${fmtEur(Math.abs(evm.vac))}.` :
                          evm.cpi > 1.05 ? `Économie estimée de ${fmtEur(evm.vac)} à terminaison.` :
                            "Les coûts sont maîtrisés dans les tolérances définies."}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* RISKS */}
            {activeTab === "risks" && (
              <div>
                <div style={styles.card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={styles.cardTitle}>Registre des Risques</h3>
                    <div style={styles.riskLegend}>
                      <span style={{ color: "#ef4444" }}>● Critique (15-25)</span>
                      <span style={{ color: "#f59e0b" }}>● Élevé (8-14)</span>
                      <span style={{ color: "#22c55e" }}>● Modéré (&lt;8)</span>
                    </div>
                  </div>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        {["#", "Description", "Probabilité", "Impact", "Score", "EMV", "Statut", "Action"].map(h => (
                          <th key={h} style={styles.th}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {proj.risques.map(r => {
                        const score = riskScore(r);
                        const emv = (r.prob / 5) * (r.impact / 5) * evm.bac * 0.05;
                        return (
                          <tr key={r.id} style={styles.tr}>
                            <td style={styles.td}>{r.id}</td>
                            <td style={{ ...styles.td, fontWeight: 500 }}>{r.desc}</td>
                            <td style={styles.td}><ScoreBar val={r.prob} max={5} color="#f59e0b" /></td>
                            <td style={styles.td}><ScoreBar val={r.impact} max={5} color="#ef4444" /></td>
                            <td style={styles.td}>
                              <span style={{ ...styles.badge, background: riskColor(score) + "25", color: riskColor(score), fontWeight: 700 }}>{score}/25</span>
                            </td>
                            <td style={styles.td}>{fmtEur(emv)}</td>
                            <td style={styles.td}>
                              <span style={{ ...styles.badge, background: r.statut === "Mitigé" ? "#22c55e20" : "#ef444420", color: r.statut === "Mitigé" ? "#22c55e" : "#ef4444" }}>{r.statut}</span>
                            </td>
                            <td style={styles.td}><button style={styles.btnSm}>Détail</button></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Matrice risques */}
                <div style={styles.card}>
                  <h3 style={styles.cardTitle}>Matrice Probabilité × Impact</h3>
                  <RiskMatrix risques={proj.risques} />
                </div>

                <div style={styles.card}>
                  <h3 style={styles.cardTitle}>Réserve de Contingence</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                    <div style={styles.metaItem}>
                      <div style={styles.metaLabel}>EMV Total</div>
                      <div style={{ ...styles.metaVal, fontSize: 20, color: "#f59e0b" }}>
                        {fmtEur(proj.risques.reduce((s, r) => s + (r.prob / 5) * (r.impact / 5) * evm.bac * 0.05, 0))}
                      </div>
                    </div>
                    <div style={styles.metaItem}>
                      <div style={styles.metaLabel}>Réserve recommandée (10%)</div>
                      <div style={{ ...styles.metaVal, fontSize: 20, color: "#8b5cf6" }}>{fmtEur(evm.bac * 0.1)}</div>
                    </div>
                    <div style={styles.metaItem}>
                      <div style={styles.metaLabel}>Risques critiques</div>
                      <div style={{ ...styles.metaVal, fontSize: 20, color: "#ef4444" }}>{proj.risques.filter(r => riskScore(r) >= 15).length}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* DOCS */}
            {activeTab === "docs" && (
              <div>
                <div style={styles.card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={styles.cardTitle}>Gestion Documentaire</h3>
                    <button style={styles.btnPrimary}>+ Ajouter document</button>
                  </div>
                  <div style={styles.docGrid}>
                    {proj.documents.map((d, i) => (
                      <div key={i} style={styles.docCard}>
                        <div style={styles.docIcon}>{d.type === "Contrat" ? "📄" : d.type === "Planning" ? "📊" : d.type === "Risques" ? "⚠️" : "📁"}</div>
                        <div style={styles.docName}>{d.nom}</div>
                        <div style={styles.docMeta}>{d.type} · {d.date} · {d.taille}</div>
                        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                          <button style={styles.btnSm}>Voir</button>
                          <button style={styles.btnSm}>Télécharger</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={styles.card}>
                  <h3 style={styles.cardTitle}>Documents requis par phase PMI</h3>
                  <PhaseDocuments />
                </div>
              </div>
            )}

            {/* RAPPORT HEBDO */}
            {activeTab === "rapport" && (
              <div>
                <div style={styles.card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={styles.cardTitle}>Rapport Hebdomadaire — Semaine {getCurrentWeek()}</h3>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button style={styles.btnPrimary} onClick={() => notify("Export PDF généré")}>📄 Export PDF</button>
                      <button style={styles.btnSecondary} onClick={() => notify("Export Word généré")}>📝 Export Word</button>
                    </div>
                  </div>

                  <div style={styles.rapportSection}>
                    <h4 style={styles.rapportSectionTitle}>1. Avancement Physique</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                      <div>
                        <div style={styles.bigProgress}><div style={{ ...styles.bigProgressBar, width: `${proj.avancement}%` }} /></div>
                        <div style={{ textAlign: "center", fontSize: 28, fontWeight: 800, color: "#f59e0b" }}>{proj.avancement}%</div>
                      </div>
                      <div>
                        <div style={styles.metaItem}><div style={styles.metaLabel}>Tâches complétées</div><div style={styles.metaVal}>{proj.taches.filter(t => t.statut === "Complétée").length}/{proj.taches.length}</div></div>
                        <div style={styles.metaItem}><div style={styles.metaLabel}>En cours</div><div style={styles.metaVal}>{proj.taches.filter(t => t.statut === "En cours").length}</div></div>
                        <div style={styles.metaItem}><div style={styles.metaLabel}>Jalons atteints</div><div style={styles.metaVal}>{proj.jalons.filter(j => j.statut === "Atteint").length}/{proj.jalons.length}</div></div>
                      </div>
                    </div>
                  </div>

                  <div style={styles.rapportSection}>
                    <h4 style={styles.rapportSectionTitle}>2. Avancement Financier (EVM)</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
                      {[
                        { l: "PV", v: fmtEur(proj.pv), c: "#3b82f6" },
                        { l: "EV", v: fmtEur(proj.ev), c: "#22c55e" },
                        { l: "AC", v: fmtEur(proj.ac), c: "#f59e0b" },
                        { l: "SPI", v: evm.spi.toFixed(2), c: statusColor(evm.spi, "spi") },
                        { l: "CPI", v: evm.cpi.toFixed(2), c: statusColor(evm.cpi, "cpi") },
                        { l: "EAC", v: fmtEur(evm.eac), c: evm.eac > evm.bac ? "#ef4444" : "#22c55e" },
                        { l: "ETC", v: fmtEur(evm.etc), c: "#94a3b8" },
                        { l: "VAC", v: fmtEur(evm.vac), c: evm.vac >= 0 ? "#22c55e" : "#ef4444" },
                      ].map((item, i) => (
                        <div key={i} style={{ ...styles.kpiCard, borderTop: `2px solid ${item.c}`, padding: 10 }}>
                          <div style={{ fontSize: 16, fontWeight: 700, color: item.c }}>{item.v}</div>
                          <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{item.l}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={styles.rapportSection}>
                    <h4 style={styles.rapportSectionTitle}>3. Risques Critiques</h4>
                    {proj.risques.filter(r => riskScore(r) >= 8).map(r => (
                      <div key={r.id} style={{ ...styles.alert, background: riskColor(riskScore(r)) + "15", borderColor: riskColor(riskScore(r)) }}>
                        <strong>R{r.id}</strong> — {r.desc} (Score: {riskScore(r)}/25) — Statut: {r.statut}
                      </div>
                    ))}
                  </div>

                  <div style={styles.rapportSection}>
                    <h4 style={styles.rapportSectionTitle}>4. État du Projet</h4>
                    <div style={styles.stateFin}>
                      <div style={{ fontSize: 24, fontWeight: 800, color: evm.spi < 0.95 || evm.cpi < 0.95 ? "#ef4444" : "#22c55e" }}>
                        {evm.spi < 0.95 && evm.cpi < 0.95 ? "🔴 PROJET CRITIQUE — RETARD + DÉPASSEMENT" :
                          evm.spi < 0.95 ? "🟡 RETARD PLANNING" :
                            evm.cpi < 0.95 ? "🟡 DÉPASSEMENT BUDGÉTAIRE" :
                              "🟢 PROJET CONFORME"}
                      </div>
                      <div style={{ color: "#94a3b8", marginTop: 8 }}>
                        Date fin prévisionnelle : <strong style={{ color: "#f1f5f9" }}>{proj.dateFinPrev}</strong>
                        {proj.dateFinPrev > proj.dateFin && <span style={{ color: "#ef4444" }}> (retard vs contractuel {proj.dateFin})</span>}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Modal nouveau projet */}
      {showNewProject && (
        <div style={styles.modal}>
          <div style={styles.modalBox}>
            <h2 style={{ ...styles.cardTitle, marginBottom: 20 }}>Créer un Nouveau Projet</h2>
            <div style={styles.formGroup}>
              <label style={styles.label}>Nom du projet *</label>
              <input style={styles.input} value={newProj.nom} onChange={e => setNewProj({ ...newProj, nom: e.target.value })} placeholder="Ex: Résidence Les Acacias" />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Type</label>
              <select style={styles.input} value={newProj.type} onChange={e => setNewProj({ ...newProj, type: e.target.value })}>
                <option>MOE</option>
                <option>MOA</option>
              </select>
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Budget initial (€) *</label>
              <input style={styles.input} type="number" value={newProj.budgetInitial} onChange={e => setNewProj({ ...newProj, budgetInitial: e.target.value })} placeholder="Ex: 5000000" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Date de début</label>
                <input style={styles.input} type="date" value={newProj.dateDebut} onChange={e => setNewProj({ ...newProj, dateDebut: e.target.value })} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Date de fin</label>
                <input style={styles.input} type="date" value={newProj.dateFin} onChange={e => setNewProj({ ...newProj, dateFin: e.target.value })} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 20 }}>
              <button style={styles.btnSecondary} onClick={() => setShowNewProject(false)}>Annuler</button>
              <button style={styles.btnPrimary} onClick={createProject}>Créer le projet</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ScoreBar({ val, max, color }) {
  return (
    <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
      {Array.from({ length: max }).map((_, i) => (
        <div key={i} style={{ width: 10, height: 10, borderRadius: 2, background: i < val ? color : "#1e293b" }} />
      ))}
      <span style={{ marginLeft: 4, fontSize: 12, color: "#94a3b8" }}>{val}/{max}</span>
    </div>
  );
}

function RiskMatrix({ risques }) {
  const size = 5;
  const cells = [];
  for (let i = size; i >= 1; i--) {
    for (let j = 1; j <= size; j++) {
      const score = i * j;
      const rs = risques.filter(r => r.impact === i && r.prob === j);
      cells.push(
        <div key={`${i}-${j}`} style={{
          background: score >= 15 ? "#ef444425" : score >= 8 ? "#f59e0b25" : "#22c55e15",
          border: `1px solid ${score >= 15 ? "#ef444440" : score >= 8 ? "#f59e0b40" : "#22c55e40"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          height: 56, borderRadius: 4, flexDirection: "column",
          fontSize: 11, color: score >= 15 ? "#ef4444" : score >= 8 ? "#f59e0b" : "#22c55e",
        }}>
          <div style={{ fontWeight: 700 }}>{score}</div>
          {rs.map(r => <div key={r.id} style={{ fontSize: 9, color: "#94a3b8" }}>R{r.id}</div>)}
        </div>
      );
    }
  }
  return (
    <div>
      <div style={{ display: "flex", marginBottom: 4, paddingLeft: 60 }}>
        {["P1", "P2", "P3", "P4", "P5"].map(p => <div key={p} style={{ flex: 1, textAlign: "center", fontSize: 12, color: "#94a3b8" }}>{p}</div>)}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-around", paddingRight: 8 }}>
          {["I5", "I4", "I3", "I2", "I1"].map(l => <div key={l} style={{ fontSize: 12, color: "#94a3b8" }}>{l}</div>)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 4, flex: 1 }}>{cells}</div>
      </div>
      <div style={{ fontSize: 12, color: "#64748b", marginTop: 8 }}>Prob (P1-P5) × Impact (I1-I5)</div>
    </div>
  );
}

function GanttChart({ taches }) {
  if (!taches.length) return <div style={{ color: "#94a3b8" }}>Aucune tâche définie.</div>;
  const dates = taches.flatMap(t => [new Date(t.debut), new Date(t.fin)]);
  const minDate = new Date(Math.min(...dates));
  const maxDate = new Date(Math.max(...dates));
  const totalDays = (maxDate - minDate) / 86400000;

  return (
    <div style={{ overflowX: "auto" }}>
      {taches.map(t => {
        const start = (new Date(t.debut) - minDate) / 86400000;
        const dur = (new Date(t.fin) - new Date(t.debut)) / 86400000;
        const leftPct = (start / totalDays) * 100;
        const widthPct = (dur / totalDays) * 100;
        const barColor = t.statut === "Complétée" ? "#22c55e" : t.statut === "En cours" ? "#3b82f6" : "#475569";
        return (
          <div key={t.id} style={{ display: "flex", alignItems: "center", marginBottom: 8, gap: 8 }}>
            <div style={{ width: 150, fontSize: 12, color: "#cbd5e1", flexShrink: 0, textAlign: "right" }}>{t.nom}</div>
            <div style={{ flex: 1, position: "relative", height: 22, background: "#0f172a", borderRadius: 4 }}>
              <div style={{
                position: "absolute", left: `${leftPct}%`, width: `${Math.max(widthPct, 1)}%`,
                height: "100%", background: barColor, borderRadius: 4, opacity: 0.85,
                display: "flex", alignItems: "center", paddingLeft: 6, fontSize: 10, color: "#fff",
              }}>{t.wbs}</div>
            </div>
          </div>
        );
      })}
      <div style={{ display: "flex", justifyContent: "space-between", paddingLeft: 158, fontSize: 11, color: "#64748b", marginTop: 4 }}>
        <span>{minDate.toLocaleDateString("fr-FR")}</span>
        <span>{maxDate.toLocaleDateString("fr-FR")}</span>
      </div>
    </div>
  );
}

function SCurveChart({ pv, ev, ac, bac, avancement }) {
  const w = 600, h = 220;
  const pts = 10;
  const points = (val) => Array.from({ length: pts + 1 }, (_, i) => {
    const x = 40 + (i / pts) * (w - 60);
    const y = h - 30 - (i / pts) * (h - 50) * (val / bac);
    return `${x},${y}`;
  });

  const planPts = Array.from({ length: pts + 1 }, (_, i) => {
    const x = 40 + (i / pts) * (w - 60);
    const frac = i / pts;
    const val = bac * (frac < 0.2 ? frac * 0.5 : frac < 0.8 ? 0.1 + (frac - 0.2) * 1.5 : 0.9 + (frac - 0.8) * 0.5);
    const y = h - 30 - Math.min(val / bac, 1) * (h - 50);
    return `${x},${y}`;
  });

  const curIdx = Math.round(avancement / 100 * pts);
  const evPts = Array.from({ length: curIdx + 1 }, (_, i) => {
    const x = 40 + (i / pts) * (w - 60);
    const frac = i / pts;
    const val = ev * (frac / (curIdx / pts || 1));
    const y = h - 30 - Math.min(val / bac, 1) * (h - 50);
    return `${x},${y}`;
  });

  const acPts = Array.from({ length: curIdx + 1 }, (_, i) => {
    const x = 40 + (i / pts) * (w - 60);
    const frac = i / pts;
    const val = ac * (frac / (curIdx / pts || 1));
    const y = h - 30 - Math.min(val / bac, 1) * (h - 50);
    return `${x},${y}`;
  });

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", maxHeight: 240 }}>
        <line x1={40} y1={h - 30} x2={w - 20} y2={h - 30} stroke="#334155" />
        <line x1={40} y1={20} x2={40} y2={h - 30} stroke="#334155" />
        <polyline points={planPts.join(" ")} fill="none" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5,3" />
        <polyline points={evPts.join(" ")} fill="none" stroke="#22c55e" strokeWidth={2.5} />
        <polyline points={acPts.join(" ")} fill="none" stroke="#f59e0b" strokeWidth={2.5} />
        {["0", "25%", "50%", "75%", "100%"].map((l, i) => (
          <text key={l} x={40 + i * (w - 60) / 4} y={h - 14} fontSize={10} fill="#64748b" textAnchor="middle">{l}</text>
        ))}
        <text x={14} y={20} fontSize={10} fill="#64748b">€</text>
      </svg>
      <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: 12 }}>
        {[["#3b82f6", "PV — Valeur planifiée", "dashed"], ["#22c55e", "EV — Valeur acquise", "solid"], ["#f59e0b", "AC — Coût réel", "solid"]].map(([c, l]) => (
          <span key={l} style={{ color: c, display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ width: 20, height: 2, background: c, display: "inline-block" }} />{l}
          </span>
        ))}
      </div>
    </div>
  );
}

function PhaseDocuments() {
  const phases = [
    { nom: "Initialisation", docs: ["Charte de projet", "Registre des parties prenantes", "Étude de faisabilité"] },
    { nom: "Planification", docs: ["Plan de management projet", "WBS", "Planning Gantt", "Registre des risques", "Plan qualité"] },
    { nom: "Exécution", docs: ["Rapports d'avancement", "Comptes-rendus de chantier", "Plans d'exécution", "Procès-verbaux"] },
    { nom: "Surveillance", docs: ["Rapports EVM hebdo", "Fiches d'écarts", "Demandes de modification", "Tableaux de bord"] },
    { nom: "Clôture", docs: ["PV de réception", "DOE", "Bilan de projet", "Retour d'expérience"] },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12 }}>
      {phases.map(ph => (
        <div key={ph.nom} style={{ background: "#0f172a", borderRadius: 8, padding: 12 }}>
          <div style={{ fontWeight: 700, color: "#f59e0b", marginBottom: 8, fontSize: 12 }}>{ph.nom}</div>
          {ph.docs.map(d => (
            <div key={d} style={{ fontSize: 11, color: "#94a3b8", marginBottom: 4, display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ color: "#22c55e" }}>○</span>{d}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function getCurrentWeek() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  return Math.ceil(((now - start) / 86400000 + start.getDay() + 1) / 7);
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  app: { display: "flex", minHeight: "100vh", background: "#0a0f1e", fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif", color: "#e2e8f0" },
  sidebar: { width: 240, background: "#080d1a", borderRight: "1px solid #1e293b", display: "flex", flexDirection: "column", padding: "0 0 16px", flexShrink: 0 },
  logo: { display: "flex", alignItems: "center", gap: 10, padding: "24px 20px", borderBottom: "1px solid #1e293b" },
  logoIcon: { fontSize: 24, color: "#f59e0b" },
  logoText: { fontSize: 22, fontWeight: 800, letterSpacing: -1, color: "#f1f5f9" },
  nav: { flex: 1, padding: "12px 8px", overflowY: "auto" },
  navBtn: { display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 12px", background: "none", border: "none", color: "#94a3b8", cursor: "pointer", borderRadius: 6, fontSize: 13, textAlign: "left", transition: "all .15s" },
  navBtnActive: { background: "#f59e0b15", color: "#f59e0b", fontWeight: 600 },
  navSubBtn: { paddingLeft: 20, fontSize: 12 },
  navIcon: { fontSize: 14, opacity: 0.7 },
  navSeparator: { marginTop: 16, borderTop: "1px solid #1e293b", paddingTop: 12 },
  navSepLabel: { fontSize: 10, color: "#475569", letterSpacing: 1, textTransform: "uppercase", padding: "0 12px" },
  navProjName: { fontSize: 11, color: "#64748b", padding: "4px 12px 8px", fontStyle: "italic", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  sidebarFooter: { display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", borderTop: "1px solid #1e293b" },
  userAvatar: { width: 32, height: 32, borderRadius: "50%", background: "#f59e0b", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: "#000", flexShrink: 0 },
  userName: { fontSize: 13, fontWeight: 600, color: "#e2e8f0" },
  userRole: { fontSize: 11, color: "#64748b" },
  main: { flex: 1, overflowY: "auto", position: "relative" },
  page: { padding: "32px 36px", maxWidth: 1200 },
  pageHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 },
  pageTitle: { fontSize: 26, fontWeight: 800, color: "#f1f5f9", letterSpacing: -0.5, margin: 0 },
  card: { background: "#0d1526", border: "1px solid #1e293b", borderRadius: 12, padding: 24, marginBottom: 20 },
  cardTitle: { fontSize: 15, fontWeight: 700, color: "#f1f5f9", marginTop: 0, marginBottom: 16 },
  kpiGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 24 },
  kpiCard: { background: "#0d1526", border: "1px solid #1e293b", borderRadius: 12, padding: 20 },
  kpiValue: { fontSize: 26, fontWeight: 800, color: "#f1f5f9" },
  kpiLabel: { fontSize: 12, color: "#94a3b8", marginTop: 4, fontWeight: 500 },
  kpiSub: { fontSize: 11, color: "#475569", marginTop: 2 },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", fontSize: 11, color: "#64748b", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, padding: "8px 12px", borderBottom: "1px solid #1e293b" },
  td: { padding: "12px 12px", borderBottom: "1px solid #0f172a", fontSize: 13, color: "#cbd5e1", verticalAlign: "middle" },
  tr: { transition: "background .1s", cursor: "default" },
  badge: { display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 },
  progressWrap: { background: "#1e293b", borderRadius: 20, height: 6, overflow: "hidden", minWidth: 80, marginBottom: 2 },
  progressBar: { height: "100%", background: "linear-gradient(90deg, #f59e0b, #f97316)", borderRadius: 20, transition: "width .5s" },
  bigProgress: { background: "#1e293b", borderRadius: 20, height: 12, overflow: "hidden" },
  bigProgressBar: { height: "100%", background: "linear-gradient(90deg, #f59e0b, #f97316)", borderRadius: 20 },
  btnPrimary: { background: "linear-gradient(135deg, #f59e0b, #f97316)", color: "#000", border: "none", padding: "10px 20px", borderRadius: 8, fontWeight: 700, cursor: "pointer", fontSize: 13 },
  btnSecondary: { background: "#1e293b", color: "#e2e8f0", border: "1px solid #334155", padding: "10px 20px", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 13 },
  btnSm: { background: "#1e293b", color: "#94a3b8", border: "1px solid #334155", padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12 },
  btnBack: { background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 13, padding: 0, marginBottom: 4 },
  tabs: { display: "flex", gap: 4, marginBottom: 24, borderBottom: "1px solid #1e293b", paddingBottom: 0 },
  tab: { background: "none", border: "none", color: "#64748b", padding: "10px 16px", cursor: "pointer", fontSize: 13, borderBottom: "2px solid transparent", transition: "all .15s" },
  tabActive: { color: "#f59e0b", borderBottomColor: "#f59e0b", fontWeight: 700 },
  projGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 },
  projCard: { background: "#0d1526", border: "1px solid #1e293b", borderRadius: 12, padding: 20 },
  projCardHeader: { display: "flex", justifyContent: "space-between", marginBottom: 12 },
  projCardTitle: { fontSize: 16, fontWeight: 700, color: "#f1f5f9", margin: "0 0 4px" },
  projCardBudget: { fontSize: 13, color: "#64748b", marginBottom: 12 },
  projCardMeta: { fontSize: 11, color: "#64748b", marginTop: 4, marginBottom: 12 },
  projCardKpis: { display: "flex", gap: 8 },
  miniKpi: { flex: 1, background: "#0a0f1e", borderRadius: 6, padding: "6px 8px", textAlign: "center" },
  miniKpiLabel: { display: "block", fontSize: 10, color: "#64748b" },
  miniKpiVal: { display: "block", fontSize: 14, fontWeight: 700, color: "#f1f5f9" },
  metaItem: { marginBottom: 8 },
  metaLabel: { fontSize: 11, color: "#64748b", marginBottom: 2 },
  metaVal: { fontSize: 14, fontWeight: 600, color: "#e2e8f0" },
  milestoneList: { display: "flex", flexDirection: "column", gap: 12 },
  milestone: { display: "flex", alignItems: "flex-start", gap: 12 },
  milestoneDot: { width: 12, height: 12, borderRadius: "50%", flexShrink: 0, marginTop: 3 },
  milestoneName: { fontWeight: 600, color: "#e2e8f0", fontSize: 13 },
  milestoneDate: { fontSize: 12, color: "#64748b", marginTop: 2 },
  ppItem: { display: "flex", alignItems: "center", gap: 10, marginBottom: 10 },
  ppAvatar: { width: 28, height: 28, borderRadius: "50%", background: "#1e293b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#f59e0b", flexShrink: 0 },
  alert: { background: "#ef444415", border: "1px solid #ef444430", borderRadius: 8, padding: "10px 14px", marginBottom: 8, fontSize: 13, color: "#fca5a5" },
  alertOk: { background: "#22c55e15", border: "1px solid #22c55e30", borderRadius: 8, padding: "10px 14px", marginBottom: 8, fontSize: 13, color: "#86efac" },
  riskLegend: { display: "flex", gap: 16, fontSize: 12 },
  interpretCard: { background: "#0a0f1e", borderRadius: 10, padding: 16 },
  interpretTitle: { fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 },
  interpretVal: { fontSize: 18, fontWeight: 800, marginBottom: 8 },
  interpretDesc: { fontSize: 13, color: "#94a3b8", lineHeight: 1.5 },
  docGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 20 },
  docCard: { background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 10, padding: 16 },
  docIcon: { fontSize: 28, marginBottom: 8 },
  docName: { fontWeight: 600, fontSize: 13, color: "#e2e8f0", marginBottom: 4, wordBreak: "break-all" },
  docMeta: { fontSize: 11, color: "#64748b" },
  rapportSection: { borderTop: "1px solid #1e293b", paddingTop: 20, marginTop: 20 },
  rapportSectionTitle: { fontSize: 14, fontWeight: 700, color: "#f59e0b", marginBottom: 16 },
  stateFin: { background: "#0a0f1e", borderRadius: 10, padding: 20 },
  modal: { position: "fixed", inset: 0, background: "#00000080", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modalBox: { background: "#0d1526", border: "1px solid #1e293b", borderRadius: 16, padding: 32, width: 500, maxWidth: "90vw" },
  formGroup: { marginBottom: 16 },
  label: { display: "block", fontSize: 12, color: "#94a3b8", marginBottom: 6, fontWeight: 600 },
  input: { width: "100%", background: "#0a0f1e", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 14, outline: "none", boxSizing: "border-box" },
  notification: { position: "fixed", top: 20, right: 20, padding: "12px 24px", borderRadius: 10, fontWeight: 600, fontSize: 14, color: "#000", zIndex: 2000, boxShadow: "0 4px 20px #00000060" },
};
