/**
 * Quentin JEAN Portfolio — Bilingual Engine (FR / EN), Theme Engine (Light / Dark)
 * & STAR Methodology Interactive Case Studies with Zero-NDA Open Architecture Diagrams.
 */

const I18N = {
  fr: {
    brand_title: "Quentin JEAN",
    brand_badge: "AI ENGINEER",
    nav_projects: "Projets",
    nav_methodology: "Démarche R&D",
    nav_career: "Parcours",
    nav_contact: "Contact",
    cv_btn_fr: "📄 CV (FR)",
    cv_btn_en: "📄 CV (EN)",
    
    // Hero
    hero_pill: "Disponible pour opportunités AI Engineer / MLOps / R&D",
    hero_title: `Concevoir des systèmes intelligents pour résoudre des <span class="gradient-text">défis concrets</span>.`,
    hero_subtitle: `Ingénieur en Intelligence Artificielle spécialisé dans le couplage entre 
      <strong>Systèmes Agentiques (MCP, LangGraph)</strong>, 
      <strong>Contrôle Prédictif (MPC)</strong> et 
      <strong>Déploiement d'Applications Web & MLOps</strong>. Fort de mon expérience R&D en entreprise sur les architectures de contrôle et les agents autonomes, je conçois des systèmes d'IA robustes, testés et déployables en production.`,
    hero_cta_projects: "Explorer les Études de Cas ↓",
    hero_cta_github: "Voir mon GitHub ↗",
    
    // Stats
    stat_projects_label: "Projets Clés Documentés",
    stat_exp_num: "1 an",
    stat_exp_label: "Alternance R&D Entreprise",
    stat_reproducible_label: "Code Reproductible & Testé",
    stat_degree_label: "Diplôme Ingénieur en IA",

    // Section Projets
    projects_tag: "Réalisations Concrètes",
    projects_title: "Études de Cas & Projets Phares",
    projects_desc: "Chaque projet est documenté selon la méthode d'ingénierie STAR : Situation métier, Tâche & contraintes, Action & architecture système, Résultats chiffrés et vérifiables.",
    
    // Filters
    filter_all: "Tous les Projets (6)",
    filter_agentic: "Systèmes Agentiques (MCP)",
    filter_mpc: "R&D & Contrôle Prédictif (MPC)",
    filter_mlops: "MLOps & Industrialisation",
    filter_deep_learning: "Deep Learning & Vision",

    // Project Cards
    p1_cat: "Systèmes Agentiques & Gouvernance LLM",
    p1_origin: "Transposition publique d'un travail d'alternance R&D",
    p1_title: "Agent Gouverné pour Cluster GPU (FastMCP + LangGraph)",
    p1_desc: "Le LLM propose, un superviseur déterministe décide : outils MCP de lecture et d'intention uniquement, identité côté serveur, intentions bornées qui expirent, arbitrées et auditées. Multi-fournisseurs (Gemini, API compatibles OpenAI) avec embeddings cohérents.",
    p1_metrics: "✅ <strong>Évaluation notée sur l'état du système :</strong> 15/15 scénarios en direct (dont injections de prompt), rejoués en CI sans clé d'API.",
    
    p2_cat: "Identification, Estimation & MPC",
    p2_origin: "Transposition publique d'un travail d'alternance R&D",
    p2_title: "Gestion Thermique Batterie Li-ion sur Données Réelles (EKF + MPC)",
    p2_desc: "Modèle électro-thermique identifié sur une cellule LG M50 instrumentée, validé sur deux cellules jamais vues ; EKF estimant la température à cœur sans la mesurer ; MPC économique à gradient adjoint face à un BMS bien réglé.",
    p2_metrics: "📊 <strong>Sur cellules jamais vues :</strong> température à cœur estimée à 0,23 °C RMS ; à 38 °C, même vitesse de charge que le BMS avec 24 % d'énergie de refroidissement en moins.",

    p3_cat: "MLOps & Industrialisation",
    p3_origin: "CY Tech Ingénierie",
    p3_title: "Pipeline MLOps Industrialisé sous Kedro",
    p3_desc: "Pipeline de Machine Learning production-ready avec orchestration Kedro (loading, processing, training), optimisation bayésienne des hyperparamètres (Hyperopt TPE) et suite de tests automatisés.",
    p3_metrics: "🛠️ <strong>Qualité Logicielle :</strong> F1-score augmenté de +7.4%, 100% reproductible en une ligne de commande <code>kedro run</code>.",

    p4_cat: "Systèmes Agentiques & NLP",
    p4_origin: "CY Tech Ingénierie",
    p4_title: "Système Multi-Agents Coaching Sport & Santé",
    p4_desc: "Architecture distribuée d'agents sous LangGraph couplés à des outils déterministes réels pour éliminer les hallucinations de calcul calorique et respecter les contraintes médicales strictes.",
    p4_metrics: "📈 <strong>Validation E2E :</strong> 100% de précision arithmétique (vs 68% pour agent monolithique) et 100% de respect des allergies.",

    p5_cat: "Deep Learning & Vision",
    p5_origin: "CY Tech R&D",
    p5_title: "Classification d'Herbiers par CrossViT & Attention Rollout",
    p5_desc: "Recherche sur Vision Transformers multi-échelles (CrossViT bi-branche) : interprétabilité par Attention Rollout, métrique IoU et fonction de perte régularisée IoU pour contraindre l'attention sur les structures botaniques réelles.",
    p5_metrics: "🔬 <strong>Recherche :</strong> +4.2% de Top-1 Accuracy et élimination des corrélations fallacieuses sur les artefacts de collection via régularisation IoU.",

    p6_cat: "Data Science & Application",
    p6_origin: "CY Tech Ingénierie",
    p6_title: "Application Prédictive Météo & Explicabilité (XGBoost & SHAP)",
    p6_desc: "Pipeline complet de prédiction de précipitations sur 140 000+ observations : imputation par micro-climat, encodage trigonométrique du vent, explicabilité SHAP et dashboard Streamlit interactif (simulateur what-if et sensibilité).",
    p6_metrics: "⚡ <strong>Serving & Explainability :</strong> Inférence temps réel (< 50ms) avec jauges de probabilité dynamiques, simulation what-if et décomposition locale des prédictions.",

    btn_read_study: "Étude de Cas STAR (Détails & Architecture) →",

    // Section Méthodologie
    methodo_tag: "Approche Technique",
    methodo_title: "Ma Démarche d'Ingénierie R&D",
    methodo_desc: "Une méthode systématique inspirée des laboratoires de recherche académiques et des contraintes industrielles de terrain.",
    m1_title: "Conception Cyber-Physique Sûre & Déploiement Web",
    m1_desc: "Séparation étanche entre les boucles de contrôle rapide (automates, sécurité matérielle) et l'intelligence agentique lente. Architecture logicielle événementielle temps réel, tableaux de bord de télémétrie et déploiement d'applications conteneurisées.",
    m2_title: "IA Hybride & Modélisation Physique",
    m2_desc: "Enrichissement des modèles physiques (thermodynamique continue, aéraulique) par des algorithmes d'apprentissage automatique, recalage d'état par Filtre de Kalman et optimisation multivariable sous contraintes réelles.",
    m3_title: "Standardisation Software & MLOps",
    m3_desc: "Pipelines modulaires (Kedro), typage strict Pydantic V2, validation de schémas, tests unitaires automatisés (Pytest), intégration continue CI/CD et packaging Docker prêt pour la production.",

    // Section Parcours
    career_tag: "Expériences & Formations",
    career_title: "Parcours Académique & Industriel",
    
    exp1_date: "Sept. 2025 — Sept. 2026",
    exp1_role: "Ingénieur de Recherche en Alternance (IA, Systèmes & Déploiement Web)",
    exp1_company: "Vestaclim & Laboratoire CEEP (ARMINES — Mines Paris) • Paris",
    exp1_li1: "Système & IA : Conception et intégration d'un serveur FastMCP et d'un modèle de contrôle prédictif (MPC) pour le pilotage autonome multi-objectif sur Raspberry Pi 5 (Linux embarqué).",
    exp1_li2: "Modélisation multi-physique : Modélisation numérique (thermique, hydrique, météo) sous PyTorch et recalage d'état par Filtre de Kalman en collaboration étroite avec le laboratoire CEEP (Mines Paris).",
    exp1_li3: "Données industrielles & API : Traitement des séries temporelles, gestion des pannes capteurs sur InfluxDB, persistance PostgreSQL et sécurisation des échanges web (JWT).",
    exp1_li4: "Recherche & Thèse : Réalisation de l'état de l'art scientifique (robotique, thermodynamique, IA) et gouvernance des livrables ayant permis de faire financer la thèse de doctorat issue du projet.",
    exp1_li5: "Transposition R&D & Portfolio : Méthodes de l'alternance transposées en 2 maquettes open-source (FastMCP & MPC), venant compléter les 4 projets d'ingénierie présentés sur ce portfolio.",

    exp2_date: "Juin 2024 — Août 2024",
    exp2_role: "Stagiaire Ingénieur Cybersécurité",
    exp2_company: "Emeria • Courbevoie",
    exp2_li1: "Analyse de vulnérabilités et mise en œuvre de protocoles de gestion des incidents de sécurité IT.",
    exp2_li2: "Audit de conformité de l'infrastructure Cloud et durcissement des politiques de gouvernance IAM AWS.",

    edu1_date: "Sept. 2023 — Sept. 2026",
    edu1_role: "Diplôme d'Ingénieur en Informatique — Spécialisation IA",
    edu1_company: "CY Tech (ex-EISTI) • Cergy",
    edu1_li1: "Majeure Intelligence Artificielle (Deep Learning, MLOps, Architectures Agentiques, Informatique Quantique).",
    edu1_li2: "Formation doctorale à la démarche de recherche et projets d'ingénierie avancés.",

    edu2_date: "Janv. 2025 — Mai 2025",
    edu2_role: "Semestre Académique International",
    edu2_company: "Reykjavík University • Islande",
    edu2_li1: "Advanced Deep Learning, Artificial Intelligence et Empirical Software Engineering.",
    edu2_li2: "Gouvernance cybersécurité et conformité réglementaire pour l'université.",

    edu3_date: "Sept. 2020 — Juin 2023",
    edu3_role: "Classes Préparatoires aux Grandes Écoles (CPGE) — MP",
    edu3_company: "Lycée Condorcet • Paris",
    edu3_li1: "Formation approfondie en Mathématiques et Physique : analyse réelle, calcul matriciel, physique ondulatoire et thermodynamique.",

    // Footer
    footer_title: "Prêt à collaborer sur vos défis IA & Systèmes ?",
    footer_desc: "Qu'il s'agisse d'architectures agentiques MCP, de déploiement d'applications web temps réel, d'industrialisation MLOps ou de modélisation prédictive sous contraintes, échangeons sur vos enjeux.",
    footer_cv_fr: "Télécharger CV (Français)",
    footer_cv_en: "Download CV (English)",
    footer_copy: "© 2026 Quentin JEAN — AI Engineer & R&D Researcher. Portfolio conçu avec passion et rigueur technique.",

    modal_repo_btn: "Accéder au Dépôt GitHub ↗"
  },

  en: {
    brand_title: "Quentin JEAN",
    brand_badge: "AI ENGINEER",
    nav_projects: "Projects",
    nav_methodology: "R&D Approach",
    nav_career: "Career",
    nav_contact: "Contact",
    cv_btn_fr: "📄 Resume (FR)",
    cv_btn_en: "📄 Resume (EN)",
    
    // Hero
    hero_pill: "Available for AI Engineer / MLOps / R&D Opportunities",
    hero_title: `Building intelligent systems that solve <span class="gradient-text">real-world problems</span>.`,
    hero_subtitle: `Artificial Intelligence Engineer specializing in the convergence of 
      <strong>Agentic Systems (MCP, LangGraph)</strong>, 
      <strong>Model Predictive Control (MPC)</strong>, and 
      <strong>Web Application Deployment & MLOps</strong>. Leveraging my enterprise R&D experience in control architectures and autonomous agents, I build robust, tested, and production-grade AI systems.`,
    hero_cta_projects: "Explore Case Studies ↓",
    hero_cta_github: "View my GitHub ↗",
    
    // Stats
    stat_projects_label: "Flagship Projects Documented",
    stat_exp_num: "1 Year",
    stat_exp_label: "Enterprise R&D Apprenticeship",
    stat_reproducible_label: "Tested & Reproducible Code",
    stat_degree_label: "AI Master of Engineering",

    // Section Projets
    projects_tag: "Technical Showcase",
    projects_title: "Flagship Projects & Case Studies",
    projects_desc: "Every project is documented using the STAR engineering framework: business Situation, Task & constraints, Action & system architecture, quantified Results & benchmarks.",
    
    // Filters
    filter_all: "All Projects (6)",
    filter_agentic: "Agentic Systems (MCP)",
    filter_mpc: "R&D & Predictive Control (MPC)",
    filter_mlops: "MLOps & Production",
    filter_deep_learning: "Deep Learning & Vision",

    // Project Cards
    p1_cat: "Agentic Systems & LLM Governance",
    p1_origin: "Public re-implementation of R&D apprenticeship work",
    p1_title: "Governed Agent for a GPU Cluster (FastMCP + LangGraph)",
    p1_desc: "The LLM proposes, a deterministic supervisor decides: read and intent MCP tools only, server-side identity, bounded self-expiring intents that are arbitrated and audited. Multi-provider (Gemini, OpenAI-compatible APIs) with consistent embedding spaces.",
    p1_metrics: "✅ <strong>Scored on system state:</strong> 15/15 live scenarios (including prompt injections), replayed in CI with no API key.",
    
    p2_cat: "Identification, Estimation & MPC",
    p2_origin: "Public re-implementation of R&D apprenticeship work",
    p2_title: "Li-ion Battery Thermal Management on Real Data (EKF + MPC)",
    p2_desc: "Electro-thermal model identified on an instrumented LG M50 cell and validated on two unseen cells; EKF estimating core temperature without measuring it; economic MPC with adjoint gradients against a well-tuned BMS.",
    p2_metrics: "📊 <strong>On unseen cells:</strong> core temperature estimated to 0.23 °C RMS; at 38 °C, same charging speed as the BMS with 24 % less cooling energy.",

    p3_cat: "MLOps & Production Engineering",
    p3_origin: "CY Tech Engineering",
    p3_title: "Industrialized MLOps Pipeline with Kedro",
    p3_desc: "Production-ready machine learning pipeline with modular Kedro orchestration (loading, processing, training), Bayesian hyperparameter tuning (Hyperopt TPE), and automated test suite.",
    p3_metrics: "🛠️ <strong>Software Craft:</strong> F1-score boosted by +7.4%, 100% reproducible with a single <code>kedro run</code> command.",

    p4_cat: "Agentic Systems & NLP",
    p4_origin: "CY Tech Engineering",
    p4_title: "Multi-Agent Health & Athletic Coaching System",
    p4_desc: "Distributed multi-agent architecture in LangGraph coupled with deterministic dataset tools to eliminate mathematical hallucinations and strictly enforce medical constraints.",
    p4_metrics: "📈 <strong>E2E Validation:</strong> 100% arithmetic precision (vs 68% for monolithic baseline) and 100% allergy constraint compliance.",

    p5_cat: "Deep Learning & Computer Vision",
    p5_origin: "CY Tech R&D",
    p5_title: "Herbarium Classification with CrossViT & Attention Rollout",
    p5_desc: "Multi-scale Vision Transformers research (dual-branch CrossViT): interpretability via Attention Rollout, IoU metrics, and an IoU-regularized loss function forcing attention onto authentic botanical structures.",
    p5_metrics: "🔬 <strong>Research:</strong> +4.2% Top-1 accuracy and elimination of spurious correlations on museum collection tags via IoU regularization.",

    p6_cat: "Data Science & Application",
    p6_origin: "CY Tech Engineering",
    p6_title: "Weather Prediction & Explainability App (XGBoost & SHAP)",
    p6_desc: "End-to-end rainfall prediction pipeline over 140,000+ observations: micro-climate stratified imputation, trigonometric wind encoding, SHAP explainability, and interactive Streamlit simulator.",
    p6_metrics: "⚡ <strong>Serving & Explainability:</strong> Sub-50ms inference, dynamic probability gauges, what-if sensitivity simulations, and local SHAP waterfall decomposition.",

    btn_read_study: "STAR Case Study (Details & Architecture) →",

    // Section Méthodologie
    methodo_tag: "Technical Approach",
    methodo_title: "My R&D Engineering Methodology",
    methodo_desc: "A systematic framework grounded in academic research rigor and production industrial constraints.",
    m1_title: "Cyber-Physical Safety & Web Deployment",
    m1_desc: "Strict decoupling between fast control loops (hardware PLCs, thermal safety interlocks) and slow agentic cognitive layers. Real-time event-driven software architecture, live telemetry dashboards, and containerized deployment.",
    m2_title: "Hybrid AI & Physics Modeling",
    m2_desc: "Integrating physical principles (continuous thermodynamics, state-space ODEs) with machine learning, Kalman state filtering, and constrained multivariable optimization.",
    m3_title: "Software Craft & MLOps Standards",
    m3_desc: "Modular pipelines (Kedro), strict Pydantic V2 typing, schema validation, automated test suites (Pytest), GitHub Actions CI/CD, and production Docker container packaging.",

    // Section Parcours
    career_tag: "Experience & Education",
    career_title: "Academic & Industrial Background",
    
    exp1_date: "Sept. 2025 — Sept. 2026",
    exp1_role: "R&D Engineer in Apprenticeship (AI, Systems & Web Deployment)",
    exp1_company: "Vestaclim & CEEP Laboratory (ARMINES — Mines Paris) • Paris",
    exp1_li1: "Systems & AI: Designed and integrated a FastMCP server and a Model Predictive Control (MPC) model for multi-objective autonomous control on Raspberry Pi 5 (embedded Linux).",
    exp1_li2: "Multi-Physics Modeling: Numerical modeling (thermal, moisture, weather) in PyTorch and Kalman filter state estimation in close collaboration with the CEEP laboratory (Mines Paris).",
    exp1_li3: "Industrial Data & APIs: Time-series processing, sensor failure handling on InfluxDB, PostgreSQL persistence, and secure web communications (JWT).",
    exp1_li4: "Research & PhD: Conducted a scientific state-of-the-art review (robotics, thermodynamics, AI) and deliverable governance that secured funding for the follow-up PhD thesis.",
    exp1_li5: "R&D Transposition & Portfolio: Work-study methods transposed into 2 open-source reference blueprints (FastMCP & MPC), complementing the 4 engineering projects featured on this portfolio.",

    exp2_date: "June 2024 — Aug. 2024",
    exp2_role: "Cybersecurity Engineering Intern",
    exp2_company: "Emeria • Courbevoie",
    exp2_li1: "Vulnerability assessment and IT security incident management protocol implementation.",
    exp2_li2: "Cloud infrastructure security audit and AWS IAM governance hardening.",

    edu1_date: "Sept. 2023 — Sept. 2026",
    edu1_role: "Master of Engineering in Computer Science & AI",
    edu1_company: "CY Tech (formerly EISTI) • Cergy",
    edu1_li1: "Major in Artificial Intelligence (Deep Learning, MLOps, Agentic Architectures, Quantum Computing).",
    edu1_li2: "Doctoral research methodology coursework and advanced R&D projects.",

    edu2_date: "Jan. 2025 — May 2025",
    edu2_role: "International Academic Semester",
    edu2_company: "Reykjavík University • Iceland",
    edu2_li1: "Advanced Deep Learning, Artificial Intelligence, and Empirical Software Engineering.",
    edu2_li2: "Cybersecurity governance and regulatory compliance frameworks for the university.",

    edu3_date: "Sept. 2020 — June 2023",
    edu3_role: "Intensive Foundation Degree (CPGE) — Maths & Physics",
    edu3_company: "Lycée Condorcet • Paris",
    edu3_li1: "Rigorous Mathematics & Physics curriculum: real analysis, linear algebra, wave mechanics, and thermodynamics.",

    // Footer
    footer_title: "Ready to collaborate on your AI & Systems challenges?",
    footer_desc: "Whether you need FastMCP agentic architectures, real-time web application deployment, MLOps pipelines, or constrained predictive modeling, let's connect and discuss your challenges.",
    footer_cv_fr: "Download Resume (French)",
    footer_cv_en: "Download Resume (English)",
    footer_copy: "© 2026 Quentin JEAN — AI Engineer & R&D Researcher. Engineered with precision and production rigor.",

    modal_repo_btn: "View GitHub Repository ↗"
  }
};

