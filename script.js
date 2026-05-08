const scenes = [
  {
    title: "Introducerea în Colose",
    text: "În valea Licosului, Colose apare ca un oraș de negoț, case cu curți interioare și credințe amestecate. Aici începe drumul lui Onesim, într-un loc obișnuit, dar pregătit pentru o schimbare neobișnuită.",
    bubbleOne: "Colose: începutul unei vieți ascunse.",
    bubbleTwo: "Harta pornește din locul rutinei.",
    symbol: "city"
  },
  {
    title: "Statutul de sclav",
    text: "Onesim trăiește sub autoritatea casei lui Filimon. Lanțurile nu sunt doar sociale, ci și interioare: frică, lipsă de viitor și o identitate definită de altcineva.",
    bubbleOne: "Numele lui înseamnă folositor.",
    bubbleTwo: "Dar viața lui pare lipsită de libertate.",
    symbol: "chains"
  },
  {
    title: "Conflictul cu Filimon",
    text: "Tensiunea se adâncește. O ruptură, poate o datorie sau o nedreptate, transformă casa într-un loc al vinovăției. Onesim alege fuga înaintea împăcării.",
    bubbleOne: "Relația se fracturează.",
    bubbleTwo: "Fuga începe înainte de vindecare.",
    symbol: "chains"
  },
  {
    title: "Fuga în noapte",
    text: "Sub acoperirea întunericului, drumul se desprinde de Colose. Noaptea îi ascunde pașii, dar nu îi poate vindeca inima. Libertatea fără iertare devine rătăcire.",
    bubbleOne: "Noaptea ascunde trupul, nu povara.",
    bubbleTwo: "Primul pas al exilului.",
    symbol: "moon"
  },
  {
    title: "Călătoria pe mare spre Roma",
    text: "Marea Mediterană devine culoarul fugii. Valurile poartă spre Roma un om care vrea să dispară, dar providența transformă distanța în drum spre întâlnire.",
    bubbleOne: "Marea devine frontieră și chemare.",
    bubbleTwo: "Traseul se aprinde spre apus.",
    symbol: "sea"
  },
  {
    title: "Pierderea în mulțimea Romei",
    text: "Roma îl înghite prin străzi, piețe și zgomot imperial. Onesim caută anonimatul, însă în mulțime descoperă cât de singur poate fi omul fără sens.",
    bubbleOne: "Capitala promite uitare.",
    bubbleTwo: "Mulțimea nu oferă nume nou.",
    symbol: "crowd"
  },
  {
    title: "Întâlnirea providențială cu Pavel",
    text: "În mod neașteptat, fugarul ajunge lângă Pavel, apostolul aflat în lanțuri. Cel întemnițat devine liber interior, iar cel fugit începe să fie găsit.",
    bubbleOne: "Două lanțuri, două libertăți.",
    bubbleTwo: "Providența schimbă direcția hărții.",
    symbol: "cross"
  },
  {
    title: "Convertirea și botezul",
    text: "Prin Evanghelie, Onesim primește nu doar iertare, ci o identitate nouă. Botezul marchează trecerea din frică în har, din fugă în apartenență.",
    bubbleOne: "Apa devine hotar spiritual.",
    bubbleTwo: "Omul vechi rămâne în urmă.",
    symbol: "water"
  },
  {
    title: "Transformarea în fiul lui Pavel",
    text: "Pavel îl numește fiul său născut în lanțuri. Onesim nu mai este doar un sclav fugit, ci un frate, un ucenic și un om redat comunității.",
    bubbleOne: "Din rob devine fiu.",
    bubbleTwo: "Maturizarea începe prin apartenență.",
    symbol: "son"
  },
  {
    title: "Redactarea Epistolei către Filimon",
    text: "Pavel scrie o scrisoare delicată și curajoasă. Nu anulează trecutul, ci îl pune sub lumina dragostei creștine: primește-l nu ca rob, ci ca frate iubit.",
    bubbleOne: "O scrisoare deschide o casă.",
    bubbleTwo: "Cuvântul devine pod peste vină.",
    symbol: "letter"
  },
  {
    title: "Decizia radicală de a se întoarce",
    text: "Onesim acceptă drumul înapoi. Nu se întoarce ca înfrânt, ci ca om nou, pregătit să privească în față trecutul și să ceară împăcarea.",
    bubbleOne: "Întoarcerea cere curaj.",
    bubbleTwo: "Harul nu fuge de adevăr.",
    symbol: "return"
  },
  {
    title: "Momentul iertării în fața lui Filimon",
    text: "În pragul casei din Colose, istoria se oprește într-un gest decisiv. Dacă Filimon îl primește ca frate, Evanghelia devine vizibilă în carne și sânge.",
    bubbleOne: "Iertarea schimbă statutul inimii.",
    bubbleTwo: "Casa devine loc de reconciliere.",
    symbol: "hands"
  },
  {
    title: "Eliberarea oficială",
    text: "Lanțurile sociale cad. Onesim este eliberat nu doar juridic, ci și comunitar: un om restaurat, capabil să slujească liber și să fie primit fără rușine.",
    bubbleOne: "Cheia nu deschide doar o ușă.",
    bubbleTwo: "Deschide un viitor.",
    symbol: "keys"
  },
  {
    title: "Activitatea misionară",
    text: "Drumul continuă spre Efes și spre slujire. Cel care odinioară a fugit devine purtător de veste bună, iar harta maturizării se transformă în hartă a misiunii.",
    bubbleOne: "Traseul personal devine chemare publică.",
    bubbleTwo: "Harul primit devine har dus mai departe.",
    symbol: "mission"
  },
  {
    title: "Martiriul ca Episcop al Efesului",
    text: "Tradiția îl amintește pe Onesim ca episcop al Efesului și martir. Aureola finală nu șterge suferința, ci arată o viață maturizată până la mărturia supremă.",
    bubbleOne: "Efes: slujire, jertfă, cunună.",
    bubbleTwo: "Fugarul devine păstor și martor.",
    symbol: "halo"
  }
];

