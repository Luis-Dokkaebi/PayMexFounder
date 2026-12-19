// Contenido editorial. Cada afirmación lleva su categoría de evidencia.
import type { Evidence, Pain, Source } from "./types";

export const CHECKED = "19 dic 2026";

export const EVIDENCE_LABEL: Readonly<Record<Evidence, string>> = {
  publico: "Hecho público verificado",
  fundador: "Información del fundador",
  hipotesis: "Hipótesis comercial",
  propuesta: "Propuesta / tesis",
  simulacion: "Simulación / demo",
};

export interface Claim {
  readonly text: string;
  readonly kind: Evidence;
  readonly src?: string; // etiqueta de fuente en SOURCES
}

export const COPY_CENTRAL =
  "Gerardo, no venimos a venderte otro chatbot. Venimos a proponerte una infraestructura que pueda convertirse en productos financieros y comerciales concretos. Kiilonova aporta el motor semántico y la orquestación de agentes; Pay Mex aporta operaciones reales de comercio internacional; y BitInvestment puede ser un socio de validación para las aplicaciones financieras. Primero medimos, luego cobramos y después escalamos. Sin vender humo: código, evidencia, clientes y números.";

export const THESIS_CENTRAL =
  "BitInvestment podría validar inteligencia financiera con Kiilonova y, a través de Pay Mex, extender esa infraestructura a operaciones de comercio internacional. Una misma base tecnológica puede servir a varios mercados, pero cada producto debe demostrar su propio cliente, precio, canal y economía unitaria.";

/* ---------------- BitInvestment y proyectos asociados ---------------- */

export interface Entity {
  readonly name: string;
  readonly what: Claim;
  readonly problem: Claim;
  readonly product: Claim;
  readonly customer: Claim;
  readonly revenue: Claim;
  readonly status: Claim;
  readonly questions: readonly string[];
}

export const ENTITIES: readonly Entity[] = [
  {
    name: "BitInvestment",
    what: {
      text: "El sitio oficial se presenta como “BitInvestment OU”, fondo de inversión basado en criptomonedas fundado en 2019, establecido en Estonia, España y México.",
      kind: "publico",
      src: "bitinvestment.io",
    },
    problem: {
      text: "Según su sitio: dar exposición y acceso al mercado de criptomonedas y derivados usando inteligencia artificial.",
      kind: "publico",
      src: "bitinvestment.io",
    },
    product: {
      text: "“BitInvestment Capital”: diversificación en criptomonedas de mayor capitalización, correlacionada con stablecoins; combina SPOT con FUTUROS.",
      kind: "publico",
      src: "bitinvestment.io",
    },
    customer: {
      text: "Inversionistas; el sitio indica inversión mínima de USD 100,000. Perfil de cliente real: no verificado públicamente; validar directamente con Gerardo.",
      kind: "publico",
      src: "bitinvestment.io",
    },
    revenue: {
      text: "El sitio declara comisión anual de 1.3% y comisión por rendimiento de 20%. AUM, rendimientos e ingresos: no verificados públicamente.",
      kind: "publico",
      src: "bitinvestment.io",
    },
    status: {
      text: "Autodeclarado en su sitio. Entidad legal, registro regulatorio por jurisdicción y licencias: no verificado públicamente; validar directamente con Gerardo.",
      kind: "hipotesis",
    },
    questions: [
      "¿Qué entidad legal opera cada producto y en qué jurisdicción está registrada?",
      "¿Qué supervisión regulatoria aplica en Estonia, España y México?",
      "¿Qué productos están hoy en producción?",
    ],
  },
  {
    name: "Blackbird Hedge Fund",
    what: {
      text: "Mencionado en bitinvestment.io como fondo de cobertura especializado en trading automatizado con IA en exchanges descentralizados (DEX).",
      kind: "publico",
      src: "bitinvestment.io",
    },
    problem: {
      text: "Según el sitio: trading HFT en DEX de Ethereum/Solana y estrategias DeFi (liquidación, arbitraje, MEV).",
      kind: "publico",
      src: "bitinvestment.io",
    },
    product: {
      text: "El sitio menciona rendimientos potenciales. No se reproducen aquí: no hay evidencia auditada.",
      kind: "hipotesis",
    },
    customer: { text: "No verificado públicamente; validar directamente con Gerardo.", kind: "hipotesis" },
    revenue: { text: "No documentado.", kind: "hipotesis" },
    status: {
      text: "No se confirmó que sea un vehículo de inversión activo. Homónimos: BlackBird Financial LP (EE.UU.) y Blackbird Labs (restaurantes) son entidades distintas sin relación encontrada.",
      kind: "hipotesis",
    },
    questions: ["¿Blackbird está operando o es un proyecto?", "¿Cuál es su estructura legal?", "¿Qué infraestructura de ejecución usa?"],
  },
  {
    name: "PayItNow",
    what: {
      text: "No se encontró fuente primaria que vincule PayItNow con BitInvestment o Gerardo. Existe “Pay It Now (PIN)”, empresa blockchain de Nueva Zelanda (payitnow.io): homónimo, relación no encontrada.",
      kind: "hipotesis",
      src: "payitnow.io",
    },
    problem: { text: "No verificable.", kind: "hipotesis" },
    product: { text: "No verificable.", kind: "hipotesis" },
    customer: { text: "No verificable.", kind: "hipotesis" },
    revenue: { text: "No documentado.", kind: "hipotesis" },
    status: { text: "No verificable. Validar directamente con Gerardo.", kind: "hipotesis" },
    questions: ["¿Qué es PayItNow y quién es su titular?", "¿Tiene APIs y permisos disponibles?", "¿Cuál es su estado: idea, prototipo o producción?"],
  },
];

