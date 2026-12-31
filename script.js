/*
 * Languages
 * ---------
 * English lives in index.html. French and Chinese live below, under the same keys:
 *   data-i18n="key"            replaces the element's text
 *   data-i18n-html="key"       replaces the element's HTML (use when the text contains links or <cite>)
 *   data-i18n-attr="attr:key"  replaces an attribute (several pairs can be separated by commas)
 * A key missing from a language falls back to the English in index.html.
 */
const translations = {
  // English strings that never appear in index.html (button feedback and the like).
  en: {
    "pub.copied": "Copied",
    "pub.copyFailed": "Select the text to copy it",
    "footer.updated": "Last updated: {date}",
  },

  fr: {
    "meta.title": "Junfeng Ren | Géotechnique, Laboratoire Navier",
    "meta.description":
      "Junfeng Ren, doctorant en géotechnique à l’École Nationale des Ponts et Chaussées et au Laboratoire Navier.",
    "a11y.skip": "Aller au contenu",
    "brand.name": "Junfeng Ren",
    "nav.label": "Rubriques",
    "nav.menu": "Menu",
    "nav.about": "Profil",
    "nav.news": "Actualités",
    "nav.research": "Recherche",
    "nav.publications": "Publications",
    "nav.education": "Formation",
    "nav.contact": "Contact",
    "language.label": "Langue",

    "profile.name": "Junfeng Ren",
    "profile.nameAlt": "任隽丰",
    "profile.nameAltLang": "zh-Hans",
    "profile.role": "Doctorant en géotechnique",
    "profile.affiliation":
      '<a href="https://ecoledesponts.fr/">École Nationale des Ponts et Chaussées</a>, <a href="https://navier-lab.fr/">Laboratoire Navier</a>',
    "profile.links": "Contact et profils",
    "about.lede":
      "Je travaille sur le comportement thermo-hydro-mécanique de l’argilite du Callovo-Oxfordien pour le stockage géologique profond des déchets radioactifs.",

    "fig.alt":
      "Colonne géologique schématique. De la surface vers le bas : calcaires du Tithonien, marnes du Kimméridgien, calcaires de l’Oxfordien, argilite du Callovo-Oxfordien entre 420 et 550 mètres environ, puis calcaires du Dogger. Un puits rejoint le laboratoire souterrain à 490 mètres, où une source de chaleur est indiquée.",
    "fig.tithonian": "Calcaires du Tithonien",
    "fig.kimmeridgian": "Marnes du Kimméridgien",
    "fig.oxfordian": "Calcaires de l’Oxfordien",
    "fig.cox": "Argilite du Callovo-Oxfordien",
    "fig.coxMeta": "Entre 420 et 550 m de profondeur, environ 160 millions d’années",
    "fig.coxLab": "Expériences de chauffe in situ à −490 m",
    "fig.dogger": "Calcaires du Dogger",
    "fig.caption":
      "Colonne géologique au droit du Laboratoire de recherche souterrain de Meuse/Haute-Marne, dans l’est de la France (schéma). L’argilite que j’étudie se trouve à environ 500 m de profondeur, dans la couche où les expériences in situ de l’Andra chauffent la roche comme le feraient les déchets radioactifs.",

    "about.title": "Profil",
    "about.p1":
      "Je suis doctorant à l’École Nationale des Ponts et Chaussées, au Laboratoire Navier, encadré par Siavash Ghabezloo, Patrick Dangla et Philipp Braun. Ma thèse porte sur l’effet du chargement thermique in situ sur les comportements poro-mécanique et viscoplastique de l’argilite du Callovo-Oxfordien.",
    "about.p2":
      "Ce travail combine essais en laboratoire, modélisation constitutive et simulation par éléments finis afin de comprendre la réponse couplée d’une argilite saturée sous sollicitations thermiques, hydrauliques et mécaniques.",
    "about.p3":
      "Ingénieur civil de formation, j’ai suivi un double diplôme entre la Southeast University et l’École Nationale des Ponts et Chaussées. J’ai rejoint le Laboratoire Navier une première fois en 2021, pour un stage de recherche sur l’hydratation et l’homogénéisation d’un ciment de puits pétrolier.",

    "news.title": "Actualités",
    "news.paper": "Article publié dans <cite>Rock Mechanics and Rock Engineering</cite>.",
    "news.conference": "Communication présentée à la 3rd International Conference on Energy Geotechnics.",
    "links.readArticle": "Lire l’article",
    "links.readPaper": "Lire la communication",

    "research.title": "Recherche",
    "research.intro":
      "Les déchets radioactifs dégagent de la chaleur pendant des siècles. Dans une argilite saturée en eau et très peu perméable, cet échauffement fait monter la pression interstitielle, modifie les contraintes dans la roche et influe sur ses déformations différées. Prévoir cette réponse thermo-hydro-mécanique couplée contribue à démontrer la sûreté à long terme d’un stockage profond.",
    "research.approach": "J’aborde ce problème sous trois angles.",
    "research.r1.title": "Essais en laboratoire",
    "research.r1.body":
      "Essais isotropes et triaxiaux suivant des chemins de chargement thermiques, hydrauliques et mécaniques couplés sur l’argilite du Callovo-Oxfordien, y compris sur des échantillons chauffés in situ.",
    "research.r2.title": "Modélisation constitutive",
    "research.r2.body":
      'Modèles poro-élasto-viscoplastiques prenant en compte l’anisotropie, les déformations différées et la compaction thermique, implémentés dans <a href="https://thelfer.github.io/tfel/web/index.html">MFront</a>.',
    "research.r3.title": "Simulation numérique",
    "research.r3.body":
      'Simulations par éléments finis avec <a href="https://fenicsproject.org/">FEniCSx</a>, des essais de laboratoire jusqu’à la réponse des ouvrages souterrains.',
    "research.topicsLabel": "Thèmes",
    "research.topics":
      "couplages thermo-hydro-mécaniques, poromécanique, viscoplasticité et fluage, anisotropie, compaction thermique, essais triaxiaux, argilites et roches argileuses, stockage géologique profond",

    "publications.title": "Publications",
    "publications.viewAll": "Liste complète sur ResearchGate",
    "pub.journalOpen": "Article de revue, en accès ouvert.",
    "pub.conference": "Article de conférence.",
    "pub.publisher": "Page de l’éditeur",
    "pub.cite": "Citer",
    "pub.copy": "Copier le BibTeX",
    "pub.copied": "Copié",
    "pub.copyFailed": "Sélectionnez le texte pour le copier",

    "education.title": "Formation et expérience",
    "education.phd.title": "Doctorat en géotechnique",
    "education.phd.meta": "École Nationale des Ponts et Chaussées, Laboratoire Navier",
    "education.phd.extra": "Encadrants : Siavash Ghabezloo, Patrick Dangla, Philipp Braun",
    "education.internship.title": "Stage de fin d’études",
    "education.internship.meta": "Laboratoire Navier",
    "education.internship.extra": "Simulation de l’hydratation et de l’homogénéisation d’un ciment de puits pétrolier",
    "education.engineer.title": "Diplôme d’ingénieur en génie civil",
    "education.engineer.meta": "École Nationale des Ponts et Chaussées, double diplôme",
    "education.master.title": "Master en ingénierie routière",
    "education.master.meta": "Southeast University, double diplôme",
    "education.bachelor.title": "Licence en ingénierie routière",
    "education.bachelor.meta": "Southeast University",
    "education.teaching.title": "Enseignement et encadrement",
    "education.teaching.body":
      "Co-encadrement de deux stagiaires de master et participation aux travaux pratiques de mécanique des sols.",

    "contact.title": "Contact",
    "contact.body":
      "Je recherche des opportunités postdoctorales en mécanique expérimentale et numérique des roches, stockage souterrain et systèmes géothermiques.",

    "footer.updated": "Dernière mise à jour : {date}",
    "footer.colophon":
      "Composé en Spectral et IBM Plex Sans. Les couleurs de la colonne géologique sont celles du Jurassique dans la Charte chronostratigraphique internationale.",
  },

  zh: {
    "meta.title": "任隽丰 | 岩土工程，Navier 实验室",
    "meta.description": "任隽丰，巴黎高科路桥大学与 Navier 实验室岩土工程博士生。",
    "a11y.skip": "跳到正文",
    "brand.name": "任隽丰",
    "nav.label": "页面导航",
    "nav.menu": "菜单",
    "nav.about": "简介",
    "nav.news": "动态",
    "nav.research": "研究",
    "nav.publications": "论文",
    "nav.education": "教育",
    "nav.contact": "联系",
    "language.label": "语言",

    "profile.name": "任隽丰",
    "profile.nameAlt": "Junfeng Ren",
    "profile.nameAltLang": "en",
    "profile.role": "岩土工程博士生",
    "profile.affiliation":
      '<a href="https://ecoledesponts.fr/" lang="fr">École Nationale des Ponts et Chaussées</a>，<a href="https://navier-lab.fr/" lang="fr">Laboratoire Navier</a>',
    "profile.links": "联系方式与个人主页",
    "about.lede": "我的研究关注 Callovo-Oxfordian 黏土岩在放射性废物深地质处置背景下的热-水-力耦合行为。",

    "fig.alt":
      "地层柱状示意图。自地表向下依次为：提塘阶石灰岩、钦莫利阶泥灰岩、牛津阶石灰岩、埋深约 420 至 550 米的 Callovo-Oxfordian 黏土岩，以及道格统石灰岩。竖井通向 490 米深处的地下实验室，图中标出了热源位置。",
    "fig.tithonian": "提塘阶石灰岩",
    "fig.kimmeridgian": "钦莫利阶泥灰岩",
    "fig.oxfordian": "牛津阶石灰岩",
    "fig.cox": "Callovo-Oxfordian 黏土岩",
    "fig.coxMeta": "埋深 420–550 m，形成于约 1.6 亿年前",
    "fig.coxLab": "−490 m 处的原位加热试验",
    "fig.dogger": "道格统石灰岩",
    "fig.caption":
      "法国东部 Meuse/Haute-Marne 地下研究实验室的地层柱状示意图。我研究的黏土岩位于地下约 500 m；Andra 在这一地层开展原位加热试验，模拟放射性废物的释热。",

    "about.title": "简介",
    "about.p1":
      "我是巴黎高科路桥大学（École Nationale des Ponts et Chaussées）的博士生，在 Navier 实验室开展研究，导师为 Siavash Ghabezloo、Patrick Dangla 和 Philipp Braun。博士论文关注原位热加载对 Callovo-Oxfordian 黏土岩孔隙力学与黏塑性行为的影响。",
    "about.p2": "研究结合实验室试验、本构模型和有限元模拟，以理解饱和黏土岩在热、水、力耦合加载下的响应。",
    "about.p3":
      "此前，我通过东南大学与巴黎高科路桥大学的双学位项目完成了土木工程学习；2021 年首次进入 Navier 实验室，完成了油井水泥水化与均质化模拟的研究实习。",

    "news.title": "动态",
    "news.paper": "论文已发表于 <cite>Rock Mechanics and Rock Engineering</cite>。",
    "news.conference": "会议论文发表于第 3 届 International Conference on Energy Geotechnics。",
    "links.readArticle": "阅读论文",
    "links.readPaper": "阅读会议论文",

    "research.title": "研究",
    "research.intro":
      "放射性废物会在数百年间持续释热。在饱和且渗透性极低的黏土岩中，升温会使孔隙水压力升高、改变岩体内的应力，并影响其随时间发展的变形。预测这种热-水-力耦合响应，是论证深地质处置库长期安全性的一部分。",
    "research.approach": "我从三个方面研究这一问题。",
    "research.r1.title": "室内试验",
    "research.r1.body":
      "对 Callovo-Oxfordian 黏土岩开展热、水、力耦合加载路径下的各向同性与三轴试验，试样包括经历过原位加热的岩样。",
    "research.r2.title": "本构模型",
    "research.r2.body":
      '建立考虑各向异性、时效变形和热压密的孔隙弹黏塑性本构模型，并在 <a href="https://thelfer.github.io/tfel/web/index.html">MFront</a> 中实现。',
    "research.r3.title": "数值模拟",
    "research.r3.body":
      '使用 <a href="https://fenicsproject.org/">FEniCSx</a> 开展有限元模拟，从室内试验到地下结构的响应。',
    "research.topicsLabel": "研究主题",
    "research.topics": "热-水-力耦合、孔隙力学、黏塑性与蠕变、各向异性、热压密、三轴试验、黏土岩与页岩、深地质处置",

    "publications.title": "论文",
    "publications.viewAll": "在 ResearchGate 查看全部",
    "pub.journalOpen": "期刊论文，开放获取。",
    "pub.conference": "会议论文。",
    "pub.publisher": "出版社页面",
    "pub.cite": "引用",
    "pub.copy": "复制 BibTeX",
    "pub.copied": "已复制",
    "pub.copyFailed": "请手动选中文本复制",

    "education.title": "教育与经历",
    "education.phd.title": "岩土工程博士",
    "education.phd.meta": "École Nationale des Ponts et Chaussées，Laboratoire Navier",
    "education.phd.extra": "导师：Siavash Ghabezloo、Patrick Dangla、Philipp Braun",
    "education.internship.title": "毕业研究实习",
    "education.internship.meta": "Laboratoire Navier",
    "education.internship.extra": "油井水泥水化与均质化模拟",
    "education.engineer.title": "土木工程工程师学位",
    "education.engineer.meta": "École Nationale des Ponts et Chaussées，双学位",
    "education.master.title": "道路工程硕士",
    "education.master.meta": "东南大学，双学位",
    "education.bachelor.title": "道路工程本科",
    "education.bachelor.meta": "东南大学",
    "education.teaching.title": "教学与指导",
    "education.teaching.body": "共同指导两名硕士实习生，并参与土力学实践课程。",

    "contact.title": "联系",
    "contact.body": "我关注实验与数值岩石力学、地下储存和地热系统方向的博士后机会。",

    "footer.updated": "最后更新：{date}",
    "footer.colophon": "字体为 Spectral 与 IBM Plex Sans。地层柱状图的配色取自《国际年代地层表》中侏罗系的标准色。",
  },
};

