import {
  ArrowRight,
  Award,
  BadgeCheck,
  BarChart3,
  Braces,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Factory,
  FileDown,
  Github,
  GraduationCap,
  HeartPulse,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";

// Update contact, resume, and GitHub links here when available.
const profile = {
  name: "Sreelekha Bojja",
  role: "Senior Azure Databricks Data Engineer",
  email: "sreelekhabojja48@gmail.com",
  phone: "(832) 802-2330",
  linkedin: "https://www.linkedin.com/in/sreelekha-bojja-084118160",
  github: "#",
  resume: "#",
};

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Domains", "domains"],
  ["Certifications", "certifications"],
  ["Contact", "contact"],
];

const strengths = [
  {
    title: "Azure Lakehouse Engineering",
    icon: Layers3,
    text: "Designed and implemented scalable Lakehouse platforms using Azure Databricks, ADLS Gen2, Delta Lake, Delta Live Tables, Medallion Architecture, and Unity Catalog.",
  },
  {
    title: "Enterprise ETL / ELT Pipelines",
    icon: Network,
    text: "Built robust batch and near real-time pipelines using Azure Data Factory, Databricks Workflows, Fabric Pipelines, Airflow, DBT, and CI/CD automation.",
  },
  {
    title: "PySpark & Spark Optimization",
    icon: Cpu,
    text: "Developed and optimized PySpark and Spark SQL workloads using partitioning, broadcast joins, caching, file compaction, Delta OPTIMIZE, ZORDER, and cluster tuning.",
  },
  {
    title: "Data Governance & Security",
    icon: ShieldCheck,
    text: "Implemented secure data access using Azure Key Vault, Entra ID, RBAC, Managed Identities, Service Principals, Unity Catalog, Purview, data masking, and column-level security.",
  },
  {
    title: "Data Quality & Reconciliation",
    icon: CheckCircle2,
    text: "Built validation frameworks for record counts, duplicates, null checks, source-to-target mapping, audit columns, exception handling, and pipeline monitoring.",
  },
  {
    title: "Analytics & Reporting",
    icon: BarChart3,
    text: "Created curated Gold-layer datasets, Databricks SQL views, Power BI semantic models, Tableau dashboards, AI/BI dashboards, and executive KPI reporting layers.",
  },
];

const skillGroups = [
  ["Cloud & Azure", ["Azure Data Factory", "Azure Databricks", "ADLS Gen2", "Azure Synapse Analytics", "Azure SQL Database", "Azure Blob Storage", "Azure Event Hubs", "Azure Stream Analytics", "Azure Functions", "Azure Logic Apps", "Azure Key Vault", "Azure DevOps", "Azure Monitor", "Log Analytics", "Azure Purview", "Microsoft Entra ID", "RBAC", "Managed Identities", "Private Endpoints"]],
  ["Databricks & Lakehouse", ["Databricks Notebooks", "Databricks Jobs", "Databricks Workflows", "Databricks SQL", "SQL Warehouses", "Unity Catalog", "Auto Loader", "Structured Streaming", "Delta Lake", "Delta Live Tables", "Delta Sharing", "Change Data Feed", "Delta OPTIMIZE", "ZORDER", "Photon", "Cluster Policies", "Secret Scopes", "Databricks Repos", "Databricks Asset Bundles"]],
  ["Microsoft Fabric", ["Microsoft Fabric", "OneLake", "Fabric Lakehouse", "Fabric Warehouse", "Fabric SQL Endpoint", "Fabric Pipelines", "Fabric Notebooks", "Dataflow Gen2", "Power BI Semantic Models", "Direct Lake", "Delta Tables", "Medallion Architecture"]],
  ["Big Data", ["Hadoop", "HDFS", "MapReduce", "YARN", "Spark", "Spark SQL", "PySpark", "Hive", "Sqoop", "Pig", "Oozie", "HBase", "Kafka", "Flume", "Cloudera", "Hortonworks"]],
  ["ETL / ELT & Orchestration", ["Azure Data Factory", "ADF Pipelines", "ADF Mapping Data Flows", "Databricks Workflows", "Databricks Jobs", "Apache Airflow", "DBT Core", "DBT Cloud", "SSIS", "Informatica PowerCenter", "REST API Integration", "SOAP APIs", "OAuth2", "API Pagination", "Retry Logic"]],
  ["Programming", ["Python", "PySpark", "SQL", "T-SQL", "PL/SQL", "Shell Scripting", "Scala"]],
  ["Databases & Warehouses", ["SQL Server", "Azure SQL Database", "Oracle", "Teradata", "DB2", "MySQL", "PostgreSQL", "MongoDB", "Cassandra", "Snowflake", "Azure Synapse"]],
  ["Governance & Data Quality", ["Unity Catalog", "Microsoft Purview", "Data Catalog", "Data Lineage", "Business Glossary", "Data Masking", "Column-Level Security", "RBAC", "Data Validation", "Reconciliation", "Source-to-Target Mapping", "SCD Type 2", "CDC"]],
  ["BI & Reporting", ["Power BI", "Power BI Service", "Power BI Report Server", "DAX", "Power Query", "Tableau", "SSRS", "IBM Cognos", "Databricks AI/BI Dashboards"]],
  ["DevOps & Automation", ["Git", "GitHub", "GitHub Actions", "Jenkins", "Terraform", "Maven", "Azure DevOps", "PowerShell", "CI/CD"]],
  ["Machine Learning & MLOps", ["Pandas", "NumPy", "Scikit-learn", "Spark MLlib", "MLflow", "MLflow Tracking", "Feature Engineering", "Model Validation", "MLflow Model Registry", "Batch Inference", "Model Monitoring"]],
];