/* ---------------- Gerardo ---------------- */

export const GERARDO: readonly Claim[] = [
  {
    text: "Un perfil público de LinkedIn de “Gerardo Martinez” lo presenta como Founding Partner en BitInvestment, firma de inversión con enfoque en IA (consultado vía buscador; LinkedIn no permitió abrirlo directamente).",
    kind: "publico",
    src: "LinkedIn (perfil público)",
  },
  {
    text: "El mismo perfil lista roles previos en QuantumX, ENO Token y Blockchain Academy México.",
    kind: "publico",
    src: "LinkedIn (perfil público)",
  },
  {
    text: "Territorio Blockchain lo anunció como “Co-fundador de QuantumX” en un meetup sobre Ley Fintech organizado por Hack por la Paz.",
    kind: "publico",
    src: "Territorio Blockchain",
  },
  {
    text: "Segundo apellido “Gil”, formación académica y años de experiencia: no verificados en fuente primaria. El perfil se autodescribe con amplia trayectoria; no se cuantifica aquí.",
    kind: "hipotesis",
  },
  {
    text: "Homónimos detectados: un Gerardo Martínez en Bitnomial (EE.UU.) y otro en O'Reilly Autopartes (Guadalajara). No se mezclan con este perfil.",
    kind: "publico",
  },
  {
    text: "Intereses inferidos (inferencia, no confirmación): IA aplicada a inversión, trading automatizado, blockchain y regulación fintech en México.",
    kind: "hipotesis",
  },
  {
    text: "Qué podría valorar de la alianza (hipótesis): infraestructura de agentes auditable, research más rápido, riesgo explicable y exposición a datos de economía real.",
    kind: "propuesta",
  },
];

/* ---------------- Kiilonova ---------------- */

export const KIILONOVA_STATUS: readonly { readonly k: string; readonly v: string }[] = [
  { k: "Rust", v: "production" },
  { k: "ROOT", v: "integrated" },
  { k: "Autoevolución", v: "recursive" },
  { k: "Evidencia", v: "internal" },
];

