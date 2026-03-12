export type CatalogOpportunity = {
  id: string;
  title: string;
  organization: string;
  type: "Scholarship" | "Fellowship" | "Challenge" | "Internship";
  stage: "open" | "upcoming";
  workMode: string;
  region: string;
  location: string;
  reward: string;
  deadlineLabel: string;
  deadlineAt: string | null;
  sourceName: string;
  sourceUrl: string;
  applyUrl: string;
  summary: string;
  eligibility: string;
  nextAction: string;
  tags: string[];
  verifiedAt: string;
};

const DAY_MS = 24 * 60 * 60 * 1000;

export const officialOpportunityCatalog: CatalogOpportunity[] = [
  {
    id: "astrazeneca-yhp-impact-fellowship-2026",
    title: "AstraZeneca Young Health Programme Impact Fellowship 2026",
    organization: "One Young World x AstraZeneca",
    type: "Fellowship",
    stage: "open",
    workMode: "Global application, in-person summit",
    region: "Global",
    location: "Cape Town, South Africa",
    reward:
      "$10,000-$50,000 grant funding plus a fully funded One Young World Summit place",
    deadlineLabel: "Closes Apr 12, 2026",
    deadlineAt: "2026-04-12T23:59:00Z",
    sourceName: "One Young World",
    sourceUrl:
      "https://www.oneyoungworld.com/scholarship/astrazeneca-young-health-programme-impact-fellowship",
    applyUrl:
      "https://www.oneyoungworld.com/scholarship/astrazeneca-young-health-programme-impact-fellowship",
    summary:
      "A funded global fellowship for young nonprofit leaders advancing health equity, climate-and-health action, or resilient health systems.",
    eligibility:
      "Open globally to ages 18-30 leading registered nonprofits with at least 3 years of operations and grant-ready documentation.",
    nextAction:
      "Tighten the nonprofit impact story, revenue documentation, and 6-12 month project plan before drafting the application.",
    tags: ["Health", "Climate", "Nonprofit", "Global", "Grant funding"],
    verifiedAt: "2026-03-12",
  },
  {
    id: "hauwa-ojeifo-scholarship-2026",
    title: "Hauwa Ojeifo Scholarship 2026",
    organization: "One Young World",
    type: "Scholarship",
    stage: "open",
    workMode: "Global application, in-person summit",
    region: "Global",
    location: "Cape Town, South Africa",
    reward:
      "Fully funded summit attendance plus eligibility to apply for up to $25,000 in grant funding",
    deadlineLabel: "Closes Mar 27, 2026",
    deadlineAt: "2026-03-27T23:59:00Z",
    sourceName: "One Young World",
    sourceUrl:
      "https://www.oneyoungworld.com/scholarship/hauwa-ojeifo-scholarship-2026",
    applyUrl:
      "https://www.oneyoungworld.com/scholarship/hauwa-ojeifo-scholarship-2026",
    summary:
      "A scholarship for emerging leaders tackling urgent challenges affecting women and girls, with a strong mental health and rights lens.",
    eligibility:
      "Open globally to applicants 18+ who can show impact on issues affecting women and girls and participate in person at the summit.",
    nextAction:
      "Prepare a concise impact case study focused on measurable change for women and girls, then sharpen the summit narrative.",
    tags: ["Women and girls", "Mental health", "Global", "Summit"],
    verifiedAt: "2026-03-12",
  },
  {
    id: "dsm-firmenich-progress-foundation-scholarship-2026",
    title: "dsm-firmenich Progress Foundation Scholarship 2026",
    organization: "One Young World x dsm-firmenich Progress Foundation",
    type: "Scholarship",
    stage: "open",
    workMode: "Global application, in-person summit",
    region: "Global",
    location: "Cape Town, South Africa",
    reward:
      "Fully funded summit place, accommodation, travel, and participation in the dsm-firmenich delegation",
    deadlineLabel: "Closes Mar 23, 2026",
    deadlineAt: "2026-03-23T23:59:00Z",
    sourceName: "One Young World",
    sourceUrl:
      "https://www.oneyoungworld.com/scholarship/dsm-firmenich-progress-foundation-scholarship-2026",
    applyUrl:
      "https://www.oneyoungworld.com/scholarship/dsm-firmenich-progress-foundation-scholarship-2026",
    summary:
      "A sustainability-focused scholarship for impact leaders working on malnutrition, community resilience, or ecosystem protection.",
    eligibility:
      "Designed for founders or operators with 3-5 years of business experience and visible impact in one of the program focus areas.",
    nextAction:
      "Frame the venture around one core sustainability outcome and support it with real operating evidence or traction.",
    tags: ["Sustainability", "Founders", "Ecosystems", "Community resilience"],
    verifiedAt: "2026-03-12",
  },
  {
    id: "alan-w-heston-fellowship-2026",
    title: "Alan W. Heston Fellowship",
    organization: "World Bank",
    type: "Fellowship",
    stage: "open",
    workMode: "Research fellowship",
    region: "Global",
    location: "Remote / Global",
    reward: "Up to $10,000 over a 6-12 month fellowship term",
    deadlineLabel: "Closes Mar 26, 2026",
    deadlineAt: "2026-03-26T23:59:00Z",
    sourceName: "World Bank",
    sourceUrl:
      "https://www.worldbank.org/en/programs/icp/brief/AH_Fellowship",
    applyUrl:
      "https://www.worldbank.org/en/programs/icp/brief/AH_Fellowship",
    summary:
      "A research fellowship supporting work on economic measurement, purchasing power parity, and international price comparisons.",
    eligibility:
      "Open to early-career researchers within five years of PhD completion and statisticians in national or regional statistical organizations.",
    nextAction:
      "Prepare the project proposal, timeline, budget, and publication plan before assembling references and cover materials.",
    tags: ["Research", "Economics", "Statistics", "World Bank"],
    verifiedAt: "2026-03-12",
  },
  {
    id: "jjwbgsp-window-2-2026",
    title: "Joint Japan / World Bank Graduate Scholarship Program 2026 - Window 2",
    organization: "World Bank",
    type: "Scholarship",
    stage: "upcoming",
    workMode: "Graduate scholarship",
    region: "Eligible developing countries",
    location: "Participating universities in 24 countries",
    reward:
      "Up to two years of graduate scholarship support for participating master's programs",
    deadlineLabel: "Opens Mar 30, 2026 and closes May 29, 2026",
    deadlineAt: "2026-05-29T16:00:00Z",
    sourceName: "World Bank",
    sourceUrl: "https://www.worldbank.org/en/programs/scholarships/jj-wbgsp",
    applyUrl: "https://www.worldbank.org/en/programs/scholarships/jj-wbgsp",
    summary:
      "A major World Bank scholarship program for admitted master's candidates from eligible developing countries in development-related fields.",
    eligibility:
      "Applicants must be citizens of eligible developing countries and already admitted unconditionally to a participating master's program.",
    nextAction:
      "Confirm program admission status now, then be ready to submit as soon as Window 2 opens on March 30.",
    tags: ["Graduate study", "Development", "Scholarship", "World Bank"],
    verifiedAt: "2026-03-12",
  },
  {
    id: "amazon-sustainability-pilot-program-2026",
    title: "Amazon Sustainability Pilot Program",
    organization: "MIT Solve x Amazon",
    type: "Challenge",
    stage: "open",
    workMode: "Pilot program",
    region: "North America",
    location: "North America Operations",
    reward:
      "Pilot validation opportunity for climate technologies within Amazon's operational network",
    deadlineLabel: "Closes May 7, 2026",
    deadlineAt: "2026-05-07T23:59:00Z",
    sourceName: "MIT Solve",
    sourceUrl: "https://solve.mit.edu/amazon-sustainability-pilot-program",
    applyUrl: "https://solve.mit.edu/amazon-sustainability-pilot-program",
    summary:
      "A climate-tech call for solutions in material handling, lower-carbon fuels, and waste optimization that could pilot inside Amazon operations.",
    eligibility:
      "Open to climate-tech innovators ready for real-world validation with solutions relevant to Amazon buildings or transportation operations in North America.",
    nextAction:
      "Condense the pilot case into one operational win, one deployment path, and one measurement framework before applying.",
    tags: ["Climate tech", "Pilots", "Supply chain", "Amazon"],
    verifiedAt: "2026-03-12",
  },
  {
    id: "circleback-software-engineering-intern-summer-2026",
    title: "Software Engineering Intern (Summer 2026)",
    organization: "Circleback",
    type: "Internship",
    stage: "open",
    workMode: "In-person",
    region: "United States",
    location: "San Francisco, CA, US",
    reward: "$7K-$10K monthly",
    deadlineLabel: "Open now",
    deadlineAt: null,
    sourceName: "Y Combinator Jobs",
    sourceUrl:
      "https://www.ycombinator.com/companies/circleback/jobs/oy71IJv-software-engineering-intern-summer-2026",
    applyUrl:
      "https://www.ycombinator.com/companies/circleback/jobs/oy71IJv-software-engineering-intern-summer-2026",
    summary:
      "A full-stack internship building product features across web, desktop, and mobile at an AI meeting-notes startup.",
    eligibility:
      "For junior-and-above students with strong craft, React or TypeScript depth, and interest in high-quality product engineering; visa sponsorship listed.",
    nextAction:
      "Package the strongest full-stack project examples and highlight end-to-end ownership before applying.",
    tags: ["Internship", "Full stack", "AI tools", "Visa sponsor"],
    verifiedAt: "2026-03-12",
  },
  {
    id: "novaflow-software-engineer-intern-summer-2026",
    title: "Software Engineer Intern - Summer 2026",
    organization: "Novaflow",
    type: "Internship",
    stage: "open",
    workMode: "In-person",
    region: "United States",
    location: "San Francisco, CA, US",
    reward: "$6K-$10K monthly",
    deadlineLabel: "Open now",
    deadlineAt: null,
    sourceName: "Y Combinator Jobs",
    sourceUrl:
      "https://www.ycombinator.com/companies/novaflow/jobs/uE5y6p6-software-engineer-intern-summer-2026",
    applyUrl:
      "https://www.ycombinator.com/companies/novaflow/jobs/uE5y6p6-software-engineer-intern-summer-2026",
    summary:
      "A software internship at the intersection of AI, biology, data infrastructure, and product engineering for research labs.",
    eligibility:
      "Open to candidates comfortable with React, TypeScript, Python, or FastAPI and interested in scientific or AI-heavy systems.",
    nextAction:
      "Lead with one project that proves data-heavy systems work and one project that proves polished frontend execution.",
    tags: ["Internship", "AI", "Biology", "Data infrastructure"],
    verifiedAt: "2026-03-12",
  },
  {
    id: "daybreak-ai-youth-mental-health-intern-summer-2026",
    title: "Summer 2026 Intern - AI and Youth Mental Health",
    organization: "Daybreak Health",
    type: "Internship",
    stage: "open",
    workMode: "In-person",
    region: "United States",
    location: "San Francisco, CA, US",
    reward: "$5K-$8K monthly",
    deadlineLabel: "Open now",
    deadlineAt: null,
    sourceName: "Y Combinator Jobs",
    sourceUrl:
      "https://www.ycombinator.com/companies/daybreak-health/jobs/VYiCptE-summer-2026-intern-ai-and-youth-mental-health",
    applyUrl:
      "https://www.ycombinator.com/companies/daybreak-health/jobs/VYiCptE-summer-2026-intern-ai-and-youth-mental-health",
    summary:
      "An engineering internship using AI, ML, and behavioral-health data to build products that support youth mental health.",
    eligibility:
      "Best for CS, math, EE, or AI students with strong Python or ML fundamentals and interest in health-tech or social impact.",
    nextAction:
      "Bring one ML or data product case study and show exactly how your technical work translated into a user outcome.",
    tags: ["Internship", "Health-tech", "AI/ML", "Social impact"],
    verifiedAt: "2026-03-12",
  },
  {
    id: "swif-ai-full-stack-intern-summer-2026",
    title: "Full Stack Software Engineer Intern [Summer 2026]",
    organization: "Swif.ai",
    type: "Internship",
    stage: "open",
    workMode: "Remote",
    region: "US / Taiwan",
    location: "Remote (US or Taiwan)",
    reward: "$500-$2K monthly",
    deadlineLabel: "Open now",
    deadlineAt: null,
    sourceName: "Y Combinator Jobs",
    sourceUrl:
      "https://www.ycombinator.com/companies/swif-ai/jobs/dcyipuS-full-stack-software-engineer-intern-summer-2026",
    applyUrl:
      "https://www.ycombinator.com/companies/swif-ai/jobs/dcyipuS-full-stack-software-engineer-intern-summer-2026",
    summary:
      "A remote internship focused on backend systems, AI-assisted development, reliability, and device-security product infrastructure.",
    eligibility:
      "For senior-and-above students with systems curiosity, solid engineering fundamentals, and US or Taiwan work eligibility.",
    nextAction:
      "Show one backend reliability project and one example where you owned a feature end-to-end under real constraints.",
    tags: ["Internship", "Remote", "Security", "Backend systems"],
    verifiedAt: "2026-03-12",
  },
  {
    id: "fleetworks-software-engineering-intern-summer-2026",
    title: "Summer 2026: Software Engineering Intern",
    organization: "FleetWorks",
    type: "Internship",
    stage: "open",
    workMode: "In-person",
    region: "United States",
    location: "San Francisco, CA, US",
    reward: "$6K-$10K monthly",
    deadlineLabel: "Open now",
    deadlineAt: null,
    sourceName: "Y Combinator Jobs",
    sourceUrl:
      "https://www.ycombinator.com/companies/fleetworks/jobs/iejpAQv-summer-2026-software-engineering-intern",
    applyUrl:
      "https://www.ycombinator.com/companies/fleetworks/jobs/iejpAQv-summer-2026-software-engineering-intern",
    summary:
      "A software internship building AI systems for logistics and freight matching in a large operational marketplace.",
    eligibility:
      "Open to students excited about AI, product ownership, and fast-moving full-stack work in logistics.",
    nextAction:
      "Use your application to prove you can build fast, make product decisions, and handle messy operational workflows.",
    tags: ["Internship", "Logistics", "AI agents", "Marketplace"],
    verifiedAt: "2026-03-12",
  },
];

