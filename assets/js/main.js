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
    p3_metrics: "🛠️ <strong>Méthode :</strong> pipelines Kedro testés, réglage Hyperopt sur le train seul (fuite de données corrigée), CI et Docker.",

    p4_cat: "Systèmes Agentiques & NLP",
    p4_origin: "CY Tech Ingénierie",
    p4_title: "Système Multi-Agents Coaching Sport & Santé",
    p4_desc: "Graphe LangGraph de 12 nœuds avec Llama 3 en local : un planificateur appelle les experts utiles, les calories viennent d'outils sur jeux de données, deux critiques renvoient les plans en correction.",
    p4_metrics: "📈 <strong>Évaluation :</strong> 5 scénarios de bout en bout automatisés et comparaison avec une version mono-prompt (latence, tokens).",

    p5_cat: "Deep Learning & Vision",
    p5_origin: "CY Tech R&D",
    p5_title: "Classification d'Herbiers par CrossViT & Attention Rollout",
    p5_desc: "Recherche sur Vision Transformers multi-échelles (CrossViT bi-branche) : interprétabilité par Attention Rollout, métrique IoU et fonction de perte régularisée IoU pour contraindre l'attention sur les structures botaniques réelles.",
    p5_metrics: "🔬 <strong>Implémentation :</strong> CrossViT, Attention Rollout et perte régularisée IoU, testés sur données synthétiques. Pas de résultat d'entraînement publié.",

    p6_cat: "Data Science & Application",
    p6_origin: "CY Tech Ingénierie",
    p6_title: "Application Prédictive Météo & Explicabilité (XGBoost & SHAP)",
    p6_desc: "Prédiction de la pluie du lendemain sur 145 460 observations de 49 stations : imputation par station, encodage circulaire du vent, 5 modèles comparés, SHAP et application Streamlit.",
    p6_metrics: "📊 <strong>Résultats :</strong> XGBoost ROC-AUC 0,90 et F1 0,64 sur 20 % de test, prédiction en ~1 ms dans l'application.",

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
    p3_metrics: "🛠️ <strong>Method:</strong> tested Kedro pipelines, Hyperopt tuning on the training set only (data leakage fixed), CI and Docker.",

    p4_cat: "Agentic Systems & NLP",
    p4_origin: "CY Tech Engineering",
    p4_title: "Multi-Agent Health & Athletic Coaching System",
    p4_desc: "12-node LangGraph graph with a local Llama 3: a planner calls only the experts needed, calories come from dataset tools, and two critics send plans back for correction.",
    p4_metrics: "📈 <strong>Evaluation:</strong> 5 automated end-to-end scenarios and a comparison with a single-prompt version (latency, tokens).",

    p5_cat: "Deep Learning & Computer Vision",
    p5_origin: "CY Tech R&D",
    p5_title: "Herbarium Classification with CrossViT & Attention Rollout",
    p5_desc: "Multi-scale Vision Transformers research (dual-branch CrossViT): interpretability via Attention Rollout, IoU metrics, and an IoU-regularized loss function forcing attention onto authentic botanical structures.",
    p5_metrics: "🔬 <strong>Implementation:</strong> CrossViT, Attention Rollout and IoU-regularised loss, tested on synthetic data. No training results published.",

    p6_cat: "Data Science & Application",
    p6_origin: "CY Tech Engineering",
    p6_title: "Weather Prediction & Explainability App (XGBoost & SHAP)",
    p6_desc: "Next-day rain prediction on 145,460 observations from 49 stations: per-station imputation, circular wind encoding, 5 models compared, SHAP and a Streamlit app.",
    p6_metrics: "📊 <strong>Results:</strong> XGBoost ROC-AUC 0.90 and F1 0.64 on a 20% test set, ~1 ms per prediction in the app.",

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
          starLabel: "Situation & Contexte",
          title: "Du notebook au pipeline",
          content: "Projet du cours MLOps de CY Tech : prédire si une session e-commerce se termine par un achat, et surtout passer d'un notebook à un pipeline reproductible, testé et déployable."
        },
        {
          num: "Étape 02",
          star: "T",
          starLabel: "Tâche",
          title: "Ce qui était demandé",
          content: "• Découper le travail en pipelines Kedro indépendants (chargement, préparation, entraînement).<br>• Optimiser les hyperparamètres d'un LightGBM de façon automatique.<br>• Tests, lint et CI, image Docker."
        },
        {
          num: "Étape 03",
          star: "A",
          starLabel: "Architecture",
          title: "Trois pipelines Kedro",
          content: "• <code>loading</code> : lecture des données depuis un bucket Google Cloud Storage.<br>• <code>processing</code> : encodage des variables catégorielles (catégorie, sous-catégorie, marque), découpage train/test 70/30.<br>• <code>training</code> : Hyperopt (TPE) sur LightGBM, validation croisée stratifiée à 4 plis, F1-score.<br>• Données et artefacts déclarés dans le Data Catalog Kedro."
        },
        {
          num: "Étape 04",
          star: "A",
          starLabel: "Ingénierie",
          title: "Deux problèmes réels corrigés",
          content: "• <strong>Types Hyperopt :</strong> <code>quniform</code> renvoie des flottants (<code>max_depth = 6.0</code>) que LightGBM refuse ; un schéma de conversion par paramètre règle le problème.<br>• <strong>Fuite de données (corrigée en relisant le projet) :</strong> la première version réglait les hyperparamètres sur train + test, puis notait le modèle sur ce même test, ce qui gonfle le score. Le réglage se fait désormais sur le train seul ; le test ne sert qu'une fois, pour le score final. Un test unitaire couvre maintenant l'entraînement."
        },
        {
          num: "Étape 05",
          star: "R",
          starLabel: "Résultats",
          title: "Ce qui est vérifiable",
          content: "• Pipeline exécutable avec <code>kedro run</code> (avec ses propres identifiants GCS).<br>• 6 tests Pytest sur données synthétiques, Ruff sans erreur, CI GitHub Actions, Dockerfile.<br>• Pas de score affiché : les données du cours sont privées, personne ne pourrait le reproduire."
        },
        {
          num: "Étape 06",
          star: "R",
          starLabel: "Enseignements",
          title: "Ce que je retiens",
          content: "• Le découpage en pipelines rend chaque étape testable isolément.<br>• Une erreur d'évaluation passe facilement inaperçue dans un notebook ; un test sur le nœud d'entraînement et une relecture de la méthode valent mieux qu'un score flatteur."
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
          starLabel: "Situation & Contexte",
          title: "Un coach sportif et nutritionnel conversationnel",
          content: "Projet du cours de NLP avancé : construire avec un LLM local (Llama 3 via Ollama) un assistant qui propose un programme sportif et alimentaire en tenant compte des allergies et contraintes médicales."
        },
        {
          num: "Étape 02",
          star: "T",
          starLabel: "Tâche",
          title: "Le problème d'un prompt unique",
          content: "Un seul prompt géant doit tout gérer à la fois : poser les bonnes questions, calculer des calories, respecter les contraintes, couvrir plusieurs sports. Les chiffres sont générés par le modèle au lieu d'être calculés, et une contrainte peut être oubliée."
        },
        {
          num: "Étape 03",
          star: "A",
          starLabel: "Architecture",
          title: "Un graphe LangGraph de 12 nœuds",
          content: "• Un agent d'accueil qui recueille le profil et relance si une réponse manque.<br>• Un planificateur qui n'appelle que les experts utiles : musculation, course, vélo, natation, contraintes médicales, nutrition.<br>• Deux critiques (sport et nutrition) qui peuvent renvoyer un plan en correction."
        },
        {
          num: "Étape 04",
          star: "A",
          starLabel: "Ingénierie",
          title: "Des outils plutôt que du calcul par le LLM",
          content: "• Les calories viennent de deux jeux de données (dépense par activité, valeurs nutritionnelles pour 100 g) via des fonctions Python, avec RapidFuzz pour retrouver un aliment malgré une orthographe approximative.<br>• Nettoyage des valeurs aberrantes du jeu nutritionnel.<br>• Chaque nœud laisse une trace : on sait quelle étape a produit quelle partie du plan."
        },
        {
          num: "Étape 05",
          star: "R",
          starLabel: "Résultats",
          title: "Ce qui a été mesuré",
          content: "• 5 scénarios de bout en bout automatisés (parcours standard, allergie avec branches parallèles, sport unique, déclenchement des corrections).<br>• Comparaison avec la version mono-prompt sur le même profil : latence et tokens consommés. La qualité des plans a été comparée à la lecture, sans métrique chiffrée."
        },
        {
          num: "Étape 06",
          star: "R",
          starLabel: "Enseignements",
          title: "Ce que je retiens",
          content: "• Sortir les calculs du LLM est le gain le plus simple et le plus sûr.<br>• Prochaine étape logique : une vraie évaluation chiffrée (jeu de profils annotés, vérification automatique des calories et des allergies)."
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
          starLabel: "Situation & Contexte",
          title: "Des herbiers numérisés trompeurs",
          content: "Projet de deep learning à CY Tech sur des planches d'herbier numérisées. Un modèle de vision peut s'appuyer sur des indices sans rapport avec la plante (tampons, étiquettes manuscrites) au lieu de la plante elle-même."
        },
        {
          num: "Étape 02",
          star: "T",
          starLabel: "Tâche",
          title: "Classifier en regardant la plante",
          content: "Mettre en œuvre CrossViT (Chen et al., ICCV 2021), visualiser où le modèle regarde, et pousser son attention vers les tissus végétaux."
        },
        {
          num: "Étape 03",
          star: "A",
          starLabel: "Architecture",
          title: "Ce qui est implémenté",
          content: "• CrossViT à deux branches (patchs de 12 et 16 pixels) avec échange d'information entre branches.<br>• Attention Rollout pour obtenir une carte d'attention par image.<br>• Mesure IoU entre cette carte et le masque de la plante, et une perte qui pénalise une faible IoU."
        },
        {
          num: "Étape 04",
          star: "A",
          starLabel: "Ingénierie",
          title: "Données et tests",
          content: "• Script d'import de jeux publics avec génération automatique des masques de plante (seuillage et morphologie).<br>• Générateur de données synthétiques pour tester le code sans GPU ni téléchargement.<br>• Tests unitaires du modèle, du rollout et de la perte."
        },
        {
          num: "Étape 05",
          star: "R",
          starLabel: "Résultats",
          title: "Statut honnête",
          content: "Aucun résultat d'entraînement n'est publié dans le dépôt : le notebook est versionné sans sorties. Je ne revendique donc aucun gain de précision. Ce qui est montrable : l'implémentation et ses tests."
        },
        {
          num: "Étape 06",
          star: "R",
          starLabel: "Enseignements",
          title: "Ce que je retiens",
          content: "• Lire et réimplémenter un article de recherche, puis l'adapter à un problème concret.<br>• Pour conclure, il faudrait comparer avec et sans la perte IoU sur un même jeu de test : c'est l'expérience qui manque."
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
          starLabel: "Situation & Contexte",
          title: "Prédire la pluie du lendemain",
          content: "Projet de data science à CY Tech sur le jeu de données météo australien : 145 460 observations quotidiennes de 49 stations, avec beaucoup de valeurs manquantes et environ 22 % de jours de pluie."
        },
        {
          num: "Étape 02",
          star: "T",
          starLabel: "Tâche",
          title: "Du nettoyage à une application",
          content: "Nettoyer les données, comparer plusieurs modèles, expliquer les prédictions et livrer une application interactive."
        },
        {
          num: "Étape 03",
          star: "A",
          starLabel: "Données",
          title: "Préparation",
          content: "• Imputation par station (médiane pour les variables numériques, mode pour les catégorielles).<br>• Variables dérivées : amplitude thermique, écarts 9 h / 15 h d'humidité, de pression et de température.<br>• Directions du vent encodées en sinus/cosinus pour respecter leur caractère circulaire."
        },
        {
          num: "Étape 04",
          star: "A",
          starLabel: "Modélisation",
          title: "Cinq modèles comparés",
          content: "• Régression logistique, arbre de décision, random forest, XGBoost et réseau dense Keras, sur le même test (20 %).<br>• Réglage d'XGBoost par RandomizedSearchCV, puis calibration des probabilités.<br>• Explicabilité SHAP dans le notebook ; application Streamlit avec curseurs pour tester des scénarios."
        },
        {
          num: "Étape 05",
          star: "R",
          starLabel: "Résultats",
          title: "Chiffres du notebook",
          content: "• XGBoost en tête : ROC-AUC 0,895, F1 0,638, précision 0,767, rappel 0,546.<br>• Après réglage : ROC-AUC 0,900 (0,902 calibré).<br>• Prédiction en environ 1 ms dans l'application."
        },
        {
          num: "Étape 06",
          star: "R",
          starLabel: "Limites & Enseignements",
          title: "Ce que je ferais autrement",
          content: "• Le découpage train/test est aléatoire, pas chronologique, et l'imputation est faite avant le découpage : les scores sont un peu optimistes pour une vraie prévision.<br>• Le rappel reste autour de 0,55 : à seuil par défaut, la moitié des jours de pluie sont manqués. Le seuil devrait être choisi selon le coût d'une erreur."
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
          starLabel: "Situation & Context",
          title: "From notebook to pipeline",
          content: "CY Tech MLOps course project: predict whether an e-commerce session ends in a purchase, and above all turn a notebook into a reproducible, tested and deployable pipeline."
        },
        {
          num: "Step 02",
          star: "T",
          starLabel: "Task",
          title: "What was required",
          content: "• Split the work into independent Kedro pipelines (loading, processing, training).<br>• Tune a LightGBM model automatically.<br>• Tests, linting, CI and a Docker image."
        },
        {
          num: "Step 03",
          star: "A",
          starLabel: "Architecture",
          title: "Three Kedro pipelines",
          content: "• <code>loading</code>: reads data from a Google Cloud Storage bucket.<br>• <code>processing</code>: encodes categorical features (category, sub-category, brand), 70/30 train/test split.<br>• <code>training</code>: Hyperopt (TPE) on LightGBM, stratified 4-fold cross-validation, F1-score.<br>• Data and artefacts declared in the Kedro Data Catalog."
        },
        {
          num: "Step 04",
          star: "A",
          starLabel: "Engineering",
          title: "Two real problems fixed",
          content: "• <strong>Hyperopt types:</strong> <code>quniform</code> returns floats (<code>max_depth = 6.0</code>) that LightGBM rejects; a per-parameter casting schema fixes it.<br>• <strong>Data leakage (fixed on review):</strong> the first version tuned hyper-parameters on train + test and then scored on that same test set, which inflates the score. Tuning now uses the training set only; the test set is used once, for the final score. A unit test now covers training."
        },
        {
          num: "Step 05",
          star: "R",
          starLabel: "Results",
          title: "What can be checked",
          content: "• Runs with <code>kedro run</code> (with your own GCS credentials).<br>• 6 Pytest tests on synthetic data, clean Ruff, GitHub Actions CI, Dockerfile.<br>• No score shown: the course data is private, so nobody could reproduce it."
        },
        {
          num: "Step 06",
          star: "R",
          starLabel: "Lessons",
          title: "Takeaways",
          content: "• Separate pipelines make each stage testable on its own.<br>• An evaluation mistake easily goes unnoticed in a notebook; a test on the training node and a review of the method beat a flattering score."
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
          starLabel: "Situation & Context",
          title: "A conversational sport and nutrition coach",
          content: "Advanced NLP course project: build, with a local LLM (Llama 3 via Ollama), an assistant that proposes a training and meal plan while respecting allergies and medical constraints."
        },
        {
          num: "Step 02",
          star: "T",
          starLabel: "Task",
          title: "The problem with a single prompt",
          content: "One huge prompt has to do everything at once: ask the right questions, compute calories, respect constraints, cover several sports. Numbers are generated by the model instead of computed, and a constraint can be forgotten."
        },
        {
          num: "Step 03",
          star: "A",
          starLabel: "Architecture",
          title: "A 12-node LangGraph graph",
          content: "• An intake agent that collects the profile and asks again when an answer is missing.<br>• A planner that only calls the experts needed: strength, running, cycling, swimming, medical constraints, nutrition.<br>• Two critics (sport and nutrition) that can send a plan back for correction."
        },
        {
          num: "Step 04",
          star: "A",
          starLabel: "Engineering",
          title: "Tools instead of LLM arithmetic",
          content: "• Calories come from two datasets (energy per activity, nutrients per 100 g) through Python functions, with RapidFuzz to match food names despite approximate spelling.<br>• Outlier cleaning of the nutrition dataset.<br>• Every node leaves a trace: you can tell which step produced which part of the plan."
        },
        {
          num: "Step 05",
          star: "R",
          starLabel: "Results",
          title: "What was measured",
          content: "• 5 automated end-to-end scenarios (standard flow, allergy with parallel branches, single sport, correction triggers).<br>• Comparison with the single-prompt version on the same profile: latency and tokens. Plan quality was compared by reading, without a numeric metric."
        },
        {
          num: "Step 06",
          star: "R",
          starLabel: "Lessons",
          title: "Takeaways",
          content: "• Taking arithmetic away from the LLM is the simplest and safest gain.<br>• Logical next step: a real quantitative evaluation (annotated profiles, automatic checks of calories and allergies)."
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
          starLabel: "Situation & Context",
          title: "Misleading digitised herbaria",
          content: "CY Tech deep learning project on digitised herbarium sheets. A vision model can rely on cues unrelated to the plant (stamps, handwritten labels) instead of the plant itself."
        },
        {
          num: "Step 02",
          star: "T",
          starLabel: "Task",
          title: "Classify by looking at the plant",
          content: "Implement CrossViT (Chen et al., ICCV 2021), visualise where the model looks, and push its attention towards plant tissue."
        },
        {
          num: "Step 03",
          star: "A",
          starLabel: "Architecture",
          title: "What is implemented",
          content: "• Dual-branch CrossViT (12 and 16 pixel patches) with cross-branch information exchange.<br>• Attention Rollout to get one attention map per image.<br>• IoU between that map and the plant mask, and a loss that penalises low IoU."
        },
        {
          num: "Step 04",
          star: "A",
          starLabel: "Engineering",
          title: "Data and tests",
          content: "• Import script for public datasets with automatic plant masks (thresholding and morphology).<br>• Synthetic data generator to test the code without a GPU or downloads.<br>• Unit tests for the model, the rollout and the loss."
        },
        {
          num: "Step 05",
          star: "R",
          starLabel: "Results",
          title: "Honest status",
          content: "No training results are published in the repository: the notebook is committed without outputs. I therefore claim no accuracy gain. What can be shown: the implementation and its tests."
        },
        {
          num: "Step 06",
          star: "R",
          starLabel: "Lessons",
          title: "Takeaways",
          content: "• Reading and re-implementing a research paper, then adapting it to a concrete problem.<br>• To conclude, one would compare with and without the IoU loss on the same test set: that is the missing experiment."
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
          starLabel: "Situation & Context",
          title: "Predicting tomorrow's rain",
          content: "CY Tech data science project on the Australian weather dataset: 145,460 daily observations from 49 stations, many missing values and about 22 % rainy days."
        },
        {
          num: "Step 02",
          star: "T",
          starLabel: "Task",
          title: "From cleaning to an app",
          content: "Clean the data, compare several models, explain predictions and ship an interactive app."
        },
        {
          num: "Step 03",
          star: "A",
          starLabel: "Data",
          title: "Preparation",
          content: "• Imputation per station (median for numeric, mode for categorical variables).<br>• Derived features: temperature range, 9 am / 3 pm differences in humidity, pressure and temperature.<br>• Wind directions encoded as sine/cosine to respect their circular nature."
        },
        {
          num: "Step 04",
          star: "A",
          starLabel: "Modelling",
          title: "Five models compared",
          content: "• Logistic regression, decision tree, random forest, XGBoost and a Keras dense network, on the same 20 % test set.<br>• XGBoost tuned with RandomizedSearchCV, then probability calibration.<br>• SHAP explanations in the notebook; Streamlit app with sliders to test scenarios."
        },
        {
          num: "Step 05",
          star: "R",
          starLabel: "Results",
          title: "Numbers from the notebook",
          content: "• XGBoost best: ROC-AUC 0.895, F1 0.638, precision 0.767, recall 0.546.<br>• After tuning: ROC-AUC 0.900 (0.902 calibrated).<br>• About 1 ms per prediction in the app."
        },
        {
          num: "Step 06",
          star: "R",
          starLabel: "Limits & Lessons",
          title: "What I would do differently",
          content: "• The train/test split is random, not chronological, and imputation happens before the split: scores are somewhat optimistic for real forecasting.<br>• Recall stays around 0.55: at the default threshold, half of the rainy days are missed. The threshold should be set from the cost of each error."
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
