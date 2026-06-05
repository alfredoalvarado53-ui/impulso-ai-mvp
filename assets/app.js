const form = document.querySelector("#businessForm");
const results = document.querySelector("#results");
const emptyState = document.querySelector("#emptyState");
const resultSummary = document.querySelector("#resultSummary");
const backendStatus = document.querySelector("#backendStatus");
const exportButton = document.querySelector("#exportKit");
const loadExampleButton = document.querySelector("#loadExample");
const clearButton = document.querySelector("#clearAll");
const tabs = Array.from(document.querySelectorAll(".tab"));
let latestKit = null;

const exampleBusiness = {
  businessName: "Luna Barber Studio",
  industry: "Belleza / barberia",
  location: "Dallas, TX",
  audience: "hombres profesionales de 20 a 45 anos que quieren verse bien sin perder tiempo",
  offer:
    "Corte clasico $35, fade $40, barba $20, paquete corte + barba $55, membresia mensual con 2 cortes $70",
  painPoints:
    "Muchas citas llegan por WhatsApp y se olvidan. No hay seguimiento despues del primer corte. Instagram se publica sin calendario.",
  tone: "Premium y elegante",
  goal: "Automatizar seguimiento",
  channels: ["WhatsApp", "Instagram", "Google Business"],
};

function initIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

window.addEventListener("load", () => {
  initIcons();
  backendStatus.textContent = isLocalPreview() ? "Modo demo local" : "Backend listo si Vercel esta configurado";
});

function isLocalPreview() {
  return window.location.protocol === "file:";
}

function collectFormData() {
  const data = new FormData(form);
  return {
    businessName: String(data.get("businessName") || "").trim(),
    industry: String(data.get("industry") || "").trim(),
    location: String(data.get("location") || "").trim(),
    audience: String(data.get("audience") || "").trim(),
    offer: String(data.get("offer") || "").trim(),
    painPoints: String(data.get("painPoints") || "").trim(),
    tone: String(data.get("tone") || "Profesional y claro").trim(),
    goal: String(data.get("goal") || "Conseguir mas clientes").trim(),
    channels: data.getAll("channels"),
  };
}

async function generateKit(payload) {
  if (isLocalPreview()) {
    return generateDemoKit(payload);
  }

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Backend unavailable");
    }

    return await response.json();
  } catch (error) {
    backendStatus.textContent = "Modo demo por ahora";
    return generateDemoKit(payload);
  }
}