const experiences = [
  {
    company: "Seagate Technology",
    role: "Senior Azure Databricks Data Engineer",
    period: "Jan 2024 - Present",
    location: "Fremont, CA",
    bullets: [
      "Designed and implemented large-scale ETL/ELT pipelines using Azure Data Factory and Azure Databricks to ingest structured and semi-structured data into Azure Data Lake Storage Gen2 for enterprise analytics and regulatory reporting.",
      "Built scalable Databricks processing frameworks using PySpark, Spark SQL, Delta Lake, and Medallion Architecture across Bronze, Silver, and Gold layers to improve data quality, reliability, and analytics performance.",
      "Engineered near real-time pipelines using Azure Event Hubs, Kafka, Azure Stream Analytics, Auto Loader, and Structured Streaming to process high-volume operational and analytical data.",
      "Implemented secure Lakehouse governance using Unity Catalog, Azure Key Vault, Entra ID, RBAC, Managed Identities, Service Principals, secret scopes, and controlled access patterns.",
      "Optimized Spark workloads through partitioning, caching, broadcast joins, Delta OPTIMIZE, ZORDER, Photon, cluster policies, and workload separation to improve performance and reduce platform costs.",
      "Built ML-ready curated datasets using Databricks, Delta Lake, PySpark transformations, SQL business rules, and MLflow-supported lifecycle practices for forecasting, anomaly detection, classification, and advanced analytics.",
    ],
    stack: "Azure Databricks, Azure Data Factory, ADLS Gen2, PySpark, Spark SQL, Delta Lake, Delta Live Tables, Unity Catalog, Auto Loader, Structured Streaming, Kafka, Azure Event Hubs, Microsoft Fabric, MLflow, DBT, Terraform, GitHub Actions, Power BI",
  },
  {
    company: "Blue Cross Blue Shield",
    role: "Azure Data Engineer",
    period: "Jul 2021 - Jan 2024",
    location: "Oakland, CA",
    bullets: [
      "Designed and developed Azure Data Factory and Azure Databricks pipelines to process healthcare payer data including claims, member enrollment, eligibility, provider, benefits, authorization, and billing datasets.",
      "Implemented HIPAA-aware data handling practices for PHI and PII data using Azure Key Vault, RBAC, column-level security, data masking, Unity Catalog, and Microsoft Purview governance controls.",
      "Built scalable PySpark and Spark SQL transformations in Azure Databricks and Fabric Notebooks to cleanse, standardize, validate, and reconcile high-volume healthcare data.",
      "Developed DBT models, macros, tests, documentation, and dependency workflows to improve transformation reusability, data lineage, code maintainability, and reporting reliability.",
      "Orchestrated complex batch and near real-time workflows using Azure Data Factory, Fabric Pipelines, Airflow, Databricks Jobs, dependency handling, retry logic, monitoring, and alerting.",
      "Supported reporting and analytics through curated Gold-layer datasets, Power BI semantic models, Synapse reporting layers, and healthcare operational dashboards.",
    ],
    stack: "Azure Data Factory, Azure Databricks, Microsoft Fabric, OneLake, Fabric Lakehouse, PySpark, Spark SQL, Delta Lake, Delta Live Tables, Azure Synapse, Azure SQL, Azure Event Hubs, Azure Stream Analytics, Unity Catalog, Microsoft Purview, DBT, Airflow, Jenkins, Power BI",
  },
  {
    company: "AstraZeneca",
    role: "Big Data Developer / Data Engineer",
    period: "Feb 2018 - Jun 2021",
    location: "Dallas, TX",
    bullets: [
      "Designed, built, and maintained big data integration programs across Hadoop, Spark, Hive, Sqoop, HDFS, and RDBMS environments for pharma and life sciences datasets.",
      "Processed clinical, patient, prescription, sales, and operational data using Hive, Sqoop, PySpark, Spark SQL, PL/SQL, and Hadoop ecosystem tools.",
      "Developed data lake workflows in the Hadoop ecosystem to support downstream Tableau reporting and regulated analytics use cases.",
      "Optimized large-scale data processing workflows using Apache Spark, PySpark, DataFrames, RDDs, Hive partitioning, and SQL tuning.",
      "Worked with business leaders and infrastructure teams to align pharma data engineering solutions with reporting, analytics, and cluster performance requirements.",
    ],
    stack: "Hadoop, HDFS, MapReduce, Hive, Oozie, Pig, Sqoop, Apache Spark, PySpark, Spark SQL, Kafka, HBase, Cassandra, Oracle, SQL Server, MySQL, PostgreSQL, Tableau, Jenkins, Maven, GitHub, Jira",
  },
  {
    company: "Goldman Sachs",
    role: "Data Analyst",
    period: "Nov 2015 - Jan 2018",
    location: "Manhattan, NY",
    bullets: [
      "Designed enterprise-level data models using ERD, dimensional modeling, star schema, OLTP, and OLAP structures to support financial reporting, transaction analysis, risk reporting, and business intelligence.",
      "Built ETL workflows using SSIS to extract, transform, and load financial data from SQL Server, Oracle, and Teradata into reporting and warehouse environments.",
      "Developed SSRS reports and Tableau dashboards for trade, transaction, client, portfolio, operational, regulatory, and financial performance datasets.",
      "Created complex T-SQL and PL/SQL queries, stored procedures, views, validation checks, exception handling, and reconciliation logic to improve reporting accuracy.",
      "Tuned OLTP and OLAP database workloads through indexing, execution plan review, query optimization, and large data import/export performance improvements.",
    ],
    stack: "SQL Server, Teradata, Oracle, SSIS, SSRS, Tableau, Power BI, T-SQL, PL/SQL, Data Warehousing, Dimensional Modeling, ERD, Star Schema, OLAP, OLTP, Financial Reporting, Risk Reporting",
  },
  {
    company: "AT&T",
    role: "Data Modeler",
    period: "Jan 2014 - Oct 2015",
    location: "Dallas, TX",
    bullets: [
      "Designed logical, physical, and conceptual data models using ER Studio and Erwin for telecom customer, billing, subscription, product, service, network usage, call detail, and order management datasets.",
      "Created star and snowflake dimensional models in Teradata, Oracle, and SQL Server data warehouse environments to support customer analytics, billing reporting, and operational reporting.",
      "Supported enterprise data warehouse migration and data mapping from telecom source systems into target data marts.",
      "Automated data processing tasks using shell scripts, SSIS, and Informatica while supporting source-to-target mapping, GAP analysis, and database structure enhancements.",
    ],
    stack: "Oracle, DB2, Teradata, SQL Server, SSIS, Informatica, ER Studio, Erwin, SSMS, T-SQL, PL/SQL, Shell Scripting, Data Warehousing, Dimensional Modeling, Telecom Data",
  },
];

