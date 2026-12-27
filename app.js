/* Sina Hasanabadi — Interactive Digital CV
   Three.js WebGL viewer for real teeth.glb intraoral scan + vanilla JS UI */

import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

(() => {
  "use strict";

  const state = {
    theme: localStorage.getItem("sina_cv_theme") || "light",
    scanMode: "solid",
    focus: 0.62,
    activeStop: 0,
    activeSkillCat: "product",
    skillLens: "bars",
  };

  /* ---------------- Data ---------------- */
  const PILLARS = [
    { name: "Product thinking & strategy", score: 85, risk: false, note: "Primary strength" },
    { name: "Imaging & optical systems", score: 82, risk: false, note: "Strong hands-on evidence" },
    { name: "AI & system architecture", score: 78, risk: false, note: "LLM & workflow design" },
    { name: "Applied engineering", score: 77, risk: false, note: "HW/SW integration" },
    { name: "Coding & implementation", score: 63, risk: false, note: "Needs direct code audit" },
    { name: "Focused execution", score: 60, risk: true, note: "Key risk: dispersion" },
  ];

  const TRAJECTORY = [
    {
      year: "2022 to Present",
      title: "MDPA Vision",
      role: "CEO & Product Manager, Intraoral 3D Scanner",
      body: "Leading product direction, architecture, and execution for an intraoral 3D dental scanner at the intersection of optics, image processing, industrial design, and business strategy.",
      tags: ["3D Scanning", "Optics", "Computer Vision", "Product Strategy", "Medical Hardware"],
    },
    {
      year: "Current",
      title: "Ganjineh Digital",
      role: "Systems development around novel concepts",
      body: "Designing interdisciplinary systems for high-resolution archiving, camera automation, and experimental digital workflows, turning raw concepts into working architectures.",
      tags: ["System Design", "Automation", "AI Workflows", "Archival"],
    },
    {
      year: "~2 Years",
      title: "Ministry of Industry (Industrial Estates)",
      role: "Advisor in production strategy, product design, and sales",
      body: "Advisory work covering manufacturing strategy, industrial product positioning, and sales and go-to-market execution.",
      tags: ["Manufacturing Strategy", "Product Design", "Sales", "Market Analysis"],
    },
    {
      year: "B.Sc.",
      title: "Semnan University",
      role: "Bachelor of Science in Industrial Design",
      body: "Academic foundation in product design, ergonomics, user research, and manufacturing processes, later combined with software, optics, and machine vision.",
      tags: ["Industrial Design", "Ergonomics", "Prototyping"],
    },
  ];

  const SKILL_CATS = [
    {
      id: "product",
      label: "Product & strategy",
      note: "Estimated from project decisions and product architecture.",
      items: [
        { name: "Ideation & opportunity spotting", s: 9.0 },
        { name: "Product thinking", s: 8.5 },
        { name: "Product architecture", s: 8.0 },
        { name: "Business model design", s: 7.5 },
        { name: "Market & competitor analysis", s: 7.5 },
        { name: "Go-to-market strategy", s: 7.0 },
        { name: "Unit economics", s: 7.0 },
        { name: "Negotiation & partnerships", s: 7.0 },
        { name: "Project management", s: 6.5 },
        { name: "Prioritization & focus", s: 5.5 },
      ],
    },
    {
      id: "optics",
      label: "Optics & hardware",
      note: "One of the strongest areas backed by practical evidence.",
      items: [
        { name: "Professional camera systems", s: 8.5 },
        { name: "Imaging workflow design", s: 8.5 },
        { name: "Lighting & studio systems", s: 8.0 },
        { name: "Lenses & optics", s: 8.0 },
        { name: "Camera control & automation", s: 8.0 },
        { name: "Focus stacking & HDR", s: 8.0 },
        { name: "Hardware/software integration", s: 8.0 },
        { name: "Image processing", s: 7.5 },
        { name: "3D documentation", s: 7.5 },
        { name: "Photogrammetry", s: 7.0 },
      ],
    },
    {
      id: "ai",
      label: "AI & data",
      note: "Stronger in system architecture and application design than deep ML tuning.",
      items: [
        { name: "AI application fluency", s: 8.5 },
        { name: "Prompt engineering", s: 8.0 },
        { name: "AI-native system design", s: 8.0 },
        { name: "LLM understanding", s: 7.5 },
        { name: "Human behavior analysis", s: 7.5 },
        { name: "RAG architecture", s: 7.0 },
        { name: "Data analysis", s: 6.5 },
        { name: "Computer vision", s: 6.5 },
        { name: "NLP", s: 6.0 },
        { name: "Machine learning", s: 5.5 },
      ],
    },
    {
      id: "code",
      label: "Software & architecture",
      note: "Lower confidence until direct code repositories are audited.",
      items: [
        { name: "Software architecture", s: 7.5 },
        { name: "API & service integration", s: 7.5 },
        { name: "Automation & scripting", s: 7.0 },
        { name: "Software development", s: 6.5 },
        { name: "Backend development", s: 6.5 },
        { name: "Python", s: 6.5 },
        { name: "JavaScript", s: 6.5 },
        { name: "Debugging", s: 6.5 },
        { name: "Frontend development", s: 6.0 },
        { name: "Databases", s: 6.0 },
      ],
    },
    {
      id: "design",
      label: "Design & synthesis",
      note: "Creative problem solving paired with independent research.",
      items: [
        { name: "Creative problem solving", s: 9.0 },
        { name: "Technology solution design", s: 8.5 },
        { name: "Emerging tech awareness", s: 8.5 },
        { name: "Independent research", s: 8.5 },
        { name: "Complex systems design", s: 8.0 },
        { name: "Product experience design", s: 7.5 },
        { name: "Information architecture", s: 7.5 },
        { name: "Technical documentation", s: 7.0 },
      ],
    },
  ];

  const PROJECTS = [
    {
      code: "PRJ-01",
      title: "MDPA Vision",
      domain: "Intraoral 3D Scanner",
      role: "CEO & Product Manager (2022 to Present)",
      summary: "Developing an intraoral dental 3D scanner combining optics, image processing, industrial design, and product strategy.",
      stack: ["3D Scanning", "Optics", "Computer Vision", "Product Architecture", "Industrial Design"],
    },
    {
      code: "PRJ-02",
      title: "Amoudnegar",
      domain: "3D Heritage Archiving",
      role: "System & Workflow Architect",
      summary: "Connecting precision photography, 3D modeling, image processing, AI, and structured archiving for architectural ornament.",
      stack: ["Photogrammetry", "Focus Stacking", "3D Modeling", "AI Archive", "Information Architecture"],
    },
    {
      code: "PRJ-03",
      title: "Camera Offload Unit",
      domain: "Hardware Integration",
      role: "Product & Automation Designer",
      summary: "Dedicated hardware/software system automating image offload and organization for professional camera workflows.",
      stack: ["Camera Automation", "Embedded / Linux", "Hardware Integration", "Workflow Design"],
    },
    {
      code: "PRJ-04",
      title: "OPTIQ",
      domain: "Optics & Imaging",
      role: "Product & Systems",
      summary: "Applied imaging and optical workflow project focused on capture quality and repeatable hardware control.",
      stack: ["Optics", "Imaging", "Product Design"],
    },
    {
      code: "PRJ-05",
      title: "Denfy",
      domain: "Product & Technology",
      role: "Product & Architecture",
      summary: "Digital product initiative exploring clear architecture and focused user workflows.",
      stack: ["Product Thinking", "System Architecture", "UX"],
    },
    {
      code: "PRJ-06",
      title: "Cue & Archstor",
      domain: "Archival & AI Systems",
      role: "Product & Systems",
      summary: "Web platforms focused on structured storage, information architecture, and modern workflow tooling.",
      stack: ["Information Architecture", "RAG / AI", "Automation"],
      links: [
        { label: "itscue.com", url: "https://itscue.com" },
        { label: "archstor.com", url: "https://archstor.com" },
      ],
    },
  ];

  /* ---------------- Helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2000);
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("sina_cv_theme", theme);
  }

  /* ---------------- Renderers ---------------- */
  function renderPillars() {
    $("#pillarGrid").innerHTML = PILLARS.map((p) => `
      <article class="pillar-card${p.risk ? " is-risk" : ""}">
        <div class="pillar-top">
          <h3 class="pillar-name">${p.name}</h3>
          <span class="pillar-score mono">${p.score}</span>
        </div>
        <div class="pillar-track" aria-hidden="true">
          <div class="pillar-fill" style="transform: scaleX(${p.score / 100})"></div>
        </div>
        <p class="pillar-note">${p.note}</p>
      </article>`).join("");
  }

  function renderTrajectoryPanel() {
    const item = TRAJECTORY[state.activeStop];
    $("#timelinePanel").innerHTML = `
      <p class="panel-year mono">${item.year}</p>
      <h3 class="panel-title">${item.title}</h3>
      <p class="panel-role">${item.role}</p>
      <p class="panel-body">${item.body}</p>
      <div class="panel-tags">
        ${item.tags.map((t) => `<span class="tag-item">${t}</span>`).join("")}
      </div>`;

    $$("#timelineTabs .caliper-stop").forEach((btn, i) => {
      const active = i === state.activeStop;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function renderSkillFilters() {
    const strip = $("#skillFilters");
    strip.innerHTML = SKILL_CATS.map((cat) => `
      <button type="button" class="filter-btn${cat.id === state.activeSkillCat ? " is-active" : ""}" data-cat="${cat.id}">
        ${cat.label}
      </button>`).join("");

    $$("#skillFilters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSkillCat = btn.dataset.cat;
        renderSkillFilters();
        renderSkillsList();
      });
    });
  }

  function renderSkillsList() {
    const cat = SKILL_CATS.find((c) => c.id === state.activeSkillCat) || SKILL_CATS[0];
    const avg = (cat.items.reduce((sum, x) => sum + x.s, 0) / cat.items.length).toFixed(1);
    const container = $("#skillsList");

    if (state.skillLens === "radar") {
      container.innerHTML = `
        <h3 class="skill-group-title">
          <span>${cat.label}</span>
          <span class="mono">${avg} / 10</span>
        </h3>
        <p class="skill-group-note">${cat.note}</p>
        <div class="radar-wrap">${buildRadarSvg(cat.items.slice(0, 7).map((it) => ({ label: it.name, val: it.s / 10 })), 290)}</div>`;
      return;
    }

    container.innerHTML = `
      <h3 class="skill-group-title">
        <span>${cat.label}</span>
        <span class="mono">${avg} / 10</span>
      </h3>
      <p class="skill-group-note">${cat.note}</p>
      <div class="skill-rows">
        ${cat.items.map((it) => `
          <div class="skill-row${it.s <= 6.0 ? " is-low" : ""}">
            <span class="skill-name">${it.name}</span>
            <div class="skill-bar-track" aria-hidden="true">
              <div class="skill-bar-fill" style="transform: scaleX(${it.s / 10})"></div>
            </div>
            <span class="skill-score mono">${it.s.toFixed(1)}</span>
          </div>`).join("")}
      </div>`;
  }

  function buildRadarSvg(points, size = 280) {
    const cx = size / 2;
    const cy = size / 2;
    const r = size * 0.34;
    const n = points.length;
    const ang = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;

    const rings = [0.25, 0.5, 0.75, 1].map((lv) => {
      const d = points.map((_, i) => `${(cx + Math.cos(ang(i)) * r * lv).toFixed(1)},${(cy + Math.sin(ang(i)) * r * lv).toFixed(1)}`).join(" ");
      return `<polygon points="${d}" fill="none" stroke="var(--color-line-strong)" stroke-width="1" />`;
    }).join("");

    const axes = points.map((_, i) => {
      const x = (cx + Math.cos(ang(i)) * r).toFixed(1);
      const y = (cy + Math.sin(ang(i)) * r).toFixed(1);
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--color-line)" stroke-width="1" />`;
    }).join("");

    const polyPts = points.map((p, i) => {
      const x = (cx + Math.cos(ang(i)) * r * p.val).toFixed(1);
      const y = (cy + Math.sin(ang(i)) * r * p.val).toFixed(1);
      return `${x},${y}`;
    }).join(" ");

    const dots = points.map((p, i) => {
      const x = (cx + Math.cos(ang(i)) * r * p.val).toFixed(1);
      const y = (cy + Math.sin(ang(i)) * r * p.val).toFixed(1);
      return `<circle cx="${x}" cy="${y}" r="3.5" fill="var(--color-laser)" />`;
    }).join("");

    const labels = points.map((p, i) => {
      const lx = cx + Math.cos(ang(i)) * (r + 22);
      const ly = cy + Math.sin(ang(i)) * (r + 22);
      const short = p.label.length > 14 ? p.label.slice(0, 14) + "…" : p.label;
      return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="var(--color-ink-2)" font-size="10.5" font-family="var(--font-sans)">${short}</text>`;
    }).join("");

    return `
      <svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Skill profile radar">
        ${rings}
        ${axes}
        <polygon points="${polyPts}" fill="var(--color-accent)" fill-opacity="0.22" stroke="var(--color-accent)" stroke-width="1.75" />
        ${dots}
        ${labels}
      </svg>`;
  }

  function renderRadar() {
    const pts = PILLARS.map((p) => ({ label: p.name.split(" ")[0], val: p.score / 100 }));
    $("#radarWrap").innerHTML = buildRadarSvg(pts, 290);
  }

  function renderProjects() {
    $("#projectsGrid").innerHTML = PROJECTS.map((p, idx) => `
      <button type="button" class="project-card" data-project="${idx}">
        <div>
          <div class="project-top">
            <span class="project-code mono">${p.code}</span>
            <span class="project-domain">${p.domain}</span>
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
        </div>
        <span class="project-open">View specification</span>
      </button>`).join("");

    $$("#projectsGrid .project-card").forEach((card) => {
      card.addEventListener("click", () => openDrawer(Number(card.dataset.project)));
    });
  }

  /* ---------------- Drawer ---------------- */
  let lastFocused = null;
  function openDrawer(index) {
    const p = PROJECTS[index];
    lastFocused = document.activeElement;
    const linksHtml = p.links && p.links.length
      ? `<p class="drawer-section-label">Links</p>
         <div class="drawer-links">${p.links.map((l) => `<a class="tag-link mono" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`).join("")}</div>`
      : "";
    $("#drawerCode").textContent = p.code;
    $("#drawerBody").innerHTML = `
      <h3 id="drawerTitle">${p.title}</h3>
      <p class="drawer-meta">${p.domain}</p>
      <p class="drawer-desc">${p.summary}</p>
      <p class="drawer-section-label">Role</p>
      <p class="drawer-desc">${p.role}</p>
      <p class="drawer-section-label">Stack &amp; focus</p>
      <div class="stack-tags">${p.stack.map((s) => `<span class="tag-item">${s}</span>`).join("")}</div>
      ${linksHtml}`;
    $("#drawerBackdrop").hidden = false;
    $("#specDrawer").hidden = false;
    $("#drawerClose").focus();
  }

  function closeDrawer() {
    $("#drawerBackdrop").hidden = true;
    $("#specDrawer").hidden = true;
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  /* ---------------- Real 3D Intraoral Model Viewer (Three.js + teeth.glb) ---------------- */
  function initOpticalCanvas() {
    const canvas = $("#opticalCanvas");
    if (!canvas) return;
    const readout = $("#scanReadout");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const getCanvasBg = () => (state.theme === "dark" ? 0x10151b : 0x161b21);
    scene.background = new THREE.Color(getCanvasBg());

    const rect = canvas.getBoundingClientRect();
    const camera = new THREE.PerspectiveCamera(34, Math.max(1, rect.width) / Math.max(1, rect.height), 0.05, 100);
    camera.position.set(0, 1.35, 3.35);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(rect.width, rect.height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.localClippingEnabled = true;

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 1.4;
    controls.maxDistance = 6.5;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.autoRotate = !reduced;
    controls.autoRotateSpeed = 1.35;

    // Studio 3-point + optical rim lighting
    scene.add(new THREE.HemisphereLight(0xeef6fa, 0x262c34, 0.95));

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.75);
    keyLight.position.set(3.2, 4.4, 3.6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x9ecbe0, 0.85);
    fillLight.position.set(-3.6, 1.2, 2.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x7ac3dc, 1.1);
    rimLight.position.set(0, 2.4, -3.8);
    scene.add(rimLight);

    // Subtle calibration grid beneath the model
    const gridHelper = new THREE.GridHelper(4.8, 12, 0x3b5868, 0x24303a);
    gridHelper.position.y = -0.82;
    scene.add(gridHelper);

    // Surface-projected structured-light shader (wraps stripes directly over 3D teeth & gums)
    const structuredLightUniforms = {
      uTime: { value: 0 },
      uScanX: { value: 0 },
      uColorFringe: { value: new THREE.Color(0x3ec8f0) },
      uColorLaser: { value: new THREE.Color(0xf05d43) },
    };

    const structuredLightMat = new THREE.ShaderMaterial({
      uniforms: structuredLightUniforms,
      clipping: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      vertexShader: `
        #include <clipping_planes_pars_vertex>
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vec4 mvPosition = viewMatrix * wp;
          gl_Position = projectionMatrix * mvPosition;
          #include <clipping_planes_vertex>
        }
      `,
      fragmentShader: `
        #include <clipping_planes_pars_fragment>
        uniform float uTime;
        uniform float uScanX;
        uniform vec3 uColorFringe;
        uniform vec3 uColorLaser;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          #include <clipping_planes_fragment>
          float d = vWorldPos.x - uScanX;
          float band = exp(-(d * d) / 0.14);
          if (band < 0.01) discard;

          // Diagonal sinusoidal fringe pattern wrapped over 3D surface coordinates
          float phase = vWorldPos.x * 48.0 + vWorldPos.z * 28.0 + vWorldPos.y * 14.0 - uTime * 2.4;
          float stripes = smoothstep(0.15, 0.85, 0.5 + 0.5 * sin(phase));
          float fineGrid = 0.72 + 0.28 * sin(vWorldPos.y * 62.0);

          // Grazing-angle attenuation so light projects like a real optical head above/front
          float projFacing = clamp(dot(normalize(vWorldNormal), normalize(vec3(0.0, 0.82, 0.56))), 0.18, 1.0);

          // Sharp center optical line following the tooth contour
          float centerLine = exp(-(d * d) / 0.00055);

          vec3 col = uColorFringe * stripes * fineGrid * band * 0.62 * projFacing
                   + uColorLaser * centerLine * 0.95;
          float alpha = clamp((stripes * band * 0.55 * projFacing) + centerLine * 0.9, 0.0, 1.0);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const modelGroup = new THREE.Group();
    const scanOverlayGroup = new THREE.Group();
    scene.add(modelGroup);
    scene.add(scanOverlayGroup);

    const solidEntries = [];
    const wireMat = new THREE.MeshBasicMaterial({ color: 0x9ed4e8, wireframe: true, transparent: true, opacity: 0.58 });
    const depthMat = new THREE.MeshNormalMaterial({ flatShading: false });
    let cloudPoints = null;

    function applyScanMode(mode) {
      if (solidEntries.length === 0) return;
      if (mode === "cloud") {
        modelGroup.visible = false;
        scanOverlayGroup.visible = false;
        if (cloudPoints) cloudPoints.visible = true;
      } else {
        modelGroup.visible = true;
        scanOverlayGroup.visible = !reduced && (mode === "solid" || mode === "depth");
        if (cloudPoints) cloudPoints.visible = false;
        for (const entry of solidEntries) {
          if (mode === "wire") entry.mesh.material = wireMat;
          else if (mode === "depth") entry.mesh.material = depthMat;
          else entry.mesh.material = entry.originalMat;
        }
      }
      if (readout) readout.textContent = `${mode}, f/${state.focus.toFixed(2)}`;
    }

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    if (readout) readout.textContent = "loading scan...";

    loader.load(
      "./assets/teeth.glb",
      (gltf) => {
        const root = gltf.scene;

        // Keep ONLY lower jaw teeth (lower-left-*, lower-right-*) and lower-gum
        const toRemove = [];
        let gumMesh = null;
        root.traverse((obj) => {
          if (!obj.isMesh) return;
          const nm = (obj.name || (obj.parent && obj.parent.name) || "").toLowerCase();
          if (!nm.startsWith("lower-")) {
            toRemove.push(obj);
          } else if (nm.includes("gum")) {
            gumMesh = obj;
          }
        });
        toRemove.forEach((m) => {
          if (m.parent) m.parent.remove(m);
        });

        // Measure lower-gum bounds BEFORE normalizing so we can clip tooth roots cleanly below the gum
        root.updateMatrixWorld(true);
        const gumBoxLocal = gumMesh ? new THREE.Box3().setFromObject(gumMesh) : new THREE.Box3().setFromObject(root);
        const box = gumBoxLocal.clone();
        root.traverse((obj) => {
          if (!obj.isMesh) return;
          const nm = (obj.name || (obj.parent && obj.parent.name) || "").toLowerCase();
          if (!nm.includes("gum")) {
            const tb = new THREE.Box3().setFromObject(obj);
            box.expandByPoint(new THREE.Vector3(tb.min.x, Math.max(tb.min.y, gumBoxLocal.min.y), tb.min.z));
            box.expandByPoint(tb.max);
          }
        });

        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const normScale = 2.05 / maxDim;

        root.scale.setScalar(normScale);
        root.position.sub(center.multiplyScalar(normScale));
        modelGroup.add(root);

        // World-space Y clipping plane placed slightly inside the bottom of lower-gum
        root.updateMatrixWorld(true);
        const gumBoxWorld = gumMesh ? new THREE.Box3().setFromObject(gumMesh) : new THREE.Box3().setFromObject(root);
        const gumH = gumBoxWorld.max.y - gumBoxWorld.min.y;
        const clipY = gumBoxWorld.min.y + gumH * 0.14;
        const rootClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -clipY);

        // Apply clipping plane to alternative render modes and structured-light overlay
        wireMat.clippingPlanes = [rootClipPlane];
        depthMat.clippingPlanes = [rootClipPlane];
        structuredLightMat.clippingPlanes = [rootClipPlane];

        // Build point cloud geometry and surface-projected structured-light overlay meshes
        const cloudPositions = [];
        const cloudColors = [];
        const tmpV = new THREE.Vector3();

        root.traverse((obj) => {
          if (!obj.isMesh) return;
          const nm = (obj.name || (obj.parent && obj.parent.name) || "").toLowerCase();
          const isGum = nm.includes("gum");
          if (!isGum && obj.material) {
            obj.material = obj.material.clone();
            obj.material.clippingPlanes = [rootClipPlane];
            obj.material.side = THREE.DoubleSide;
          } else if (isGum && obj.material) {
            obj.material = obj.material.clone();
            obj.material.side = THREE.DoubleSide;
          }
          solidEntries.push({ mesh: obj, originalMat: obj.material });

          // Clone transform into additive structured-light projection overlay
          const ov = new THREE.Mesh(obj.geometry, structuredLightMat);
          ov.matrixAutoUpdate = false;
          ov.matrix.copy(obj.matrixWorld);
          ov.renderOrder = 2;
          scanOverlayGroup.add(ov);
          const posAttr = obj.geometry.attributes.position;
          const step = Math.max(1, Math.floor(posAttr.count / 900));
          const matColor = obj.material && obj.material.color ? obj.material.color : new THREE.Color(0xdbe4e8);
          for (let i = 0; i < posAttr.count; i += step) {
            tmpV.fromBufferAttribute(posAttr, i).applyMatrix4(obj.matrixWorld);
            if (!isGum && tmpV.y < clipY) continue;
            cloudPositions.push(tmpV.x, tmpV.y, tmpV.z);
            cloudColors.push(matColor.r, matColor.g, matColor.b);
          }
        });

        const cloudGeo = new THREE.BufferGeometry();
        cloudGeo.setAttribute("position", new THREE.Float32BufferAttribute(cloudPositions, 3));
        cloudGeo.setAttribute("color", new THREE.Float32BufferAttribute(cloudColors, 3));
        const cloudMat = new THREE.PointsMaterial({
          size: 0.022,
          vertexColors: true,
          transparent: true,
          opacity: 0.9,
          sizeAttenuation: true,
        });
        cloudPoints = new THREE.Points(cloudGeo, cloudMat);
        cloudPoints.visible = false;
        scene.add(cloudPoints);

        // Frame lower arch from a crisp intraoral occlusal-front angle
        gridHelper.position.y = gumBoxWorld.min.y - 0.1;
        camera.position.set(0.22, 1.38, 2.5);
        controls.target.set(0, (gumBoxWorld.max.y + gumBoxWorld.min.y) * 0.5, 0);
        controls.update();

        applyScanMode(state.scanMode);
      },
      undefined,
      (err) => {
        console.error("Failed to load teeth.glb:", err);
        if (readout) {
          readout.textContent = window.location.protocol === "file:"
            ? "serve via http to load glb"
            : "model load failed";
        }
      }
    );

    function resize() {
      const r = canvas.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
      renderer.setSize(r.width, r.height, false);
    }
    window.addEventListener("resize", resize);

    // Sync mode buttons & focus slider to WebGL camera/materials
    $$("[data-scan-mode]").forEach((btn) => {
      btn.addEventListener("click", () => applyScanMode(btn.dataset.scanMode));
    });

    $("#focusSlider").addEventListener("input", (e) => {
      state.focus = Number(e.target.value) / 100;
      camera.fov = 48 - state.focus * 22;
      camera.updateProjectionMatrix();
      if (cloudPoints && cloudPoints.material) {
        cloudPoints.material.size = 0.032 - state.focus * 0.015;
      }
      if (readout) readout.textContent = `${state.scanMode}, f/${state.focus.toFixed(2)}`;
    });

    $("#themeToggle").addEventListener("click", () => {
      requestAnimationFrame(() => { scene.background = new THREE.Color(getCanvasBg()); });
    });

    let t = 0;
    function animate() {
      requestAnimationFrame(animate);
      if (!reduced) {
        t += 0.016;
        structuredLightUniforms.uTime.value = t;
        structuredLightUniforms.uScanX.value = Math.sin(t * 0.72) * 1.15;
      } else {
        scanOverlayGroup.visible = false;
      }
      controls.update();
      renderer.render(scene, camera);
    }
    animate();
  }

  /* ---------------- Wire Events ---------------- */
  applyTheme(state.theme);
  renderPillars();
  renderTrajectoryPanel();
  renderSkillFilters();
  renderSkillsList();
  renderRadar();
  renderProjects();
  initOpticalCanvas();

  document.addEventListener("pointermove", (e) => {
    const el = $("#coordReadout");
    if (!el) return;
    el.textContent = `x:${String(Math.round(e.clientX)).padStart(3, "0")} y:${String(Math.round(e.clientY)).padStart(3, "0")}`;
  }, { passive: true });

  $("#themeToggle").addEventListener("click", () => {
    applyTheme(state.theme === "light" ? "dark" : "light");
  });

  $("#printBtn").addEventListener("click", () => window.print());

  $$("#timelineTabs .caliper-stop").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeStop = Number(btn.dataset.stop);
      renderTrajectoryPanel();
    });
  });

  $$("[data-scan-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.scanMode = btn.dataset.scanMode;
      $$("[data-scan-mode]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  $("#focusSlider").addEventListener("input", (e) => {
    state.focus = Number(e.target.value) / 100;
  });

  $$("[data-lens]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.skillLens = btn.dataset.lens;
      $$("[data-lens]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderSkillsList();
    });
  });

  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#drawerBackdrop").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#specDrawer").hidden) closeDrawer();
  });
})();