const route = document.getElementById("route-trail");
const routeBase = document.getElementById("route-base");
const marker = document.getElementById("marker");
const stopsGroup = document.getElementById("stops");
const card = document.getElementById("story-card");
const count = document.getElementById("scene-count");
const title = document.getElementById("scene-title");
const text = document.getElementById("scene-text");
const bubbleOne = document.getElementById("bubble-one");
const bubbleTwo = document.getElementById("bubble-two");
const mapStage = document.querySelector(".map-stage");
const scrollScenes = document.getElementById("scroll-scenes");
const medMap = document.querySelector(".med-map");
const symbols = Array.from(document.querySelectorAll(".symbol"));
const sceneTriggers = Array.from(document.querySelectorAll(".scene"));
const cinSection = document.querySelector(".cin");
const cinSlides = Array.from(document.querySelectorAll(".cin__slide[data-cin]"));
const cinBar = document.querySelector(".cin__bar");
const cinNavDots = Array.from(document.querySelectorAll(".cin__nav span"));
const mapSceneTitle = document.getElementById("map-scene-title");
const mapSceneNum = document.getElementById("map-scene-num");
const mapSceneLabel = document.getElementById("map-scene-label");
const mapProgressFill = document.getElementById("map-progress-fill");
const mapProgressDots = document.getElementById("map-progress-dots");
const progressBar = document.getElementById("site-progress-bar");
const stopProgress = [0, 0.025, 0.055, 0.095, 0.28, 0.47, 0.51, 0.545, 0.58, 0.625, 0.72, 0.835, 0.875, 0.95, 1];

let routeLength = 0;
let activeSceneIdx = -1;
let sceneTimer = 0;
let bubbleTimer = 0;
let mapTitleTimer = 0;
let isSnapping = false;
let snapTimer = 0;

/* --- CAMERA / SCROLL STATE --- */
const sceneZoom = [
  1.1, 1.2, 1.15, 1.0, 0.75,
  1.05, 1.2, 1.3, 1.15, 1.1,
  0.8, 1.05, 1.15, 0.9, 1.1
];

let mapInView = false;
let cachedSvgW = 0;
let cachedSvgH = 0;
let viewportH = window.innerHeight;
let isAnimating = false;

const JOURNEY_LEGS = [4, 10, 13];

function clamp(v, lo, hi) { return Math.min(Math.max(v, lo), hi); }

function smoothStep(t) {
  return t * t * (3 - 2 * t);
}

function formatCount(index) {
  return `${String(index + 1).padStart(2, "0")} / ${scenes.length}`;
}