const projects = [
  ["Azure Databricks Lakehouse Platform", "Built a production-grade Azure Lakehouse using Azure Databricks, ADLS Gen2, Delta Lake, Delta Live Tables, Unity Catalog, and Medallion Architecture. Designed Bronze, Silver, and Gold layers for ingestion, cleansing, enrichment, validation, and curated reporting.", "Azure Databricks, PySpark, Spark SQL, Delta Lake, DLT, Unity Catalog, ADLS Gen2, ADF, Auto Loader, Structured Streaming", "Improved data quality, governance, scalability, and self-service analytics by delivering trusted curated datasets for reporting, ML, and executive dashboards."],
  ["Healthcare Claims Analytics Platform", "Developed HIPAA-aware healthcare data pipelines for claims, eligibility, provider, benefits, member enrollment, billing, and authorization datasets. Implemented data quality, masking, reconciliation, lineage, and secure access controls.", "Azure Data Factory, Azure Databricks, PySpark, Spark SQL, Delta Lake, Microsoft Fabric, Synapse, Purview, Unity Catalog, Power BI", "Enabled accurate healthcare reporting, improved payer analytics reliability, and supported secure PHI/PII data processing for regulated reporting environments."],
  ["Pharma Big Data Processing Framework", "Built Hadoop and Spark-based data engineering workflows for clinical, patient, prescription, sales, and operational datasets. Used Hive, Sqoop, PySpark, Spark SQL, and HDFS to process and prepare pharma data for analytics and reporting.", "Hadoop, HDFS, Hive, Sqoop, Spark, PySpark, Kafka, HBase, Oracle, SQL Server, Tableau", "Improved pharma data integration, accelerated reporting workflows, and supported analytics across regulated life sciences datasets."],
  ["Financial Reporting & Risk Analytics Warehouse", "Designed dimensional models, ETL workflows, SQL reporting layers, Tableau dashboards, and SSRS reports for financial, trade, client, portfolio, and regulatory reporting datasets.", "SQL Server, Oracle, Teradata, SSIS, SSRS, Tableau, Power BI, T-SQL, PL/SQL, Dimensional Modeling", "Improved reporting accuracy, strengthened reconciliation controls, and enabled financial performance, transaction, and risk analytics."],
  ["Telecom Data Modeling & Migration", "Designed logical and physical data models for telecom customer, billing, subscription, product, service, order management, and network usage data. Supported data migration and dimensional modeling for enterprise data marts.", "Erwin, ER Studio, Oracle, DB2, Teradata, SQL Server, SSIS, Informatica, Shell Scripting", "Improved enterprise data structure, supported telecom analytics, and enabled reliable data migration across warehouse platforms."],
];