export const KIILONOVA_STACK: readonly { readonly name: string; readonly role: string; readonly state: string }[] = [
  { name: "Rust", role: "Servicios, concurrencia, ejecución y seguridad de memoria", state: "Declarado en producción" },
  { name: "C++ / ROOT (CERN)", role: "Análisis de datos, estadística y visualización científica. ROOT es un framework, no un lenguaje; Rust interopera vía interfaces o servicios probados", state: "Declarado integrado" },
  { name: "Python", role: "Investigación y prototipos", state: "Según caso" },
  { name: "Orquestación", role: "Agente principal, subagentes, evaluador y aprobación humana", state: "Declarado" },
  { name: "PLN · OCR · SQL · ML · grafos", role: "Interpretación de información empresarial", state: "Declarado" },
  { name: "H-POMDP · Recursive Meta-RL · restricciones estocásticas", role: "Líneas de investigación", state: "Experimental" },
  { name: "Gobernanza", role: "Evaluación, observabilidad, permisos, auditoría y control humano", state: "Declarado; ver tesis 22" },
];

export const AGENT_STEPS: readonly { readonly who: string; readonly does: string }[] = [
  { who: "Agente principal", does: "Interpreta la solicitud y define el plan" },
  { who: "Subagente de datos", does: "Recopila y normaliza fuentes con trazabilidad" },
  { who: "Subagente de análisis", does: "Ejecuta cálculos (ROOT/C++ o Rust)" },
  { who: "Evaluador", does: "Busca errores, sesgos y datos faltantes; propone correcciones" },
  { who: "Aprobación humana", does: "Revisa evidencia y aprueba o rechaza" },
  { who: "Registro", does: "Guarda evidencia, permisos, versión y rollback" },
];

/* ---------------- Pay Mex ---------------- */

export const PAYMEX_FLOW: readonly string[] = [
  "Sourcing",
  "Cotización",
  "Orden",
  "Pago",
  "Documentación",
  "Transporte",
  "Aduana",
  "Entrega",
  "Conciliación",
];

export type ModuleState = "Declarado en operación" | "Demo simulada" | "Concepto" | "Pendiente";

export const PAYMEX_MODULES: readonly { readonly name: string; readonly does: string; readonly state: ModuleState; readonly note: string }[] = [
  { name: "Pay Mex", does: "Sourcing, importación, distribución y comercio B2B", state: "Declarado en operación", note: "52 usuarios validados manualmente en entorno Pay Mex / Holtmont (fundador, no auditado)" },
  { name: "Pay Mex Safe", does: "Análisis de riesgo de importación, daños, retrasos y FX", state: "Demo simulada", note: "No es aseguradora ni póliza" },
  { name: "Pay Mex Bank", does: "Concepto de servicios financieros", state: "Concepto", note: "No es banco autorizado" },
  { name: "Pay Mex Solution", does: "Digitalización de pymes, datos, MDM y gobernanza", state: "Demo simulada", note: "Relacionado con demo Kiilonova Liverpool" },
  { name: "Trend Intelligence", does: "Tendencias de demanda y señales sociales", state: "Demo simulada", note: "Datos simulados" },
  { name: "FX Guardian", does: "Escenarios de divisas y coberturas", state: "Demo simulada", note: "No elimina el riesgo cambiario" },
  { name: "Global Sourcing", does: "Proveedores de China y Vietnam", state: "Concepto", note: "Comparador estructurado por construir" },
  { name: "Logistics / Customs Intelligence", does: "Coordinación logística y documental", state: "Concepto", note: "Revisión humana y agentes aduanales autorizados" },
  { name: "Distribution", does: "Red mexicana de distribución", state: "Pendiente", note: "Por validar" },
];

