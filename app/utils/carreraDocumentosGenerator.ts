import type { AreaAcademica, Carrera, ColorTemaUnmsm, CursoMalla, FacultadUnmsm } from "@/app/types/portal";

interface PaletaDocumento {
  dark: string;
  primary: string;
  accent: string;
  softBg: string;
  softBorder: string;
  softText: string;
  gradient: string;
}

const PALETAS: Record<ColorTemaUnmsm, PaletaDocumento> = {
  blue: {
    dark: "#001833",
    primary: "#002855",
    accent: "#0284c7",
    softBg: "#eff6ff",
    softBorder: "#bfdbfe",
    softText: "#1e40af",
    gradient: "linear-gradient(135deg, #001833 0%, #002855 55%, #0369a1 100%)",
  },
  indigo: {
    dark: "#141136",
    primary: "#312e81",
    accent: "#4f46e5",
    softBg: "#eef2ff",
    softBorder: "#c7d2fe",
    softText: "#3730a3",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #4338ca 100%)",
  },
  red: {
    dark: "#3b070c",
    primary: "#8B1515",
    accent: "#dc2626",
    softBg: "#fef2f2",
    softBorder: "#fecaca",
    softText: "#991b1b",
    gradient: "linear-gradient(135deg, #2b070c 0%, #7f1d1d 55%, #b91c1c 100%)",
  },
  orange: {
    dark: "#3b1506",
    primary: "#9a3412",
    accent: "#ea580c",
    softBg: "#fff7ed",
    softBorder: "#fed7aa",
    softText: "#9a3412",
    gradient: "linear-gradient(135deg, #2c1005 0%, #9a3412 55%, #d97706 100%)",
  },
  emerald: {
    dark: "#022c22",
    primary: "#065f46",
    accent: "#10b981",
    softBg: "#ecfdf5",
    softBorder: "#a7f3d0",
    softText: "#065f46",
    gradient: "linear-gradient(135deg, #022c22 0%, #065f46 55%, #059669 100%)",
  },
  teal: {
    dark: "#042f2e",
    primary: "#115e59",
    accent: "#0d9488",
    softBg: "#f0fdfa",
    softBorder: "#99f6e4",
    softText: "#115e59",
    gradient: "linear-gradient(135deg, #042f2e 0%, #115e59 55%, #0d9488 100%)",
  },
  purple: {
    dark: "#2e1065",
    primary: "#5b21b6",
    accent: "#7c3aed",
    softBg: "#f5f3ff",
    softBorder: "#ddd6fe",
    softText: "#5b21b6",
    gradient: "linear-gradient(135deg, #1e0a42 0%, #4c1d95 55%, #7c3aed 100%)",
  },
};