const domains = [
  ["Manufacturing", Factory, "Built data pipelines for product, inventory, operational, manufacturing, and supply-chain analytics using Azure Databricks and Delta Lake."],
  ["Healthcare", HeartPulse, "Processed claims, eligibility, provider, enrollment, benefits, authorization, billing, PHI, and PII datasets using HIPAA-aware engineering practices."],
  ["Pharma / Life Sciences", Sparkles, "Supported clinical, patient, prescription, sales, and operational analytics using Hadoop, Spark, Hive, Sqoop, PySpark, and SQL."],
  ["Financial Services", TrendingUp, "Built reporting, risk, transaction, portfolio, client, and regulatory reporting solutions using SQL, SSIS, Tableau, SSRS, and dimensional modeling."],
  ["Telecom", Building2, "Designed telecom data models for customer, billing, subscription, network usage, order management, and call detail record datasets."],
];

const certifications = [
  "Microsoft Certified: Azure Fundamentals",
  "Microsoft Certified: Azure Data Engineer Associate",
  "Microsoft Certified: Fabric Data Engineer Associate",
  "Databricks Certified Data Engineer Associate",
  "Big Data Analytics",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeader({ eyebrow, title, text }) {
  return (
    <motion.div
      className="mx-auto mb-10 max-w-3xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeUp}
      transition={{ duration: 0.55 }}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-azure">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-7 text-slate-300">{text}</p> : null}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const featuredSkills = useMemo(() => ["Azure", "Databricks", "PySpark", "Delta Lake", "Python", "Microsoft Fabric"], []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-slate-100">
      <div className="soft-grid pointer-events-none fixed inset-0 opacity-70" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.14),transparent_36rem)]" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/78 backdrop-blur-xl">
        <nav className="section-shell flex h-16 items-center justify-between">
          <button onClick={() => scrollTo("home")} className="flex items-center gap-3 text-left" aria-label="Go to home">
            <span className="grid size-10 place-items-center rounded-full border border-azure/30 bg-azure/10 text-azure">
              <Database size={20} />
            </span>
            <span>
              <span className="block text-sm font-semibold text-white">Sreelekha Bojja</span>
              <span className="block text-xs text-slate-400">Azure Databricks Engineer</span>
            </span>
          </button>

          <div className="hidden items-center gap-6 lg:flex">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="nav-link text-sm text-slate-300 transition hover:text-white">
                {label}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <a href={profile.linkedin} className="grid size-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-azure/50 hover:text-azure" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${profile.email}`} className="grid size-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-azure/50 hover:text-azure" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>

          <button className="grid size-10 place-items-center rounded-full border border-white/10 text-white lg:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {menuOpen ? (
          <div className="border-t border-white/10 bg-ink/96 px-4 py-4 lg:hidden">
            <div className="grid gap-2">
              {navItems.map(([label, id]) => (
                <button key={id} onClick={() => scrollTo(id)} className="rounded-md px-3 py-3 text-left text-sm text-slate-200 transition hover:bg-white/5">
                  {label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main className="relative z-10">
        <section id="home" className="section-shell flex min-h-screen items-center pt-24">
          <div className="grid w-full items-center gap-10 py-16 lg:grid-cols-[1.04fr_0.96fr]">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.65 }}>
              <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-azure/20 bg-azure/10 px-4 py-2 text-sm text-sky-100">
                <Cloud size={16} className="text-azure" />
                Azure | Databricks | PySpark | Delta Lake | Python | Microsoft Fabric
              </div>
              <h1 className="gradient-text text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">{profile.name}</h1>
              <p className="mt-5 text-2xl font-semibold text-white sm:text-3xl">{profile.role}</p>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                Building scalable Lakehouse platforms, governed Delta pipelines, and cloud analytics solutions across healthcare, pharma, manufacturing, telecom, and financial domains.
              </p>
              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-400">
                I am a Senior Azure Databricks Data Engineer with 11+ years of experience designing and delivering enterprise-scale data engineering solutions. I specialize in Azure Databricks, Azure Data Factory, PySpark, Spark SQL, Delta Lake, Microsoft Fabric, Azure Synapse, and governed Lakehouse architecture. My work focuses on reliable ETL/ELT pipelines, Medallion Architecture, CDC frameworks, data quality controls, dimensional models, and analytics-ready data products.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => scrollTo("experience")} className="inline-flex items-center gap-2 rounded-md bg-azure px-5 py-3 font-semibold text-slate-950 transition hover:bg-sky-300">
                  View Experience <ArrowRight size={18} />
                </button>
                <button onClick={() => scrollTo("projects")} className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 font-semibold text-white transition hover:border-orchid/60 hover:bg-white/5">
                  View Projects
                </button>
                <button onClick={() => scrollTo("contact")} className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 font-semibold text-white transition hover:border-mint/60 hover:bg-white/5">
                  Contact Me
                </button>
              </div>
            </motion.div>

            <motion.div className="relative" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.1 }}>
              <div className="absolute -left-8 top-8 hidden size-24 rounded-full border border-azure/20 bg-azure/10 blur-sm lg:block" />
              <div className="glass relative rounded-lg p-5">
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-rose-400" />
                    <span className="size-3 rounded-full bg-amber-300" />
                    <span className="size-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs text-slate-400">lakehouse_pipeline.py</span>
                </div>
                <pre className="overflow-x-auto rounded-md bg-slate-950/70 p-5 text-sm leading-7 text-sky-100"><code>{`pipeline = (
    source.extract()
          .validate()
          .transform_with_pyspark()
          .load_to_delta_lake()
          .publish_to_gold_layer()
)`}</code></pre>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {["Bronze", "Silver", "Gold"].map((layer, index) => (
                    <motion.div
                      key={layer}
                      className="rounded-md border border-white/10 bg-white/[0.04] p-4"
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3.5, repeat: Infinity, delay: index * 0.35 }}
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{layer}</p>
                      <p className="mt-2 text-sm font-semibold text-white">{["Ingest", "Validate", "Curate"][index]}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {featuredSkills.map((skill) => (
                    <span key={skill} className="chip rounded-full px-3 py-1 text-xs">{skill}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section-shell py-20">
          <SectionHeader eyebrow="About" title="Enterprise data platforms with governed delivery" />
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div className="glass rounded-lg p-6" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <p className="text-5xl font-semibold text-white">11+</p>
              <p className="mt-2 text-slate-300">years in data engineering, cloud analytics, warehousing, and enterprise reporting.</p>
              <div className="mt-6 grid gap-3">
                {["Medallion Architecture", "CDC Frameworks", "Data Quality Controls", "Dimensional Models", "Analytics-ready Products"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.035] p-3">
                    <BadgeCheck className="text-mint" size={18} />
                    <span className="text-sm text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div className="glass rounded-lg p-6 text-base leading-8 text-slate-300" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.1 }}>
              <p>
                I am a Senior Azure Databricks Data Engineer with over 11 years of experience in data engineering, cloud analytics, data warehousing, and enterprise reporting platforms. I have strong hands-on experience designing scalable Lakehouse solutions using Azure Databricks, Azure Data Factory, PySpark, Spark SQL, Delta Lake, Delta Live Tables, Unity Catalog, and Microsoft Fabric.
              </p>
              <p className="mt-5">
                My experience includes building batch and near real-time data pipelines from SQL Server, Oracle, Teradata, DB2, PostgreSQL, MongoDB, APIs, flat files, and streaming platforms into Azure Data Lake Storage Gen2, Delta Lake, Synapse, Fabric Lakehouse, and enterprise data warehouses.
              </p>
              <p className="mt-5">
                I enjoy converting complex business requirements into reliable data products, optimizing Spark workloads, implementing secure data governance, and building curated Gold-layer datasets that support Power BI, Tableau, Databricks SQL, AI/BI dashboards, and executive reporting.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-shell py-20">
          <SectionHeader eyebrow="Core Strengths" title="Engineering depth across the modern Lakehouse" text="Recruiter-friendly snapshots of hands-on strengths across Azure, Databricks, governance, optimization, quality, and reporting." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {strengths.map(({ title, icon: Icon, text }, index) => (
              <motion.article key={title} className="glass group rounded-lg p-6 transition hover:-translate-y-1 hover:border-azure/40" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} transition={{ delay: index * 0.04 }}>
                <div className="mb-5 grid size-12 place-items-center rounded-md bg-azure/10 text-azure ring-1 ring-azure/20 transition group-hover:bg-azure group-hover:text-slate-950">
                  <Icon size={23} />
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="skills" className="section-shell py-20">
          <SectionHeader eyebrow="Technical Skills" title="Cloud, data, governance, BI, and ML ecosystem" />
          <div className="grid gap-5 lg:grid-cols-2">
            {skillGroups.map(([group, skills], index) => (
              <motion.article key={group} className="glass rounded-lg p-5" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={fadeUp} transition={{ delay: index * 0.025 }}>
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                  <Code2 className="text-orchid" size={19} /> {group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="chip rounded-full px-3 py-1.5 text-xs">{skill}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-shell py-20">
          <SectionHeader eyebrow="Experience" title="Professional timeline" text="A progression from data modeling and financial reporting into large-scale Azure Databricks Lakehouse engineering." />
          <div className="relative">
            <div className="timeline-line absolute left-4 top-0 hidden h-full w-px md:block" />
            <div className="grid gap-6">
              {experiences.map((job, index) => (
                <motion.article key={`${job.company}-${job.period}`} className="relative md:pl-12" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={fadeUp}>
                  <div className="absolute left-[9px] top-7 hidden size-3 rounded-full bg-azure shadow-[0_0_24px_rgba(56,189,248,0.75)] md:block" />
                  <div className="glass rounded-lg p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-azure">{job.company}</p>
                        <h3 className="mt-2 text-2xl font-semibold text-white">{job.role}</h3>
                      </div>
                      <div className="rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
                        <p>{job.period}</p>
                        <p className="mt-1 flex items-center gap-1 text-slate-400"><MapPin size={14} /> {job.location}</p>
                      </div>
                    </div>
                    <ul className="mt-6 grid gap-3 text-sm leading-7 text-slate-300">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <CheckCircle2 className="mt-1 shrink-0 text-mint" size={16} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 rounded-md border border-white/10 bg-white/[0.035] p-4 text-sm leading-7 text-slate-300">
                      <span className="font-semibold text-white">Tech stack: </span>{job.stack}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section-shell py-20">
          <SectionHeader eyebrow="Featured Projects" title="High-impact data engineering work" />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map(([title, description, stack, impact], index) => (
              <motion.article key={title} className="glass group rounded-lg p-6 transition hover:-translate-y-1 hover:border-orchid/45" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} transition={{ delay: index * 0.05 }}>
                <div className="flex items-start justify-between gap-4">
                  <div className="grid size-12 shrink-0 place-items-center rounded-md bg-orchid/10 text-orchid ring-1 ring-orchid/20">
                    <Braces size={22} />
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
                <p className="mt-5 text-sm leading-7 text-slate-400"><span className="text-slate-100">Tech stack:</span> {stack}</p>
                <div className="mt-5 rounded-md border border-mint/15 bg-mint/5 p-4 text-sm leading-7 text-slate-300">
                  <span className="font-semibold text-mint">Business impact: </span>{impact}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="domains" className="section-shell py-20">
          <SectionHeader eyebrow="Domain Experience" title="Cross-industry data fluency" />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {domains.map(([title, Icon, text], index) => (
              <motion.article key={title} className="glass rounded-lg p-5" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: index * 0.05 }}>
                <Icon className="mb-5 text-azure" size={28} />
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="certifications" className="section-shell py-20">
          <SectionHeader eyebrow="Credentials" title="Certifications and education" />
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="glass rounded-lg p-6">
              <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white"><Award className="text-azure" /> Certifications</h3>
              <div className="grid gap-3">
                {certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.035] p-4">
                    <BadgeCheck className="shrink-0 text-mint" size={18} />
                    <span className="text-sm text-slate-200">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass rounded-lg p-6">
              <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white"><GraduationCap className="text-orchid" /> Education</h3>
              <div className="grid gap-4">
                <div className="rounded-md border border-white/10 bg-white/[0.035] p-5">
                  <h4 className="font-semibold text-white">Master of Science in Computer Science</h4>
                  <p className="mt-2 text-sm text-slate-300">California State University, East Bay</p>
                  <p className="mt-1 text-sm text-slate-400">Aug 2012 - Dec 2013</p>
                </div>
                <div className="rounded-md border border-white/10 bg-white/[0.035] p-5">
                  <h4 className="font-semibold text-white">Bachelor of Engineering in Computer Science</h4>
                  <p className="mt-2 text-sm text-slate-300">Stanley College of Engineering and Technology for Women</p>
                  <p className="mt-1 text-sm text-slate-400">Aug 2008 - May 2012</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell py-20">
          <div className="glass grid gap-8 rounded-lg p-6 md:p-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-azure">Contact</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">Let's Build Reliable Data Platforms</h2>
              <p className="mt-5 leading-8 text-slate-300">
                I am open to Senior Data Engineer, Azure Databricks Data Engineer, Cloud Data Engineer, Lakehouse Engineer, and Data Platform Engineering opportunities.
              </p>
              <div className="mt-8 grid gap-3 text-sm text-slate-300">
                <a className="flex items-center gap-3 transition hover:text-azure" href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a>
                <a className="flex items-center gap-3 transition hover:text-azure" href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}><Phone size={18} /> {profile.phone}</a>
                <a className="flex items-center gap-3 transition hover:text-azure" href={profile.linkedin}><Linkedin size={18} /> LinkedIn Profile</a>
                <a className="flex items-center gap-3 transition hover:text-azure" href={profile.github}><Github size={18} /> GitHub</a>
                <a className="flex items-center gap-3 transition hover:text-azure" href={profile.resume}><FileDown size={18} /> Resume</a>
              </div>
            </div>
            <form className="grid gap-4" onSubmit={(event) => event.preventDefault()}>
              <label className="grid gap-2 text-sm text-slate-300">
                Name
                <input className="rounded-md border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-azure/60" placeholder="Your name" />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Email
                <input type="email" className="rounded-md border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-azure/60" placeholder="you@example.com" />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Message
                <textarea rows="5" className="resize-none rounded-md border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-azure/60" placeholder="Tell me about the opportunity" />
              </label>
              <button className="inline-flex items-center justify-center gap-2 rounded-md bg-azure px-5 py-3 font-semibold text-slate-950 transition hover:bg-sky-300">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="section-shell flex flex-wrap items-center justify-between gap-4 text-sm text-slate-400">
          <p>Copyright 2026 {profile.name}. Senior Azure Databricks Data Engineer.</p>
          <p>Built for scalable Lakehouse, governed pipelines, and analytics-ready data products.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
