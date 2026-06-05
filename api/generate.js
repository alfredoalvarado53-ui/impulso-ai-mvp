import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const kitSchema = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "brand", "marketing", "operations", "automations", "documents"],
  properties: {
    summary: { type: "string" },
    brand: {
      type: "object",
      additionalProperties: false,
      required: ["tagline", "positioning", "voice", "valueProps", "colors"],
      properties: {
        tagline: { type: "string" },
        positioning: { type: "string" },
        voice: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 5 },
        valueProps: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 3 },
        colors: {
          type: "array",
          minItems: 3,
          maxItems: 3,
          items: {
            type: "object",
            additionalProperties: false,
            required: ["name", "hex"],
            properties: {
              name: { type: "string" },
              hex: { type: "string" },
            },
          },
        },
      },
    },
    marketing: {
      type: "object",
      additionalProperties: false,
      required: ["seoTitle", "keywords", "posts", "ad"],
      properties: {
        seoTitle: { type: "string" },
        keywords: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 6 },
        posts: {
          type: "array",
          minItems: 3,
          maxItems: 5,
          items: {
            type: "object",
            additionalProperties: false,
            required: ["title", "copy"],
            properties: {
              title: { type: "string" },
              copy: { type: "string" },
            },
          },
        },
        ad: { type: "string" },
      },
    },
    operations: {
      type: "object",
      additionalProperties: false,
      required: ["checklist", "scripts", "policies"],
      properties: {
        checklist: { type: "array", items: { type: "string" }, minItems: 4, maxItems: 6 },
        scripts: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 5 },
        policies: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 5 },
      },
    },
    automations: {
      type: "array",
      minItems: 3,
      maxItems: 5,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["name", "level", "trigger", "actions", "tools", "value"],
        properties: {
          name: { type: "string" },
          level: { type: "string" },
          trigger: { type: "string" },
          actions: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 5 },
          tools: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 5 },
          value: { type: "string" },
        },
      },
    },
    documents: {
      type: "array",
      minItems: 3,
      maxItems: 5,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "body"],
        properties: {
          title: { type: "string" },
          body: { type: "string" },
        },
      },
    },
  },
};

export default async function handler(request, response) {
  if (request.method !== "POST") {
    return response.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.OPENAI_API_KEY) {
    return response.status(500).json({ error: "Missing OPENAI_API_KEY" });
  }

  const payload = request.body || {};
  const businessName = String(payload.businessName || "").slice(0, 120);
  const industry = String(payload.industry || "").slice(0, 120);
  const offer = String(payload.offer || "").slice(0, 1500);

  if (!businessName || !industry || !offer) {
    return response.status(400).json({ error: "Missing required business fields" });
  }

  const aiResponse = await client.responses.create({
    model: process.env.OPENAI_MODEL || "gpt-5.4-mini",
    input: [
      {
        role: "system",
        content:
          "Eres un consultor de crecimiento para pequenas empresas. Genera recomendaciones practicas, especificas, honestas y listas para usar. Escribe en espanol claro.",
      },
      {
        role: "user",
        content: `Crea un kit empresarial para este negocio en JSON:
${JSON.stringify(
  {
    businessName,
    industry,
    location: payload.location,
    audience: payload.audience,
    offer,
    painPoints: payload.painPoints,
    tone: payload.tone,
    goal: payload.goal,
    channels: payload.channels,
  },
  null,
  2,
)}`,
      },
    ],
    text: {
      format: {
        type: "json_schema",
        name: "business_kit",
        schema: kitSchema,
        strict: true,
      },
    },
  });

  return response.status(200).json(JSON.parse(aiResponse.output_text));
}
