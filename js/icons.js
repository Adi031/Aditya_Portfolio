/* Inline SVG icons and the logic that picks a logo for each skill */
const ICONS = {
  gh:'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
  in:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>'
};

/* Hand-drawn icons for skills that have no standard logo. Add your own the same way: name -> [tile colour, text colour, svg]. */
const CUSTOM_ICONS = {"SQL": ["#F1EEE8", "#101010", "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#101010\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"7\" ry=\"3\"/><path d=\"M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3\"/></svg>"], "REST APIs": ["#F1EEE8", "#101010", "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#101010\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 4C6 4 6 6 6 8s0 3-3 4c3 1 3 2 3 4s0 4 3 4M15 4c3 0 3 2 3 4s0 3 3 4c-3 1-3 2-3 4s0 4-3 4\"/><path d=\"M11 12h2\"/></svg>"], "Spring Data JPA": ["#F1EEE8", "#101010", "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#101010\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"13\" width=\"7\" height=\"7\" rx=\"1\"/><path d=\"M10 7.5h4a3 3 0 0 1 3 3V13M15.5 11.5 17 13l1.5-1.5\"/></svg>"]};

/* Other spellings that should show the same logo. Left side: how you might type it. Right side: logo key in logos.js. */
const LOGO_ALIASES = {
  html: "html5", css: "css3", js: "javascript", ts: "typescript", node: "nodejs", "nodejs": "nodejs", reactjs: "react", vue: "vuejs", angularjs: "angular",
  springboot: "spring", springframework: "spring", springmvc: "spring", springsecurity: "spring", spring_boot: "spring",
  postgres: "postgresql", sqlserver: "microsoftsqlserver", mssql: "microsoftsqlserver", mongo: "mongodb",
  aws: "amazonwebservices", gcp: "googlecloud", k8s: "kubernetes", vs: "vscode", visualstudiocode: "vscode", intellijidea: "intellij",
  cpp: "cplusplus", gitandgithub: "github", apachemaven: "maven", apachetomcat: "tomcat", kafka: "apachekafka", tailwind: "tailwindcss",
  nextjs: "nextjs", expressjs: "express", ubuntulinux: "ubuntu", githubactions: "githubactions", ci: "githubactions"
};

/* "Spring Boot" -> "springboot", "C++" -> "cpp", "C#" -> "csharp" */
const logoKey = name => { const k = String(name).toLowerCase().replace(/\+\+/g, "pp").replace(/#/g, "sharp").replace(/[^a-z0-9]/g, ""); return LOGO_ALIASES[k] || k; };
const logoFor = name => (LOGOS[logoKey(name)] || "");
const LOGO_TILE = "#F1EEE8";

/* Tile for the skills grid: custom icon, then official logo, then a neat initials badge */
const techBadge = name => {
  const c = CUSTOM_ICONS[name]; if (c) return c;
  const svg = logoFor(name); if (svg) return [LOGO_TILE, "#101010", svg];
  return ["#3a3a3a", "#EAE7E1", esc(String(name).replace(/[^A-Za-z0-9+#]/g, "").slice(0, 2))];
};
/* Small logo for the tech chips on project cards (empty if none) */
const techLogo = name => (CUSTOM_ICONS[name] ? CUSTOM_ICONS[name][2] : logoFor(name));