export const FOUNDER_FACTS: readonly Claim[] = [
  { text: "52 usuarios activos validados manualmente en Pay Mex / entorno Holtmont.", kind: "fundador" },
  {
    text: "Holtmont habría pagado USD 200,000 durante cinco meses por desarrollo de software dinámico a la medida. Es un servicio de desarrollo puntual: no es ARR, ni cliente pagador de Pay Mex, ni contrato transferible sin documentos de respaldo.",
    kind: "fundador",
  },
  {
    text: "Demostración Kiilonova Liverpool: atributos de catálogo y logística con escenarios SAP, Commerce Tools, PIM y OMS. Es demostración; no se afirma que Liverpool sea cliente.",
    kind: "fundador",
  },
];

/* ---------------- Dolores hipotéticos ---------------- */

export const PAIN_DISCLAIMER = "Hipótesis por validar con Gerardo; no afirmar que sea un problema actual de BitInvestment.";

export const PAINS: readonly Pain[] = [
  { id: 1, vertical: "trading", pain: "Datos fragmentados de mercado, noticias, research, brokers, custodios y fuentes internas", question: "¿Cuántas fuentes consolidan y cuánto tarda hacerlo?", solution: "Semantic Data Layer de Kiilonova, conectores y trazabilidad", test: "Consolidar 5 fuentes de prueba", metric: "Horas de consolidación por semana", risk: "Licencias y calidad de datos", evidenceNeeded: "Mapa de fuentes actual" },
  { id: 2, vertical: "trading", pain: "Tiempo elevado para investigar hipótesis", question: "¿Cuánto tarda hoy pasar de idea a experimento?", solution: "QuantBrain / Strategy Forge", test: "3 hipótesis reales en paralelo", metric: "Días por hipótesis", risk: "Desconfianza en resultados del agente", evidenceNeeded: "Línea base de tiempos" },
  { id: 3, vertical: "trading", pain: "Sobreajuste y sesgos de backtesting", question: "¿Qué estrategia falló en vivo tras un buen backtest?", solution: "Walk-forward, fuera de muestra, control de leakage, benchmark y revisión humana", test: "Auditar 3 backtests existentes", metric: "Sesgos detectados", risk: "Falsos negativos", evidenceNeeded: "Backtests de ejemplo" },
  { id: 4, vertical: "risk", pain: "Riesgo de mercado, liquidez, contraparte y concentración", question: "¿Qué riesgos se revisan manualmente?", solution: "RiskGuard con escenarios, límites y alertas explicables", test: "Piloto en sombra 30 días", metric: "% alertas útiles", risk: "Falsos positivos", evidenceNeeded: "Límites del comité" },
  { id: 5, vertical: "risk", pain: "Conciliación de operaciones y discrepancias", question: "¿Cuántas discrepancias hay al mes y cuánto tardan?", solution: "Agentes de conciliación y auditoría con evidencia", test: "Conciliar un mes histórico", metric: "Discrepancias resueltas / hora", risk: "Acceso a datos", evidenceNeeded: "Reporte de conciliación actual" },
  { id: 6, vertical: "crypto", pain: "Complejidad multichain y riesgo de ejecución", question: "¿En cuántas redes operan y cómo eligen ruta?", solution: "OnChain Intelligence / propuesta de integración PayItNow, sujeta a APIs, permisos y controles", test: "Comparador con datos públicos", metric: "Coste y riesgo por ruta", risk: "Riesgo de puentes", evidenceNeeded: "Confirmación de PayItNow" },
  { id: 7, vertical: "crypto", pain: "Riesgo de contraparte, fraude y compliance", question: "¿Cómo priorizan alertas de compliance?", solution: "Grafos y expedientes para revisión; no sustituye decisiones de cumplimiento ni asesoría legal", test: "Tipologías simuladas", metric: "Tiempo por expediente", risk: "Regulatorio", evidenceNeeded: "Proceso actual de compliance" },
  { id: 8, vertical: "trading", pain: "Costos de infraestructura y latencia", question: "¿Qué latencia y coste consideran aceptables?", solution: "Benchmarks de Rust, perfiles CPU/memoria, colas y pruebas de carga. Sin prometer HFT competitivo sin resultados medidos", test: "Benchmark end-to-end", metric: "Latencia p50/p99, coste por ejecución", risk: "Infraestructura del cliente", evidenceNeeded: "Métricas actuales" },
  { id: 9, vertical: "enterprise", pain: "Dependencia de procesos manuales", question: "¿Qué proceso manual cuesta más horas?", solution: "Enterprise Swarm con permisos, aprobaciones y rollback", test: "1 proceso supervisado", metric: "Horas ahorradas", risk: "Errores en acciones reales", evidenceNeeded: "Mapa de proceso" },
  { id: 10, vertical: "enterprise", pain: "Dificultad para convertir research en producto comercial", question: "¿Qué research interno podría venderse?", solution: "Módulos SaaS/API/licencias y pilotos con alcance claro", test: "1 módulo empaquetado", metric: "Interés de terceros", risk: "Conflicto con ventaja propietaria", evidenceNeeded: "Inventario de capacidades" },
  { id: 11, vertical: "payments", pain: "Exposición a divisas y flujos comerciales", question: "¿Tienen exposición cambiaria fuera de cripto?", solution: "Pay Mex FX Guardian y escenarios de cobertura", test: "Escenarios con flujos simulados", metric: "Sensibilidad de margen", risk: "No elimina el riesgo", evidenceNeeded: "Flujos por moneda" },
  { id: 12, vertical: "trade", pain: "Falta de datos de economía real", question: "¿Usarían señales de sourcing, precios, inventarios y logística?", solution: "Señales de Pay Mex con calidad y permisos documentados", test: "Dataset de prueba", metric: "Correlación con variables de interés (no causalidad)", risk: "Calidad y permisos de datos", evidenceNeeded: "Hipótesis de uso" },
];

