(() => {
  "use strict";

  const ICONS = {
    home: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/></svg>',
    search: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    mail: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    users: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20"/><circle cx="10" cy="8.5" r="3.2"/><path d="M20 20v-1.2a3 3 0 0 0-2.2-2.9"/><path d="M15.8 5.5a3 3 0 0 1 0 5.8"/></svg>',
    image: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.5"/><path d="m21 15-4.5-4.5L7 20"/></svg>',
    play: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 9 5 3-5 3V9Z"/></svg>',
    chart: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16"/><path d="M7 16v-5"/><path d="M12 16V7"/><path d="M17 16v-8"/></svg>',
    calendar: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/></svg>',
    refresh: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.6"/><path d="M20 4v7h-7"/></svg>',
    check: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    arrowRight: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    sun: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>',
    moon: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 14.5A8.5 8.5 0 0 1 9.5 3.8a8.5 8.5 0 1 0 10.7 10.7Z"/></svg>'
  };

  function getTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist = false) {
    const next = theme === "dark" ? "dark" : "light";
    state.theme = next;
    document.documentElement.dataset.theme = next;
    if (persist) {
      try {
        window.localStorage.setItem("erp-theme", next);
      } catch {
        // ignore storage errors
      }
    }
  }

  function toggleTheme() {
    applyTheme(state.theme === "dark" ? "light" : "dark", true);
    render();
  }

  const state = {
    config: null,
    activeTab: "home",
    searchOpen: false,
    searchQuery: "",
    lastSync: "기본 틀 대기 중",
    syncing: false,
    checked: {},
    theme: getTheme()
  };

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function icon(name) {
    return ICONS[name] || ICONS.home;
  }

  function getModules() {
    return state.config ? state.config.modules : [];
  }

  function getModuleById(id) {
    return getModules().find((mod) => mod.id === id) || null;
  }

  function getInitialTab() {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab") || "home";
    if (tab === "home" || getModuleById(tab)) {
      return tab;
    }
    return "home";
  }

  function setTab(tabId) {
    const next = tabId === "home" || getModuleById(tabId) ? tabId : "home";
    state.activeTab = next;
    state.searchOpen = false;
    state.searchQuery = "";

    const url = new URL(window.location.href);
    if (next === "home") {
      url.searchParams.delete("tab");
    } else {
      url.searchParams.set("tab", next);
    }
    window.history.replaceState({}, "", url.toString());
    render();
  }

  async function refreshStatus() {
    if (state.syncing) return;
    state.syncing = true;
    render();
    try {
      const res = await fetch("/api/refresh", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        state.lastSync = data.message || "기본 틀 상태 확인 완료";
      } else {
        state.lastSync = "상태 확인 실패";
      }
    } catch {
      state.lastSync = "로컬 서버 연결 대기";
    } finally {
      state.syncing = false;
      render();
    }
  }

  function openSearch() {
    state.searchOpen = true;
    state.searchQuery = "";
    render();
    window.requestAnimationFrame(() => {
      const input = document.getElementById("erp-search-input");
      if (input) input.focus();
    });
  }

  function closeSearch() {
    if (!state.searchOpen) return;
    state.searchOpen = false;
    state.searchQuery = "";
    render();
  }

  function renderSidebar() {
    const { company, groups } = state.config;
    const modules = getModules();

    const groupsHtml = groups
      .map((group) => {
        const itemsHtml = group.items
          .map((id) => {
            const mod = getModuleById(id);
            if (!mod) return "";
            const active = state.activeTab === mod.id ? " is-active" : "";
            const pill = mod.connected
              ? '<span class="sb-badge tabular">연결</span>'
              : '<span class="sb-wait-pill">대기</span>';
            return `
              <button type="button" class="sb-item${active}" data-nav="${esc(mod.id)}">
                ${icon(mod.icon)}
                <span class="sb-item-label">${esc(mod.label)}</span>
                ${pill}
              </button>`;
          })
          .join("");
        return `
          <div class="sb-group">
            <div class="sb-group-title">${esc(group.title)}</div>
            ${itemsHtml}
          </div>`;
      })
      .join("");

    const dotsHtml = modules
      .map(
        (mod) => `
          <div class="mod-dot-item">
            <span class="dot ${mod.connected ? "dot-ok" : "dot-wait"}"></span>
            <span>${esc(mod.shortLabel)}</span>
          </div>`
      )
      .join("");

    const isDark = state.theme === "dark";
    const themeLabel = isDark ? "라이트 모드로 전환" : "다크 모드로 전환";

    return `
      <aside class="sidebar" aria-label="주 메뉴">
        <div class="sb-brand">
          <div class="sb-logo">${esc(company.logoMark)}</div>
          <div class="sb-brand-txt">
            <div class="sb-company">${esc(company.name)}</div>
            <div class="sb-sub">${esc(company.subtitle)}</div>
          </div>
          <button type="button" class="theme-toggle" data-action="toggle-theme" aria-label="${themeLabel}" title="${themeLabel}">
            ${icon(isDark ? "sun" : "moon")}
          </button>
        </div>

        <button type="button" class="sb-search-bar" data-action="open-search" aria-label="통합 검색 열기">
          ${icon("search")}
          <span>통합 검색</span>
          <kbd>⌘K</kbd>
        </button>

        <nav class="sb-nav">
          <div class="sb-group">
            <button type="button" class="sb-item${state.activeTab === "home" ? " is-active" : ""}" data-nav="home">
              ${icon("home")}
              <span class="sb-item-label">홈</span>
            </button>
          </div>
          ${groupsHtml}
        </nav>

        <div class="sb-foot">
          <div class="update-card">
            <div class="update-head">
              <span class="update-title">전체 새로고침</span>
              <button type="button" class="update-btn" data-action="refresh">
                ${icon("refresh")}
                <span>${state.syncing ? "확인 중" : "갱신"}</span>
              </button>
            </div>
            <div class="update-sync">${esc(state.lastSync)}</div>
            <div class="mod-dots">${dotsHtml}</div>
          </div>
          <div class="sb-notice">${esc(company.notice)}</div>
        </div>
      </aside>`;
  }

  function renderHome() {
    const { company, kpis, checklist } = state.config;
    const modules = getModules();
    const waitingCount = modules.filter((mod) => !mod.connected).length;

    const kpisHtml = kpis
      .map(
        (kpi) => `
          <button type="button" class="kpi-card" data-nav="${esc(kpi.targetTab)}">
            <div class="kpi-top">
              <span>${esc(kpi.label)}</span>
              <span class="dot dot-wait"></span>
            </div>
            <div class="kpi-val is-wait">${esc(kpi.value)}</div>
            <div class="kpi-foot">${esc(kpi.note)}</div>
          </button>`
      )
      .join("");

    const modulesHtml = modules
      .map(
        (mod) => `
          <button type="button" class="sync-cell" data-nav="${esc(mod.id)}">
            <div class="sync-top">
              <span>${esc(mod.label)}</span>
              <span class="dot ${mod.connected ? "dot-ok" : "dot-wait"}"></span>
            </div>
            <div class="sync-sub">${esc(mod.source)} · ${mod.connected ? "연결됨" : "연결 대기"}</div>
          </button>`
      )
      .join("");

    const checklistHtml = checklist
      .map((item) => {
        const done = Boolean(state.checked[item.id]);
        return `
          <div class="todo-item">
            <button type="button" class="todo-chk${done ? " is-checked" : ""}" data-toggle-check="${esc(item.id)}" aria-label="${esc(item.title)} 완료 표시">
              ${done ? icon("check") : ""}
            </button>
            <div class="todo-body">
              <div class="todo-title">${esc(item.title)}</div>
              <div class="todo-meta">${esc(item.meta)}</div>
            </div>
          </div>`;
      })
      .join("");

    return `
      <main class="workspace">
        <div class="workspace-scroll">
          <header class="page-head">
            <div>
              <h1 class="page-title">홈</h1>
              <p class="page-sub">${esc(company.name)} · ${esc(company.owner)} · 기본 틀 첫 실행</p>
            </div>
            <div class="head-actions">
              <span class="chip">
                <span class="dot dot-wait"></span>
                <span>연결 대기 ${waitingCount}모듈</span>
              </span>
              <button type="button" class="btn" data-action="open-search">
                ${icon("search")}
                <span>통합 검색</span>
              </button>
            </div>
          </header>

          <section class="kpi-grid" aria-label="핵심 지표 자리">
            ${kpisHtml}
          </section>

          <div class="home-grid">
            <div class="home-col">
              <section class="card">
                <div class="card-head">
                  <h2 class="card-title">연결 예정 업무 모듈 (${modules.length}개)</h2>
                  <span class="chip">순차 연결</span>
                </div>
                <div class="sync-grid">${modulesHtml}</div>
              </section>

              <section class="card">
                <div class="card-head">
                  <h2 class="card-title">오늘 AI 브리핑 자리</h2>
                  <span class="chip">
                    <span class="dot dot-wait"></span>
                    <span>대기</span>
                  </span>
                </div>
                <p class="page-sub">소통·콘텐츠·성과 모듈을 연결하면 긴급 메일, 미결 안건, 목표 미달 경고가 이 카드에 모입니다.</p>
              </section>
            </div>

            <div class="home-col">
              <section class="card">
                <div class="card-head">
                  <h2 class="card-title">ERP 기본 틀 점검</h2>
                  <span class="chip chip-ok">구조 확정</span>
                </div>
                <div class="todo-list">${checklistHtml}</div>
              </section>
            </div>
          </div>
        </div>
      </main>`;
  }

  function renderEmptyModule(mod) {
    return `
      <main class="workspace">
        <div class="workspace-full">
          <header class="topbar">
            <span class="topbar-title">${esc(mod.label)}</span>
            <span class="topbar-sub">${esc(mod.source)}</span>
            <span class="chip" style="margin-left:auto;">
              <span class="dot dot-wait"></span>
              <span>연결 대기</span>
            </span>
          </header>
          <div class="empty-wrap">
            <section class="empty-card">
              <div class="empty-icon">${icon(mod.icon)}</div>
              <h1 class="empty-title">${esc(mod.label)} 연결 대기</h1>
              <p class="empty-desc">${esc(mod.description)}</p>
              <div class="empty-meta">
                <span class="dot dot-wait"></span>
                <span>연결 대상: ${esc(mod.source)}</span>
              </div>
              <div style="margin-top: 18px;">
                <button type="button" class="btn btn-primary" data-nav="home">
                  <span>홈으로 돌아가기</span>
                  ${icon("arrowRight")}
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>`;
  }

  function renderSearchModal() {
    if (!state.searchOpen) return "";
    const q = state.searchQuery.trim().toLowerCase();
    const targets = [
      { id: "home", label: "홈", sub: "핵심 지표 자리 · 기본 틀 점검", icon: "home", status: "열림" },
      ...getModules().map((mod) => ({
        id: mod.id,
        label: mod.label,
        sub: `${mod.source} · 연결 대기`,
        icon: mod.icon,
        status: "대기"
      }))
    ];
    const filtered = q
      ? targets.filter(
          (item) =>
            item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q)
        )
      : targets;

    const resultsHtml = filtered.length
      ? filtered
          .map(
            (item) => `
              <button type="button" class="search-hit" data-nav="${esc(item.id)}">
                ${icon(item.icon)}
                <span style="flex:1; min-width:0;">
                  <strong style="display:block; font-size:13.5px;">${esc(item.label)}</strong>
                  <span style="display:block; font-size:12px; color:var(--ink-48);">${esc(item.sub)}</span>
                </span>
                <span class="chip">${esc(item.status)}</span>
              </button>`
          )
          .join("")
      : `<div style="padding: 20px 12px; text-align:center; color:var(--ink-48); font-size:13px;">일치하는 메뉴가 없습니다.</div>`;

    return `
      <div class="modal-backdrop" data-action="close-search" role="dialog" aria-modal="true" aria-label="통합 검색">
        <div class="modal-panel" data-stop-prop="true">
          <div class="modal-input-row">
            ${icon("search")}
            <input
              id="erp-search-input"
              class="modal-input"
              type="text"
              placeholder="메뉴 이름 검색 (예: 메일, 회의록, 데이터 분석)"
              value="${esc(state.searchQuery)}"
            />
            <button type="button" class="btn btn-sm" data-action="close-search">ESC</button>
          </div>
          <div class="modal-results">${resultsHtml}</div>
          <div class="modal-foot">
            <span>모듈 데이터를 연결하면 본문 검색이 활성화됩니다.</span>
            <span>Enter 없이 클릭으로 이동</span>
          </div>
        </div>
      </div>`;
  }

  function render() {
    if (!state.config) return;
    const root = document.getElementById("app");
    const activeMod = state.activeTab === "home" ? null : getModuleById(state.activeTab);
    root.innerHTML = `
      ${renderSidebar()}
      ${activeMod ? renderEmptyModule(activeMod) : renderHome()}
      ${renderSearchModal()}
    `;

    const searchInput = document.getElementById("erp-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        state.searchQuery = event.target.value;
        const resultsEl = document.querySelector(".modal-results");
        if (resultsEl) {
          const pos = searchInput.selectionStart;
          render();
          const refreshed = document.getElementById("erp-search-input");
          if (refreshed) {
            refreshed.focus();
            if (typeof pos === "number") {
              refreshed.setSelectionRange(pos, pos);
            }
          }
        }
      });
    }
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const navBtn = target.closest("[data-nav]");
      if (navBtn) {
        event.preventDefault();
        setTab(navBtn.getAttribute("data-nav"));
        return;
      }

      const checkBtn = target.closest("[data-toggle-check]");
      if (checkBtn) {
        const id = checkBtn.getAttribute("data-toggle-check");
        state.checked[id] = !state.checked[id];
        render();
        return;
      }

      const actionEl = target.closest("[data-action]");
      if (actionEl) {
        const action = actionEl.getAttribute("data-action");
        if (action === "open-search") {
          openSearch();
        } else if (action === "close-search") {
          if (actionEl.classList.contains("modal-backdrop") && target !== actionEl) {
            return;
          }
          closeSearch();
        } else if (action === "refresh") {
          refreshStatus();
        } else if (action === "toggle-theme") {
          toggleTheme();
        }
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key === "erp-theme" && (event.newValue === "dark" || event.newValue === "light")) {
        applyTheme(event.newValue, false);
        render();
      }
    });

    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (state.searchOpen) {
          closeSearch();
        } else {
          openSearch();
        }
      } else if (event.key === "Escape" && state.searchOpen) {
        event.preventDefault();
        closeSearch();
      }
    });
  }

  async function init() {
    bindEvents();
    try {
      const res = await fetch("./config.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.config = await res.json();
      state.lastSync = state.config.company.lastSync || "기본 틀 대기 중";
      state.checked = Object.fromEntries(
        (state.config.checklist || []).map((item) => [item.id, Boolean(item.done)])
      );
      state.activeTab = getInitialTab();
      render();
    } catch (err) {
      const root = document.getElementById("app");
      root.innerHTML = `<div style="padding:32px; font-family:var(--font-sans);">config.json을 불러오지 못했습니다. <code>python3 serve.py</code>로 로컬 서버를 실행하세요. (${esc(err.message)})</div>`;
    }
  }

  init();
})();