const STORAGE_KEY = "academic-site-language";
const LOCALES = { en: "en", fr: "fr", zh: "zh-CN" };
const SUPPORTED = Object.keys(LOCALES);

const root = document.documentElement;
let currentLanguage = "en";

/* ---------- Language ---------- */

// Remember what index.html says, so English can be restored without keeping a second copy here.
const textTargets = [...document.querySelectorAll("[data-i18n]")].map((element) => ({
  element,
  key: element.dataset.i18n,
  original: element.textContent,
}));

const htmlTargets = [...document.querySelectorAll("[data-i18n-html]")].map((element) => ({
  element,
  key: element.dataset.i18nHtml,
  original: element.innerHTML,
}));

const attributeTargets = [...document.querySelectorAll("[data-i18n-attr]")].flatMap((element) =>
  element.dataset.i18nAttr.split(",").map((pair) => {
    const [attribute, key] = pair.split(":").map((part) => part.trim());
    return { element, attribute, key, original: element.getAttribute(attribute) };
  }),
);

const languageButtons = [...document.querySelectorAll("[data-lang]")];
const updatedLabel = document.querySelector("[data-updated]");

function translate(key) {
  return translations[currentLanguage]?.[key] ?? translations.en[key] ?? "";
}

// The text an element should show in the current language (its English original when untranslated).
function labelOf(element) {
  const target = textTargets.find((entry) => entry.element === element);
  if (!target) return element.textContent;
  return (currentLanguage === "en" ? undefined : translations[currentLanguage][target.key]) ?? target.original;
}

function readStoredLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return null;
  }
}

function initialLanguage() {
  const requested = new URLSearchParams(window.location.search).get("lang");
  if (SUPPORTED.includes(requested)) return requested;

  const stored = readStoredLanguage();
  if (SUPPORTED.includes(stored)) return stored;

  const browser = (navigator.language || "en").toLowerCase();
  if (browser.startsWith("zh")) return "zh";
  if (browser.startsWith("fr")) return "fr";
  return "en";
}

function renderUpdatedDate() {
  if (!updatedLabel) return;
  const [year, month] = updatedLabel.dataset.updated.split("-").map(Number);
  const date = new Intl.DateTimeFormat(LOCALES[currentLanguage], {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 15)));
  updatedLabel.textContent = translate("footer.updated").replace("{date}", date);
}

function applyLanguage(language) {
  currentLanguage = SUPPORTED.includes(language) ? language : "en";
  const dictionary = currentLanguage === "en" ? {} : translations[currentLanguage];

  root.lang = LOCALES[currentLanguage];

  textTargets.forEach(({ element, key, original }) => {
    element.textContent = dictionary[key] ?? original;
  });

  htmlTargets.forEach(({ element, key, original }) => {
    element.innerHTML = dictionary[key] ?? original;
  });

  attributeTargets.forEach(({ element, attribute, key, original }) => {
    element.setAttribute(attribute, dictionary[key] ?? original);
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === currentLanguage));
  });

  renderUpdatedDate();
  root.classList.remove("i18n-pending");
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
    try {
      localStorage.setItem(STORAGE_KEY, currentLanguage);
    } catch (error) {
      // Private browsing: the choice simply lasts for this visit.
    }
  });
});

