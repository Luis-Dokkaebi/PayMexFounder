/* PayMexFounder · Founder Milestone Map de PAY MEX × KIILONOVA (ONCHAIN COMMERCE OS).
 * Construye 20 demos, mapas de hitos 0–15, Investment Snapshot e Investor Journey a partir de site/startups.js.
 * No hay clientes, contratos, ingresos, AUM ni despliegues que mostrar: todo es HIPÓTESIS, SIMULACIÓN u OBJETIVO. */
(function () {
  "use strict";
  const ST = window.PMF_STARTUPS || [];
  const GRUPOS = { A: "PAY MEX · comercio y tesorería", B: "KIILONOVA · agentes y software", C: "Bitinvestment · infraestructura cuantitativa", D: "Onchain · activos digitales" };
  const HUBS = {
    I: ["Ingesta", "Ingesta", "Lectura y extracción; sandbox"],
    A: ["Análisis", "Análisis", "Cálculo y borrador; no ejecuta"],
    C: ["Control", "Control", "Veto y registro; no aprueba por el humano"],
  };
  const COLORS = ["#0d6e57", "#1f6feb", "#8f5cff"];
  const COORD = {
    "Ciudad de México": [19.4, -99.1], Monterrey: [25.7, -100.3], Guadalajara: [20.7, -103.3], Shenzhen: [22.5, 114.1], Shanghai: [31.2, 121.5],
    "Los Ángeles": [34.05, -118.2], Houston: [29.8, -95.4], Bogotá: [4.7, -74.1], "São Paulo": [-23.5, -46.6], Santiago: [-33.4, -70.7], Lima: [-12.0, -77.0],
    Miami: [25.8, -80.2], "Nueva York": [40.7, -74.0], Londres: [51.5, -0.1], Singapur: [1.35, 103.8], "Hong Kong": [22.3, 114.2], Madrid: [40.4, -3.7],
    Toronto: [43.7, -79.4], "Zúrich": [47.4, 8.5], "Dubái": [25.2, 55.3],
  };
  const usd = (v) => `USD ${Math.round(v).toLocaleString("en-US")}`;
  const nPara = (s, arr) => Math.ceil(arr / (s.precio * 12));

  /** Métricas base del escenario: MRR, utilidad bruta, payback y LTV con supuestos explícitos. */
  function base(s) {
    const mrr = s.sim * s.precio;
    const gp = s.precio * s.ue.margen;
    return { mrr, arr: mrr * 12, gp, payback: s.ue.cac / gp, ltv: gp / s.ue.churn, ltvcac: gp / s.ue.churn / s.ue.cac };
  }

  function escenarios(s) {
    const { cac, margen, churn } = s.ue;
    return {
      conservador: { cuentas: Math.max(1, Math.round(s.sim * 0.5)), arpa: Math.round(s.precio * 0.8), cac: Math.round(cac * 1.4), margen: +(margen - 0.07).toFixed(2), churn: +(churn * 1.6).toFixed(3) },
      base: { cuentas: s.sim, arpa: s.precio, cac, margen, churn },
      optimista: { cuentas: Math.round(s.sim * 1.6), arpa: Math.round(s.precio * 1.2), cac: Math.round(cac * 0.85), margen: +(margen + 0.04).toFixed(2), churn: +(churn * 0.6).toFixed(3) },
    };
  }

  /** Mapa del fundador: etapas 0–15 con la secuencia del documento, adaptadas a cada startup. */
  function etapas(s) {
    const u = `${usd(s.precio)}/mes por ${s.unidad}`;
    const c = s.canales;
    return [
      { n: 0, titulo: "Idea", estado: "En curso", evidencia: `Problema específico, cliente objetivo (${s.cliente}) e hipótesis de valor: ${s.valor}`, responsable: "Fundador", metrica: "Hipótesis confirmada o invalidada por el experimento", riesgo: "Enamorarse de la solución", accion: s.exp, deps: "Ninguna", plan: [`Experimento más barato: ${s.exp}`, "Registrar evidencia disponible hoy: ninguna verificada", "Criterio de invalidación definido antes de empezar"] },
      { n: 1, titulo: "Producto", estado: "En curso", evidencia: "Prototipo funcional y demo del teléfono (esta página); integraciones reales: ninguna, todas simuladas", responsable: "CTO", metrica: "Criterios de aceptación del MVP cumplidos por un usuario externo", riesgo: "Confundir demo con producto", accion: "Escribir criterios de aceptación del flujo principal", deps: "Etapa 0", plan: [`Flujo principal: ${s.ruta}`, `Límite operativo: ${s.limite}`, "Seguridad: permisos mínimos, bitácora, aprobación humana"] },
      { n: 2, titulo: "Distribución inicial", estado: "No iniciado", evidencia: "ICP, mensaje, costo, conversión, ciclo de venta y responsable por canal, medidos", responsable: "Fundador (ventas)", metrica: "Un canal con conversión medida", riesgo: "Asumir que un canal funciona sin medirlo", accion: `Arrancar canal 1: ${c[0]}`, deps: "Etapa 1", plan: c.map((x, k) => `Canal ${k + 1}: ${x} — ICP, mensaje, costo, conversión y ciclo por medir`) },
      { n: 3, titulo: "Primeros ingresos", estado: "No iniciado", evidencia: "Primer cliente pagador o piloto pagado, con documento (confidencial)", responsable: "Fundador", metrica: "Ingreso recurrente separado de implementación y servicios", riesgo: "Pilotos gratuitos eternos", accion: "Precio del piloto definido antes de iniciarlo", deps: "Etapa 2" },
      { n: 4, titulo: "USD 1K ARR", estado: "No iniciado", evidencia: "Facturas recurrentes que sumen USD 1,000 anualizados", responsable: "Fundador", metrica: `Fórmula: clientes × precio × 12. ${nPara(s, 1000)} cliente(s) × ${u} (objetivo ilustrativo)`, riesgo: "Mostrarlo como logro sin evidencia", accion: "Registrar cada factura en el KPI ledger", deps: "Etapa 3" },
      { n: 5, titulo: "Primera contratación", estado: "No iniciado", evidencia: "Cuello de botella medido que justifica la contratación", responsable: "CEO", metrica: `Función que desbloquea crecimiento: ${s.hire}`, riesgo: "Contratar antes de la necesidad", accion: "Definir el indicador que la dispara", deps: "Etapa 4" },
      { n: 6, titulo: "Fundraising", estado: "No iniciado", evidencia: "Uso de fondos, hitos que compra el capital, runway y escenarios base/conservador/adverso", responsable: "CEO", metrica: "Capital ligado a hitos; instrumento sujeto a revisión legal", riesgo: "Prometer rentabilidad o valuación", accion: "Data room con la evidencia de las etapas 0–5", deps: "Etapa 5" },
      { n: 7, titulo: "USD 10K ARR", estado: "No iniciado", evidencia: "Cohortes con churn y expansión observados", responsable: "CEO", metrica: `${nPara(s, 10000)} clientes × ${u}; churn supuesto ${(s.ue.churn * 100).toFixed(1)} %/mes (hipótesis)`, riesgo: "CAC y LTV como hechos sin cohortes", accion: "Medir CAC real por canal", deps: "Etapa 6" },
      { n: 8, titulo: "Ajuste product-market fit", estado: "No iniciado", evidencia: "Retención por cohortes, uso, activación, conversión piloto→contrato, renovaciones, entrevistas", responsable: "CEO + producto", metrica: s.metricas, riesgo: "Declarar PMF por demos, seguidores o pilotos gratuitos", accion: "Señales a favor y en contra en el mismo tablero", deps: "Etapa 7" },
      { n: 9, titulo: "Distribución repetible", estado: "No iniciado", evidencia: "Playbook comercial con CAC por canal y conversión por etapa", responsable: "Ventas", metrica: "Leads, oportunidades, pilotos, clientes y pagadores separados", riesgo: "Escalar un canal con economía negativa", accion: "Repetir solo los canales con payback sano", deps: "Etapa 8" },
      { n: 10, titulo: "USD 100K ARR", estado: "No iniciado", evidencia: "ARR contratado con churn, expansión, margen y concentración", responsable: "CEO + finanzas", metrica: `${nPara(s, 100000)} clientes × ${u} × 12 (objetivo); margen bruto supuesto ${Math.round(s.ue.margen * 100)} %`, riesgo: "Confundir GMV, volumen o ahorro con ingreso", accion: "Concentración por cliente < 20 % como regla", deps: "Etapa 9" },
      { n: 11, titulo: "El equipo crece", estado: "No iniciado", evidencia: "Organigrama por etapa y líneas de decisión", responsable: "CEO", metrica: "Plan de contratación ligado a ingresos y carga", riesgo: "Seguridad y cumplimiento como ocurrencia tardía", accion: "Dueño de seguridad, riesgo y auditoría nombrado", deps: "Etapa 10" },
      { n: 12, titulo: "Ingresos empresariales", estado: "No iniciado", evidencia: "Contratos enterprise con costo de servir por cliente", responsable: "Ventas enterprise", metrica: "ARR separado de ingresos no recurrentes", riesgo: "Personalización que destruye margen", accion: "Precio enterprise con implementación cobrada aparte", deps: "Etapa 11" },
      { n: 13, titulo: "Consejo y gobernanza", estado: "No iniciado", evidencia: "Consejo asesor o directivo constituido legalmente; aceptaciones formales", responsable: "CEO", metrica: "Gobierno de datos, seguridad, riesgo y auditoría", riesgo: "Mostrar personas que no han aceptado", accion: "Ningún nombre publicado sin aceptación escrita", deps: "Etapa 12" },
      { n: 14, titulo: "Más contrataciones", estado: "No iniciado", evidencia: "Cuellos de botella medidos por función", responsable: "CEO", metrica: "Productividad por empleado, burn y runway bajo control", riesgo: "Crecer el equipo más rápido que el ingreso", accion: "Metas por función antes de abrir vacantes", deps: "Etapa 13" },
      { n: 15, titulo: "Distribución escalable", estado: "No iniciado", evidencia: "Requisitos regulatorios y operativos por país; socios de distribución", responsable: "CEO + legal", metrica: `Mercados objetivo: ${s.mk.join(", ")}`, riesgo: s.reg, accion: "Criterios para entrar y salir de cada mercado", deps: "Etapa 14" },
    ];
  }

  function snapshot(s) {
    const b = base(s);
    return { type: "table", tagCol: 2, cols: ["Campo", "Valor", "Etiqueta"], rows: [
      ["ICP", s.cliente, "HIPÓTESIS"], ["Tamaño de mercado", "Por estimar bottom-up: cuentas objetivo × precio; sin fuente todavía", "HIPÓTESIS"],
      ["Problema y urgencia", s.valor, "HIPÓTESIS"], ["Producto y madurez", "Demo con datos simulados; sin integraciones reales", "HECHO"],
      ["Modelo de ingresos", s.modelo, "PROPUESTA"], ["Precio y unidad", `${usd(s.precio)}/mes por ${s.unidad}`, "HIPÓTESIS"],
      ["CAC por canal", `Por medir; supuesto ${usd(s.ue.cac)}`, "SIMULACIÓN"], ["LTV (utilidad bruta ÷ churn)", usd(b.ltv), "SIMULACIÓN"],
      ["LTV/CAC", `${b.ltvcac.toFixed(1)}×`, "SIMULACIÓN"], ["CAC payback", `${b.payback.toFixed(1)} meses`, "SIMULACIÓN"],
      ["ARR contratado", "USD 0", "HECHO"], ["ARR proyectado (base)", `${usd(b.arr)} = ${s.sim} × ${usd(s.precio)} × 12`, "SIMULACIÓN"],
      ["Churn de clientes", `${(s.ue.churn * 100).toFixed(1)} % mensual supuesto`, "SIMULACIÓN"], ["Retención por cohortes", "Sin cohortes", "HECHO"],
      ["Margen bruto", `${Math.round(s.ue.margen * 100)} % supuesto`, "SIMULACIÓN"], ["Burn y runway", "Por definir con modelo financiero", "HIPÓTESIS"],
      ["Pipeline", "0 oportunidades registradas", "HECHO"], ["Demo → piloto → contrato", "Por medir", "HIPÓTESIS"],
      ["Riesgo regulatorio", s.reg, "RIESGO"], ["Capital y uso", "Ligado a hitos de 90 días; monto por definir", "PROPUESTA"],
    ], nota: "SIMULACIÓN — NO SON RESULTADOS. Cada cifra muestra supuesto y fórmula; ARR contratado, proyectado y objetivo van separados." };
  }

  function journey(s) {
    return { type: "tags", items: [
      ["PROPUESTA", "Tesis de inversión", s.tag], ["CONTEXTO", "Problema", s.valor], ["PROPUESTA", "Solución", s.ruta],
      ["HIPÓTESIS", "Ventaja demostrable", "Aún no demostrada: evidencia esperada en etapas 2–4 del mapa."], ["HIPÓTESIS", "Mercado inicial", `${s.comprador} · ${s.mk.slice(0, 2).join(", ")}`],
      ["PROPUESTA", "Modelo comercial", s.modelo], ["HECHO", "Tracción", "Ninguna verificada. Esta página es una demo."],
      ["SIMULACIÓN", "Unit economics", `Base: ${s.sim} cuentas × ${usd(s.precio)}; ver pestaña Escenarios.`], ["PROPUESTA", "Uso de fondos", "Discovery, piloto, primer contrato y la contratación de la etapa 5."],
      ["RIESGO", "Riesgo principal", s.riesgo], ["HIPÓTESIS", "Salidas posibles", "Adquisición estratégica o crecimiento independiente; ninguna se promete."],
      ["RIESGO", "Pregunta difícil del comité", `¿Por qué un ${s.comprador.toLowerCase()} pagaría ${usd(s.precio)} al mes? Respuesta: aún no lo sabemos; el experimento de la etapa 0 lo responde.`],
    ] };
  }

  function scenario(s) {
    const p = s.ph;
    const hubs = ["I", "A", "C"].map((h) => ({ code: h === "I" ? "IN" : h === "A" ? "AN" : "CT", label: HUBS[h][0], owner: HUBS[h][1],
      agents: s.agentes.filter((a) => a[5] === h).map(([c, rol, mis, sal, t]) => [c, rol, mis, sal, t, HUBS[h][2]]) })).filter((h) => h.agents.length);
    return {
      id: s.id, nombre: s.nombre, cat: GRUPOS[s.g].split(" · ")[0],
      master: { code: "KNV", label: "Orquestador KIILONOVA" }, validador: "Validador independiente",
      operacion: s.op,
      segregacion: { titulo: "Límites de la demo", filas: [["Datos", "Sintéticos, marcados"], ["Agentes", "Sandbox por defecto"], ["Nunca", s.limite]] },
      hubs, externos: [], ruta: s.ruta, gate: s.gate, cierre: s.cierre,
      phone: {
        app: s.nombre, lugar: GRUPOS[s.g].split(" · ")[1], titulo: p.titulo, ref: p.ref, monto: p.monto, cta: "Empezar demo",
        home: { saldoLabel: p.saldoLabel, saldo: p.saldo, pill: "DEMO CON DATOS SIMULADOS", alertas: s.agentes.filter((a) => a[4] === "RIESGO").length, chips: p.chips.concat(["Evidencia", "Aprobar"]),
          cards: p.cards.map((c, k) => c.concat(COLORS[k])) },
        nav: ["Inicio", p.chips[0], p.chips[1], "Aprobar"],
        docs: s.agentes.map((a) => [a[6], a[0]]),
        fin: { titulo: p.fin[0], texto: p.fin[1], kpiLabel: p.fin[2], kpi: p.fin[3] },
      },
      metrics: s.kpis, h2: s.h2, lead: s.lead,
    };
  }

  function bloques(s) {
    const mercados = s.mk.map((m, k) => [m, COORD[m], k < 2 ? 1 : 0]);
    return [{
      id: `startup-${s.id}`, kicker: `Startup ${s.id} · ${GRUPOS[s.g]}`, titulo: s.nombre, lead: s.tag, type: "tabs",
      tabs: [
        ["Founder Milestone Map", { type: "founder", etapas: etapas(s) }],
        ["Investment Snapshot", snapshot(s)],
        ["Investor Journey", journey(s)],
        ["Escenarios", { type: "econ", escenarios: escenarios(s), nota: `SIMULACIÓN — NO SON RESULTADOS. Supuestos base: ${s.sim} cuentas × ${usd(s.precio)}/mes, CAC ${usd(s.ue.cac)}, margen ${Math.round(s.ue.margen * 100)} %, churn ${(s.ue.churn * 100).toFixed(1)} %/mes. Edita cualquier campo: la tabla de sensibilidad muestra CAC +30 %, cancelación ×1.5, conversión −30 % y ciclo de venta +50 %.` }],
        ["Mercados", { type: "geo", mercados, nota: "Solo mercados investigados u objetivo. No hay contactos, prospectos, pilotos ni clientes que mostrar; un prospecto nunca se presenta como cliente." }],
        ["Ingresos", { type: "table", cols: ["Línea", "Quién paga", "Qué recibe", "Precio", "Costo de servir", "Evidencia que falta"], rows: [
          [s.modelo, s.comprador, s.valor, `${usd(s.precio)}/mes por ${s.unidad} (hipótesis)`, `${Math.round((1 - s.ue.margen) * 100)} % del ingreso (supuesto)`, "Disposición a pagar y piloto pagado"],
          ["Implementación e integración", s.comprador, "Puesta en marcha y conectores", "Cotización por proyecto", "Horas de ingeniería", "Separarla del ARR"],
        ], nota: `Requisitos regulatorios: ${s.reg}.` }],
        ["90 días", { type: "timeline", items: [
          ["Días 1–15", "Auditoría, entrevistas e ICP", `Definir ICP (${s.comprador}); ${s.exp}.`],
          ["Días 16–30", "Prototipo e instrumentación", "Flujo principal con datos sintéticos, métricas de uso y pruebas con usuarios."],
          ["Días 31–45", "Piloto controlado", "Piloto con alcance, seguridad y validación del flujo."],
          ["Días 46–60", "Oferta y canales", `Pricing (${usd(s.precio)}/mes como hipótesis) y experimentos en: ${s.canales.slice(0, 2).join(" y ")}.`],
          ["Días 61–75", "Pilotos pagados", "Conversión a pilotos pagados y primera medición de economía unitaria."],
          ["Días 76–90", "Decisión", "Continuar, pivotar o cerrar con evidencia.", s.riesgo],
        ] }],
      ],
    }];
  }

  const S = ST.map((s) => ({ s, sc: scenario(s) }));
  const todos = ST.flatMap((s) => s.mk.map((m, k) => [m, k < 2 ? 1 : 0]));
  const consolidado = Object.entries(todos.reduce((acc, [m, e]) => ({ ...acc, [m]: Math.max(acc[m] ?? 0, e) }), {})).filter(([m]) => m !== "Ciudad de México").map(([m, e]) => [m, COORD[m], e]);

  window.PAYMEX_SITE = {
    repo: "PayMexFounder", rama: "claude/relaxed-newton-chx8zk", hoja: "Hoja 1",
    titulo: "PAY MEX × KIILONOVA", subtitulo: "Founder Milestone Map · 20 startups",
    escenarioLabel: "Startup",
    aviso: "DEMO CON DATOS SIMULADOS.",
    avisoSub: "Ninguna conexión real a bancos, blockchains, exchanges, ERPs ni proveedores. El mapa muestra el trabajo que falta, no logros.",
    nav: [["consola", "Consola"], ["producto", "Producto"], ["tesis", "Tesis"], ["portafolio", "20 startups"], ["priorizacion", "Priorización"], ["comparador", "Escenarios"], ["mercados", "Mercados"], ["informe", "Informe"], ["hoja2", "Hoja 2"]],
    deploy: "Despliegue: Vercel, proyecto paymexfounder (estático)",
    disclaimer: "Datos sintéticos. Ninguna llamada a bancos, blockchains, exchanges, ERPs ni proveedores. Nada aquí es un cliente, un ingreso, un contrato ni un despliegue.",
    limites: "No ejecuta pagos, órdenes, custodia ni acciones reguladas. PAY MEX no es banco, aseguradora, custodio ni intermediario regulado; los servicios regulados se ejecutan mediante entidades autorizadas.",
    scenarios: S.map((x) => x.sc),
    porEscenario: (sc) => bloques(ST.find((s) => s.id === sc.id)),
    tesis: {
      kicker: "Carta a los fondos de venture capital de México",
      h2: "No tenemos veinte compañías. Tenemos un método para descubrir cuál merece existir.",
      bloques: [
        ["", [
          "La historia fácil sería decirles que tenemos veinte ideas y muchos agentes. Es la historia equivocada. Ningún fondo serio invierte en una lista de ideas, y ningún fundador serio debería pedirlo.",
          "La historia correcta es más aburrida y más difícil: tenemos problemas concretos, productos especializados, una arquitectura compartida y un mapa que muestra, etapa por etapa, el trabajo que todavía falta. Ese mapa no decora una presentación. Es la herramienta con la que decidimos qué sigue y con la que ustedes pueden auditarnos.",
        ]],
        ["La distribución no es la última línea del roadmap", [
          "Cada startup de esta página tiene cuatro canales posibles y ninguno medido. Eso es lo que hay. Un producto no gana por tener más funciones; gana porque resuelve algo urgente, alguien paga, el cliente regresa y el canal permite repetir la venta con economía sana. Si un canal no se mide, no existe.",
        ]],
        ["Lo que sí construimos", [
          "Una sola plataforma —KIILONOVA— que ingiere, entiende, orquesta, valida y audita, y veinte superficies que la ponen frente a compradores distintos. Los agentes trabajan en sandbox, no mueven fondos ni aprueban pagos, y cada acción guarda identidad, permiso, fuente y forma de revertirla.",
        ]],
        ["La verdad incómoda", [
          "Hoy no hay clientes, contratos, ingresos, AUM ni licencias. Varias de estas veinte se van a fusionar —FX Shield con FX Intelligence, Agentic Commerce con Trade Intelligence— y otras se van a pausar. Lo decimos en la página, no en la diligencia.",
        ]],
        ["Qué compraría su capital", [
          "Noventa días de una sola fase: Trade Intelligence y Document Intelligence frente a importadores medianos, con Treasury Orchestration como expansión natural. Hitos concretos: experimento de etapa 0 resuelto, piloto pagado, primeros USD 1,000 de ARR reales. Si no llegan, lo sabrán al mismo tiempo que nosotros.",
        ]],
      ],
      firma: "— Equipo fundador de PAY MEX × KIILONOVA. Cada hito necesita evidencia, cada cifra procedencia, cada agente permisos.",
    },
    globales: [
      { id: "portafolio", kicker: "B · Portfolio", titulo: "Las 20 startups, un comprador cada una", type: "table",
        cols: ["#", "Startup", "Grupo", "Comprador", "Precio hipotético", "Métricas que importan"],
        rows: ST.map((s) => [s.id, s.nombre, GRUPOS[s.g], s.comprador, `${usd(s.precio)}/mes por ${s.unidad}`, s.metricas]),
        nota: "Tesis de producto, no sociedades constituidas. Precios: hipótesis para modelar." },
      { id: "priorizacion", kicker: "C · Panel de priorización", titulo: "Qué lanzar primero, qué pausar y por qué", type: "scorecard",
        criterios: ["Urgencia del problema", "Facilidad de distribución", "Margen", "Regulación (5 = bajo riesgo)", "Implementación (5 = rápida)"],
        filas: ST.map((s) => [`${s.id} · ${s.nombre}`, s.sc]),
        nota: "HIPÓTESIS sin datos de clientes. Evidencia de demanda = 0 en las 20, por eso no se incluye como criterio: el experimento de etapa 0 de cada una la produce." },
      { id: "comparador", kicker: "E · Comparador de escenarios", titulo: "Fase 1 combinada: Trade + Document Intelligence", type: "econ",
        escenarios: {
          conservador: { cuentas: 8, arpa: 600, cac: 2800, margen: 0.7, churn: 0.04 },
          base: { cuentas: 20, arpa: 750, cac: 2000, margen: 0.76, churn: 0.025 },
          optimista: { cuentas: 35, arpa: 900, cac: 1600, margen: 0.8, churn: 0.015 },
        }, nota: "SIMULACIÓN — NO SON RESULTADOS. Paquete hipotético de 01 + 04 para importadores medianos. Ningún valor es observado." },
      { id: "mercados", kicker: "F · Mapa consolidado de mercados", titulo: "Mercados investigados y objetivo de las 20 startups", type: "geo", mercados: consolidado,
        nota: "Clasificación honesta: solo mercado investigado u objetivo. Contacto, prospecto, oportunidad, piloto y cliente pagador = 0." },
      { id: "maestro", kicker: "G · Roadmap maestro del fundador", titulo: "Un portafolio por fases, no veinte lanzamientos", type: "timeline",
        items: [
          ["Fase 1 · 0–90 días", "Comercio y documentos", "01 Trade Intelligence + 04 Document Intelligence. 06 Agent Orchestration como plataforma interna, no como producto."],
          ["Fase 2 · 3–9 meses", "Tesorería y contratos", "02 Treasury Orchestration, 03 FX Intelligence y 10 Contract & Compliance si la fase 1 produce clientes que las pidan."],
          ["Fase 3 · 9–18 meses", "Datos y procesos", "07 Data Quality, 08 Process Intelligence, 09 Dynamic Workflow según demanda."],
          ["Fase 4 · con partners", "Onchain y pagos", "05, 16 y 19 solo con proveedor autorizado y dictamen legal.", "Regulación por jurisdicción."],
          ["Interno primero", "Bitinvestment", "11, 12, 14 como herramientas internas; venta a terceros solo con conflicto de interés documentado."],
          ["Pausa", "Sin comprador claro aún", "13 GPU Monte Carlo y 17 Tokenization Ops. 15 se fusiona con 03 y 20 con 01 si el comprador coincide."],
        ] },
      { id: "dataroom", kicker: "D · Data room para venture capital", titulo: "Lo que debería poder revisar un fondo", type: "tags",
        items: [
          ["PROPUESTA", "Evidencia por etapa", "Lo registrado en el mapa del fundador, con enlaces verificables."],
          ["PROPUESTA", "KPI ledger", "Cada métrica con fuente, fecha y fórmula; ARR contratado ≠ proyectado ≠ objetivo."],
          ["PROPUESTA", "Modelo financiero", "Conservador, base y optimista con sensibilidad."],
          ["PROPUESTA", "Estructura legal", "PAY MEX, KIILONOVA y Bitinvestment: propiedad intelectual, licencias y uso de datos."],
          ["PROPUESTA", "Seguridad", "Threat model, permisos de agentes, gestión de secretos, auditoría."],
          ["PROPUESTA", "Regulación", "Matriz por país y fecha con asesoría local."],
        ] },
      { id: "informe", kicker: "H · Informe ejecutivo", titulo: "Qué lanzar primero, qué pausar y por qué", type: "cards",
        items: [
          ["Lanzar primero", "Trade Intelligence + Document Intelligence: dolor frecuente, comprador claro, sin licencia financiera, reusa toda la plataforma.", "PROPUESTA"],
          ["Siguiente", "Treasury Orchestration y FX Intelligence: mismo cliente, más presupuesto, venta a CFO.", "PROPUESTA"],
          ["Pausar", "GPU Monte Carlo y Tokenization Ops: sin comprador validado y con riesgo regulatorio o de margen.", "RIESGO"],
          ["Fusionar si se confirma", "FX Shield → FX Intelligence; Agentic Commerce → Trade Intelligence.", "HIPÓTESIS"],
          ["Bitinvestment", "Herramientas internas primero. Sin AUM, mandato, rendimiento ni autorización asumidos.", "HECHO"],
          ["Estado real de despliegue", "Sitio estático en Vercel con demo simulada; ninguna integración productiva.", "HECHO"],
        ] },
    ],
  };
})();
