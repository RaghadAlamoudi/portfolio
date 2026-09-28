/**
 * Most recent first. Roles at the same company are grouped so the
 * progression reads as one block on the timeline.
 */
export const EXPERIENCE = [
  {
    company: 'Resal',
    note: 'Saudi company operating a rewards and loyalty ecosystem across multiple products.',
    roles: [
      {
        title: 'Senior Data Analyst',
        period: 'Oct 2025 - Mar 2026',
        bullets: [
          "Designed enterprise data modeling standards for Resal's Snowflake warehouse across 5 products, including column-level PII masking and role-based access tiers.",
          'Led a multi-phase data mining project analyzing 11M+ transactions and 2M+ customer records to surface retention patterns and cross-merchant behavior.',
          'Built Power BI dashboards for enterprise clients (50K+ employees).',
          'Collaborated on MCP server integration enabling direct AI-to-database querying.',
        ],
      },
      {
        title: 'Data Analyst',
        period: 'Oct 2024 - Oct 2025',
        bullets: [
          'Built an automated ETL pipeline (MongoDB to Snowflake) cutting reporting refresh from weeks to under 1 hour.',
          'Unified metrics across 5 internal products for consistent enterprise reporting.',
          'Engineered n8n automation workflows, reducing manual processing by 30%.',
          'Led BI self-service training for 12+ users, reducing ad-hoc data requests by 40%.',
        ],
      },
    ],
  },
  {
    company: 'Saudi Ground Services (SGS)',
    note: null,
    roles: [
      {
        title: 'Training Coordinator (Data Analysis)',
        period: 'Jul 2023 - Jan 2024',
        bullets: [
          'Built Power BI dashboards on training performance and manpower allocation.',
          'Performed data cleansing and statistical analysis on large operational datasets.',
        ],
      },
    ],
  },
];