export function parseOpportunityDeadline(deadlineAt: string | null) {
  return deadlineAt ? new Date(deadlineAt) : null;
}

export function getDaysUntilDeadline(opportunity: CatalogOpportunity) {
  const deadline = parseOpportunityDeadline(opportunity.deadlineAt);

  if (!deadline) {
    return null;
  }

  return Math.ceil((deadline.getTime() - Date.now()) / DAY_MS);
}

export function getOpportunityUrgency(opportunity: CatalogOpportunity) {
  if (opportunity.stage === "upcoming") {
    return "Upcoming";
  }

  const daysUntilDeadline = getDaysUntilDeadline(opportunity);

  if (daysUntilDeadline === null) {
    return "Rolling";
  }

  if (daysUntilDeadline <= 4) {
    return "Critical";
  }

  if (daysUntilDeadline <= 10) {
    return "Urgent";
  }

  if (daysUntilDeadline <= 21) {
    return "Active";
  }

  return "Open";
}

export function getDeadlineCountdown(opportunity: CatalogOpportunity) {
  if (opportunity.stage === "upcoming") {
    return opportunity.deadlineLabel;
  }

  const daysUntilDeadline = getDaysUntilDeadline(opportunity);

  if (daysUntilDeadline === null) {
    return "Rolling deadline";
  }

  if (daysUntilDeadline <= 0) {
    return "Closes today";
  }

  if (daysUntilDeadline === 1) {
    return "1 day left";
  }

  return `${daysUntilDeadline} days left`;
}

