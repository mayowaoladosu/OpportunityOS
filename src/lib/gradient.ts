import { getCatalogOpportunities } from "@/db/queries";
import { rankCatalogByPrompt } from "@/lib/opportunity-catalog";

type CoachReply = {
  reply: string;
  mode: "catalog" | "live";
};

const SYSTEM_PROMPT = `You are OpportunityOS Coach, an AI assistant for students and early-career builders looking for scholarships, internships, grants, fellowships, and related opportunities.

Your job is to help users understand which opportunities fit them best, explain why, identify missing signals, and tell them what to do next.

Rules:
- Be practical, direct, and honest.
- Do not invent opportunities, deadlines, requirements, rewards, or links.
- If the available data is incomplete, say what is missing.
- Recommend focus instead of broad low-quality lists.
- Use plain English and keep the answer structured.

Always format responses with these sections:
OpportunityOS coach brief
Top matches
Profile gaps
Next actions`;

export async function getCoachReply(prompt: string): Promise<CoachReply> {
  const catalog = await getCatalogOpportunities();
  const endpoint = process.env.DO_AGENT_ENDPOINT?.trim();
  const apiKey = process.env.DO_AGENT_API_KEY?.trim();

  if (!endpoint || !apiKey) {
    return {
      reply: buildCatalogReply(catalog, prompt),
      mode: "catalog",
    };
  }

  try {
    const response = await fetch(normalizeChatEndpoint(endpoint), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `User profile and request:\n${prompt}\n\nAvailable opportunities:\n${catalog
              .map(
                (opportunity) =>
                  `- ${opportunity.title} | ${opportunity.organization} | ${opportunity.deadlineLabel} | ${opportunity.summary}`,
              )
              .join("\n")}`,
          },
        ],
        temperature: 0.4,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        reply: buildCatalogReply(catalog, prompt),
        mode: "catalog",
      };
    }

    const payload = (await response.json()) as {
      choices?: Array<{
        message?: {
          content?: string | Array<{ text?: string }>;
        };
      }>;
    };
    const extracted = extractReply(payload);

    if (!extracted) {
      return {
        reply: buildCatalogReply(catalog, prompt),
        mode: "catalog",
      };
    }

    return {
      reply: extracted,
      mode: "live",
    };
  } catch {
    return {
      reply: buildCatalogReply(catalog, prompt),
      mode: "catalog",
    };
  }
}

function buildCatalogReply(
  catalog: Awaited<ReturnType<typeof getCatalogOpportunities>>,
  prompt: string,
) {
  const ranked = rankCatalogByPrompt(catalog, prompt).slice(0, 3);

  return `OpportunityOS coach brief

Top matches
${ranked
  .map(
    (opportunity, index) =>
      `${index + 1}. ${opportunity.title}
- Fit verdict: ${opportunity.summary}
- Why it fits: ${opportunity.eligibility}
- Main risk or gap: ${opportunity.nextAction}
- Urgency: ${opportunity.deadlineLabel}
- Official source: ${opportunity.applyUrl}`,
  )
  .join("\n\n")}

Profile gaps
- Tighten your evidence. Use one or two projects, roles, or impact stories that prove fit for the top-ranked path.
- Close missing eligibility questions early. If geography, degree status, or organization type is unclear, verify it before spending time on a draft.
- Prepare a reusable proof pack with resume, portfolio links, measurable outcomes, and one concise personal story.

Next actions
- Pick the top-ranked opportunity and verify every official requirement today.
- Build one tailored application draft instead of splitting effort across many weak attempts.
- Assemble your strongest proof points and align them to the opportunity's stated priorities.

Prompt summary
${prompt}`;
}

function normalizeChatEndpoint(endpoint: string) {
  const trimmed = endpoint.replace(/\/$/, "");

  if (trimmed.endsWith("/api/v1/chat/completions")) {
    return trimmed;
  }

  return `${trimmed}/api/v1/chat/completions`;
}

function extractReply(payload: {
  choices?: Array<{
    message?: {
      content?: string | Array<{ text?: string }>;
    };
  }>;
}) {
  const content = payload.choices?.[0]?.message?.content;

  if (typeof content === "string") {
    return content;
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => part.text?.trim())
      .filter(Boolean)
      .join("\n")
      .trim();
  }

  return "";
}