function generateDemoKit(input) {
  const channels = input.channels.length ? input.channels.join(", ") : "WhatsApp e Instagram";
  const business = input.businessName || "Tu negocio";
  const audience = input.audience || "clientes locales que buscan una solucion confiable";
  const industry = input.industry || "servicios";
  const goal = input.goal || "conseguir mas clientes";

  return {
    mode: "demo",
    summary: `${business} puede posicionarse como una opcion clara para ${audience}. El primer enfoque debe ser ${goal.toLowerCase()} usando ${channels}.`,
    brand: {
      tagline: `${business}: atencion clara, resultados que se notan.`,
      positioning: `Marca local de ${industry.toLowerCase()} para personas que valoran rapidez, confianza y una experiencia bien organizada.`,
      voice: [
        `Tono ${input.tone.toLowerCase()}`,
        "Mensajes cortos con beneficio directo",
        "Pruebas sociales y llamadas a reservar",
      ],
      valueProps: [
        "Servicio explicado sin rodeos desde el primer contacto",
        "Proceso de reserva y seguimiento mas ordenado",
        "Experiencia consistente antes, durante y despues de la compra",
      ],
      colors: [
        { name: "Verde confianza", hex: "#146C5C" },
        { name: "Naranja accion", hex: "#D26B3D" },
        { name: "Azul orden", hex: "#345B9C" },
      ],
    },
    marketing: {
      seoTitle: `${business} | ${industry} en ${input.location || "tu ciudad"}`,
      keywords: [
        `${industry.toLowerCase()} cerca de mi`,
        `${business.toLowerCase()} ${input.location || "local"}`,
        `mejor ${industry.toLowerCase()} para ${audience}`,
      ],
      posts: [
        {
          title: "Antes y despues",
          copy: `Muestra un caso real y cierra con: "Agenda hoy por WhatsApp y recibe una recomendacion personalizada."`,
        },
        {
          title: "Oferta principal",
          copy: `Explica el paquete mas rentable de tu lista: ${shorten(input.offer, 120)}.`,
        },
        {
          title: "Confianza",
          copy: "Publica una reseña, una foto del proceso y una llamada a reservar esta semana.",
        },
      ],
      ad: `¿Buscas ${industry.toLowerCase()} confiable en ${input.location || "tu zona"}? En ${business} te atendemos rapido, con precios claros y seguimiento por ${channels}.`,
    },
    operations: {
      checklist: [
        "Crear respuesta rapida para nuevos clientes",
        "Registrar cada contacto con nombre, canal, servicio de interes y proxima accion",
        "Enviar seguimiento 24 horas despues de cada compra o cita",
        "Pedir reseña cuando el cliente confirma satisfaccion",
      ],
      scripts: [
        `Hola, gracias por escribir a ${business}. ¿Que servicio necesitas y para que dia te gustaria agendar?`,
        "Te comparto la opcion recomendada segun lo que buscas. Si te funciona, te aparto horario ahora.",
        "Gracias por visitarnos. ¿Todo quedo como esperabas? Tu reseña nos ayuda muchisimo.",
      ],
      policies: [
        "Confirmar citas con nombre, servicio, hora y metodo de pago",
        "Registrar cambios o cancelaciones en una hoja compartida",
        "Guardar preguntas frecuentes para mejorar el bot de atencion",
      ],
    },
    automations: [
      {
        name: "Captura de prospectos",
        level: "Basica",
        trigger: "Cliente llena formulario o envia mensaje",
        actions: ["Guardar contacto en Google Sheets", "Enviar respuesta por WhatsApp", "Crear tarea de seguimiento"],
        tools: ["Tally o Typeform", "Google Sheets", "Make o Zapier"],
        value: "Evita perder mensajes y permite medir cuantos prospectos llegan por semana.",
      },
      {
        name: "Seguimiento postventa",
        level: "Pro",
        trigger: "Venta marcada como completada",
        actions: ["Enviar agradecimiento", "Pedir reseña", "Ofrecer siguiente compra o cita"],
        tools: ["WhatsApp Business", "Gmail", "Google Business Profile"],
        value: "Convierte clientes nuevos en clientes recurrentes.",
      },
      {
        name: "Calendario de contenido",
        level: "Pro",
        trigger: "Cada lunes",
        actions: ["Generar 5 ideas", "Crear copys", "Registrar fechas de publicacion"],
        tools: ["OpenAI", "Google Sheets", "Meta Business Suite"],
        value: "Mantiene redes activas sin improvisar todos los dias.",
      },
    ],
    documents: [
      {
        title: "Bio para redes",
        body: `${business} ayuda a ${audience} con servicios de ${industry.toLowerCase()} claros, confiables y faciles de agendar. Escríbenos para recibir una recomendacion y disponibilidad.`,
      },
      {
        title: "Descripcion web",
        body: `${business} ofrece ${shorten(input.offer, 190)}. Trabajamos con un proceso simple: entendemos lo que necesitas, recomendamos la mejor opcion y damos seguimiento para que la experiencia sea consistente.`,
      },
      {
        title: "Cotizacion base",
        body: `Hola, gracias por considerar a ${business}. Segun lo que nos compartes, la opcion recomendada es: [servicio]. Incluye: [detalles]. Precio estimado: [precio]. Vigencia: 7 dias.`,
      },
    ],
  };
}

function shorten(value, maxLength) {
  if (!value) return "tu oferta principal";
  return value.length > maxLength ? `${value.slice(0, maxLength - 3)}...` : value;
}

