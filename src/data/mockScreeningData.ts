import { Candidate, Requisition } from '../types/screening';

export const INITIAL_REQUISITIONS: Requisition[] = [
  {
    id: 'req-data-ops',
    title: 'Senior Data & Operations Analyst',
    department: 'Revenue & Business Operations',
    location: 'Hybrid · New York / Remote',
    summary:
      'Own core operational analytics, automated data pipelines, executive KPI modeling, and cloud data access governance across finance and supply operations.',
    targetSkills: [
      {
        id: 'sk-sql',
        taxonomyCode: 'ESCO-S1.11.1',
        taxonomySource: 'ESCO',
        preferredLabel: 'SQL & Relational Querying',
        category: 'Data Engineering',
        weightTier: 'essential',
        synonyms: ['sql', 'postgresql', 'snowflake', 'bigquery', 'window functions', 'dbt'],
        interviewProbeQuestion:
          'Walk through a complex multi-table query you wrote to diagnose an operational bottleneck and how you validated data accuracy.',
      },
      {
        id: 'sk-etl',
        taxonomyCode: 'ONET-15-2051.00',
        taxonomySource: 'ONET',
        preferredLabel: 'Data Pipeline Orchestration',
        category: 'Data Engineering',
        weightTier: 'essential',
        synonyms: [
          'airflow',
          'etl',
          'elt',
          'batch jobs',
          'automated data ingestion',
          'scheduled data workflows',
          'pipeline',
        ],
        interviewProbeQuestion:
          'How have you handled schema drift, failed upstream runs, or alerting in recurring data pipelines?',
      },
      {
        id: 'sk-kpi',
        taxonomyCode: 'ESCO-S2.4.2',
        taxonomySource: 'ESCO',
        preferredLabel: 'KPI Modeling & Forecasting',
        category: 'Analytics',
        weightTier: 'essential',
        synonyms: [
          'kpi',
          'forecasting',
          'cohort analysis',
          'metrics framework',
          'capacity modeling',
          'executive dashboard',
        ],
        interviewProbeQuestion:
          'Describe a time leadership disagreed on a core metric definition—how did you align stakeholders on a single source of truth?',
      },
      {
        id: 'sk-iam',
        taxonomyCode: 'ONET-15-1212.00',
        taxonomySource: 'ONET',
        preferredLabel: 'Cloud IAM & Data Governance',
        category: 'Security & Compliance',
        weightTier: 'essential',
        synonyms: [
          'iam',
          'rbac',
          'row-level security',
          'data governance',
          'pii masking',
          'access controls',
          'soc 2',
        ],
        interviewProbeQuestion:
          'How would you design role-based access controls and PII masking for a shared analytics warehouse used by HR and Finance?',
      },
      {
        id: 'sk-stakeholder',
        taxonomyCode: 'ESCO-T4.1.0',
        taxonomySource: 'ESCO',
        preferredLabel: 'Executive Stakeholder Communication',
        category: 'Transversal',
        weightTier: 'preferred',
        synonyms: [
          'executive',
          'vp',
          'cross-functional',
          'board deck',
          'stakeholder',
          'briefings',
        ],
        interviewProbeQuestion:
          'Tell me about a time you translated a nuanced analytical finding into a clear operational decision for non-technical leaders.',
      },
      {
        id: 'sk-python',
        taxonomyCode: 'ESCO-S5.5.0',
        taxonomySource: 'ESCO',
        preferredLabel: 'Python Scripting & Automation',
        category: 'Programming',
        weightTier: 'preferred',
        synonyms: ['python', 'pandas', 'scripting', 'automation script', 'jupyter'],
        interviewProbeQuestion:
          'What repetitive manual workflow have you automated in Python, and how did you make it maintainable for teammates?',
      },
    ],
  },
  {
    id: 'req-ai-pm-ops',
    title: 'AI Product Operations Manager',
    department: 'Applied AI & Product',
    location: 'San Francisco / Remote',
    summary:
      'Bridge product, engineering, and legal to operationalize LLM evaluation frameworks, workflow automation, cross-functional discovery, and AI regulatory readiness.',
    targetSkills: [
      {
        id: 'sk-llm-eval',
        taxonomyCode: 'ESCO-S5.9.1',
        taxonomySource: 'ESCO',
        preferredLabel: 'LLM Evaluation & Benchmarking',
        category: 'Applied AI',
        weightTier: 'essential',
        synonyms: [
          'llm evaluation',
          'evals',
          'golden dataset',
          'rubric',
          'hallucination testing',
          'model benchmarking',
          'inter-rater reliability',
        ],
        interviewProbeQuestion:
          'How do you design a golden evaluation set and human-in-the-loop grading rubric before shipping a generative AI feature?',
      },
      {
        id: 'sk-workflow-auto',
        taxonomyCode: 'ONET-15-1299.09',
        taxonomySource: 'ONET',
        preferredLabel: 'Workflow Automation Architecture',
        category: 'Operations',
        weightTier: 'essential',
        synonyms: [
          'workflow automation',
          'webhooks',
          'orchestration',
          'zapier',
          'n8n',
          'process automation',
          'triage pipeline',
        ],
        interviewProbeQuestion:
          'Describe an end-to-end operational workflow you automated—where did you keep human checkpoints vs. full automation?',
      },
      {
        id: 'sk-discovery',
        taxonomyCode: 'ESCO-S2.1.3',
        taxonomySource: 'ESCO',
        preferredLabel: 'Cross-Functional Product Discovery',
        category: 'Product Strategy',
        weightTier: 'essential',
        synonyms: [
          'product discovery',
          'user interviews',
          'prd',
          'roadmap',
          'customer research',
          'beta launch',
        ],
        interviewProbeQuestion:
          'Share an example where qualitative user research overturned your team’s initial assumption about an AI workflow.',
      },
      {
        id: 'sk-reg-risk',
        taxonomyCode: 'ONET-13-1041.00',
        taxonomySource: 'ONET',
        preferredLabel: 'AI Regulatory Risk & Compliance',
        category: 'Governance',
        weightTier: 'essential',
        synonyms: [
          'eu ai act',
          'gdpr',
          'adverse impact',
          'compliance',
          'risk assessment',
          'audit trail',
          'eeoc',
        ],
        interviewProbeQuestion:
          'What audit artifacts and guardrails would you require before launching an AI-assisted decision tool in a regulated domain?',
      },
      {
        id: 'sk-prod-sql',
        taxonomyCode: 'ESCO-S1.11.1',
        taxonomySource: 'ESCO',
        preferredLabel: 'Product Analytics & SQL',
        category: 'Analytics',
        weightTier: 'preferred',
        synonyms: ['sql', 'funnel analysis', 'a/b testing', 'amplitude', 'mixpanel', 'retention'],
        interviewProbeQuestion:
          'How do you measure whether an AI feature actually saves user time versus creating subtle rework?',
      },
    ],
  },
];

