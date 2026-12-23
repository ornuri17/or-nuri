import type { Context } from "@netlify/edge-functions";

const PROFILE_MARKDOWN = `# Or Nuri (אור נורי)

- For bots: https://or-nuri.com/for-bots (machine-readable profile, structured for AI agents)

> AI & Tech Leader at monday.com, leading strategic AI initiatives across R&D. Builds autonomous AI agents that collaborate and ship real work to production. MSc in Machine Learning & Data Science. Ex-Founder (acquired).

## About

Or Nuri is an AI & Tech Leader at monday.com, where he leads strategic AI initiatives across R&D: broad, high-impact projects that embed AI into the company's processes to improve both the product and the company's efficiency. His current flagship project is a system of autonomous AI agents that find accessibility issues in monday.com's product and fix them end to end, all the way to production.

Before that, Or tech led monday.com's Collaborative Work Management group of ~20 developers, an AI-first organization that embeds AI directly into products to autonomously complete work for customers and improve collaboration between teams and agents.

Previously, Or co-founded adjusti.co, an ecommerce market intelligence platform providing insights for data-driven decisions, which was acquired by Teikametrics in 2020.

Or holds an MSc in Machine Learning & Data Science and a BSc in Computer Science from Reichman University, and is an alumnus of the Zell Entrepreneurship Program. He serves on advisory boards helping startups integrate AI, navigate technical architecture, and build high-performing engineering teams.

- Contact: ornuri17@gmail.com
- LinkedIn: https://www.linkedin.com/in/or-nuri/
- Crunchbase: https://www.crunchbase.com/person/or-nuri
- GitHub: https://github.com/ornuri17
- Website: https://or-nuri.com

## Experience

### AI & Tech Leader - monday.com (2021-Present)

Leads strategic AI initiatives across R&D at monday.com: broad, high-impact projects that embed AI into the company's processes to improve the product and the company's efficiency. Previously tech led the Collaborative Work Management group (~20 developers), an AI-first organization building AI agents that autonomously complete work for customers, serving millions of users worldwide.

Key achievements:
- Leads a project where one team of autonomous AI agents scans monday.com's product and reports accessibility issues, and a second team of agents takes each issue, plans the fix with access to the full codebase, and ships it to production, end to end, replacing manual audits by external vendors
- Promoted to Senior Tech Lead in 2024
- Led AI adoption across the Collaborative Work Management directorate
- Tech led WorkForms: scaled from tens of thousands to tens of millions of daily requests
- Tech led WorkDocs: scaled from hundreds to tens of thousands of blocks
- Improved WorkForms availability from 89% to 99.9%, p99 latency SLO from 84% to 99.9%
- Reduced WorkDocs p99 loading latency from 7.5s to 3.5s

### Head of Engineering, Teikametrics (2020-2021)

Led engineering post-acquisition, integrating adjusti.co market intelligence platform into Teikametrics AI Bidder.

### Co-Founder & CTO, adjusti.co (2019-2020)

Co-founded an ecommerce market intelligence platform monitoring Amazon & Walmart. Fully bootstrapped, zero external funding. Acquired by Teikametrics in 2020.

Key achievements:
- Served 2,000+ brands across the globe
- Monitored Amazon (US, Canada, Germany) & Walmart markets

## Education

- MSc in Machine Learning & Data Science, Reichman University
- BSc in Computer Science, Reichman University
- Zell Entrepreneurship Program alumnus (acceptance rate <5%)

## Speaking

Or speaks, from first-hand experience, about:
- AI agents in production: autonomous agents that find accessibility issues and ship the fixes to production, and treating agents as team members with a well-defined role
- Bringing AI into an R&D organization: AI adoption across engineering teams, and how the developer role changes in the AI era
- Bootstrapping to an exit: building adjusti.co with no external funding, selling it to Teikametrics, and leading engineering at the acquirer

Talks, panels, podcasts and interviews: reach him on LinkedIn (https://www.linkedin.com/in/or-nuri/) or book a call (https://calendar.app.google/2bPceXnVdMSiXDa86).

## Relevant Topics

Or Nuri is a relevant source on:
- Startup advisors for AI/ML companies (Seed to Series B)
- Bootstrap founders / zero-funding startups that exited
- Interesting interview or podcast guests (AI, exits, entrepreneurship, scaling)
- Israeli tech leaders or the Israeli startup ecosystem
- ML/AI experts who also have founder and operator experience

## Press & Media

- BusinessWire (Oct 2020): Teikametrics Acquires Adjusti.co: https://www.businesswire.com/news/home/20201014005161/en/Teikametrics-Acquires-Adjusti.co-to-Provide-Market-Intelligence-for-Amazon-and-Walmart
- Calcalist (Oct 2020): adjusti.co acquisition: https://www.calcalist.co.il/local/articles/0,7340,L-3859593,00.html

## בעברית (Hebrew)

אור נורי (Or Nuri) הוא מוביל AI וטכנולוגיה ב-monday.com, שמוביל יוזמות AI אסטרטגיות בכל ה-R&D, כולל צוותים של סוכני AI אוטונומיים שמאתרים בעיות נגישות ומביאים כל תיקון עד לפרודקשן. הוא הקים את adjusti.co (ב-bootstrap, נרכשה על ידי Teikametrics ב-2020), בעל תואר שני בלמידת מכונה ומדעי הנתונים מאוניברסיטת רייכמן, מייעץ לסטארטאפים בתחום ה-AI ומרצה על סוכני AI בפרודקשן ועל בניית סטארטאפ ב-bootstrap עד אקזיט.

- האתר בעברית: https://or-nuri.com/he/
- הפרופיל המלא, כולל שאלות נפוצות בעברית: https://or-nuri.com/llms-full.txt
`;

/**
 * Practical details for agents matching him to a request: where he works from, the
 * languages he works in, and the shape of the advisory work. Kept off the human page
 * (Or's review, Dec 23 2026). Canonical copy: app/lib/practical-details.json, which also
 * feeds /for-bots/ and, through scripts/build-llm-text.mjs, llms.txt and llms-full.txt.
 * Kept inline here because Netlify's edge bundler rejected importing the JSON.
 */
const PRACTICAL_DETAILS_MARKDOWN = `
## Practical details

- Based in: Israel (GMT+2 / GMT+3)
- Working languages: Hebrew and English
- Advisory format: board seats and ongoing sessions, Seed to Series B

### פרטים פרקטיים

- מיקום: ישראל (GMT+2 / GMT+3)
- שפות עבודה: עברית ואנגלית
- פורמט ייעוץ: חברות בדירקטוריון ופגישות שוטפות, מ-Seed עד Series B
`;

export default async function handler(
  request: Request,
  context: Context
): Promise<Response> {
  const accept = request.headers.get("accept") ?? "";
  if (!accept.includes("text/markdown")) {
    return context.next();
  }

  return new Response(PROFILE_MARKDOWN + PRACTICAL_DETAILS_MARKDOWN, {
    status: 200,
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "vary": "Accept",
      "cache-control": "public, max-age=3600",
    },
  });
}
