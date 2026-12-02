// Port of src/app/components/Dashboard.tsx
(function () {
  const SLIDES = [
    {
      image: "assets/vehicles/thar.webp",
      title: "Mahindra Thar",
      subtitle: "Explore the Impossible",
      tag: "Adventure",
      tagGradient: "from-yellow-400 to-orange-400",
    },
    {
      image: "assets/vehicles/xuv700.webp",
      title: "Mahindra XUV700",
      subtitle: "Redefine the Premium SUV",
      tag: "Premium",
      tagGradient: "from-blue-400 to-indigo-500",
    },
    {
      image: "assets/vehicles/scorpio-n.jpg",
      title: "Mahindra Scorpio N",
      subtitle: "The Big Daddy of SUVs",
      tag: "Rugged",
      tagGradient: "from-emerald-400 to-teal-500",
    },
  ];

  const QUICK_LINKS = [
    {
      icon: "file-text",
      label: "SBU Survey Link",
      tint: "from-pink-500 to-rose-500",
    },
    {
      icon: "message-circle",
      label: "Customer's Feedback",
      tint: "from-blue-500 to-indigo-500",
    },
    {
      icon: "calendar",
      label: "Holiday List",
      tint: "from-green-500 to-emerald-500",
    },
    {
      icon: "award",
      label: "Employee of the Month",
      tint: "from-yellow-500 to-orange-500",
    },
  ];

  const BULLETINS = [
    {
      icon: "trending-up",
      title: "Escalation Matrix — Logistics",
      time: "2h",
      dot: "bg-emerald-500 dark:bg-emerald-400",
      chip: "text-emerald-600 dark:text-emerald-300",
    },
    {
      icon: "bell",
      title: "Escalation Matrix — SBU",
      time: "4h",
      dot: "bg-blue-500 dark:bg-blue-400",
      chip: "text-blue-600 dark:text-blue-300",
    },
    {
      icon: "alert-circle",
      title: "Q1 Performance Review Guidelines",
      time: "1d",
      dot: "bg-orange-500 dark:bg-orange-400",
      chip: "text-orange-600 dark:text-orange-300",
    },
    {
      icon: "award",
      title: "Sales Target Achievement Report",
      time: "2d",
      dot: "bg-rose-500 dark:bg-rose-400",
      chip: "text-rose-600 dark:text-rose-300",
    },
  ];

  const RECOMMENDED = [
    {
      icon: "play",
      title: "Product Training Q1 2026",
      meta: "8 min",
      tint: "from-purple-500 to-pink-500",
    },
    {
      icon: "book-open",
      title: "Sales Fundamentals — Mod 3",
      meta: "12 min",
      tint: "from-blue-500 to-indigo-500",
    },
    {
      icon: "bar-chart-2",
      title: "CRM Best Practices 2026",
      meta: "6 min",
      tint: "from-emerald-500 to-teal-500",
    },
    {
      icon: "shield-check",
      title: "Compliance & Ethics",
      meta: "9 min",
      tint: "from-amber-500 to-orange-500",
    },
  ];

  const EVENTS = [
    {
      day: "14",
      mon: "FEB",
      time: "10:00 AM",
      title: "Product Roadmap Review",
      place: "Board Room A",
      accent: "#e31837",
    },
    {
      day: "18",
      mon: "FEB",
      time: "02:00 PM",
      title: "Regional Dealer Meet",
      place: "Mumbai HQ",
      accent: "#4f46e5",
    },
    {
      day: "23",
      mon: "FEB",
      time: "06:30 PM",
      title: "Annual Recognition Gala",
      place: "Grand Hall",
      accent: "#f59e0b",
    },
  ];

  let slideIdx = 0;

  function miniStat(icon, label, value, tint) {
    return `
      <div class="relative overflow-hidden bg-white dark:bg-white/5 backdrop-blur-md rounded-xl border border-slate-200 dark:border-white/10 px-3 py-2.5">
        <div class="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br ${tint} opacity-30 blur-xl"></div>
        <div class="relative flex items-center gap-2 mb-1">
          <div class="w-5 h-5 rounded-md bg-gradient-to-br ${tint} flex items-center justify-center">
            <i data-lucide="${icon}" class="w-3 h-3 text-white"></i>
          </div>
          <span class="text-slate-500 dark:text-white/50 text-[9px] font-semibold tracking-widest uppercase">${label}</span>
        </div>
        <p class="relative text-slate-900 dark:text-white text-sm font-semibold leading-none">${value}</p>
      </div>`;
  }

  function greetingCardMarkup() {
    const hour = new Date().getHours();
    const greeting =
      hour < 12
        ? "Good morning"
        : hour < 17
          ? "Good afternoon"
          : "Good evening";
    const today = new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    return `
      <div id="tour-welcome" class="col-span-12 lg:col-span-5 relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-rose-50 to-white dark:from-slate-900 dark:via-[#1a1030] dark:to-slate-900 border border-slate-200 dark:border-transparent shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.15)] p-5 flex flex-col justify-between">
        <div class="absolute -top-16 -right-10 w-56 h-56 bg-[#e31837]/15 dark:bg-[#e31837]/25 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-20 -left-10 w-56 h-56 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div class="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]" style="background-image: linear-gradient(rgba(15,23,42,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,.35) 1px, transparent 1px); background-size: 24px 24px;"></div>

        <div class="relative">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-1 h-4 bg-[#e31837] rounded-full"></div>
            <span class="text-slate-500 dark:text-white/60 text-[10px] font-semibold tracking-[0.25em] uppercase">${today}</span>
          </div>
          <h1 class="text-slate-900 dark:text-white text-xl font-semibold leading-tight mb-1">
            ${greeting}, <span class="bg-gradient-to-r from-[#e31837] to-[#ff6b6b] dark:from-[#ff6b6b] dark:to-amber-300 bg-clip-text text-transparent">Mahesh</span>
          </h1>
          <div class="flex items-center justify-between gap-3">
            <p class="text-slate-500 dark:text-white/60 text-[11px]">Here's what's happening in your workspace today.</p>
            <button id="dashboard-tour-trigger" type="button" class="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[#e31837]/25 bg-white/80 dark:bg-white/[0.06] px-2.5 py-1.5 text-[10px] font-semibold text-[#c51b32] dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors shadow-sm">
              <i data-lucide="play-circle" class="w-3.5 h-3.5"></i> Take a tour
            </button>
          </div>
        </div>

        <div class="relative grid grid-cols-3 gap-2">
          ${miniStat("flame", "Streak", "12d", "from-orange-500 to-rose-500")}
          ${miniStat("trophy", "Rank", "Gold", "from-amber-400 to-yellow-500")}
          ${miniStat("sparkles", "XP", "4,820", "from-fuchsia-500 to-pink-500")}
        </div>
      </div>`;
  }

  function slideshowMarkup() {
    const slide = SLIDES[slideIdx];
    return `
      <div id="tour-featured" class="col-span-12 lg:col-span-7 relative overflow-hidden rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.10)] group cursor-pointer">
        <img src="${slide.image}" alt="${slide.title}" class="absolute inset-0 w-full h-full object-cover transition-opacity duration-500" />
        <div class="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/50 to-transparent"></div>

        <div class="relative h-full p-5 flex flex-col justify-between">
          <div class="flex items-start justify-between">
            <span class="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
              <span class="p-0.5 bg-gradient-to-br from-[#e31837] to-[#ff6b6b] rounded">
                <i data-lucide="trending-up" class="w-2.5 h-2.5 text-white"></i>
              </span>
              <span class="text-white text-[10px] font-semibold tracking-[0.15em] uppercase">Mahindra Auto</span>
            </span>
            <div class="flex items-center gap-1.5">
              <span class="bg-gradient-to-r ${slide.tagGradient} text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-lg">${slide.tag}</span>
              <span class="bg-black/30 backdrop-blur-sm text-white/80 text-[10px] font-mono px-2 py-1 rounded-full border border-white/10">${slideIdx + 1} / ${SLIDES.length}</span>
            </div>
          </div>

          <div class="max-w-md">
            <div class="flex items-center gap-1.5 mb-1">
              <i data-lucide="sparkles" class="w-3 h-3 text-yellow-400"></i>
              <span class="text-yellow-300 text-[9px] font-semibold tracking-[0.2em] uppercase">Featured Vehicle</span>
            </div>
            <h2 class="text-white font-semibold text-xl leading-tight mb-1 drop-shadow-md">${slide.title}</h2>
            <p class="text-white/80 text-xs mb-3">${slide.subtitle}</p>
            <span class="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-white/20">
              <i data-lucide="arrow-up-right" class="w-3 h-3"></i> Explore Now
            </span>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex gap-1.5">
              ${SLIDES.map((_, i) => `<button data-slide-dot="${i}" class="rounded-full transition-all ${i === slideIdx ? "w-6 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/40 hover:bg-white/60"}"></button>`).join("")}
            </div>
            <div class="flex gap-1.5">
              <button id="slide-prev" class="w-7 h-7 bg-white/10 hover:bg-white/25 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20">
                <i data-lucide="chevron-left" class="w-3.5 h-3.5 text-white"></i>
              </button>
              <button id="slide-next" class="w-7 h-7 bg-white/10 hover:bg-white/25 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20">
                <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-white"></i>
              </button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function quickLinksCardMarkup() {
    return `
      <div id="tour-quick-links" class="relative bg-white dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)] border border-slate-200 dark:border-white/10 flex flex-col overflow-hidden flex-1 min-h-0">
        <div class="absolute -top-10 -right-8 w-36 h-36 bg-rose-500/15 dark:bg-rose-500/25 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-8 -left-8 w-32 h-32 bg-pink-500/10 dark:bg-pink-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative flex items-center gap-2.5 px-3.5 pt-3 pb-2 flex-shrink-0">
          <i data-lucide="link" class="w-3.5 h-3.5 text-rose-500 dark:text-rose-300"></i>
          <span class="text-[10px] font-semibold uppercase tracking-widest text-rose-500 dark:text-rose-300">Quick Links</span>
          <a href="#" class="ml-auto text-[11px] font-medium text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white transition-colors inline-flex items-center gap-0.5">
            All <i data-lucide="arrow-up-right" class="w-3 h-3"></i>
          </a>
        </div>

        <div class="relative flex-1 min-h-0 px-3 pb-3 grid grid-cols-2 gap-1.5">
          ${QUICK_LINKS.map(
            (link) => `
            <button class="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-rose-500/40 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:border-white/5 dark:hover:border-rose-500/30 transition-all text-left group">
              <div class="w-7 h-7 rounded-md bg-gradient-to-br ${link.tint} flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform">
                <i data-lucide="${link.icon}" class="w-3.5 h-3.5 text-white"></i>
              </div>
              <span class="flex-1 min-w-0 text-[11px] font-medium text-slate-800 dark:text-white truncate group-hover:text-rose-600 dark:group-hover:text-rose-200 transition-colors">${link.label}</span>
            </button>`,
          ).join("")}
        </div>
      </div>`;
  }

  function sbuBulletineCardMarkup() {
    return `
      <div class="col-span-12 md:col-span-6 lg:col-span-4 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-transparent shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.15)] flex flex-col bg-gradient-to-br from-white via-indigo-50/40 to-white dark:from-slate-900 dark:via-slate-900 dark:to-[#1a0f2e]">
        <div class="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute bottom-0 left-0 w-40 h-40 bg-[#e31837]/10 dark:bg-[#e31837]/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative flex items-center gap-2.5 px-4 pt-4 pb-3 flex-shrink-0">
          <i data-lucide="bell" class="w-3.5 h-3.5 text-rose-500 dark:text-rose-300"></i>
          <span class="text-[10px] font-semibold uppercase tracking-widest text-rose-500 dark:text-rose-300">SBU Bulletine</span>
          <a href="#" class="ml-auto text-[11px] font-medium text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white transition-colors inline-flex items-center gap-0.5">
            All <i data-lucide="arrow-up-right" class="w-3 h-3"></i>
          </a>
        </div>

        <div class="relative flex-1 min-h-0 px-3 pb-3 flex flex-col gap-2 overflow-hidden">
          ${BULLETINS.map(
            (b) => `
            <div class="relative flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-[#e31837]/40 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:border-white/5 dark:hover:border-[#e31837]/30 transition-all cursor-pointer group flex-1">
              <div class="relative flex-shrink-0">
                <i data-lucide="${b.icon}" class="w-4 h-4 ${b.chip}"></i>
                <span class="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full ${b.dot}"></span>
              </div>
              <p class="flex-1 text-xs font-medium text-slate-800 dark:text-white/85 truncate group-hover:text-slate-900 dark:group-hover:text-white transition-colors">${b.title}</p>
              <span class="text-[10px] text-slate-400 dark:text-white/40 font-mono flex-shrink-0">${b.time}</span>
            </div>`,
          ).join("")}
        </div>
      </div>`;
  }

  function recommendedCardMarkup() {
    return `
      <div class="col-span-12 md:col-span-6 lg:col-span-4 relative bg-white dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)] border border-slate-200 dark:border-white/10 flex flex-col overflow-hidden">
        <div class="absolute -top-16 -right-12 w-44 h-44 bg-emerald-500/15 dark:bg-emerald-500/25 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-16 -left-16 w-40 h-40 bg-teal-500/10 dark:bg-teal-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative flex items-center gap-2.5 px-4 pt-4 pb-3 flex-shrink-0">
          <i data-lucide="book-open" class="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-300"></i>
          <span class="text-[10px] font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-300">Recommended for You</span>
          <span class="ml-auto inline-flex items-center gap-1 bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30 text-[9px] font-semibold tracking-wider px-2 py-0.5 rounded-full">
            <span class="w-1 h-1 rounded-full bg-rose-500 dark:bg-rose-400 animate-pulse"></span> LIVE
          </span>
        </div>

        <div class="relative flex-1 min-h-0 px-3 pb-3 flex flex-col gap-2">
          ${RECOMMENDED.map(
            (r) => `
            <button class="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-emerald-500/40 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:border-white/5 dark:hover:border-emerald-500/30 transition-all text-left group flex-1">
              <div class="w-9 h-9 rounded-lg bg-gradient-to-br ${r.tint} flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform">
                <i data-lucide="${r.icon}" class="w-4 h-4 text-white"></i>
              </div>
              <p class="flex-1 text-xs font-medium text-slate-800 dark:text-white/85 truncate group-hover:text-slate-900 dark:group-hover:text-white transition-colors">${r.title}</p>
              <span class="text-[10px] text-slate-400 dark:text-white/40 font-mono flex-shrink-0">${r.meta}</span>
            </button>`,
          ).join("")}
        </div>
      </div>`;
  }

  function eventsCardMarkup() {
    return `
      <div class="relative bg-white dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)] border border-slate-200 dark:border-white/10 flex flex-col overflow-hidden flex-1 min-h-0">
        <div class="absolute -bottom-10 -left-8 w-36 h-36 bg-violet-500/15 dark:bg-violet-500/25 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -top-10 -right-8 w-32 h-32 bg-fuchsia-500/10 dark:bg-fuchsia-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div class="relative flex items-center gap-2.5 px-3.5 pt-3 pb-2 flex-shrink-0">
          <i data-lucide="calendar" class="w-3.5 h-3.5 text-violet-600 dark:text-violet-300"></i>
          <span class="text-[10px] font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-300">Upcoming</span>
          <span class="text-[11px] text-slate-400 dark:text-white/40">· ${EVENTS.length} events</span>
          <a href="#" class="ml-auto text-[11px] font-medium text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white transition-colors inline-flex items-center gap-0.5">
            All <i data-lucide="arrow-up-right" class="w-3 h-3"></i>
          </a>
        </div>

        <div class="flex-1 min-h-0 px-3 pb-3 flex flex-col gap-1.5 relative">
          ${EVENTS.slice(0, 3)
            .map(
              (e) => `
            <div class="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-violet-500/40 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:border-white/5 dark:hover:border-violet-500/30 transition-all cursor-pointer group flex-1 min-h-0">
              <div class="w-8 h-8 rounded-lg flex flex-col items-center justify-center flex-shrink-0 shadow-md ring-1 ring-white/10" style="background: linear-gradient(135deg, ${e.accent}, ${e.accent}cc)">
                <span class="text-white text-[11px] font-semibold leading-none">${e.day}</span>
                <span class="text-white/85 text-[7px] tracking-widest mt-0.5 font-medium">${e.mon}</span>
              </div>
              <p class="flex-1 min-w-0 text-xs font-medium text-slate-800 dark:text-white/85 truncate group-hover:text-slate-900 dark:group-hover:text-white transition-colors">${e.title}</p>
              <span class="text-[10px] text-slate-400 dark:text-white/40 font-mono flex-shrink-0">${e.time}</span>
            </div>`,
            )
            .join("")}
        </div>
      </div>`;
  }

  // Guided dashboard tour — lightweight, dependency-free and responsive.
  const TOUR_KEY = "mdarpan-dashboard-tour-completed";
  const TOUR_STEPS = [
    {
      target: "#tour-welcome",
      title: "Welcome to your dashboard",
      description:
        "Your daily overview starts here. Check the date, greeting and personal progress at a glance.",
      placement: "bottom",
    },
    {
      target: "#tour-featured",
      title: "Discover what’s featured",
      description:
        "Explore highlighted Mahindra vehicles and move between featured stories using the arrows or dots.",
      placement: "bottom",
    },
    {
      target: "#tour-quick-links",
      title: "Your quick links",
      description:
        "Jump directly to frequently used resources such as surveys, feedback, holidays and recognition.",
      placement: "left",
    },
    {
      target: "#tour-workspace",
      title: "Stay informed and keep learning",
      description:
        "Find recommended learning, SBU bulletins and upcoming events together in one workspace.",
      placement: "top",
    },
  ];

  let tourIndex = 0;
  let tourOverlay = null;
  let tourAutoScheduled = false;
  let tourResizeHandler = null;

  function ensureTourStyles() {
    if (document.getElementById("mdarpan-tour-styles")) return;
    const style = document.createElement("style");
    style.id = "mdarpan-tour-styles";
    style.textContent = `
      .md-tour-overlay{position:fixed;inset:0;z-index:9998;background:transparent;cursor:default}
      .md-tour-spotlight{position:fixed;z-index:9999;border-radius:18px;pointer-events:none;box-shadow:0 0 0 9999px rgba(12,15,25,.62),0 0 0 3px rgba(255,255,255,.96),0 0 0 6px rgba(227,24,55,.82),0 12px 42px rgba(0,0,0,.28);transition:all .24s cubic-bezier(.2,.8,.2,1)}
      .md-tour-card{position:fixed;z-index:10000;width:min(360px,calc(100vw - 28px));background:#fff;color:#111827;border:1px solid rgba(255,255,255,.75);border-radius:16px;box-shadow:0 22px 65px rgba(0,0,0,.3);overflow:hidden;animation:mdTourIn .2s ease-out}
      .dark .md-tour-card{background:#171323;color:#f8fafc;border-color:rgba(255,255,255,.12)}
      .md-tour-card:before{content:"";display:block;height:4px;background:linear-gradient(90deg,#e31837,#ff7b83,#f59e0b)}
      .md-tour-top{display:flex;align-items:center;justify-content:space-between;padding:16px 18px 0}
      .md-tour-kicker{font-size:10px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#e31837}
      .dark .md-tour-kicker{color:#ff8a98}
      .md-tour-close{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;color:#64748b;background:#f1f5f9;font-size:20px;line-height:1}
      .dark .md-tour-close{background:rgba(255,255,255,.08);color:#cbd5e1}
      .md-tour-body{padding:10px 18px 16px}
      .md-tour-title{font-size:19px;font-weight:750;line-height:1.25;margin:0 0 7px}
      .md-tour-desc{font-size:13px;line-height:1.55;color:#64748b;margin:0}
      .dark .md-tour-desc{color:#c4bdcf}
      .md-tour-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:#f8fafc;border-top:1px solid #e5e7eb}
      .dark .md-tour-footer{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.09)}
      .md-tour-count{font-size:12px;font-weight:800;color:#111827;white-space:nowrap}
      .dark .md-tour-count{color:#f8fafc}
      .md-tour-progress{display:flex;gap:4px;margin-top:7px}
      .md-tour-progress span{width:20px;height:3px;border-radius:8px;background:#d1d5db}
      .md-tour-progress span.active{background:#e31837}
      .md-tour-actions{display:flex;align-items:center;gap:8px}
      .md-tour-skip{font-size:12px;font-weight:650;color:#64748b;padding:8px 5px}
      .dark .md-tour-skip{color:#c4bdcf}
      .md-tour-next{font-size:12px;font-weight:750;color:#fff;background:#111827;border-radius:8px;padding:9px 15px;min-width:76px;transition:transform .15s,background .15s}
      .md-tour-next:hover{background:#e31837;transform:translateY(-1px)}
      @keyframes mdTourIn{from{opacity:0;transform:translateY(7px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
      @media(max-width:640px){.md-tour-card{width:calc(100vw - 24px)}.md-tour-title{font-size:17px}.md-tour-footer{padding:11px 14px}.md-tour-body{padding:9px 14px 14px}.md-tour-top{padding:14px 14px 0}}
      @media(prefers-reduced-motion:reduce){.md-tour-spotlight,.md-tour-card{transition:none;animation:none}}
    `;
    document.head.appendChild(style);
  }

  function tourElements() {
    return {
      overlay: tourOverlay && tourOverlay.querySelector(".md-tour-overlay"),
      spotlight: tourOverlay && tourOverlay.querySelector(".md-tour-spotlight"),
      card: tourOverlay && tourOverlay.querySelector(".md-tour-card"),
    };
  }

  function closeTour(markComplete) {
    if (tourOverlay) tourOverlay.remove();
    tourOverlay = null;
    if (tourResizeHandler) {
      window.removeEventListener("resize", tourResizeHandler);
      window.removeEventListener("scroll", tourResizeHandler, true);
      tourResizeHandler = null;
    }
    if (markComplete) window.MDarpanStorage.set(TOUR_KEY, "true");
    document.body.classList.remove("md-tour-active");
  }

  function positionTour() {
    if (!tourOverlay) return;
    const step = TOUR_STEPS[tourIndex];
    const target = document.querySelector(step.target);
    const { spotlight, card } = tourElements();
    if (!target || !spotlight || !card) return;
    const rect = target.getBoundingClientRect();
    const pad = 7;
    spotlight.style.left = `${Math.max(6, rect.left - pad)}px`;
    spotlight.style.top = `${Math.max(6, rect.top - pad)}px`;
    spotlight.style.width = `${Math.min(window.innerWidth - 12, rect.width + pad * 2)}px`;
    spotlight.style.height = `${Math.min(window.innerHeight - 12, rect.height + pad * 2)}px`;

    const cardRect = card.getBoundingClientRect();
    const gap = 16;
    let left = Math.min(
      window.innerWidth - cardRect.width - 12,
      Math.max(12, rect.left),
    );
    let top;
    const preferred = step.placement;
    if (
      preferred === "top" ||
      (preferred === "bottom" &&
        rect.bottom + gap + cardRect.height > window.innerHeight - 12)
    ) {
      top = rect.top - cardRect.height - gap;
      if (top < 12)
        top = Math.min(
          window.innerHeight - cardRect.height - 12,
          rect.bottom + gap,
        );
    } else if (preferred === "left" && rect.left - cardRect.width - gap >= 12) {
      left = rect.left - cardRect.width - gap;
      top = Math.max(
        12,
        Math.min(window.innerHeight - cardRect.height - 12, rect.top),
      );
    } else {
      top = rect.bottom + gap;
      if (top + cardRect.height > window.innerHeight - 12)
        top = Math.max(12, rect.top - cardRect.height - gap);
    }
    left = Math.max(
      12,
      Math.min(window.innerWidth - cardRect.width - 12, left),
    );
    top = Math.max(
      12,
      Math.min(window.innerHeight - cardRect.height - 12, top),
    );
    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
  }

  function renderTourStep() {
    if (!tourOverlay) return;
    const step = TOUR_STEPS[tourIndex];
    const target = document.querySelector(step.target);
    if (!target) {
      closeTour(false);
      return;
    }
    target.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
    const { card } = tourElements();
    card.innerHTML = `
      <div class="md-tour-top">
        <span class="md-tour-kicker">MDARPAN • QUICK TOUR</span>
        <button type="button" class="md-tour-close" aria-label="Close tutorial">×</button>
      </div>
      <div class="md-tour-body">
        <h3 class="md-tour-title">${step.title}</h3>
        <p class="md-tour-desc">${step.description}</p>
        <div class="md-tour-progress">${TOUR_STEPS.map((_, i) => `<span class="${i <= tourIndex ? "active" : ""}"></span>`).join("")}</div>
      </div>
      <div class="md-tour-footer">
        <span class="md-tour-count">${tourIndex + 1} / ${TOUR_STEPS.length}</span>
        <div class="md-tour-actions">
          ${tourIndex > 0 ? '<button type="button" class="md-tour-skip" data-tour-prev>Back</button>' : '<button type="button" class="md-tour-skip" data-tour-skip>Skip</button>'}
          <button type="button" class="md-tour-next" data-tour-next>${tourIndex === TOUR_STEPS.length - 1 ? "Finish" : "Next"} <span aria-hidden="true">→</span></button>
        </div>
      </div>`;
    card
      .querySelector(".md-tour-close")
      .addEventListener("click", () => closeTour(true));
    card.querySelector("[data-tour-next]").addEventListener("click", () => {
      if (tourIndex === TOUR_STEPS.length - 1) closeTour(true);
      else {
        tourIndex += 1;
        renderTourStep();
      }
    });
    const prev = card.querySelector("[data-tour-prev]");
    if (prev)
      prev.addEventListener("click", () => {
        tourIndex = Math.max(0, tourIndex - 1);
        renderTourStep();
      });
    const skip = card.querySelector("[data-tour-skip]");
    if (skip) skip.addEventListener("click", () => closeTour(true));
    requestAnimationFrame(positionTour);
  }

  function startTour() {
    if (tourOverlay) closeTour(false);
    ensureTourStyles();
    tourIndex = 0;
    tourOverlay = document.createElement("div");
    tourOverlay.id = "mdarpan-dashboard-tour";
    tourOverlay.innerHTML = `
      <div class="md-tour-overlay"></div>
      <div class="md-tour-spotlight"></div>
      <section class="md-tour-card" role="dialog" aria-modal="true" aria-live="polite" aria-label="Dashboard guided tour"></section>`;
    document.body.appendChild(tourOverlay);
    document.body.classList.add("md-tour-active");
    tourOverlay
      .querySelector(".md-tour-overlay")
      .addEventListener("click", () => closeTour(true));
    tourResizeHandler = () => requestAnimationFrame(positionTour);
    window.addEventListener("resize", tourResizeHandler);
    window.addEventListener("scroll", tourResizeHandler, true);
    renderTourStep();
  }

  function render() {
    const mount = document.getElementById("page-content");
    if (!mount) return;
    mount.innerHTML = `
      <div class="flex-1 flex flex-col gap-3 min-h-0">
        <section class="grid grid-cols-12 gap-3 flex-shrink-0" style="height:208px">
          ${greetingCardMarkup()}
          ${slideshowMarkup()}
        </section>
        <section id="tour-workspace" class="grid grid-cols-12 gap-3 flex-1 min-h-0">
          ${recommendedCardMarkup()}
          ${sbuBulletineCardMarkup()}
          <div class="col-span-12 lg:col-span-4 flex flex-col gap-3 min-h-0">
            ${quickLinksCardMarkup()}
            ${eventsCardMarkup()}
          </div>
        </section>
      </div>`;

    if (window.lucide) window.lucide.createIcons();

    document.querySelectorAll("[data-slide-dot]").forEach((el) => {
      el.addEventListener("click", () => {
        slideIdx = Number(el.getAttribute("data-slide-dot"));
        render();
      });
    });
    const prev = document.getElementById("slide-prev");
    const next = document.getElementById("slide-next");
    if (prev)
      prev.addEventListener("click", () => {
        slideIdx = (slideIdx - 1 + SLIDES.length) % SLIDES.length;
        render();
      });
    if (next)
      next.addEventListener("click", () => {
        slideIdx = (slideIdx + 1) % SLIDES.length;
        render();
      });

    const tourTrigger = document.getElementById("dashboard-tour-trigger");
    if (tourTrigger) tourTrigger.addEventListener("click", startTour);

    // Show the guided tour once on the first visit; users can replay it any time.
    if (window.MDarpanStorage.get(TOUR_KEY) !== "true" && !tourAutoScheduled) {
      tourAutoScheduled = true;
      window.setTimeout(startTour, 650);
    }
  }

  window.MDarpanDashboard = { mount: render };
  window.MDarpanPage = { mount: render };
})();
