import type { PhaseDraft } from "../../types";

export const enterpriseData: PhaseDraft = {
  slug: "enterprise-data",
  title: "Enterprise Data & SQL",
  shortTitle: "Data",
  tagline: "Tame messy client databases, warehouses, and pipelines.",
  summary: "PostgreSQL performance, schema modeling, ETL connectors, and dirty-data sanitization.",
  icon: "database",
  accent: "teal",
  level: "Mid",
  years: "Yr 1–2",
  skills: ["PostgreSQL", "Query Tuning", "ETL Pipelines", "Data Modeling", "Snowflake / DuckDB"],
  outcomes: [
    "Model real customer ontologies cleanly in SQL",
    "Diagnose slow queries with EXPLAIN ANALYZE",
    "Build idempotent ingestion pipelines for messy CSV/JSON",
  ],
  prerequisites: ["engineering-core"],
  project: {
    title: "Multi-Source Enterprise Ingestor",
    description: "Ingest, deduplicate, and serve 100k+ dirty customer records in Postgres + DuckDB.",
    deliverables: ["Idempotent ETL", "Indexed schema", "Sub-50ms query API"],
  },
  resources: [
    { title: "PostgreSQL Official Docs", url: "https://www.postgresql.org/docs/", kind: "docs", free: true },
    { title: "Use The Index, Luke", url: "https://use-the-index-luke.com", kind: "book", free: true },
    { title: "DuckDB Documentation", url: "https://duckdb.org/docs/", kind: "docs", free: true },
  ],
  days: [
    { title: "Relational & ontology modeling", topics: ["Normalization", "Constraints", "Audit logs"], task: "Design a multi-tenant schema with audit trails.", hours: 3 },
    { title: "Window functions & CTEs", topics: ["ROLLUP", "LATERAL", "Aggregations"], task: "Write cohort retention & SLA metrics in SQL.", hours: 3 },
    { title: "Indexes & EXPLAIN ANALYZE", topics: ["B-Tree / GIN", "Seq scans", "Query plans"], task: "Optimize a 2-second query down to <20ms.", hours: 4 },
    { title: "Messy enterprise ETL", topics: ["Deduplication", "Schema drift", "Backfills"], task: "Handle broken encodings, nulls, and duplicate IDs.", hours: 4 },
    { title: "Analytical engines & DuckDB", topics: ["Parquet", "Columnar", "Rollups"], task: "Query 1M Parquet rows locally and export KPIs.", hours: 3 },
    { title: "Zero-downtime migrations", topics: ["Expand/contract", "Locks", "Rollbacks"], task: "Run a safe column backfill without table locking.", hours: 3 },
  ],
};
