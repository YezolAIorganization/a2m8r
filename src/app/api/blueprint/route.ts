import { NextResponse } from "next/server";

type BlueprintResponse = {
  title: string;
  scope: string;
  timeline: string;
  hoursSavedPerWeek: number;
  stack: string[];
  steps: {
    stage: string;
    title: string;
    detail: string;
    latency: string;
  }[];
  source: "gemini-ai" | "architect-engine";
};

const GEMINI_MODEL = "gemini-2.5-flash";

function buildFallbackBlueprint(prompt: string): BlueprintResponse {
  const q = prompt.toLowerCase();

  if (q.includes("whatsapp") || q.includes("lead") || q.includes("crm")) {
    return {
      title: "Autonomous WhatsApp & CRM Lead Triage Pipeline",
      scope: "Workflow Automation",
      timeline: "5–7 Days",
      hoursSavedPerWeek: 18,
      stack: ["WhatsApp Cloud API", "n8n", "OpenAI / Gemini", "HubSpot / Sheets"],
      steps: [
        {
          stage: "01 // TRIGGER",
          title: "Unified Webhook Capture",
          detail: "Ingests incoming WhatsApp, web form, and email inquiries 24/7.",
          latency: "110ms",
        },
        {
          stage: "02 // AI ENGINE",
          title: "Intent & Budget Qualification",
          detail: "Extracts contact details, scores urgency, and drafts a tailored reply.",
          latency: "850ms",
        },
        {
          stage: "03 // EXECUTION",
          title: "CRM Sync + Instant Alert",
          detail: "Creates clean CRM deal, books calendar slot, and pings owner.",
          latency: "240ms",
        },
      ],
      source: "architect-engine",
    };
  }

  if (
    q.includes("portal") ||
    q.includes("dashboard") ||
    q.includes("website") ||
    q.includes("app")
  ) {
    return {
      title: "Custom Client Portal & Live Operations Command Center",
      scope: "Website / Web App",
      timeline: "2–3 Weeks",
      hoursSavedPerWeek: 22,
      stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      steps: [
        {
          stage: "01 // FRONTEND",
          title: "Role-Based Client & Admin Workspace",
          detail: "Dedicated client onboarding portal with real-time milestone visibility.",
          latency: "45ms",
        },
        {
          stage: "02 // DATA LAYER",
          title: "Structured Vault & Audit Logs",
          detail: "Centralized file uploads, status states, and permissions.",
          latency: "60ms",
        },
        {
          stage: "03 // AUTOMATION",
          title: "Event-Driven Status Alerts",
          detail: "Automatic email & WhatsApp notifications on stage transitions.",
          latency: "180ms",
        },
      ],
      source: "architect-engine",
    };
  }

  return {
    title: "End-to-End Bottleneck Elimination & Sync System",
    scope: "Automation + Custom Build",
    timeline: "1–2 Weeks",
    hoursSavedPerWeek: 20,
    stack: ["Next.js", "n8n / Make", "AI Agents", "REST Webhooks"],
    steps: [
      {
        stage: "01 // INGEST",
        title: "Automated Event Listener",
        detail: "Captures repetitive triggers from emails, forms, or spreadsheets.",
        latency: "95ms",
      },
      {
        stage: "02 // PROCESS",
        title: "AI Validation & Business Rules",
        detail: "Cleans, formats, and routes structured data with zero manual entry.",
        latency: "620ms",
      },
      {
        stage: "03 // DELIVER",
        title: "Multi-Tool Sync & Reporting",
        detail: "Updates internal dashboards, invoices, and team alerts automatically.",
        latency: "210ms",
      },
    ],
    source: "architect-engine",
  };
}

export async function POST(request: Request) {
  let prompt = "custom automation workflow";

  try {
    const body = await request.json();
    prompt = String(body?.prompt ?? "").trim().slice(0, 500);

    if (!prompt || prompt.length < 6) {
      return NextResponse.json(
        { error: "Describe your bottleneck in a few words first." },
        { status: 400 }
      );
    }

    const apiKey = (process.env.GEMINI_API_KEY ?? "").trim();
    if (!apiKey) {
      console.error("[a2m8r Blueprint] GEMINI_API_KEY is missing or empty");
      return NextResponse.json(buildFallbackBlueprint(prompt));
    }

    const systemInstruction = `You are the Lead Solutions Architect at a2m8r, an automation and custom software studio.
Given a user's business bottleneck, design a concise, realistic technical blueprint.
Respond ONLY with valid JSON matching this exact schema:
{
  "title": "Short system title (max 8 words)",
  "scope": "One of: Workflow Automation | AI Agent / Chatbot | Website / Web App | Automation + Custom Build",
  "timeline": "Realistic delivery estimate e.g. '5-7 Days' or '2 Weeks'",
  "hoursSavedPerWeek": number between 8 and 45,
  "stack": ["3 to 4 concrete tools/technologies"],
  "steps": [
    { "stage": "01 // TRIGGER", "title": "Step name", "detail": "1 short sentence", "latency": "e.g. 120ms" },
    { "stage": "02 // ENGINE", "title": "Step name", "detail": "1 short sentence", "latency": "e.g. 740ms" },
    { "stage": "03 // OUTPUT", "title": "Step name", "detail": "1 short sentence", "latency": "e.g. 210ms" }
  ]
}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `${systemInstruction}\n\nBusiness Bottleneck: ${prompt}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.35,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error(
        "[a2m8r Blueprint] Gemini HTTP error",
        res.status,
        errText.slice(0, 400)
      );
      return NextResponse.json(buildFallbackBlueprint(prompt));
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      console.error(
        "[a2m8r Blueprint] Gemini returned no text",
        JSON.stringify(data).slice(0, 400)
      );
      return NextResponse.json(buildFallbackBlueprint(prompt));
    }

    const parsed = JSON.parse(rawText);
    return NextResponse.json({
      title: String(parsed.title || "Custom Autonomous Architecture"),
      scope: String(parsed.scope || "Automation + Custom Build"),
      timeline: String(parsed.timeline || "1–2 Weeks"),
      hoursSavedPerWeek: Number(parsed.hoursSavedPerWeek) || 18,
      stack: Array.isArray(parsed.stack)
        ? parsed.stack.slice(0, 4).map(String)
        : ["Next.js", "n8n", "AI Agents", "Webhooks"],
      steps: Array.isArray(parsed.steps)
        ? parsed.steps
            .slice(0, 3)
            .map((s: Record<string, unknown>, i: number) => ({
              stage: String(s.stage || `0${i + 1} // STEP`),
              title: String(s.title || "Automated Node"),
              detail: String(
                s.detail || "Executes workflow step automatically."
              ),
              latency: String(s.latency || "180ms"),
            }))
        : buildFallbackBlueprint(prompt).steps,
      source: "gemini-ai",
    } satisfies BlueprintResponse);
  } catch (err: unknown) {
    console.error(
      "[a2m8r Blueprint] Unexpected error",
      err instanceof Error ? err.message : String(err)
    );
    return NextResponse.json(buildFallbackBlueprint(prompt));
  }
}