/* ---------------- Capas ---------------- */

export const LAYERS: readonly { readonly name: string; readonly items: string }[] = [
  { name: "Capa 1 — BitInvestment / Financial Intelligence", items: "QuantBrain, RiskGuard, Strategy Forge, Portfolio Architect, OnChain Intelligence, Event Horizon y Derivatives Lab." },
  { name: "Capa 2 — Kiilonova / Shared Technology", items: "Rust runtime, ROOT/C++ analytics, motor semántico, agentes recursivos, gobernanza, trazabilidad y evaluación." },
  { name: "Capa 3 — Pay Mex / Real Economy", items: "Global Sourcing, Logistics, Customs, Distribution, Trend Intelligence, FX Guardian y Safe." },
];

/* ---------------- Roadmap 90 días ---------------- */

export interface RoadmapItem {
  readonly days: string;
  readonly title: string;
  readonly deliverables: readonly string[];
  readonly owner: string;
  readonly cost: string;
  readonly metric: string;
}

export const ROADMAP: readonly RoadmapItem[] = [
  { days: "Días 1–15", title: "Descubrimiento", deliverables: ["Sesión con Gerardo", "Acceso a datos de prueba", "Mapa de sistemas", "Permisos, métricas y criterios de éxito"], owner: "Kiilonova + BitInvestment", cost: "USD 8,000 (hipotético)", metric: "Criterios de éxito firmados" },
  { days: "Días 16–30", title: "Prototipo", deliverables: ["RiskGuard y QuantBrain con datos históricos o sintéticos etiquetados"], owner: "Kiilonova", cost: "USD 20,000 (hipotético)", metric: "Prototipo usable por el equipo" },
  { days: "Días 31–60", title: "Validación", deliverables: ["Pruebas fuera de muestra", "Benchmarks", "Explicabilidad", "Coste y seguridad", "Revisión por usuarios"], owner: "Kiilonova + usuarios", cost: "USD 25,000 (hipotético)", metric: "% alertas útiles · horas ahorradas" },
  { days: "Días 61–90", title: "Piloto controlado", deliverables: ["Informe de resultados", "Decisión go/no-go", "Presupuesto", "Términos comerciales"], owner: "Ambas partes", cost: "USD 15,000 (hipotético)", metric: "Decisión documentada" },
];