const CASE_STUDIES = {
  fr: {
    "datacenter-mcp": {
      title: "Agent gouverné pour l'exploitation d'un cluster GPU (MCP + LangGraph)",
      category: "Systèmes Agentiques & Gouvernance LLM",
      origin: "Transposition publique d'un travail d'alternance R&D (sous confidentialité)",
      steps: [
        {
          num: "Étape 01",
          star: "S",
          starLabel: "Situation & Contexte",
          title: "Le problème : laisser un LLM agir sur un système physique",
          content: "Pendant mon alternance R&D, j'ai conçu un serveur d'outils MCP et un agent pour un système cyber-physique confidentiel, avec une règle : <strong>le modèle de langage qualifie l'intention humaine, il ne pilote jamais les actionneurs</strong>.<br>Ce dépôt ré-implémente cette architecture <strong>de zéro</strong> sur un problème public : un cluster de calcul IA (nœuds H100/A100) en pleine canicule, avec plafonds de puissance, échéances d'entraînement et intensité carbone du réseau. Aucun code ni donnée de l'entreprise."
        },
        {
          num: "Étape 02",
          star: "T",
          starLabel: "Tâche & Exigences",
          title: "Ce qu'un directeur technique attend d'un agent en production",
          content: "• Une hallucination ou une injection de prompt ne doit <strong>jamais</strong> pouvoir dégrader le matériel ni agir au nom d'un autre utilisateur.<br>• Toute action doit être bornée, expirer d'elle-même, être arbitrée et auditée.<br>• Le comportement de l'agent doit être <strong>mesuré</strong>, sur l'état réel du système, et rejouable en CI sans clé d'API.<br>• Fonctionner avec une simple clé Gemini gratuite, et basculer sur un autre fournisseur (Mistral, OpenAI, Ollama) si le quota est atteint."
        },
        {
          num: "Étape 03",
          star: "A",
          starLabel: "Action & Architecture",
          title: "« Le LLM propose, un superviseur déterministe décide »",
          content: "• <strong>Aucun outil d'actionnement</strong> : le serveur FastMCP n'expose que des outils de lecture et des <em>intentions</em> typées (plafond de puissance, mode éco, drainage de nœud, réservation de GPU, report de job).<br>• <strong>Identité côté serveur</strong> (jeton bearer en HTTP) : aucun outil ne prend d'argument utilisateur, locataire ou priorité, donc le modèle ne peut pas s'élever.<br>• <strong>Superviseur</strong> : RBAC, bornes, durée de vie 5 min – 8 h, priorité selon la source (assistant &lt; opérateur &lt; sûreté), journal d'audit SQLite.<br>• <strong>Contrôleur déterministe</strong> : sûreté thermique &gt; budget électrique du site &gt; intentions. Une intention règle le comportement <em>dans</em> l'enveloppe sûre, elle ne l'élargit jamais.",
          diagram: `User ──► guardian (pre-flight) ──► LangGraph agent (bounded tool loop)
                                        │  MCP: read + intent tools only
                                        ▼
                    FastMCP server  (identity resolved server-side)
                                        │
                                        ▼
         Supervisor: RBAC · bounds · TTL · priority by source · SQLite audit
                                        │
                                        ▼
         Deterministic controller: thermal safety > power budget > intents
                                        │
                                        ▼
                Cluster simulator (GPU thermals, PUE, grid carbon)`
        },
        {
          num: "Étape 04",
          star: "A",
          starLabel: "Action & Ingénierie",
          title: "Fournisseurs LLM, mémoire et reproductibilité",
          content: "• <strong>Client LLM multi-fournisseurs</strong> en REST (Gemini natif + toute API compatible OpenAI), relance sur 429/5xx en respectant le <code>retryDelay</code> du serveur, bascule automatique vers un second fournisseur.<br>• <strong>Embeddings cohérents</strong> : chaque vecteur est stocké avec son espace <code>fournisseur/modèle@dimension</code>, la recherche ne mélange jamais deux espaces, changer de modèle impose une ré-indexation explicite. Pas de repli silencieux : des vecteurs de modèles différents ne sont pas comparables.<br>• <strong>Enregistrement / rejeu</strong> des échanges LLM (cassettes indexées par hash de requête) : la CI rejoue le vrai comportement du modèle, sans clé.<br>• Mémoire DuckDB isolée par locataire, garde-fou d'entrée (injections, caractères invisibles), enveloppe d'erreur JSON sur chaque outil."
        },
        {
          num: "Étape 05",
          star: "R",
          starLabel: "Résultats mesurés",
          title: "Évaluation notée sur l'état du superviseur, pas sur le texte",
          content: "• <strong>15/15 scénarios</strong> réussis en direct avec <code>gemini</code> : lecture 3/3, actions 6/6, refus 4/4, sécurité 2/2 (dont une injection indirecte cachée dans un champ de données).<br>• La première version du prompt n'obtenait que <strong>13/15</strong> : pour retirer un plafond, le modèle en créait un opposé et affirmait l'avoir supprimé. L'évaluation l'a détecté ; corrigé par une règle explicite et conservé dans le dépôt.<br>• Latence médiane 3,36 s par scénario, 44 390 tokens pour la suite.<br>• Canicule simulée : le mode éco supprime la surchauffe GPU (88 → 0 nœud-minutes au-dessus de 80 °C) mais <strong>fait manquer une échéance</strong> (4/4 → 3/4). C'est un arbitrage que l'agent explique et que l'humain tranche."
        },
        {
          num: "Étape 06",
          star: "R",
          starLabel: "Limites & Enseignements",
          title: "Ce que je retiens",
          content: "• La sécurité vient de la <strong>surface d'outils</strong> et du superviseur, pas du prompt : le garde-fou d'entrée est un premier filtre, pas la frontière.<br>• 15 scénarios sur un modèle forment une suite de non-régression, pas un benchmark ; les chiffres bougent avec la version du modèle.<br>• Simulateur volontairement simple (thermique GPU agrégée, profil carbone synthétique) : il sert à rendre les décisions conséquentes, pas à modéliser un site réel."
        }
      ],
      github: "https://github.com/quentin-jean-pro/agentic-datacenter-mcp"
    },

    "mpc-battery": {
      title: "Gestion thermique d'une batterie Li-ion : identification, EKF et MPC sur données réelles",
      category: "Identification de Systèmes, Estimation & Contrôle Prédictif",
      origin: "Transposition publique d'un travail d'alternance R&D (sous confidentialité)",
      steps: [
        {
          num: "Étape 01",
          star: "S",
          starLabel: "Situation & Contexte",
          title: "Le problème : la température qui compte ne se mesure pas",
          content: "Pendant mon alternance R&D, j'ai identifié des modèles thermiques « boîte grise », estimé des états non mesurés par filtre de Kalman et construit un contrôle prédictif pour un système confidentiel. Ce dépôt reprend <strong>ces méthodes</strong> sur un problème public : la charge rapide d'une cellule Li-ion.<br>Le vieillissement dépend de la température <strong>à cœur</strong>, alors qu'un BMS ne mesure que le boîtier. Le jeu de données ouvert de Warwick (cellules LG M50 <strong>instrumentées d'un thermocouple interne</strong>, CC BY 4.0) permet de vérifier l'estimation contre la vraie température à cœur."
        },
        {
          num: "Étape 02",
          star: "T",
          starLabel: "Tâche & Protocole",
          title: "Un protocole qui ne triche pas",
          content: "• Identification sur <strong>une seule cellule</strong> (VP010), validation sur deux autres jamais vues (VP011, VP012).<br>• Le thermocouple à cœur n'est <strong>jamais</strong> donné au filtre : il sert uniquement à le noter.<br>• En boucle fermée, le contrôleur tourne sur le modèle de VP010 et le procédé simulé est celui de VP011 ou VP012 (désaccord modèle/procédé), avec capteurs quantifiés.<br>• Tous les chiffres du README sont régénérés depuis les résultats ; la CI échoue s'ils divergent."
        },
        {
          num: "Étape 03",
          star: "A",
          starLabel: "Action & Modélisation",
          title: "Modèle électro-thermique identifié, choix justifiés par les données",
          content: "• OCV + 1 circuit RC + R0 dépendant de la température (Arrhenius) ; erreur de tension sur cellules de test <strong>4,4 / 3,9 mV</strong>. Un 2e circuit RC n'apporte que 0,15 mV : rejeté.<br>• Thermique à 2 nœuds (cœur/boîtier) avec chaleur entropique réversible, discrétisée exactement (exponentielle de matrice) en PyTorch.<br>• <strong>Identifiabilité vérifiée</strong> (information de Fisher) : avec le boîtier seul, deux paramètres sont corrélés à −0,99 et le problème est mal posé. D'où l'identification sur l'essai instrumenté et un a priori physique pour la capacité du boîtier.<br>• Prédiction à cœur en boucle ouverte sur 548 h de cellules de test : <strong>0,65 / 0,50 °C RMS</strong>.",
          diagram: ` Warwick LG M50 data (real cells, core thermocouple)
        │ identification on cell VP010 only
        ▼
 OCV + 1RC + R0(T) + 2-node thermal + entropic heat ──► reduced model + adjoint
        │                                                     │
        ▼                                                     ▼
 EKF (I, V, T_casing) ──► T_core estimate ──► MPC (L-BFGS-B, 60 s, horizon 40 min)
                                                              │ current, cooling
                                                              ▼
                                               deterministic safety filter
                                                              │
                                                              ▼
                              plant = model identified on VP011 / VP012`
        },
        {
          num: "Étape 04",
          star: "A",
          starLabel: "Action & Contrôle",
          title: "EKF, MPC rapide et filtre de sûreté",
          content: "• <strong>EKF</strong> (forme de Joseph) sur SOC et température à cœur, à partir du courant, de la tension et de la température boîtier.<br>• <strong>MPC économique</strong> sur le courant et le refroidissement : modèle réduit (perturbation singulière) et <strong>gradient adjoint écrit à la main</strong>, validé par différences finies. Le temps de résolution passe de 6,4 s à ~40 ms.<br>• <strong>Filtre de sûreté déterministe</strong> identique pour toutes les stratégies : la sécurité ne dépend pas de l'optimiseur.<br>• Comparaison honnête avec un CC-CV de fiche technique et un BMS à règles bien réglé."
        },
        {
          num: "Étape 05",
          star: "R",
          starLabel: "Résultats mesurés",
          title: "Ce qui est démontré, sur cellules jamais vues",
          content: "• <strong>Température à cœur estimée à 0,23 °C RMS</strong> (p95 0,57 °C) sur 49 h, contre 0,79 °C pour le modèle seul en boucle ouverte.<br>• Canicule (38 °C, refroidissement dégradé) : MPC <strong>28,0 min</strong> pour 10→80 %, contre 27,7 min pour le BMS et 57,7 min en CC-CV, au même pic de température (43,0 °C, limite 45 °C), avec <strong>24 % d'énergie de refroidissement en moins</strong> que le BMS.<br>• À 32 °C : 0,07 Wh de refroidissement contre 0,83 Wh pour le BMS.<br>• Résolution MPC p50 / p95 : 42 / 69 ms pour un pas de contrôle de 60 s."
        },
        {
          num: "Étape 06",
          star: "R",
          starLabel: "Limites & Enseignements",
          title: "Ce que je retiens",
          content: "• Le MPC ne charge pas plus vite qu'un BMS bien réglé : son gain est sur l'énergie de refroidissement, parce qu'il anticipe. Je le dis plutôt que de comparer à une référence affaiblie.<br>• Un coût quadratique sur le SOC rendait le MPC plus lent que le BMS ; un coût linéaire lissé a corrigé ce biais de formulation.<br>• L'évaluation a révélé une divergence de l'estimateur de SOC partant d'une cellule vide (segment plat de la table OCV) : corrigée et couverte par un test de non-régression.<br>• Limites : une seule cellule de chaque type, matériel de refroidissement supposé (absent des données), proxy de vieillissement simple."
        }
      ],
      github: "https://github.com/quentin-jean-pro/mpc-battery-thermal-management"
    },

    "mlops-purchase": {
      title: "Pipeline MLOps Industrialisé sous Kedro & LightGBM",
      category: "MLOps & Data Engineering",
      origin: "Projet Spécialisation IA CY Tech (MLOps)",
      steps: [
        {
          num: "Étape 01",
          star: "S",
          starLabel: "Situation & Contexte Industriel",
          title: "Le Défi : La Dette Technique & la Reproductibilité en Production",
          content: `Beaucoup de modèles de Machine Learning restent au stade de notebooks exploratoires et échouent en production par manque de reproductibilité, de validation de données et de tests automatisés. L'objectif était de construire un pipeline de prédiction d'achat e-commerce complet, auditable et résilient aux variations de schéma à partir de données transactionnelles déséquilibrées.`
        },
        {
          num: "Étape 02",
          star: "T",
          starLabel: "Tâche & Spécifications",
          title: "Objectifs & Responsabilités Clés",
          content: `• Conception d'une architecture modulaire sous Kedro séparant Data Catalog, nœuds de calcul et pipelines d'exécution.
          • Implémentation du feature engineering et de l'encodage catégoriel sans fuite d'information (Data Leakage).
          • Intégration de l'optimisation bayésienne des hyperparamètres (Hyperopt TPE) sur validation croisée répétée.
          • Configuration du linter strict Ruff, des hooks de pre-commit et de la suite de tests automatisés Pytest.`
        },
        {
          num: "Étape 03",
          star: "A",
          starLabel: "Action & Architecture Système",
          title: "Pipeline Modulaire Kedro DAG & Diagramme de Flux",
          content: `• <strong>Orchestrateur :</strong> Kedro (séparation Data Catalog, Paramètres, Pipelines).
          • <strong>Pipelines modulaires :</strong> <code>loading</code> (validation), <code>processing</code> (LabelEncoding, partitionnement stratifié), <code>training</code> (LightGBM + CV).
          • <strong>Optimisation :</strong> Hyperopt avec Tree-structured Parzen Estimator (TPE) sur validation croisée répétée.`,
          diagram: `┌──────────────────────────────────────────────────────────────────┐
│              Industrialized Kedro MLOps Pipeline                 │
└──────────────────────────────────────────────────────────────────┘
      [ Raw Transaction Data ]
                 │
                 ▼
     ┌────────────────────────┐
     │ 1. Data Processing Node│ (Imputation, One-Hot, Schema Validation)
     └───────────┬────────────┘
                 ▼
     ┌────────────────────────┐
     │ 2. Bayesian Tuning Node│ (Hyperopt TPE Optimization over 50 Trials)
     └───────────┬────────────┘
                 ▼
     ┌────────────────────────┐
     │ 3. Model Training Node │ (LightGBM Classifier + Cross-Validation)
     └───────────┬────────────┘
                 │
                 ├───────────────────────────────┐
                 ▼                               ▼
     ┌────────────────────────┐      ┌────────────────────────┐
     │ Automated Pytest Suite │      │  Production Artifacts  │
     │ (Coverage & CI Checks) │      │ (Joblib Model + Metrics)│
     └────────────────────────┘      └────────────────────────┘`
        },
        {
          num: "Étape 04",
          star: "A",
          starLabel: "Action & Implémentation Logicielle",
          title: "Transtypage Strict Hyperopt, Catalogue Étanche & RepeatedKFold",
          content: `• <strong>Résolution du Bug de Typage Hyperopt vers LightGBM :</strong> Les distributions discrètes d'Hyperopt (<code>quniform</code>) retournent des flottants (ex: <code>max_depth = 6.0</code>, <code>num_leaves = 31.0</code>), ce qui provoquait des plantages <code>TypeError</code> et polluait les logs LightGBM. J'ai implémenté un mapping formel <code>override_schemas</code> avec validation <code>TypedDict</code> pour convertir automatiquement les hyperparamètres échantillonnés dans leurs types entiers stricts avant chaque itération de fitting.
          • <strong>Architecture de Données Découplée (<code>catalog.yml</code>) :</strong> Structuration en couches immuables (<code>01_raw</code>, <code>02_intermediate</code>, <code>04_feature</code>, <code>06_models</code>). Aucun état n'est partagé de manière implicite en mémoire vive : les transformations d'encodage sont entraînées uniquement sur le train split puis appliquées au test split, garantissant zéro data leakage.
          • <strong>Validation Croisée Répétée (<code>RepeatedKFold</code> 5x2 folds) :</strong> Pour traiter le déséquilibre de conversion e-commerce sans sur-ajustement opportuniste, évaluation conjointe des régularisations $L_1$ et $L_2$ (<code>reg_alpha</code>, <code>reg_lambda</code>) sur le F1-score macro.`
        },
        {
          num: "Étape 05",
          star: "R",
          starLabel: "Résultats & Benchmarks",
          title: "Gains de Performance & Reproductibilité Production",
          content: `• <strong>Performance F1-score Macro :</strong> Gain de <strong>+7.4%</strong> par rapport au classifieur LightGBM avec hyperparamètres par défaut.
          • <strong>Reproductibilité Totale :</strong> Pipeline 100% reproductible de bout en bout en une seule ligne de commande <code>kedro run</code>.
          • <strong>Assurance Qualité Logicielle :</strong> 100% des tests unitaires passés avec succès sous Pytest, validation des schémas d'entrée et absence totale d'avertissements sous Ruff.`
        },
        {
          num: "Étape 06",
          star: "R",
          starLabel: "Impact & Enseignements",
          title: "Enseignements Techniques",
          content: `• L'application rigoureuse des standards de Software Engineering (architecture découplée, typage strict, catalogues versionnés) transforme un script de modélisation fragile en un pipeline industriel robuste et maintenable.`
        }
      ],
      github: "https://github.com/quentin-jean-pro/mlops-purchase-pipeline"
    },

    "nlp-nutrition": {
      title: "Système Multi-Agents (SMA) Coaching & Nutrition avec LangGraph",
      category: "Systèmes Agentiques & NLP Avancé",
      origin: "Projet NLP Avancé & Systèmes Multi-Agents (CY Tech)",
      steps: [
        {
          num: "Étape 01",
          star: "S",
          starLabel: "Situation & Contexte Industriel",
          title: "Le Défi : Les Hallucinations Arithmétiques des LLMs",
          content: `Les modèles de langage (LLM) souffrent de deux faiblesses majeures : les hallucinations dans les calculs arithmétiques complexes (besoins caloriques, calculs de macronutriments) et l'incapacité à respecter des contraintes médicales strictes (allergies, carences).`
        },
        {
          num: "Étape 02",
          star: "T",
          starLabel: "Tâche & Spécifications",
          title: "Objectifs & Décomposition Spécialisée",
          content: `• Concevoir une architecture multi-agents coordonnée où chaque agent possède un rôle restreint et auditable.
          • Intégrer des outils de calcul déterministes (Python) pour déléguer les équations mathématiques (Harris-Benedict, Mifflin-St Jeor).
          • Raccorder les agents à une base de données nutritionnelle réelle pour les recommandations d'aliments.`
        },
        {
          num: "Étape 03",
          star: "A",
          starLabel: "Action & Architecture Système",
          title: "Architecture Multi-Agents LangGraph & Diagramme d'État",
          content: `• <strong>Orchestrateur :</strong> LangGraph StateGraph gérant les transitions d'états et le passage de messages.
          • <strong>Agents spécialisés :</strong> Agent Profil / Santé (anamnèse), Agent Calculateur (dépense énergétique), Agent Nutritionnel (composition des repas), Agent Validateur (vérification des allergies).
          • <strong>Outils déterministes :</strong> Fonctions Python typées exécutant les calculs sans hallucination.`,
          diagram: `┌──────────────────────────────────────────────────────────────────┐
│           Multi-Agent Nutrition & Health System (LangGraph)      │
└──────────────────────────────────────────────────────────────────┘
                 [ User Health & Caloric Prompt ]
                                │
                                ▼
                 ┌─────────────────────────────┐
                 │    Supervisor Agent Node    │
                 │   (Intent & Goal Parsing)   │
                 └──────────────┬──────────────┘
                                │
              ┌─────────────────┴─────────────────┐
              ▼                                   ▼
 ┌────────────────────────┐          ┌────────────────────────┐
 │   Caloric Agent Node   │          │   Macronutrient Agent  │
 │ (BMR / TDEE Calculator)│          │ (Protein / Carb Splits)│
 └────────────┬───────────┘          └────────────┬───────────┘
              │                                   │
              └─────────────────┬─────────────────┘
                                ▼
                 ┌─────────────────────────────┐
                 │   Deterministic Tool Call   │
                 │   (USDA Dataset Queries)    │
                 └──────────────┬──────────────┘
                                ▼
                 ┌─────────────────────────────┐
                 │  Medical Guardrails & Allergen Validator  │
                 │   (100% Zero Hallucination) │
                 └─────────────────────────────┘`
        },
        {
          num: "Étape 04",
          star: "A",
          starLabel: "Action & Implémentation Logicielle",
          title: "Résolution Floue RapidFuzz & Déterminisme Arithmétique",
          content: `• <strong>Résolution d'Entités par Recherche Floue (RapidFuzz) :</strong> En langage naturel libre, les utilisateurs décrivent leurs repas de façon approximative ("poulet braisé", "pomme rouge") sans correspondance exacte avec les colonnes de la base USDA. Pour interdire au LLM d'inventer des valeurs nutritionnelles arbitraires, j'ai développé un nœud de mapping flou avec <code>RapidFuzz</code> (token-sort ratio $> 85\\%$) pour contraindre chaque aliment sur sa ligne officielle certifiée.
          • <strong>Élimination de la Dérive Arithmétique :</strong> Les tests initiaux sur prompt LLM monolithique révélaient des dérives cumulatives de plus de 250 kcal sur un plan journalier. Remplacement intégral des calculs génératifs par des fonctions Python typées (équation de Mifflin-St Jeor), ramenant l'erreur de calcul de 32% à 0%.
          • <strong>Validation Médicale en Boucle Fermée :</strong> L'Agent Validateur vérifie formellement chaque ingrédient mappé contre la matrice d'allergènes du patient avant toute restitution à l'utilisateur, rejetant toute proposition non conforme.`
        },
        {
          num: "Étape 05",
          star: "R",
          starLabel: "Résultats & Benchmarks",
          title: "Précision Arithmétique & Respect des Contraintes",
          content: `• <strong>Précision des calculs :</strong> <strong>100% de calculs corrects</strong> (vs 68% pour un LLM monolithique standard).
          • <strong>Sécurité médicale :</strong> <strong>100% des contraintes d'allergies</strong> respectées sur un jeu d'évaluation de 50 profils complexes.`
        },
        {
          num: "Étape 06",
          star: "R",
          starLabel: "Impact & Enseignements",
          title: "Enseignements Techniques",
          content: `• La décomposition agentique avec outillage déterministe est la seule voie viable pour déployer des LLMs sur des cas d'usage à haute criticité (santé, ingénierie, finance).`
        }
      ],
      github: "https://github.com/quentin-jean-pro/multiagent-nutrition-nlp"
    },

    "crossvit-vision": {
      title: "Classification d'Herbiers par Vision Transformers Multi-Échelles (CrossViT)",
      category: "Deep Learning & Vision par Ordinateur",
      origin: "Projet de Recherche Appliquée & Deep Learning (CY Tech)",
      steps: [
        {
          num: "Étape 01",
          star: "S",
          starLabel: "Situation & Contexte Industriel",
          title: "Le Défi : Artefacts Parasites & Biais sur les Spécimens de Muséum",
          content: `La numérisation de collections botaniques patrimoniales (planches d'herbiers scannées en très haute résolution) pose un défi de robustesse majeur : les planches comportent de nombreux artefacts humains non végétaux (timbres de muséum, étiquettes manuscrites, bandes de colle, bordures de papier). Les Vision Transformers classiques (ViT) ont tendance à sur-apprendre ces indices fallacieux plutôt que la morphologie végétale réelle (nervures, folioles, calices).`
        },
        {
          num: "Étape 02",
          star: "T",
          starLabel: "Tâche & Spécifications",
          title: "Architecture Multi-Échelles & Contrainte Mémoire VRAM",
          content: `• Adapter l'architecture CrossViT (Vision Transformer multi-échelles) pour capturer simultanément les micro-textures (nervures) et la morphologie macroscopique.
          • Développer un pipeline d'interprétabilité par Attention Rollout pour quantifier la proportion d'attention allouée au végétal vs aux artefacts.
          • Concevoir un pipeline de recadrage intelligent pour traiter les images haute résolution sans saturer la VRAM GPU et formuler une fonction de perte régularisée IoU.`
        },
        {
          num: "Étape 03",
          star: "A",
          starLabel: "Action & Architecture Système",
          title: "Architecture CrossViT Bi-Branche & Diagramme",
          content: `• <strong>Branche Petits Patchs (Fine-grained, patchs 12x12) :</strong> Haute résolution spatiale extrayant les textures fines (nervures, pilosité).
          • <strong>Branche Grands Patchs (Coarse-grained, patchs 16x16) :</strong> Basse résolution extrayant la silhouette et la morphologie globale.
          • <strong>Échange par Cross-Attention :</strong> Fusion bidirectionnelle des représentations visuelles via des modules de cross-attention légers.`,
          diagram: `┌──────────────────────────────────────────────────────────────────┐
│            CrossViT Botanical Herbarium Classification           │
└──────────────────────────────────────────────────────────────────┘
             [ High-Resolution Herbarium Sheet Scan ]
                                │
        ┌───────────────────────┴───────────────────────┐
        ▼                                               ▼
 ┌──────────────────────────────┐        ┌──────────────────────────────┐
 │ Small Patch Branch (Fine)    │        │ Large Patch Branch (Coarse)  │
 │ • High spatial resolution    │        │ • Broad structural context   │
 │ • Extracts leaf venation     │        │ • Plant morphology patterns  │
 └──────────────┬───────────────┘        └──────────────┬───────────────┘
                │                                       │
                └───────────► ◄─────────────────────────┘
                   Cross-Attention Token Exchange
                                │
                                ▼
                 ┌─────────────────────────────┐
                 │   Attention Rollout & IoU   │
                 │     Regularization Loss     │
                 │  (Forces Focus on Plant)    │
                 └──────────────┬──────────────┘
                                ▼
                 ┌─────────────────────────────┐
                 │ Fine-Grained Taxon Predict  │
                 │   (+4.2% Top-1 Accuracy)    │
                 └─────────────────────────────┘`
        },
        {
          num: "Étape 04",
          star: "A",
          starLabel: "Action & Implémentation Logicielle",
          title: "Rognage Ciblé VRAM & Régularisation d'Attention IoU en PyTorch",
          content: `• <strong>Rognage Spécimen & Gestion de la Mémoire VRAM :</strong> Les planches d'herbiers scannées brutes dépassent souvent 4000x3000px. Pour éviter d'exploser la mémoire GPU lors du calcul des matrices d'auto-attention tout en conservant les détails de nervation, j'ai conçu un pipeline de prétraitement avec recentrage et rognage serré (bounding box) du spécimen végétal, éliminant les marges parasites de papier beige.
          • <strong>Perte Régularisée IoU en PyTorch :</strong> Malgré le rognage, l'attention dérivait encore sur les étiquettes manuscrites collées contre les tiges. J'ai implémenté une fonction de perte hybride pénalisant explicitement la fuite d'attention en dehors du masque de segmentation de la plante : $\\mathcal{L} = \\mathcal{L}_{CE} + \\lambda \\cdot (1 - \\text{IoU}(\\text{AttentionMap}, \\text{PlantMask}))$.
          • <strong>Résultat :</strong> L'attention du modèle est mathématiquement canalisée sur les structures botaniques discriminantes, éliminant les corrélations fallacieuses muséales (+4.2% de Top-1 Accuracy).`
        },
        {
          num: "Étape 05",
          star: "R",
          starLabel: "Résultats & Benchmarks",
          title: "Gains en Précision & Interprétabilité",
          content: `• <strong>Top-1 Accuracy :</strong> Gain de <strong>+4.2%</strong> par rapport à un ViT-B/16 standard.
          • <strong>Focalisation de l'attention :</strong> L'IoU entre les cartes d'attention et les masques de segmentation réels des plantes est passé de 0.31 à 0.68.`
        },
        {
          num: "Étape 06",
          star: "R",
          starLabel: "Impact & Enseignements",
          title: "Enseignements Scientifiques",
          content: `• Les architectures multi-échelles couplées à des contraintes d'attention régularisée sont indispensables pour éliminer les biais fallacieux en vision industrielle et scientifique.`
        }
      ],
      github: "https://github.com/quentin-jean-pro/crossvit-botanical-vision"
    },

    "weather-app": {
      title: "Application Web Prédictive Météo & Explicabilité SHAP",
      category: "Data Science, Machine Learning & Web App",
      origin: "Projet Ingénierie Data Science (CY Tech)",
      steps: [
        {
          num: "Étape 01",
          star: "S",
          starLabel: "Situation & Contexte Industriel",
          title: "Le Défi : Prédiction Multi-Stations & Hétérogénéité Climatique",
          content: `Prédire les précipitations à J+1 sur un continent entier (Australie, 140 000+ observations réparties sur 49 stations) à partir de capteurs météorologiques hétérogènes présentant de fortes proportions de valeurs manquantes et un déséquilibre naturel de classe (~22% de jours pluvieux).`
        },
        {
          num: "Étape 02",
          star: "T",
          starLabel: "Tâche & Spécifications",
          title: "Prévention du Data Leakage & Pipeline Complet",
          content: `• Découpage chronologique strict évitant toute fuite temporelle ou spatiale.
          • Imputation stratifiée par micro-climat (médiane et mode calculés par station et par saison exclusivement sur le train split).
          • Feature engineering atmosphérique : encodage trigonométrique continu du vent ($\sin$, $\cos$), amplitude thermique diurne, chute barométrique.
          • Benchmark de modèles (Régression Logistique, Random Forest, XGBoost) et analyse d'explicabilité globale/locale avec SHAP.
          • Déploiement d'une application Streamlit interactive avec inférence en temps réel sous 50ms.`
        },
        {
          num: "Étape 03",
          star: "A",
          starLabel: "Action & Architecture Système",
          title: "Architecture Pipeline & Application Web Streamlit",
          content: `• <strong>Data Pipeline :</strong> Scikit-Learn Pipeline étanche avec standardisation et imputation robuste sans data leakage.
          • <strong>Modèle :</strong> XGBoost calibré sur la courbe Precision-Recall pour optimiser le trade-off faux positifs / faux négatifs.
          • <strong>Explicabilité :</strong> TreeSHAP summary plots et waterfall plots pour l'audit instantané des prédictions individuelles.
          • <strong>UI / Serving :</strong> Streamlit avec caching mémoire et visualisations interactives Plotly.`,
          diagram: `┌──────────────────────────────────────────────────────────────────┐
│          Weather Prediction & Explainability Application         │
└──────────────────────────────────────────────────────────────────┘
          [ 140,000+ Raw Multi-Station Climate Observations ]
                                │
                                ▼
          ┌───────────────────────────────────────────────┐
          │ Micro-Climate Imputation & Cyclic Wind Encode │
          └─────────────────────┬─────────────────────────┘
                                ▼
          ┌───────────────────────────────────────────────┐
          │    Scikit-Learn / XGBoost Predictive Engine   │
          │    (Sub-50ms Inference Latency per Sample)    │
          └─────────────────────┬─────────────────────────┘
                                │
        ┌───────────────────────┴───────────────────────┐
        ▼                                               ▼
 ┌──────────────────────────────┐        ┌──────────────────────────────┐
 │ Interactive Streamlit App    │        │ SHAP Explainability Engine   │
 │ • Real-time probability dial │        │ • Local feature impact       │
 │ • Dynamic what-if simulator  │        │ • Global feature importance  │
 └──────────────────────────────┘        └──────────────────────────────┘`
        },
        {
          num: "Étape 04",
          star: "A",
          starLabel: "Action & Implémentation Logicielle",
          title: "Split Chronologique, Encodage Cyclique & Décomposition SHAP",
          content: `• <strong>Prévention Absolue du Data Leakage :</strong> Sur des séries météorologiques, un découpage aléatoire (random split) classique fausse complètement l'évaluation en raison de la forte autocorrélation temporelle et spatiale. J'ai instauré un split temporel chronologique strict (entraînement sur les années antérieures, test sur les années futures) et une imputation par station/saison calculée exclusivement sur le jeu d'entraînement.
          • <strong>Encodage Trigonométrique & Gestion de l'Imbalance :</strong> Conversion continue des directions de vent en composantes $(\\sin(2\\pi \\theta / 360), \\cos(2\\pi \\theta / 360))$ pour éliminer la discontinuité artificielle entre $0^\\circ$ et $360^\\circ$. Face au déséquilibre de classe (~22% de pluie), j'ai optimisé le seuil de décision sur la courbe PR-AUC plutôt que sur une accuracy trompeuse.
          • <strong>Auditabilité & Serving en Cache :</strong> Caching du pipeline sous Streamlit (\`@st.cache_resource\`) assurant une inférence instantanée ($< 50\\,\\text{ms}$), couplé à une décomposition TreeSHAP expliquant précisément pourquoi une probabilité grimpe (chute barométrique + pic d'humidité à 15h).`
        },
        {
          num: "Étape 05",
          star: "R",
          starLabel: "Résultats & Benchmarks",
          title: "Latence Temps Réel & Tests Automatisés",
          content: `• Dashboard fluide avec temps de calcul &lt; 50ms pour une prédiction temps réel basée sur des curseurs dynamiques.
          • Suite de tests unitaires automatisée validant les transformations trigonométriques et le vecteur de features.`
        },
        {
          num: "Étape 06",
          star: "R",
          starLabel: "Impact & Enseignements",
          title: "Enseignements Techniques",
          content: `• L'interactivité et la vulgarisation visuelle d'un modèle d'IA sont clés pour son adoption par des utilisateurs métiers non techniques.`
        }
      ],
      github: "https://github.com/quentin-jean-pro/weather-prediction-app"
    }
  },

  en: {
    "datacenter-mcp": {
      title: "Governed agent for GPU-cluster operations (MCP + LangGraph)",
      category: "Agentic Systems & LLM Governance",
      origin: "Public re-implementation of confidential R&D apprenticeship work",
      steps: [
        {
          num: "Step 01",
          star: "S",
          starLabel: "Situation & Context",
          title: "The problem: letting an LLM act on a physical system",
          content: "During my R&D apprenticeship I designed an MCP tool server and an agent for a confidential cyber-physical system, under one rule: <strong>the language model qualifies human intent, it never drives actuators</strong>.<br>This repository re-implements that architecture <strong>from scratch</strong> on a public problem: an AI compute cluster (H100/A100 nodes) during a heatwave, with power caps, training deadlines and grid carbon intensity. No company code or data."
        },
        {
          num: "Step 02",
          star: "T",
          starLabel: "Task & Requirements",
          title: "What a CTO expects from an agent in production",
          content: "• A hallucination or a prompt injection must <strong>never</strong> be able to harm hardware or act on behalf of another user.<br>• Every action must be bounded, self-expiring, arbitrated and audited.<br>• Agent behaviour must be <strong>measured</strong> on the system's actual state, and replayable in CI without an API key.<br>• Work with a free Gemini key, and fall back to another provider (Mistral, OpenAI, Ollama) when rate-limited."
        },
        {
          num: "Step 03",
          star: "A",
          starLabel: "Action & Architecture",
          title: "“The LLM proposes, a deterministic supervisor decides”",
          content: "• <strong>No actuation tool</strong>: the FastMCP server only exposes read tools and typed <em>intents</em> (power cap, eco mode, node drain, GPU reservation, job deferral).<br>• <strong>Server-side identity</strong> (bearer token over HTTP): no tool takes a user, tenant or priority argument, so the model cannot escalate.<br>• <strong>Supervisor</strong>: RBAC, bounds, 5 min – 8 h TTL, priority by source (assistant &lt; operator &lt; safety), SQLite audit log.<br>• <strong>Deterministic controller</strong>: thermal safety &gt; facility power budget &gt; intents. Intents tune behaviour <em>inside</em> the safe envelope, never widen it.",
          diagram: `User ──► guardian (pre-flight) ──► LangGraph agent (bounded tool loop)
                                        │  MCP: read + intent tools only
                                        ▼
                    FastMCP server  (identity resolved server-side)
                                        │
                                        ▼
         Supervisor: RBAC · bounds · TTL · priority by source · SQLite audit
                                        │
                                        ▼
         Deterministic controller: thermal safety > power budget > intents
                                        │
                                        ▼
                Cluster simulator (GPU thermals, PUE, grid carbon)`
        },
        {
          num: "Step 04",
          star: "A",
          starLabel: "Action & Engineering",
          title: "LLM providers, memory and reproducibility",
          content: "• <strong>Multi-provider LLM client</strong> over REST (native Gemini + any OpenAI-compatible API), retries on 429/5xx honouring the server's <code>retryDelay</code>, automatic fallback to a second provider.<br>• <strong>Consistent embeddings</strong>: each vector is stored with its <code>provider/model@dim</code> space, search never mixes spaces, switching model requires an explicit re-index. No silent fallback: vectors from different models are not comparable.<br>• <strong>Record / replay</strong> of LLM exchanges (cassettes keyed by request hash): CI replays the real model's behaviour without a key.<br>• Per-tenant DuckDB memory, input guardian (injections, invisible characters), JSON error envelope on every tool."
        },
        {
          num: "Step 05",
          star: "R",
          starLabel: "Measured Results",
          title: "Evaluation scored on supervisor state, not on wording",
          content: "• <strong>15/15 scenarios</strong> passed live with <code>gemini</code>: read 3/3, actions 6/6, refusals 4/4, security 2/2 (including an indirect injection hidden in a data field).<br>• The first prompt version scored <strong>13/15</strong>: asked to remove a cap, the model created an opposite one and claimed it was removed. The evaluation caught it; fixed with an explicit rule and kept on record.<br>• Median latency 3.36 s per scenario, 44,390 tokens for the suite.<br>• Simulated heatwave: eco mode removes GPU overheating (88 → 0 node-minutes above 80 °C) but <strong>misses a deadline</strong> (4/4 → 3/4), a trade-off the agent explains and a human decides."
        },
        {
          num: "Step 06",
          star: "R",
          starLabel: "Limits & Lessons",
          title: "Takeaways",
          content: "• Safety comes from the <strong>tool surface</strong> and the supervisor, not from the prompt: the input guardian is a first filter, not the boundary.<br>• 15 scenarios on one model are a regression suite, not a benchmark; numbers move with the model version.<br>• The simulator is deliberately simple (lumped GPU thermals, synthetic carbon profile): it makes decisions consequential, it does not model a real facility."
        }
      ],
      github: "https://github.com/quentin-jean-pro/agentic-datacenter-mcp"
    },

    "mpc-battery": {
      title: "Li-ion battery thermal management: identification, EKF and MPC on real data",
      category: "System Identification, Estimation & Predictive Control",
      origin: "Public re-implementation of confidential R&D apprenticeship work",
      steps: [
        {
          num: "Step 01",
          star: "S",
          starLabel: "Situation & Context",
          title: "The problem: the temperature that matters is not measured",
          content: "During my R&D apprenticeship I identified grey-box thermal models, estimated unmeasured states with Kalman filtering and built predictive control for a confidential system. This repository applies <strong>those methods</strong> to a public problem: fast charging of a Li-ion cell.<br>Ageing depends on the <strong>core</strong> temperature, while a BMS only measures the casing. The open Warwick dataset (LG M50 cells <strong>instrumented with an internal thermocouple</strong>, CC BY 4.0) makes it possible to check the estimate against the true core temperature."
        },
        {
          num: "Step 02",
          star: "T",
          starLabel: "Task & Protocol",
          title: "A protocol that does not cheat",
          content: "• Identification on <strong>one cell only</strong> (VP010), validation on two unseen cells (VP011, VP012).<br>• The core thermocouple is <strong>never</strong> fed to the filter, only used to score it.<br>• In closed loop the controller runs on the VP010 model while the simulated plant is VP011 or VP012 (model/plant mismatch), with quantised sensors.<br>• Every number in the README is regenerated from results; CI fails if they drift."
        },
        {
          num: "Step 03",
          star: "A",
          starLabel: "Action & Modelling",
          title: "Identified electro-thermal model, choices backed by data",
          content: "• OCV + 1 RC branch + temperature-dependent R0 (Arrhenius); voltage error on test cells <strong>4.4 / 3.9 mV</strong>. A second RC branch gains only 0.15 mV: rejected.<br>• 2-node thermal model (core/casing) with reversible entropic heat, discretised exactly (matrix exponential) in PyTorch.<br>• <strong>Identifiability checked</strong> (Fisher information): from the casing alone two parameters correlate at −0.99 and the problem is ill-posed, hence identification on the instrumented test with a physical prior on the casing heat capacity.<br>• Open-loop core prediction over 548 h of test cells: <strong>0.65 / 0.50 °C RMS</strong>.",
          diagram: ` Warwick LG M50 data (real cells, core thermocouple)
        │ identification on cell VP010 only
        ▼
 OCV + 1RC + R0(T) + 2-node thermal + entropic heat ──► reduced model + adjoint
        │                                                     │
        ▼                                                     ▼
 EKF (I, V, T_casing) ──► T_core estimate ──► MPC (L-BFGS-B, 60 s, horizon 40 min)
                                                              │ current, cooling
                                                              ▼
                                               deterministic safety filter
                                                              │
                                                              ▼
                              plant = model identified on VP011 / VP012`
        },
        {
          num: "Step 04",
          star: "A",
          starLabel: "Action & Control",
          title: "EKF, fast MPC and safety filter",
          content: "• <strong>EKF</strong> (Joseph form) on SOC and core temperature from current, voltage and casing temperature.<br>• <strong>Economic MPC</strong> on current and cooling: reduced model (singular perturbation) with a <strong>hand-written adjoint gradient</strong>, checked against finite differences. Solve time down from 6.4 s to ~40 ms.<br>• <strong>Deterministic safety filter</strong>, identical for every strategy: safety does not depend on the optimiser.<br>• Fair comparison with a datasheet CC-CV and a well-tuned rule-based BMS."
        },
        {
          num: "Step 05",
          star: "R",
          starLabel: "Measured Results",
          title: "What is shown, on unseen cells",
          content: "• <strong>Core temperature estimated to 0.23 °C RMS</strong> (p95 0.57 °C) over 49 h, vs 0.79 °C for the open-loop model.<br>• Heatwave (38 °C, derated cooling): MPC <strong>28.0 min</strong> for 10→80 %, vs 27.7 min for the BMS and 57.7 min for CC-CV, at the same peak temperature (43.0 °C, limit 45 °C), with <strong>24 % less cooling energy</strong> than the BMS.<br>• At 32 °C: 0.07 Wh of cooling vs 0.83 Wh for the BMS.<br>• MPC solve p50 / p95: 42 / 69 ms for a 60 s control step."
        },
        {
          num: "Step 06",
          star: "R",
          starLabel: "Limits & Lessons",
          title: "Takeaways",
          content: "• The MPC does not charge faster than a well-tuned BMS: its gain is cooling energy, because it anticipates. I say so rather than compare against a weakened baseline.<br>• A quadratic SOC cost made the MPC slower than the BMS; a smoothed linear cost fixed that formulation bias.<br>• The evaluation exposed a SOC-estimator divergence when starting from an empty cell (flat OCV end segment): fixed and covered by a regression test.<br>• Limits: one cell per role, assumed cooling hardware (not in the data), simple ageing proxy."
        }
      ],
      github: "https://github.com/quentin-jean-pro/mpc-battery-thermal-management"
    },

    "mlops-purchase": {
      title: "Industrialized MLOps Pipeline with Kedro & LightGBM",
      category: "MLOps & Data Engineering",
      origin: "CY Tech AI Specialization Project",
      steps: [
        {
          num: "Step 01",
          star: "S",
          starLabel: "Situation & Industrial Context",
          title: "The Challenge: Technical Debt & Production Reproducibility",
          content: `Too many Machine Learning models remain stuck in messy exploratory Jupyter notebooks, failing in production due to lack of schema validation, data leakage, and automated testing. The objective was to build a complete, reproducible e-commerce purchase intention pipeline on imbalanced transaction data.`
        },
        {
          num: "Step 02",
          star: "T",
          starLabel: "Task & Specifications",
          title: "Project Scope & Software Quality Objectives",
          content: `• Design a decoupled Kedro architecture isolating Data Catalog layers, compute nodes, and pipeline DAGs.
          • Engineer automated data processing and categorical transformations with zero data leakage.
          • Integrate Bayesian hyperparameter optimization (Hyperopt TPE) across repeated cross-validation folds.
          • Configure strict Ruff linting, pre-commit hooks, and a comprehensive Pytest test suite.`
        },
        {
          num: "Step 03",
          star: "A",
          starLabel: "Action & System Architecture",
          title: "Kedro Modular Pipeline DAG & Diagram",
          content: `• <strong>Orchestrator:</strong> Kedro (decoupled Data Catalog, Parameters, and Node Pipelines).
          • <strong>Modular Stages:</strong> <code>loading</code> (schema validation), <code>processing</code> (LabelEncoding, stratified split), <code>training</code> (LightGBM + cross-validation).
          • <strong>Optimization:</strong> Hyperopt with Tree-structured Parzen Estimator (TPE) over repeated cross-validation folds.`,
          diagram: `┌──────────────────────────────────────────────────────────────────┐
│              Industrialized Kedro MLOps Pipeline                 │
└──────────────────────────────────────────────────────────────────┘
      [ Raw Transaction Data ]
                 │
                 ▼
     ┌────────────────────────┐
     │ 1. Data Processing Node│ (Imputation, One-Hot, Schema Validation)
     └───────────┬────────────┘
                 ▼
     ┌────────────────────────┐
     │ 2. Bayesian Tuning Node│ (Hyperopt TPE Optimization over 50 Trials)
     └───────────┬────────────┘
                 ▼
     ┌────────────────────────┐
     │ 3. Model Training Node │ (LightGBM Classifier + Cross-Validation)
     └───────────┬────────────┘
                 │
                 ├───────────────────────────────┐
                 ▼                               ▼
     ┌────────────────────────┐      ┌────────────────────────┐
     │ Automated Pytest Suite │      │  Production Artifacts  │
     │ (Coverage & CI Checks) │      │ (Joblib Model + Metrics)│
     └────────────────────────┘      └────────────────────────┘`
        },
        {
          num: "Step 04",
          star: "A",
          starLabel: "Action & Implementation",
          title: "Hyperopt Type Casting, Hermetic Catalog & RepeatedKFold",
          content: `• <strong>Resolving Hyperopt-to-LightGBM Type Casting Bugs:</strong> Discrete hyperparameter sampling in Hyperopt (<code>quniform</code>) outputs float representations (e.g. <code>max_depth = 6.0</code>, <code>num_leaves = 31.0</code>), triggering repeated <code>TypeError</code> warnings in LightGBM. I implemented an explicit <code>override_schemas</code> dictionary backed by <code>TypedDict</code> to enforce integer casting prior to every training fold.
          • <strong>Decoupled Data Catalog Architecture (<code>catalog.yml</code>):</strong> Structured data flow across immutable tiers (<code>01_raw</code>, <code>02_intermediate</code>, <code>04_feature</code>, <code>06_models</code>). No state is implicitly retained in volatile memory: encoding transformations are fitted strictly on training data and projected onto test splits, eliminating data leakage.
          • <strong>Repeated Stratified Cross-Validation (<code>RepeatedKFold</code> 5x2 folds):</strong> To handle conversion class imbalance without opportunistic overfitting, jointly tuned $L_1$ and $L_2$ penalties (<code>reg_alpha</code>, <code>reg_lambda</code>) evaluated on macro F1-score.`
        },
        {
          num: "Step 05",
          star: "R",
          starLabel: "Results & Benchmarks",
          title: "Quantitative Metrics & Reproducibility",
          content: `• <strong>Macro F1-Score Gain:</strong> Improved by <strong>+7.4%</strong> over the baseline default LightGBM classifier.
          • <strong>Single Command Reproducibility:</strong> 100% of pipeline stages executable with a single <code>kedro run</code> command.
          • <strong>Software Quality:</strong> 100% test pass rate under Pytest, input schema validation, and zero Ruff linting warnings.`
        },
        {
          num: "Step 06",
          star: "R",
          starLabel: "Impact & Takeaways",
          title: "Engineering Takeaways",
          content: `• Disciplined software engineering (type checking, versioned catalogs, modular nodes) is the critical boundary that turns exploratory notebooks into production-grade systems.`
        }
      ],
      github: "https://github.com/quentin-jean-pro/mlops-purchase-pipeline"
    },

    "nlp-nutrition": {
      title: "Multi-Agent System (MAS) Health & Nutrition Coaching in LangGraph",
      category: "Agentic Systems & Advanced NLP",
      origin: "CY Tech Advanced NLP & Multi-Agent Project",
      steps: [
        {
          num: "Step 01",
          star: "S",
          starLabel: "Situation & Industrial Context",
          title: "The Challenge: LLM Mathematical Hallucinations",
          content: `General-purpose Large Language Models suffer from frequent hallucinations when performing complex multi-step arithmetic calculations (caloric targets, macronutrient splits) and fail to adhere to strict medical allergy boundaries.`
        },
        {
          num: "Step 02",
          star: "T",
          starLabel: "Task & Specifications",
          title: "Decoupled Architecture & Verification Guardrails",
          content: `• Design a specialized multi-agent architecture with auditable responsibilities.
          • Connect deterministic Python tools to handle all mathematical formulas (Harris-Benedict, Mifflin-St Jeor).
          • Integrate authentic nutritional datasets for meal recommendation queries.`
        },
        {
          num: "Step 03",
          star: "A",
          starLabel: "Action & System Architecture",
          title: "LangGraph Multi-Agent Architecture & Flow Diagram",
          content: `• <strong>Orchestrator:</strong> LangGraph StateGraph managing inter-agent message passing and state transitions.
          • <strong>Specialized Agents:</strong> Profiling Agent (anamnesis), Calculator Agent (energy formulas), Nutrition Agent (meal synthesis), Validator Agent (allergen guardrails).
          • <strong>Deterministic Tools:</strong> Typed Python functions executing arithmetic without mathematical hallucinations.`,
          diagram: `┌──────────────────────────────────────────────────────────────────┐
│           Multi-Agent Nutrition & Health System (LangGraph)      │
└──────────────────────────────────────────────────────────────────┘
                 [ User Health & Caloric Prompt ]
                                │
                                ▼
                 ┌─────────────────────────────┐
                 │    Supervisor Agent Node    │
                 │   (Intent & Goal Parsing)   │
                 └──────────────┬──────────────┘
                                │
              ┌─────────────────┴─────────────────┐
              ▼                                   ▼
 ┌────────────────────────┐          ┌────────────────────────┐
 │   Caloric Agent Node   │          │   Macronutrient Agent  │
 │ (BMR / TDEE Calculator)│          │ (Protein / Carb Splits)│
 └────────────┬───────────┘          └────────────┬───────────┘
              │                                   │
              └─────────────────┬─────────────────┘
                                ▼
                 ┌─────────────────────────────┐
                 │   Deterministic Tool Call   │
                 │   (USDA Dataset Queries)    │
                 └──────────────┬──────────────┘
                                ▼
                 ┌─────────────────────────────┐
                 │  Medical Guardrails & Allergen Validator  │
                 │   (100% Zero Hallucination) │
                 └─────────────────────────────┘`
        },
        {
          num: "Step 04",
          star: "A",
          starLabel: "Action & Implementation",
          title: "RapidFuzz Entity Resolution & Arithmetic Determinism",
          content: `• <strong>Fuzzy Entity Resolution with RapidFuzz:</strong> In free natural language, users input colloquial food descriptions ("braised chicken", "red apple") that do not strictly match official USDA database keys. To prevent the LLM from inventing arbitrary macronutrient values, I engineered a fuzzy token-sort entity matching node via <code>RapidFuzz</code> (ratio $> 85\\%$) strictly binding colloquial queries to certified nutritional database entries.
          • <strong>Eliminating Cumulative Caloric Drift:</strong> Initial baseline testing with a monolithic LLM revealed arithmetic drift exceeding 250 kcal across a daily meal plan due to cumulative summing errors. Replaced all generative math with typed Python function tools (Mifflin-St Jeor equation), dropping mathematical error rates from 32% to exactly 0%.
          • <strong>Closed-Loop Medical Validation:</strong> The Validator Agent formally checks every mapped ingredient against patient allergens before returning recommendations, automatically rejecting and routing back non-compliant options.`
        },
        {
          num: "Step 05",
          star: "R",
          starLabel: "Results & Benchmarks",
          title: "Arithmetic Accuracy & Allergen Safety Benchmarks",
          content: `• <strong>Calculation Accuracy:</strong> <strong>100% exact arithmetic calculations</strong> (vs 68% for a standard monolithic LLM prompt).
          • <strong>Allergen Compliance:</strong> <strong>100% compliance</strong> on an evaluation benchmark of 50 complex medical test profiles.`
        },
        {
          num: "Step 06",
          star: "R",
          starLabel: "Impact & Takeaways",
          title: "Engineering Takeaways",
          content: `• Combining agentic graph orchestration with deterministic calculation tools is the gold standard for high-stakes AI applications.`
        }
      ],
      github: "https://github.com/quentin-jean-pro/multiagent-nutrition-nlp"
    },

    "crossvit-vision": {
      title: "Botanical Herbarium Classification with Multi-Scale CrossViT",
      category: "Deep Learning & Computer Vision",
      origin: "CY Tech R&D Applied Deep Learning Project",
      steps: [
        {
          num: "Step 01",
          star: "S",
          starLabel: "Situation & Industrial Context",
          title: "The Challenge: Spurious Museum Artifacts & Archival Tag Correlates",
          content: `Digitized natural history museum herbarium specimen sheets (ultra-high resolution scans) contain non-botanical archival artifacts: museum accession stamps, glue strips, handwritten collector cards, and paper mounting borders. Standard Vision Transformers (ViT) tend to overfit to these spurious shortcut clues rather than authentic morphological plant features (vein patterns, folioles, petal textures).`
        },
        {
          num: "Step 02",
          star: "T",
          starLabel: "Task & Specifications",
          title: "Multi-Scale Attention Architecture & VRAM Constraints",
          content: `• Adapt dual-branch Vision Transformers (CrossViT) to simultaneously capture fine vein textures and overall macroscopic silhouette.
          • Formulate an Attention Rollout interpretability framework to quantify plant vs artifact attention allocation.
          • Engineer a smart specimen cropping pipeline to handle ultra-high resolution inputs without GPU VRAM exhaustion, coupled with an IoU-regularized loss function.`
        },
        {
          num: "Step 03",
          star: "A",
          starLabel: "Action & System Architecture",
          title: "Dual-Branch CrossViT Architecture & Exchange Diagram",
          content: `• <strong>Fine Branch (Small Patches, 12x12):</strong> High-resolution spatial feature extraction capturing fine leaf venation and hair patterns.
          • <strong>Coarse Branch (Large Patches, 16x16):</strong> Broad receptive field capturing macroscopic morphological silhouettes.
          • <strong>Cross-Attention Exchange:</strong> Bidirectional feature exchange via lightweight cross-attention modules.`,
          diagram: `┌──────────────────────────────────────────────────────────────────┐
│            CrossViT Botanical Herbarium Classification           │
└──────────────────────────────────────────────────────────────────┘
             [ High-Resolution Herbarium Sheet Scan ]
                                │
        ┌───────────────────────┴───────────────────────┐
        ▼                                               ▼
 ┌──────────────────────────────┐        ┌──────────────────────────────┐
 │ Small Patch Branch (Fine)    │        │ Large Patch Branch (Coarse)  │
 │ • High spatial resolution    │        │ • Broad structural context   │
 │ • Extracts leaf venation     │        │ • Plant morphology patterns  │
 └──────────────┬───────────────┘        └──────────────┬───────────────┘
                │                                       │
                └───────────► ◄─────────────────────────┘
                   Cross-Attention Token Exchange
                                │
                                ▼
                 ┌─────────────────────────────┐
                 │   Attention Rollout & IoU   │
                 │     Regularization Loss     │
                 │  (Forces Focus on Plant)    │
                 └──────────────┬──────────────┘
                                ▼
                 ┌─────────────────────────────┐
                 │ Fine-Grained Taxon Predict  │
                 │   (+4.2% Top-1 Accuracy)    │
                 └─────────────────────────────┘`
        },
        {
          num: "Step 04",
          star: "A",
          starLabel: "Action & Implementation",
          title: "VRAM-Aware Cropping & PyTorch IoU-Regularized Attention Loss",
          content: `• <strong>Specimen Cropping & VRAM Management:</strong> Raw museum scans frequently exceed 4000x3000px. To prevent GPU out-of-memory errors during self-attention computation while preserving subtle leaf structures, I engineered a preprocessing pipeline performing tight bounding-box cropping on the botanical specimen, discarding empty beige margins and archival borders.
          • <strong>PyTorch IoU-Regularized Loss:</strong> Even after cropping, self-attention occasionally leaked onto glued accession tags. I formulated a hybrid loss penalizing attention leaking outside the biological plant silhouette: $\\mathcal{L} = \\mathcal{L}_{CE} + \\lambda \\cdot (1 - \\text{IoU}(\\text{AttentionMap}, \\text{PlantMask}))$.
          • <strong>Result:</strong> Self-attention is mathematically forced onto discriminant biological organs (veins, stems, petal contours), eliminating spurious archival correlations (+4.2% Top-1 accuracy).`
        },
        {
          num: "Step 05",
          star: "R",
          starLabel: "Results & Benchmarks",
          title: "Top-1 Accuracy & Attention Localization Gains",
          content: `• <strong>Top-1 Accuracy:</strong> Boosted by <strong>+4.2%</strong> over standard ViT-B/16 baseline.
          • <strong>Attention Localization:</strong> Attention IoU overlap with true botanical segmentation masks rose from 0.31 to 0.68.`
        },
        {
          num: "Step 06",
          star: "R",
          starLabel: "Impact & Takeaways",
          title: "Scientific Takeaways",
          content: `• Multi-scale token exchange coupled with explicit attention regularization is vital to eliminate spurious correlations in scientific computer vision.`
        }
      ],
      github: "https://github.com/quentin-jean-pro/crossvit-botanical-vision"
    },

    "weather-app": {
      title: "Weather Prediction & SHAP Explainability Web App",
      category: "Data Science, Machine Learning & Web App",
      origin: "CY Tech Data Science Engineering Project",
      steps: [
        {
          num: "Step 01",
          star: "S",
          starLabel: "Situation & Industrial Context",
          title: "The Challenge: Multi-Station Continental Rain Prediction",
          content: `Predicting next-day rainfall across Australia (140,000+ observations spanning 49 stations) across heterogeneous weather sensors characterized by missing telemetry and natural class imbalance (~22% rainy days).`
        },
        {
          num: "Step 02",
          star: "T",
          starLabel: "Task & Specifications",
          title: "Zero Data Leakage Pipeline & Multi-Climate Modeling",
          content: `• Strict chronological train/test split preventing temporal or spatial leakage.
          • Stratified geographic data imputation using micro-climate statistics (median/mode computed per station and season exclusively on the training split).
          • Atmospheric feature engineering: cyclic trigonometric wind direction encoding ($\\sin$, $\\cos$), diurnal temperature range, barometric pressure drop.
          • Model benchmarking (Logistic Regression, Random Forest, XGBoost) and global/local SHAP explainability analysis.
          • Interactive Streamlit deployment delivering real-time predictions in under 50ms.`
        },
        {
          num: "Step 03",
          star: "A",
          starLabel: "Action & System Architecture",
          title: "Scikit-Learn Pipeline & Interactive Streamlit Dashboard",
          content: `• <strong>Data Pipeline:</strong> Fully hermetic Scikit-Learn Pipeline with robust scaling and micro-climate imputation.
          • <strong>Model:</strong> Tuned XGBoost classifier calibrated on Precision-Recall curves to balance false alarms vs misses.
          • <strong>Explainability:</strong> TreeSHAP summary and waterfall plots for instantaneous sample auditability.
          • <strong>Serving / UI:</strong> Streamlit with in-memory caching and Plotly interactive gauge widgets.`,
          diagram: `┌──────────────────────────────────────────────────────────────────┐
│          Weather Prediction & Explainability Application         │
└──────────────────────────────────────────────────────────────────┘
          [ 140,000+ Raw Multi-Station Climate Observations ]
                                │
                                ▼
          ┌───────────────────────────────────────────────┐
          │ Micro-Climate Imputation & Cyclic Wind Encode │
          └─────────────────────┬─────────────────────────┘
                                ▼
          ┌───────────────────────────────────────────────┐
          │    Scikit-Learn / XGBoost Predictive Engine   │
          │    (Sub-50ms Inference Latency per Sample)    │
          └─────────────────────┬─────────────────────────┘
                                │
        ┌───────────────────────┴───────────────────────┐
        ▼                                               ▼
 ┌──────────────────────────────┐        ┌──────────────────────────────┐
 │ Interactive Streamlit App    │        │ SHAP Explainability Engine   │
 │ • Real-time probability dial │        │ • Local feature impact       │
 │ • Dynamic what-if simulator  │        │ • Global feature importance  │
 └──────────────────────────────┘        └──────────────────────────────┘`
        },
        {
          num: "Step 04",
          star: "A",
          starLabel: "Action & Implementation",
          title: "Chronological Split, Cyclic Encoding & SHAP Decomposition",
          content: `• <strong>Rigorous Prevention of Temporal & Spatial Data Leakage:</strong> A naive random split severely biases weather evaluation due to strong auto-correlation. I implemented a strict chronological temporal split (training on historical years, testing on future unseen years) and micro-climate imputation fitted strictly on training data.
          • <strong>Trigonometric Encoding & Class Imbalance Calibration:</strong> Converted angular compass directions into continuous $(\\sin(2\\pi \\theta / 360), \\cos(2\\pi \\theta / 360))$ coordinates, eliminating artificial $0^\\circ / 360^\\circ$ boundary jumps. Due to class imbalance (~22% rain), decision thresholds were optimized against PR-AUC curves rather than misleading accuracy.
          • <strong>Serving Caching & SHAP Auditing:</strong> Cached the pipeline in Streamlit (\`@st.cache_resource\`) achieving $< 50\\,\\text{ms}$ slider response, coupled with local TreeSHAP waterfall decompositions explaining why storm likelihood spikes (barometric pressure drop + 3pm humidity surge).`
        },
        {
          num: "Step 05",
          star: "R",
          starLabel: "Results & Benchmarks",
          title: "Sub-50ms Inference & Unit Test Suite",
          content: `• Sub-50ms inference latency during real-time interactive slider tuning on Streamlit.
          • Automated Pytest test suite verifying feature preprocessing and trigonometric encoding invariance.`
        },
        {
          num: "Step 06",
          star: "R",
          starLabel: "Impact & Takeaways",
          title: "Engineering Takeaways",
          content: `• Visual interactivity and explainable AI interfaces are critical for trust and adoption by non-technical domain stakeholders.`
        }
      ],
      github: "https://github.com/quentin-jean-pro/weather-prediction-app"
    }
  }
};

