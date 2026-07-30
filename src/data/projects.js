/**
 * Order is deliberate: the projects with real visual output lead, and the one
 * with a hand-built SVG visual sits last.
 *
 * Preview art, in priority order:
 *   `images`  one or more real screenshots from the project repo. More than
 *             one turns the preview into a dot-indicator carousel.
 *   `preview` a hand-built SVG visual, used when there are no screenshots.
 *             See src/components/Projects/ProjectPreview.jsx.
 * `chrome` is the path shown in the fake address bar.
 */
export const PROJECTS = [
  {
    id: 'saudi-labor-market',
    title: 'Saudi Labor Market Analysis',
    // Power BI overview page, from screenshots/overview.png in the repo.
    images: [
      {
        src: '/previews/gastat-labor-market.jpg',
        alt: 'Power BI dashboard for the Saudi labor market project, showing unemployment, employment rate and female participation KPIs alongside a GOSI headcount trend and an employment gap chart.',
        caption: 'Power BI overview',
      },
    ],
    chrome: 'github.com/RaghadAlamoudi/gastat-labor-market',
    tags: ['Python', 'pandas', 'Plotly', 'Power BI', 'GASTAT'],
    description:
      'Analyzed 16 quarters of official Saudi labor force data (2021-2025) to examine the employment gap between Saudi nationals and expatriates. Covers unemployment trends, sector distribution, occupation mix, wage gaps, and private sector willingness - with a Vision 2030 Saudization angle. Delivered as both a Python/Plotly notebook and a Power BI dashboard.',
    links: [
      { label: 'GitHub', href: 'https://github.com/RaghadAlamoudi/gastat-labor-market' },
      {
        label: 'nbviewer',
        href: 'https://nbviewer.org/github/RaghadAlamoudi/gastat-labor-market/blob/main/notebooks/02_analyze.ipynb',
      },
    ],
  },
  {
    id: 'bookstore-sql',
    title: 'Bookstore SQL Analytics + Power BI',
    // Executive overview page, from screenshots/executive_overview.png in the repo.
    images: [
      {
        src: '/previews/bookstore-executive-overview.jpg',
        alt: 'Power BI executive overview dashboard for the bookstore project, showing total revenue, orders, customers and average order value tiles above a monthly revenue trend chart.',
        caption: 'Executive overview',
      },
    ],
    chrome: 'github.com/RaghadAlamoudi/bookstore-sql-analytics',
    tags: ['SQL', 'Power BI', 'CTEs', 'Window Functions'],
    description:
      'Designed complex SQL queries (CTEs, window functions, multi-table joins, running totals) on a retail bookstore dataset and built a Power BI dashboard analyzing sales performance, revenue trends, and product category insights quarter over quarter.',
    links: [
      { label: 'GitHub', href: 'https://github.com/RaghadAlamoudi/bookstore-sql-analytics' },
    ],
  },
  {
    id: 'n8n-feedback-router',
    title: 'n8n Customer Feedback Automation Agent',
    // Two screenshots from the repo, shown as a carousel.
    images: [
      {
        src: '/previews/n8n-canvas.jpg',
        alt: 'The n8n workflow canvas, showing three feedback sources merging into an AI classification step that fans out to product, CS, growth and finance digest branches.',
        caption: 'Workflow canvas',
      },
      {
        src: '/previews/n8n-email-digest.jpg',
        alt: 'The generated weekly feedback digest email for the product team, listing clustered issues with counts, sample quotes and a recommended fix for each.',
        caption: 'Weekly email digest',
      },
    ],
    chrome: 'github.com/RaghadAlamoudi/n8n-customer-feedback-router',
    tags: ['n8n', 'AI Routing', 'Automation', 'Slack', 'Email'],
    description:
      'Built a multi-source automation agent that ingests customer feedback from app reviews, support tickets, and surveys, classifies issues using AI, routes each category to the relevant team (product, CS, growth, finance), and delivers a structured weekly email digest and daily Slack summary.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/RaghadAlamoudi/n8n-customer-feedback-router',
      },
    ],
  },
  {
    id: 'jeddah-pipeline',
    title: 'Jeddah Business Data Pipeline',
    // The repo ships an HTML dashboard rather than an image, so this is a
    // render of the published page at raghadalamoudi.github.io.
    images: [
      {
        src: '/previews/jeddah-dashboard.jpg',
        alt: 'The published Jeddah dining landscape dashboard, headlined "One in three businesses here serves something", with counters for restaurants, cafes, bakeries, tagged cuisines and rated venues.',
        caption: 'Published dashboard',
      },
    ],
    chrome: 'github.com/RaghadAlamoudi/jeddah-business-pipeline',
    tags: ['Python', 'Snowflake', 'ETL', 'JSON'],
    description:
      'Built an end-to-end data pipeline extracting and transforming nested JSON data in Python and loading it into Snowflake - simulating a production document-store to warehouse architecture. Includes documented schema design and architecture diagram.',
    links: [
      { label: 'GitHub', href: 'https://github.com/RaghadAlamoudi/jeddah-business-pipeline' },
      {
        label: 'Live dashboard',
        href: 'https://raghadalamoudi.github.io/jeddah-business-pipeline/',
      },
    ],
  },
  {
    id: 'olist-dbt',
    title: 'Olist E-Commerce dbt Analytics',
    preview: 'lineage',
    chrome: 'github.com/RaghadAlamoudi/olist-dbt-analytics',
    tags: ['dbt Core', 'SQL', 'DuckDB', 'Data Modeling'],
    description:
      'Modeled raw e-commerce data into a clean analytics transformation layer. Includes staging models, mart design, and a seller churn risk mart using window functions and rolling 90-day calculations to identify at-risk sellers by order volume, review score, and delivery performance.',
    links: [
      { label: 'GitHub', href: 'https://github.com/RaghadAlamoudi/olist-dbt-analytics' },
    ],
  },
];