export function sortCatalogOpportunities(opportunities: CatalogOpportunity[]) {
  return [...opportunities].sort((left, right) => {
    if (left.stage !== right.stage) {
      return left.stage === "open" ? -1 : 1;
    }

    const leftDeadline = parseOpportunityDeadline(left.deadlineAt);
    const rightDeadline = parseOpportunityDeadline(right.deadlineAt);

    if (leftDeadline && rightDeadline) {
      return leftDeadline.getTime() - rightDeadline.getTime();
    }

    if (leftDeadline) {
      return -1;
    }

    if (rightDeadline) {
      return 1;
    }

    return left.title.localeCompare(right.title);
  });
}

export function countDistinctSources(opportunities: CatalogOpportunity[]) {
  return new Set(opportunities.map((opportunity) => opportunity.sourceName)).size;
}

export function rankCatalogByPrompt(
  opportunities: CatalogOpportunity[],
  prompt: string,
) {
  const normalizedPrompt = prompt.toLowerCase();

  return opportunities
    .map((opportunity) => ({
      ...opportunity,
      score: scoreOpportunity(opportunity, normalizedPrompt),
    }))
    .sort((left, right) => {
      if (left.score !== right.score) {
        return right.score - left.score;
      }

      return compareCatalogPriority(left, right);
    })
    .map((entry) => {
      const { score, ...opportunity } = entry;

      void score;

      return opportunity;
    });
}