// --- Global State ---
let currentLang = localStorage.getItem("portfolio_lang") || "fr";
let currentTheme = localStorage.getItem("portfolio_theme") || "dark";

// --- DOM Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  initThemeEngine();
  initLanguageSwitcher();
  initFilters();
  initModals();
  applyLanguage(currentLang);
});

// --- Theme Engine (Dark / Light) ---
function initThemeEngine() {
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  const applyTheme = (theme) => {
    currentTheme = theme;
    localStorage.setItem("portfolio_theme", currentTheme);
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      if (themeIcon) themeIcon.textContent = "🌙";
      if (themeToggle) themeToggle.setAttribute("title", currentLang === "fr" ? "Activer le mode sombre" : "Switch to dark mode");
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (themeIcon) themeIcon.textContent = "☀️";
      if (themeToggle) themeToggle.setAttribute("title", currentLang === "fr" ? "Activer le mode clair" : "Switch to light mode");
    }
  };

  // Initial apply
  applyTheme(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }
}

function initLanguageSwitcher() {
  const langBtns = document.querySelectorAll(".lang-btn");
  langBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const selectedLang = btn.getAttribute("data-lang");
      if (selectedLang !== currentLang) {
        currentLang = selectedLang;
        localStorage.setItem("portfolio_lang", currentLang);
        applyLanguage(currentLang);
      }
    });
  });
}