function cacheSvgSize() {
  cachedSvgW = medMap.clientWidth || medMap.getBoundingClientRect().width;
  cachedSvgH = medMap.clientHeight || medMap.getBoundingClientRect().height;
  viewportH = window.innerHeight;
}

function createStops() {
  stopsGroup.innerHTML = "";
  scenes.forEach((scene, index) => {
    const point = route.getPointAtLength(routeLength * stopProgress[index]);
    const stop = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const outer = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    const inner = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    stop.classList.add("stop");
    stop.dataset.index = index;
    stop.setAttribute("transform", `translate(${point.x} ${point.y})`);
    outer.setAttribute("r", "8");
    inner.setAttribute("r", "3");
    stop.append(outer, inner);
    stopsGroup.appendChild(stop);
  });
}

function createMapProgressDots() {
  mapProgressDots.innerHTML = "";
  scenes.forEach(() => {
    const dot = document.createElement("span");
    mapProgressDots.appendChild(dot);
  });
}

function updateUIForScene(index) {
  const scene = scenes[index];
  window.clearTimeout(sceneTimer);
  window.clearTimeout(bubbleTimer);
  window.clearTimeout(mapTitleTimer);
  card.classList.add("is-changing");
  bubbleOne.classList.remove("is-visible");
  bubbleTwo.classList.remove("is-visible");
  mapSceneTitle.classList.add("is-changing");

  sceneTimer = window.setTimeout(() => {
    count.textContent = formatCount(index);
    title.textContent = scene.title;
    text.textContent = scene.text;
    bubbleOne.textContent = scene.bubbleOne;
    bubbleTwo.textContent = scene.bubbleTwo;
    mapSceneNum.textContent = String(index + 1).padStart(2, "0");
    mapSceneLabel.textContent = scene.title;

    symbols.forEach((s) => s.classList.toggle("is-active", s.dataset.symbol === scene.symbol));

    document.querySelectorAll(".stop").forEach((stop) => {
      const si = Number(stop.dataset.index);
      stop.classList.toggle("is-current", si === index);
      stop.classList.toggle("is-passed", si < index);
    });

    const progDots = mapProgressDots.querySelectorAll("span");
    progDots.forEach((dot, i) => {
      dot.classList.toggle("is-current", i === index);
      dot.classList.toggle("is-passed", i < index);
    });

    card.classList.remove("is-changing");
    mapTitleTimer = window.setTimeout(() => mapSceneTitle.classList.remove("is-changing"), 80);
    bubbleTimer = window.setTimeout(() => {
      bubbleOne.classList.add("is-visible");
      window.setTimeout(() => bubbleTwo.classList.add("is-visible"), 150);
    }, 300);
  }, 180);
}

function getScenePathT(sceneIdx) {
  return stopProgress[clamp(sceneIdx, 0, stopProgress.length - 1)];
}

function computeCamera(point, zoom) {
  if (!cachedSvgW) cacheSvgSize();
  const vpW = window.innerWidth;
  const vpH = viewportH;
  const fx = point.x / 1200;
  const fy = point.y / 720;
  return {
    x: vpW * 0.5 - fx * cachedSvgW * zoom,
    y: vpH * 0.46 - fy * cachedSvgH * zoom,
    zoom: zoom
  };
}

