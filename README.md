# BTP PMIS — Logiciel de Gestion de Projet BTP conforme PMI

## Description

Application web de gestion de projet BTP (Bâtiment et Travaux Publics) conforme aux standards du **Project Management Institute (PMI)**.

## Fonctionnalités

### Tableau de Bord Portefeuille
- KPIs globaux : projets actifs, retards, budget total, écart cumulé
- Liste des projets avec SPI/CPI en temps réel
- Codes couleur automatiques (vert / orange / rouge)

### Gestion des Projets
- Création de projets MOA / MOE
- Statuts : Actif, Pause, Arrêt, Clôturé
- Suivi des parties prenantes

### WBS & Planning
- Structure WBS hiérarchique
- Diagramme de Gantt interactif
- Statuts des tâches : Complétée / En cours / Non entamée

### Suivi EVM (Earned Value Management)
Calcul automatique de tous les indicateurs PMI :
- **PV** — Planned Value (Valeur Planifiée)
- **EV** — Earned Value (Valeur Acquise)
- **AC** — Actual Cost (Coût Réel)
- **SPI** — Schedule Performance Index
- **CPI** — Cost Performance Index
- **EAC** — Estimate At Completion
- **ETC** — Estimate To Complete
- **VAC** — Variance At Completion
- **CV** — Cost Variance
- **SV** — Schedule Variance

Seuils automatiques PMI :
- SPI < 0.95 → 🔴 Retard
- CPI < 0.95 → 🔴 Dépassement budgétaire
- SPI > 1.05 → 🟢 Avance

### Courbe S
Visualisation graphique PV / EV / AC sur toute la durée du projet.

### Gestion des Risques
- Registre des risques
- Matrice Probabilité × Impact (5×5)
- Calcul automatique de l'EMV (Expected Monetary Value)
- Réserve de contingence recommandée

### Gestion Documentaire
- Upload et classification par domaine PMI
- Documents requis par phase PMI (Initialisation → Clôture)
- Historique des versions

### Rapport Hebdomadaire Automatique
- Avancement physique et financier
- Analyse EVM complète
- Risques critiques
- État du projet (conforme / retard / dépassement)
- Export PDF & Word

---

## Installation & Démarrage

### Prérequis
- Node.js >= 16
- npm >= 8

### Installation
```bash
npm install
```

### Démarrage en développement
```bash
npm start
```
L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

### Build de production
```bash
npm run build
```

---

## Architecture

```
btp-pmis/
├── public/
│   └── index.html          # Point d'entrée HTML
├── src/
│   ├── index.js            # Point d'entrée React
│   └── App.jsx             # Application complète (composant principal)
├── package.json
└── README.md
```

---

## Processus PMI Intégrés

| Groupe de Processus | Couverture |
|---|---|
| Initialisation | ✅ Charte projet, parties prenantes |
| Planification | ✅ WBS, planning, risques, budget |
| Exécution | ✅ Suivi tâches, documents |
| Surveillance & Maîtrise | ✅ EVM, rapports, alertes |
| Clôture | ✅ Bilan, documentation |

## Domaines PMI Couverts

- ✅ Intégration — tableau de bord centralisé
- ✅ Contenu (Scope) — WBS hiérarchique
- ✅ Délais — Gantt, SPI, chemin critique
- ✅ Coûts — EVM complet, CPI, EAC
- ✅ Qualité — validation documentaire par phase
- ✅ Ressources — parties prenantes, RACI
- ✅ Risques — registre, matrice P×I, EMV
- ✅ Communication — rapports hebdomadaires
- ✅ Approvisionnements — documents contractuels
- ✅ Parties prenantes — gestion et suivi

---

## Technologies

- **React 18** — Interface utilisateur
- **CSS-in-JS** — Styles inline (aucune dépendance CSS externe)
- **SVG natif** — Graphiques et courbe S

---

*Développé conformément au PMBOK® Guide — Project Management Institute*