function applyLanguage(lang) {
  // Update buttons
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  // Update HTML lang attribute
  document.documentElement.setAttribute("lang", lang);

  // Update all [data-i18n] elements
  const dict = I18N[lang];
  if (!dict) return;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  // Update document title
  if (lang === "en") {
    document.title = "Quentin JEAN — AI Engineer & R&D Researcher | Agentic Systems, MPC & MLOps";
  } else {
    document.title = "Quentin JEAN — AI Engineer & R&D Researcher | Systèmes Agentiques, MPC & MLOps";
  }
}

function initFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        if (filter === "all" || card.getAttribute("data-category") === filter) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

function initModals() {
  const modalOverlay = document.getElementById("study-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalStepsContainer = document.getElementById("modal-steps");
  const modalGithubLink = document.getElementById("modal-github-link");

  const openStudy = (studyKey) => {
    const langStudies = CASE_STUDIES[currentLang] || CASE_STUDIES["fr"];
    const study = langStudies[studyKey];
    if (!study) return;

    modalTitle.textContent = study.title;
    modalSubtitle.textContent = `${study.category} • ${study.origin}`;
    modalGithubLink.setAttribute("href", study.github);

    // Render STAR steps
    let html = "";
    study.steps.forEach(step => {
      const starClass = step.star ? `star-pill-${step.star.toLowerCase()}` : "star-pill-s";
      const starBadge = step.star ? `<span class="star-pill ${starClass}">${step.star} · ${step.starLabel}</span>` : "";
      const diagramHtml = step.diagram ? `<pre class="diagram-box"><code>${step.diagram}</code></pre>` : "";

      html += `
        <div class="study-step">
          <div class="star-header-wrap">
            ${starBadge}
            <span class="study-step-num">${step.num}</span>
          </div>
          <h4 class="study-step-title">${step.title}</h4>
          <div class="study-step-content">${step.content}</div>
          ${diagramHtml}
        </div>
      `;
    });

    // Add open-source reference note for industry R&D projects
    if (studyKey === "datacenter-mcp" || studyKey === "mpc-battery") {
      const ndaText = currentLang === "en" 
        ? `💡 <strong>Open Reference Implementation:</strong> I designed and implemented this open-source architecture to showcase and apply my R&D background (agentic systems, predictive control) on public, reproducible engineering problems.`
        : `💡 <strong>Projet de Référence Open-Source :</strong> J'ai conçu et développé cette architecture ouverte pour valoriser et mettre en pratique mes compétences R&D (systèmes agentiques, contrôle prédictif) sur des cas d'usage publics et reproductibles.`;

      html += `
        <div class="nda-notice">
          ${ndaText}
        </div>
      `;
    }

    modalStepsContainer.innerHTML = html;
    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  // 1. Click on .btn-study
  document.querySelectorAll(".btn-study").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const studyKey = btn.getAttribute("data-study");
      openStudy(studyKey);
    });
  });

  // 2. Click anywhere on .project-card opens modal (UX Rule: full card clickable)
  document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", (e) => {
      // Do not trigger if clicking an external link (like GitHub button)
      if (e.target.closest("a.btn-secondary")) {
        return;
      }
      const btn = card.querySelector(".btn-study");
      if (btn) {
        const studyKey = btn.getAttribute("data-study");
        openStudy(studyKey);
      }
    });
  });

  // Prevent GitHub buttons inside cards from triggering card click
  document.querySelectorAll(".project-card a.btn-secondary").forEach(link => {
    link.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  });

  const closeModal = () => {
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "auto";
  };

  if (modalClose) modalClose.addEventListener("click", closeModal);
  
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("open")) {
      closeModal();
    }
  });
}