applyLanguage(initialLanguage());

/* ---------- Navigation ---------- */

const header = document.querySelector(".site-header");
const nav = document.querySelector(".site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = nav ? [...nav.querySelectorAll('a[href^="#"]')] : [];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);

function setMenu(open) {
  if (!nav || !menuToggle) return;
  nav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (header && !header.contains(event.target)) setMenu(false);
});

// The header shows the name only once the large one has scrolled away.
const heroName = document.querySelector(".hero__name");
if (header && heroName && "IntersectionObserver" in window) {
  new IntersectionObserver(
    ([entry]) => header.classList.toggle("is-over-name", entry.isIntersecting),
    { rootMargin: `-${header.offsetHeight}px 0px 0px 0px` },
  ).observe(heroName);
}

// Mark the section being read in the navigation, and give the header a rule once the page has scrolled.
let scrollQueued = false;

function updateScrollState() {
  scrollQueued = false;
  const scrolled = window.scrollY;
  header?.classList.toggle("is-scrolled", scrolled > 4);

  const probe = scrolled + (header?.offsetHeight ?? 0) + window.innerHeight * 0.25;
  let current = null;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top + scrolled <= probe) current = section;
  });
  if (window.innerHeight + scrolled >= root.scrollHeight - 2) current = sections[sections.length - 1];

  navLinks.forEach((link) => {
    if (current && link.getAttribute("href") === `#${current.id}`) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function queueScrollUpdate() {
  if (scrollQueued) return;
  scrollQueued = true;
  window.requestAnimationFrame(updateScrollState);
}

window.addEventListener("scroll", queueScrollUpdate, { passive: true });
window.addEventListener("resize", queueScrollUpdate);
updateScrollState();

/* ---------- Citations ---------- */

const status = document.createElement("p");
status.setAttribute("role", "status");
status.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;";
document.body.append(status);

document.querySelectorAll(".cite-toggle").forEach((toggle) => {
  const panel = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!panel) return;
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
  });
});

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Older browsers and plain-http pages have no Clipboard API.
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
  document.body.append(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  if (!copied) throw new Error("copy command was rejected");
}

document.querySelectorAll(".bib__copy").forEach((button) => {
  let resetTimer;
  button.addEventListener("click", async () => {
    const code = button.closest(".bib")?.querySelector("code");
    if (!code) return;

    let message;
    try {
      await copyText(code.textContent);
      message = translate("pub.copied");
      button.classList.add("is-done");
    } catch (error) {
      message = translate("pub.copyFailed");
      window.getSelection()?.selectAllChildren(code);
    }

    button.textContent = message;
    status.textContent = message;
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      button.classList.remove("is-done");
      button.textContent = labelOf(button);
      status.textContent = "";
    }, 2200);
  });
});