export const INITIAL_CANDIDATES: Candidate[] = [
  // ==========================================
  // REQUISITION A: Senior Data & Operations Analyst (8 candidates)
  // ==========================================
  {
    id: 'cand-a1',
    requisitionId: 'req-data-ops',
    fullName: 'Elena Rostova',
    currentTitle: 'Logistics Network Optimization Lead',
    location: 'Chicago, IL',
    yearsExperience: 6,
    archetype: 'Non-Traditional High-Fit',
    summary:
      'Former regional supply-chain operations lead who built automated SQL/Python replenishment pipelines and governed multi-warehouse data permissions without holding a formal "Data Analyst" title.',
    rawResumeText: `ELENA ROSTOVA — Logistics Network Optimization Lead
Chicago, IL | 6 Years Experience

EXPERIENCE
Regional Supply Chain Coordinator, Heartland Freight (2022–Present)
- Wrote complex PostgreSQL window functions across 14M shipment records to isolate carrier bottlenecks, cutting late deliveries by 19%.
- Automated daily batch jobs using Python and scheduled data workflows to ingest EDI manifests into our central warehouse, saving 18 hours/week.
- Designed capacity modeling and weekly executive dashboards adopted by the COO and 12 regional directors to rebalance fleet inventory.
- Established role-based access controls and PII masking across partner carrier tables to pass annual SOC 2 vendor audits.

Operations Planner, Midwest Distribution Co. (2020–2022)
- Presented quarterly root-cause briefings to VP leadership on fulfillment SLA variance.`,
    skillClaims: [
      {
        skillId: 'sk-sql',
        matchType: 'verified_evidence',
        confidence: 0.96,
        evidenceQuote:
          'Wrote complex PostgreSQL window functions across 14M shipment records to isolate carrier bottlenecks, cutting late deliveries by 19%.',
        reasoning: 'Demonstrates production SQL proficiency at scale with quantified operational impact.',
      },
      {
        skillId: 'sk-etl',
        matchType: 'transferable_adjacent',
        confidence: 0.88,
        evidenceQuote:
          'Automated daily batch jobs using Python and scheduled data workflows to ingest EDI manifests into our central warehouse, saving 18 hours/week.',
        reasoning:
          'Uses "scheduled data workflows" rather than Airflow, showing strong transferable orchestration capability.',
      },
      {
        skillId: 'sk-kpi',
        matchType: 'transferable_adjacent',
        confidence: 0.91,
        evidenceQuote:
          'Designed capacity modeling and weekly executive dashboards adopted by the COO and 12 regional directors to rebalance fleet inventory.',
        reasoning: 'Directly demonstrates executive KPI modeling in a logistics context.',
      },
      {
        skillId: 'sk-iam',
        matchType: 'verified_evidence',
        confidence: 0.9,
        evidenceQuote:
          'Established role-based access controls and PII masking across partner carrier tables to pass annual SOC 2 vendor audits.',
        reasoning: 'Concrete governance and RBAC implementation tied to SOC 2 compliance.',
      },
      {
        skillId: 'sk-stakeholder',
        matchType: 'verified_evidence',
        confidence: 0.89,
        evidenceQuote:
          'Presented quarterly root-cause briefings to VP leadership on fulfillment SLA variance.',
        reasoning: 'Direct executive communication experience.',
      },
      {
        skillId: 'sk-python',
        matchType: 'verified_evidence',
        confidence: 0.87,
        evidenceQuote:
          'Automated daily batch jobs using Python and scheduled data workflows to ingest EDI manifests into our central warehouse, saving 18 hours/week.',
        reasoning: 'Verified Python automation in production.',
      },
    ],
  },
  {
    id: 'cand-a2',
    requisitionId: 'req-data-ops',
    fullName: 'Marcus Vance',
    currentTitle: 'Senior Revenue Operations Analyst',
    location: 'New York, NY',
    yearsExperience: 7,
    archetype: 'Traditional Strong Fit',
    summary:
      'Direct SaaS RevOps & analytics background with Snowflake, Airflow, dbt, and cloud IAM governance.',
    rawResumeText: `MARCUS VANCE — Senior Revenue Operations Analyst
New York, NY | 7 Years Experience

EXPERIENCE
Senior Revenue Operations Analyst, Veridian Cloud (2021–Present)
- Architected 40+ dbt and Snowflake SQL models powering ARR, net dollar retention, and churn forecasting across $120M ARR.
- Orchestrated Airflow ETL pipelines syncing Salesforce, Stripe, and NetSuite with automated Slack failure alerts and 99.8% uptime.
- Implemented Snowflake Cloud IAM, row-level security, and column-level PII masking for Finance and HR datasets.
- Partnered with CFO and VP Sales on monthly board deck KPI narratives and territory capacity models.

Business Analyst, Apex FinTech (2019–2021)
- Built Python pandas scripts to reconcile billing discrepancies, recovering $420K in unbilled usage.`,
    skillClaims: [
      {
        skillId: 'sk-sql',
        matchType: 'verified_evidence',
        confidence: 0.98,
        evidenceQuote:
          'Architected 40+ dbt and Snowflake SQL models powering ARR, net dollar retention, and churn forecasting across $120M ARR.',
        reasoning: 'Extensive production SQL and data modeling track record.',
      },
      {
        skillId: 'sk-etl',
        matchType: 'verified_evidence',
        confidence: 0.97,
        evidenceQuote:
          'Orchestrated Airflow ETL pipelines syncing Salesforce, Stripe, and NetSuite with automated Slack failure alerts and 99.8% uptime.',
        reasoning: 'Direct Airflow orchestration with SLA monitoring.',
      },
      {
        skillId: 'sk-kpi',
        matchType: 'verified_evidence',
        confidence: 0.95,
        evidenceQuote:
          'Partnered with CFO and VP Sales on monthly board deck KPI narratives and territory capacity models.',
        reasoning: 'Executive-level KPI modeling and forecasting.',
      },
      {
        skillId: 'sk-iam',
        matchType: 'verified_evidence',
        confidence: 0.94,
        evidenceQuote:
          'Implemented Snowflake Cloud IAM, row-level security, and column-level PII masking for Finance and HR datasets.',
        reasoning: 'Direct Cloud IAM and row-level governance implementation.',
      },
      {
        skillId: 'sk-stakeholder',
        matchType: 'verified_evidence',
        confidence: 0.92,
        evidenceQuote:
          'Partnered with CFO and VP Sales on monthly board deck KPI narratives and territory capacity models.',
        reasoning: 'Proven C-suite stakeholder alignment.',
      },
      {
        skillId: 'sk-python',
        matchType: 'verified_evidence',
        confidence: 0.9,
        evidenceQuote:
          'Built Python pandas scripts to reconcile billing discrepancies, recovering $420K in unbilled usage.',
        reasoning: 'Quantified Python automation outcome.',
      },
    ],
  },
  {
    id: 'cand-a3',
    requisitionId: 'req-data-ops',
    fullName: 'Priya Nair',
    currentTitle: 'Data Analyst',
    location: 'Austin, TX',
    yearsExperience: 4,
    archetype: 'Partial Fit (Clear Skill Gaps)',
    summary:
      'Strong SQL, Python, and KPI dashboarding fundamentals, but lacks hands-on data pipeline orchestration and cloud IAM governance.',
    rawResumeText: `PRIYA NAIR — Data Analyst
Austin, TX | 4 Years Experience

EXPERIENCE
Data Analyst, Looma Commerce (2022–Present)
- Developed BigQuery SQL queries and cohort analysis dashboards tracking checkout conversion and repeat purchase retention.
- Built Python scripts to automate weekly marketing attribution reports, reducing analyst prep time by 6 hours/week.
- Presented monthly growth KPI reviews to Director of Product and Marketing stakeholders.

Junior Analyst, BrightRetail (2020–2022)
- Maintained Looker dashboards and ad-hoc SQL requests for merchandising teams.`,
    skillClaims: [
      {
        skillId: 'sk-sql',
        matchType: 'verified_evidence',
        confidence: 0.93,
        evidenceQuote:
          'Developed BigQuery SQL queries and cohort analysis dashboards tracking checkout conversion and repeat purchase retention.',
        reasoning: 'Verified BigQuery SQL and analytical querying.',
      },
      {
        skillId: 'sk-kpi',
        matchType: 'verified_evidence',
        confidence: 0.88,
        evidenceQuote:
          'Presented monthly growth KPI reviews to Director of Product and Marketing stakeholders.',
        reasoning: 'Demonstrated KPI reporting and cohort tracking.',
      },
      {
        skillId: 'sk-stakeholder',
        matchType: 'verified_evidence',
        confidence: 0.85,
        evidenceQuote:
          'Presented monthly growth KPI reviews to Director of Product and Marketing stakeholders.',
        reasoning: 'Regular cross-functional stakeholder communication.',
      },
      {
        skillId: 'sk-python',
        matchType: 'verified_evidence',
        confidence: 0.89,
        evidenceQuote:
          'Built Python scripts to automate weekly marketing attribution reports, reducing analyst prep time by 6 hours/week.',
        reasoning: 'Verified Python workflow automation.',
      },
    ],
  },
  {
    id: 'cand-a4',
    requisitionId: 'req-data-ops',
    fullName: 'Derek Holloway',
    currentTitle: 'Operations & Analytics Specialist',
    location: 'Remote',
    yearsExperience: 5,
    archetype: 'Keyword-Stuffed / Low Evidence',
    summary:
      'Mirrors every keyword from the job description in a dense skills block, but experience bullets are vague and lack concrete execution or metrics.',
    rawResumeText: `DEREK HOLLOWAY — Operations & Analytics Specialist
Remote | 5 Years Experience

SKILLS
SQL, Airflow, Data Pipeline Orchestration, KPI Modeling, Forecasting, Cloud IAM, Data Governance, RBAC, Python, Executive Stakeholder Communication, Snowflake, BigQuery, dbt, SOC 2

EXPERIENCE
Operations Specialist, Synergy Global Solutions (2022–Present)
- Supported team initiatives around data analytics and cross-functional reporting.
- Assisted with various operational projects and attended weekly stakeholder meetings.
- Helped maintain spreadsheets and coordinated with engineering on data requests.

Business Coordinator, Northstar Corp (2020–2022)
- Managed day-to-day administrative workflows and prepared slide decks.`,
    skillClaims: [
      {
        skillId: 'sk-sql',
        matchType: 'keyword_only',
        confidence: 0.35,
        evidenceQuote:
          'SQL, Airflow, Data Pipeline Orchestration, KPI Modeling, Forecasting, Cloud IAM, Data Governance, RBAC, Python, Executive Stakeholder Communication',
        reasoning: 'Listed in skills block only; no SQL querying or modeling described in experience.',
      },
      {
        skillId: 'sk-etl',
        matchType: 'keyword_only',
        confidence: 0.3,
        evidenceQuote:
          'SQL, Airflow, Data Pipeline Orchestration, KPI Modeling, Forecasting, Cloud IAM, Data Governance, RBAC, Python, Executive Stakeholder Communication',
        reasoning: 'Mentions Airflow and orchestration only as unverified keywords.',
      },
      {
        skillId: 'sk-kpi',
        matchType: 'keyword_only',
        confidence: 0.32,
        evidenceQuote:
          'SQL, Airflow, Data Pipeline Orchestration, KPI Modeling, Forecasting, Cloud IAM, Data Governance, RBAC, Python, Executive Stakeholder Communication',
        reasoning: 'No concrete KPI definitions or forecasting outcomes cited.',
      },
      {
        skillId: 'sk-iam',
        matchType: 'keyword_only',
        confidence: 0.28,
        evidenceQuote:
          'SQL, Airflow, Data Pipeline Orchestration, KPI Modeling, Forecasting, Cloud IAM, Data Governance, RBAC, Python, Executive Stakeholder Communication',
        reasoning: 'Lists Cloud IAM and RBAC without any governance implementation evidence.',
      },
      {
        skillId: 'sk-stakeholder',
        matchType: 'keyword_only',
        confidence: 0.4,
        evidenceQuote: 'Assisted with various operational projects and attended weekly stakeholder meetings.',
        reasoning: 'Passive attendance rather than leading executive communication.',
      },
      {
        skillId: 'sk-python',
        matchType: 'keyword_only',
        confidence: 0.3,
        evidenceQuote:
          'SQL, Airflow, Data Pipeline Orchestration, KPI Modeling, Forecasting, Cloud IAM, Data Governance, RBAC, Python, Executive Stakeholder Communication',
        reasoning: 'No Python scripts or automation deliverables mentioned.',
      },
    ],
  },
  {
    id: 'cand-a5',
    requisitionId: 'req-data-ops',
    fullName: 'Dr. Samuel Osei',
    currentTitle: 'Computational Epidemiology Researcher',
    location: 'Boston, MA',
    yearsExperience: 5,
    archetype: 'Non-Traditional High-Fit',
    summary:
      'Public health researcher transitioning to industry; built reproducible automated ingestion pipelines, statistical forecasting models, and strict HIPAA data governance.',
    rawResumeText: `DR. SAMUEL OSEI — Computational Epidemiology Researcher
Boston, MA | 5 Years Experience

EXPERIENCE
Postdoctoral Data Researcher, New England Health Institute (2021–Present)
- Built automated data ingestion pipelines in Python and PostgreSQL combining 28 county health feeds into a normalized longitudinal database.
- Developed time-series forecasting and regional hospital capacity modeling cited by state health commissioners during quarterly briefings.
- Enforced HIPAA-compliant PII masking, de-identification protocols, and granular access controls for 15 collaborating research labs.`,
    skillClaims: [
      {
        skillId: 'sk-sql',
        matchType: 'verified_evidence',
        confidence: 0.92,
        evidenceQuote:
          'Built automated data ingestion pipelines in Python and PostgreSQL combining 28 county health feeds into a normalized longitudinal database.',
        reasoning: 'Verified PostgreSQL schema design and multi-source querying.',
      },
      {
        skillId: 'sk-etl',
        matchType: 'transferable_adjacent',
        confidence: 0.87,
        evidenceQuote:
          'Built automated data ingestion pipelines in Python and PostgreSQL combining 28 county health feeds into a normalized longitudinal database.',
        reasoning: 'Strong transferable ingestion automation across 28 external feeds.',
      },
      {
        skillId: 'sk-kpi',
        matchType: 'transferable_adjacent',
        confidence: 0.89,
        evidenceQuote:
          'Developed time-series forecasting and regional hospital capacity modeling cited by state health commissioners during quarterly briefings.',
        reasoning: 'Rigorous forecasting and capacity modeling transferable to business KPIs.',
      },
      {
        skillId: 'sk-iam',
        matchType: 'transferable_adjacent',
        confidence: 0.86,
        evidenceQuote:
          'Enforced HIPAA-compliant PII masking, de-identification protocols, and granular access controls for 15 collaborating research labs.',
        reasoning: 'High-stakes HIPAA governance and access control maps closely to cloud data governance.',
      },
      {
        skillId: 'sk-stakeholder',
        matchType: 'verified_evidence',
        confidence: 0.88,
        evidenceQuote:
          'Developed time-series forecasting and regional hospital capacity modeling cited by state health commissioners during quarterly briefings.',
        reasoning: 'Executive-level briefings to senior policy decision makers.',
      },
      {
        skillId: 'sk-python',
        matchType: 'verified_evidence',
        confidence: 0.94,
        evidenceQuote:
          'Built automated data ingestion pipelines in Python and PostgreSQL combining 28 county health feeds into a normalized longitudinal database.',
        reasoning: 'Deep Python engineering in production research pipelines.',
      },
    ],
  },
  {
    id: 'cand-a6',
    requisitionId: 'req-data-ops',
    fullName: 'Hannah Lindqvist',
    currentTitle: 'BI Developer',
    location: 'Seattle, WA',
    yearsExperience: 5,
    archetype: 'Partial Fit (Clear Skill Gaps)',
    summary:
      'Strong SQL, Airflow, and dashboarding skills, but no cloud IAM/governance or Python automation experience.',
    rawResumeText: `HANNAH LINDQVIST — BI Developer
Seattle, WA | 5 Years Experience

EXPERIENCE
BI Developer, Cascade Retail Group (2021–Present)
- Built Snowflake SQL views and Airflow DAGs refreshing daily inventory and margin tables across 220 retail locations.
- Designed executive KPI scorecards in Tableau used in weekly merchandising reviews.`,
    skillClaims: [
      {
        skillId: 'sk-sql',
        matchType: 'verified_evidence',
        confidence: 0.94,
        evidenceQuote:
          'Built Snowflake SQL views and Airflow DAGs refreshing daily inventory and margin tables across 220 retail locations.',
        reasoning: 'Production Snowflake SQL across multi-store datasets.',
      },
      {
        skillId: 'sk-etl',
        matchType: 'verified_evidence',
        confidence: 0.91,
        evidenceQuote:
          'Built Snowflake SQL views and Airflow DAGs refreshing daily inventory and margin tables across 220 retail locations.',
        reasoning: 'Direct Airflow DAG authoring and maintenance.',
      },
      {
        skillId: 'sk-kpi',
        matchType: 'verified_evidence',
        confidence: 0.89,
        evidenceQuote:
          'Designed executive KPI scorecards in Tableau used in weekly merchandising reviews.',
        reasoning: 'Verified executive KPI scorecard ownership.',
      },
      {
        skillId: 'sk-stakeholder',
        matchType: 'transferable_adjacent',
        confidence: 0.76,
        evidenceQuote:
          'Designed executive KPI scorecards in Tableau used in weekly merchandising reviews.',
        reasoning: 'Supports executive reviews, though direct presentation scope is less explicit.',
      },
    ],
  },
  {
    id: 'cand-a7',
    requisitionId: 'req-data-ops',
    fullName: 'Carlos Mendez',
    currentTitle: 'Analytics Engineer',
    location: 'Denver, CO',
    yearsExperience: 6,
    archetype: 'Traditional Strong Fit',
    summary:
      'Solid analytics engineering background covering SQL, dbt/Airflow, Python, and cloud governance, with lighter executive KPI storytelling.',
    rawResumeText: `CARLOS MENDEZ — Analytics Engineer
Denver, CO | 6 Years Experience

EXPERIENCE
Analytics Engineer, Summit SaaS (2021–Present)
- Migrated legacy stored procedures into modular dbt and PostgreSQL models, cutting warehouse compute spend by 34%.
- Managed Airflow batch orchestration for 60+ daily tables with automated data quality tests.
- Configured AWS IAM roles, Snowflake RBAC policies, and PII masking for customer billing schemas.
- Built Python CLI utilities to validate schema contracts before production deploys.`,
    skillClaims: [
      {
        skillId: 'sk-sql',
        matchType: 'verified_evidence',
        confidence: 0.96,
        evidenceQuote:
          'Migrated legacy stored procedures into modular dbt and PostgreSQL models, cutting warehouse compute spend by 34%.',
        reasoning: 'Strong SQL optimization and modular warehouse modeling.',
      },
      {
        skillId: 'sk-etl',
        matchType: 'verified_evidence',
        confidence: 0.95,
        evidenceQuote:
          'Managed Airflow batch orchestration for 60+ daily tables with automated data quality tests.',
        reasoning: 'Proven Airflow orchestration at scale.',
      },
      {
        skillId: 'sk-iam',
        matchType: 'verified_evidence',
        confidence: 0.93,
        evidenceQuote:
          'Configured AWS IAM roles, Snowflake RBAC policies, and PII masking for customer billing schemas.',
        reasoning: 'Direct AWS IAM and Snowflake RBAC implementation.',
      },
      {
        skillId: 'sk-python',
        matchType: 'verified_evidence',
        confidence: 0.9,
        evidenceQuote:
          'Built Python CLI utilities to validate schema contracts before production deploys.',
        reasoning: 'Verified Python tooling for data reliability.',
      },
    ],
  },
  {
    id: 'cand-a8',
    requisitionId: 'req-data-ops',
    fullName: 'Tessa Whitaker',
    currentTitle: 'Marketing Campaign Manager',
    location: 'New York, NY',
    yearsExperience: 5,
    archetype: 'Keyword-Stuffed / Low Evidence',
    summary:
      'Polished marketing background with buzzwords added to summary, but lacks technical SQL, orchestration, or governance depth.',
    rawResumeText: `TESSA WHITAKER — Marketing Campaign Manager
New York, NY | 5 Years Experience

SKILLS
SQL, Data Governance, KPI Modeling, Python, Airflow, Stakeholder Management, HubSpot, Paid Social

EXPERIENCE
Marketing Campaign Manager, Aura Consumer Brands (2021–Present)
- Led quarterly brand awareness campaigns across paid social and influencer channels, growing web traffic by 45%.
- Collaborated with agency partners and presented campaign recap decks to the CMO.`,
    skillClaims: [
      {
        skillId: 'sk-stakeholder',
        matchType: 'verified_evidence',
        confidence: 0.86,
        evidenceQuote:
          'Collaborated with agency partners and presented campaign recap decks to the CMO.',
        reasoning: 'Verified executive presentation experience.',
      },
      {
        skillId: 'sk-sql',
        matchType: 'keyword_only',
        confidence: 0.25,
        evidenceQuote: 'SQL, Data Governance, KPI Modeling, Python, Airflow, Stakeholder Management',
        reasoning: 'Listed in skills only with no supporting work evidence.',
      },
      {
        skillId: 'sk-iam',
        matchType: 'keyword_only',
        confidence: 0.22,
        evidenceQuote: 'SQL, Data Governance, KPI Modeling, Python, Airflow, Stakeholder Management',
        reasoning: 'No governance or cloud access work described.',
      },
      {
        skillId: 'sk-etl',
        matchType: 'keyword_only',
        confidence: 0.2,
        evidenceQuote: 'SQL, Data Governance, KPI Modeling, Python, Airflow, Stakeholder Management',
        reasoning: 'No pipeline orchestration experience.',
      },
    ],
  },

  // ==========================================
  // REQUISITION B: AI Product Operations Manager (8 candidates)
  // ==========================================
  {
    id: 'cand-b1',
    requisitionId: 'req-ai-pm-ops',
    fullName: 'Nadia Al-Mansoor',
    currentTitle: 'Clinical Quality & Compliance Systems Lead',
    location: 'San Francisco, CA',
    yearsExperience: 7,
    archetype: 'Non-Traditional High-Fit',
    summary:
      'Healthcare quality systems leader who designed human-in-the-loop grading rubrics, automated clinical triage pipelines, and led regulatory risk audits—highly transferable to AI Product Ops.',
    rawResumeText: `NADIA AL-MANSOOR — Clinical Quality & Compliance Systems Lead
San Francisco, CA | 7 Years Experience

EXPERIENCE
Clinical Quality Systems Lead, Pacific Health Tech (2021–Present)
- Designed a 500-case golden dataset and inter-rater reliability rubric to benchmark automated clinical note summarization before hospital rollout.
- Built webhook-driven triage pipelines automating prior-authorization routing across 40 clinics, cutting manual review time by 38%.
- Conducted 60+ clinician user interviews to co-design product requirements and beta launch guardrails with engineering.
- Authored EU AI Act and HIPAA risk assessments, establishing immutable audit trails for all algorithmic recommendations.
- Used SQL funnel analysis to measure clinician acceptance rates and rework time post-launch.`,
    skillClaims: [
      {
        skillId: 'sk-llm-eval',
        matchType: 'transferable_adjacent',
        confidence: 0.94,
        evidenceQuote:
          'Designed a 500-case golden dataset and inter-rater reliability rubric to benchmark automated clinical note summarization before hospital rollout.',
        reasoning:
          'Directly applies golden-dataset and inter-rater rubric methodology to generative summarization.',
      },
      {
        skillId: 'sk-workflow-auto',
        matchType: 'verified_evidence',
        confidence: 0.92,
        evidenceQuote:
          'Built webhook-driven triage pipelines automating prior-authorization routing across 40 clinics, cutting manual review time by 38%.',
        reasoning: 'Verified production workflow automation with clear efficiency gains.',
      },
      {
        skillId: 'sk-discovery',
        matchType: 'verified_evidence',
        confidence: 0.91,
        evidenceQuote:
          'Conducted 60+ clinician user interviews to co-design product requirements and beta launch guardrails with engineering.',
        reasoning: 'Strong cross-functional product discovery and user research.',
      },
      {
        skillId: 'sk-reg-risk',
        matchType: 'verified_evidence',
        confidence: 0.96,
        evidenceQuote:
          'Authored EU AI Act and HIPAA risk assessments, establishing immutable audit trails for all algorithmic recommendations.',
        reasoning: 'Direct regulatory risk and audit-trail ownership.',
      },
      {
        skillId: 'sk-prod-sql',
        matchType: 'verified_evidence',
        confidence: 0.88,
        evidenceQuote:
          'Used SQL funnel analysis to measure clinician acceptance rates and rework time post-launch.',
        reasoning: 'Measures real adoption and rework via SQL.',
      },
    ],
  },
  {
    id: 'cand-b2',
    requisitionId: 'req-ai-pm-ops',
    fullName: 'Jordan Chen',
    currentTitle: 'AI Product Operations Manager',
    location: 'San Francisco, CA',
    yearsExperience: 6,
    archetype: 'Traditional Strong Fit',
    summary:
      'Direct AI Product Ops leader with end-to-end LLM evals, n8n/webhook orchestration, cross-functional PRDs, and compliance readiness.',
    rawResumeText: `JORDAN CHEN — AI Product Operations Manager
San Francisco, CA | 6 Years Experience

EXPERIENCE
AI Product Operations Manager, SynthFlow AI (2022–Present)
- Owned LLM evaluation suites across 1,200 golden prompts, cutting hallucination rates from 14% to 2.3% across 3 model upgrades.
- Architected n8n and webhook workflow automation connecting Zendesk, Linear, and Slack for automated bug triage.
- Led cross-functional product discovery with 80+ enterprise customers, authoring PRDs and beta launch playbooks.
- Partnered with Legal to build GDPR and EU AI Act compliance checklists and adverse impact review templates.
- Built Amplitude and SQL retention dashboards tracking weekly active AI workflow adoption.`,
    skillClaims: [
      {
        skillId: 'sk-llm-eval',
        matchType: 'verified_evidence',
        confidence: 0.98,
        evidenceQuote:
          'Owned LLM evaluation suites across 1,200 golden prompts, cutting hallucination rates from 14% to 2.3% across 3 model upgrades.',
        reasoning: 'Direct LLM eval ownership with quantified quality improvement.',
      },
      {
        skillId: 'sk-workflow-auto',
        matchType: 'verified_evidence',
        confidence: 0.95,
        evidenceQuote:
          'Architected n8n and webhook workflow automation connecting Zendesk, Linear, and Slack for automated bug triage.',
        reasoning: 'Verified production workflow orchestration.',
      },
      {
        skillId: 'sk-discovery',
        matchType: 'verified_evidence',
        confidence: 0.94,
        evidenceQuote:
          'Led cross-functional product discovery with 80+ enterprise customers, authoring PRDs and beta launch playbooks.',
        reasoning: 'Comprehensive product discovery leadership.',
      },
      {
        skillId: 'sk-reg-risk',
        matchType: 'verified_evidence',
        confidence: 0.93,
        evidenceQuote:
          'Partnered with Legal to build GDPR and EU AI Act compliance checklists and adverse impact review templates.',
        reasoning: 'Direct AI regulatory and adverse-impact compliance.',
      },
      {
        skillId: 'sk-prod-sql',
        matchType: 'verified_evidence',
        confidence: 0.9,
        evidenceQuote:
          'Built Amplitude and SQL retention dashboards tracking weekly active AI workflow adoption.',
        reasoning: 'Verified SQL and product analytics fluency.',
      },
    ],
  },
  {
    id: 'cand-b3',
    requisitionId: 'req-ai-pm-ops',
    fullName: 'Liam Gallagher',
    currentTitle: 'Product Operations Specialist',
    location: 'Remote',
    yearsExperience: 4,
    archetype: 'Partial Fit (Clear Skill Gaps)',
    summary:
      'Strong product discovery, workflow automation, and SQL analytics, but missing LLM evaluation and AI regulatory risk experience.',
    rawResumeText: `LIAM GALLAGHER — Product Operations Specialist
Remote | 4 Years Experience

EXPERIENCE
Product Operations Specialist, PulseWorks (2022–Present)
- Built Zapier and webhook workflow automation routing customer feedback from Intercom into Jira, saving PMs 10 hours/week.
- Facilitated quarterly user interviews and synthesized beta launch insights into prioritized roadmap briefs.
- Ran SQL funnel analysis and A/B testing readouts for onboarding experiments.`,
    skillClaims: [
      {
        skillId: 'sk-workflow-auto',
        matchType: 'verified_evidence',
        confidence: 0.91,
        evidenceQuote:
          'Built Zapier and webhook workflow automation routing customer feedback from Intercom into Jira, saving PMs 10 hours/week.',
        reasoning: 'Verified operational workflow automation.',
      },
      {
        skillId: 'sk-discovery',
        matchType: 'verified_evidence',
        confidence: 0.89,
        evidenceQuote:
          'Facilitated quarterly user interviews and synthesized beta launch insights into prioritized roadmap briefs.',
        reasoning: 'Solid product discovery and synthesis.',
      },
      {
        skillId: 'sk-prod-sql',
        matchType: 'verified_evidence',
        confidence: 0.88,
        evidenceQuote:
          'Ran SQL funnel analysis and A/B testing readouts for onboarding experiments.',
        reasoning: 'Verified SQL and experimentation analytics.',
      },
    ],
  },
  {
    id: 'cand-b4',
    requisitionId: 'req-ai-pm-ops',
    fullName: 'Brynne Mercer',
    currentTitle: 'AI Strategy & Operations Consultant',
    location: 'Los Angeles, CA',
    yearsExperience: 5,
    archetype: 'Keyword-Stuffed / Low Evidence',
    summary:
      'Heavy AI buzzword density in skills and header, but work history contains only high-level slide-deck consulting without hands-on evals or automation.',
    rawResumeText: `BRYNNE MERCER — AI Strategy & Operations Consultant
Los Angeles, CA | 5 Years Experience

SKILLS
LLM Evaluation, Prompt Engineering, Workflow Automation, Product Discovery, EU AI Act, GDPR, Adverse Impact, SQL, Mixpanel, Agentic AI

EXPERIENCE
Consultant, Horizon Advisory (2021–Present)
- Advised enterprise clients on digital transformation and AI readiness roadmaps.
- Created executive presentations and facilitated brainstorming workshops on emerging technology trends.`,
    skillClaims: [
      {
        skillId: 'sk-llm-eval',
        matchType: 'keyword_only',
        confidence: 0.3,
        evidenceQuote:
          'LLM Evaluation, Prompt Engineering, Workflow Automation, Product Discovery, EU AI Act, GDPR, Adverse Impact, SQL',
        reasoning: 'Keyword listed without any evaluation rubric or benchmarking experience.',
      },
      {
        skillId: 'sk-workflow-auto',
        matchType: 'keyword_only',
        confidence: 0.28,
        evidenceQuote:
          'LLM Evaluation, Prompt Engineering, Workflow Automation, Product Discovery, EU AI Act, GDPR, Adverse Impact, SQL',
        reasoning: 'No automated workflows built or operated.',
      },
      {
        skillId: 'sk-reg-risk',
        matchType: 'keyword_only',
        confidence: 0.3,
        evidenceQuote:
          'LLM Evaluation, Prompt Engineering, Workflow Automation, Product Discovery, EU AI Act, GDPR, Adverse Impact, SQL',
        reasoning: 'Mentions EU AI Act and GDPR only in skills list.',
      },
      {
        skillId: 'sk-prod-sql',
        matchType: 'keyword_only',
        confidence: 0.25,
        evidenceQuote:
          'LLM Evaluation, Prompt Engineering, Workflow Automation, Product Discovery, EU AI Act, GDPR, Adverse Impact, SQL',
        reasoning: 'No SQL or analytics execution demonstrated.',
      },
    ],
  },
  {
    id: 'cand-b5',
    requisitionId: 'req-ai-pm-ops',
    fullName: 'Kenji Takahashi',
    currentTitle: 'Trust & Safety Policy Operations Lead',
    location: 'San Francisco, CA',
    yearsExperience: 6,
    archetype: 'Non-Traditional High-Fit',
    summary:
      'Trust & Safety ops lead who built classifier evaluation rubrics, automated moderation pipelines, and regulatory compliance audits.',
    rawResumeText: `KENJI TAKAHASHI — Trust & Safety Policy Operations Lead
San Francisco, CA | 6 Years Experience

EXPERIENCE
Trust & Safety Ops Lead, Verve Social (2021–Present)
- Built golden dataset benchmarking and human-rater rubrics evaluating content moderation classifiers across 12 languages.
- Designed automated escalation workflows routing high-severity appeals to specialist queues, reducing median resolution time by 52%.
- Led EU DSA and GDPR compliance audits with Legal, documenting algorithmic risk mitigations and audit logs.
- Partnered with Product and Engineering on user research and policy-tool PRD requirements.`,
    skillClaims: [
      {
        skillId: 'sk-llm-eval',
        matchType: 'transferable_adjacent',
        confidence: 0.91,
        evidenceQuote:
          'Built golden dataset benchmarking and human-rater rubrics evaluating content moderation classifiers across 12 languages.',
        reasoning: 'Classifier evaluation and human-rater calibration transfers directly to LLM evals.',
      },
      {
        skillId: 'sk-workflow-auto',
        matchType: 'verified_evidence',
        confidence: 0.92,
        evidenceQuote:
          'Designed automated escalation workflows routing high-severity appeals to specialist queues, reducing median resolution time by 52%.',
        reasoning: 'Verified high-volume operational workflow automation.',
      },
      {
        skillId: 'sk-reg-risk',
        matchType: 'verified_evidence',
        confidence: 0.95,
        evidenceQuote:
          'Led EU DSA and GDPR compliance audits with Legal, documenting algorithmic risk mitigations and audit logs.',
        reasoning: 'Direct regulatory compliance and algorithmic audit documentation.',
      },
      {
        skillId: 'sk-discovery',
        matchType: 'transferable_adjacent',
        confidence: 0.84,
        evidenceQuote:
          'Partnered with Product and Engineering on user research and policy-tool PRD requirements.',
        reasoning: 'Cross-functional discovery for internal tooling.',
      },
    ],
  },
  {
    id: 'cand-b6',
    requisitionId: 'req-ai-pm-ops',
    fullName: 'Sofia Morales',
    currentTitle: 'Technical Product Manager',
    location: 'New York, NY',
    yearsExperience: 5,
    archetype: 'Partial Fit (Clear Skill Gaps)',
    summary:
      'Strong product discovery, LLM evals, and SQL analytics, but lacks regulatory compliance and workflow automation architecture.',
    rawResumeText: `SOFIA MORALES — Technical Product Manager
New York, NY | 5 Years Experience

EXPERIENCE
Technical Product Manager, CraftAI (2022–Present)
- Led customer discovery interviews with 45 support leaders and authored PRDs for our AI ticket drafting assistant.
- Built structured LLM evaluation rubrics scoring tone, grounding, and factual accuracy prior to GA release.
- Analyzed adoption funnels in SQL and Mixpanel to identify drop-off points.`,
    skillClaims: [
      {
        skillId: 'sk-llm-eval',
        matchType: 'verified_evidence',
        confidence: 0.92,
        evidenceQuote:
          'Built structured LLM evaluation rubrics scoring tone, grounding, and factual accuracy prior to GA release.',
        reasoning: 'Direct LLM rubric design and release gating.',
      },
      {
        skillId: 'sk-discovery',
        matchType: 'verified_evidence',
        confidence: 0.93,
        evidenceQuote:
          'Led customer discovery interviews with 45 support leaders and authored PRDs for our AI ticket drafting assistant.',
        reasoning: 'Strong customer discovery and PRD ownership.',
      },
      {
        skillId: 'sk-prod-sql',
        matchType: 'verified_evidence',
        confidence: 0.89,
        evidenceQuote:
          'Analyzed adoption funnels in SQL and Mixpanel to identify drop-off points.',
        reasoning: 'Verified SQL and Mixpanel funnel analysis.',
      },
    ],
  },
  {
    id: 'cand-b7',
    requisitionId: 'req-ai-pm-ops',
    fullName: 'Devon Brooks',
    currentTitle: 'Senior Operations Manager',
    location: 'Chicago, IL',
    yearsExperience: 6,
    archetype: 'Partial Fit (Clear Skill Gaps)',
    summary:
      'Strong workflow automation and regulatory compliance background, but has not yet worked on LLM evaluations or product discovery.',
    rawResumeText: `DEVON BROOKS — Senior Operations Manager
Chicago, IL | 6 Years Experience

EXPERIENCE
Senior Operations Manager, FinGuard Lending (2021–Present)
- Architected automated underwriting triage pipelines using webhooks and internal APIs, cutting processing SLA from 3 days to 4 hours.
- Led EEOC adverse impact testing and compliance audit documentation for credit decisioning workflows.
- Maintained SQL dashboards tracking operational throughput and SLA exceptions.`,
    skillClaims: [
      {
        skillId: 'sk-workflow-auto',
        matchType: 'verified_evidence',
        confidence: 0.94,
        evidenceQuote:
          'Architected automated underwriting triage pipelines using webhooks and internal APIs, cutting processing SLA from 3 days to 4 hours.',
        reasoning: 'Strong production workflow automation.',
      },
      {
        skillId: 'sk-reg-risk',
        matchType: 'verified_evidence',
        confidence: 0.95,
        evidenceQuote:
          'Led EEOC adverse impact testing and compliance audit documentation for credit decisioning workflows.',
        reasoning: 'Deep adverse-impact and compliance audit experience.',
      },
      {
        skillId: 'sk-prod-sql',
        matchType: 'verified_evidence',
        confidence: 0.86,
        evidenceQuote:
          'Maintained SQL dashboards tracking operational throughput and SLA exceptions.',
        reasoning: 'Verified SQL operational analytics.',
      },
    ],
  },
  {
    id: 'cand-b8',
    requisitionId: 'req-ai-pm-ops',
    fullName: 'Rachel Kim',
    currentTitle: 'AI Operations Lead',
    location: 'Seattle, WA',
    yearsExperience: 5,
    archetype: 'Traditional Strong Fit',
    summary:
      'Balanced AI Operations leader with hands-on evals, workflow automation, discovery, and SQL, slightly lighter on formal EU AI Act audits.',
    rawResumeText: `RACHEL KIM — AI Operations Lead
Seattle, WA | 5 Years Experience

EXPERIENCE
AI Operations Lead, Nimbus Workspace (2022–Present)
- Managed weekly LLM hallucination testing and golden dataset updates across 6 customer-facing copilot workflows.
- Built automated feedback-to-eval pipelines using webhooks and Python, cutting regression detection time by 60%.
- Partnered with PMs on beta launch discovery interviews and wrote operational readiness PRDs.
- Tracked copilot acceptance and retention cohorts in SQL and Amplitude.`,
    skillClaims: [
      {
        skillId: 'sk-llm-eval',
        matchType: 'verified_evidence',
        confidence: 0.95,
        evidenceQuote:
          'Managed weekly LLM hallucination testing and golden dataset updates across 6 customer-facing copilot workflows.',
        reasoning: 'Ongoing production LLM evaluation management.',
      },
      {
        skillId: 'sk-workflow-auto',
        matchType: 'verified_evidence',
        confidence: 0.93,
        evidenceQuote:
          'Built automated feedback-to-eval pipelines using webhooks and Python, cutting regression detection time by 60%.',
        reasoning: 'Automated operational eval pipeline.',
      },
      {
        skillId: 'sk-discovery',
        matchType: 'verified_evidence',
        confidence: 0.89,
        evidenceQuote:
          'Partnered with PMs on beta launch discovery interviews and wrote operational readiness PRDs.',
        reasoning: 'Cross-functional beta discovery and PRD authorship.',
      },
      {
        skillId: 'sk-prod-sql',
        matchType: 'verified_evidence',
        confidence: 0.9,
        evidenceQuote:
          'Tracked copilot acceptance and retention cohorts in SQL and Amplitude.',
        reasoning: 'Verified SQL cohort analysis.',
      },
    ],
  },
];