export const ROADMAP_RULE =
  "No se conectan cuentas reales ni se ejecutan operaciones financieras sin autorización formal, controles y revisión legal.";

/* ---------------- Data room ---------------- */

export const DATA_ROOM: readonly { readonly name: string; readonly state: "Disponible" | "Pendiente de incorporar"; readonly note: string }[] = [
  { name: "Arquitectura Kiilonova", state: "Pendiente de incorporar", note: "Diagrama y descripción técnica" },
  { name: "Demos", state: "Disponible", note: "Esta app y demos web Pay Mex con datos simulados" },
  { name: "Benchmarks Rust", state: "Pendiente de incorporar", note: "Latencia, CPU, memoria" },
  { name: "Contratos (Holtmont)", state: "Pendiente de incorporar", note: "Respaldo del pago declarado" },
  { name: "Propiedad intelectual", state: "Pendiente de incorporar", note: "Titularidad del código y marcas" },
  { name: "Seguridad", state: "Pendiente de incorporar", note: "Políticas, accesos, pruebas" },
  { name: "Métricas", state: "Pendiente de incorporar", note: "52 usuarios: registro de validación" },
  { name: "Documentación", state: "Pendiente de incorporar", note: "Manuales y API" },
];

/* ---------------- Preguntas de descubrimiento ---------------- */

export const DISCOVERY: readonly string[] = [
  "¿Qué productos están hoy en producción y cuáles siguen en desarrollo?",
  "¿Qué fuentes de datos y sistemas utilizan?",
  "¿Cuáles son los cuellos de botella más costosos?",
  "¿Qué tareas de research y riesgo siguen siendo manuales?",
  "¿Qué benchmarks de latencia, precisión y disponibilidad necesitan?",
  "¿Qué políticas de seguridad y compliance deben cumplirse?",
  "¿Qué integración sería más valiosa para un piloto de 90 días?",
  "¿Quién sería el usuario y quién aprobaría el presupuesto?",
  "¿Prefiere comprar licencia, contratar desarrollo, crear joint venture o invertir en una spinout?",
  "¿Qué derechos de IP y exclusividad serían aceptables?",
  "¿Qué evidencia necesitaría para invertir?",
];

/* ---------------- Glosario ---------------- */

export const GLOSSARY: readonly { readonly term: string; readonly def: string }[] = [
  { term: "MRR", def: "Ingreso recurrente mensual." },
  { term: "ARR", def: "Ingreso recurrente anualizado = MRR × 12." },
  { term: "CAC", def: "Coste comercial y de marketing atribuible / nuevos clientes adquiridos." },
  { term: "LTV", def: "Margen bruto esperado por cliente durante la relación." },
  { term: "LTV/CAC", def: "Relación entre valor de vida y coste de adquisición." },
  { term: "Churn", def: "Tasa de pérdida de clientes o ingresos." },
  { term: "Gross margin", def: "Ingresos menos costes directos de entrega, dividido entre ingresos." },
  { term: "Payback CAC", def: "Meses para recuperar el CAC mediante margen bruto." },
  { term: "PMF", def: "Evidencia repetida de que un segmento compra, usa y renueva porque el producto resuelve un problema relevante." },
  { term: "Product-Channel Fit", def: "Evidencia de que un canal consigue clientes adecuados, repetidamente y con economía viable." },
  { term: "NRR", def: "Retención neta de ingresos, incluyendo expansión y contracción." },
  { term: "Pilot-to-paid", def: "Porcentaje de pilotos que se convierten en contratos pagados." },
];

export const RANGES: readonly { readonly metric: string; readonly saas: string; readonly fin: string }[] = [
  { metric: "LTV/CAC", saas: "≥3×", fin: "≥3× considerando ciclos de 6–12 meses" },
  { metric: "Payback CAC", saas: "<12 meses", fin: "<18 meses (integración + compliance)" },
  { metric: "Gross margin", saas: "70–85%", fin: "60–75% con implementación" },
  { metric: "Churn mensual", saas: "<3%", fin: "<1.5%" },
  { metric: "NRR", saas: "≥100%", fin: "≥110%" },
  { metric: "Pilot-to-paid", saas: "≥30%", fin: "≥25%" },
];

