(function () {
  "use strict";

  const React = window.React;
  const { useState, useEffect, useRef } = React;
  const h = React.createElement;

  const WORKS = {
    rosario: {
      id: "rosario",
      title: "Santo Rosario",
      shortTag: "Santo Rosario",
      subtitle: "En iglesia, en familia o en comunidad",
      description:
        "Plenaria si rezás el Rosario en una iglesia u oratorio, en familia, en una comunidad religiosa o cuando varias personas se reúnen con ese fin.",
      bullets: [
        "Rezá cinco decenas seguidas, sin interrupciones.",
        "Uní la oración vocal a la meditación de los misterios.",
        "En público, se anuncian los misterios según la costumbre aprobada.",
      ],
      citation:
        "Rezado en otras circunstancias, la indulgencia es parcial. Enchiridion Indulgentiarum, concesión 17.",
      deadlineText: "Tenés 20 días, hasta el 14 de diciembre, para completar los cinco pasos.",
    },
    adoracion: {
      id: "adoracion",
      title: "Adoración",
      shortTag: "Adoración, 30 min",
      subtitle: "Media hora ante el Santísimo",
      description:
        "Plenaria si visitás el Santísimo Sacramento para adorarlo durante al menos media hora.",
      bullets: [
        "Puede ser ante el Santísimo expuesto o reservado en el Sagrario.",
        "Permanecé en oración y adoración durante media hora continua.",
        "Ofrecé ese tiempo de encuentro por todos los fieles difuntos.",
      ],
      citation:
        "Por un tiempo menor, la indulgencia es parcial. Enchiridion Indulgentiarum, concesión 7.",
      deadlineText: "Tenés 20 días, hasta el 14 de diciembre, para completar los cinco pasos.",
    },
    escritura: {
      id: "escritura",
      title: "Sagrada Escritura",
      shortTag: "Biblia, 30 min",
      subtitle: "Lectura espiritual, media hora",
      description:
        "Plenaria si leés la Sagrada Escritura con la veneración debida a la palabra divina y a modo de lectura espiritual, durante al menos media hora.",
      bullets: [
        "Usá un texto aprobado por la autoridad competente.",
        "Leé de forma meditativa y orante durante al menos treinta minutos.",
        "Si por causa razonable no podés leer, también vale escucharla.",
      ],
      citation:
        "Por menos de media hora, la indulgencia es parcial. Enchiridion Indulgentiarum, concesión 30.",
      deadlineText: "Tenés 20 días, hasta el 14 de diciembre, para completar los cinco pasos.",
    },
    viacrucis: {
      id: "viacrucis",
      title: "Vía Crucis",
      shortTag: "Vía Crucis",
      subtitle: "Meditando la Pasión",
      description:
        "Plenaria si hacés el piadoso ejercicio del Vía Crucis ante las estaciones legítimamente erigidas.",
      bullets: [
        "Recorré las catorce estaciones pasando de una a otra.",
        "En celebración pública basta con que se mueva quien dirige.",
        "Se requiere meditar piadosamente la Pasión y Muerte del Señor.",
      ],
      citation:
        "Quienes estén impedidos pueden unir media hora de lectura y oración sobre la Pasión. Enchiridion Indulgentiarum, concesión 63.",
      deadlineText: "Tenés 20 días, hasta el 14 de diciembre, para completar los cinco pasos.",
    },
    iglesia_difuntos: {
      id: "iglesia_difuntos",
      title: "Visitar una iglesia",
      shortTag: "Visita a iglesia",
      subtitle:
        "Rezar el Padrenuestro y el Credo, o visitar un cementerio. Se aplica solo a los difuntos.",
      description:
        "En la Conmemoración de todos los fieles difuntos, la Iglesia concede indulgencia plenaria aplicable únicamente a las almas del purgatorio.",
      bullets: [
        "Visitá piadosamente una iglesia u oratorio y rezá el Padrenuestro y el Credo.",
        "Del 1 al 8 de noviembre también podés visitar un cementerio y rezar por los difuntos.",
        "Cumplí además las cuatro condiciones habituales dentro del plazo.",
      ],
      citation:
        "Aplicable únicamente a los fieles difuntos. Enchiridion Indulgentiarum, concesión 29.",
      deadlineText: "Tenés 20 días para completar los cinco pasos de esta ofrenda.",
    },
  };

  const ORDINARY_WORK_IDS = ["rosario", "adoracion", "escritura", "viacrucis"];

  function formatDotNumber(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  // --- SVG Icons ---
  function FlameIcon({ size = 22, darkOnly = false, className = "" }) {
    return h(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        className: className || undefined,
      },
      h("path", {
        d: "M12 2.5c.6 3.2 5.5 6.6 5.5 11.3a5.5 5.5 0 0 1-11 0c0-2.4 1.3-4.2 2.6-5.6.2 1.6.9 2.7 2 3.2-.4-3 .3-6 .9-8.9z",
        fill: darkOnly ? "#251C36" : "#F2A541",
      }),
      !darkOnly &&
        h("path", {
          d: "M12 12.5c.3 1.3 2.2 2.4 2.2 4.1a2.2 2.2 0 0 1-4.4 0c0-1.5.9-2.6 2.2-4.1z",
          fill: "#FCE3B0",
        })
    );
  }

  function MiniCandle({ lit = true }) {
    if (!lit) {
      return h(
        "svg",
        { width: 10, height: 22, viewBox: "0 0 10 22", "aria-hidden": "true" },
        h("rect", { x: 4.4, y: 5, width: 1.2, height: 4, fill: "#6A6378" }),
        h("rect", {
          x: 2,
          y: 9,
          width: 6,
          height: 13,
          rx: 1.5,
          fill: "none",
          stroke: "#9C95AA",
          strokeWidth: 1.25,
        })
      );
    }
    return h(
      "svg",
      { width: 10, height: 22, viewBox: "0 0 10 22", "aria-hidden": "true" },
      h("path", {
        d: "M5 0.5c.3 1.6 2.6 3 2.6 5.2a2.6 2.6 0 0 1-5.2 0c0-1.1.6-1.9 1.2-2.6.1.7.4 1.2.9 1.4-.2-1.3.2-2.7.5-4z",
        fill: "#F2A541",
      }),
      h("rect", { x: 2, y: 9, width: 6, height: 13, rx: 1.5, fill: "#5A3F86" })
    );
  }

  function TallCandle({ lit = true }) {
    if (!lit) {
      return h(
        "svg",
        { width: 28, height: 92, viewBox: "0 0 28 92", "aria-hidden": "true" },
        h("rect", { x: 13.2, y: 17, width: 1.6, height: 5, fill: "#6A6378" }),
        h("rect", {
          x: 5,
          y: 22,
          width: 18,
          height: 70,
          rx: 3,
          fill: "none",
          stroke: "#B9B1C6",
          strokeWidth: 1.5,
        })
      );
    }
    return h(
      "svg",
      { width: 28, height: 92, viewBox: "0 0 28 92", "aria-hidden": "true" },
      h("path", {
        d: "M14 2c.5 3 5 6 5 10.3a5 5 0 0 1-10 0c0-2.2 1.2-3.8 2.4-5.1.2 1.5.8 2.5 1.8 2.9-.4-2.7.3-5.4.8-8.1z",
        fill: "#F2A541",
      }),
      h("rect", { x: 13.2, y: 17, width: 1.6, height: 5, fill: "#251C36" }),
      h("rect", { x: 5, y: 22, width: 18, height: 70, rx: 3, fill: "#5A3F86" })
    );
  }

  function WorkIcon({ id }) {
    const common = {
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "#5A3F86",
      strokeWidth: 1.75,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
    };
    if (id === "rosario") {
      return h(
        "svg",
        common,
        h("circle", { cx: 12, cy: 9, r: 6, strokeDasharray: "1.5 2.6" }),
        h("path", { d: "M12 15v7M9 19h6" })
      );
    }
    if (id === "adoracion") {
      return h(
        "svg",
        common,
        h("circle", { cx: 12, cy: 12, r: 4 }),
        h("path", {
          d: "M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1",
        })
      );
    }
    if (id === "escritura") {
      return h(
        "svg",
        common,
        h("path", { d: "M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z" }),
        h("path", { d: "M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" })
      );
    }
    if (id === "viacrucis") {
      return h("svg", common, h("path", { d: "M12 3v18M7 8h10" }));
    }
    return h(
      "svg",
      common,
      h("path", { d: "M4 21V10l8-6 8 6v11" }),
      h("path", { d: "M10 21v-5h4v5" }),
      h("path", { d: "M12 4V1.5M11 2.5h2" })
    );
  }

  function ChevronRight({ color = "#6A6378", size = 20 }) {
    return h(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
      h("path", { d: "M9 6l6 6-6 6" })
    );
  }

  function BackButton({ onClick, dark = false }) {
    return h(
      "button",
      {
        type: "button",
        onClick,
        className: "press vep-icon-btn",
        "aria-label": "Volver",
        style: {
          display: "grid",
          placeItems: "center",
          width: 44,
          height: 44,
          marginLeft: -10,
          border: 0,
          background: "transparent",
          color: dark ? "#FCFBFD" : "#251C36",
          cursor: "pointer",
        },
      },
      h(
        "svg",
        {
          width: 22,
          height: 22,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 2,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true",
        },
        h("path", { d: "M15 6l-6 6 6 6" })
      )
    );
  }

  function StepDots({ activeIndex, dark = false }) {
    return h(
      "div",
      {
        style: { display: "flex", gap: 6 },
        "aria-label": `Paso ${activeIndex + 1} de 4 del recorrido`,
      },
      [0, 1, 2, 3].map((idx) => {
        const active = idx === activeIndex;
        return h("span", {
          key: idx,
          style: {
            width: active ? 20 : 8,
            height: 4,
            borderRadius: 2,
            background: active
              ? dark
                ? "#F2A541"
                : "#251C36"
              : dark
              ? "#5C5172"
              : "#CBC4D6",
            transition: "all 180ms ease",
          },
        });
      })
    );
  }

  // Atmospheric sky: darker storm clouds & lightning at the base, radiant heaven above,
  // plus ascending little souls ("almitas") and a larger celebratory soul when an indulgence is won.
  function SoulsAndCloudsBackdrop({
    dark = false,
    variant = "ambient",
    skyClarity = 0.45,
    streak = 0,
    celebration = false,
  }) {
    const isRich = variant === "rich" || celebration;
    const clarity = Math.max(0.08, Math.min(1, skyClarity));
    // Lower base keeps subtle storm/purgatory clouds; celebration still shows a faint contrast at the very bottom
    const storm = celebration ? 0.32 : Math.max(0, (0.78 - clarity) / 0.78);
    const cloudPart = clarity * 24;

    const baseCloudPalette = dark
      ? {
          darkBack: "rgba(22, 14, 38, 0.88)",
          darkMid: "rgba(33, 22, 54, 0.82)",
          heavenBack: "rgba(130, 98, 184, 0.28)",
          heavenMid: "rgba(252, 227, 176, 0.16)",
          rim: `rgba(242, 165, 65, ${(0.18 + clarity * 0.30).toFixed(2)})`,
        }
      : {
          darkBack: "rgba(132, 120, 158, 0.48)",
          darkMid: "rgba(164, 152, 190, 0.56)",
          heavenBack: "rgba(255, 255, 255, 0.82)",
          heavenMid: "rgba(252, 227, 176, 0.28)",
          rim: `rgba(242, 165, 65, ${(0.14 + clarity * 0.26).toFixed(2)})`,
        };

    const heavenStars = celebration
      ? [
          { left: "10%", top: "7%", size: 10, dur: "2.4s", delay: "0s" },
          { left: "22%", top: "14%", size: 7, dur: "3.1s", delay: "-1.1s" },
          { left: "34%", top: "5%", size: 12, dur: "2.7s", delay: "-0.4s" },
          { left: "49%", top: "11%", size: 9, dur: "3.4s", delay: "-1.8s" },
          { left: "64%", top: "6%", size: 11, dur: "2.5s", delay: "-0.9s" },
          { left: "78%", top: "15%", size: 8, dur: "3.0s", delay: "-2.1s" },
          { left: "90%", top: "8%", size: 10, dur: "2.8s", delay: "-1.4s" },
          { left: "15%", top: "24%", size: 7, dur: "3.3s", delay: "-0.7s" },
          { left: "84%", top: "26%", size: 9, dur: "2.6s", delay: "-1.6s" },
          { left: "54%", top: "21%", size: 7, dur: "2.9s", delay: "-2.4s" },
        ]
      : [
          { left: "16%", top: "8%", size: 7, dur: "3.4s", delay: "0s" },
          { left: "44%", top: "6%", size: 8, dur: "4.0s", delay: "-1.2s" },
          { left: "76%", top: "10%", size: 7, dur: "3.6s", delay: "-2.0s" },
          { left: "88%", top: "18%", size: 6, dur: "3.8s", delay: "-0.8s" },
        ];

    const baseSouls = [
      { left: "14%", top: "70%", size: 24, dur: "8.4s", delay: "0s", gold: true },
      { left: "78%", top: "64%", size: 22, dur: "9.2s", delay: "-3.1s", gold: false },
      { left: "34%", top: "80%", size: 20, dur: "9.8s", delay: "-4.8s", gold: true },
      { left: "62%", top: "38%", size: 19, dur: "8.6s", delay: "-1.9s", gold: false },
      { left: "48%", top: "74%", size: 29, dur: "7.0s", delay: "-1.1s", gold: true },
      { left: "24%", top: "54%", size: 22, dur: "8.2s", delay: "-2.5s", gold: false },
      { left: "84%", top: "76%", size: 25, dur: "7.5s", delay: "-3.6s", gold: true },
      { left: "20%", top: "34%", size: 18, dur: "7.9s", delay: "-5.3s", gold: false },
      { left: "70%", top: "44%", size: 21, dur: "7.1s", delay: "-0.7s", gold: true },
    ];
    const soulTargetCount = isRich
      ? Math.min(9, 5 + Math.floor(streak / 2))
      : Math.min(8, 2 + Math.floor(clarity * 3) + Math.min(3, Math.floor(streak / 2)));
    const souls = baseSouls.slice(0, Math.max(2, soulTargetCount));

    return h(
      "div",
      {
        "aria-hidden": "true",
        style: {
          position: "absolute",
          inset: 0,
          zIndex: -1,
          overflow: "hidden",
          pointerEvents: "none",
        },
      },
      // 1. FULL SKY VERTICAL GRADIENT:
      // Top: pure luminous white | Middle: soft light-medium | Very bottom: short, subtle dark base
      h("div", {
        style: {
          position: "absolute",
          inset: 0,
          background: celebration
            ? "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(246,243,252,0.88) 38%, rgba(164,148,198,0.52) 78%, rgba(58,42,90,0.72) 100%)"
            : dark
            ? `linear-gradient(180deg, rgba(255,255,255,${(0.38 + clarity * 0.34).toFixed(2)}) 0%, rgba(188,174,218,0.34) 44%, rgba(62,46,96,0.55) 84%, rgba(22,14,38,0.85) 100%)`
            : `linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(252,251,254,0.95) 48%, rgba(232,226,242,0.82) 82%, rgba(148,132,180,0.58) 93%, rgba(92,74,126,0.74) 100%)`,
        },
      }),
      // Sudden pure white luminous burst when an indulgence is won
      celebration &&
        h("div", {
          className: "vep-celebration-burst",
          style: {
            position: "absolute",
            inset: -40,
            background:
              "radial-gradient(circle at 50% 30%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.72) 38%, rgba(244,240,252,0.28) 68%, transparent 90%)",
          },
        }),
      // Pure white celestial light at the very top
      h("div", {
        className: celebration ? "vep-heaven-rays" : undefined,
        style: {
          position: "absolute",
          top: -100,
          left: "50%",
          width: celebration ? 600 : 460 + clarity * 120,
          height: celebration ? 430 : 300 + clarity * 120,
          transform: "translateX(-50%)",
          transition: "all 600ms ease",
          background: celebration
            ? "radial-gradient(ellipse at center, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.62) 45%, transparent 78%)"
            : dark
            ? `radial-gradient(ellipse at center, rgba(255,255,255,${(0.22 + clarity * 0.28).toFixed(2)}) 0%, rgba(245,242,252,0.14) 46%, transparent 76%)`
            : "radial-gradient(ellipse at center, rgba(255,255,255,1) 0%, rgba(255,255,255,0.65) 50%, transparent 80%)",
        },
      }),
      // Twinkling pure white stars & sparkles in the upper heaven
      heavenStars.map((st, idx) =>
        h(
          "svg",
          {
            key: "st-" + idx,
            className: "vep-star-twinkle",
            viewBox: "0 0 24 24",
            style: {
              position: "absolute",
              left: st.left,
              top: st.top,
              width: st.size,
              height: st.size,
              "--star-dur": st.dur,
              "--star-delay": st.delay,
              opacity: dark ? 0.95 : 0.85,
            },
          },
          h("path", {
            d: "M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z",
            fill: idx % 2 === 0 ? "#FFFFFF" : "#EDE9F6",
          })
        )
      ),
      // Soft luminous upper heaven clouds
      h(
        "svg",
        {
          className: "vep-cloud-slow",
          viewBox: "0 0 420 130",
          style: {
            position: "absolute",
            top: 12,
            left: -24 - cloudPart,
            width: 440,
            height: 130,
            opacity: celebration ? 0.95 : 0.75,
          },
        },
        h("path", {
          d: "M35 100 C15 100 5 88 12 74 C18 60 36 58 50 63 C60 42 86 32 114 38 C130 20 165 18 188 32 C210 22 245 26 258 46 C278 40 304 50 312 66 C332 62 354 72 358 88 C362 100 350 106 334 106 L42 106 Z",
          fill: baseCloudPalette.heavenBack,
        }),
        h("path", {
          d: "M114 38 C130 20 165 18 188 32 C205 24 232 27 248 40",
          fill: "none",
          stroke: baseCloudPalette.rim,
          strokeWidth: 2,
          strokeLinecap: "round",
        })
      ),

      // 2. LOWER BASE: shorter, compact darker clouds & lightning at the very bottom
      h(
        "div",
        {
          className: storm > 0.15 ? "vep-thunder-rumble" : undefined,
          style: { position: "absolute", left: 0, right: 0, bottom: 0, height: "15%" },
        },
        storm > 0.05 &&
          h("div", {
            className: "vep-lightning-flash",
            style: {
              position: "absolute",
              inset: 0,
              opacity: 0,
              background: dark
                ? `radial-gradient(circle at 38% 85%, rgba(255,255,255,${(0.38 * storm).toFixed(2)}), rgba(130,98,184,${(0.20 * storm).toFixed(2)}) 50%, transparent 80%)`
                : `radial-gradient(circle at 38% 85%, rgba(255,255,255,${(0.58 * storm).toFixed(2)}), rgba(160,145,200,${(0.18 * storm).toFixed(2)}) 50%, transparent 80%)`,
            },
          }),
        storm > 0.05 &&
          h(
            "svg",
            {
              viewBox: "0 0 390 110",
              style: {
                position: "absolute",
                bottom: 4,
                left: 0,
                width: "100%",
                height: 110,
                opacity: Math.min(1, storm * 1.15),
              },
            },
            h("path", {
              className: "vep-bolt-1",
              d: "M282 10 L268 38 L280 41 L260 72 L273 75 L252 104",
              fill: "none",
              stroke: "#FFFFFF",
              strokeWidth: 2.2,
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }),
            h("path", {
              className: "vep-bolt-2",
              d: "M96 16 L108 44 L94 48 L110 82",
              fill: "none",
              stroke: "#EDE7F6",
              strokeWidth: 1.8,
              strokeLinecap: "round",
              strokeLinejoin: "round",
            })
          ),
        // Dark base cloud layer 1 (short, low)
        h(
          "svg",
          {
            className: "vep-cloud-rev",
            viewBox: "0 0 440 130",
            style: {
              position: "absolute",
              bottom: -6,
              left: -25,
              width: 450,
              height: 82,
            },
          },
          h("path", {
            d: "M24 116 C8 116 2 102 10 88 C18 72 38 70 54 76 C68 50 98 44 122 56 C142 36 180 34 202 54 C224 44 256 50 268 70 C292 64 322 72 332 92 C350 88 376 94 384 110 C388 118 378 124 362 124 L32 124 Z",
            fill: baseCloudPalette.darkBack,
          })
        ),
        // Dark base cloud layer 2 (short, low)
        h(
          "svg",
          {
            className: "vep-cloud-med",
            viewBox: "0 0 420 120",
            style: {
              position: "absolute",
              bottom: -14,
              right: -32,
              width: 440,
              height: 74,
            },
          },
          h("path", {
            d: "M60 110 C40 110 30 94 38 80 C46 66 64 64 78 70 C90 48 118 40 142 50 C162 30 200 30 220 50 C242 42 272 52 280 74 C302 70 326 80 330 96 C334 110 322 118 304 118 L66 118 Z",
            fill: baseCloudPalette.darkMid,
          })
        )
      ),

      // 3. PURE WHITE HERO SOUL ("almita bien blanca") rising all the way to the high heaven on Concedida
      celebration &&
        h(
          "div",
          {
            className: "vep-hero-soul",
            style: {
              position: "absolute",
              left: "50%",
              bottom: 70,
              marginLeft: -33,
              width: 66,
              height: 88,
              filter: "drop-shadow(0 0 18px rgba(255, 255, 255, 0.92))",
            },
          },
          h(
            "svg",
            {
              className: "vep-soul-sway",
              width: 66,
              height: 88,
              viewBox: "0 0 48 64",
              style: { overflow: "visible" },
            },
            h("circle", {
              className: "vep-soul-halo",
              cx: 24,
              cy: 24,
              r: 25,
              fill: "rgba(255, 255, 255, 0.48)",
            }),
            h("circle", {
              cx: 24,
              cy: 24,
              r: 18,
              fill: "rgba(255, 255, 255, 0.65)",
            }),
            h("path", {
              d: "M24 5 C14.5 5 8 12.5 8 22.5 C8 31 12.5 37 16.5 43.5 C19 47.5 21.5 52.5 24 56.5 C26.5 52.5 29 47.5 31.5 43.5 C35.5 37 40 31 40 22.5 C40 12.5 33.5 5 24 5 Z",
              fill: "#FFFFFF",
              stroke: "rgba(255, 255, 255, 0.95)",
              strokeWidth: 1.5,
            }),
            h("circle", { cx: 19.5, cy: 21.5, r: 1.7, fill: "#251C36", opacity: 0.72 }),
            h("circle", { cx: 28.5, cy: 21.5, r: 1.7, fill: "#251C36", opacity: 0.72 }),
            h("circle", { cx: 24, cy: 29, r: 3.2, fill: "#FCE3B0", opacity: 0.85 })
          )
        ),

      // 4. LITTLE SOULS ("almitas") gently ascending through the clouds
      souls.map((s, idx) => {
        const core = s.gold
          ? "#FCE3B0"
          : dark
          ? "#FCFBFD"
          : "#FFFFFF";
        const glow = s.gold
          ? `rgba(242, 165, 65, ${(0.32 + clarity * 0.25).toFixed(2)})`
          : dark
          ? "rgba(207, 199, 220, 0.35)"
          : "rgba(90, 63, 134, 0.18)";
        const stroke = s.gold
          ? "rgba(242, 165, 65, 0.55)"
          : dark
          ? "rgba(252, 251, 253, 0.5)"
          : "rgba(90, 63, 134, 0.28)";
        const eyeColor = dark ? "#251C36" : "#5A3F86";

        return h(
          "div",
          {
            key: idx,
            className: "vep-soul",
            style: {
              position: "absolute",
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size * 1.35,
              "--soul-dur": s.dur,
              "--soul-delay": s.delay,
            },
          },
          h(
            "svg",
            {
              className: "vep-soul-sway",
              width: s.size,
              height: s.size * 1.35,
              viewBox: "0 0 32 42",
              style: { overflow: "visible" },
            },
            h("circle", {
              className: "vep-soul-halo",
              cx: 16,
              cy: 16,
              r: 14,
              fill: glow,
            }),
            h("path", {
              d: "M16 4 C10 4 6 9 6 15.5 C6 21 9 25 11.5 29 C13 31.5 14.5 34.5 16 37 C17.5 34.5 19 31.5 20.5 29 C23 25 26 21 26 15.5 C26 9 22 4 16 4 Z",
              fill: core,
              stroke: stroke,
              strokeWidth: 1,
            }),
            h("circle", { cx: 13.2, cy: 14.8, r: 1.15, fill: eyeColor, opacity: 0.72 }),
            h("circle", { cx: 18.8, cy: 14.8, r: 1.15, fill: eyeColor, opacity: 0.72 }),
            h("circle", {
              cx: 16,
              cy: 19.5,
              r: 2.2,
              fill: s.gold ? "#F2A541" : "#CFC7DC",
              opacity: 0.65,
            })
          )
        );
      })
    );
  }

  // Generate downloadable PNG story card (1080x1920)
  function renderStoryCardCanvas(communityCount) {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext("2d");

    // Background
    ctx.fillStyle = "#251C36";
    ctx.fillRect(0, 0, 1080, 1920);

    // Subtle radial glow behind candle
    const grad = ctx.createRadialGradient(540, 660, 20, 540, 660, 260);
    grad.addColorStop(0, "rgba(242, 165, 65, 0.24)");
    grad.addColorStop(1, "rgba(242, 165, 65, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(540, 660, 260, 0, Math.PI * 2);
    ctx.fill();

    // Header brand
    ctx.fillStyle = "#FCE3B0";
    ctx.font = "700 44px 'Alegreya Sans', 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Vaciemos el Purgatorio", 540, 200);

    // Candle outer flame
    ctx.fillStyle = "#F2A541";
    ctx.beginPath();
    ctx.moveTo(540, 520);
    ctx.bezierCurveTo(555, 580, 615, 635, 615, 700);
    ctx.arc(540, 700, 75, 0, Math.PI, false);
    ctx.bezierCurveTo(465, 650, 505, 595, 540, 520);
    ctx.fill();

    // Candle inner flame
    ctx.fillStyle = "#FCE3B0";
    ctx.beginPath();
    ctx.moveTo(540, 645);
    ctx.bezierCurveTo(550, 675, 572, 695, 572, 720);
    ctx.arc(540, 720, 32, 0, Math.PI, false);
    ctx.bezierCurveTo(508, 695, 530, 675, 540, 645);
    ctx.fill();

    // Wick
    ctx.fillStyle = "#CFC7DC";
    ctx.fillRect(535, 760, 10, 38);

    // Candle body
    ctx.fillStyle = "#FCFBFD";
    const bx = 450,
      by = 798,
      bw = 180,
      bh = 380,
      br = 28;
    ctx.beginPath();
    ctx.moveTo(bx + br, by);
    ctx.lineTo(bx + bw - br, by);
    ctx.quadraticCurveTo(bx + bw, by, bx + bw, by + br);
    ctx.lineTo(bx + bw, by + bh - br);
    ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw - br, by + bh);
    ctx.lineTo(bx + br, by + bh);
    ctx.quadraticCurveTo(bx, by + bh, bx, by + bh - br);
    ctx.lineTo(bx, by + br);
    ctx.quadraticCurveTo(bx, by, bx + br, by);
    ctx.fill();

    // Main quote
    ctx.fillStyle = "#FCFBFD";
    ctx.font = "700 84px 'Alegreya', Georgia, serif";
    const lines = [
      "Hoy ofrecí una",
      "indulgencia plenaria",
      "por los fieles difuntos",
    ];
    lines.forEach((line, i) => {
      ctx.fillText(line, 540, 1380 + i * 102);
    });

    // Subtext
    ctx.fillStyle = "#CFC7DC";
    ctx.font = "500 50px 'Alegreya Sans', 'Segoe UI', sans-serif";
    ctx.fillText(
      `${formatDotNumber(communityCount)} almas acompañadas hoy`,
      540,
      1740
    );

    ctx.fillStyle = "#B6ADC6";
    ctx.font = "400 42px 'Alegreya Sans', 'Segoe UI', sans-serif";
    ctx.fillText("Sumate con tu ofrenda en VEP", 540, 1825);

    return canvas;
  }

  const INITIAL_STATE = {
    screen: "invitacion", // invitacion | meta | pregunta | recordatorio | queEs | queHacer | cuando | metaRacha | registro | app | palabra | concedida | compartir
    tab: "inicio", // inicio | calendario | comunidad
    homeMode: "normal", // normal | fechaEspecial | cargando | error
    hasAccount: true,
    userName: "Lucía",
    userNickname: "Lu",
    userEmail: "lucia@ejemplo.com",
    experienceLevel: "practico", // nuevo | intermedio | practico
    parishName: "San Nicolás de Bari",
    parishDate: "6 dic",
    authMode: "hub", // hub | login | register
    regStep: 1, // 1..4
    communityCount: 3875,
    prayingCount: 1240,
    streak: 3,
    streakJustReset: false,
    recoveriesLeft: 3,
    dateLabel: "Miércoles 25 de noviembre",
    selectedWorkModal: null, // workId or null
    specialInfoModal: false,
    profileModal: false,
    completedTodayWorkId: null,
    shareReturnScreen: "concedida",
    ticketNumber: 3,
    intentionType: "most_needed", // most_needed | person
    intentionName: "",
    // Active offering state: null | { workId, steps: { confesion, obra, comunion, papa }, status: 'in_progress' | 'otro_dia' | 'vencida', daysLeft: number }
    offering: null,
    history: [
      { date: "22 nov", workTitle: "Santo Rosario" },
      { date: "19 nov", workTitle: "Adoración" },
      { date: "15 nov", workTitle: "Sagrada Escritura" },
    ],
  };

  function VepApp({ externalControlRef }) {
    const [state, setState] = useState(INITIAL_STATE);
    const [toast, setToast] = useState(null);

    // Hold-to-confirm & slide-to-confirm state for Palabra screen
    const [holdProgress, setHoldProgress] = useState(0);
    const [holding, setHolding] = useState(false);
    const [palabraDone, setPalabraDone] = useState(false);
    const [slideProgress, setSlideProgress] = useState(0);
    const [sliding, setSliding] = useState(false);
    const [stepBurst, setStepBurst] = useState(null);
    const holdFrameRef = useRef(null);
    const holdStartRef = useRef(0);
    const holdingLiveRef = useRef(false);
    const slideTrackRef = useRef(null);
    const slideStartXRef = useRef(0);
    const slidingLiveRef = useRef(false);
    const toastTimerRef = useRef(null);
    const stepBurstTimerRef = useRef(null);

    // Sky clarity (0..1): clears as prayers, 5-step progress, and streak grow
    const currentStepsDone = state.offering
      ? Object.values(state.offering.steps || {}).filter(Boolean).length +
        (state.completedTodayWorkId ? 1 : 0)
      : state.completedTodayWorkId
      ? 5
      : 0;
    const prayerProgress = Math.min(1, Math.max(0, (state.communityCount - 3875) / 8));
    const streakFactor = state.hasAccount ? Math.min(1, state.streak / 7) : 0;
    const stepsFactor = currentStepsDone / 5;
    let skyClarity = 0.14 + stepsFactor * 0.42 + streakFactor * 0.26 + prayerProgress * 0.22;
    if (state.homeMode === "error" || (state.streak === 0 && currentStepsDone === 0)) {
      skyClarity = Math.min(skyClarity, 0.16);
    }
    if (state.screen === "concedida" || state.completedTodayWorkId) {
      skyClarity = Math.max(skyClarity, 0.92);
    }
    skyClarity = Math.max(0.08, Math.min(1, skyClarity));

    function showToast(msg) {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      setToast(msg);
      toastTimerRef.current = setTimeout(() => setToast(null), 2600);
    }

    function patch(updates) {
      setState((prev) =>
        typeof updates === "function" ? { ...prev, ...updates(prev) } : { ...prev, ...updates }
      );
    }

    // Reset palabra local animation state whenever entering palabra fresh
    function openPalabra() {
      cancelAnimationFrame(holdFrameRef.current);
      holdingLiveRef.current = false;
      slidingLiveRef.current = false;
      setHoldProgress(0);
      setHolding(false);
      setSlideProgress(0);
      setSliding(false);
      setPalabraDone(false);
      patch({ screen: "palabra" });
    }

    // Expose preset triggers for optional demo toolbar in index.html
    useEffect(() => {
      if (!externalControlRef) return;
      externalControlRef.current = {
        getState: () => state,
        goPreset: (preset) => {
          cancelAnimationFrame(holdFrameRef.current);
          holdingLiveRef.current = false;
          setHoldProgress(0);
          setHolding(false);
          setPalabraDone(false);

          if (preset === "reset" || preset === "invitacion") {
            setState(INITIAL_STATE);
          } else if (preset === "meta") {
            patch({ screen: "meta" });
          } else if (preset === "pregunta") {
            patch({ screen: "pregunta" });
          } else if (preset === "recordatorio") {
            patch({ screen: "recordatorio" });
          } else if (preset === "queEs") {
            patch({ screen: "queEs" });
          } else if (preset === "metaRacha") {
            patch({ screen: "metaRacha" });
          } else if (preset === "registro") {
            patch({ screen: "registro" });
          } else if (preset === "inicio") {
            patch({
              screen: "app",
              tab: "inicio",
              homeMode: "normal",
              dateLabel: "Miércoles 25 de noviembre",
              offering: null,
              completedTodayWorkId: null,
              streakJustReset: false,
              streak: state.streak === 0 ? 3 : state.streak,
              selectedWorkModal: null,
              profileModal: false,
            });
          } else if (preset === "obraDetalle") {
            patch({
              screen: "app",
              tab: "inicio",
              homeMode: "normal",
              offering: null,
              completedTodayWorkId: null,
              selectedWorkModal: "rosario",
              profileModal: false,
            });
          } else if (preset === "fechaEspecial") {
            patch({
              screen: "app",
              tab: "inicio",
              homeMode: "fechaEspecial",
              dateLabel: "Lunes 2 de noviembre",
              offering: null,
              completedTodayWorkId: null,
              selectedWorkModal: null,
              profileModal: false,
            });
          } else if (preset === "cargando") {
            patch({
              screen: "app",
              tab: "inicio",
              homeMode: "cargando",
              offering: null,
              selectedWorkModal: null,
            });
          } else if (preset === "error") {
            patch({
              screen: "app",
              tab: "inicio",
              homeMode: "error",
              offering: null,
              selectedWorkModal: null,
            });
          } else if (preset === "ofrenda") {
            patch({
              screen: "app",
              tab: "inicio",
              homeMode: "normal",
              dateLabel: "Miércoles 25 de noviembre",
              selectedWorkModal: null,
              completedTodayWorkId: null,
              offering: {
                workId: "rosario",
                steps: { confesion: true, obra: true, comunion: false, papa: false },
                status: "in_progress",
                daysLeft: 20,
              },
            });
          } else if (preset === "palabra") {
            patch({
              dateLabel: "Martes 1 de diciembre",
              selectedWorkModal: null,
              offering: {
                workId: state.offering?.workId || "rosario",
                steps: { confesion: true, obra: true, comunion: true, papa: true },
                status: "in_progress",
                daysLeft: 14,
              },
              screen: "palabra",
            });
          } else if (preset === "concedida") {
            patch({
              screen: "concedida",
              completedTodayWorkId: state.offering?.workId || "rosario",
              offering: null,
            });
          } else if (preset === "compartir") {
            patch({
              screen: "compartir",
              shareReturnScreen: "concedida",
            });
          } else if (preset === "otroDia") {
            const currentWork = state.offering?.workId || "rosario";
            const currentSteps = state.offering?.steps || {
              confesion: true,
              obra: true,
              comunion: true,
              papa: false,
            };
            patch({
              screen: "app",
              tab: "inicio",
              homeMode: "normal",
              dateLabel: "Viernes 4 de diciembre",
              communityCount: 4102,
              selectedWorkModal: null,
              completedTodayWorkId: null,
              offering: {
                workId: currentWork,
                steps: currentSteps,
                status: "otro_dia",
                daysLeft: 11,
              },
            });
          } else if (preset === "vencida") {
            const currentWork = state.offering?.workId || "rosario";
            const currentSteps = state.offering?.steps || {
              confesion: true,
              obra: true,
              comunion: true,
              papa: false,
            };
            patch({
              screen: "app",
              tab: "inicio",
              homeMode: "normal",
              dateLabel: "Martes 15 de diciembre",
              communityCount: 2917,
              hasAccount: true,
              streak: state.streak > 0 ? state.streak : 3,
              selectedWorkModal: null,
              completedTodayWorkId: null,
              offering: {
                workId: currentWork,
                steps: currentSteps,
                status: "vencida",
                daysLeft: 0,
              },
            });
          } else if (preset === "sinRacha") {
            patch({
              screen: "app",
              tab: "inicio",
              homeMode: "normal",
              dateLabel: "Martes 15 de diciembre",
              communityCount: 2917,
              hasAccount: true,
              streak: 0,
              streakJustReset: true,
              offering: null,
              completedTodayWorkId: null,
              selectedWorkModal: null,
            });
          }
        },
      };
    });

    useEffect(() => {
      return () => {
        cancelAnimationFrame(holdFrameRef.current);
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      };
    }, []);

    // Shared completion handler for both hold-to-confirm and slide-to-confirm
    function completePalabra() {
      holdingLiveRef.current = false;
      slidingLiveRef.current = false;
      cancelAnimationFrame(holdFrameRef.current);
      setHoldProgress(1);
      setHolding(false);
      setSlideProgress(1);
      setSliding(false);
      setPalabraDone(true);
      if (navigator.vibrate) navigator.vibrate(18);
      setState((prev) => {
        const workId = prev.offering?.workId || "rosario";
        const workTitle = WORKS[workId]?.title || "Santo Rosario";
        const nextTicket = (prev.ticketNumber || 3) + 1;
        const privateIntention =
          prev.intentionType === "person" && prev.intentionName.trim()
            ? prev.intentionName.trim()
            : "El alma que más lo necesite";
        return {
          ...prev,
          communityCount: prev.communityCount + 1,
          prayingCount: prev.prayingCount + 1,
          streak: prev.hasAccount ? prev.streak + 1 : 0,
          streakJustReset: false,
          completedTodayWorkId: workId,
          ticketNumber: nextTicket,
          history: [
            {
              date: "Hoy",
              workTitle,
              ticketNumber: nextTicket,
              intentionLabel: privateIntention,
            },
            ...prev.history,
          ],
        };
      });
    }

    // Hold button handlers for Palabra
    const HOLD_MS = 1100;
    function startHold(e) {
      if (palabraDone || holdingLiveRef.current) return;
      if (
        e &&
        e.currentTarget &&
        e.pointerId != null &&
        e.currentTarget.setPointerCapture
      ) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (err) {}
      }
      holdingLiveRef.current = true;
      setHolding(true);
      holdStartRef.current = performance.now() - holdProgress * HOLD_MS;

      const tick = (now) => {
        if (!holdingLiveRef.current) return;
        const p = Math.min(1, (now - holdStartRef.current) / HOLD_MS);
        if (p >= 1) {
          completePalabra();
          return;
        }
        setHoldProgress(p);
        holdFrameRef.current = requestAnimationFrame(tick);
      };
      holdFrameRef.current = requestAnimationFrame(tick);
    }

    function stopHold() {
      if (palabraDone || !holdingLiveRef.current) return;
      holdingLiveRef.current = false;
      cancelAnimationFrame(holdFrameRef.current);
      setHolding(false);
      setHoldProgress(0);
    }

    // Mercado Pago-style slide-to-confirm handlers for Palabra (mouse + touch + pointer)
    function getClientX(e) {
      if (e.touches && e.touches.length > 0) return e.touches[0].clientX;
      if (e.changedTouches && e.changedTouches.length > 0) return e.changedTouches[0].clientX;
      return e.clientX;
    }

    function onSlideStart(e) {
      if (palabraDone || slidingLiveRef.current) return;
      if (e.cancelable) e.preventDefault();
      slidingLiveRef.current = true;
      slideStartXRef.current = getClientX(e);
      setSliding(true);
    }

    function updateSlideFromClientX(clientX) {
      if (!slidingLiveRef.current || palabraDone) return;
      const trackW = slideTrackRef.current ? slideTrackRef.current.clientWidth : 280;
      const maxTravel = Math.max(110, trackW - 60);
      const dx = Math.max(0, clientX - slideStartXRef.current);
      const p = Math.min(1, dx / maxTravel);
      setSlideProgress(p);
      if (p >= 0.80) {
        completePalabra();
      }
    }

    function onSlideEnd() {
      if (!slidingLiveRef.current || palabraDone) return;
      slidingLiveRef.current = false;
      setSliding(false);
      setSlideProgress(0);
    }

    useEffect(() => {
      if (!sliding) return;
      const handleMove = (e) => {
        if (!slidingLiveRef.current || palabraDone) return;
        if (e.cancelable) e.preventDefault();
        updateSlideFromClientX(getClientX(e));
      };
      const handleEnd = () => onSlideEnd();
      window.addEventListener("pointermove", handleMove, { passive: false });
      window.addEventListener("pointerup", handleEnd);
      window.addEventListener("pointercancel", handleEnd);
      window.addEventListener("touchmove", handleMove, { passive: false });
      window.addEventListener("touchend", handleEnd);
      window.addEventListener("touchcancel", handleEnd);
      return () => {
        window.removeEventListener("pointermove", handleMove);
        window.removeEventListener("pointerup", handleEnd);
        window.removeEventListener("pointercancel", handleEnd);
        window.removeEventListener("touchmove", handleMove);
        window.removeEventListener("touchend", handleEnd);
        window.removeEventListener("touchcancel", handleEnd);
      };
    }, [sliding, palabraDone]);

    // Helper actions
    function startWork(workId) {
      patch({
        selectedWorkModal: null,
        completedTodayWorkId: null,
        offering: {
          workId,
          steps: { confesion: false, obra: false, comunion: false, papa: false },
          status: "in_progress",
          daysLeft: 20,
        },
      });
    }

    function toggleStep(stepKey) {
      let nextDoneCount = 0;
      let wasChecked = false;
      setState((prev) => {
        if (!prev.offering) return prev;
        wasChecked = !!prev.offering.steps[stepKey];
        const nextSteps = {
          ...prev.offering.steps,
          [stepKey]: !wasChecked,
        };
        nextDoneCount = Object.values(nextSteps).filter(Boolean).length;
        return {
          ...prev,
          offering: {
            ...prev.offering,
            steps: nextSteps,
          },
        };
      });
      if (!wasChecked) {
        if (stepBurstTimerRef.current) clearTimeout(stepBurstTimerRef.current);
        setStepBurst({ key: stepKey, count: nextDoneCount, ts: Date.now() });
        stepBurstTimerRef.current = setTimeout(() => setStepBurst(null), 1100);
        if (nextDoneCount === 4) {
          showToast("¡4 de 5 pasos! Solo falta dar tu palabra para despejar el cielo");
        } else {
          showToast(`¡Paso ${nextDoneCount} de 5! El cielo se despeja un poco más`);
        }
      }
    }

    function retryFromError() {
      patch({ homeMode: "cargando" });
      setTimeout(() => {
        patch({ homeMode: "normal" });
      }, 950);
    }

    async function handleDownloadCard() {
      try {
        const canvas = renderStoryCardCanvas(state.communityCount);
        const url = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = url;
        a.download = "vep-ofrenda.png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast("Imagen descargada (1080×1920)");
      } catch (e) {
        showToast("Vista previa lista para capturar");
      }
    }

    async function handleShareCard() {
      try {
        const canvas = renderStoryCardCanvas(state.communityCount);
        const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
        if (
          blob &&
          navigator.share &&
          navigator.canShare &&
          navigator.canShare({
            files: [new File([blob], "vep-ofrenda.png", { type: "image/png" })],
          })
        ) {
          await navigator.share({
            files: [new File([blob], "vep-ofrenda.png", { type: "image/png" })],
            title: "Vaciemos el Purgatorio",
            text: "Hoy ofrecí una indulgencia plenaria por los fieles difuntos.",
          });
          return;
        }
      } catch (e) {}
      handleDownloadCard();
    }

    async function handleInvite() {
      const inviteText =
        "“Hoy ofrecí una indulgencia plenaria por las almas del purgatorio. ¿Me acompañás con la tuya?” — Vaciemos el Purgatorio";
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Vaciemos el Purgatorio",
            text: inviteText,
          });
          return;
        } catch (e) {}
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(inviteText);
          showToast("Invitación copiada al portapapeles");
          return;
        } catch (e) {}
      }
      showToast("Mensaje de invitación listo para enviar");
    }

    // --- Shared Header & Bottom Nav for main app screens ---
    function renderTopBar() {
      return h(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 48,
            flexShrink: 0,
          },
        },
        h("span", { style: { fontSize: 15, color: "#6A6378" } }, state.dateLabel),
        h(
          "button",
          {
            type: "button",
            onClick: () => patch({ profileModal: true }),
            className: "press",
            "aria-label": state.hasAccount ? "Abrir perfil" : "Abrir perfil (sin cuenta)",
            style: {
              display: "grid",
              placeItems: "center",
              width: 44,
              height: 44,
              marginRight: -4,
              border: 0,
              background: "transparent",
              cursor: "pointer",
            },
          },
          state.hasAccount
            ? h(
                "span",
                {
                  style: {
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "#5A3F86",
                    color: "#FCFBFD",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 700,
                    fontSize: 16,
                  },
                },
                state.userName.charAt(0).toUpperCase()
              )
            : h(
                "span",
                {
                  style: {
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "#E4DFEB",
                    color: "#5A3F86",
                    display: "grid",
                    placeItems: "center",
                  },
                },
                h(
                  "svg",
                  {
                    width: 20,
                    height: 20,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 1.75,
                    strokeLinecap: "round",
                    "aria-hidden": "true",
                  },
                  h("circle", { cx: 12, cy: 8, r: 4 }),
                  h("path", { d: "M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" })
                )
              )
        )
      );
    }

    function renderStatPills() {
      const litCandlesCount = Math.min(Math.max(state.streak, 0), 4);
      return h(
        "div",
        { style: { display: "flex", gap: 8, marginTop: 8, flexShrink: 0 } },
        h(
          "button",
          {
            type: "button",
            onClick: () => patch({ tab: "comunidad" }),
            className: "press tnum",
            style: {
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: 8,
              minHeight: 48,
              minWidth: 0,
              padding: "0 14px",
              border: 0,
              borderRadius: 14,
              background: "#251C36",
              color: "#FCFBFD",
              fontFamily: "inherit",
              cursor: "pointer",
              textAlign: "left",
            },
          },
          h(FlameIcon, { size: 20 }),
          h(
            "span",
            { style: { display: "flex", flexDirection: "column", lineHeight: 1.2 } },
            h(
              "span",
              { style: { fontSize: 17, fontWeight: 700 } },
              formatDotNumber(state.communityCount)
            ),
            h("span", { style: { fontSize: 13, color: "#CFC7DC" } }, "almas hoy · ejemplo")
          )
        ),
        state.hasAccount
          ? h(
              "button",
              {
                type: "button",
                onClick: () => patch({ tab: "calendario" }),
                className: state.streak >= 1 ? "press tnum vep-streak-aura" : "press tnum",
                style: {
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: state.streak === 0 ? 10 : 8,
                  minHeight: 48,
                  padding: "0 14px",
                  border: state.streak >= 3 ? "1.5px solid rgba(242, 165, 65, 0.55)" : 0,
                  borderRadius: 14,
                  background: "#FCFBFD",
                  color: "#251C36",
                  fontFamily: "inherit",
                  cursor: "pointer",
                  textAlign: "left",
                },
              },
              state.streak === 0
                ? h(MiniCandle, { lit: false })
                : h(
                    "span",
                    { style: { display: "flex", gap: 3 }, "aria-hidden": "true" },
                    Array.from({ length: litCandlesCount }).map((_, idx) =>
                      h(MiniCandle, { key: idx, lit: true })
                    )
                  ),
              h(
                "span",
                { style: { display: "flex", flexDirection: "column", lineHeight: 1.2 } },
                h(
                  "span",
                  { style: { fontSize: 17, fontWeight: 700 } },
                  `${state.streak} ${state.streak === 1 ? "ofrenda" : "ofrendas"}`
                ),
                h(
                  "span",
                  {
                    style: {
                      fontSize: 13,
                      color: state.streak >= 3 ? "#8A5308" : "#6A6378",
                      fontWeight: state.streak >= 3 ? 700 : 400,
                    },
                  },
                  state.streak >= 5
                    ? "luz intensa · +almas"
                    : state.streak >= 3
                    ? `cielo claro · x${state.streak}`
                    : state.streak >= 1
                    ? "llama viva"
                    : "tu racha"
                )
              )
            )
          : h(
              "button",
              {
                type: "button",
                onClick: () => patch({ profileModal: true }),
                className: "press",
                style: {
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  minHeight: 48,
              minWidth: 0,
                  padding: "0 14px",
                  border: 0,
                  borderRadius: 14,
                  background: "#FCFBFD",
                  color: "#251C36",
                  fontFamily: "inherit",
                  cursor: "pointer",
                  textAlign: "left",
                },
              },
              h(MiniCandle, { lit: false }),
              h(
                "span",
                { style: { display: "flex", flexDirection: "column", lineHeight: 1.2 } },
                h("span", { style: { fontSize: 15, fontWeight: 700 } }, "Sin cuenta"),
                h("span", { style: { fontSize: 13, color: "#5A3F86" } }, "guardar racha")
              )
            )
      );
    }

    function renderBottomNav() {
      const items = [
        {
          id: "inicio",
          label: "Inicio",
          icon: (active) =>
            active
              ? h(FlameIcon, { size: 22, darkOnly: false })
              : h(
                  "svg",
                  {
                    width: 24,
                    height: 24,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 1.75,
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                  },
                  h("path", {
                    d: "M12 2.5c.6 3.2 5.5 6.6 5.5 11.3a5.5 5.5 0 0 1-11 0c0-2.4 1.3-4.2 2.6-5.6.2 1.6.9 2.7 2 3.2-.4-3 .3-6 .9-8.9z",
                  })
                ),
        },
        {
          id: "calendario",
          label: "Calendario",
          icon: () =>
            h(
              "svg",
              {
                width: 24,
                height: 24,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 1.75,
                strokeLinecap: "round",
                "aria-hidden": "true",
              },
              h("rect", { x: 4, y: 5, width: 16, height: 15, rx: 2 }),
              h("path", { d: "M4 10h16M9 3v4M15 3v4" })
            ),
        },
        {
          id: "comunidad",
          label: "Comunidad",
          icon: () =>
            h(
              "svg",
              {
                width: 24,
                height: 24,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 1.75,
                strokeLinecap: "round",
                "aria-hidden": "true",
              },
              h("circle", { cx: 9, cy: 8, r: 3 }),
              h("circle", { cx: 17, cy: 9, r: 2.5 }),
              h("path", { d: "M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5.5" })
            ),
        },
      ];

      return h(
        "div",
        {
          style: {
            position: "sticky",
            bottom: 0,
            zIndex: 20,
            padding: "14px 16px 16px",
            background:
              "linear-gradient(180deg, rgba(22, 15, 36, 0) 0%, rgba(22, 15, 36, 0.58) 46%, rgba(15, 9, 26, 0.88) 100%)",
            flexShrink: 0,
            pointerEvents: "none",
          },
        },
        h(
          "nav",
          {
            "aria-label": "Secciones",
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 4,
              padding: 5,
              borderRadius: 999,
              background: "rgba(24, 17, 38, 0.90)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(252, 251, 253, 0.14)",
              boxShadow:
                "0 14px 32px rgba(12, 8, 22, 0.5), 0 0 24px rgba(37, 28, 54, 0.35)",
              pointerEvents: "auto",
            },
          },
          items.map((item) => {
            const active = state.tab === item.id;
            return h(
              "button",
              {
                key: item.id,
                type: "button",
                onClick: () => patch({ tab: item.id }),
                "aria-current": active ? "page" : undefined,
                className: "press",
                style: {
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                  height: 52,
                  border: 0,
                  borderRadius: 999,
                  background: active ? "rgba(252, 251, 253, 0.13)" : "transparent",
                  fontFamily: "inherit",
                  color: active ? "#FCE3B0" : "#B6ADC6",
                  fontSize: 12,
                  fontWeight: active ? 700 : 500,
                  cursor: "pointer",
                  transition: "background-color 180ms ease, color 180ms ease",
                },
              },
              item.icon(active),
              item.label
            );
          })
        )
      );
    }

    // --- 1 · ENTRADA Y ONBOARDING SCREENS ---
    function renderInvitacion() {
      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            padding: "32px 20px 24px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
        h(
          "div",
          { style: { display: "flex", alignItems: "center", gap: 8 } },
          h(FlameIcon, { size: 22 }),
          h(
            "span",
            { style: { fontSize: 15, fontWeight: 700, letterSpacing: "0.01em" } },
            "Vaciemos el Purgatorio"
          )
        ),
        h(
          "div",
          {
            style: {
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 28,
            },
          },
          h(
            "div",
            { style: { display: "flex", alignItems: "center", gap: 12 } },
            h(
              "div",
              {
                style: {
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#5A3F86",
                  color: "#FCFBFD",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 700,
                  fontSize: 19,
                },
              },
              "A"
            ),
            h(
              "div",
              { style: { display: "flex", flexDirection: "column" } },
              h("span", { style: { fontSize: 17, fontWeight: 700 } }, "Ana Ferreyra"),
              h(
                "span",
                { style: { fontSize: 15, color: "#6A6378" } },
                "te invitó a rezar por los difuntos"
              )
            )
          ),
          h(
            "blockquote",
            {
              className: "serif",
              style: {
                margin: 0,
                fontSize: 28,
                lineHeight: 1.25,
                fontWeight: 500,
                textWrap: "pretty",
              },
            },
            "“Hoy ofrecí una indulgencia plenaria por las almas del purgatorio. ¿Me acompañás con la tuya?”"
          ),
          h(
            "p",
            {
              style: {
                margin: 0,
                fontSize: 17,
                lineHeight: 1.55,
                color: "#3E3550",
                textWrap: "pretty",
              },
            },
            "VEP te guía paso a paso para ofrecer indulgencias plenarias por todos los fieles difuntos. Sin cuenta, sin nombres."
          )
        ),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 8 } },
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ screen: "meta" }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 52,
                border: 0,
                borderRadius: 14,
                background: "#251C36",
                color: "#FCFBFD",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 17,
                cursor: "pointer",
              },
            },
            "Empezar"
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ screen: "registro", authMode: "login", regStep: 1 }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 48,
                border: 0,
                borderRadius: 14,
                background: "transparent",
                color: "#5A3F86",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 17,
                cursor: "pointer",
              },
            },
            "Ya tengo cuenta"
          )
        )
      );
    }

    function renderMeta() {
      const pct = ((state.communityCount / 170000) * 100).toFixed(1).replace(".", ",");
      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#251C36",
            color: "#FCFBFD",
            display: "flex",
            flexDirection: "column",
            padding: "28px 20px 24px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: true, variant: "rich", skyClarity, streak: state.streak }),
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 44,
            },
          },
          h(StepDots, { activeIndex: 0, dark: true }),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ screen: "app", tab: "inicio" }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                height: 44,
                padding: "0 4px",
                border: 0,
                background: "transparent",
                color: "#FCE3B0",
                fontFamily: "inherit",
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer",
              },
            },
            "Saltar"
          )
        ),
        h(
          "div",
          {
            style: {
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 20,
            },
          },
          h(FlameIcon, { size: 56 }),
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 4 } },
            h(
              "span",
              {
                className: "tnum",
                style: {
                  fontSize: 64,
                  lineHeight: 1,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                },
              },
              formatDotNumber(state.communityCount)
            ),
            h(
              "span",
              { style: { fontSize: 20, lineHeight: 1.3, fontWeight: 500 } },
              "almas acompañadas hoy"
            )
          ),
          h(
            "p",
            {
              className: "serif",
              style: {
                margin: 0,
                fontSize: 28,
                lineHeight: 1.25,
                fontWeight: 500,
                textWrap: "pretty",
              },
            },
            "Cada día parten unas 170.000 personas. Queremos acompañar a cada una con una ofrenda."
          ),
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 8, marginTop: 8 } },
            h(
              "div",
              {
                style: {
                  height: 6,
                  borderRadius: 3,
                  background: "#3C3152",
                  overflow: "hidden",
                },
              },
              h("div", {
                style: {
                  width: `${Math.max(2.3, (state.communityCount / 170000) * 100)}%`,
                  height: "100%",
                  background: "#F2A541",
                },
              })
            ),
            h(
              "div",
              {
                className: "tnum",
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 15,
                  color: "#CFC7DC",
                },
              },
              h("span", null, `${pct} % de la meta de hoy`),
              h("span", null, `${formatDotNumber(state.prayingCount)} personas rezando`)
            )
          )
        ),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 16 } },
          h(
            "p",
            { style: { margin: 0, fontSize: 13, lineHeight: 1.45, color: "#B6ADC6" } },
            "Cifras de la comunidad: ejemplo. Partidas por día: estimación ONU DESA."
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ screen: "pregunta" }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 52,
                border: 0,
                borderRadius: 14,
                background: "#FCFBFD",
                color: "#251C36",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 17,
                cursor: "pointer",
              },
            },
            "Seguir"
          )
        )
      );
    }

    function renderPregunta() {
      const options = [
        {
          title: "Sí, ya sé",
          sub: "Ver solo el recordatorio de los 5 pasos",
          target: "recordatorio",
        },
        {
          title: "Más o menos",
          sub: "Repasar qué es, qué hacer y cuándo",
          target: "queEs",
        },
        {
          title: "No",
          sub: "Explicámelo desde el principio",
          target: "queEs",
        },
      ];

      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            padding: "28px 20px 24px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 44,
            },
          },
          h(StepDots, { activeIndex: 1 }),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ screen: "app", tab: "inicio" }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                height: 44,
                padding: "0 4px",
                border: 0,
                background: "transparent",
                color: "#5A3F86",
                fontFamily: "inherit",
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer",
              },
            },
            "Saltar"
          )
        ),
        h(
          "div",
          {
            style: {
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 12,
            },
          },
          h(
            "h1",
            {
              className: "serif",
              style: {
                margin: 0,
                fontSize: 34,
                lineHeight: 1.15,
                fontWeight: 700,
                textWrap: "balance",
              },
            },
            "¿Ya sabés cómo funciona una indulgencia plenaria?"
          ),
          h(
            "p",
            { style: { margin: 0, fontSize: 17, lineHeight: 1.5, color: "#6A6378" } },
            "Así te mostramos lo que te sirve, nada más."
          )
        ),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 12 } },
          options.map((opt, idx) =>
            h(
              "button",
              {
                key: idx,
                type: "button",
                onClick: () => patch({ screen: opt.target }),
                className: "press opt",
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  minHeight: 60,
                  padding: "0 20px",
                  borderRadius: 14,
                  background: "#FCFBFD",
                  border: "1.5px solid #D9D3E2",
                  color: "#251C36",
                  fontFamily: "inherit",
                  textAlign: "left",
                  cursor: "pointer",
                },
              },
              h(
                "span",
                { style: { display: "flex", flexDirection: "column" } },
                h("span", { style: { fontSize: 17, fontWeight: 700 } }, opt.title),
                h("span", { style: { fontSize: 15, color: "#6A6378" } }, opt.sub)
              ),
              h(ChevronRight, { color: "#251C36" })
            )
          )
        )
      );
    }

    function renderRecordatorio() {
      const steps = [
        {
          title: "Confesión",
          desc: "Puede ser unos días antes o después.",
          svg: h(
            "svg",
            {
              width: 24,
              height: 24,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "#5A3F86",
              strokeWidth: 1.75,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              "aria-hidden": "true",
            },
            h("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }),
            h("rect", { x: 5, y: 11, width: 14, height: 10, rx: 2 }),
            h("path", { d: "M12 15v2" })
          ),
        },
        {
          title: "La obra",
          desc: "Rosario, adoración, Biblia o Vía Crucis; en fechas especiales, la del día.",
          svg: h(WorkIcon, { id: "escritura" }),
        },
        {
          title: "Comunión",
          desc: "Mejor el mismo día de la obra.",
          svg: h(
            "svg",
            {
              width: 24,
              height: 24,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "#5A3F86",
              strokeWidth: 1.75,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              "aria-hidden": "true",
            },
            h("circle", { cx: 12, cy: 9, r: 5 }),
            h("path", { d: "M9 21h6" }),
            h("path", { d: "M12 14v7" })
          ),
        },
        {
          title: "Intenciones del Papa",
          desc: "Por ejemplo, un Padrenuestro y un Avemaría.",
          svg: h(WorkIcon, { id: "viacrucis" }),
        },
        {
          title: "Tu palabra de desapego · al final",
          desc: "Das tu palabra de que actuaste desapegado de todo pecado, incluso venial.",
          svg: h(FlameIcon, { size: 24 }),
        },
      ];

      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            padding: "28px 20px 24px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 44,
            },
          },
          h(BackButton, { onClick: () => patch({ screen: "pregunta" }) }),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ screen: "app", tab: "inicio" }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                height: 44,
                padding: "0 4px",
                border: 0,
                background: "transparent",
                color: "#5A3F86",
                fontFamily: "inherit",
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer",
              },
            },
            "Saltar"
          )
        ),
        h(
          "h1",
          {
            className: "serif",
            style: { margin: "16px 0 8px", fontSize: 34, lineHeight: 1.15, fontWeight: 700 },
          },
          "Los cinco pasos"
        ),
        h(
          "p",
          {
            style: {
              margin: "0 0 24px",
              fontSize: 17,
              lineHeight: 1.5,
              color: "#6A6378",
              textWrap: "pretty",
            },
          },
          "Los hacés en el orden que quieras, dentro del plazo de tu ofrenda. Tu palabra de desapego va al final."
        ),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", borderTop: "1px solid #DDD7E5" } },
          steps.map((s, idx) =>
            h(
              "div",
              {
                key: idx,
                style: {
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                  padding: "16px 0",
                  borderBottom: "1px solid #DDD7E5",
                },
              },
              s.svg,
              h(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: 2 } },
                h("span", { style: { fontSize: 17, fontWeight: 700 } }, s.title),
                h(
                  "span",
                  { style: { fontSize: 15, lineHeight: 1.4, color: "#6A6378" } },
                  s.desc
                )
              )
            )
          )
        ),
        h("div", { style: { flex: 1 } }),
        h(
          "button",
          {
            type: "button",
            onClick: () => patch({ screen: "metaRacha" }),
            className: "press",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 52,
              border: 0,
              borderRadius: 14,
              background: "#251C36",
              color: "#FCFBFD",
              fontFamily: "inherit",
              fontWeight: 700,
              fontSize: 17,
              cursor: "pointer",
            },
          },
          "Seguir"
        )
      );
    }

    function renderQueEs() {
      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            padding: "28px 20px 24px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 44,
            },
          },
          h(BackButton, { onClick: () => patch({ screen: "pregunta" }) }),
          h("span", { className: "tnum", style: { fontSize: 15, color: "#6A6378" } }, "1 de 3"),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ screen: "app", tab: "inicio" }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                height: 44,
                padding: "0 4px",
                border: 0,
                background: "transparent",
                color: "#5A3F86",
                fontFamily: "inherit",
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer",
              },
            },
            "Saltar"
          )
        ),
        h(
          "div",
          {
            style: {
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 20,
              paddingTop: 24,
            },
          },
          h(
            "h1",
            {
              className: "serif",
              style: { margin: 0, fontSize: 34, lineHeight: 1.15, fontWeight: 700 },
            },
            "Qué es"
          ),
          h(
            "p",
            {
              className: "serif",
              style: {
                margin: 0,
                fontSize: 24,
                lineHeight: 1.35,
                fontWeight: 500,
                textWrap: "pretty",
              },
            },
            "Una indulgencia plenaria remite toda la pena temporal que queda por pecados ya perdonados."
          ),
          h(
            "p",
            {
              style: {
                margin: 0,
                fontSize: 17,
                lineHeight: 1.55,
                color: "#3E3550",
                textWrap: "pretty",
              },
            },
            "La Iglesia permite obtenerla para uno mismo u ofrecerla por los difuntos. En VEP cada ofrenda es por todos los fieles difuntos: no elegís a quién, rezás por todos."
          ),
          h(
            "p",
            { style: { margin: 0, fontSize: 15, color: "#6A6378" } },
            "Catecismo de la Iglesia Católica, 1471"
          )
        ),
        h(
          "button",
          {
            type: "button",
            onClick: () => patch({ screen: "queHacer" }),
            className: "press",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 52,
              border: 0,
              borderRadius: 14,
              background: "#251C36",
              color: "#FCFBFD",
              fontFamily: "inherit",
              fontWeight: 700,
              fontSize: 17,
              cursor: "pointer",
            },
          },
          "Seguir"
        )
      );
    }

    function renderQueHacer() {
      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            padding: "28px 20px 24px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 44,
            },
          },
          h(BackButton, { onClick: () => patch({ screen: "queEs" }) }),
          h("span", { className: "tnum", style: { fontSize: 15, color: "#6A6378" } }, "2 de 3"),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ screen: "app", tab: "inicio" }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                height: 44,
                padding: "0 4px",
                border: 0,
                background: "transparent",
                color: "#5A3F86",
                fontFamily: "inherit",
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer",
              },
            },
            "Saltar"
          )
        ),
        h(
          "h1",
          {
            className: "serif",
            style: { margin: "24px 0 8px", fontSize: 34, lineHeight: 1.15, fontWeight: 700 },
          },
          "Qué hay que hacer"
        ),
        h(
          "p",
          {
            style: {
              margin: "0 0 24px",
              fontSize: 17,
              lineHeight: 1.5,
              color: "#6A6378",
              textWrap: "pretty",
            },
          },
          "Una obra con indulgencia y cuatro condiciones. Si falta alguna, la indulgencia es parcial."
        ),
        h(
          "div",
          {
            style: {
              background: "#FCFBFD",
              borderRadius: 24,
              padding: 20,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            },
          },
          h(
            "span",
            { style: { fontSize: 15, fontWeight: 700, color: "#5A3F86" } },
            "La obra, una de estas"
          ),
          h(
            "div",
            { style: { display: "flex", flexWrap: "wrap", gap: 8 } },
            ["Santo Rosario", "Adoración, 30 min", "Biblia, 30 min", "Vía Crucis"].map((lbl) =>
              h(
                "span",
                {
                  key: lbl,
                  style: {
                    padding: "8px 12px",
                    borderRadius: 10,
                    background: "#EEEAF4",
                    fontSize: 15,
                  },
                },
                lbl
              )
            )
          )
        ),
        h(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: 14,
              padding: "24px 4px 0",
            },
          },
          h(
            "span",
            { style: { fontSize: 15, fontWeight: 700, color: "#5A3F86" } },
            "Y las cuatro condiciones"
          ),
          h("span", { style: { fontSize: 17, lineHeight: 1.4 } }, "Confesarte"),
          h("span", { style: { fontSize: 17, lineHeight: 1.4 } }, "Comulgar"),
          h(
            "span",
            { style: { fontSize: 17, lineHeight: 1.4 } },
            "Rezar por las intenciones del Papa"
          ),
          h(
            "span",
            { style: { fontSize: 17, lineHeight: 1.4 } },
            "Estar desapegado de todo pecado, incluso venial"
          )
        ),
        h("div", { style: { flex: 1 } }),
        h(
          "button",
          {
            type: "button",
            onClick: () => patch({ screen: "cuando" }),
            className: "press",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 52,
              border: 0,
              borderRadius: 14,
              background: "#251C36",
              color: "#FCFBFD",
              fontFamily: "inherit",
              fontWeight: 700,
              fontSize: 17,
              cursor: "pointer",
            },
          },
          "Seguir"
        )
      );
    }

    function renderCuando() {
      const specialDates = [
        ["29 jun", "San Pedro y San Pablo"],
        ["2 ago", "Porciúncula"],
        ["1 al 8 nov", "Octava de difuntos"],
        ["31 dic", "Fin de año"],
      ];

      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            padding: "28px 20px 24px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 44,
            },
          },
          h(BackButton, { onClick: () => patch({ screen: "queHacer" }) }),
          h("span", { className: "tnum", style: { fontSize: 15, color: "#6A6378" } }, "3 de 3"),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ screen: "app", tab: "inicio" }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                height: 44,
                padding: "0 4px",
                border: 0,
                background: "transparent",
                color: "#5A3F86",
                fontFamily: "inherit",
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer",
              },
            },
            "Saltar"
          )
        ),
        h(
          "h1",
          {
            className: "serif",
            style: { margin: "24px 0 20px", fontSize: 34, lineHeight: 1.15, fontWeight: 700 },
          },
          "Cuándo"
        ),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 20 } },
          h(
            "div",
            { style: { display: "flex", gap: 16, alignItems: "baseline" } },
            h(
              "span",
              {
                className: "tnum serif",
                style: { fontSize: 34, fontWeight: 700, color: "#5A3F86", width: 44, flex: "none" },
              },
              "1"
            ),
            h(
              "p",
              { style: { margin: 0, fontSize: 17, lineHeight: 1.5 } },
              "indulgencia plenaria por día, como máximo."
            )
          ),
          h(
            "div",
            { style: { display: "flex", gap: 16, alignItems: "baseline" } },
            h(
              "span",
              {
                className: "tnum serif",
                style: { fontSize: 34, fontWeight: 700, color: "#5A3F86", width: 44, flex: "none" },
              },
              "20"
            ),
            h(
              "p",
              { style: { margin: 0, fontSize: 17, lineHeight: 1.5 } },
              "días tenés para completar los cinco pasos de cada ofrenda. Si se vence, empezás otra."
            )
          )
        ),
        h(
          "div",
          {
            style: {
              marginTop: 28,
              paddingTop: 20,
              borderTop: "1px solid #DDD7E5",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            },
          },
          h("span", { style: { fontSize: 17, fontWeight: 700 } }, "Fechas con obra propia"),
          h(
            "div",
            {
              className: "tnum",
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 8,
              },
            },
            specialDates.map(([d, label]) =>
              h(
                "div",
                {
                  key: d,
                  style: {
                    padding: 12,
                    borderRadius: 10,
                    background: "#FCFBFD",
                    display: "flex",
                    flexDirection: "column",
                  },
                },
                h("span", { style: { fontSize: 17, fontWeight: 700 } }, d),
                h("span", { style: { fontSize: 15, color: "#6A6378" } }, label)
              )
            )
          ),
          h(
            "span",
            { style: { fontSize: 15, lineHeight: 1.45, color: "#6A6378" } },
            "Y la fiesta del patrono de tu parroquia, si la cargás en tu perfil."
          )
        ),
        h("div", { style: { flex: 1 } }),
        h(
          "button",
          {
            type: "button",
            onClick: () => patch({ screen: "metaRacha" }),
            className: "press",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 52,
              border: 0,
              borderRadius: 14,
              background: "#251C36",
              color: "#FCFBFD",
              fontFamily: "inherit",
              fontWeight: 700,
              fontSize: 17,
              cursor: "pointer",
            },
          },
          "Seguir"
        )
      );
    }

    function renderMetaRacha() {
      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            padding: "28px 20px 24px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 44,
            },
          },
          h(StepDots, { activeIndex: 2 }),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ screen: "app", tab: "inicio" }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                height: 44,
                padding: "0 4px",
                border: 0,
                background: "transparent",
                color: "#5A3F86",
                fontFamily: "inherit",
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer",
              },
            },
            "Saltar"
          )
        ),
        h(
          "div",
          {
            className: "tnum",
            style: {
              marginTop: 16,
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 1,
              background: "#DDD7E5",
              borderRadius: 16,
              overflow: "hidden",
            },
          },
          [
            [formatDotNumber(state.communityCount), "almas hoy"],
            [formatDotNumber(state.prayingCount), "personas rezando"],
            ["170.000", "partidas por día"],
          ].map(([num, label]) =>
            h(
              "div",
              {
                key: label,
                style: {
                  background: "#FCFBFD",
                  padding: "14px 12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                },
              },
              h("span", { style: { fontSize: 20, fontWeight: 700 } }, num),
              h("span", { style: { fontSize: 13, lineHeight: 1.3, color: "#6A6378" } }, label)
            )
          )
        ),
        h(
          "span",
          { style: { marginTop: 8, fontSize: 13, color: "#6A6378" } },
          "Cifras de la comunidad: ejemplo."
        ),
        h(
          "div",
          {
            style: {
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 24,
            },
          },
          h(
            "div",
            {
              style: { display: "flex", alignItems: "flex-end", gap: 14, height: 96 },
              role: "img",
              "aria-label": "Una racha de tres ofrendas: tres velas encendidas y dos apagadas",
            },
            h(TallCandle, { lit: true }),
            h(TallCandle, { lit: true }),
            h(TallCandle, { lit: true }),
            h(TallCandle, { lit: false }),
            h(TallCandle, { lit: false })
          ),
          h(
            "h1",
            {
              className: "serif",
              style: { margin: 0, fontSize: 34, lineHeight: 1.15, fontWeight: 700 },
            },
            "Tu racha"
          ),
          h(
            "p",
            {
              style: {
                margin: 0,
                fontSize: 17,
                lineHeight: 1.55,
                color: "#3E3550",
                textWrap: "pretty",
              },
            },
            "Cada ofrenda que completás enciende una vela más. Si una vence, la racha se corta; al día siguiente podés recuperarla hasta tres veces por mes."
          ),
          h(
            "p",
            { style: { margin: 0, fontSize: 15, color: "#6A6378" } },
            "La racha necesita una cuenta."
          )
        ),
        h(
          "button",
          {
            type: "button",
            onClick: () => patch({ screen: "registro" }),
            className: "press",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 52,
              border: 0,
              borderRadius: 14,
              background: "#251C36",
              color: "#FCFBFD",
              fontFamily: "inherit",
              fontWeight: 700,
              fontSize: 17,
              cursor: "pointer",
            },
          },
          "Seguir"
        )
      );
    }

    function renderRegistro() {
      const mode = state.authMode || "hub";
      const step = state.regStep || 1;
      const inputStyle = {
        width: "100%",
        height: 48,
        padding: "0 14px",
        borderRadius: 12,
        border: "1.5px solid #D5CEE0",
        background: "#FCFBFD",
        color: "#251C36",
        fontFamily: "inherit",
        fontSize: 16,
        userSelect: "text",
      };

      function finishRegister(skipParish = false) {
        const finalName = (state.userNickname || state.userName || "Lucía").trim();
        patch({
          hasAccount: true,
          userName: (state.userName || "Lucía").trim(),
          userNickname: (state.userNickname || "").trim(),
          parishName: skipParish ? state.parishName : (state.parishName || "Tu parroquia").trim(),
          streak: state.streak > 0 ? state.streak : 1,
          authMode: "hub",
          regStep: 1,
          screen: "app",
          tab: "inicio",
        });
        showToast(`¡Bienvenido/a, ${finalName}! Tu cuenta ya está lista`);
      }

      // --- LOGIN VIEW ---
      if (mode === "login") {
        return h(
          "div",
          {
            className: "sans vep-screen",
            style: {
              width: "100%",
              minHeight: "var(--vep-vh, 100dvh)",
              background: "#F3F1F5",
              color: "#251C36",
              display: "flex",
              flexDirection: "column",
              padding: "28px 20px 24px",
              overflowX: "clip",
              position: "relative",
              isolation: "isolate",
            },
          },
          h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
          h(
            "div",
            { style: { display: "flex", alignItems: "center", justifyContent: "space-between", height: 44 } },
            h(BackButton, { onClick: () => patch({ authMode: "hub" }) }),
            h("span", { style: { fontSize: 14, fontWeight: 700, color: "#5A3F86" } }, "Iniciar sesión")
          ),
          h(
            "h1",
            { className: "serif", style: { margin: "28px 0 8px", fontSize: 34, lineHeight: 1.15, fontWeight: 700 } },
            "Qué bueno verte de nuevo"
          ),
          h(
            "p",
            { style: { margin: "0 0 24px", fontSize: 16, lineHeight: 1.5, color: "#6A6378" } },
            "Entrá con tu mail o con Google para recuperar tu racha y tu registro privado."
          ),
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 14 } },
            h(
              "label",
              { style: { display: "flex", flexDirection: "column", gap: 6 } },
              h("span", { style: { fontSize: 14, fontWeight: 700 } }, "Tu mail"),
              h("input", {
                type: "email",
                value: state.userEmail,
                onChange: (e) => patch({ userEmail: e.target.value }),
                placeholder: "tu@mail.com",
                style: inputStyle,
              })
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => {
                  const display = (state.userNickname || state.userName || "Lucía").trim();
                  patch({
                    hasAccount: true,
                    streak: state.streak > 0 ? state.streak : 3,
                    authMode: "hub",
                    screen: "app",
                    tab: "inicio",
                  });
                  showToast(`Sesión iniciada como ${display}`);
                },
                className: "press",
                style: {
                  height: 52,
                  border: 0,
                  borderRadius: 14,
                  background: "#251C36",
                  color: "#FCFBFD",
                  fontFamily: "inherit",
                  fontWeight: 700,
                  fontSize: 17,
                  cursor: "pointer",
                },
              },
              "Entrar con mi mail"
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => {
                  const display = (state.userNickname || state.userName || "Lucía").trim();
                  patch({
                    hasAccount: true,
                    streak: state.streak > 0 ? state.streak : 3,
                    authMode: "hub",
                    screen: "app",
                    tab: "inicio",
                  });
                  showToast(`Sesión iniciada con Google (${display})`);
                },
                className: "press",
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  height: 50,
                  borderRadius: 14,
                  border: "1.5px solid #251C36",
                  background: "transparent",
                  color: "#251C36",
                  fontFamily: "inherit",
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: "pointer",
                },
              },
              "Entrar con Google"
            )
          ),
          h("div", { style: { flex: 1 } }),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ authMode: "register", regStep: 1 }),
              className: "press",
              style: {
                height: 44,
                border: 0,
                background: "transparent",
                color: "#5A3F86",
                fontFamily: "inherit",
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
              },
            },
            "¿Sos nuevo/a? Crear una cuenta"
          )
        );
      }

      // --- 4-STEP FRIENDLY REGISTER VIEW ---
      if (mode === "register") {
        const expOptions = [
          {
            id: "nuevo",
            title: "Soy nuevo/a en esto",
            sub: "Recién empiezo o nunca ofrecí una indulgencia; quiero guía paso a paso.",
          },
          {
            id: "intermedio",
            title: "Ya sabía algo, pero me cuesta",
            sub: "Conozco la idea, quiero recordatorios simples para no olvidarme.",
          },
          {
            id: "practico",
            title: "Practico seguido / muy católico/a",
            sub: "Ya tengo el hábito de confesarme, comulgar y rezar; voy directo.",
          },
        ];

        return h(
          "div",
          {
            className: "sans vep-screen",
            style: {
              width: "100%",
              minHeight: "var(--vep-vh, 100dvh)",
              background: "#F3F1F5",
              color: "#251C36",
              display: "flex",
              flexDirection: "column",
              padding: "28px 20px 24px",
              overflowX: "clip",
              position: "relative",
              isolation: "isolate",
            },
          },
          h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
          h(
            "div",
            { style: { display: "flex", alignItems: "center", justifyContent: "space-between", height: 44 } },
            h(BackButton, {
              onClick: () =>
                step > 1 ? patch({ regStep: step - 1 }) : patch({ authMode: "hub" }),
            }),
            h(
              "span",
              { className: "tnum", style: { fontSize: 13, fontWeight: 700, color: "#5A3F86" } },
              `Paso ${step} de 4`
            )
          ),
          h(
            "div",
            { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, marginTop: 6 } },
            [1, 2, 3, 4].map((idx) =>
              h("span", {
                key: idx,
                style: {
                  height: 4,
                  borderRadius: 2,
                  background: idx <= step ? "#5A3F86" : "#DDD7E5",
                  transition: "background-color 180ms ease",
                },
              })
            )
          ),

          step === 1 &&
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: 16, marginTop: 28, flex: 1 } },
              h(
                "h1",
                { className: "serif", style: { margin: 0, fontSize: 32, lineHeight: 1.15, fontWeight: 700 } },
                "¿Cómo te llamás?"
              ),
              h(
                "p",
                { style: { margin: 0, fontSize: 16, lineHeight: 1.45, color: "#6A6378" } },
                "Es solo para saludarte en tu espacio. Nadie más ve tu nombre."
              ),
              h(
                "label",
                { style: { display: "flex", flexDirection: "column", gap: 6, marginTop: 6 } },
                h("span", { style: { fontSize: 14, fontWeight: 700 } }, "Tu nombre"),
                h("input", {
                  type: "text",
                  value: state.userName,
                  onChange: (e) => patch({ userName: e.target.value }),
                  placeholder: "Ej: Lucía",
                  style: inputStyle,
                })
              ),
              h(
                "label",
                { style: { display: "flex", flexDirection: "column", gap: 6 } },
                h("span", { style: { fontSize: 14, fontWeight: 700 } }, "¿Cómo te gustaría que te llamemos? (apodo)"),
                h("input", {
                  type: "text",
                  value: state.userNickname,
                  onChange: (e) => patch({ userNickname: e.target.value }),
                  placeholder: "Ej: Lu (opcional)",
                  style: inputStyle,
                })
              ),
              h("div", { style: { flex: 1 } }),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => patch({ regStep: 2 }),
                  className: "press",
                  style: {
                    height: 52,
                    border: 0,
                    borderRadius: 14,
                    background: "#251C36",
                    color: "#FCFBFD",
                    fontFamily: "inherit",
                    fontWeight: 700,
                    fontSize: 17,
                    cursor: "pointer",
                  },
                },
                "Seguir"
              )
            ),

          step === 2 &&
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: 16, marginTop: 28, flex: 1 } },
              h(
                "h1",
                { className: "serif", style: { margin: 0, fontSize: 32, lineHeight: 1.15, fontWeight: 700 } },
                "Danos un mail"
              ),
              h(
                "p",
                { style: { margin: 0, fontSize: 16, lineHeight: 1.5, color: "#6A6378" } },
                "Lo usamos solo para guardar tu historial privado, recuperar tu racha si cambiás de teléfono y avisarte fechas clave. Cero spam."
              ),
              h(
                "label",
                { style: { display: "flex", flexDirection: "column", gap: 6, marginTop: 6 } },
                h("span", { style: { fontSize: 14, fontWeight: 700 } }, "Correo electrónico"),
                h("input", {
                  type: "email",
                  value: state.userEmail,
                  onChange: (e) => patch({ userEmail: e.target.value }),
                  placeholder: "tu@mail.com",
                  style: inputStyle,
                })
              ),
              h("div", { style: { flex: 1 } }),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => patch({ regStep: 3 }),
                  className: "press",
                  style: {
                    height: 52,
                    border: 0,
                    borderRadius: 14,
                    background: "#251C36",
                    color: "#FCFBFD",
                    fontFamily: "inherit",
                    fontWeight: 700,
                    fontSize: 17,
                    cursor: "pointer",
                  },
                },
                "Seguir"
              )
            ),

          step === 3 &&
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: 14, marginTop: 28, flex: 1 } },
              h(
                "h1",
                { className: "serif", style: { margin: 0, fontSize: 30, lineHeight: 1.15, fontWeight: 700 } },
                "¿Ya conocías las indulgencias?"
              ),
              h(
                "p",
                { style: { margin: "0 0 4px", fontSize: 16, lineHeight: 1.45, color: "#6A6378" } },
                "Así adaptamos las ayudas a tu ritmo."
              ),
              expOptions.map((opt) => {
                const selected = state.experienceLevel === opt.id;
                return h(
                  "button",
                  {
                    key: opt.id,
                    type: "button",
                    onClick: () => patch({ experienceLevel: opt.id }),
                    className: "press",
                    style: {
                      padding: "14px 16px",
                      borderRadius: 16,
                      border: selected ? "2px solid #251C36" : "1px solid #DDD7E5",
                      background: selected ? "#251C36" : "#FCFBFD",
                      color: selected ? "#FCFBFD" : "#251C36",
                      textAlign: "left",
                      fontFamily: "inherit",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    },
                  },
                  h("span", { style: { fontSize: 16, fontWeight: 700 } }, opt.title),
                  h(
                    "span",
                    { style: { fontSize: 13, lineHeight: 1.4, color: selected ? "#CFC7DC" : "#6A6378" } },
                    opt.sub
                  )
                );
              }),
              h("div", { style: { flex: 1 } }),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => patch({ regStep: 4 }),
                  className: "press",
                  style: {
                    height: 52,
                    border: 0,
                    borderRadius: 14,
                    background: "#251C36",
                    color: "#FCFBFD",
                    fontFamily: "inherit",
                    fontWeight: 700,
                    fontSize: 17,
                    cursor: "pointer",
                  },
                },
                "Seguir"
              )
            ),

          step === 4 &&
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: 14, marginTop: 28, flex: 1 } },
              h(
                "h1",
                { className: "serif", style: { margin: 0, fontSize: 30, lineHeight: 1.15, fontWeight: 700 } },
                "¿A qué parroquia vas?"
              ),
              h(
                "p",
                { style: { margin: 0, fontSize: 16, lineHeight: 1.45, color: "#6A6378" } },
                "Es opcional. Si la cargás, te avisamos el día de su fiesta patronal para que puedas ganar la indulgencia propia."
              ),
              h(
                "label",
                { style: { display: "flex", flexDirection: "column", gap: 6, marginTop: 6 } },
                h("span", { style: { fontSize: 14, fontWeight: 700 } }, "Nombre de tu parroquia"),
                h("input", {
                  type: "text",
                  value: state.parishName,
                  onChange: (e) => patch({ parishName: e.target.value }),
                  placeholder: "Ej: San Nicolás de Bari",
                  style: inputStyle,
                })
              ),
              h(
                "label",
                { style: { display: "flex", flexDirection: "column", gap: 6 } },
                h("span", { style: { fontSize: 14, fontWeight: 700 } }, "Día de la fiesta (si te lo acordás)"),
                h("input", {
                  type: "text",
                  value: state.parishDate,
                  onChange: (e) => patch({ parishDate: e.target.value }),
                  placeholder: "Ej: 6 dic",
                  style: inputStyle,
                })
              ),
              h("div", { style: { flex: 1 } }),
              h(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: 8 } },
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => finishRegister(false),
                    className: "press",
                    style: {
                      height: 52,
                      border: 0,
                      borderRadius: 14,
                      background: "#251C36",
                      color: "#FCFBFD",
                      fontFamily: "inherit",
                      fontWeight: 700,
                      fontSize: 17,
                      cursor: "pointer",
                    },
                  },
                  "Crear mi cuenta"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => finishRegister(true),
                    className: "press",
                    style: {
                      height: 46,
                      border: 0,
                      background: "transparent",
                      color: "#5A3F86",
                      fontFamily: "inherit",
                      fontWeight: 700,
                      fontSize: 15,
                      cursor: "pointer",
                    },
                  },
                  "Saltar este paso y crear cuenta"
                )
              )
            )
        );
      }

      // --- HUB VIEW (default Registro) ---
      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            padding: "28px 20px 24px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 44,
            },
          },
          h(StepDots, { activeIndex: 3 })
        ),
        h(
          "h1",
          {
            className: "serif",
            style: { margin: "32px 0 8px", fontSize: 34, lineHeight: 1.15, fontWeight: 700 },
          },
          "Guardá tu racha"
        ),
        h(
          "p",
          {
            style: {
              margin: "0 0 28px",
              fontSize: 17,
              lineHeight: 1.5,
              color: "#6A6378",
              textWrap: "pretty",
            },
          },
          "Es opcional. Con cuenta, VEP recuerda lo que vas haciendo."
        ),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 18 } },
          h(
            "div",
            { style: { display: "flex", gap: 14, alignItems: "flex-start" } },
            h(FlameIcon, { size: 24 }),
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: 2 } },
              h("span", { style: { fontSize: 17, fontWeight: 700 } }, "Tu racha de ofrendas"),
              h(
                "span",
                { style: { fontSize: 15, lineHeight: 1.4, color: "#6A6378" } },
                "Y tus ofrendas completadas suman a las almas de la comunidad."
              )
            )
          ),
          h(
            "div",
            { style: { display: "flex", gap: 14, alignItems: "flex-start" } },
            h(
              "svg",
              {
                width: 24,
                height: 24,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "#5A3F86",
                strokeWidth: 1.75,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
              },
              h("path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" }),
              h("path", { d: "M10.3 21a1.9 1.9 0 0 0 3.4 0" })
            ),
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: 2 } },
              h("span", { style: { fontSize: 17, fontWeight: 700 } }, "Avisos de tu parroquia"),
              h(
                "span",
                { style: { fontSize: 15, lineHeight: 1.4, color: "#6A6378" } },
                "Te avisamos la fiesta de su santo patrono."
              )
            )
          ),
          h(
            "div",
            { style: { display: "flex", gap: 14, alignItems: "flex-start" } },
            h(
              "svg",
              {
                width: 24,
                height: 24,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "#5A3F86",
                strokeWidth: 1.75,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
              },
              h("rect", { x: 5, y: 11, width: 14, height: 10, rx: 2 }),
              h("path", { d: "M8 11V8a4 4 0 0 1 8 0v3" })
            ),
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: 2 } },
              h("span", { style: { fontSize: 17, fontWeight: 700 } }, "Historial privado"),
              h(
                "span",
                { style: { fontSize: 15, lineHeight: 1.4, color: "#6A6378" } },
                "Solo vos lo ves. Nunca mostramos nombres."
              )
            )
          )
        ),
        h("div", { style: { flex: 1 } }),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 8 } },
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ authMode: "register", regStep: 1 }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 52,
                border: 0,
                borderRadius: 14,
                background: "#251C36",
                color: "#FCFBFD",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 17,
                cursor: "pointer",
              },
            },
            "Crear cuenta en 4 pasos"
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => patch({ authMode: "login" }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 50,
                borderRadius: 14,
                border: "1.5px solid #251C36",
                background: "transparent",
                color: "#251C36",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 16,
                cursor: "pointer",
              },
            },
            "Ya tengo cuenta · Entrar"
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () =>
                patch({
                  hasAccount: false,
                  screen: "app",
                  tab: "inicio",
                }),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 44,
                border: 0,
                background: "transparent",
                color: "#5A3F86",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 15,
                cursor: "pointer",
              },
            },
            "Seguir sin cuenta"
          ),
          h(
            "p",
            {
              style: {
                margin: "4px 0 0",
                fontSize: 13,
                lineHeight: 1.45,
                color: "#6A6378",
                textAlign: "center",
                textWrap: "pretty",
              },
            },
            "Sin cuenta podés hacer tu ofrenda igual, pero el historial se borra al cerrar la app."
          )
        )
      );
    }

    // --- 2 & 3 & 4 · INICIO / OFRENDA / OTRO DIA / VENCIDA ---
    function renderObrasList(workIds) {
      return h(
        "div",
        {
          style: {
            background: "#FCFBFD",
            borderRadius: 24,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          },
        },
        workIds.map((id, idx) => {
          const w = WORKS[id];
          const isLast = idx === workIds.length - 1;
          return h(
            "button",
            {
              key: id,
              type: "button",
              onClick: () => patch({ selectedWorkModal: id }),
              className: "press row",
              style: {
                display: "flex",
                alignItems: "center",
                gap: 14,
                minHeight: workIds.length === 1 ? 88 : 72,
                padding: workIds.length === 1 ? "14px 16px 14px 20px" : "0 16px 0 20px",
                border: 0,
                borderBottom: isLast ? "none" : "1px solid #EAE6EF",
                background: "transparent",
                color: "#251C36",
                fontFamily: "inherit",
                textAlign: "left",
                cursor: "pointer",
                width: "100%",
              },
            },
            h(WorkIcon, { id }),
            h(
              "span",
              { style: { flex: 1, display: "flex", flexDirection: "column", gap: 2 } },
              h("span", { style: { fontSize: 17, fontWeight: 700 } }, w.title),
              h("span", { style: { fontSize: 15, lineHeight: 1.4, color: "#6A6378" } }, w.subtitle)
            ),
            h(ChevronRight)
          );
        })
      );
    }

    function renderInicioCargando() {
      return h(
        "div",
        {
          style: { flex: 1, display: "flex", flexDirection: "column", padding: "24px 20px 0" },
          "aria-busy": "true",
        },
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 48,
            },
          },
          h("span", { style: { fontSize: 15, color: "#6A6378" } }, state.dateLabel),
          h("span", {
            className: "bone",
            style: { width: 36, height: 36, borderRadius: "50%" },
          })
        ),
        h(
          "div",
          { style: { display: "flex", gap: 8, marginTop: 8 } },
          h("span", { className: "bone", style: { flex: 1, height: 48, borderRadius: 14 } }),
          h("span", { className: "bone", style: { flex: 1, height: 48, borderRadius: 14 } })
        ),
        h(
          "div",
          {
            role: "status",
            style: {
              margin: "56px 0 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            },
          },
          h(FlameIcon, { size: 32, className: "flicker" }),
          h(
            "span",
            { style: { fontSize: 17, color: "#6A6378" } },
            "Buscando las obras de hoy…"
          )
        ),
        h(
          "div",
          {
            style: {
              background: "#FCFBFD",
              borderRadius: 24,
              padding: "4px 20px",
              display: "flex",
              flexDirection: "column",
            },
          },
          [
            ["46%", "72%"],
            ["38%", "64%"],
            ["52%", "60%"],
            ["34%", "56%"],
          ].map(([w1, w2], idx) =>
            h(
              "div",
              {
                key: idx,
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  height: 72,
                  borderBottom: idx < 3 ? "1px solid #EAE6EF" : "none",
                },
              },
              h("span", { className: "bone", style: { width: 24, height: 24, borderRadius: 6 } }),
              h(
                "span",
                { style: { flex: 1, display: "flex", flexDirection: "column", gap: 8 } },
                h("span", { className: "bone", style: { width: w1, height: 14 } }),
                h("span", { className: "bone", style: { width: w2, height: 12 } })
              )
            )
          )
        )
      );
    }

    function renderOfrendaEnCurso() {
      const off = state.offering;
      const work = WORKS[off.workId] || WORKS.rosario;
      const stepItems = [
        {
          key: "confesion",
          title: "Confesión",
          subDone: "Marcada hoy",
          subPending: "Puede ser unos días antes o después",
        },
        {
          key: "obra",
          title: work.title,
          subDone: "Tu obra · marcada hoy",
          subPending: "Tu obra elegida",
        },
        {
          key: "comunion",
          title: "Comunión",
          subDone: "Marcada hoy",
          subPending: "Mejor el mismo día de la obra",
        },
        {
          key: "papa",
          title: "Intenciones del Papa",
          subDone: "Marcada hoy",
          subPending: "Un Padrenuestro y un Avemaría, por ejemplo",
        },
      ];
      const doneCount = Object.values(off.steps).filter(Boolean).length;
      const allFourDone = doneCount === 4;

      return h(
        "div",
        {
          className: "vep-scroll",
          style: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "24px 20px 16px",
            
          },
        },
        renderTopBar(),
        h(
          "button",
          {
            type: "button",
            onClick: () => patch({ tab: "comunidad" }),
            className: "press tnum",
            style: {
              marginTop: 8,
              display: "flex",
              alignItems: "center",
              gap: 10,
              minHeight: 52,
              padding: "0 16px",
              border: 0,
              borderRadius: 16,
              background: "#251C36",
              color: "#FCFBFD",
              fontFamily: "inherit",
              cursor: "pointer",
              flexShrink: 0,
            },
          },
          h(FlameIcon, { size: 22 }),
          h(
            "span",
            { style: { fontSize: 20, fontWeight: 700 } },
            formatDotNumber(state.communityCount)
          ),
          h("span", { style: { fontSize: 15, color: "#CFC7DC" } }, "almas acompañadas hoy"),
          h("span", { style: { marginLeft: "auto", fontSize: 13, color: "#B6ADC6" } }, "ejemplo")
        ),
        h(
          "h1",
          {
            className: "serif",
            style: { margin: "24px 0 2px", fontSize: 34, lineHeight: 1.1, fontWeight: 700 },
          },
          "Tu ofrenda"
        ),
        h(
          "p",
          { style: { margin: 0, fontSize: 17, color: "#6A6378" } },
          `${work.title} · por los fieles difuntos`
        ),
        h(
          "div",
          { style: { margin: "16px 0 12px", display: "flex", flexDirection: "column", gap: 8 } },
          h(
            "div",
            {
              className: "tnum",
              style: { display: "flex", justifyContent: "space-between", fontSize: 15 },
            },
            h("span", { style: { fontWeight: 700 } }, `${doneCount} de 5 pasos`),
            h(
              "span",
              { style: { color: "#6A6378" } },
              `Quedan ${off.daysLeft} días · hasta el 14/12`
            )
          ),
          h(
            "div",
            {
              style: { display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 4 },
              "aria-hidden": "true",
            },
            [0, 1, 2, 3, 4].map((idx) =>
              h("span", {
                key: idx,
                style: {
                  height: 5,
                  borderRadius: 3,
                  background: idx < doneCount ? "#5A3F86" : "#DDD7E5",
                  transition: "background-color 180ms ease",
                },
              })
            )
          )
        ),
        h(
          "div",
          {
            style: {
              background: "#FCFBFD",
              borderRadius: 24,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              flexShrink: 0,
            },
          },
          stepItems.map((st) => {
            const checked = !!off.steps[st.key];
            const isBursting = stepBurst && stepBurst.key === st.key;
            return h(
              "button",
              {
                key: st.key,
                type: "button",
                onClick: () => toggleStep(st.key),
                className: "step press",
                "aria-pressed": checked,
                style: { borderBottom: "1px solid #EAE6EF", position: "relative" },
              },
              isBursting &&
                h(
                  "span",
                  {
                    className: "vep-step-spark",
                    "aria-hidden": "true",
                    style: {
                      position: "absolute",
                      left: 22,
                      top: 12,
                      fontSize: 16,
                      color: "#F2A541",
                      fontWeight: 700,
                    },
                  },
                  "✦"
                ),
              checked
                ? h(
                    "span",
                    {
                      className: isBursting ? "vep-streak-aura" : undefined,
                      style: {
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: "#5A3F86",
                        display: "grid",
                        placeItems: "center",
                        flex: "none",
                      },
                    },
                    h(
                      "svg",
                      {
                        width: 16,
                        height: 16,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "#FCFBFD",
                        strokeWidth: 3,
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        "aria-hidden": "true",
                      },
                      h("path", { d: "M5 12.5l4.5 4.5L19 7" })
                    )
                  )
                : h("span", {
                    style: {
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      border: "2px solid #6A6378",
                      flex: "none",
                    },
                  }),
              h(
                "span",
                { style: { display: "flex", flexDirection: "column" } },
                h("span", { style: { fontSize: 17, fontWeight: 700 } }, st.title),
                h(
                  "span",
                  { style: { fontSize: 15, color: "#6A6378" } },
                  checked ? st.subDone : st.subPending
                )
              )
            );
          }),
          allFourDone
            ? h(
                "button",
                {
                  type: "button",
                  onClick: openPalabra,
                  className: "step press",
                  style: {
                    background: "#251C36",
                    color: "#FCFBFD",
                  },
                },
                h(
                  "span",
                  {
                    style: {
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "#3A2F4F",
                      display: "grid",
                      placeItems: "center",
                      flex: "none",
                    },
                  },
                  h(FlameIcon, { size: 18 })
                ),
                h(
                  "span",
                  { style: { flex: 1, display: "flex", flexDirection: "column" } },
                  h(
                    "span",
                    { style: { fontSize: 17, fontWeight: 700, color: "#FCFBFD" } },
                    "Tu palabra de desapego"
                  ),
                  h(
                    "span",
                    { style: { fontSize: 15, color: "#FCE3B0" } },
                    "Habilitado · tocá para dar tu palabra"
                  )
                ),
                h(ChevronRight, { color: "#FCE3B0" })
              )
            : h(
                "button",
                {
                  type: "button",
                  disabled: true,
                  "aria-disabled": "true",
                  className: "step",
                  style: { cursor: "default" },
                },
                h(
                  "span",
                  {
                    style: {
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      border: "2px dashed #9C95AA",
                      display: "grid",
                      placeItems: "center",
                      flex: "none",
                    },
                  },
                  h(
                    "svg",
                    {
                      width: 13,
                      height: 13,
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "#6A6378",
                      strokeWidth: 2.5,
                      strokeLinecap: "round",
                      "aria-hidden": "true",
                    },
                    h("rect", { x: 5, y: 11, width: 14, height: 10, rx: 2 }),
                    h("path", { d: "M8 11V8a4 4 0 0 1 8 0v3" })
                  )
                ),
                h(
                  "span",
                  { style: { display: "flex", flexDirection: "column" } },
                  h(
                    "span",
                    { style: { fontSize: 17, fontWeight: 700, color: "#6A6378" } },
                    "Tu palabra de desapego"
                  ),
                  h(
                    "span",
                    { style: { fontSize: 15, color: "#6A6378" } },
                    "Se habilita al marcar los otros cuatro"
                  )
                )
              )
        ),
        h(
          "div",
          {
            style: {
              marginTop: 12,
              padding: "0 4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            },
          },
          h(
            "p",
            { style: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#6A6378", flex: 1 } },
            "Marcar los pasos es un recordatorio personal."
          ),
          !allFourDone
            ? h(
                "button",
                {
                  type: "button",
                  onClick: () =>
                    patch((prev) => ({
                      dateLabel: "Viernes 4 de diciembre",
                      communityCount: Math.max(prev.communityCount, 4102),
                      offering: {
                        ...prev.offering,
                        status: "otro_dia",
                        daysLeft: 11,
                      },
                    })),
                  className: "press",
                  style: {
                    border: 0,
                    background: "transparent",
                    color: "#5A3F86",
                    fontFamily: "inherit",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                    padding: "4px 0",
                    whiteSpace: "nowrap",
                  },
                },
                "Seguir otro día →"
              )
            : null
        )
      );
    }

    function renderOtroDia() {
      const off = state.offering;
      const work = WORKS[off.workId] || WORKS.rosario;
      const doneCount = Object.values(off.steps).filter(Boolean).length;
      const missing = [];
      if (!off.steps.confesion) missing.push("Confesión");
      if (!off.steps.obra) missing.push(work.title);
      if (!off.steps.comunion) missing.push("Comunión");
      if (!off.steps.papa) missing.push("Intenciones del Papa");
      missing.push("Tu palabra de desapego");

      return h(
        "div",
        {
          className: "vep-scroll",
          style: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "24px 20px 16px",
            
          },
        },
        renderTopBar(),
        renderStatPills(),
        h(
          "h1",
          {
            className: "serif",
            style: { margin: "32px 0 6px", fontSize: 34, lineHeight: 1.1, fontWeight: 700 },
          },
          "Tu ofrenda sigue en curso"
        ),
        h(
          "p",
          { style: { margin: "0 0 20px", fontSize: 17, lineHeight: 1.45, color: "#6A6378" } },
          "Retomá donde la dejaste."
        ),
        h(
          "div",
          {
            style: {
              background: "#FCFBFD",
              borderRadius: 24,
              padding: 20,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            },
          },
          h(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
              },
            },
            h("span", { style: { fontSize: 20, fontWeight: 700 } }, work.title),
            h(
              "span",
              { className: "tnum", style: { fontSize: 15, fontWeight: 700, color: "#5A3F86" } },
              `${doneCount} de 5 pasos`
            )
          ),
          h(
            "div",
            {
              style: { display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 4 },
              "aria-hidden": "true",
            },
            [0, 1, 2, 3, 4].map((idx) =>
              h("span", {
                key: idx,
                style: {
                  height: 5,
                  borderRadius: 3,
                  background: idx < doneCount ? "#5A3F86" : "#DDD7E5",
                },
              })
            )
          ),
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 6, fontSize: 15 } },
            h("span", { style: { color: "#6A6378" } }, "Te falta"),
            missing.map((m) => h("span", { key: m, style: { fontWeight: 700 } }, m))
          ),
          h(
            "div",
            {
              className: "tnum",
              style: {
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 14px",
                borderRadius: 14,
                background: "#F3F1F5",
              },
            },
            h(
              "svg",
              {
                width: 20,
                height: 20,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "#5A3F86",
                strokeWidth: 1.75,
                strokeLinecap: "round",
                "aria-hidden": "true",
              },
              h("circle", { cx: 12, cy: 12, r: 9 }),
              h("path", { d: "M12 7v5l3 2" })
            ),
            h(
              "span",
              { style: { fontSize: 15 } },
              "Quedan ",
              h("strong", null, `${off.daysLeft} días`),
              ", hasta el lunes 14 de diciembre"
            )
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () =>
                patch((prev) => ({
                  offering: { ...prev.offering, status: "in_progress" },
                })),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 52,
                border: 0,
                borderRadius: 14,
                background: "#251C36",
                color: "#FCFBFD",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 17,
                cursor: "pointer",
              },
            },
            "Seguir con mi ofrenda"
          )
        ),
        h(
          "button",
          {
            type: "button",
            onClick: () =>
              patch((prev) => ({
                dateLabel: "Martes 15 de diciembre",
                communityCount: 2917,
                offering: {
                  ...prev.offering,
                  status: "vencida",
                  daysLeft: 0,
                },
              })),
            className: "press",
            style: {
              alignSelf: "center",
              marginTop: 14,
              border: 0,
              background: "transparent",
              color: "#6A6378",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            },
          },
          "¿Y si pasan los 20 días sin completarla? →"
        )
      );
    }

    function renderVencida() {
      const off = state.offering;
      const work = WORKS[off.workId] || WORKS.rosario;
      const doneCount = Object.values(off.steps).filter(Boolean).length;

      return h(
        "div",
        {
          className: "vep-scroll",
          style: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "24px 20px 0",
            overflowY: "auto",
          },
        },
        renderTopBar(),
        h(
          "div",
          { style: { marginTop: 24, display: "flex", alignItems: "flex-end", gap: 18 } },
          h(
            "svg",
            { width: 40, height: 88, viewBox: "0 0 40 88", role: "img", "aria-label": "Una vela apagada" },
            h("path", {
              d: "M20 22c-3-3 3-6 0-9s2-6 0-9",
              fill: "none",
              stroke: "#B9B1C6",
              strokeWidth: 1.75,
              strokeLinecap: "round",
            }),
            h("rect", { x: 19, y: 24, width: 2, height: 6, fill: "#6A6378" }),
            h("rect", {
              x: 9,
              y: 30,
              width: 22,
              height: 58,
              rx: 4,
              fill: "#E4DFEB",
              stroke: "#B9B1C6",
              strokeWidth: 1.5,
            })
          ),
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 4, paddingBottom: 4 } },
            h("span", { style: { fontSize: 15, fontWeight: 700, color: "#A4262C" } }, "Venció ayer"),
            h(
              "h1",
              {
                className: "serif",
                style: { margin: 0, fontSize: 34, lineHeight: 1.1, fontWeight: 700 },
              },
              "Ofrenda vencida"
            )
          )
        ),
        h(
          "p",
          {
            className: "tnum",
            style: {
              margin: "20px 0 0",
              fontSize: 17,
              lineHeight: 1.55,
              color: "#3E3550",
              textWrap: "pretty",
            },
          },
          `Tu ofrenda de ${work.title} terminó el lunes 14 de diciembre con ${doneCount} de 5 pasos. No se completó.`
        ),
        state.hasAccount && state.streak > 0
          ? h(
              "div",
              {
                style: {
                  marginTop: 24,
                  padding: 20,
                  borderRadius: 24,
                  background: "#FCFBFD",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                },
              },
              h(
                "span",
                { style: { fontSize: 20, fontWeight: 700 } },
                `Tu racha de ${state.streak} ${state.streak === 1 ? "ofrenda" : "ofrendas"} se corta`
              ),
              h(
                "p",
                { style: { margin: 0, fontSize: 15, lineHeight: 1.5, color: "#3E3550" } },
                "Solo hoy podés recuperarla. Recuperar mantiene la racha, pero no completa esta ofrenda ni suma almas."
              ),
              h(
                "div",
                {
                  className: "tnum",
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 15,
                    color: "#6A6378",
                  },
                },
                h(
                  "span",
                  { style: { display: "flex", gap: 4 }, "aria-hidden": "true" },
                  [0, 1, 2].map((i) =>
                    h("span", {
                      key: i,
                      style: {
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: i < state.recoveriesLeft ? "#5A3F86" : "#DDD7E5",
                      },
                    })
                  )
                ),
                `${state.recoveriesLeft} de 3 recuperaciones disponibles este mes`
              ),
              state.recoveriesLeft > 0
                ? h(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        patch((prev) => ({
                          recoveriesLeft: Math.max(0, prev.recoveriesLeft - 1),
                          offering: null,
                          streakJustReset: false,
                        }));
                        showToast("Racha recuperada");
                      },
                      className: "press",
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        height: 48,
                        borderRadius: 14,
                        border: "1.5px solid #251C36",
                        background: "transparent",
                        color: "#251C36",
                        fontFamily: "inherit",
                        fontWeight: 700,
                        fontSize: 17,
                        cursor: "pointer",
                      },
                    },
                    "Recuperar racha"
                  )
                : null
            )
          : null,
        h("div", { style: { flex: 1 } }),
        h(
          "button",
          {
            type: "button",
            onClick: () =>
              patch({
                streak: 0,
                streakJustReset: true,
                offering: null,
              }),
            className: "press",
            style: {
              marginBottom: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 52,
              border: 0,
              borderRadius: 14,
              background: "#251C36",
              color: "#FCFBFD",
              fontFamily: "inherit",
              fontWeight: 700,
              fontSize: 17,
              cursor: "pointer",
              flexShrink: 0,
            },
          },
          "Empezar otra ofrenda"
        )
      );
    }

    function renderInicioTab() {
      if (state.homeMode === "cargando") {
        return renderInicioCargando();
      }

      if (state.offering) {
        if (state.offering.status === "otro_dia") return renderOtroDia();
        if (state.offering.status === "vencida") return renderVencida();
        return renderOfrendaEnCurso();
      }

      const isSpecial = state.homeMode === "fechaEspecial";
      const isError = state.homeMode === "error";

      return h(
        "div",
        {
          className: "vep-scroll",
          style: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "24px 20px 16px",
            
          },
        },
        renderTopBar(),

        // Top section: Error / Special Date Banner / Normal Stat Pills
        isError
          ? h(
              "div",
              {
                role: "alert",
                style: {
                  marginTop: 8,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  padding: 16,
                  borderRadius: 16,
                  background: "#FBEDEE",
                  border: "1px solid #EBC4C6",
                },
              },
              h(
                "div",
                { style: { display: "flex", gap: 10, alignItems: "flex-start" } },
                h(
                  "svg",
                  {
                    width: 20,
                    height: 20,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "#A4262C",
                    strokeWidth: 2,
                    strokeLinecap: "round",
                    "aria-hidden": "true",
                  },
                  h("circle", { cx: 12, cy: 12, r: 9 }),
                  h("path", { d: "M12 7.5v5.5M12 16.5v.01" })
                ),
                h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: 2 } },
                  h(
                    "span",
                    { style: { fontSize: 17, fontWeight: 700, color: "#7E1C21" } },
                    "No pudimos cargar las cifras"
                  ),
                  h(
                    "span",
                    { style: { fontSize: 15, lineHeight: 1.4, color: "#5A2A2E" } },
                    "Revisá tu conexión. Tu ofrenda y tu racha no se ven afectadas."
                  )
                )
              ),
              h(
                "button",
                {
                  type: "button",
                  onClick: retryFromError,
                  className: "press",
                  style: {
                    alignSelf: "flex-start",
                    display: "flex",
                    alignItems: "center",
                    height: 44,
                    padding: "0 16px",
                    borderRadius: 12,
                    border: "1.5px solid #A4262C",
                    background: "transparent",
                    color: "#A4262C",
                    fontFamily: "inherit",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                  },
                },
                "Volver a intentar"
              )
            )
          : isSpecial
          ? h(
              "button",
              {
                type: "button",
                onClick: () => patch({ selectedWorkModal: "iglesia_difuntos" }),
                className: "press",
                style: {
                  marginTop: 8,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  padding: 20,
                  border: 0,
                  borderRadius: 24,
                  background: "#251C36",
                  color: "#FCFBFD",
                  fontFamily: "inherit",
                  textAlign: "left",
                  cursor: "pointer",
                },
              },
              h(
                "span",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#FCE3B0",
                  },
                },
                h(FlameIcon, { size: 18 }),
                "Hoy es fecha especial"
              ),
              h(
                "span",
                {
                  className: "serif",
                  style: { fontSize: 28, lineHeight: 1.15, fontWeight: 700 },
                },
                "Conmemoración de todos los fieles difuntos"
              ),
              h(
                "span",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    fontSize: 15,
                    color: "#CFC7DC",
                  },
                },
                "Qué hacer este día",
                h(ChevronRight, { color: "#CFC7DC", size: 18 })
              )
            )
          : renderStatPills(),

        // Streak reset notice (InicioSinRacha)
        !isError && !isSpecial && state.hasAccount && state.streak === 0 && state.streakJustReset
          ? h(
              "p",
              {
                style: {
                  margin: "16px 0 0",
                  fontSize: 15,
                  lineHeight: 1.45,
                  color: "#3E3550",
                },
              },
              "Tu racha volvió a cero. Empieza de nuevo cuando completes tu próxima ofrenda."
            )
          : null,

        // Completed today state vs Choose obra state
        state.completedTodayWorkId
          ? h(
              "div",
              {
                style: {
                  marginTop: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                },
              },
              h(
                "h1",
                {
                  className: "serif",
                  style: { margin: 0, fontSize: 34, lineHeight: 1.1, fontWeight: 700 },
                },
                "Ya ofreciste hoy"
              ),
              h(
                "p",
                { style: { margin: 0, fontSize: 17, lineHeight: 1.45, color: "#6A6378" } },
                "La Iglesia concede hasta una indulgencia plenaria por día."
              ),
              h(
                "div",
                {
                  style: {
                    background: "#FCFBFD",
                    borderRadius: 24,
                    padding: 20,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  },
                },
                h(
                  "div",
                  { style: { display: "flex", alignItems: "center", gap: 12 } },
                  h(FlameIcon, { size: 28 }),
                  h(
                    "div",
                    { style: { display: "flex", flexDirection: "column" } },
                    h(
                      "span",
                      { style: { fontSize: 18, fontWeight: 700 } },
                      WORKS[state.completedTodayWorkId]?.title || "Santo Rosario"
                    ),
                    h(
                      "span",
                      { style: { fontSize: 15, color: "#6A6378" } },
                      "Ofrecida hoy por todos los fieles difuntos"
                    )
                  )
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () =>
                      patch({ screen: "compartir", shareReturnScreen: "app" }),
                    className: "press",
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: 48,
                      border: 0,
                      borderRadius: 14,
                      background: "#251C36",
                      color: "#FCFBFD",
                      fontFamily: "inherit",
                      fontWeight: 700,
                      fontSize: 17,
                      cursor: "pointer",
                    },
                  },
                  "Compartir tarjeta"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () =>
                      patch({
                        completedTodayWorkId: null,
                        dateLabel: "Jueves 26 de noviembre",
                      }),
                    className: "press",
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: 46,
                      borderRadius: 14,
                      border: "1.5px solid #D9D3E2",
                      background: "transparent",
                      color: "#5A3F86",
                      fontFamily: "inherit",
                      fontWeight: 700,
                      fontSize: 16,
                      cursor: "pointer",
                    },
                  },
                  "Pasar al día siguiente"
                )
              )
            )
          : h(
              React.Fragment,
              null,
              h(
                "h1",
                {
                  className: "serif",
                  style: {
                    margin:
                      !isError &&
                      !isSpecial &&
                      state.hasAccount &&
                      state.streak === 0 &&
                      state.streakJustReset
                        ? "24px 0 6px"
                        : isError
                        ? "28px 0 6px"
                        : "32px 0 6px",
                    fontSize: 34,
                    lineHeight: 1.1,
                    fontWeight: 700,
                  },
                },
                "¿Qué obra hacés hoy?"
              ),
              h(
                "p",
                { style: { margin: "0 0 20px", fontSize: 17, lineHeight: 1.45, color: "#6A6378" } },
                isSpecial
                  ? "Hoy la Iglesia propone una obra propia."
                  : "Elegí una para empezar tu ofrenda."
              ),
              renderObrasList(isSpecial ? ["iglesia_difuntos"] : ORDINARY_WORK_IDS),
              !state.hasAccount
                ? h(
                    "p",
                    {
                      style: {
                        margin: "16px 4px 0",
                        fontSize: 13,
                        lineHeight: 1.45,
                        color: "#6A6378",
                      },
                    },
                    "Estás sin cuenta: tu ofrenda queda guardada mientras la app esté abierta y no suma racha."
                  )
                : null
            )
      );
    }

    // --- SECCIÓN CALENDARIO ---
    function renderCalendarioTab() {
      const specialDates = [
        {
          date: "1 al 8 nov",
          title: "Octava de los fieles difuntos",
          sub: "Visita a iglesia o cementerio",
          canTry: true,
        },
        {
          date: state.parishDate,
          title: `Patrono · ${state.parishName}`,
          sub: "Tu parroquia configurada",
          canTry: false,
        },
        {
          date: "31 dic",
          title: "Fin de año · Te Deum",
          sub: "Acción de gracias en iglesia",
          canTry: false,
        },
        {
          date: "29 jun",
          title: "San Pedro y San Pablo",
          sub: "Obra propia de la solemnidad",
          canTry: false,
        },
        {
          date: "2 ago",
          title: "Indulgencia de la Porciúncula",
          sub: "Visita a iglesia parroquial",
          canTry: false,
        },
      ];

      const litDays = new Set([15, 19, 22]);
      if (state.completedTodayWorkId) litDays.add(25);

      return h(
        "div",
        {
          className: "vep-scroll",
          style: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "24px 20px 20px",
            
          },
        },
        renderTopBar(),
        h(
          "h1",
          {
            className: "serif",
            style: { margin: "16px 0 4px", fontSize: 34, lineHeight: 1.1, fontWeight: 700 },
          },
          "Calendario"
        ),
        h(
          "p",
          { style: { margin: "0 0 16px", fontSize: 16, color: "#6A6378" } },
          "Tus ofrendas del mes y fechas especiales."
        ),
        // Mini month grid
        h(
          "div",
          {
            className: "tnum",
            style: {
              background: "#FCFBFD",
              borderRadius: 24,
              padding: "16px 18px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              flexShrink: 0,
            },
          },
          h(
            "div",
            { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            h("span", { style: { fontSize: 17, fontWeight: 700 } }, "Noviembre"),
            h(
              "span",
              { style: { fontSize: 14, color: "#5A3F86", fontWeight: 700 } },
              state.hasAccount
                ? `${state.streak} ${state.streak === 1 ? "ofrenda" : "ofrendas"} en racha`
                : "Sin cuenta"
            )
          ),
          h(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
                gap: 4,
                textAlign: "center",
                fontSize: 12,
                color: "#6A6378",
              },
            },
            ["D", "L", "M", "M", "J", "V", "S"].map((d, idx) => h("span", { key: idx }, d))
          ),
          h(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
                gap: 4,
              },
            },
            Array.from({ length: 30 }).map((_, i) => {
              const day = i + 1;
              const isLit = state.hasAccount && litDays.has(day);
              const isToday = day === 25;
              return h(
                "div",
                {
                  key: day,
                  style: {
                    height: 30,
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontWeight: isLit || isToday ? 700 : 400,
                    background: isLit ? "#251C36" : isToday ? "#EEEAF4" : "transparent",
                    color: isLit ? "#FCE3B0" : "#251C36",
                  },
                },
                day
              );
            })
          )
        ),

        h(
          "h2",
          {
            style: { margin: "22px 0 10px", fontSize: 17, fontWeight: 700 },
          },
          "Fechas con obra propia"
        ),
        h(
          "div",
          {
            style: {
              background: "#FCFBFD",
              borderRadius: 24,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              flexShrink: 0,
            },
          },
          specialDates.map((sd, idx) =>
            h(
              "div",
              {
                key: sd.title,
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "13px 16px",
                  borderBottom: idx < specialDates.length - 1 ? "1px solid #EAE6EF" : "none",
                },
              },
              h(
                "span",
                {
                  className: "tnum",
                  style: {
                    minWidth: 74,
                    padding: "5px 8px",
                    borderRadius: 8,
                    background: "#EEEAF4",
                    color: "#5A3F86",
                    fontSize: 13,
                    fontWeight: 700,
                    textAlign: "center",
                  },
                },
                sd.date
              ),
              h(
                "div",
                { style: { flex: 1, display: "flex", flexDirection: "column" } },
                h("span", { style: { fontSize: 16, fontWeight: 700 } }, sd.title),
                h("span", { style: { fontSize: 14, color: "#6A6378" } }, sd.sub)
              ),
              sd.canTry
                ? h(
                    "button",
                    {
                      type: "button",
                      onClick: () =>
                        patch({
                          tab: "inicio",
                          homeMode: "fechaEspecial",
                          dateLabel: "Lunes 2 de noviembre",
                          offering: null,
                          completedTodayWorkId: null,
                        }),
                      className: "press",
                      style: {
                        padding: "6px 10px",
                        borderRadius: 10,
                        border: "1px solid #D9D3E2",
                        background: "#FCFBFD",
                        color: "#5A3F86",
                        fontFamily: "inherit",
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: "pointer",
                      },
                    },
                    "Ver día"
                  )
                : null
            )
          )
        )
      );
    }

    // --- SECCIÓN COMUNIDAD ---
    function renderComunidadTab() {
      const pct = ((state.communityCount / 170000) * 100).toFixed(1).replace(".", ",");
      return h(
        "div",
        {
          className: "vep-scroll",
          style: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "24px 20px 20px",
            
          },
        },
        renderTopBar(),
        h(
          "h1",
          {
            className: "serif",
            style: { margin: "16px 0 4px", fontSize: 34, lineHeight: 1.1, fontWeight: 700 },
          },
          "Comunidad"
        ),
        h(
          "p",
          { style: { margin: "0 0 16px", fontSize: 16, color: "#6A6378" } },
          "Sin nombres ni rankings: rezamos todos juntos."
        ),
        h(
          "div",
          {
            style: {
              background: "#251C36",
              color: "#FCFBFD",
              borderRadius: 24,
              padding: "22px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              flexShrink: 0,
            },
          },
          h(
            "div",
            { style: { display: "flex", alignItems: "center", gap: 10 } },
            h(FlameIcon, { size: 32 }),
            h(
              "span",
              { style: { fontSize: 15, fontWeight: 700, color: "#FCE3B0" } },
              "Meta colectiva de hoy"
            )
          ),
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 2 } },
            h(
              "span",
              { className: "tnum", style: { fontSize: 48, lineHeight: 1, fontWeight: 700 } },
              formatDotNumber(state.communityCount)
            ),
            h(
              "span",
              { style: { fontSize: 17, color: "#CFC7DC" } },
              "almas acompañadas hoy"
            )
          ),
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 6 } },
            h(
              "div",
              {
                style: {
                  height: 6,
                  borderRadius: 3,
                  background: "#3C3152",
                  overflow: "hidden",
                },
              },
              h("div", {
                style: {
                  width: `${Math.max(2.3, (state.communityCount / 170000) * 100)}%`,
                  height: "100%",
                  background: "#F2A541",
                },
              })
            ),
            h(
              "div",
              {
                className: "tnum",
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 14,
                  color: "#CFC7DC",
                },
              },
              h("span", null, `${pct} % de 170.000 partidas/día`),
              h("span", null, `${formatDotNumber(state.prayingCount)} rezando`)
            )
          )
        ),
        h(
          "div",
          {
            style: {
              marginTop: 16,
              background: "#FCFBFD",
              borderRadius: 24,
              padding: 20,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              flexShrink: 0,
            },
          },
          h(
            "span",
            { style: { fontSize: 18, fontWeight: 700 } },
            "Invitá a otros a acompañar"
          ),
          h(
            "p",
            { style: { margin: 0, fontSize: 15, lineHeight: 1.45, color: "#6A6378" } },
            "Podés compartir una tarjeta sin tu nombre en historias o enviar una invitación personal."
          ),
          h(
            "div",
            { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 } },
            h(
              "button",
              {
                type: "button",
                onClick: () => patch({ screen: "compartir", shareReturnScreen: "app" }),
                className: "press",
                style: {
                  height: 46,
                  border: 0,
                  borderRadius: 12,
                  background: "#251C36",
                  color: "#FCFBFD",
                  fontFamily: "inherit",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                },
              },
              "Ver tarjeta"
            ),
            h(
              "button",
              {
                type: "button",
                onClick: handleInvite,
                className: "press",
                style: {
                  height: 46,
                  borderRadius: 12,
                  border: "1.5px solid #251C36",
                  background: "transparent",
                  color: "#251C36",
                  fontFamily: "inherit",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                },
              },
              "Invitar"
            )
          )
        ),
        h(
          "p",
          { style: { margin: "12px 4px 0", fontSize: 13, lineHeight: 1.45, color: "#6A6378" } },
          "Cifras de la comunidad: ejemplo. Partidas por día: estimación ONU DESA."
        )
      );
    }

    // --- PALABRA SCREEN ---
    function renderPalabra() {
      const workId = state.offering?.workId || state.completedTodayWorkId || "rosario";
      const work = WORKS[workId] || WORKS.rosario;
      const flameScale = (0.15 + holdProgress * 0.85).toFixed(3);
      const flameOpacity = holdProgress > 0 ? 1 : 0;

      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "rich", skyClarity, streak: state.streak }),
        h(
          "div",
          { style: { flex: 1, display: "flex", flexDirection: "column", padding: "24px 20px 0" } },
          h(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                height: 48,
              },
            },
            !palabraDone
              ? h(
                  "div",
                  { style: { display: "flex", alignItems: "center", gap: 2 } },
                  h(BackButton, { onClick: () => patch({ screen: "app", tab: "inicio" }) }),
                  h("span", { style: { fontSize: 15, color: "#6A6378" } }, state.dateLabel)
                )
              : h("span", { style: { fontSize: 15, color: "#6A6378" } }, state.dateLabel),
            h(
              "span",
              {
                style: {
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "#5A3F86",
                  color: "#FCFBFD",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 700,
                  fontSize: 16,
                },
                "aria-hidden": "true",
              },
              state.hasAccount ? state.userName.charAt(0).toUpperCase() : "•"
            )
          ),
          h(
            "div",
            {
              className: `tnum ${palabraDone ? "glow" : ""}`,
              "aria-live": "polite",
              style: {
                marginTop: 8,
                display: "flex",
                alignItems: "center",
                gap: 10,
                minHeight: 52,
                padding: "0 16px",
                borderRadius: 16,
                background: "#251C36",
                color: "#FCFBFD",
              },
            },
            h(FlameIcon, { size: 22 }),
            h(
              "span",
              { style: { fontSize: 20, fontWeight: 700 } },
              formatDotNumber(state.communityCount)
            ),
            h("span", { style: { fontSize: 15, color: "#CFC7DC" } }, "almas acompañadas hoy"),
            palabraDone
              ? h(
                  "span",
                  {
                    className: "pop",
                    style: {
                      marginLeft: "auto",
                      padding: "2px 8px",
                      borderRadius: 8,
                      background: "#F2A541",
                      color: "#251C36",
                      fontSize: 15,
                      fontWeight: 700,
                    },
                  },
                  "+1"
                )
              : h(
                  "span",
                  { style: { marginLeft: "auto", fontSize: 13, color: "#B6ADC6" } },
                  "ejemplo"
                )
          ),
          h(
            "h1",
            {
              className: "serif",
              style: { margin: "24px 0 2px", fontSize: 34, lineHeight: 1.1, fontWeight: 700 },
            },
            "Tu ofrenda"
          ),
          h(
            "p",
            { className: "tnum", style: { margin: "0 0 16px", fontSize: 17, color: "#6A6378" } },
            `${work.title} · ${palabraDone ? "5 de 5 pasos" : "4 de 5 pasos"}`
          ),
          h(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 8,
              },
            },
            ["Confesión", work.title, "Comunión", "Intenciones del Papa"].map((lbl) =>
              h(
                "div",
                {
                  key: lbl,
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    minHeight: 44,
                    padding: "0 12px",
                    borderRadius: 12,
                    background: "#FCFBFD",
                    fontSize: 15,
                    fontWeight: 700,
                  },
                },
                h(
                  "svg",
                  {
                    width: 16,
                    height: 16,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "#5A3F86",
                    strokeWidth: 3,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                  },
                  h("path", { d: "M5 12.5l4.5 4.5L19 7" })
                ),
                h(
                  "span",
                  {
                    style: {
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    },
                  },
                  lbl
                )
              )
            )
          ),
          h("div", { style: { flex: 1 } }),
          h(
            "div",
            {
              style: {
                marginTop: 14,
                padding: "14px 16px",
                borderRadius: 18,
                background: "#FCFBFD",
                border: "1px solid #E4DFEB",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              },
            },
            h(
              "div",
              { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 } },
              h(
                "span",
                { style: { fontSize: 14, fontWeight: 700, color: "#251C36" } },
                "Intención de esta ofrenda"
              ),
              h(
                "span",
                { style: { fontSize: 12, fontWeight: 700, color: "#5A3F86" } },
                "🔒 Privada"
              )
            ),
            h(
              "div",
              { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 6 } },
              h(
                "button",
                {
                  type: "button",
                  onClick: () => patch({ intentionType: "most_needed" }),
                  className: "press",
                  style: {
                    padding: "8px 10px",
                    borderRadius: 10,
                    border:
                      state.intentionType === "most_needed"
                        ? "1.5px solid #251C36"
                        : "1px solid #DDD7E5",
                    background: state.intentionType === "most_needed" ? "#251C36" : "#F3F1F5",
                    color: state.intentionType === "most_needed" ? "#FCFBFD" : "#251C36",
                    fontFamily: "inherit",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                  },
                },
                "Alma que más necesite"
              ),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => patch({ intentionType: "person" }),
                  className: "press",
                  style: {
                    padding: "8px 10px",
                    borderRadius: 10,
                    border:
                      state.intentionType === "person"
                        ? "1.5px solid #251C36"
                        : "1px solid #DDD7E5",
                    background: state.intentionType === "person" ? "#251C36" : "#F3F1F5",
                    color: state.intentionType === "person" ? "#FCFBFD" : "#251C36",
                    fontFamily: "inherit",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                  },
                },
                "Por una persona"
              )
            ),
            state.intentionType === "person" &&
              h("input", {
                type: "text",
                value: state.intentionName,
                onChange: (e) => patch({ intentionName: e.target.value }),
                placeholder: "Nombre de la persona (solo en tu registro)",
                style: {
                  width: "100%",
                  height: 40,
                  padding: "0 12px",
                  borderRadius: 10,
                  border: "1.5px solid #CFC7DC",
                  background: "#FFFFFF",
                  color: "#251C36",
                  fontFamily: "inherit",
                  fontSize: 14,
                  userSelect: "text",
                },
              }),
            h(
              "span",
              { style: { fontSize: 12, lineHeight: 1.35, color: "#6A6378" } },
              "Tu intención no se publica ni se comparte en ningún lado: queda solo en tu ticket y registro personal."
            )
          ),
          h(
            "section",
            {
              "aria-labelledby": "palabra-title",
              style: {
                marginTop: 16,
                padding: "22px 20px 18px",
                borderRadius: 24,
                background: "#251C36",
                color: "#FCFBFD",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              },
            },
            h(
              "h2",
              {
                id: "palabra-title",
                style: { margin: 0, fontSize: 15, fontWeight: 700, color: "#FCE3B0" },
              },
              "Último paso · tu palabra de desapego"
            ),
            h(
              "p",
              {
                className: "serif",
                style: {
                  margin: 0,
                  fontSize: 22,
                  lineHeight: 1.3,
                  fontWeight: 500,
                  textWrap: "pretty",
                },
              },
              "“Doy mi palabra de que actué desapegado de todo pecado, incluso venial.”"
            ),
            !palabraDone
              ? h(
                  React.Fragment,
                  null,
                  // Mercado Pago-style slide-to-confirm track
                  h(
                    "div",
                    {
                      ref: slideTrackRef,
                      role: "slider",
                      "aria-label": "Deslizá para dar tu palabra",
                      "aria-valuemin": 0,
                      "aria-valuemax": 100,
                      "aria-valuenow": Math.round(slideProgress * 100),
                      style: {
                        position: "relative",
                        height: 60,
                        borderRadius: 999,
                        background: "#312645",
                        border: "1px solid rgba(252, 251, 253, 0.14)",
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        touchAction: "none",
                        userSelect: "none",
                      },
                    },
                    h("div", {
                      "aria-hidden": "true",
                      style: {
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: `calc(${(slideProgress * 100).toFixed(1)}% + 28px)`,
                        background: "linear-gradient(90deg, rgba(242,165,65,0.45), rgba(242,165,65,0.85))",
                        transition: sliding ? "none" : "width 240ms cubic-bezier(.2,.8,.2,1)",
                        pointerEvents: "none",
                      },
                    }),
                    h(
                      "span",
                      {
                        style: {
                          position: "relative",
                          fontSize: 14,
                          fontWeight: 700,
                          color: "#EAE6EF",
                          opacity: Math.max(0.15, 1 - slideProgress * 1.4),
                          paddingLeft: 32,
                          pointerEvents: "none",
                        },
                      },
                      "Deslizá para dar tu palabra →"
                    ),
                    h(
                      "div",
                      {
                        onPointerDown: onSlideStart,
                        onTouchStart: onSlideStart,
                        style: {
                          position: "absolute",
                          left: 4,
                          top: 4,
                          width: 50,
                          height: 50,
                          borderRadius: "50%",
                          background: "#F2A541",
                          color: "#251C36",
                          display: "grid",
                          placeItems: "center",
                          fontWeight: 700,
                          fontSize: 18,
                          cursor: "grab",
                          touchAction: "none",
                          userSelect: "none",
                          WebkitUserSelect: "none",
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.35)",
                          transform: `translateX(${(slideProgress * ((slideTrackRef.current?.clientWidth || 302) - 58)).toFixed(1)}px)`,
                          transition: sliding ? "none" : "transform 240ms cubic-bezier(.2,.8,.2,1)",
                        },
                      },
                      "→"
                    )
                  ),
                  h(
                    "span",
                    { style: { fontSize: 13, lineHeight: 1.45, color: "#B6ADC6" } },
                    "Deslizá hasta el final para encender tu vela. Si soltás antes, no pasa nada."
                  )
                )
              : h(
                  React.Fragment,
                  null,
                  h(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        height: 60,
                        padding: "0 18px",
                        borderRadius: 14,
                        background: "#5A3F86",
                        fontSize: 17,
                        fontWeight: 700,
                      },
                    },
                    h(
                      "svg",
                      { width: 22, height: 30, viewBox: "0 0 22 30", "aria-hidden": "true" },
                      h("path", {
                        d: "M11 1c.5 2.6 4.5 5.4 4.5 9.2a4.5 4.5 0 0 1-9 0c0-2 1-3.4 2.1-4.6.2 1.3.7 2.2 1.6 2.6-.3-2.5.3-4.9.8-7.2z",
                        fill: "#F2A541",
                      }),
                      h("rect", { x: 10.3, y: 14, width: 1.4, height: 3, fill: "#CFC7DC" }),
                      h("rect", { x: 6, y: 17, width: 10, height: 13, rx: 2, fill: "#FCFBFD" })
                    ),
                    "Diste tu palabra"
                  ),
                  h(
                    "button",
                    {
                      type: "button",
                      onClick: () =>
                        patch({
                          offering: null,
                          screen: "concedida",
                        }),
                      className: "press reveal",
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        height: 52,
                        border: 0,
                        borderRadius: 14,
                        background: "#F2A541",
                        color: "#251C36",
                        fontFamily: "inherit",
                        fontWeight: 700,
                        fontSize: 17,
                        cursor: "pointer",
                      },
                    },
                    "Ver mi ofrenda completa"
                  )
                )
          )
        ),
        palabraDone
          ? h(
              "svg",
              { className: "rise", viewBox: "0 0 24 24", "aria-hidden": "true" },
              h("path", {
                d: "M12 2.5c.6 3.2 5.5 6.6 5.5 11.3a5.5 5.5 0 0 1-11 0c0-2.4 1.3-4.2 2.6-5.6.2 1.6.9 2.7 2 3.2-.4-3 .3-6 .9-8.9z",
                fill: "#F2A541",
              }),
              h("path", {
                d: "M12 12.5c.3 1.3 2.2 2.4 2.2 4.1a2.2 2.2 0 0 1-4.4 0c0-1.5.9-2.6 2.2-4.1z",
                fill: "#FCE3B0",
              })
            )
          : null,
        h(
          "div",
          { style: { height: 32 } }
        ),
        palabraDone &&
          h(
            "div",
            {
              className: "vep-soul-leap",
              "aria-hidden": "true",
              style: {
                position: "absolute",
                left: "50%",
                bottom: 96,
                marginLeft: -38,
                width: 76,
                height: 100,
                zIndex: 999999,
                filter: "drop-shadow(0 0 22px rgba(255, 255, 255, 0.98))",
              },
            },
            h(
              "svg",
              { width: 76, height: 100, viewBox: "0 0 48 64", style: { overflow: "visible" } },
              h("circle", { cx: 24, cy: 24, r: 26, fill: "rgba(255, 255, 255, 0.55)" }),
              h("circle", { cx: 24, cy: 24, r: 19, fill: "rgba(255, 255, 255, 0.78)" }),
              h("path", {
                d: "M24 5 C14.5 5 8 12.5 8 22.5 C8 31 12.5 37 16.5 43.5 C19 47.5 21.5 52.5 24 56.5 C26.5 52.5 29 47.5 31.5 43.5 C35.5 37 40 31 40 22.5 C40 12.5 33.5 5 24 5 Z",
                fill: "#FFFFFF",
                stroke: "#FFFFFF",
                strokeWidth: 1.5,
              }),
              h("circle", { cx: 19.5, cy: 21.5, r: 1.7, fill: "#251C36", opacity: 0.72 }),
              h("circle", { cx: 28.5, cy: 21.5, r: 1.7, fill: "#251C36", opacity: 0.72 }),
              h("circle", { cx: 24, cy: 29, r: 3.2, fill: "#FCE3B0", opacity: 0.9 })
            )
          )
      );
    }

    // --- CONCEDIDA SCREEN (Ticket de ofrenda) ---
    function renderConcedida() {
      const workId = state.completedTodayWorkId || "rosario";
      const work = WORKS[workId] || WORKS.rosario;
      const ticketNum = String(state.ticketNumber || 4).padStart(4, "0");
      const todayShort = "26/11/2026";
      const privateIntention =
        state.intentionType === "person" && state.intentionName.trim()
          ? state.intentionName.trim()
          : "El alma que más lo necesite";

      const ticketSteps = [
        { num: "01", title: "Confesión", sub: "Registrada · " + todayShort },
        { num: "02", title: "Obra del día", sub: `${work.title} · registrada ${todayShort}` },
        { num: "03", title: "Comunión", sub: "Registrada · " + todayShort },
        { num: "04", title: "Rezar por las intenciones del Papa", sub: "Registrada · " + todayShort },
        { num: "05", title: "Palabra de desapego de todo pecado", sub: "Registrada · " + todayShort },
      ];

      function renderSawtooth(flip = false) {
        const teeth = Array.from({ length: 24 })
          .map((_, i) => `${i * 15},12 ${i * 15 + 7.5},0 ${(i + 1) * 15},12`)
          .join(" ");
        return h(
          "svg",
          {
            viewBox: "0 0 360 12",
            preserveAspectRatio: "none",
            "aria-hidden": "true",
            style: {
              display: "block",
              width: "100%",
              height: 11,
              transform: flip ? "rotate(180deg)" : undefined,
            },
          },
          h("polygon", { points: `0,12 ${teeth} 360,12`, fill: "#F7F3EA" })
        );
      }

      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#251C36",
            color: "#FCFBFD",
            display: "flex",
            flexDirection: "column",
            padding: "24px 16px 24px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: true, variant: "rich", skyClarity, streak: state.streak, celebration: true }),
        // Large pure-white leaping soul over everything (z-index: 999999)
        h(
          "div",
          {
            className: "vep-soul-leap",
            "aria-hidden": "true",
            style: {
              position: "absolute",
              left: "50%",
              bottom: 84,
              marginLeft: -38,
              width: 76,
              height: 100,
              zIndex: 999999,
              filter: "drop-shadow(0 0 22px rgba(255, 255, 255, 0.98))",
            },
          },
          h(
            "svg",
            { width: 76, height: 100, viewBox: "0 0 48 64", style: { overflow: "visible" } },
            h("circle", { cx: 24, cy: 24, r: 26, fill: "rgba(255, 255, 255, 0.55)" }),
            h("circle", { cx: 24, cy: 24, r: 19, fill: "rgba(255, 255, 255, 0.78)" }),
            h("path", {
              d: "M24 5 C14.5 5 8 12.5 8 22.5 C8 31 12.5 37 16.5 43.5 C19 47.5 21.5 52.5 24 56.5 C26.5 52.5 29 47.5 31.5 43.5 C35.5 37 40 31 40 22.5 C40 12.5 33.5 5 24 5 Z",
              fill: "#FFFFFF",
              stroke: "#FFFFFF",
              strokeWidth: 1.5,
            }),
            h("circle", { cx: 19.5, cy: 21.5, r: 1.7, fill: "#251C36", opacity: 0.72 }),
            h("circle", { cx: 28.5, cy: 21.5, r: 1.7, fill: "#251C36", opacity: 0.72 }),
            h("circle", { cx: 24, cy: 29, r: 3.2, fill: "#FCE3B0", opacity: 0.9 })
          )
        ),
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            },
          },
          h(
            "div",
            { style: { display: "flex", alignItems: "center", gap: 8 } },
            h(FlameIcon, { size: 20, className: "flicker" }),
            h(
              "span",
              { style: { fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", color: "#FCE3B0" } },
              "VACIEMOS EL PURGATORIO"
            )
          ),
          h(
            "span",
            {
              className: "tnum",
              style: { fontSize: 13, fontWeight: 700, color: "#CFC7DC" },
            },
            `${formatDotNumber(state.communityCount)} almas hoy`
          )
        ),
        h(
          "div",
          {
            style: {
              filter: "drop-shadow(0 20px 36px rgba(0, 0, 0, 0.45))",
            },
          },
          renderSawtooth(false),
          h(
            "div",
            {
              style: {
                background: "#F7F3EA",
                color: "#251C36",
                padding: "16px 20px 18px",
                position: "relative",
                overflow: "hidden",
              },
            },
            h(
              "div",
              {
                className: "tnum",
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: "#6A6378",
                },
              },
              h("span", null, `TICKET DE OFRENDA · N.° ${ticketNum}`),
              h("span", null, todayShort)
            ),
            h(
              "h1",
              {
                className: "serif",
                style: {
                  margin: "8px 0 12px",
                  fontSize: 30,
                  lineHeight: 1.1,
                  fontWeight: 700,
                  color: "#251C36",
                },
              },
              "Ofrenda completa"
            ),
            h(
              "div",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: 5,
                  paddingBottom: 12,
                  borderBottom: "1px dashed #CBC3B4",
                  fontSize: 13,
                },
              },
              h(
                "div",
                { style: { display: "flex", justifyContent: "space-between", gap: 8 } },
                h("span", { style: { color: "#6A6378", fontWeight: 700, fontSize: 11, letterSpacing: "0.05em" } }, "OBRA"),
                h("span", { style: { fontWeight: 700, textAlign: "right" } }, work.title)
              ),
              h(
                "div",
                { style: { display: "flex", justifyContent: "space-between", gap: 8, alignItems: "baseline" } },
                h("span", { style: { color: "#6A6378", fontWeight: 700, fontSize: 11, letterSpacing: "0.05em" } }, "INTENCIÓN · 🔒 PRIVADA"),
                h("span", { style: { fontWeight: 700, color: "#5A3F86", textAlign: "right" } }, privateIntention)
              )
            ),
            h(
              "div",
              {
                style: {
                  marginTop: 10,
                  marginBottom: 6,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: "#6A6378",
                },
              },
              "PASOS · EN EL ORDEN QUE QUIERAS"
            ),
            h(
              "div",
              { style: { position: "relative" } },
              ticketSteps.map((st, idx) =>
                h(
                  "div",
                  {
                    key: st.num,
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "7px 0",
                      borderBottom: idx < ticketSteps.length - 1 ? "1px solid rgba(37, 28, 54, 0.08)" : "none",
                    },
                  },
                  h(
                    "span",
                    { className: "tnum", style: { fontSize: 12, fontWeight: 700, color: "#8B8399", width: 20 } },
                    st.num
                  ),
                  h(
                    "div",
                    { style: { flex: 1, minWidth: 0 } },
                    h("div", { style: { fontSize: 14, fontWeight: 700, lineHeight: 1.25 } }, st.title),
                    h("div", { className: "tnum", style: { fontSize: 11, color: "#6A6378", marginTop: 1 } }, st.sub)
                  ),
                  h(
                    "span",
                    { style: { fontSize: 14, fontWeight: 700, color: "#251C36" }, "aria-hidden": "true" },
                    "✓"
                  )
                )
              ),
              h(
                "div",
                {
                  className: "vep-stamp-in",
                  "aria-label": "Sello: Indulgencia plenaria concedida",
                  style: {
                    position: "absolute",
                    left: "50%",
                    top: "48%",
                    marginLeft: -124,
                    marginTop: -46,
                    width: 248,
                    padding: "8px 12px",
                    border: "2.5px solid #244EA8",
                    borderRadius: 8,
                    color: "#244EA8",
                    background: "rgba(247, 243, 234, 0.58)",
                    textAlign: "center",
                    pointerEvents: "none",
                    boxShadow: "inset 0 0 0 1px rgba(36, 78, 168, 0.25)",
                  },
                },
                h(
                  "div",
                  { style: { fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", lineHeight: 1.1 } },
                  "INDULGENCIA PLENARIA"
                ),
                h(
                  "div",
                  { style: { fontSize: 24, fontWeight: 700, letterSpacing: "0.04em", lineHeight: 1.1, margin: "2px 0" } },
                  "CONCEDIDA"
                ),
                h(
                  "div",
                  { className: "tnum", style: { fontSize: 10, fontWeight: 700, letterSpacing: "0.06em" } },
                  `${todayShort} · TICKET N.° ${ticketNum}`
                )
              )
            ),
            h(
              "div",
              {
                style: {
                  marginTop: 10,
                  paddingTop: 12,
                  borderTop: "1px dashed #CBC3B4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                },
              },
              h(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: 5 } },
                h(
                  "span",
                  { className: "tnum", style: { fontSize: 12, fontWeight: 700, letterSpacing: "0.04em" } },
                  "5 / 5 REGISTRADOS"
                ),
                h(
                  "div",
                  { style: { display: "flex", gap: 4 }, "aria-hidden": "true" },
                  [0, 1, 2, 3, 4].map((i) =>
                    h("span", {
                      key: i,
                      style: { width: 18, height: 5, background: "#251C36", borderRadius: 1 },
                    })
                  )
                )
              ),
              h(
                "button",
                {
                  type: "button",
                  onClick: () =>
                    patch({ screen: "compartir", shareReturnScreen: "concedida" }),
                  className: "press",
                  style: {
                    padding: "8px 12px",
                    borderRadius: 10,
                    border: "1.5px solid #251C36",
                    background: "transparent",
                    color: "#251C36",
                    fontFamily: "inherit",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: "pointer",
                  },
                },
                "Compartir ↗"
              )
            )
          ),
          renderSawtooth(true)
        ),
        !state.hasAccount
          ? h(
              "div",
              {
                style: {
                  marginTop: 16,
                  padding: "14px 16px",
                  borderRadius: 16,
                  background: "rgba(37, 28, 54, 0.78)",
                  border: "1px solid rgba(252, 251, 253, 0.2)",
                  backdropFilter: "blur(6px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                },
              },
              h(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: 3 } },
                h(
                  "span",
                  { style: { fontSize: 15, fontWeight: 700, color: "#FCFBFD" } },
                  "¿Querés guardar tu indulgencia?"
                ),
                h(
                  "span",
                  { style: { fontSize: 13, lineHeight: 1.4, color: "#CFC7DC" } },
                  "Creá tu cuenta para guardar este ticket en tu registro privado y sumar tu racha, o seguí así sin cuenta."
                )
              ),
              h(
                "div",
                { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 } },
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      patch({
                        hasAccount: true,
                        streak: state.streak > 0 ? state.streak : 1,
                      });
                      showToast("Cuenta creada · Ticket guardado en tu registro");
                    },
                    className: "press",
                    style: {
                      height: 42,
                      border: 0,
                      borderRadius: 12,
                      background: "#F2A541",
                      color: "#251C36",
                      fontFamily: "inherit",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                    },
                  },
                  "Crear cuenta"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () =>
                      patch({ screen: "app", tab: "inicio", offering: null }),
                    className: "press",
                    style: {
                      height: 42,
                      borderRadius: 12,
                      border: "1.5px solid #5C5172",
                      background: "transparent",
                      color: "#EAE6EF",
                      fontFamily: "inherit",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                    },
                  },
                  "Continuar así"
                )
              )
            )
          : state.streak > 0 &&
            h(
              "div",
              {
                className: "vep-streak-aura",
                style: {
                  marginTop: 16,
                  padding: "11px 14px",
                  borderRadius: 14,
                  background: "rgba(242, 165, 65, 0.12)",
                  border: "1px solid rgba(242, 165, 65, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                },
              },
              h(FlameIcon, { size: 20, className: "flicker" }),
              h(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: 1 } },
                h(
                  "span",
                  { style: { fontSize: 14, fontWeight: 700, color: "#FCE3B0" } },
                  `Cielo despejado · Racha x${state.streak}`
                ),
                h(
                  "span",
                  { style: { fontSize: 12, lineHeight: 1.35, color: "#EAE6EF" } },
                  state.streak >= 5
                    ? "Tu perseverancia enciende una luz intensa y guía más almas."
                    : "Guardado en tu registro privado. Tu constancia abre el cielo."
                )
              )
            ),
        h("div", { style: { flex: 1, minHeight: 16 } }),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 8 } },
          h(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 8,
              },
            },
            h(
              "button",
              {
                type: "button",
                onClick: handleInvite,
                className: "press",
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: 48,
                  borderRadius: 14,
                  border: "1.5px solid #5C5172",
                  background: "transparent",
                  color: "#FCFBFD",
                  fontFamily: "inherit",
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: "pointer",
                },
              },
              "Invitar"
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => patch({ screen: "app", tab: "inicio", offering: null }),
                className: "press",
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: 48,
                  borderRadius: 14,
                  border: 0,
                  background: "#F2A541",
                  color: "#251C36",
                  fontFamily: "inherit",
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: "pointer",
                },
              },
              "Ir al inicio"
            )
          ),
          h(
            "p",
            {
              style: {
                margin: "4px 0 0",
                fontSize: 13,
                color: "#B6ADC6",
                textAlign: "center",
              },
            },
            "VEP no certifica frutos espirituales. Tu intención es 100% privada."
          )
        )
      );
    }

    // --- COMPARTIR SCREEN ---
    function renderCompartir() {
      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            padding: "52px 24px 32px",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
        h(
          "div",
          { style: { display: "flex", alignItems: "center", gap: 4, height: 48 } },
          h(BackButton, {
            onClick: () =>
              patch({ screen: state.shareReturnScreen || "concedida" }),
          }),
          h("h1", { style: { margin: 0, fontSize: 20, fontWeight: 700 } }, "Compartir tarjeta")
        ),
        h(
          "p",
          { style: { margin: "4px 0 20px", fontSize: 15, lineHeight: 1.45, color: "#6A6378" } },
          "Para historias de Instagram o estados de WhatsApp. No lleva tu nombre."
        ),
        h(
          "div",
          {
            style: {
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            },
          },
          h(
            "div",
            {
              className: "tnum",
              role: "img",
              "aria-label": `Vista previa de la tarjeta: una vela encendida, Hoy ofrecí una indulgencia plenaria por los fieles difuntos y ${formatDotNumber(state.communityCount)} almas acompañadas hoy`,
              style: {
                width: 252,
                height: 448,
                borderRadius: 20,
                background: "#251C36",
                color: "#FCFBFD",
                padding: "28px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                boxShadow: "0 18px 40px rgba(37, 28, 54, 0.22)",
              },
            },
            h(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#FCE3B0",
                },
              },
              h(FlameIcon, { size: 14 }),
              "Vaciemos el Purgatorio"
            ),
            h(
              "div",
              { style: { flex: 1, display: "flex", alignItems: "center" } },
              h(
                "svg",
                { width: 48, height: 96, viewBox: "0 0 72 132", "aria-hidden": "true" },
                h("circle", { cx: 36, cy: 30, r: 30, fill: "#F2A541", opacity: 0.14 }),
                h("path", {
                  d: "M36 4c1.6 8 13 15.5 13 27a13 13 0 0 1-26 0c0-6 3.2-10.6 6.6-14 .5 4 2.3 6.8 5 8-1-7.5.7-14 1.4-21z",
                  fill: "#F2A541",
                }),
                h("path", {
                  d: "M36 28c.8 3.4 5.6 6.1 5.6 10.3a5.6 5.6 0 0 1-11.2 0c0-3.8 2.4-6.6 5.6-10.3z",
                  fill: "#FCE3B0",
                }),
                h("rect", { x: 35, y: 44, width: 2, height: 8, fill: "#CFC7DC" }),
                h("rect", { x: 20, y: 52, width: 32, height: 80, rx: 5, fill: "#FCFBFD" })
              )
            ),
            h(
              "p",
              {
                className: "serif",
                style: {
                  margin: 0,
                  fontSize: 22,
                  lineHeight: 1.2,
                  fontWeight: 700,
                  textWrap: "balance",
                },
              },
              "Hoy ofrecí una indulgencia plenaria por los fieles difuntos"
            ),
            h(
              "p",
              { style: { margin: "16px 0 0", fontSize: 14, color: "#CFC7DC" } },
              h(
                "span",
                { style: { fontWeight: 700, color: "#FCFBFD" } },
                formatDotNumber(state.communityCount)
              ),
              " almas acompañadas hoy"
            ),
            h(
              "p",
              { style: { margin: "18px 0 0", fontSize: 12, color: "#B6ADC6" } },
              "Sumate con tu ofrenda en VEP"
            )
          )
        ),
        h(
          "div",
          { style: { marginTop: 24, display: "flex", flexDirection: "column", gap: 8 } },
          h(
            "button",
            {
              type: "button",
              onClick: handleShareCard,
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                height: 52,
                border: 0,
                borderRadius: 14,
                background: "#251C36",
                color: "#FCFBFD",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 17,
                cursor: "pointer",
              },
            },
            h(
              "svg",
              {
                width: 20,
                height: 20,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 2,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
              },
              h("path", { d: "M12 15V3M7 8l5-5 5 5" }),
              h("path", { d: "M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" })
            ),
            "Compartir imagen"
          ),
          h(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 8,
              },
            },
            h(
              "button",
              {
                type: "button",
                onClick: handleDownloadCard,
                className: "press",
                style: {
                  height: 48,
                  border: "1.5px solid #251C36",
                  borderRadius: 14,
                  background: "transparent",
                  color: "#251C36",
                  fontFamily: "inherit",
                  fontWeight: 700,
                  fontSize: 17,
                  cursor: "pointer",
                },
              },
              "Descargar imagen"
            ),
            h(
              "button",
              {
                type: "button",
                onClick: handleInvite,
                className: "press",
                style: {
                  height: 48,
                  border: "1.5px solid #251C36",
                  borderRadius: 14,
                  background: "transparent",
                  color: "#251C36",
                  fontFamily: "inherit",
                  fontWeight: 700,
                  fontSize: 17,
                  cursor: "pointer",
                },
              },
              "Invitar"
            )
          )
        )
      );
    }

    // --- OVERLAY MODALS (ObraDetalle & Perfil) ---
    function renderObraDetalleModal() {
      const workId = state.selectedWorkModal;
      if (!workId) return null;
      const w = WORKS[workId] || WORKS.rosario;

      return h(
        "div",
        {
          className: "vep-overlay",
          style: {
            position: "sticky",
            bottom: 0,
            left: 0,
            right: 0,
            height: "var(--vep-vh, 100dvh)",
            marginTop: "calc(-1 * var(--vep-vh, 100dvh))",
            zIndex: 60,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          },
        },
        h("div", {
          onClick: () => patch({ selectedWorkModal: null }),
          style: {
            position: "absolute",
            inset: 0,
            background: "rgba(37, 28, 54, 0.55)",
          },
        }),
        h(
          "section",
          {
            role: "dialog",
            "aria-label": w.title,
            className: "vep-sheet vep-scroll",
            style: {
              position: "relative",
              maxHeight: "88dvh",
              overflowY: "auto",
              background: "#FCFBFD",
              borderRadius: "24px 24px 0 0",
              padding: "12px 24px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            },
          },
          h("span", {
            "aria-hidden": "true",
            style: {
              alignSelf: "center",
              width: 40,
              height: 4,
              borderRadius: 2,
              background: "#D3CCDD",
            },
          }),
          h(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              },
            },
            h(
              "h2",
              {
                className: "serif",
                style: { margin: 0, fontSize: 28, lineHeight: 1.2, fontWeight: 700 },
              },
              w.title
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => patch({ selectedWorkModal: null }),
                className: "press",
                "aria-label": "Cerrar",
                style: {
                  display: "grid",
                  placeItems: "center",
                  width: 44,
                  height: 44,
                  marginRight: -10,
                  border: 0,
                  background: "transparent",
                  color: "#251C36",
                  cursor: "pointer",
                },
              },
              h(
                "svg",
                {
                  width: 22,
                  height: 22,
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: 2,
                  strokeLinecap: "round",
                  "aria-hidden": "true",
                },
                h("path", { d: "M6 6l12 12M18 6L6 18" })
              )
            )
          ),
          h(
            "p",
            { style: { margin: 0, fontSize: 17, lineHeight: 1.55, textWrap: "pretty" } },
            w.description
          ),
          h(
            "ul",
            {
              style: {
                margin: 0,
                padding: 0,
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              },
            },
            w.bullets.map((b, i) =>
              h(
                "li",
                {
                  key: i,
                  style: {
                    display: "flex",
                    gap: 12,
                    fontSize: 15,
                    lineHeight: 1.45,
                    color: "#3E3550",
                  },
                },
                h("span", {
                  style: {
                    width: 6,
                    height: 6,
                    marginTop: 8,
                    borderRadius: "50%",
                    background: "#5A3F86",
                    flex: "none",
                  },
                }),
                b
              )
            )
          ),
          h(
            "p",
            { style: { margin: 0, fontSize: 13, lineHeight: 1.45, color: "#6A6378" } },
            w.citation
          ),
          h(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 14px",
                borderRadius: 14,
                background: "#F3F1F5",
              },
            },
            h(
              "svg",
              {
                width: 20,
                height: 20,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "#5A3F86",
                strokeWidth: 1.75,
                strokeLinecap: "round",
                "aria-hidden": "true",
              },
              h("circle", { cx: 12, cy: 12, r: 9 }),
              h("path", { d: "M12 7v5l3 2" })
            ),
            h(
              "span",
              { className: "tnum", style: { fontSize: 15, lineHeight: 1.4 } },
              w.deadlineText
            )
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => startWork(w.id),
              className: "press",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 52,
                border: 0,
                borderRadius: 14,
                background: "#251C36",
                color: "#FCFBFD",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 17,
                cursor: "pointer",
              },
            },
            "Empezar esta obra"
          )
        )
      );
    }

    function renderProfileModal() {
      if (!state.profileModal) return null;
      const parishes = [
        ["San Nicolás de Bari", "6 dic"],
        ["Nuestra Señora de Luján", "8 may"],
        ["San Cayetano", "7 ago"],
      ];

      return h(
        "div",
        {
          className: "vep-overlay",
          style: {
            position: "sticky",
            bottom: 0,
            left: 0,
            right: 0,
            height: "var(--vep-vh, 100dvh)",
            marginTop: "calc(-1 * var(--vep-vh, 100dvh))",
            zIndex: 60,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          },
        },
        h("div", {
          onClick: () => patch({ profileModal: false }),
          style: {
            position: "absolute",
            inset: 0,
            background: "rgba(37, 28, 54, 0.55)",
          },
        }),
        h(
          "section",
          {
            role: "dialog",
            "aria-label": "Tu perfil",
            className: "vep-sheet vep-scroll",
            style: {
              position: "relative",
              maxHeight: 680,
              overflowY: "auto",
              background: "#FCFBFD",
              borderRadius: "24px 24px 0 0",
              padding: "12px 24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            },
          },
          h("span", {
            "aria-hidden": "true",
            style: {
              alignSelf: "center",
              width: 40,
              height: 4,
              borderRadius: 2,
              background: "#D3CCDD",
            },
          }),
          h(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              },
            },
            h(
              "h2",
              {
                className: "serif",
                style: { margin: 0, fontSize: 28, lineHeight: 1.2, fontWeight: 700 },
              },
              state.hasAccount ? "Tu perfil" : "Estás sin cuenta"
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => patch({ profileModal: false }),
                className: "press",
                "aria-label": "Cerrar",
                style: {
                  display: "grid",
                  placeItems: "center",
                  width: 44,
                  height: 44,
                  marginRight: -10,
                  border: 0,
                  background: "transparent",
                  color: "#251C36",
                  cursor: "pointer",
                },
              },
              h(
                "svg",
                {
                  width: 22,
                  height: 22,
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: 2,
                  strokeLinecap: "round",
                  "aria-hidden": "true",
                },
                h("path", { d: "M6 6l12 12M18 6L6 18" })
              )
            )
          ),
          state.hasAccount
            ? h(
                React.Fragment,
                null,
                h(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: 14,
                      borderRadius: 16,
                      background: "#F3F1F5",
                    },
                  },
                  h(
                    "span",
                    {
                      style: {
                        width: 42,
                        height: 42,
                        borderRadius: "50%",
                        background: "#5A3F86",
                        color: "#FCFBFD",
                        display: "grid",
                        placeItems: "center",
                        fontWeight: 700,
                        fontSize: 18,
                      },
                    },
                    "L"
                  ),
                  h(
                    "div",
                    { style: { flex: 1, display: "flex", flexDirection: "column" } },
                    h("span", { style: { fontSize: 17, fontWeight: 700 } }, "Lucía"),
                    h(
                      "span",
                      { style: { fontSize: 14, color: "#6A6378" } },
                      "Historial privado · nunca mostramos nombres"
                    )
                  )
                ),
                h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: 8 } },
                  h(
                    "span",
                    { style: { fontSize: 15, fontWeight: 700, color: "#5A3F86" } },
                    "Tu parroquia (aviso patronal)"
                  ),
                  h(
                    "div",
                    { style: { display: "flex", flexDirection: "column", gap: 6 } },
                    parishes.map(([pName, pDate]) => {
                      const active = state.parishName === pName;
                      return h(
                        "button",
                        {
                          key: pName,
                          type: "button",
                          onClick: () => {
                            patch({ parishName: pName, parishDate: pDate });
                            showToast(`Parroquia: ${pName} (${pDate})`);
                          },
                          className: "press",
                          style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "10px 14px",
                            borderRadius: 12,
                            border: active ? "1.5px solid #5A3F86" : "1px solid #E3DEEA",
                            background: active ? "#EEEAF4" : "#FCFBFD",
                            color: "#251C36",
                            fontFamily: "inherit",
                            fontSize: 15,
                            fontWeight: active ? 700 : 500,
                            cursor: "pointer",
                          },
                        },
                        h("span", null, pName),
                        h("span", { className: "tnum", style: { color: "#6A6378", fontSize: 13 } }, pDate)
                      );
                    })
                  )
                ),
                h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: 6 } },
                  h(
                    "span",
                    { style: { fontSize: 15, fontWeight: 700, color: "#5A3F86" } },
                    "Últimas ofrendas completadas"
                  ),
                  state.history.slice(0, 4).map((item, idx) =>
                    h(
                      "div",
                      {
                        key: idx,
                        className: "tnum",
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: 15,
                          padding: "6px 0",
                          borderBottom: "1px solid #EAE6EF",
                        },
                      },
                      h("span", { style: { fontWeight: 500 } }, item.workTitle),
                      h("span", { style: { color: "#6A6378" } }, item.date)
                    )
                  )
                ),
                h(
                  "div",
                  { style: { display: "flex", gap: 8, marginTop: 4 } },
                  h(
                    "button",
                    {
                      type: "button",
                      onClick: () =>
                        patch({ profileModal: false, screen: "recordatorio" }),
                      className: "press",
                      style: {
                        flex: 1,
                        height: 46,
                        borderRadius: 12,
                        border: "1.5px solid #D9D3E2",
                        background: "transparent",
                        color: "#251C36",
                        fontFamily: "inherit",
                        fontSize: 15,
                        fontWeight: 700,
                        cursor: "pointer",
                      },
                    },
                    "Ver los 5 pasos"
                  ),
                  h(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        patch({ hasAccount: false, profileModal: false });
                        showToast("Modo sin cuenta activado");
                      },
                      className: "press",
                      style: {
                        flex: 1,
                        height: 46,
                        borderRadius: 12,
                        border: "1.5px solid #D9D3E2",
                        background: "transparent",
                        color: "#6A6378",
                        fontFamily: "inherit",
                        fontSize: 15,
                        fontWeight: 700,
                        cursor: "pointer",
                      },
                    },
                    "Cerrar sesión"
                  )
                )
              )
            : h(
                React.Fragment,
                null,
                h(
                  "p",
                  { style: { margin: 0, fontSize: 16, lineHeight: 1.5, color: "#3E3550" } },
                  "Con cuenta guardás tu racha, tus ofrendas suman a la comunidad y recibís el aviso de la fiesta de tu parroquia."
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      patch({
                        hasAccount: true,
                        streak: state.streak > 0 ? state.streak : 3,
                        profileModal: false,
                      });
                      showToast("Sesión iniciada como Lucía");
                    },
                    className: "press",
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      height: 52,
                      border: 0,
                      borderRadius: 14,
                      background: "#251C36",
                      color: "#FCFBFD",
                      fontFamily: "inherit",
                      fontWeight: 700,
                      fontSize: 17,
                      cursor: "pointer",
                    },
                  },
                  "Entrar con Google"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () =>
                      patch({ profileModal: false, screen: "pregunta" }),
                    className: "press",
                    style: {
                      height: 46,
                      borderRadius: 14,
                      border: "1.5px solid #D9D3E2",
                      background: "transparent",
                      color: "#5A3F86",
                      fontFamily: "inherit",
                      fontSize: 16,
                      fontWeight: 700,
                      cursor: "pointer",
                    },
                  },
                  "Repasar cómo funciona"
                )
              )
        )
      );
    }

    // --- MAIN APP SHELL (tabbed screens) ---
    function renderAppShell() {
      return h(
        "div",
        {
          className: "sans vep-screen",
          style: {
            width: "100%",
            minHeight: "var(--vep-vh, 100dvh)",
            background: "#F3F1F5",
            color: "#251C36",
            display: "flex",
            flexDirection: "column",
            overflowX: "clip",
            position: "relative",
            isolation: "isolate",
          },
        },
        h(SoulsAndCloudsBackdrop, { dark: false, variant: "ambient", skyClarity, streak: state.streak }),
        state.tab === "inicio"
          ? renderInicioTab()
          : state.tab === "calendario"
          ? renderCalendarioTab()
          : renderComunidadTab(),
        renderBottomNav(),
        renderObraDetalleModal(),
        renderProfileModal()
      );
    }

    let currentView = null;
    switch (state.screen) {
      case "invitacion":
        currentView = renderInvitacion();
        break;
      case "meta":
        currentView = renderMeta();
        break;
      case "pregunta":
        currentView = renderPregunta();
        break;
      case "recordatorio":
        currentView = renderRecordatorio();
        break;
      case "queEs":
        currentView = renderQueEs();
        break;
      case "queHacer":
        currentView = renderQueHacer();
        break;
      case "cuando":
        currentView = renderCuando();
        break;
      case "metaRacha":
        currentView = renderMetaRacha();
        break;
      case "registro":
        currentView = renderRegistro();
        break;
      case "palabra":
        currentView = renderPalabra();
        break;
      case "concedida":
        currentView = renderConcedida();
        break;
      case "compartir":
        currentView = renderCompartir();
        break;
      default:
        currentView = renderAppShell();
    }

    return h(
      "div",
      {
        style: {
          width: "100%",
          minHeight: "var(--vep-vh, 100dvh)",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflowX: "clip",
          userSelect: "none",
        },
      },
      currentView,
      toast
        ? h(
            "div",
            {
              role: "status",
              className: "sans vep-toast",
              style: {
                position: "absolute",
                left: 24,
                right: 24,
                top: 16,
                zIndex: 50,
                padding: "10px 16px",
                borderRadius: 12,
                background: "#251C36",
                color: "#FCFBFD",
                fontSize: 14,
                fontWeight: 700,
                textAlign: "center",
                boxShadow: "0 10px 24px rgba(37, 28, 54, 0.28)",
                pointerEvents: "none",
              },
            },
            toast
          )
        : null
    );
  }

  window.VepApp = VepApp;
})();
