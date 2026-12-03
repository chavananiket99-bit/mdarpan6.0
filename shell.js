// Port of Sidebar.tsx + TopBar.tsx + the footer/shell markup from App.tsx
(function () {
  const SIDEBAR_COLLAPSED_KEY = "mdarpan-sidebar-collapsed";

  const MENU_ITEMS = [
    { icon: "layout-dashboard", label: "Dashboard", href: "dashboard.html" },
    { icon: "bar-chart-3", label: "Analytics", href: "dashboard.html" },
    { icon: "file-text", label: "CRM", href: "crm.html" },
    { icon: "graduation-cap", label: "Masters", href: "dashboard.html" },
    { icon: "message-square", label: "Feedback", href: "dashboard.html" },
    { icon: "headphones", label: "Customer Care", href: "customer-care.html" },
    { icon: "shield", label: "Insurance", href: "dashboard.html" },
    { icon: "truck", label: "Logistics", href: "dashboard.html" },
    { icon: "calendar", label: "Calendar", href: "dashboard.html" },
    { icon: "phone", label: "Quick Dial", href: "dashboard.html" },
  ];

  function getSidebarOpen() {
    return window.MDarpanStorage.get(SIDEBAR_COLLAPSED_KEY) !== "true";
  }

  function setSidebarOpen(open) {
    window.MDarpanStorage.set(SIDEBAR_COLLAPSED_KEY, open ? "false" : "true");
  }

  function navItemMarkup(item, activePage, isOpen, index) {
    const active = activePage === item.label;
    const base =
      "w-full flex items-center gap-2.5 px-3 py-3 rounded-xl transition-[background,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] relative overflow-hidden group hover:translate-x-1.5";
    const cls = active
      ? `${base} bg-gradient-to-r from-[#e31837] via-[#ff4757] to-[#ff6b6b] text-white shadow-lg shadow-red-500/30`
      : `${base} text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-white/70 dark:hover:text-white dark:hover:bg-white/10`;

    return `
      <div class="sidebar-nav-item" data-index="${index}" data-label="${item.label}">
        <a href="${item.href}" class="${cls}">
          <div class="absolute inset-0 bg-gradient-to-r from-rose-500/0 via-pink-500/0 to-red-500/0 group-hover:from-rose-500/10 group-hover:via-pink-500/10 group-hover:to-red-500/10 dark:group-hover:from-purple-500/10 dark:group-hover:via-pink-500/10 dark:group-hover:to-red-500/10 transition-opacity duration-500 ${active ? "opacity-0" : "opacity-100"}"></div>
          <i data-lucide="${item.icon}" class="w-5 h-5 flex-shrink-0 relative z-10 transition-[color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 ${active ? "text-white" : "text-slate-500 dark:text-white/80"}"></i>
          <span class="text-sm font-medium relative z-10 whitespace-nowrap transition-[opacity,transform,max-width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${isOpen ? "opacity-100 translate-x-0 max-w-[160px]" : "opacity-0 -translate-x-2 max-w-0"}">${item.label}</span>
          <div class="absolute right-3 w-2 h-2 bg-white rounded-full shadow-lg transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${active && isOpen ? "opacity-100 scale-100" : "opacity-0 scale-50"}"></div>
        </a>
        ${
          !isOpen
            ? `<div class="sidebar-tooltip hidden fixed left-[72px] bg-white text-slate-900 border-slate-200 dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 dark:text-white dark:border-white/10 px-4 py-2.5 rounded-xl shadow-2xl border text-sm font-medium whitespace-nowrap z-50" style="top:${70 + index * 44}px">
          ${item.label}
          <div class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1.5 w-3 h-3 bg-white dark:bg-gray-900 rotate-45 border-l border-b border-slate-200 dark:border-white/10"></div>
        </div>`
            : ""
        }
      </div>`;
  }

  function sidebarMarkup(activePage, isOpen) {
    return `
      <button id="sidebar-toggle-btn" style="left:${isOpen ? "200px" : "56px"}" class="fixed top-[18px] flex items-center justify-center w-6 h-6 bg-gradient-to-br from-[#e31837] via-[#ff4757] to-[#ff6b6b] hover:from-[#c11530] hover:via-[#e31837] hover:to-[#ff4757] rounded-xl shadow-xl shadow-red-500/30 transition-[left,transform,background] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex-shrink-0 z-[400] hidden lg:flex hover:scale-110 active:scale-95">
        <i data-lucide="chevron-left" class="w-3.5 h-3.5 text-white transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "rotate-0" : "rotate-180"}"></i>
      </button>

      <aside id="sidebar-aside" class="fixed left-0 top-0 bottom-0 bg-gradient-to-b from-white via-slate-50 to-white dark:from-[#0f0819] dark:via-[#0a0714] dark:to-[#0f0819] text-slate-900 dark:text-white z-[50] hidden lg:block overflow-y-auto border-r border-slate-200 dark:border-white/5 shadow-2xl sidebar-scroll transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style="width:${isOpen ? "216px" : "64px"};scrollbar-width:none;-ms-overflow-style:none">
        <div class="absolute inset-0 bg-gradient-to-br from-rose-50/60 via-transparent to-indigo-50/60 dark:from-purple-900/10 dark:to-pink-900/10 pointer-events-none"></div>
        <div class="absolute inset-0 opacity-5 pointer-events-none">
          <div class="absolute top-0 left-0 w-full h-full" style="background-image: radial-gradient(circle at 20% 50%, rgba(227, 24, 55, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.2) 0%, transparent 50%);"></div>
        </div>

        <div class="flex flex-col h-full overflow-visible relative z-10">
          <div class="p-4 border-b border-slate-200 dark:border-white/10 backdrop-blur-sm relative h-[53px] flex items-center">
            <img src="assets/branding/mahindra-logo.svg" alt="Mahindra Rise" draggable="false" class="h-5 w-auto object-contain dark:brightness-110 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"}" />
            <img src="assets/branding/mahindra-m.svg" alt="Mahindra" draggable="false" class="absolute left-1/2 -translate-x-1/2 h-[19px] w-auto object-contain dark:brightness-110 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "opacity-0 scale-75 pointer-events-none" : "opacity-100 scale-100"}" />
          </div>

          <nav class="flex-1 py-3 px-2 overflow-y-auto space-y-1 sidebar-scroll" style="scrollbar-width:none;-ms-overflow-style:none">
            ${MENU_ITEMS.map((item, i) => navItemMarkup(item, activePage, isOpen, i)).join("")}
          </nav>

          <div class="h-24 bg-gradient-to-t from-[#e31837]/10 via-rose-500/5 to-transparent dark:via-purple-500/5 pointer-events-none"></div>
        </div>
      </aside>

      <div class="lg:hidden fixed bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-gray-50 dark:from-[#0a0714] dark:via-[#0f0819] dark:to-[#0a0714] border-t border-gray-200 dark:border-white/5 z-40 backdrop-blur-xl shadow-2xl">
        <div class="grid grid-cols-5 gap-1 p-3">
          ${MENU_ITEMS.slice(0, 5)
            .map((item) => {
              const active = activePage === item.label;
              return `<a href="${item.href}" class="flex flex-col items-center gap-1.5 p-2.5 rounded-xl transition-all active:scale-95 ${
                active
                  ? "bg-gradient-to-br from-[#e31837] to-[#ff6b6b] text-white shadow-lg shadow-red-300/50"
                  : "text-gray-600 hover:bg-gray-100 dark:text-white/70 dark:hover:bg-white/10"
              }">
              <i data-lucide="${item.icon}" class="w-5 h-5 transition-transform ${active ? "scale-110" : ""}"></i>
              <span class="text-[10px] font-medium">${item.label}</span>
            </a>`;
            })
            .join("")}
        </div>
      </div>`;
  }

  function notificationsMarkup() {
    const items = [
      {
        title: "New SBU Bulletin Posted",
        desc: "Escalation Matrix - Logistics has been updated",
        time: "10 minutes ago",
      },
      {
        title: "Task Reminder",
        desc: "Complete Q1 Performance Review by tomorrow",
        time: "2 hours ago",
      },
      {
        title: "System Update",
        desc: "MDARPAN 6.0 will undergo maintenance tonight at 11 PM",
        time: "5 hours ago",
      },
    ];
    return `
      <div id="notifications-panel" class="hidden absolute right-0 top-full mt-3 w-96 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-slate-200 dark:border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.6)] rounded-3xl overflow-hidden z-50">
        <div class="absolute -top-16 -right-12 w-44 h-44 bg-[#e31837]/15 dark:bg-[#e31837]/25 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-16 -left-12 w-44 h-44 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative p-5 border-b border-slate-200 dark:border-white/10 bg-gradient-to-r from-slate-50 dark:from-white/[0.03] to-transparent flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="p-2 bg-gradient-to-br from-[#e31837] to-[#ff6b6b] rounded-xl shadow-lg shadow-red-500/30 ring-1 ring-white/10">
              <i data-lucide="bell" class="w-4 h-4 text-white"></i>
            </div>
            <div>
              <p class="text-sm font-semibold text-slate-900 dark:text-white">Notifications</p>
              <p class="text-[10px] text-slate-500 dark:text-white/50 mt-0.5">Latest updates</p>
            </div>
          </div>
          <span class="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30 px-2.5 py-1 rounded-full">
            <span class="w-1.5 h-1.5 rounded-full bg-rose-500 dark:bg-rose-400 animate-pulse"></span>
            3 New
          </span>
        </div>

        <div class="relative max-h-96 overflow-y-auto">
          ${items
            .map(
              (n) => `
            <button class="notif-item w-full text-left px-5 py-4 hover:bg-slate-50 dark:hover:bg-white/[0.04] transition-all border-b border-slate-100 dark:border-white/5 last:border-b-0 group">
              <div class="flex gap-3 items-start">
                <div class="w-2 h-2 bg-gradient-to-br from-[#e31837] to-[#ff6b6b] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform shadow-lg shadow-red-500/50"></div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-slate-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-200 transition-colors">${n.title}</p>
                  <p class="text-xs text-slate-600 dark:text-white/60 mt-1 leading-relaxed">${n.desc}</p>
                  <p class="text-[11px] text-slate-400 dark:text-white/40 mt-1.5 font-mono">${n.time}</p>
                </div>
              </div>
            </button>`,
            )
            .join("")}
        </div>

        <div class="relative p-4 border-t border-slate-200 dark:border-white/10 bg-gradient-to-r from-slate-50 dark:from-white/[0.03] to-transparent">
          <button id="notif-view-all-btn" class="w-full text-center text-sm font-semibold bg-gradient-to-r from-[#e31837] to-[#ff6b6b] dark:from-[#ff6b6b] dark:to-amber-300 bg-clip-text text-transparent hover:opacity-80 py-1.5 transition-opacity">
            View All Notifications →
          </button>
        </div>
      </div>`;
  }

  function userMenuMarkup() {
    return `
      <div id="user-menu-panel" class="hidden absolute right-0 top-full mt-3 w-72 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-slate-200 dark:border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.6)] rounded-3xl overflow-hidden z-50">
        <div class="absolute -top-16 -right-12 w-44 h-44 bg-[#e31837]/15 dark:bg-[#e31837]/25 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-20 -left-12 w-44 h-44 bg-violet-500/10 dark:bg-violet-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative p-5 border-b border-slate-200 dark:border-white/10 bg-gradient-to-r from-slate-50 dark:from-white/[0.03] to-transparent">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 bg-gradient-to-br from-[#e31837] via-[#ff4757] to-[#ff6b6b] rounded-2xl flex items-center justify-center shadow-xl shadow-red-500/30 ring-1 ring-white/10">
              <span class="text-white text-lg font-semibold">M</span>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-slate-900 dark:text-white">MAHESH</p>
              <p class="text-[11px] text-slate-500 dark:text-white/50 mt-0.5 font-mono truncate">mahesh@mahindra.com</p>
              <span class="inline-flex items-center gap-1.5 mt-2 px-2 py-0.5 bg-violet-500/10 dark:bg-violet-500/15 border border-violet-500/30 rounded-full text-[10px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                <span class="w-1.5 h-1.5 bg-violet-500 dark:bg-violet-400 rounded-full animate-pulse"></span>
                Admin
              </span>
            </div>
          </div>
        </div>

        <div class="relative py-2">
          <button class="user-menu-item w-full text-left px-5 py-2.5 text-sm text-slate-600 dark:text-white/70 hover:bg-slate-50 dark:hover:bg-white/[0.04] hover:text-slate-900 dark:hover:text-white transition-all flex items-center gap-3 group">
            <div class="w-8 h-8 rounded-lg bg-slate-100 border-slate-200 dark:bg-white/5 dark:border-white/10 border group-hover:bg-gradient-to-br group-hover:from-[#e31837] group-hover:to-[#ff6b6b] group-hover:border-transparent flex items-center justify-center transition-all">
              <i data-lucide="user-circle" class="w-4 h-4 text-slate-500 dark:text-white/60 group-hover:text-white transition-colors"></i>
            </div>
            <span class="font-medium">Profile</span>
          </button>
          <button class="user-menu-item w-full text-left px-5 py-2.5 text-sm text-slate-600 dark:text-white/70 hover:bg-slate-50 dark:hover:bg-white/[0.04] hover:text-slate-900 dark:hover:text-white transition-all flex items-center gap-3 group">
            <div class="w-8 h-8 rounded-lg bg-slate-100 border-slate-200 dark:bg-white/5 dark:border-white/10 border group-hover:bg-gradient-to-br group-hover:from-[#e31837] group-hover:to-[#ff6b6b] group-hover:border-transparent flex items-center justify-center transition-all">
              <i data-lucide="settings" class="w-4 h-4 text-slate-500 dark:text-white/60 group-hover:text-white transition-colors"></i>
            </div>
            <span class="font-medium">Settings</span>
          </button>

          <div class="border-t border-slate-200 dark:border-white/10 my-2 mx-4"></div>

          <button id="logout-btn" class="w-full text-left px-5 py-2.5 text-sm text-rose-600 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/[0.08] hover:text-rose-700 dark:hover:text-rose-200 transition-all flex items-center gap-3 font-medium group">
            <div class="w-8 h-8 rounded-lg bg-rose-500/10 dark:bg-rose-500/15 border border-rose-500/30 group-hover:bg-gradient-to-br group-hover:from-[#e31837] group-hover:to-[#ff6b6b] group-hover:border-transparent flex items-center justify-center transition-all">
              <i data-lucide="log-out" class="w-4 h-4 text-rose-500 dark:text-rose-300 group-hover:text-white transition-colors"></i>
            </div>
            <span>Logout</span>
          </button>
        </div>
      </div>`;
  }

  function topbarMarkup(isOpen) {
    const theme = window.MDarpanTheme.getTheme();
    return `
      <header id="topbar-header" class="bg-white/95 border-slate-200 dark:bg-[#0f0819]/95 dark:border-white/5 backdrop-blur-xl border-b fixed top-0 right-0 z-[300] px-6 lg:px-8 py-3 transition-[left] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hidden lg:block shadow-sm dark:shadow-lg" style="left:${isOpen ? "216px" : "64px"}">
        <div class="flex items-center justify-between gap-6">
          <div class="flex-1">
            <h2 class="text-base font-bold bg-gradient-to-r from-[#e31837] via-[#ff4757] to-[#ff6b6b] bg-clip-text text-transparent">MDARPAN 6.0</h2>
            <p class="text-xs text-slate-500 dark:text-white/60 font-normal mt-0.5 flex items-center gap-2">
              <span class="w-1.5 h-1.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full animate-pulse"></span>
              Welcome, <span id="topbar-date"></span>
            </p>
          </div>

          <div class="flex items-center gap-6">
            <div class="hidden md:flex items-center gap-2 bg-slate-100 border-slate-200 dark:bg-white/5 dark:border-white/10 border focus-within:border-[#e31837] focus-within:shadow-lg focus-within:shadow-red-500/20 px-3 py-2 rounded-lg transition-all group">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 dark:text-white/40 group-focus-within:text-[#e31837] transition-colors"></i>
              <input type="text" placeholder="Search..." class="bg-transparent border-none outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 w-40 lg:w-52" />
            </div>

            <button id="topbar-theme-toggle" aria-label="Switch theme" class="relative w-11 h-6 rounded-full bg-slate-200 dark:bg-white/10 border border-slate-300 dark:border-white/10 transition-colors hover:bg-slate-300 dark:hover:bg-white/15">
              <span id="topbar-theme-knob" class="absolute top-0.5 flex items-center justify-center w-5 h-5 rounded-full shadow-md transition-transform duration-300 ${theme === "dark" ? "translate-x-5 bg-gradient-to-br from-[#e31837] to-[#ff6b6b]" : "translate-x-0.5 bg-gradient-to-br from-amber-300 to-orange-400"}">
                <i data-lucide="${theme === "dark" ? "moon" : "sun"}" class="w-3 h-3 text-white"></i>
              </span>
            </button>

            <div class="relative">
              <button id="notif-bell-btn" class="relative cursor-pointer hover:scale-110 active:scale-95 transition-transform">
                <i data-lucide="bell" class="w-5 h-5 text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white transition-colors"></i>
                <span class="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-gradient-to-br from-[#e31837] to-[#ff6b6b] rounded-full border-2 border-white dark:border-[#0f0819] animate-pulse shadow-lg"></span>
              </button>
              ${notificationsMarkup()}
            </div>

            <div class="relative">
              <button id="user-menu-btn" class="cursor-pointer hover:scale-110 active:scale-95 transition-transform">
                <div class="w-8 h-8 bg-gradient-to-br from-[#e31837] via-[#ff4757] to-[#ff6b6b] rounded-full flex items-center justify-center shadow-lg">
                  <span class="text-white text-xs font-bold">M</span>
                </div>
              </button>
              ${userMenuMarkup()}
            </div>
          </div>
        </div>
      </header>`;
  }

  function footerMarkup() {
    return `
      <footer class="border-t border-slate-200 bg-white/80 dark:border-white/5 dark:bg-slate-950/60 backdrop-blur-xl transition-colors">
        <div class="px-6 lg:px-8 py-3">
          <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-white/50">
            <div class="flex items-center gap-2">
              <div class="w-1 h-4 bg-[#e31837]"></div>
              <p>© 2026 Mahindra &amp; Mahindra Ltd. All rights reserved.</p>
            </div>
            <div class="flex items-center gap-6 md:mr-14">
              <a href="#" class="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy</a>
              <a href="#" class="hover:text-slate-900 dark:hover:text-white transition-colors">Terms</a>
              <a href="#" class="hover:text-slate-900 dark:hover:text-white transition-colors">Help</a>
            </div>
          </div>
        </div>
      </footer>`;
  }

  function closeAllDropdowns() {
    const n = document.getElementById("notifications-panel");
    const u = document.getElementById("user-menu-panel");
    if (n) n.classList.add("hidden");
    if (u) u.classList.add("hidden");
  }

  function wireTooltips() {
    document.querySelectorAll(".sidebar-nav-item").forEach((item) => {
      const tooltip = item.querySelector(".sidebar-tooltip");
      if (!tooltip) return;
      item.addEventListener("mouseenter", () =>
        tooltip.classList.remove("hidden"),
      );
      item.addEventListener("mouseleave", () =>
        tooltip.classList.add("hidden"),
      );
    });
  }

  function render(activePage) {
    const isOpen = getSidebarOpen();

    document.getElementById("sidebar-mount").innerHTML = sidebarMarkup(
      activePage,
      isOpen,
    );
    document.getElementById("topbar-mount").innerHTML = topbarMarkup(isOpen);
    const footerMount = document.getElementById("footer-mount");
    if (footerMount) footerMount.innerHTML = footerMarkup();

    const appShell = document.getElementById("app-shell");
    if (appShell) {
      appShell.className = `min-h-screen flex flex-col transition-[margin] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "lg:ml-[216px]" : "lg:ml-16"}`;
    }

    const dateEl = document.getElementById("topbar-date");
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    }

    if (window.lucide) window.lucide.createIcons();
    wireTooltips();

    document
      .getElementById("sidebar-toggle-btn")
      .addEventListener("click", () => {
        setSidebarOpen(!isOpen);
        render(activePage);
      });

    document
      .getElementById("topbar-theme-toggle")
      .addEventListener("click", () => {
        window.MDarpanTheme.toggleTheme();
        render(activePage);
      });

    document.getElementById("notif-bell-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const panel = document.getElementById("notifications-panel");
      const userPanel = document.getElementById("user-menu-panel");
      const willOpen = panel.classList.contains("hidden");
      closeAllDropdowns();
      if (willOpen) panel.classList.remove("hidden");
    });
    document.getElementById("user-menu-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const panel = document.getElementById("user-menu-panel");
      const willOpen = panel.classList.contains("hidden");
      closeAllDropdowns();
      if (willOpen) panel.classList.remove("hidden");
    });
    document.addEventListener("click", closeAllDropdowns);

    document
      .querySelectorAll(".notif-item, #notif-view-all-btn, .user-menu-item")
      .forEach((el) => {
        el.addEventListener("click", closeAllDropdowns);
      });

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        window.MDarpanStorage.remove("mdarpan-logged-in");
        window.location.href = "login.html";
      });
    }
  }

  window.MDarpanShell = { mount: render };
})();