function renderKit(kit) {
  latestKit = kit;
  emptyState.classList.add("is-hidden");
  results.classList.remove("is-hidden");
  resultSummary.textContent = kit.summary;

  panel("brand").innerHTML = `
    <div class="tagline">${escapeHtml(kit.brand.tagline)}</div>
    <div class="metric-row">
      ${kit.brand.valueProps.map((item) => `<div class="mini-card"><strong>Ventaja</strong><p>${escapeHtml(item)}</p></div>`).join("")}
    </div>
    <div class="content-block">
      <h3>Posicionamiento</h3>
      <p>${escapeHtml(kit.brand.positioning)}</p>
      <h3>Voz</h3>
      <ul>${kit.brand.voice.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </div>
    <div class="content-block">
      <h3>Paleta sugerida</h3>
      <div class="color-row">
        ${kit.brand.colors
          .map(
            (color) => `
            <div class="swatch">
              <span style="background:${escapeAttribute(color.hex)}"></span>
              <div><strong>${escapeHtml(color.name)}</strong><small>${escapeHtml(color.hex)}</small></div>
            </div>
          `,
          )
          .join("")}
      </div>
    </div>
  `;

  panel("marketing").innerHTML = `
    <div class="content-block">
      <h3>SEO</h3>
      <p><strong>${escapeHtml(kit.marketing.seoTitle)}</strong></p>
      <ul>${kit.marketing.keywords.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </div>
    <div class="content-block">
      <h3>Anuncio base</h3>
      <p>${escapeHtml(kit.marketing.ad)}</p>
    </div>
    <div class="metric-row">
      ${kit.marketing.posts
        .map((post) => `<div class="mini-card"><strong>${escapeHtml(post.title)}</strong><p>${escapeHtml(post.copy)}</p></div>`)
        .join("")}
    </div>
  `;

  panel("operations").innerHTML = `
    <div class="content-block">
      <h3>Checklist operativo</h3>
      <ol>${kit.operations.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
    </div>
    <div class="content-block">
      <h3>Respuestas rapidas</h3>
      <ul>${kit.operations.scripts.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </div>
    <div class="content-block">
      <h3>Politicas iniciales</h3>
      <ul>${kit.operations.policies.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </div>
  `;

  panel("automations").innerHTML = `
    <div class="automation-list">
      ${kit.automations
        .map(
          (automation) => `
          <div class="automation-item">
            <div class="automation-head">
              <h3>${escapeHtml(automation.name)}</h3>
              <span>${escapeHtml(automation.level)}</span>
            </div>
            <p><strong>Disparador:</strong> ${escapeHtml(automation.trigger)}</p>
            <ul>${automation.actions.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            <p><strong>Herramientas:</strong> ${escapeHtml(automation.tools.join(", "))}</p>
            <p>${escapeHtml(automation.value)}</p>
          </div>
        `,
        )
        .join("")}
    </div>
  `;

  panel("documents").innerHTML = `
    ${kit.documents
      .map(
        (doc) => `
        <div class="content-block">
          <h3>${escapeHtml(doc.title)}</h3>
          <p>${escapeHtml(doc.body)}</p>
        </div>
      `,
      )
      .join("")}
  `;

  initIcons();
}

function panel(name) {
  return document.querySelector(`[data-panel="${name}"]`);
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return String(value || "").replace(/[^#a-zA-Z0-9(),.%\s-]/g, "");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const payload = collectFormData();
  form.classList.add("loading");
  resultSummary.textContent = "Generando kit...";
  backendStatus.textContent = isLocalPreview() ? "Generando demo" : "Consultando IA";

  const kit = await generateKit(payload);
  renderKit(kit);

  backendStatus.textContent = kit.mode === "demo" ? "Modo demo generado" : "IA conectada";
  form.classList.remove("loading");
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("is-active"));
    document.querySelectorAll(".tab-panel").forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    panel(tab.dataset.tab).classList.add("is-active");
  });
});

loadExampleButton.addEventListener("click", () => {
  Object.entries(exampleBusiness).forEach(([key, value]) => {
    if (key === "channels") return;
    const field = form.elements[key];
    if (field) field.value = value;
  });

  Array.from(form.querySelectorAll('input[name="channels"]')).forEach((checkbox) => {
    checkbox.checked = exampleBusiness.channels.includes(checkbox.value);
  });
});

clearButton.addEventListener("click", () => {
  form.reset();
  latestKit = null;
  results.classList.add("is-hidden");
  emptyState.classList.remove("is-hidden");
  resultSummary.textContent = "Completa el formulario para generar el primer kit.";
  backendStatus.textContent = isLocalPreview() ? "Modo demo local" : "Backend listo si Vercel esta configurado";
});

exportButton.addEventListener("click", () => {
  if (!latestKit) return;
  const blob = new Blob([JSON.stringify(latestKit, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "kit-empresarial-ai.json";
  link.click();
  URL.revokeObjectURL(url);
});