function scoreOpportunity(opportunity: CatalogOpportunity, prompt: string) {
  let score = opportunity.stage === "open" ? 12 : 4;

  const daysUntilDeadline = getDaysUntilDeadline(opportunity);

  if (daysUntilDeadline !== null && daysUntilDeadline > 0) {
    score += Math.max(20 - daysUntilDeadline, 0);
  }

  for (const tag of opportunity.tags) {
    if (prompt.includes(tag.toLowerCase())) {
      score += 6;
    }
  }

  if (prompt.includes("student") && opportunity.type === "Scholarship") {
    score += 8;
  }

  if (prompt.includes("internship") && opportunity.type === "Internship") {
    score += 10;
  }

  if (
    (prompt.includes("research") || prompt.includes("economics")) &&
    opportunity.tags.some((tag) =>
      ["Research", "Economics", "Statistics"].includes(tag),
    )
  ) {
    score += 8;
  }

  if (
    (prompt.includes("health") || prompt.includes("mental health")) &&
    opportunity.tags.some((tag) =>
      ["Health", "Mental health", "Health-tech", "Social impact"].includes(tag),
    )
  ) {
    score += 7;
  }

  if (prompt.includes("remote") && opportunity.location.toLowerCase().includes("remote")) {
    score += 6;
  }

  if (
    (prompt.includes("founder") || prompt.includes("nonprofit")) &&
    opportunity.tags.some((tag) =>
      ["Founders", "Nonprofit", "Grant funding"].includes(tag),
    )
  ) {
    score += 7;
  }

  return score;
}

function compareCatalogPriority(
  left: CatalogOpportunity,
  right: CatalogOpportunity,
) {
  if (left.stage !== right.stage) {
    return left.stage === "open" ? -1 : 1;
  }

  const leftDeadline = parseOpportunityDeadline(left.deadlineAt);
  const rightDeadline = parseOpportunityDeadline(right.deadlineAt);

  if (leftDeadline && rightDeadline) {
    return leftDeadline.getTime() - rightDeadline.getTime();
  }

  if (leftDeadline) {
    return -1;
  }

  if (rightDeadline) {
    return 1;
  }

  return left.title.localeCompare(right.title);
}