function escapeHtml(texto?: string | number | null): string {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function obtenerPaleta(color?: ColorTemaUnmsm): PaletaDocumento {
  if (color && PALETAS[color]) return PALETAS[color];
  return PALETAS.blue;
}

function urlSeguraParaImg(url?: string): string {
  const limpia = (url || "").trim();
  if (/^https?:\/\//i.test(limpia) || limpia.startsWith("/") || limpia.startsWith("data:image/")) {
    return escapeHtml(limpia);
  }
  return "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80";
}

function resumenCursosPorCiclo(cursos: CursoMalla[], ciclo: number): {
  obligatorios: CursoMalla[];
  electivos: CursoMalla[];
  creditosOblig: number;
} {
  const delCiclo = cursos.filter((c) => c.ciclo === ciclo);
  const obligatorios = delCiclo.filter((c) => c.tipo_curso !== "E");
  const electivos = delCiclo.filter((c) => c.tipo_curso === "E");
  const creditosOblig = obligatorios.reduce((acc, c) => acc + c.creditos, 0);
  return { obligatorios, electivos, creditosOblig };
}

/**
 * Genera un Tríptico Oficial A4 Doble Cara (297mm × 210mm, 6 paneles)
 * sincronizado en tiempo real con los datos editables del CMS y la malla curricular.
 */
export function generarHtmlTripticoOficial(params: {
  carrera: Carrera;
  cursos: CursoMalla[];
  facultad?: FacultadUnmsm;
  area?: AreaAcademica;
  originUrl?: string;
}): string {
  const { carrera, cursos, facultad, area, originUrl = "" } = params;
  const pal = obtenerPaleta(carrera.color_tema);
  const nombreFacultad = facultad?.nombre || "Universidad Nacional Mayor de San Marcos";
  const codigoFacultad = facultad?.codigo || "UNMSM";
  const nombreArea = area ? `Área ${area.letra} • ${area.nombre_corto}` : "Pregrado UNMSM";
  const escudoSrc = `${originUrl}/unmsm-escudo.svg`;
  const pilares = (carrera.pilares_bento && carrera.pilares_bento.length > 0
    ? carrera.pilares_bento
    : ["Formación Científica", "Especialización Profesional", "Investigación Aplicada"]
  ).slice(0, 4);

  const obligatoriosTotales = cursos.filter((c) => c.tipo_curso !== "E");
  const electivosTotales = cursos.filter((c) => c.tipo_curso === "E");
  const creditosCalculados = obligatoriosTotales.reduce((acc, c) => acc + c.creditos, 0);
  const creditosMostrar = carrera.creditos_bento || Math.round(creditosCalculados) || 210;

  const renderColumnaCiclos = (ciclos: number[]) =>
    ciclos
      .map((numCiclo) => {
        const { obligatorios, electivos, creditosOblig } = resumenCursosPorCiclo(cursos, numCiclo);
        const listaMostrar = obligatorios.slice(0, 8);
        const extraElectivos =
          electivos.length > 0
            ? `<div class="course-row electivo-note"><span class="code">+${electivos.length}E</span><span class="cname">Electivos disponibles (${electivos
                .slice(0, 2)
                .map((e) => escapeHtml(e.nombre_curso))
                .join(", ")}${electivos.length > 2 ? "..." : ""})</span></div>`
            : "";
        const itemsHtml =
          listaMostrar.length > 0
            ? listaMostrar
                .map(
                  (c) => `
                <div class="course-row">
                  <span class="code">${escapeHtml(c.codigo)}</span>
                  <span class="cname">${escapeHtml(c.nombre_curso)}</span>
                  <span class="cred">${c.creditos.toFixed(0)}c</span>
                </div>`
                )
                .join("") + extraElectivos
            : `<div class="course-empty">Plan curricular oficial en actualización en el CMS institucional.</div>`;

        return `
          <div class="cycle-box">
            <div class="cycle-head">
              <strong>CICLO ${numCiclo}</strong>
              <span>${obligatorios.length > 0 ? `${creditosOblig.toFixed(0)} cr.` : "Plan Vigente"}</span>
            </div>
            <div class="cycle-body">${itemsHtml}</div>
          </div>`;
      })
      .join("");

  const nombreEsc = escapeHtml(carrera.nombre);
  const codigoEsc = escapeHtml(carrera.codigo_escuela || "UNMSM");
  const subtituloEsc = escapeHtml(carrera.subtitulo_bento || "Escuela Profesional Oficial • UNMSM");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tríptico Oficial — ${nombreEsc} | ${escapeHtml(nombreFacultad)} UNMSM</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    @page { size: 297mm 210mm; margin: 0; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: #0b1320;
      color: #0f172a;
      padding: 64px 12px 40px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 28px;
    }
    .toolbar-no-print {
      position: fixed; top: 0; left: 0; right: 0; height: 54px;
      background: rgba(7, 25, 51, 0.96); backdrop-filter: blur(10px);
      border-bottom: 2px solid ${pal.accent};
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 24px; z-index: 9999; color: #ffffff;
      box-shadow: 0 4px 20px rgba(0,0,0,0.45);
    }
    .toolbar-title { font-size: 13px; font-weight: 800; display: flex; align-items: center; gap: 10px; }
    .toolbar-badge { background: ${pal.accent}; color: #fff; font-size: 11px; padding: 3px 9px; border-radius: 999px; font-family: 'JetBrains Mono', monospace; }
    .toolbar-btn {
      background: ${pal.gradient}; color: #fff; border: 1px solid rgba(255,255,255,0.25);
      padding: 8px 18px; border-radius: 10px; font-size: 12px; font-weight: 800;
      cursor: pointer; display: flex; align-items: center; gap: 8px;
    }
    .sheet {
      width: 297mm; height: 210mm; position: relative; overflow: hidden;
      display: grid; grid-template-columns: 99mm 99mm 99mm;
      background: #ffffff; page-break-after: always; break-after: page;
      box-shadow: 0 20px 50px rgba(0,0,0,0.55); border-radius: 4px;
    }
    .fold-line-1, .fold-line-2 {
      position: absolute; top: 0; bottom: 0; width: 0;
      border-right: 1px dashed rgba(148,163,184,0.35); z-index: 50; pointer-events: none;
    }
    .fold-line-1 { left: 99mm; }
    .fold-line-2 { left: 198mm; }

    /* PANEL 1 EXTERNO: SOLAPA */
    .ext-col-1 {
      background: radial-gradient(#cbd5e1 0.7px, transparent 0.7px) 0 0 / 13px 13px, linear-gradient(180deg, #fff 0%, #f8fafc 100%);
      padding: 9mm 7.5mm 8mm 8mm;
      display: flex; flex-direction: column; justify-content: space-between; position: relative;
    }
    .ext-col-1::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3.5mm; background: ${pal.gradient}; }
    .sec-tag { font-size: 7.5pt; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: ${pal.accent}; margin-bottom: 1.5mm; }
    .sec-h { font-size: 13pt; font-weight: 900; color: ${pal.dark}; line-height: 1.15; margin-bottom: 3mm; }
    .sec-p { font-size: 8.2pt; line-height: 1.45; color: #334155; text-align: justify; }
    .pillars { display: flex; flex-direction: column; gap: 2.5mm; margin-top: 2mm; }
    .pillar-card {
      background: #fff; border: 1px solid ${pal.softBorder}; border-left: 3.5px solid ${pal.accent};
      border-radius: 6px; padding: 2.4mm 3mm; display: flex; align-items: center; gap: 2.5mm;
      box-shadow: 0 1px 3px rgba(15,23,42,0.05);
    }
    .pillar-num {
      width: 5.5mm; height: 5.5mm; border-radius: 50%; background: ${pal.primary}; color: #fff;
      font-size: 7.5pt; font-weight: 900; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .pillar-title { font-size: 8.4pt; font-weight: 800; color: #0f172a; }
    .vision-box {
      background: ${pal.softBg}; border: 1px solid ${pal.softBorder}; border-radius: 8px; padding: 3.2mm;
    }
    .vision-box h4 { font-size: 8pt; font-weight: 900; text-transform: uppercase; color: ${pal.softText}; margin-bottom: 1mm; }
    .vision-box p { font-size: 7.8pt; line-height: 1.4; color: #1e293b; }

    /* PANEL 2 EXTERNO: CONTRAPORTADA */
    .ext-col-2 {
      background: #f8fafc; padding: 9mm 7.5mm 8mm 7.5mm;
      display: flex; flex-direction: column; justify-content: space-between; position: relative;
      border-left: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0;
    }
    .ext-col-2::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3.5mm; background: #002855; }
    .brand-mini { display: flex; align-items: center; gap: 3mm; padding-bottom: 3mm; border-bottom: 1.5px solid #e2e8f0; }
    .brand-mini img { width: 11mm; height: 11mm; object-fit: contain; }
    .brand-mini .u { font-size: 7pt; font-weight: 800; color: #8B1515; text-transform: uppercase; letter-spacing: 0.5px; }
    .brand-mini .f { font-size: 9pt; font-weight: 900; color: #002855; line-height: 1.15; }
    .info-card-dark {
      background: ${pal.gradient}; color: #fff; border-radius: 10px; padding: 4mm;
      display: flex; flex-direction: column; gap: 2.5mm;
    }
    .info-row { border-bottom: 1px solid rgba(255,255,255,0.16); padding-bottom: 2mm; }
    .info-row:last-child { border-bottom: none; padding-bottom: 0; }
    .info-row .lbl { font-size: 6.8pt; text-transform: uppercase; letter-spacing: 0.8px; color: #fde68a; font-weight: 700; display: block; }
    .info-row .val { font-size: 8.8pt; font-weight: 800; color: #ffffff; }
    .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5mm; }
    .stat-tile { background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 2.8mm; text-align: center; }
    .stat-tile strong { display: block; font-size: 13pt; font-weight: 900; color: ${pal.primary}; font-family: 'JetBrains Mono', monospace; }
    .stat-tile span { font-size: 7pt; font-weight: 700; color: #475569; text-transform: uppercase; }
    .contact-footer {
      background: #002855; color: #e2e8f0; border-radius: 8px; padding: 3.5mm; font-size: 7.4pt; line-height: 1.45;
      border-bottom: 3px solid #f59e0b;
    }
    .contact-footer strong { color: #ffffff; display: block; font-size: 8pt; margin-bottom: 1mm; }

    /* PANEL 3 EXTERNO: PORTADA */
    .ext-col-3 {
      position: relative; background: ${pal.dark}; color: #ffffff; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between; padding: 9mm 8mm 8mm 8mm;
    }
    .cover-photo {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.38;
    }
    .cover-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(0,24,51,0.88) 0%, rgba(0,40,85,0.58) 45%, ${pal.dark} 96%);
    }
    .cover-top, .cover-mid, .cover-bot { position: relative; z-index: 10; }
    .cover-top { display: flex; align-items: center; justify-content: space-between; gap: 3mm; }
    .cover-shield { display: flex; align-items: center; gap: 2.5mm; }
    .cover-shield img { width: 12mm; height: 12mm; object-fit: contain; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.5)); }
    .cover-shield .t1 { font-size: 6.5pt; font-weight: 800; letter-spacing: 1px; color: #fde68a; text-transform: uppercase; }
    .cover-shield .t2 { font-size: 8pt; font-weight: 900; color: #fff; line-height: 1.15; }
    .cover-code {
      font-family: 'JetBrains Mono', monospace; font-size: 8pt; font-weight: 800;
      background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.35);
      padding: 1.5mm 2.8mm; border-radius: 6px;
    }
    .cover-mid { margin: auto 0; padding: 4mm 0; }
    .cover-area-pill {
      display: inline-block; font-size: 7.2pt; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px;
      background: ${pal.accent}; color: #fff; padding: 1.2mm 3mm; border-radius: 999px; margin-bottom: 3.5mm;
    }
    .cover-fac { font-size: 8.5pt; font-weight: 700; color: #cbd5e1; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 2mm; }
    .cover-title { font-size: 20pt; font-weight: 900; line-height: 1.08; letter-spacing: -0.5px; color: #ffffff; margin-bottom: 3.5mm; text-shadow: 0 3px 12px rgba(0,0,0,0.45); }
    .cover-sub { font-size: 8.8pt; line-height: 1.4; color: #e2e8f0; border-left: 3px solid #f59e0b; padding-left: 3mm; }
    .cover-bot {
      border-top: 1px solid rgba(255,255,255,0.22); padding-top: 3mm;
      display: flex; align-items: center; justify-content: space-between; font-size: 7.2pt; font-weight: 700; color: #fde68a;
    }

    /* HOJA 2: CARA INTERNA */
    .int-col-1 {
      background: #ffffff; padding: 8.5mm 7mm 8mm 8mm;
      display: flex; flex-direction: column; justify-content: space-between; position: relative;
    }
    .int-col-1::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3.5mm; background: ${pal.gradient}; }
    .int-block { margin-bottom: 3mm; }
    .int-block h3 {
      font-size: 9pt; font-weight: 900; color: ${pal.primary}; text-transform: uppercase;
      letter-spacing: 0.4px; border-bottom: 1.5px solid ${pal.softBorder}; padding-bottom: 1mm; margin-bottom: 1.8mm;
    }
    .int-block p { font-size: 8pt; line-height: 1.42; color: #1e293b; text-align: justify; }
    .int-highlight {
      background: ${pal.softBg}; border-left: 3px solid ${pal.accent}; padding: 2.8mm 3.2mm; border-radius: 6px;
    }

    .int-col-malla {
      background: #f8fafc; padding: 7.5mm 5.5mm 7mm 5.5mm;
      display: flex; flex-direction: column; gap: 2mm; position: relative;
      border-left: 1px solid #e2e8f0;
    }
    .int-col-malla::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3.5mm; background: #002855; }
    .malla-banner {
      background: ${pal.gradient}; color: #fff; padding: 2mm 3mm; border-radius: 6px;
      display: flex; align-items: center; justify-content: space-between; font-size: 7.5pt; font-weight: 800;
      text-transform: uppercase; letter-spacing: 0.5px;
    }
    .cycle-box { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 5px; overflow: hidden; }
    .cycle-head {
      background: #002855; color: #fff; padding: 1mm 2.2mm; display: flex; justify-content: space-between;
      font-size: 6.8pt; letter-spacing: 0.4px;
    }
    .cycle-head span { color: #fde68a; font-family: 'JetBrains Mono', monospace; font-weight: 700; }
    .cycle-body { padding: 1mm 2mm; display: flex; flex-direction: column; gap: 0.6mm; }
    .course-row {
      display: grid; grid-template-columns: 15mm 1fr 7mm; gap: 1.2mm; align-items: baseline;
      font-size: 6.1pt; line-height: 1.18; border-bottom: 1px dotted #e2e8f0; padding-bottom: 0.4mm;
    }
    .course-row:last-child { border-bottom: none; padding-bottom: 0; }
    .course-row .code { font-family: 'JetBrains Mono', monospace; font-weight: 700; color: ${pal.primary}; font-size: 5.8pt; }
    .course-row .cname { color: #0f172a; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .course-row .cred { font-family: 'JetBrains Mono', monospace; font-weight: 700; color: #64748b; text-align: right; font-size: 5.8pt; }
    .course-row.electivo-note { grid-template-columns: 15mm 1fr; background: #f5f3ff; padding: 0.5mm 1mm; border-radius: 3px; }
    .course-row.electivo-note .code { color: #6d28d9; }
    .course-empty { font-size: 6.5pt; color: #64748b; font-style: italic; padding: 1.5mm 0; }

    @media print {
      body { background: #fff; padding: 0; display: block; }
      .toolbar-no-print { display: none !important; }
      .sheet { box-shadow: none; border-radius: 0; margin: 0; }
    }
  </style>
</head>
<body>
  <div class="toolbar-no-print">
    <div class="toolbar-title">
      <span>📄 Tríptico Oficial UNMSM — E.P. de ${nombreEsc}</span>
      <span class="toolbar-badge">${codigoEsc} • ${escapeHtml(codigoFacultad)}</span>
    </div>
    <button class="toolbar-btn" onclick="window.print()">🖨️ Imprimir / Guardar Tríptico PDF (A4 Doble Cara)</button>
  </div>

  <!-- HOJA 1: CARA EXTERNA (SOLAPA | CONTRAPORTADA | PORTADA) -->
  <div class="sheet">
    <div class="fold-line-1"></div>
    <div class="fold-line-2"></div>

    <!-- COLUMNA 1: SOLAPA -->
    <div class="ext-col-1">
      <div>
        <div class="sec-tag">Diferenciadores San Marcos</div>
        <h2 class="sec-h">¿Por qué estudiar ${nombreEsc}?</h2>
        <p class="sec-p">${escapeHtml(carrera.por_que_estudiar)}</p>
      </div>

      <div>
        <div class="sec-tag">Ejes de Especialización</div>
        <div class="pillars">
          ${pilares
            .map(
              (p, i) => `
            <div class="pillar-card">
              <span class="pillar-num">0${i + 1}</span>
              <span class="pillar-title">${escapeHtml(p)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="vision-box">
        <h4>Visión Institucional de la Escuela</h4>
        <p>${escapeHtml(carrera.vision_carrera)}</p>
      </div>
    </div>

    <!-- COLUMNA 2: CONTRAPORTADA -->
    <div class="ext-col-2">
      <div class="brand-mini">
        <img src="${escudoSrc}" alt="Escudo UNMSM" onerror="this.style.display='none'" />
        <div>
          <div class="u">Universidad Nacional Mayor de San Marcos</div>
          <div class="f">${escapeHtml(nombreFacultad)}</div>
        </div>
      </div>

      <div class="info-card-dark">
        <div class="info-row">
          <span class="lbl">Grado Académico Oficial</span>
          <span class="val">${escapeHtml(carrera.grado_academico)}</span>
        </div>
        <div class="info-row">
          <span class="lbl">Título Profesional</span>
          <span class="val">${escapeHtml(carrera.titulo_profesional)}</span>
        </div>
        <div class="info-row">
          <span class="lbl">Área Académica & Facultad</span>
          <span class="val">${escapeHtml(nombreArea)} — ${escapeHtml(codigoFacultad)}</span>
        </div>
        <div class="info-row">
          <span class="lbl">Duración del Plan de Estudios</span>
          <span class="val">${escapeHtml(carrera.duracion_bento || "5 años • 10 ciclos")}</span>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-tile">
          <strong>${creditosMostrar}</strong>
          <span>Créditos Totales</span>
        </div>
        <div class="stat-tile">
          <strong>${cursos.length || 60}</strong>
          <span>Cursos en Malla</span>
        </div>
      </div>

      <div class="contact-footer">
        <strong>Campus Digital Universitario UNMSM</strong>
        <div>📍 Ciudad Universitaria: Av. Carlos Germán Amezaga #375, Lima</div>
        <div>📞 Central Telefónica: (01) 619-7000 • informes@unmsm.edu.pe</div>
        <div>🌐 Portal Web: https://portal-fcm.vercel.app</div>
      </div>
    </div>

    <!-- COLUMNA 3: PORTADA -->
    <div class="ext-col-3">
      <img class="cover-photo" src="${urlSeguraParaImg(carrera.imagen_referencial_url)}" alt="${nombreEsc}" />
      <div class="cover-overlay"></div>

      <div class="cover-top">
        <div class="cover-shield">
          <img src="${escudoSrc}" alt="UNMSM" onerror="this.style.display='none'" />
          <div>
            <div class="t1">Decana de América • 1551</div>
            <div class="t2">UNMSM</div>
          </div>
        </div>
        <span class="cover-code">${codigoEsc}</span>
      </div>

      <div class="cover-mid">
        <span class="cover-area-pill">${escapeHtml(nombreArea)}</span>
        <div class="cover-fac">${escapeHtml(nombreFacultad)}</div>
        <h1 class="cover-title">Escuela Profesional de ${nombreEsc}</h1>
        <p class="cover-sub">${subtituloEsc}</p>
      </div>

      <div class="cover-bot">
        <span>PLAN DE ESTUDIOS VIGENTE</span>
        <span>CAMPUS 2026</span>
      </div>
    </div>
  </div>

  <!-- HOJA 2: CARA INTERNA (PERFIL | MALLA I-V | MALLA VI-X) -->
  <div class="sheet">
    <div class="fold-line-1"></div>
    <div class="fold-line-2"></div>

    <!-- COLUMNA 1 INTERNA: PRESENTACIÓN, PERFIL Y CAMPO LABORAL -->
    <div class="int-col-1">
      <div>
        <div class="int-block">
          <h3>Presentación de la Carrera</h3>
          <p>${escapeHtml(carrera.descripcion)}</p>
        </div>

        <div class="int-block">
          <h3>Perfil del Egresado</h3>
          <p>${escapeHtml(carrera.perfil_egreso)}</p>
        </div>

        <div class="int-block">
          <h3>Campo Laboral y Proyección</h3>
          <p>${escapeHtml(carrera.campo_laboral)}</p>
        </div>
      </div>

      <div class="int-highlight">
        <div style="font-size:7.6pt;font-weight:900;color:${pal.primary};text-transform:uppercase;margin-bottom:1mm;">
          Estructura Curricular Oficial
        </div>
        <div style="font-size:7.4pt;color:#334155;line-height:1.4;">
          <strong>${obligatoriosTotales.length}</strong> asignaturas obligatorias y <strong>${electivosTotales.length}</strong> cursos electivos de formación general y especialidad distribuidos en 10 ciclos académicos.
        </div>
      </div>
    </div>

    <!-- COLUMNA 2 INTERNA: MALLA CICLOS I AL V -->
    <div class="int-col-malla">
      <div class="malla-banner">
        <span>Malla Curricular • Ciclos I – V</span>
        <span>${codigoEsc}</span>
      </div>
      ${renderColumnaCiclos([1, 2, 3, 4, 5])}
    </div>

    <!-- COLUMNA 3 INTERNA: MALLA CICLOS VI AL X -->
    <div class="int-col-malla">
      <div class="malla-banner">
        <span>Malla Curricular • Ciclos VI – X</span>
        <span>${creditosMostrar} cr.</span>
      </div>
      ${renderColumnaCiclos([6, 7, 8, 9, 10])}
    </div>
  </div>
</body>
</html>`;
}

/**
 * Genera un Póster Oficial de Estudios A3 Horizontal (420mm × 297mm)
 * con diseño premium de 10 ciclos (5x2), colores por etapa, prerrequisitos y KPIs.
 */
export function generarHtmlPosterOficial(params: {
  carrera: Carrera;
  cursos: CursoMalla[];
  facultad?: FacultadUnmsm;
  area?: AreaAcademica;
  originUrl?: string;
}): string {
  const { carrera, cursos, facultad, area, originUrl = "" } = params;
  const pal = obtenerPaleta(carrera.color_tema);
  const nombreFacultad = facultad?.nombre || "Universidad Nacional Mayor de San Marcos";
  const codigoFacultad = facultad?.codigo || "UNMSM";
  const nombreArea = area ? `Área ${area.letra} • ${area.nombre_corto}` : "Pregrado UNMSM";
  const escudoSrc = `${originUrl}/unmsm-escudo.svg`;

  const obligatorios = cursos.filter((c) => c.tipo_curso !== "E");
  const electivos = cursos.filter((c) => c.tipo_curso === "E");
  const totalCreditosOblig = obligatorios.reduce((acc, c) => acc + c.creditos, 0);
  const creditosResumen = carrera.creditos_bento || Math.round(totalCreditosOblig) || 210;
  const pilares = (carrera.pilares_bento || []).slice(0, 3);

  const bloquesCiclosHtml = Array.from({ length: 10 }, (_, i) => i + 1)
    .map((numCiclo) => {
      const delCiclo = cursos.filter((c) => c.ciclo === numCiclo);
      const obligCiclo = delCiclo.filter((c) => c.tipo_curso !== "E");
      const elecCiclo = delCiclo.filter((c) => c.tipo_curso === "E");
      const credCiclo = obligCiclo.reduce((acc, c) => acc + c.creditos, 0);

      const headerColor =
        numCiclo <= 2 ? "#b45309" : numCiclo <= 6 ? pal.primary : "#002855";
      const etapaLabel =
        numCiclo <= 2 ? "E. Generales" : numCiclo <= 6 ? "Específicos" : "Especialidad";

      const filasOblig = obligCiclo
        .map(
          (cur) => `
          <div class="course-card">
            <div class="c-top">
              <span class="c-code">${escapeHtml(cur.codigo)}</span>
              <span class="c-cred">${cur.creditos.toFixed(1)} cr</span>
            </div>
            <div class="c-name">${escapeHtml(cur.nombre_curso)}</div>
            <div class="c-req">Req: ${
              cur.prerequisitos.length > 0 ? escapeHtml(cur.prerequisitos.join(", ")) : "Ninguno"
            }</div>
          </div>`
        )
        .join("");

      const filasElec =
        elecCiclo.length > 0
          ? `<div class="elec-group">
              <div class="elec-title">Electivos (${elecCiclo.length})</div>
              ${elecCiclo
                .slice(0, 5)
                .map(
                  (e) => `<div class="elec-item"><strong>${escapeHtml(e.codigo)}</strong> ${escapeHtml(e.nombre_curso)} (${e.creditos.toFixed(0)}c)</div>`
                )
                .join("")}
              ${
                elecCiclo.length > 5
                  ? `<div class="elec-more">+${elecCiclo.length - 5} electivos adicionales en malla interactiva</div>`
                  : ""
              }
            </div>`
          : "";

      const contenido =
        delCiclo.length > 0
          ? filasOblig + filasElec
          : `<div class="empty-cycle">Asignaturas configurables desde el Panel CMS (/admin).</div>`;

      return `
        <div class="cycle-col">
          <div class="cycle-header" style="background:${headerColor}">
            <div>
              <strong>CICLO ${numCiclo}</strong>
              <span class="etapa">${etapaLabel}</span>
            </div>
            <span class="cycle-cred">${obligCiclo.length > 0 ? `${credCiclo.toFixed(0)} cr.` : "—"}</span>
          </div>
          <div class="cycle-list">${contenido}</div>
        </div>`;
    })
    .join("");

  const nombreEsc = escapeHtml(carrera.nombre);
  const codigoEsc = escapeHtml(carrera.codigo_escuela || "UNMSM");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Póster Oficial de Estudios A3 — ${nombreEsc} | ${escapeHtml(nombreFacultad)} UNMSM</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&family=JetBrains+Mono:wght@600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    @page { size: A3 landscape; margin: 6mm; }
    body {
      font-family: 'Inter', -apple-system, sans-serif;
      background: #0f172a;
      color: #0f172a;
      padding: 64px 16px 28px 16px;
    }
    .toolbar-no-print {
      position: fixed; top: 0; left: 0; right: 0; height: 54px;
      background: rgba(7, 25, 51, 0.96); backdrop-filter: blur(10px);
      border-bottom: 2px solid ${pal.accent};
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 24px; z-index: 9999; color: #fff;
    }
    .toolbar-btn {
      background: ${pal.gradient}; color: #fff; border: 1px solid rgba(255,255,255,0.25);
      padding: 8px 18px; border-radius: 10px; font-size: 12px; font-weight: 800; cursor: pointer;
    }
    .poster-canvas {
      max-width: 1520px; margin: 0 auto; background: #ffffff;
      border-radius: 14px; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.55);
      border: 2px solid #1e293b;
    }
    .poster-hero {
      background: ${pal.gradient}; color: #ffffff;
      padding: 16px 22px; border-bottom: 4px solid #f59e0b;
      display: flex; align-items: center; justify-content: space-between; gap: 20px;
    }
    .hero-left { display: flex; align-items: center; gap: 16px; }
    .hero-left img { width: 58px; height: 58px; object-fit: contain; filter: drop-shadow(0 3px 8px rgba(0,0,0,0.45)); }
    .hero-kicker { font-size: 10px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #fde68a; }
    .hero-fac { font-size: 12px; font-weight: 700; color: #e2e8f0; margin-top: 2px; }
    .hero-title { font-size: 24px; font-weight: 900; letter-spacing: -0.4px; margin-top: 2px; }
    .hero-pillars { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
    .hero-pill {
      font-size: 10px; font-weight: 700; background: rgba(255,255,255,0.14);
      border: 1px solid rgba(255,255,255,0.28); padding: 2px 8px; border-radius: 999px; color: #fff;
    }
    .hero-kpis { display: grid; grid-template-columns: repeat(3, minmax(95px, 1fr)); gap: 8px; flex-shrink: 0; }
    .kpi {
      background: rgba(0,0,0,0.28); border: 1px solid rgba(255,255,255,0.2);
      border-radius: 10px; padding: 8px 12px; text-align: center;
    }
    .kpi strong { display: block; font-size: 16px; font-weight: 900; font-family: 'JetBrains Mono', monospace; color: #fde68a; }
    .kpi span { font-size: 9px; font-weight: 700; text-transform: uppercase; color: #e2e8f0; }

    .grid-poster {
      padding: 14px; display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px;
      background: #f8fafc;
    }
    .cycle-col {
      background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px;
      overflow: hidden; display: flex; flex-direction: column;
    }
    .cycle-header {
      color: #fff; padding: 6px 10px; display: flex; justify-content: space-between; align-items: center;
    }
    .cycle-header strong { font-size: 11px; letter-spacing: 0.4px; display: block; }
    .cycle-header .etapa { font-size: 8.5px; opacity: 0.85; text-transform: uppercase; font-weight: 700; }
    .cycle-cred {
      font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 800;
      background: rgba(0,0,0,0.25); padding: 2px 6px; border-radius: 5px; color: #fde68a;
    }
    .cycle-list { padding: 7px; display: flex; flex-direction: column; gap: 5px; flex: 1; }
    .course-card {
      background: #f8fafc; border: 1px solid #e2e8f0; border-left: 3px solid ${pal.accent};
      border-radius: 6px; padding: 5px 7px;
    }
    .c-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px; }
    .c-code { font-family: 'JetBrains Mono', monospace; font-size: 8.5px; font-weight: 800; color: ${pal.primary}; }
    .c-cred { font-size: 8.5px; font-weight: 800; color: ${pal.softText}; background: ${pal.softBg}; padding: 1px 5px; border-radius: 4px; }
    .c-name { font-size: 9.2px; font-weight: 700; color: #0f172a; line-height: 1.22; }
    .c-req { font-family: 'JetBrains Mono', monospace; font-size: 7.8px; color: #64748b; margin-top: 2px; }
    .elec-group {
      margin-top: 3px; background: #f5f3ff; border: 1px solid #ddd6fe; border-left: 3px solid #7c3aed;
      border-radius: 6px; padding: 5px 6px;
    }
    .elec-title { font-size: 8.2px; font-weight: 900; text-transform: uppercase; color: #5b21b6; margin-bottom: 2px; }
    .elec-item { font-size: 7.8px; color: #3b0764; line-height: 1.25; margin-bottom: 1.5px; }
    .elec-more { font-size: 7.5px; font-weight: 700; color: #6d28d9; margin-top: 2px; }
    .empty-cycle { font-size: 9px; color: #64748b; font-style: italic; padding: 8px 4px; text-align: center; }

    .poster-footer {
      background: #002855; color: #e2e8f0; padding: 10px 20px;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
      font-size: 10px;
    }
    .legend { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
    .legend-item { display: flex; align-items: center; gap: 5px; font-weight: 700; }
    .dot { width: 10px; height: 10px; border-radius: 3px; display: inline-block; }

    @media print {
      body { background: #fff; padding: 0; }
      .toolbar-no-print { display: none !important; }
      .poster-canvas { box-shadow: none; border-radius: 0; border: none; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="toolbar-no-print">
    <div style="font-size:13px;font-weight:800;">
      📊 Póster Oficial A3 — E.P. de ${nombreEsc} (${codigoEsc} • ${escapeHtml(codigoFacultad)})
    </div>
    <button class="toolbar-btn" onclick="window.print()">🖨️ Imprimir / Guardar Póster A3 en PDF</button>
  </div>

  <div class="poster-canvas">
    <div class="poster-hero">
      <div class="hero-left">
        <img src="${escudoSrc}" alt="Escudo UNMSM" onerror="this.style.display='none'" />
        <div>
          <div class="hero-kicker">Universidad Nacional Mayor de San Marcos • ${escapeHtml(nombreArea)}</div>
          <div class="hero-fac">${escapeHtml(nombreFacultad)} (${codigoEsc})</div>
          <h1 class="hero-title">PÓSTER DE MALLA CURRICULAR — ${nombreEsc.toUpperCase()}</h1>
          <div class="hero-pillars">
            ${pilares.map((p) => `<span class="hero-pill">✦ ${escapeHtml(p)}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="hero-kpis">
        <div class="kpi">
          <strong>${creditosResumen}</strong>
          <span>Créditos Plan</span>
        </div>
        <div class="kpi">
          <strong>${obligatorios.length} / ${electivos.length}</strong>
          <span>Oblig. / Elect.</span>
        </div>
        <div class="kpi">
          <strong>10 Ciclos</strong>
          <span>${escapeHtml(carrera.duracion_bento || "5 Años")}</span>
        </div>
      </div>
    </div>

    <div class="grid-poster">
      ${bloquesCiclosHtml}
    </div>

    <div class="poster-footer">
      <div class="legend">
        <span class="legend-item"><span class="dot" style="background:#b45309"></span>Estudios Generales (I–II)</span>
        <span class="legend-item"><span class="dot" style="background:${pal.primary}"></span>Formación Específica (III–VI)</span>
        <span class="legend-item"><span class="dot" style="background:#002855"></span>Especialidad (VII–X)</span>
        <span class="legend-item"><span class="dot" style="background:#7c3aed"></span>Cursos Electivos</span>
      </div>
      <div>
        <strong>Grado:</strong> ${escapeHtml(carrera.grado_academico)} •
        <strong>Título:</strong> ${escapeHtml(carrera.titulo_profesional)} •
        <strong>portal-fcm.vercel.app</strong>
      </div>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Genera el Reporte Oficial Imprimible del Plan de Estudios (A4 Vertical) con facultad y área dinámicas.
 */
export function generarHtmlMallaImprimible(params: {
  carrera: Carrera;
  cursos: CursoMalla[];
  facultad?: FacultadUnmsm;
  area?: AreaAcademica;
}): string {
  const { carrera, cursos, facultad, area } = params;
  const nombreFacultad = facultad?.nombre || "Universidad Nacional Mayor de San Marcos";
  const nombreArea = area ? `Área ${area.letra}: ${area.nombre_corto}` : "UNMSM";
  const totalCreditos = cursos.filter((c) => c.tipo_curso !== "E").reduce((acc, c) => acc + c.creditos, 0);

  const bloquesCiclosHtml = Array.from({ length: 10 }, (_, i) => i + 1)
    .map((numCiclo) => {
      const cursosCiclo = cursos.filter((c) => c.ciclo === numCiclo);
      const credCiclo = cursosCiclo.filter((c) => c.tipo_curso !== "E").reduce((acc, c) => acc + c.creditos, 0);
      const filasHtml = cursosCiclo
        .map(
          (cur) =>
            `<tr>
              <td style="font-family:monospace;font-weight:700;color:#002855">${escapeHtml(cur.codigo)}</td>
              <td style="font-weight:600">${escapeHtml(cur.nombre_curso)}</td>
              <td style="text-align:center">${cur.creditos.toFixed(1)}</td>
              <td style="text-align:center">${cur.tipo_curso === "O" ? "OBLIGATORIO" : "ELECTIVO"}</td>
              <td style="font-family:monospace;font-size:11px">${
                cur.prerequisitos.length > 0 ? escapeHtml(cur.prerequisitos.join(", ")) : "Ninguno"
              }</td>
            </tr>`
        )
        .join("");

      return `<div style="margin-bottom:16px;page-break-inside:avoid;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden">
        <div style="background:#002855;color:#FFF;padding:8px 14px;display:flex;justify-content:space-between">
          <strong>CICLO ${numCiclo}</strong>
          <span>${cursosCiclo.length} Asignaturas • ${credCiclo.toFixed(1)} Créditos Obligatorios</span>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:12px">
          <tbody>${filasHtml || '<tr><td colspan="5" style="color:#64748b;font-style:italic">Sin cursos registrados aún.</td></tr>'}</tbody>
        </table>
      </div>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Plan de Estudios — ${escapeHtml(carrera.nombre)} | UNMSM</title>
  <style>
    body{font-family:'Segoe UI',Arial,sans-serif;color:#0F172A;margin:24px}
    td{padding:6px 10px;border-bottom:1px solid #E2E8F0}
    @media print{.no-print{display:none!important}}
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom:16px;text-align:right">
    <button onclick="window.print()" style="background:#002855;color:#fff;border:none;padding:10px 18px;border-radius:8px;font-weight:700;cursor:pointer">🖨️ Imprimir / Guardar PDF</button>
  </div>
  <div style="border-bottom:3px solid #8B1515;padding-bottom:12px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:flex-end">
    <div>
      <div style="font-size:11px;font-weight:700;color:#8B1515;text-transform:uppercase">Universidad Nacional Mayor de San Marcos • ${escapeHtml(nombreArea)}</div>
      <h1 style="margin:4px 0;font-size:19px;color:#002855">${escapeHtml(nombreFacultad.toUpperCase())} (${escapeHtml(carrera.codigo_escuela)})</h1>
      <h2 style="margin:2px 0;font-size:15px">PLAN DE ESTUDIOS VIGENTE — E.P. DE ${escapeHtml(carrera.nombre.toUpperCase())}</h2>
    </div>
    <div style="text-align:right;font-size:11px">
      <div><strong>Asignaturas:</strong> ${cursos.length}</div>
      <div><strong>Créditos Obligatorios:</strong> ${totalCreditos.toFixed(1)}</div>
      <div><strong>Grado:</strong> ${escapeHtml(carrera.grado_academico)}</div>
    </div>
  </div>
  ${bloquesCiclosHtml}
</body>
</html>`;
}
