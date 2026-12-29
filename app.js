/* Sina Hasanabadi — Swiss Optical Monograph v2
   Full-bleed borderless WebGL lower dental arch with cyan-teal 485nm structured light */

import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

(() => {
  "use strict";

  const state = {
    mode: "solid",
    activeCat: "product",
    lens: "bars",
    theme: localStorage.getItem("sina_cv_theme") || "light",
    lang: localStorage.getItem("sina_cv_lang") || "en",
  };

  /* ---------------- Bilingual UI Dictionary ---------------- */
  const I18N = {
    en: {
      brand: "Sina Hasanabadi",
      navExp: "Experience",
      navAudit: "Audit",
      navProjects: "Projects",
      navContact: "Contact",
      heroMeta: "Sina Hasanabadi, CEO at MDPA Vision",
      titleLine1: "From Photons",
      titleLine2: "to Products",
      heroLead: "Focused on sales, marketing, and go-to-market strategy for complex tech products — backed by hands-on leadership in hardware, optics, and AI.",
      ctaProjects: "Explore projects",
      ctaContact: "Get in touch",
      modeSolid: "Solid",
      modeWire: "Mesh",
      modeCloud: "Cloud",
      modeDepth: "Depth",
      expTitle: "Trajectory and foundation",
      auditTitle: "Candid skill map",
      auditNote: "Scores reflect real project decisions and discussions rather than certificates. Technical stack items awaiting direct code audit are listed separately.",
      lensBars: "Bars",
      lensRadar: "Radar",
      unauditedTitle: "Additional bio stack (awaiting direct code audit)",
      englishTag: "English (Upper-Intermediate)",
      projectsTitle: "Selected dossier",
      projectsNote: "Select any row to inspect the specification sheet.",
      contactTitle: "Direct channel",
      contactLead: "Open to sales, marketing, go-to-market, and commercial leadership roles.",
      keyPhone: "Phone",
      keySecondary: "Secondary",
      keyEmail: "Email",
      keyProfiles: "Profiles",
      copyLabel: "Copy",
      copied: "Copied",
      printBtn: "Print specification CV",
      closeBtn: "Close",
      roleLabel: "Role",
      stackLabel: "Stack",
      langBtn: "فا",
    },
    fa: {
      brand: "سینا حسن‌آبادی",
      navExp: "سوابق",
      navAudit: "مهارت‌ها",
      navProjects: "پروژه‌ها",
      navContact: "تماس",
      heroMeta: "سینا حسن‌آبادی، مدیرعامل MDPA Vision",
      titleLine1: "از فوتون",
      titleLine2: "تا محصول",
      heroLead: "متمرکز بر فروش، مارکتینگ و استراتژی ورود به بازار برای محصولات پیچیده‌ی فناورانه؛ با تجربه‌ی مستقیم در سخت‌افزار، اپتیک و هوش مصنوعی.",
      ctaProjects: "مرور پروژه‌ها",
      ctaContact: "تماس مستقیم",
      modeSolid: "جامد",
      modeWire: "شبکه",
      modeCloud: "ابرنقاط",
      modeDepth: "عمق",
      expTitle: "مسیر تجربه و پایه",
      auditTitle: "نقشه‌ی صادقانه‌ی مهارت‌ها",
      auditNote: "نمره‌ها بر پایه‌ی تصمیم‌ها و پروژه‌های واقعی هستند و نه گواهی‌نامه. مهارت‌های فنی بدون ممیزی مستقیم کد جداگانه فهرست شده‌اند.",
      lensBars: "خطی",
      lensRadar: "رادار",
      unauditedTitle: "سایر مهارت‌های فنی رزومه (نیاز به ممیزی کد)",
      englishTag: "انگلیسی متوسط رو به بالا",
      projectsTitle: "پرونده‌ی پروژه‌ها",
      projectsNote: "برای مشاهده‌ی برگه‌ی مشخصات هر پروژه روی آن کلیک کنید.",
      contactTitle: "ارتباط مستقیم",
      contactLead: "آماده‌ی گفتگو برای نقش‌های فروش، مارکتینگ، Go-to-Market و راهبری تجاری.",
      keyPhone: "تلفن",
      keySecondary: "شماره‌ی دوم",
      keyEmail: "ایمیل",
      keyProfiles: "شبکه‌ها",
      copyLabel: "کپی",
      copied: "کپی شد",
      printBtn: "چاپ رزومه",
      closeBtn: "بستن",
      roleLabel: "نقش",
      stackLabel: "حوزه و ابزارها",
      langBtn: "EN",
    },
  };

  /* ---------------- Data (Bilingual EN / FA) ---------------- */
  const EXPERIENCE = [
    {
      year: { en: "2022+", fa: "۲۰۲۲ تاکنون" },
      title: { en: "MDPA Vision", fa: "MDPA Vision" },
      role: {
        en: "CEO & Product Manager — Commercial Strategy & GTM",
        fa: "مدیرعامل و مدیر محصول — استراتژی تجاری و ورود به بازار",
      },
      desc: {
        en: "Driving sales, marketing positioning, market analysis, partnerships, and go-to-market execution for an intraoral dental 3D scanner.",
        fa: "هدایت فروش، جایگاه‌یابی بازاریابی، تحلیل بازار، توسعه همکاری‌ها و اجرای استراتژی ورود به بازار برای اسکنر داخل‌دهانی سه‌بعدی.",
      },
    },
    {
      year: { en: "Current", fa: "تاکنون" },
      title: { en: "Ganjineh Digital", fa: "گنجینه دیجیتال" },
      role: {
        en: "Product Positioning & Novel Systems",
        fa: "جایگاه‌یابی محصول و توسعه‌ی سیستم‌های نو",
      },
      desc: {
        en: "Shaping new digital offerings from concept to market readiness, connecting customer needs, workflows, and scalable system design.",
        fa: "تبدیل ایده‌های نو دیجیتال به محصولات آماده‌ی بازار؛ اتصال نیاز واقعی مشتری، گردش‌کار و طراحی سیستم مقیاس‌پذیر.",
      },
    },
    {
      year: { en: "~2 Years", fa: "حدود ۲ سال" },
      title: { en: "Ministry of Industry (Industrial Estates)", fa: "وزارت صمت (شرکت شهرک‌های صنعتی)" },
      role: {
        en: "Advisor — Sales, Production Strategy & Product Design",
        fa: "مشاور فروش، استراتژی تولید و طراحی محصول",
      },
      desc: {
        en: "Advising industrial businesses on sales strategy, go-to-market positioning, production alignment, and product differentiation.",
        fa: "مشاوره به کسب‌وکارهای صنعتی در استراتژی فروش، جایگاه‌یابی بازار، هم‌سویی خط تولید و تمایز محصول.",
      },
    },
    {
      year: { en: "B.Sc.", fa: "کارشناسی" },
      title: { en: "Semnan University", fa: "دانشگاه سمنان" },
      role: { en: "Industrial Design", fa: "طراحی صنعتی" },
      desc: {
        en: "Academic foundation in user research, value framing, and product design, bridging customer insight with technical feasibility.",
        fa: "پایه‌ی علمی در پژوهش کاربر، تعریف ارزش و طراحی محصول؛ پلی میان شناخت مشتری و امکان‌پذیری فنی.",
      },
    },
  ];

  const PILLARS = [
    { name: { en: "Sales, marketing & strategy", fa: "فروش، مارکتینگ و استراتژی" }, score: 85, risk: false, note: { en: "Primary focus", fa: "تمرکز اصلی" } },
    { name: { en: "Market & imaging fluency", fa: "شناخت بازار و تصویربرداری" }, score: 82, risk: false, note: { en: "Deep domain edge", fa: "مزیت تخصصی" } },
    { name: { en: "AI for growth & systems", fa: "هوش مصنوعی و طراحی سیستم" }, score: 78, risk: false, note: { en: "Workflow & LLM leverage", fa: "اهرم رشد و LLM" } },
    { name: { en: "Applied product execution", fa: "اجرای کاربردی محصول" }, score: 77, risk: false, note: { en: "Bridging tech & buyers", fa: "اتصال فناوری به خریدار" } },
    { name: { en: "Coding & implementation", fa: "برنامه‌نویسی و پیاده‌سازی" }, score: 63, risk: false, note: { en: "Awaiting code audit", fa: "نیاز به ممیزی کد" } },
    { name: { en: "Focused execution", fa: "اجرای متمرکز" }, score: 60, risk: true, note: { en: "Key risk: dispersion", fa: "ریسک اصلی: پراکندگی" } },
  ];

  const SKILL_CATS = [
    {
      id: "product",
      label: { en: "Sales & Marketing", fa: "فروش و مارکتینگ" },
      items: [
        { en: "Ideation & opportunity spotting", fa: "ایده‌پردازی و فرصت‌شناسی", v: 9.0 },
        { en: "Product thinking & positioning", fa: "تفکر محصول و جایگاه‌یابی", v: 8.5 },
        { en: "Product architecture", fa: "معماری محصول", v: 8.0 },
        { en: "Business model design", fa: "طراحی مدل کسب‌وکار", v: 7.5 },
        { en: "Market & competitor analysis", fa: "تحلیل بازار و رقبا", v: 7.5 },
        { en: "Go-to-market strategy", fa: "استراتژی ورود به بازار", v: 7.0 },
        { en: "Unit economics & pricing", fa: "اقتصاد واحد و قیمت‌گذاری", v: 7.0 },
        { en: "Negotiation & partnerships", fa: "مذاکره و توسعه همکاری", v: 7.0 },
        { en: "Project management", fa: "مدیریت پروژه", v: 6.5 },
        { en: "Prioritization & focus", fa: "اولویت‌بندی و تمرکز", v: 5.5 },
      ],
    },
    {
      id: "optics",
      label: { en: "Optics", fa: "اپتیک و تصویر" },
      items: [
        { en: "Professional camera systems", fa: "شناخت دوربین‌های حرفه‌ای", v: 8.5 },
        { en: "Imaging workflow design", fa: "طراحی گردش‌کار تصویربرداری", v: 8.5 },
        { en: "Lighting & studio systems", fa: "سیستم‌های عکاسی و نورپردازی", v: 8.0 },
        { en: "Lenses & optics", fa: "لنز و اپتیک", v: 8.0 },
        { en: "Camera control & automation", fa: "کنترل و اتوماسیون دوربین", v: 8.0 },
        { en: "Focus stacking & HDR", fa: "Focus Stacking و HDR", v: 8.0 },
        { en: "Hardware/software integration", fa: "یکپارچه‌سازی سخت‌افزار و نرم‌افزار", v: 8.0 },
        { en: "Image processing", fa: "پردازش تصویر", v: 7.5 },
        { en: "3D documentation", fa: "مستندسازی سه‌بعدی", v: 7.5 },
        { en: "Photogrammetry", fa: "فتوگرامتری", v: 7.0 },
      ],
    },
    {
      id: "ai",
      label: { en: "AI & Data", fa: "هوش مصنوعی" },
      items: [
        { en: "AI application fluency", fa: "شناخت کاربردهای AI", v: 8.5 },
        { en: "Prompt engineering", fa: "مهندسی پرامپت", v: 8.0 },
        { en: "AI-native system design", fa: "طراحی سیستم‌های AI محور", v: 8.0 },
        { en: "LLM understanding", fa: "شناخت مدل‌های زبانی (LLM)", v: 7.5 },
        { en: "Human behavior analysis", fa: "تحلیل رفتار انسان", v: 7.5 },
        { en: "RAG architecture", fa: "معماری سیستم‌های RAG", v: 7.0 },
        { en: "Data analysis", fa: "تحلیل داده", v: 6.5 },
        { en: "Computer vision", fa: "بینایی ماشین", v: 6.5 },
        { en: "NLP", fa: "پردازش زبان طبیعی", v: 6.0 },
        { en: "Machine learning", fa: "یادگیری ماشین", v: 5.5 },
      ],
    },
    {
      id: "code",
      label: { en: "Software", fa: "نرم‌افزار" },
      items: [
        { en: "Software architecture", fa: "طراحی معماری نرم‌افزار", v: 7.5 },
        { en: "API & service integration", fa: "API و یکپارچه‌سازی سرویس‌ها", v: 7.5 },
        { en: "Automation & scripting", fa: "اتوماسیون و اسکریپت‌نویسی", v: 7.0 },
        { en: "Software development", fa: "توسعه‌ی نرم‌افزار", v: 6.5 },
        { en: "Backend development", fa: "توسعه‌ی بک‌اند", v: 6.5 },
        { en: "Python", fa: "Python", v: 6.5 },
        { en: "JavaScript", fa: "JavaScript", v: 6.5 },
        { en: "Debugging", fa: "خطایابی", v: 6.5 },
        { en: "Frontend development", fa: "توسعه‌ی فرانت‌اند", v: 6.0 },
        { en: "Databases", fa: "دیتابیس‌ها", v: 6.0 },
      ],
    },
    {
      id: "design",
      label: { en: "Synthesis", fa: "طراحی و ترکیب" },
      items: [
        { en: "Creative problem solving", fa: "حل مسئله‌ی خلاقانه", v: 9.0 },
        { en: "Technology solution design", fa: "طراحی راهکارهای فناورانه", v: 8.5 },
        { en: "Emerging tech awareness", fa: "شناخت فناوری‌های جدید", v: 8.5 },
        { en: "Independent research", fa: "پژوهش و یادگیری مستقل", v: 8.5 },
        { en: "Complex systems design", fa: "طراحی سیستم‌های پیچیده", v: 8.0 },
        { en: "Product experience design", fa: "طراحی تجربه‌ی محصول", v: 7.5 },
        { en: "Information architecture", fa: "معماری اطلاعات", v: 7.5 },
        { en: "Technical documentation", fa: "مستندسازی فنی", v: 7.0 },
      ],
    },
  ];

  const PROJECTS = [
    {
      code: "PRJ-01",
      title: { en: "MDPA Vision", fa: "MDPA Vision" },
      domain: { en: "B2B Medical GTM", fa: "فروش و ورود به بازار پزشکی" },
      role: { en: "CEO & Product Manager (2022+)", fa: "مدیرعامل و مدیر محصول (۲۰۲۲ تاکنون)" },
      desc: {
        en: "Commercial strategy, market positioning, and product development for an intraoral dental 3D scanner.",
        fa: "استراتژی تجاری، جایگاه‌یابی در بازار و توسعه‌ی محصول برای اسکنر داخل‌دهانی سه‌بعدی دندان‌پزشکی.",
      },
      stack: ["Go-to-Market", "B2B Sales", "Market Analysis", "3D Scanning", "Product Strategy"],
    },
    {
      code: "PRJ-02",
      title: { en: "Amoudnegar", fa: "آمودنگار" },
      domain: { en: "3D Heritage Product", fa: "محصول مستندسازی سه‌بعدی" },
      role: { en: "Product & Workflow Lead", fa: "راهبر محصول و گردش‌کار" },
      desc: {
        en: "Structuring a turnkey 3D documentation and AI archive workflow aimed at cultural heritage and institutional clients.",
        fa: "ساختاردهی گردش‌کار کامل مستندسازی سه‌بعدی و آرشیو هوشمند برای مشتریان سازمانی و میراث فرهنگی.",
      },
      stack: ["Value Proposition", "Photogrammetry", "AI Archive", "Information Architecture"],
    },
    {
      code: "PRJ-03",
      title: { en: "Camera Offload Unit", fa: "دستگاه تخلیه‌ی عکس دوربین" },
      domain: { en: "Hardware Product", fa: "محصول سخت‌افزاری" },
      role: { en: "Product & Design Lead", fa: "راهبر محصول و طراحی" },
      desc: {
        en: "Designing a dedicated offload device to remove workflow friction for professional photography teams.",
        fa: "طراحی دستگاه اختصاصی برای حذف اصطکاک گردش‌کار و اتوماسیون تخلیه‌ی عکس در تیم‌های عکاسی حرفه‌ای.",
      },
      stack: ["Product Positioning", "Camera Automation", "Hardware Integration"],
    },
    {
      code: "PRJ-04",
      title: { en: "OPTIQ", fa: "OPTIQ" },
      domain: { en: "Optics & Imaging", fa: "اپتیک و تصویربرداری" },
      role: { en: "Product & Strategy", fa: "محصول و استراتژی" },
      desc: {
        en: "Applied imaging product concept focused on repeatable capture quality and clear customer value.",
        fa: "مفهوم محصول تصویربرداری کاربردی با تمرکز بر کیفیت تکرارپذیر و ارزش شفاف برای مشتری.",
      },
      stack: ["Product Strategy", "Optics", "Imaging"],
    },
    {
      code: "PRJ-05",
      title: { en: "Denfy", fa: "Denfy" },
      domain: { en: "Digital Product", fa: "محصول دیجیتال" },
      role: { en: "Product & Growth", fa: "محصول و رشد" },
      desc: {
        en: "Digital product initiative exploring sharp positioning and conversion-focused user workflows.",
        fa: "محصول دیجیتال با تمرکز بر جایگاه‌یابی شفاف و تجربه‌ی کاربری بهینه برای تبدیل مشتری.",
      },
      stack: ["Marketing", "Product Thinking", "UX"],
    },
    {
      code: "PRJ-06",
      title: { en: "Cue & Archstor", fa: "Cue و Archstor" },
      domain: { en: "Web & AI Platforms", fa: "پلتفرم وب و هوش مصنوعی" },
      role: { en: "Product & GTM", fa: "محصول و ورود به بازار" },
      desc: {
        en: "Web platforms built around structured knowledge, clear positioning, and modern workflow adoption.",
        fa: "پلتفرم‌های وب مبتنی بر ساختاردهی دانش، جایگاه‌یابی واضح و پذیرش گردش‌کارهای مدرن.",
      },
      stack: ["Go-to-Market", "Information Architecture", "RAG / AI"],
      links: [
        { label: "itscue.com", url: "https://itscue.com" },
        { label: "archstor.com", url: "https://archstor.com" },
      ],
    },
  ];

  const t = (val) => (typeof val === "object" && val !== null ? (val[state.lang] || val.en) : val);

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 1800);
  }

  /* ---------------- Render Sections ---------------- */
  function renderExperience() {
    $("#experienceList").innerHTML = EXPERIENCE.map((e) => `
      <article class="exp-row">
        <span class="exp-year mono">${t(e.year)}</span>
        <div>
          <h3 class="exp-title">${t(e.title)}</h3>
          <p class="exp-role">${t(e.role)}</p>
          <p class="exp-desc">${t(e.desc)}</p>
        </div>
      </article>`).join("");
  }

  function renderPillars() {
    $("#pillarStrip").innerHTML = PILLARS.map((p) => `
      <div class="pillar-item${p.risk ? " is-risk" : ""}">
        <div class="pillar-head">
          <span>${t(p.name)}</span>
          <span class="pillar-score mono" dir="ltr">${p.score}</span>
        </div>
        <div class="thin-track"><div class="thin-fill" style="transform: scaleX(${p.score / 100})"></div></div>
        <span class="pillar-note">${t(p.note)}</span>
      </div>`).join("");
  }

  function renderFilters() {
    $("#skillFilters").innerHTML = SKILL_CATS.map((c) => `
      <button type="button" class="mode-link${c.id === state.activeCat ? " is-active" : ""}" data-cat="${c.id}">${t(c.label)}</button>`).join("");
    $$("#skillFilters .mode-link").forEach((b) => b.addEventListener("click", () => {
      state.activeCat = b.dataset.cat;
      renderFilters();
      renderSkills();
    }));
  }

  function buildRadar(points, size = 300) {
    const cx = size / 2, cy = size / 2, r = size * 0.34, n = points.length;
    const ang = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;
    const rings = [0.25, 0.5, 0.75, 1].map((lv) => {
      const d = points.map((_, i) => `${(cx + Math.cos(ang(i)) * r * lv).toFixed(1)},${(cy + Math.sin(ang(i)) * r * lv).toFixed(1)}`).join(" ");
      return `<polygon points="${d}" fill="none" stroke="var(--color-line-strong)" stroke-width="1" />`;
    }).join("");
    const axes = points.map((_, i) => `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(ang(i)) * r).toFixed(1)}" y2="${(cy + Math.sin(ang(i)) * r).toFixed(1)}" stroke="var(--color-line)" stroke-width="1" />`).join("");
    const poly = points.map((p, i) => `${(cx + Math.cos(ang(i)) * r * p.val).toFixed(1)},${(cy + Math.sin(ang(i)) * r * p.val).toFixed(1)}`).join(" ");
    const labels = points.map((p, i) => {
      const lx = cx + Math.cos(ang(i)) * (r + 24);
      const ly = cy + Math.sin(ang(i)) * (r + 24);
      const txt = p.label.length > 14 ? p.label.slice(0, 14) + "…" : p.label;
      return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="var(--color-ink-2)" font-size="10.5" font-family="var(--font-body)">${txt}</text>`;
    }).join("");
    return `<svg viewBox="0 0 ${size} ${size}" class="radar-box" role="img" aria-label="Skill radar">${rings}${axes}<polygon points="${poly}" fill="var(--color-cyan-soft)" stroke="var(--color-cyan)" stroke-width="1.5" />${labels}</svg>`;
  }

  function renderSkills() {
    const cat = SKILL_CATS.find((c) => c.id === state.activeCat) || SKILL_CATS[0];
    const stage = $("#skillsStage");
    if (state.lens === "radar") {
      stage.innerHTML = buildRadar(cat.items.slice(0, 7).map((it) => ({ label: t(it), val: it.v / 10 })), 310);
      return;
    }
    stage.innerHTML = `<div class="skill-rows">${cat.items.map((it) => `
      <div class="skill-row${it.v <= 6.0 ? " is-low" : ""}">
        <span>${t(it)}</span>
        <div class="thin-track"><div class="thin-fill" style="transform: scaleX(${it.v / 10})"></div></div>
        <span class="skill-val mono" dir="ltr">${it.v.toFixed(1)}</span>
      </div>`).join("")}</div>`;
  }

  function renderProjects() {
    $("#projectsList").innerHTML = PROJECTS.map((p, i) => `
      <button type="button" class="dossier-row" data-prj="${i}">
        <span class="d-code mono" dir="ltr">${p.code}</span>
        <div>
          <h3 class="d-title">${t(p.title)}</h3>
          <p class="d-desc">${t(p.desc)}</p>
        </div>
        <span class="d-domain">${t(p.domain)}</span>
      </button>`).join("");
    $$(".dossier-row").forEach((btn) => btn.addEventListener("click", () => openDrawer(Number(btn.dataset.prj))));
  }

  /* ---------------- Drawer ---------------- */
  let lastFocus = null;
  function openDrawer(i) {
    const p = PROJECTS[i];
    const dict = I18N[state.lang];
    lastFocus = document.activeElement;
    $("#drawerCode").textContent = p.code;
    const links = p.links
      ? `<div class="drawer-links" dir="ltr">${p.links.map((l) => `<a class="mono" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`).join("")}</div>`
      : "";
    $("#drawerBody").innerHTML = `
      <h3 class="drawer-title" id="drawerTitle">${t(p.title)}</h3>
      <p class="drawer-sub">${t(p.domain)}</p>
      <p class="drawer-desc">${t(p.desc)}</p>
      <span class="mono sub-label">${dict.roleLabel}</span>
      <p class="drawer-desc">${t(p.role)}</p>
      <span class="mono sub-label">${dict.stackLabel}</span>
      <div class="plain-tags" dir="ltr">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div>
      ${links}`;
    $("#drawerBackdrop").hidden = false;
    $("#specDrawer").hidden = false;
    $("#drawerClose").focus();
  }

  function closeDrawer() {
    $("#drawerBackdrop").hidden = true;
    $("#specDrawer").hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------------- Full-Bleed Borderless 3D Lower Dental Arch ---------------- */
  function initFullBleedScan() {
    const canvas = $("#sceneCanvas");
    const orbitZone = $("#orbitZone");
    const readout = $("#scanReadout");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene(); // Transparent background! Floats directly on alabaster paper
    const camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.05, 100);
    camera.position.set(0.35, 1.55, 3.05);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.localClippingEnabled = true;

    const controls = new OrbitControls(camera, orbitZone);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.autoRotate = false;
    controls.enabled = window.innerWidth > 980; // Mobile: NO touch orbit, scroll rotates the arch cleanly

    // Refined sculptural studio lighting for ceramic teeth & matte stone gingiva
    scene.add(new THREE.HemisphereLight(0xfafcfb, 0xc2c6c4, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 1.55);
    key.position.set(2.8, 4.8, 3.0);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xb8d7e0, 0.65);
    fill.position.set(-3.4, 1.8, 2.2);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 1.05);
    rim.position.set(0.2, 2.2, -3.6);
    scene.add(rim);

    // Real intraoral structured-light projector evaluated strictly in arch-local space
    // so the square FOV and fine BLUE micro-fringes stay 100% locked on the teeth at ANY rotation/scale/device
    const slUniforms = {
      uTime: { value: 0 },
      uScanCenter: { value: new THREE.Vector3(0, 0.08, 0.0) },
      uScanTangent: { value: new THREE.Vector2(1, 0) }, // Follows real arch direction at each tooth
      uArchInvMatrix: { value: new THREE.Matrix4() },
      uHalfSize: { value: 0.21 },
      uFringeColor: { value: new THREE.Color(0x1468d6) }, // Always crisp cobalt-blue fringe lines
      uFlashColor: { value: new THREE.Color(0xffffff) },
      uFlashAmount: { value: 0.0 }, // 0 = blue fringe lines, 1 = brief flat RGB-W capture strobe
    };

    const slMaterial = new THREE.ShaderMaterial({
      uniforms: slUniforms,
      clipping: true,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      vertexShader: `
        #include <clipping_planes_pars_vertex>
        uniform mat4 uArchInvMatrix;
        varying vec3 vArchPos;
        varying vec3 vArchNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vArchPos = (uArchInvMatrix * wp).xyz;
          vec3 wn = normalize(mat3(modelMatrix) * normal);
          vArchNormal = normalize(mat3(uArchInvMatrix) * wn);
          vec4 mvPosition = viewMatrix * wp;
          gl_Position = projectionMatrix * mvPosition;
          #include <clipping_planes_vertex>
        }
      `,
      fragmentShader: `
        #include <clipping_planes_pars_fragment>
        uniform float uTime;
        uniform vec3 uScanCenter;
        uniform vec2 uScanTangent;
        uniform float uHalfSize;
        uniform vec3 uFringeColor;
        uniform vec3 uFlashColor;
        uniform float uFlashAmount;
        varying vec3 vArchPos;
        varying vec3 vArchNormal;
        void main() {
          #include <clipping_planes_fragment>
          // Align the square FOV box with the actual tangent of the dental arch at uScanCenter
          vec2 rel = vArchPos.xz - uScanCenter.xz;
          vec2 fwd = normalize(uScanTangent);
          vec2 side = vec2(-fwd.y, fwd.x);
          vec2 d = vec2(dot(rel, fwd), dot(rel, side));

          // Relative vertical height mask from the CURRENT tooth crown (handles Curve of Spee!)
          // Tight lower cutoff stops blue stripes from spilling down the outer front gum wall
          float dy = vArchPos.y - uScanCenter.y;
          float inY = smoothstep(-0.13, -0.05, dy); // No upper cap so tall tooth tips/incisors stay fully lit

          float halfSize = uHalfSize;
          vec2 ad = abs(d);
          float edgeSoft = max(0.008, halfSize * 0.06);
          float inBox = (1.0 - smoothstep(halfSize - edgeSoft, halfSize + edgeSoft * 0.35, ad.x))
                      * (1.0 - smoothstep(halfSize - edgeSoft, halfSize + edgeSoft * 0.35, ad.y))
                      * inY;
          if (inBox < 0.01) discard;

          // Keep upper, vertical front incisor faces, and side surfaces 100% lit; fade only true underside
          float facing = smoothstep(-0.55, 0.0, normalize(vArchNormal).y);
          if (facing < 0.02) discard;

          // Crisp thin projected FOV border frame
          float bW = max(0.008, halfSize * 0.055);
          float edgeX = smoothstep(halfSize - bW, halfSize - bW * 0.2, ad.x) * step(ad.x, halfSize + 0.003);
          float edgeZ = smoothstep(halfSize - bW, halfSize - bW * 0.2, ad.y) * step(ad.y, halfSize + 0.003);
          float border = clamp(edgeX + edgeZ, 0.0, 1.0) * inBox;

          // Ultra-fine, high-density BLUE structured-light micro-fringe lines oriented along the arch
          float phase = (d.x * 320.0 + d.y * 85.0) - uTime * 11.0;
          float fineFringe = smoothstep(0.24, 0.76, 0.5 + 0.5 * sin(phase));

          // When uFlashAmount > 0, replace stripes with a brief flat RGB-W color-capture strobe
          vec3 baseCol = mix(uFringeColor, uFlashColor, uFlashAmount);
          float baseAlpha = mix(fineFringe * 0.68, 0.62, uFlashAmount);
          float alpha = clamp((baseAlpha * inBox + border * 0.62) * facing, 0.0, 0.86);
          if (alpha < 0.015) discard;

          vec3 col = mix(baseCol, vec3(0.95, 0.98, 1.0), border * 0.38);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const archPivot = new THREE.Group();
    const modelGroup = new THREE.Group();
    archPivot.add(modelGroup);
    scene.add(archPivot);

    const solidEntries = [];
    const overlayMeshes = [];
    const wireMat = new THREE.MeshBasicMaterial({ color: 0x1d2329, wireframe: true, transparent: true, opacity: 0.38 });
    const depthMat = new THREE.MeshNormalMaterial({ flatShading: false });
    let cloudPoints = null;
    let baseClipPlane = null;
    let toothCurve = null;
    let archReady = false;
    const activeClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 10);
    const invArchMat = new THREE.Matrix4();

    function applyMode(mode) {
      state.mode = mode;
      $$("[data-mode]").forEach((b) => b.classList.toggle("is-active", b.dataset.mode === mode));
      if (readout) readout.textContent = `${mode}, 485 nm`;
      if (solidEntries.length === 0) return;

      if (mode === "cloud") {
        modelGroup.visible = false;
        if (cloudPoints) cloudPoints.visible = true;
      } else {
        modelGroup.visible = true;
        if (cloudPoints) cloudPoints.visible = false;
        for (const e of solidEntries) {
          e.mesh.material = mode === "wire" ? wireMat : mode === "depth" ? depthMat : e.originalMat;
        }
        for (const ov of overlayMeshes) {
          ov.visible = !reduced && mode === "solid";
        }
      }
    }

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load("./assets/teeth.glb", (gltf) => {
      const root = gltf.scene;
      const toRemove = [];
      let gumMesh = null;
      root.traverse((obj) => {
        if (!obj.isMesh) return;
        const nm = (obj.name || (obj.parent && obj.parent.name) || "").toLowerCase();
        if (!nm.startsWith("lower-")) toRemove.push(obj);
        else if (nm.includes("gum")) gumMesh = obj;
      });
      toRemove.forEach((m) => m.parent && m.parent.remove(m));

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
      const scale = 1.68 / (Math.max(size.x, size.y, size.z) || 1);
      root.scale.setScalar(scale);
      root.position.sub(center.multiplyScalar(scale));
      modelGroup.add(root);

      // Guarantee archPivot is EXACT identity while measuring local geometry/clip/curve/cloud
      archPivot.position.set(0, 0, 0);
      archPivot.rotation.set(0, 0, 0);
      archPivot.scale.setScalar(1);
      archPivot.updateMatrixWorld(true);
      const gumBoxWorld = gumMesh ? new THREE.Box3().setFromObject(gumMesh) : new THREE.Box3().setFromObject(root);
      const gumH = gumBoxWorld.max.y - gumBoxWorld.min.y;
      // Raise clip plane safely inside lower-gum base so ZERO tooth roots ever show on any device/angle
      const clipY = gumBoxWorld.min.y + gumH * 0.28;
      baseClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -clipY);
      activeClipPlane.copy(baseClipPlane);

      wireMat.clippingPlanes = [activeClipPlane];
      depthMat.clippingPlanes = [activeClipPlane];
      slMaterial.clippingPlanes = [activeClipPlane];

      const cloudPos = [];
      const cloudCol = [];
      const tmp = new THREE.Vector3();

      const meshList = [];
      const toothCenters = {};
      root.traverse((obj) => {
        if (obj.isMesh) meshList.push(obj);
      });

      // Exact anatomical order of all 14 lower teeth to build a real crown-center scan path
      const toothOrder = [
        "lower-left-second-molar",
        "lower-left-first-molar",
        "lower-left-second-premolar",
        "lower-left-first-premolar",
        "lower-left-canine",
        "lower-left-lateral-incisor",
        "lower-left-central-incisor",
        "lower-right-central-incisor",
        "lower-right-lateral-incisor",
        "lower-right-canine",
        "lower-right-first-premolar",
        "lower-right-second-premolar",
        "lower-right-first-molar",
        "lower-right-second-molar",
      ];

      // Refined architectural dental-cast materials (no Play-Doh pink)
      const toothMat = new THREE.MeshStandardMaterial({
        color: 0xf1f0eb,
        roughness: 0.3,
        metalness: 0.05,
        side: THREE.DoubleSide,
        clippingPlanes: [activeClipPlane],
      });
      const gumMat = new THREE.MeshStandardMaterial({
        color: 0xbec1bf,
        roughness: 0.84,
        metalness: 0.04,
        side: THREE.DoubleSide,
      });

      for (const obj of meshList) {
        const nm = (obj.name || (obj.parent && obj.parent.name) || "").toLowerCase();
        const isGum = nm.includes("gum");
        obj.material = isGum ? gumMat : toothMat;
        solidEntries.push({ mesh: obj, originalMat: obj.material });

        if (!isGum) {
          // Compute true OCCLUSAL CROWN center from only the upper 45% of vertices
          // (avoids root inclination pulling the scan center lingually toward the inside of the jaw!)
          const tb = new THREE.Box3().setFromObject(obj);
          const crownCutY = tb.min.y + (tb.max.y - tb.min.y) * 0.55;
          const posAttr = obj.geometry.attributes.position;
          const acc = new THREE.Vector3();
          const vTmp = new THREE.Vector3();
          let cnt = 0;
          for (let i = 0; i < posAttr.count; i++) {
            vTmp.fromBufferAttribute(posAttr, i).applyMatrix4(obj.matrixWorld);
            if (vTmp.y >= crownCutY) {
              acc.add(vTmp);
              cnt++;
            }
          }
          if (cnt > 0) {
            toothCenters[nm] = acc.divideScalar(cnt);
          } else {
            const tc = tb.getCenter(new THREE.Vector3());
            tc.y = tb.max.y - (tb.max.y - tb.min.y) * 0.2;
            toothCenters[nm] = tc;
          }
        }

        // Attach structured-light overlay to BOTH teeth and upper gum ridge
        // (underside is strictly masked out by uMinTopY and facing normal in the shader)
        const ov = new THREE.Mesh(obj.geometry, slMaterial);
        ov.renderOrder = 2;
        obj.add(ov);
        overlayMeshes.push(ov);

        const pos = obj.geometry.attributes.position;
        const step = Math.max(1, Math.floor(pos.count / 900));
        const col = isGum ? new THREE.Color(0x888f93) : new THREE.Color(0x1f8fa8);
        for (let i = 0; i < pos.count; i += step) {
          tmp.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
          if (!isGum && tmp.y < clipY) continue;
          cloudPos.push(tmp.x, tmp.y, tmp.z);
          cloudCol.push(col.r, col.g, col.b);
        }
      }

      const orderedPts = toothOrder.map((k) => toothCenters[k]).filter(Boolean);
      if (orderedPts.length >= 2) {
        toothCurve = new THREE.CatmullRomCurve3(orderedPts, false, "centripetal");
      }

      const cGeo = new THREE.BufferGeometry();
      cGeo.setAttribute("position", new THREE.Float32BufferAttribute(cloudPos, 3));
      cGeo.setAttribute("color", new THREE.Float32BufferAttribute(cloudCol, 3));
      cloudPoints = new THREE.Points(cGeo, new THREE.PointsMaterial({ size: 0.024, vertexColors: true, transparent: true, opacity: 0.9 }));
      cloudPoints.visible = false;
      archPivot.add(cloudPoints);

      applyMode(state.mode);
      archReady = true;
    });

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      const isDesktop = window.innerWidth > 980;
      controls.enabled = isDesktop;
      if (!isDesktop) {
        camera.position.set(0.08, 1.62, 3.05);
        controls.target.set(0, 0, 0);
        controls.update();
      }
    }
    window.addEventListener("resize", onResize);
    onResize();
    $$("[data-mode]").forEach((b) => b.addEventListener("click", () => applyMode(b.dataset.mode)));

    // Smooth scroll-linked positioning & rotation (shifts right in hero, softens centered behind lower sections)
    let scrollP = 0;
    function updateScrollProgress() {
      const maxS = Math.max(1, window.innerHeight);
      scrollP = Math.min(1, window.scrollY / maxS);
      // Quiet margins & hide 3D canvas when user scrolls into reading sections
      const reading = scrollP > 0.42;
      document.body.classList.toggle("is-reading", reading);
      const canvasEl = $("#sceneCanvas");
      if (canvasEl) {
        const fade = scrollP <= 0.25 ? 1 : Math.max(0, 1 - (scrollP - 0.25) / 0.48);
        canvasEl.style.opacity = fade.toFixed(3);
      }
    }
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();

    let t = 0;
    function animate() {
      requestAnimationFrame(animate);
      if (!archReady) {
        controls.update();
        renderer.render(scene, camera);
        return;
      }
      const desktop = window.innerWidth > 980;
      const aspect = Math.max(0.42, camera.aspect || 1);
      // Approved native mobile v3 composition: dramatic asymmetric lower-right bleed + scroll-only rotation
      const baseScale = desktop ? 1.0 : Math.min(0.84, aspect * 1.48);
      const targetX = desktop ? (0.72 * (1 - scrollP)) : (0.24 * (1 - scrollP));
      const targetY = desktop ? (-0.06 - 0.1 * scrollP) : (-0.58 - 0.06 * scrollP);
      const targetScale = baseScale * (1 - scrollP * 0.22);

      archPivot.position.x += (targetX - archPivot.position.x) * 0.08;
      archPivot.position.y += (targetY - archPivot.position.y) * 0.08;
      const curScale = archPivot.scale.x + (targetScale - archPivot.scale.x) * 0.08;
      archPivot.scale.setScalar(curScale);

      // Fixed arch-local FOV patch size (full clean square wrapping teeth + upper gum ridge)
      slUniforms.uHalfSize.value = desktop ? 0.21 : 0.19;
      if (!reduced) {
        t += 0.016;
        slUniforms.uTime.value = t;
        const rotTarget = desktop
          ? (Math.sin(t * 0.22) * 0.22 + scrollP * 0.8)
          : (-0.54 + scrollP * 1.15); // Mobile: bold angled scroll-driven rotation
        archPivot.rotation.y += (rotTarget - archPivot.rotation.y) * 0.06;
      }

      // Sync world matrix, lock clipping plane & inverse arch transform every frame
      archPivot.updateMatrixWorld(true);
      invArchMat.copy(archPivot.matrixWorld).invert();
      slUniforms.uArchInvMatrix.value.copy(invArchMat);
      if (baseClipPlane) {
        activeClipPlane.copy(baseClipPlane).applyMatrix4(archPivot.matrixWorld);
      }

      if (!reduced) {
        // Pause structured-light & flash when scrolled past the Hero to protect reading focus
        const inHero = scrollP < 0.72;
        for (const ov of overlayMeshes) {
          ov.visible = inHero && state.mode === "solid";
        }
        if (inHero) {
          // Optional ?scanPos=0..1 URL param lets us freeze and inspect any exact tooth position locally
          const urlPos = new URLSearchParams(window.location.search).get("scanPos");
          const minU = desktop ? 0.02 : 0.22;
          const maxU = desktop ? 0.98 : 0.94;
          const autoU = minU + (maxU - minU) * (0.5 + 0.5 * Math.sin(t * 0.24));
          const u01 = urlPos !== null ? Math.max(0, Math.min(1, Number(urlPos))) : autoU;
          if (toothCurve) {
            toothCurve.getPointAt(u01, slUniforms.uScanCenter.value);
            const tan = toothCurve.getTangentAt(u01);
            slUniforms.uScanTangent.value.set(tan.x, tan.z).normalize();
          }

          // Keep original snappy RGB-W texture-capture strobes (~70ms each) inside the Hero
          const period = 1.2;
          const p = t % period;
          if (p > 0.92) {
            const stepIdx = Math.min(3, Math.floor(((p - 0.92) / 0.28) * 4));
            const flashPalette = [0xf2413a, 0x22c46b, 0x2878ff, 0xffffff];
            slUniforms.uFlashColor.value.setHex(flashPalette[stepIdx]);
            const local = (((p - 0.92) / 0.28) * 4) % 1;
            slUniforms.uFlashAmount.value = Math.sin(local * Math.PI);
          } else {
            slUniforms.uFlashAmount.value = 0.0;
          }
        }
      }

      controls.update();
      renderer.render(scene, camera);
    }
    animate();
  }

  /* ---------------- Theme & Language ---------------- */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("sina_cv_theme", theme);
  }

  function applyLang(lang) {
    state.lang = lang;
    localStorage.setItem("sina_cv_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    const dict = I18N[lang];
    $$("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    const lt = $("#langToggle");
    if (lt) lt.textContent = dict.langBtn;
    renderExperience();
    renderPillars();
    renderFilters();
    renderSkills();
    renderProjects();
  }

  /* ---------------- Wire Events ---------------- */
  applyTheme(state.theme);
  applyLang(state.lang);
  renderExperience();
  renderPillars();
  renderFilters();
  renderSkills();
  renderProjects();
  initFullBleedScan();

  const themeBtn = $("#themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  }
  const langBtn = $("#langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => applyLang(state.lang === "fa" ? "en" : "fa"));
  }

  document.addEventListener("pointermove", (e) => {
    const el = $("#coordReadout");
    if (!el) return;
    el.innerHTML = `<span>x: ${((e.clientX / window.innerWidth) * 100).toFixed(2)}</span><span>y: ${((e.clientY / window.innerHeight) * 100).toFixed(2)}</span>`;
  }, { passive: true });

  // Active section index indicator in left margin
  const sectionLabels = {
    hero: "01 / Scan",
    experience: "02 / Experience",
    audit: "03 / Audit",
    projects: "04 / Projects",
    contact: "05 / Contact",
  };
  const io = new IntersectionObserver((entries) => {
    for (const ent of entries) {
      if (ent.isIntersecting && sectionLabels[ent.target.id]) {
        $("#sectionIndex").textContent = sectionLabels[ent.target.id];
      }
    }
  }, { threshold: 0.35 });
  Object.keys(sectionLabels).forEach((id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });

  $$("[data-lens]").forEach((b) => b.addEventListener("click", () => {
    state.lens = b.dataset.lens;
    $$("[data-lens]").forEach((x) => x.classList.toggle("is-active", x === b));
    renderSkills();
  }));

  $$("[data-copy]").forEach((btn) => btn.addEventListener("click", async () => {
    const val = btn.dataset.copy;
    try { await navigator.clipboard.writeText(val); } catch { /* ignore */ }
    showToast(`${I18N[state.lang].copied} ${val}`);
  }));

  $("#printBtn").addEventListener("click", () => window.print());
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#drawerBackdrop").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#specDrawer").hidden) closeDrawer();
  });
})();