function applyFrame(pathT, zoom) {
  const pos = routeLength * pathT;
  const point = route.getPointAtLength(pos);
  const ahead = route.getPointAtLength(Math.min(pos + 30, routeLength));
  const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI;

  marker.setAttribute("transform", `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
  route.style.strokeDashoffset = routeLength * (1 - pathT);

  const cam = computeCamera(point, zoom);
  medMap.style.transform = `translate(${cam.x.toFixed(1)}px,${cam.y.toFixed(1)}px) scale(${cam.zoom.toFixed(3)})`;

  mapProgressFill.style.width = `${(pathT * 100).toFixed(1)}%`;
}

/* --- VIGNETTE FLASH --- */
function triggerVignetteFlash() {
  const el = document.getElementById("map-vignette");
  if (!el) return;
  el.classList.remove("is-flash");
  void el.offsetWidth;
  el.classList.add("is-flash");
}

/* --- CINEMATIC NAVIGATION --- */
const navPrev = document.getElementById("map-nav-prev");
const navNext = document.getElementById("map-nav-next");
const navStep = document.getElementById("map-nav-step");
const navLabel = navNext ? navNext.querySelector(".map-nav__label") : null;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function cinematicEase(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function updateNavState() {
  const isLast = activeSceneIdx >= scenes.length - 1;
  if (navPrev) navPrev.disabled = isAnimating || activeSceneIdx <= 0;
  if (navNext) {
    navNext.disabled = isAnimating && !isLast;
    navNext.classList.toggle("is-animating", isAnimating);
  }
  if (navLabel) navLabel.textContent = isLast ? "Spre Epilog" : "Continuă Călătoria";
  if (navStep) navStep.textContent = formatCount(activeSceneIdx);
}

async function animateToScene(targetIdx) {
  if (isAnimating) return;
  if (targetIdx < 0 || targetIdx >= scenes.length) return;
  if (targetIdx === activeSceneIdx) return;

  isAnimating = true;
  updateNavState();

  const fromIdx = activeSceneIdx;

  card.classList.add("is-changing");
  bubbleOne.classList.remove("is-visible");
  mapSceneTitle.classList.add("is-changing");
  symbols.forEach(s => s.classList.remove("is-active"));

  await sleep(250);

  const fromT = stopProgress[fromIdx];
  const toT = stopProgress[targetIdx];
  const fromZoom = sceneZoom[fromIdx];
  const toZoom = sceneZoom[targetIdx];

  const pathDist = Math.abs(toT - fromT);
  const travelDuration = Math.max(900, Math.min(2200, pathDist * 5000));
  const breatheAmount = Math.min(0.22, pathDist * 0.7);

  const startTime = performance.now();

  await new Promise(resolve => {
    function tick(now) {
      const elapsed = now - startTime;
      const rawT = Math.min(elapsed / travelDuration, 1);
      const t = cinematicEase(rawT);

      const currentPathT = fromT + (toT - fromT) * t;

      const breathe = 1 - breatheAmount * Math.sin(t * Math.PI);
      const baseZoom = fromZoom + (toZoom - fromZoom) * t;
      const currentZoom = baseZoom * breathe;

      applyFrame(currentPathT, currentZoom);

      if (rawT < 1) {
        requestAnimationFrame(tick);
      } else {
        resolve();
      }
    }
    requestAnimationFrame(tick);
  });

  activeSceneIdx = targetIdx;

  if (JOURNEY_LEGS.includes(targetIdx)) {
    triggerVignetteFlash();
  }

  updateUIForScene(targetIdx);
  mapSceneTitle.classList.add("is-visible");
  updateNavState();

  await sleep(350);
  isAnimating = false;
  updateNavState();
}

function goNext() {
  if (activeSceneIdx >= scenes.length - 1) {
    const reveal = document.getElementById("reveal-section");
    if (reveal) reveal.scrollIntoView({ behavior: "smooth" });
    return;
  }
  animateToScene(activeSceneIdx + 1);
}

function goPrev() {
  animateToScene(activeSceneIdx - 1);
}

function updatePageProgress() {
  const scrollable = Math.max(document.documentElement.scrollHeight - viewportH, 1);
  const progress = clamp(window.scrollY / scrollable, 0, 1);
  progressBar.style.transform = `scaleX(${progress})`;
}

function initialize() {
  routeLength = route.getTotalLength();
  route.style.setProperty("--route-length", routeLength);
  routeBase.style.setProperty("--route-length", routeLength);
  cacheSvgSize();
  createStops();

  activeSceneIdx = 0;
  updateUIForScene(0);
  applyFrame(getScenePathT(0), sceneZoom[0]);
  mapSceneTitle.classList.add("is-visible");
  updateNavState();

  if (navNext) navNext.addEventListener("click", goNext);
  if (navPrev) navPrev.addEventListener("click", goPrev);

  document.addEventListener("keydown", (e) => {
    if (!mapInView || isAnimating) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); goNext(); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); goPrev(); }
  });

  window.addEventListener("scroll", () => {
    requestAnimationFrame(updatePageProgress);
  }, { passive: true });

  window.addEventListener("resize", cacheSvgSize);

  const mapObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      mapInView = entry.isIntersecting;
      if (entry.isIntersecting && !mapStage.classList.contains("is-entered")) {
        mapStage.classList.add("is-entered");
      }
    });
  }, { threshold: 0.3 });
  mapObserver.observe(mapStage);
}

function initializeCinematic() {
  if (!cinSection || cinSlides.length === 0) return;

  const slideObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-active", entry.isIntersecting);

      if (entry.isIntersecting) {
        const idx = cinSlides.indexOf(entry.target);
        cinNavDots.forEach((dot, i) => dot.classList.toggle("is-active", i === idx));
      }
    });
  }, {
    threshold: 0.4,
    rootMargin: "-8% 0px -8% 0px"
  });

  cinSlides.forEach((slide) => slideObserver.observe(slide));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      cinSection.classList.toggle("in-view", entry.isIntersecting);
    });
  }, { threshold: 0.05 });

  sectionObserver.observe(cinSection);

  function updateCinProgress() {
    const rect = cinSection.getBoundingClientRect();
    const scrollable = cinSection.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const progress = clamp(-rect.top / scrollable, 0, 1);
    cinBar.style.width = `${(progress * 100).toFixed(1)}%`;
    requestAnimationFrame(updateCinProgress);
  }

  requestAnimationFrame(updateCinProgress);

  cinNavDots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      cinSlides[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    dot.style.cursor = "pointer";
  });
}

function initializeSnap() {
  if (!cinSection || cinSlides.length === 0) return;

  let lastScroll = 0;
  let scrollDirection = 1;

  window.addEventListener("scroll", () => {
    scrollDirection = window.scrollY > lastScroll ? 1 : -1;
    lastScroll = window.scrollY;

    if (isSnapping) return;

    window.clearTimeout(snapTimer);
    snapTimer = window.setTimeout(() => {
      const cinRect = cinSection.getBoundingClientRect();
      if (cinRect.top > window.innerHeight || cinRect.bottom < 0) return;

      let bestSlide = null;
      let bestDist = Infinity;

      cinSlides.forEach((slide) => {
        const r = slide.getBoundingClientRect();
        const dist = Math.abs(r.top);
        if (dist < bestDist) {
          bestDist = dist;
          bestSlide = slide;
        }
      });

      if (bestSlide && bestDist > 10 && bestDist < window.innerHeight * 0.4) {
        isSnapping = true;
        bestSlide.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => { isSnapping = false; }, 800);
      }
    }, 120);
  }, { passive: true });
}

window.addEventListener("load", () => {
  initialize();
  initializeCinematic();
  initializeSnap();
  initializeReveal();
});

sceneTriggers.forEach((trigger) => {
  trigger.setAttribute("aria-label", trigger.textContent.trim());
});

/* ============================
   TRANSFORMATION REVEAL
   ============================ */
function initializeReveal() {
  const revealSection = document.getElementById("reveal-section");
  if (!revealSection) return;

  // Floating particles
  const particleContainer = document.getElementById("reveal-particles");
  if (particleContainer) {
    for (let i = 0; i < 20; i++) {
      const p = document.createElement("i");
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDuration = `${12 + Math.random() * 18}s`;
      p.style.animationDelay = `${-Math.random() * 20}s`;
      p.style.width = `${1.5 + Math.random() * 2}px`;
      p.style.height = p.style.width;
      p.style.opacity = String(0.2 + Math.random() * 0.4);
      particleContainer.appendChild(p);
    }
  }

  // Stat counting animation
  function animateCount(el) {
    const target = parseInt(el.parentElement.dataset.count, 10);
    const suffix = el.parentElement.dataset.suffix || "";
    const duration = 2000;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current.toLocaleString("ro-RO") + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // Stats observer
  const stats = revealSection.querySelectorAll(".stat");
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("is-visible");
        const numEl = el.querySelector(".stat__number");
        if (numEl && !numEl.dataset.counted) {
          numEl.dataset.counted = "1";
          animateCount(numEl);
        }
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  stats.forEach((stat, i) => {
    stat.style.transitionDelay = `${i * 150}ms`;
    statsObserver.observe(stat);
  });

  // Timeline observer
  const timelineItems = revealSection.querySelectorAll(".timeline__item");
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        tlObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });

  timelineItems.forEach((item, i) => {
    item.style.transitionDelay = `${i * 120}ms`;
    tlObserver.observe(item);
  });

  // General reveal acts fade-in
  const acts = revealSection.querySelectorAll(".reveal__act");
  const actObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-in-view", entry.isIntersecting);
    });
  }, { threshold: 0.15 });

  acts.forEach((act) => actObserver.observe(act));

  // Flip cards click
  revealSection.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("is-flipped");
    });
  });
}
