const fs = require("fs");
const path = require("path");

function slugify(title) {
  return title.toLowerCase().replace(/\s+/g, "-");
}

function makeProfileSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="1000" viewBox="0 0 800 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#12141A"/>
      <stop offset="50%" stop-color="#0B0C10"/>
      <stop offset="100%" stop-color="#191C24"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FF7138"/>
      <stop offset="100%" stop-color="#8B5CF6"/>
    </linearGradient>
    <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FF7138" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#bg)"/>
  <circle cx="400" cy="380" r="280" fill="url(#glow)"/>
  <circle cx="400" cy="340" r="140" fill="#191C24" stroke="url(#accent)" stroke-width="3"/>
  <path d="M400 240 C430 240 450 260 450 290 C450 330 400 370 400 370 C400 370 350 330 350 290 C350 260 370 240 400 240 Z" fill="url(#accent)" opacity="0.8"/>
  <text x="400" y="350" font-family="Space Grotesk, sans-serif" font-size="64" font-weight="700" fill="#F5F5F5" text-anchor="middle">UV</text>
  <path d="M220 700 C220 540 300 480 400 480 C500 480 580 540 580 700 L580 820 L220 820 Z" fill="#191C24" stroke="#2D313E" stroke-width="2"/>
  <rect x="260" y="860" width="280" height="4" fill="url(#accent)" rx="2"/>
  <text x="400" y="910" font-family="Space Grotesk, sans-serif" font-size="28" font-weight="600" fill="#F5F5F5" text-anchor="middle">UTKARSH VERMA</text>
  <text x="400" y="945" font-family="Inter, sans-serif" font-size="16" fill="#A1A1AA" text-anchor="middle">Frontend Developer &amp; UI/UX Designer</text>
</svg>`;
}

function makeProjectSvg(title, tech, color1, color2) {
  const slug = slugify(title);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="750" viewBox="0 0 1200 750" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#12141A"/>
      <stop offset="100%" stop-color="#0B0C10"/>
    </linearGradient>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${color1}"/>
      <stop offset="100%" stop-color="${color2}"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" stroke-opacity="0.04" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <rect width="1200" height="750" fill="url(#grid)"/>

  <rect x="80" y="70" width="1040" height="610" rx="16" fill="#171A22" stroke="#2A2E3B" stroke-width="2"/>
  <rect x="80" y="70" width="1040" height="50" rx="16" fill="#1E222D"/>

  <circle cx="120" cy="95" r="7" fill="#FF5F56"/>
  <circle cx="142" cy="95" r="7" fill="#FFBD2E"/>
  <circle cx="164" cy="95" r="7" fill="#27C93F"/>

  <rect x="210" y="83" width="220" height="24" rx="6" fill="#12141A"/>
  <text x="320" y="100" font-family="Space Grotesk, monospace" font-size="12" fill="#A1A1AA" text-anchor="middle">${slug}</text>

  <rect x="130" y="160" width="580" height="340" rx="12" fill="url(#grad)" opacity="0.15"/>
  <rect x="130" y="160" width="580" height="340" rx="12" stroke="url(#grad)" stroke-width="2"/>

  <rect x="160" y="190" width="240" height="12" rx="6" fill="${color1}" opacity="0.8"/>
  <rect x="160" y="220" width="380" height="8" rx="4" fill="#A1A1AA" opacity="0.4"/>
  <rect x="160" y="240" width="310" height="8" rx="4" fill="#A1A1AA" opacity="0.3"/>
  <rect x="160" y="260" width="420" height="8" rx="4" fill="#A1A1AA" opacity="0.4"/>

  <rect x="160" y="295" width="160" height="170" rx="8" fill="#12141A" stroke="#2D313E"/>
  <rect x="340" y="295" width="160" height="170" rx="8" fill="#12141A" stroke="#2D313E"/>
  <rect x="520" y="295" width="150" height="170" rx="8" fill="#12141A" stroke="#2D313E"/>

  <rect x="750" y="160" width="320" height="470" rx="12" fill="#12141A" stroke="#2A2E3B"/>
  <text x="780" y="210" font-family="Space Grotesk, sans-serif" font-size="28" font-weight="700" fill="#F5F5F5">${title}</text>
  <text x="780" y="245" font-family="Inter, sans-serif" font-size="14" fill="#A1A1AA">FEATURED PROJECT SHOWCASE</text>

  <line x1="780" y1="270" x2="1040" y2="270" stroke="#2A2E3B" stroke-width="1"/>

  <text x="780" y="310" font-family="Space Grotesk, sans-serif" font-size="12" font-weight="600" fill="#FF7138" letter-spacing="2">TECH STACK</text>
  <text x="780" y="340" font-family="Space Grotesk, monospace" font-size="16" fill="#F5F5F5">${tech}</text>

  <circle cx="980" cy="500" r="100" fill="${color1}" opacity="0.25" filter="blur(20px)"/>
  <circle cx="950" cy="480" r="40" fill="url(#grad)"/>
</svg>`;
}

const out = path.join(__dirname, "..", "public");
fs.mkdirSync(path.join(out, "images"), { recursive: true });
fs.mkdirSync(path.join(out, "projects"), { recursive: true });

fs.writeFileSync(path.join(out, "images", "profile.svg"), makeProfileSvg());
fs.writeFileSync(path.join(out, "projects", "netflix.png"), makeProjectSvg("Netflix Clone", "HTML5 • CSS3 • JavaScript", "#E50914", "#FF7138"));
fs.writeFileSync(path.join(out, "projects", "wizardz.png"), makeProjectSvg("WizardZ Agency", "HTML5 • CSS3 • JavaScript", "#8B5CF6", "#3B82F6"));
fs.writeFileSync(path.join(out, "projects", "agency-ai.png"), makeProjectSvg("Agency.ai Website", "HTML5 • CSS3 • React", "#61DAFB", "#8B5CF6"));
fs.writeFileSync(path.join(out, "projects", "shoes-ad.png"), makeProjectSvg("Shoes Advertisement", "HTML5 • CSS3 • Design", "#FF7138", "#10B981"));

console.log("SVG Assets created successfully");