/* ---------------- Alianza ---------------- */

export const OPTIONS: readonly { readonly name: string; readonly pros: string; readonly cons: string }[] = [
  { name: "Piloto pagado (recomendado)", pros: "Riesgo acotado, evidencia rápida, IP definida", cons: "Ingreso pequeño" },
  { name: "Licencia", pros: "Ingreso recurrente, sin dilución", cons: "Requiere producto maduro" },
  { name: "Joint venture", pros: "Incentivos alineados", cons: "Gobierno complejo" },
  { name: "Spinout", pros: "Foco por producto", cons: "Más estructura legal" },
  { name: "Inversión directa", pros: "Capital para construir", cons: "Valoración sin tracción es especulativa" },
  { name: "Acuerdo comercial", pros: "Simple", cons: "Menor compromiso" },
];

export const BUILD_VS: readonly { readonly path: string; readonly time: string; readonly cost: string; readonly control: string }[] = [
  { path: "Construir internamente", time: "Alto", cost: "Alto (equipo propio)", control: "Total" },
  { path: "Licenciar Kiilonova", time: "Bajo", cost: "Medio (licencia)", control: "Contractual" },
  { path: "Invertir en spinout", time: "Medio", cost: "Capital + gobierno", control: "Accionario" },
];

/* ---------------- Fuentes ---------------- */

export const SOURCES: readonly Source[] = [
  { label: "bitinvestment.io", url: "https://bitinvestment.io", kind: "publico", note: "Sitio oficial. Contenido autodeclarado; incluye marcadores [cite] sin enlace. No es auditoría.", checked: CHECKED },
  { label: "LinkedIn (perfil público)", url: "https://www.linkedin.com/in/gerardo-martinez-035a1711/", kind: "publico", note: "Título: Founding Partner en BitInvestment. Consultado vía buscador; LinkedIn bloqueó la lectura directa (HTTP 999).", checked: CHECKED },
  { label: "Territorio Blockchain", url: "https://territorioblockchain.com/meet-up-streaming-ley-fintech/", kind: "publico", note: "Anuncia a Gerardo Martínez como co-fundador de QuantumX en meetup sobre Ley Fintech.", checked: CHECKED },
  { label: "payitnow.io", url: "https://payitnow.io", kind: "publico", note: "Pay It Now (PIN), Nueva Zelanda. Homónimo; sin relación encontrada con BitInvestment.", checked: CHECKED },
  { label: "ROOT (CERN)", url: "https://root.cern", kind: "publico", note: "Framework de análisis de datos. CERN no avala ni participa en Kiilonova.", checked: CHECKED },
  { label: "Declaraciones del fundador", kind: "fundador", note: "Estado Kiilonova, 52 usuarios, pago Holtmont, demo Liverpool. No auditado." },
  { label: "Dolores de fondo", kind: "hipotesis", note: "12 hipótesis a validar en reunión confidencial." },
  { label: "22 tesis y precios", kind: "propuesta", note: "Tesis de venture building, no empresas constituidas." },
  { label: "Métricas, hitos y valoraciones", kind: "simulacion", note: "DEMO / NO SON RESULTADOS REALES." },
];

export const PENDING: readonly string[] = [
  "Entidad legal y registro regulatorio de BitInvestment por jurisdicción",
  "Estado real de Blackbird Hedge Fund",
  "Existencia, titularidad y APIs de PayItNow",
  "Segundo apellido, formación y años de experiencia de Gerardo",
  "Benchmarks independientes de Kiilonova",
  "Documentos de respaldo del pago Holtmont",
  "Registro de validación de los 52 usuarios",
];
