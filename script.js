const currentYear = new Date().getFullYear();

const translations = {
  en: {
    "meta.title": "Junfeng Ren | Academic Website",
    "meta.description":
      "Junfeng Ren, PhD candidate in geotechnical engineering at École Nationale des Ponts et Chaussées and Laboratoire Navier.",
    "brand.home": "Back to home",
    "nav.label": "Main navigation",
    "nav.open": "Open navigation",
    "nav.research": "Research",
    "nav.publications": "Publications",
    "nav.teaching": "Education",
    "nav.contact": "Contact",
    "language.label": "Language selector",
    "hero.eyebrow": "Personal Academic Website",
    "hero.lead":
      "I am a PhD candidate in geotechnical engineering at École Nationale des Ponts et Chaussées and Laboratoire Navier, studying the thermo-hydro-mechanical behaviour of Callovo-Oxfordian claystone for deep geological disposal of radioactive waste.",
    "hero.actions": "Primary actions",
    "hero.publications": "View publications",
    "hero.email": "Email me",
    "hero.visual": "Research network diagram",
    "intro.title": "Profile",
    "intro.body":
      "My doctoral work combines laboratory testing, constitutive modelling, and finite element simulation to understand the coupled response of saturated claystone under thermal, hydraulic, and mechanical loadings.",
    "intro.factsLabel": "Quick facts",
    "facts.positionLabel": "Position",
    "facts.position": "PhD Candidate in Geotechnical Engineering",
    "facts.affiliationLabel": "Affiliation",
    "facts.affiliation": "École Nationale des Ponts et Chaussées · Laboratoire Navier",
    "facts.locationLabel": "Location",
    "facts.location": "Paris, France",
    "research.eyebrow": "Research",
    "research.title": "Research Areas",
    "research.point1":
      "Experimental THM characterization of Callovo-Oxfordian claystone through isotropic and triaxial tests under coupled loading paths.",
    "research.point2":
      "Constitutive modelling of anisotropy, viscoplasticity, and thermal compaction, with implementation in MFront.",
    "research.point3":
      "Finite element simulations in FEniCSx for laboratory tests and underground structure response.",
    "publications.eyebrow": "Selected Publications",
    "publications.title": "Publications",
    "teaching.eyebrow": "Education & Experience",
    "teaching.title": "Education",
    "teaching.item1.title": "PhD in Geotechnical Engineering",
    "teaching.item1.body":
      "École Nationale des Ponts et Chaussées, Laboratoire Navier. Supervisors: Siavash Ghabezloo, Patrick Dangla, Philipp Braun.",
    "teaching.item2.title": "Engineering Degree in Civil Engineering",
    "teaching.item2.body": "Double degree at École Nationale des Ponts et Chaussées.",
    "teaching.item3.title": "Master’s Degree in Highway Engineering",
    "teaching.item3.body": "Southeast University, double-degree programme.",
    "teaching.bachelorTime": "Bachelor",
    "teaching.item4.title": "Bachelor’s Degree in Road Engineering",
    "teaching.item4.body": "Southeast University.",
    "teaching.item5.title": "Final-year research internship",
    "teaching.item5.body":
      "Simulation of the hydration and homogenization of oil-well cement at Laboratoire Navier.",
    "teaching.mentoringTime": "Teaching",
    "teaching.item6.title": "Supervision and practical sessions",
    "teaching.item6.body":
      "Co-supervised two master’s interns and contributed to practical sessions in soil mechanics.",
    "contact.eyebrow": "Contact",
    "contact.title": "Let’s Talk",
    "contact.body":
      "I am interested in postdoctoral opportunities in experimental and numerical rock mechanics, especially underground storage and geothermal systems.",
    "footer.copy": `© ${currentYear} Junfeng Ren. Built with Codex and served from Colima.`,
    "footer.backTop": "Back to top",
  },
  fr: {
    "meta.title": "Junfeng Ren | Site académique",
    "meta.description":
      "Junfeng Ren, doctorant en géotechnique à l’École Nationale des Ponts et Chaussées et au Laboratoire Navier.",
    "brand.home": "Retour à l’accueil",
    "nav.label": "Navigation principale",
    "nav.open": "Ouvrir la navigation",
    "nav.research": "Recherche",
    "nav.publications": "Publications",
    "nav.teaching": "Formation",
    "nav.contact": "Contact",
    "language.label": "Sélecteur de langue",
    "hero.eyebrow": "Site académique personnel",
    "hero.lead":
      "Je suis doctorant en géotechnique à l’École Nationale des Ponts et Chaussées et au Laboratoire Navier. Mes travaux portent sur le comportement thermo-hydro-mécanique de l’argilite du Callovo-Oxfordien pour le stockage géologique profond des déchets radioactifs.",
    "hero.actions": "Actions principales",
    "hero.publications": "Voir les publications",
    "hero.email": "M’écrire",
    "hero.visual": "Schéma du réseau de recherche",
    "intro.title": "Profil",
    "intro.body":
      "Mon travail doctoral combine essais en laboratoire, modélisation constitutive et simulation par éléments finis afin de comprendre la réponse couplée d’une argilite saturée sous sollicitations thermiques, hydrauliques et mécaniques.",
    "intro.factsLabel": "Informations rapides",
    "facts.positionLabel": "Poste",
    "facts.position": "Doctorant en géotechnique",
    "facts.affiliationLabel": "Affiliation",
    "facts.affiliation": "École Nationale des Ponts et Chaussées · Laboratoire Navier",
    "facts.locationLabel": "Localisation",
    "facts.location": "Paris, France",
    "research.eyebrow": "Recherche",
    "research.title": "Axes de recherche",
    "research.point1":
      "Caractérisation THM expérimentale de l’argilite du Callovo-Oxfordien par essais isotropes et triaxiaux sous chemins de chargement couplés.",
    "research.point2":
      "Modélisation constitutive de l’anisotropie, de la viscoplasticité et de la compaction thermique, avec implémentation dans MFront.",
    "research.point3":
      "Simulations par éléments finis dans FEniCSx pour les essais de laboratoire et la réponse des ouvrages souterrains.",
    "publications.eyebrow": "Publications choisies",
    "publications.title": "Publications",
    "teaching.eyebrow": "Formation & Expérience",
    "teaching.title": "Formation",
    "teaching.item1.title": "Doctorat en géotechnique",
    "teaching.item1.body":
      "École Nationale des Ponts et Chaussées, Laboratoire Navier. Encadrants : Siavash Ghabezloo, Patrick Dangla, Philipp Braun.",
    "teaching.item2.title": "Diplôme d’ingénieur en génie civil",
    "teaching.item2.body": "Double diplôme à l’École Nationale des Ponts et Chaussées.",
    "teaching.item3.title": "Master en ingénierie routière",
    "teaching.item3.body": "Southeast University, programme de double diplôme.",
    "teaching.bachelorTime": "Licence",
    "teaching.item4.title": "Licence en ingénierie routière",
    "teaching.item4.body": "Southeast University.",
    "teaching.item5.title": "Stage de fin d’études",
    "teaching.item5.body":
      "Simulation de l’hydratation et de l’homogénéisation d’un ciment de puits pétrolier au Laboratoire Navier.",
    "teaching.mentoringTime": "Enseignement",
    "teaching.item6.title": "Encadrement et travaux pratiques",
    "teaching.item6.body":
      "Co-encadrement de deux stagiaires de master et contribution aux séances pratiques de mécanique des sols.",
    "contact.eyebrow": "Contact",
    "contact.title": "Échanger",
    "contact.body":
      "Je recherche des opportunités postdoctorales en mécanique expérimentale et numérique des roches, en particulier pour le stockage souterrain et les systèmes géothermiques.",
    "footer.copy": `© ${currentYear} Junfeng Ren. Site créé avec Codex et servi depuis Colima.`,
    "footer.backTop": "Retour en haut",
  },
  zh: {
    "meta.title": "任隽丰 | 个人学术网站",
    "meta.description": "任隽丰，巴黎高科路桥大学与 Navier 实验室岩土工程博士生。",
    "brand.home": "回到首页",
    "nav.label": "主导航",
    "nav.open": "打开导航",
    "nav.research": "研究",
    "nav.publications": "论文",
    "nav.teaching": "教育",
    "nav.contact": "联系",
    "language.label": "语言选择",
    "hero.eyebrow": "个人学术网站",
    "hero.lead":
      "我是 École Nationale des Ponts et Chaussées 与 Laboratoire Navier 的岩土工程博士生，研究 Callovo-Oxfordian 黏土岩在放射性废物深地质处置背景下的热-水-力耦合行为。",
    "hero.actions": "主要操作",
    "hero.publications": "查看论文",
    "hero.email": "发送邮件",
    "hero.visual": "研究网络示意图",
    "intro.title": "简介",
    "intro.body":
      "我的博士研究结合实验室试验、本构模型开发和有限元模拟，理解饱和黏土岩在热、水、力耦合加载下的响应。",
    "intro.factsLabel": "快速信息",
    "facts.positionLabel": "职位",
    "facts.position": "岩土工程博士生",
    "facts.affiliationLabel": "单位",
    "facts.affiliation": "École Nationale des Ponts et Chaussées · Laboratoire Navier",
    "facts.locationLabel": "地点",
    "facts.location": "法国巴黎",
    "research.eyebrow": "研究",
    "research.title": "研究方向",
    "research.point1": "通过各向同性与三轴耦合加载试验，表征 Callovo-Oxfordian 黏土岩的 THM 行为。",
    "research.point2": "建立考虑各向异性、黏塑性和热压密的本构模型，并在 MFront 中实现。",
    "research.point3": "使用 FEniCSx 开展实验室试验和地下结构响应的有限元模拟。",
    "publications.eyebrow": "代表论文",
    "publications.title": "论文",
    "teaching.eyebrow": "教育与经历",
    "teaching.title": "教育",
    "teaching.item1.title": "岩土工程博士",
    "teaching.item1.body":
      "École Nationale des Ponts et Chaussées，Laboratoire Navier。导师：Siavash Ghabezloo、Patrick Dangla、Philipp Braun。",
    "teaching.item2.title": "土木工程工程师学位",
    "teaching.item2.body": "École Nationale des Ponts et Chaussées 双学位。",
    "teaching.item3.title": "道路工程硕士",
    "teaching.item3.body": "东南大学，双学位项目。",
    "teaching.bachelorTime": "本科",
    "teaching.item4.title": "道路工程本科",
    "teaching.item4.body": "东南大学。",
    "teaching.item5.title": "毕业研究实习",
    "teaching.item5.body": "在 Laboratoire Navier 研究油井水泥水化与均质化模拟。",
    "teaching.mentoringTime": "教学",
    "teaching.item6.title": "实习指导与实验课",
    "teaching.item6.body": "共同指导两名硕士实习生，并参与土力学实践课程。",
    "contact.eyebrow": "联系",
    "contact.title": "欢迎交流合作",
    "contact.body":
      "我关注实验与数值岩石力学方向的博士后机会，尤其是地下储存与地热系统相关问题。",
    "footer.copy": `© ${currentYear} Junfeng Ren. 本网站使用 Codex 搭建，并通过 Colima 提供服务。`,
    "footer.backTop": "回到顶部",
  },
};

const nav = document.querySelector(".nav");
const navToggle = document.querySelector(".nav-toggle");
const languageButtons = document.querySelectorAll("[data-lang]");
const supportedLanguages = Object.keys(translations);

function applyLanguage(language) {
  const activeLanguage = supportedLanguages.includes(language) ? language : "en";
  const dictionary = translations[activeLanguage];

  document.documentElement.lang = activeLanguage === "zh" ? "zh-CN" : activeLanguage;
  document.title = dictionary["meta.title"];

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key && dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    const pairs = element.dataset.i18nAttr.split(",");
    pairs.forEach((pair) => {
      const [attribute, key] = pair.split(":").map((item) => item.trim());
      if (attribute && key && dictionary[key]) {
        element.setAttribute(attribute, dictionary[key]);
      }
    });
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === activeLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  localStorage.setItem("academic-site-language", activeLanguage);
}

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open") ?? false;
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
  });
});

applyLanguage(localStorage.getItem("academic-site-language") || "en");
