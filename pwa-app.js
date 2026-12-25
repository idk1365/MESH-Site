/* ============================================================
   QwizМЭШ 1.1R — Mobile Web App (PWA) Full PC-Parity Controller
   Zero innerHTML for untrusted data. No .lg-* custom class collisions.
   ============================================================ */
(function () {
    'use strict';

    const QWIZ_API = 'https://mesh-ai-proxy.onrender.com';
    const WEB_SESSION_KEY = 'qwiz_web_session_v1';
    const MES_TOKEN_KEY = 'qwiz_pwa_mes_token_v1';
    const THEME_KEY = 'qwiz_site_theme';
    const CUSTOM_THEMES_KEY = 'qwiz_pwa_custom_themes_v1';
    const SETTINGS_KEY = 'qwiz_pwa_settings_v1';
    const CACHE_KEY = 'qwiz_pwa_dashboard_cache_v1';
    const SECRET_CODE = 'qwiz_unlock_ai_dev';
    const CATALOG_URL = 'https://raw.githubusercontent.com/idk1365/QwizThemes/main/index.json';

    const BUILTIN_THEMES = [
        {
            format: 'qwiztheme', schemaVersion: 1, id: 'purple', name: 'Тёмно-фиолетовая', author: 'QwizМЭШ', version: '1.1R',
            description: 'Фирменная тёмно-фиолетовая палитра QwizМЭШ', mode: 'dark', builtin: true,
            colors: { bg1: '#1a1128', bg2: '#0f0a1a', sidebar: '#1c1428', card: '#2a1d40', cardHover: '#3a2955', border: '#4a3a70', borderHover: '#6b5a95', primary: '#8b5cf6', primarySoft: '#a78bfa', accentBg: '#2d1f4a', text: '#ede9fe', muted: '#9b8fc0', divider: '#2c1f42', grade5: '#4ade80', grade4: '#60a5fa', grade3: '#fbbf24', grade2: '#f87171', replacedBg: '#fb923c' },
            effects: { glassBlur: 18, cardRadius: 16, cardOpacity: 0.84, liquidGlass: false },
            wallpaper: { type: 'none', url: '', opacity: 0.35, playbackRate: 0.6 }
        },
        {
            format: 'qwiztheme', schemaVersion: 1, id: 'sakura-glass-light', name: 'Sakura Glass (Светлая)', author: 'QwizМЭШ', version: '1.1R',
            description: 'Ультра-прозрачное жидкое стекло поверх сакуры и молний', mode: 'light', builtin: true,
            colors: { bg1: '#fff3f7', bg2: '#ffe2ec', sidebar: '#fff8fa', card: '#ffffff', cardHover: '#fff0f5', border: '#fbcfe8', borderHover: '#f472b6', primary: '#e11d48', primarySoft: '#f43f5e', accentBg: '#ffe4ec', text: '#280d19', muted: '#7d465c', divider: '#fbd5e5', grade5: '#16a34a', grade4: '#2563eb', grade3: '#d97706', grade2: '#dc2626', replacedBg: '#ea580c' },
            effects: { glassBlur: 20, cardRadius: 20, cardOpacity: 0.38, liquidGlass: true, glassPreset: 'standard' },
            wallpaper: { type: 'video', url: 'media/bg_sakura.mp4', opacity: 0.92, blur: 10, saturate: 1.22, playbackRate: 0.85, scale: 1.12 }
        },
        {
            format: 'qwiztheme', schemaVersion: 1, id: 'sakura-glass-dark', name: 'Sakura Glass (Тёмная)', author: 'QwizМЭШ', version: '1.1R',
            description: 'Ночная сакура в грозу с жидким стеклом', mode: 'dark', builtin: true,
            colors: { bg1: '#140818', bg2: '#09040d', sidebar: '#1a0c20', card: '#24112d', cardHover: '#31173d', border: '#5e2c6d', borderHover: '#f472b6', primary: '#ec4899', primarySoft: '#f9a8d4', accentBg: '#361642', text: '#fdf2f8', muted: '#e4c7ed', divider: '#381b45', grade5: '#34d399', grade4: '#60a5fa', grade3: '#fbbf24', grade2: '#fb7185', replacedBg: '#fb923c' },
            effects: { glassBlur: 22, cardRadius: 20, cardOpacity: 0.36, liquidGlass: true, glassPreset: 'standard' },
            wallpaper: { type: 'video', url: 'media/bg_sakura.mp4', opacity: 0.92, blur: 10, saturate: 1.22, playbackRate: 0.85, scale: 1.12 }
        },
        {
            format: 'qwiztheme', schemaVersion: 1, id: 'light', name: 'Светлая', author: 'QwizМЭШ', version: '1.1R',
            description: 'Чистая дневная тема с индиго-акцентом', mode: 'light', builtin: true,
            colors: { bg1: '#f7f7fb', bg2: '#e6e7f2', sidebar: '#ffffff', card: '#ffffff', cardHover: '#f5f5fc', border: '#d8d8e8', borderHover: '#a8a8d0', primary: '#6366f1', primarySoft: '#818cf8', accentBg: '#e0e7ff', text: '#1f2033', muted: '#6b6f85', divider: '#e5e7eb', grade5: '#16a34a', grade4: '#2563eb', grade3: '#d97706', grade2: '#dc2626', replacedBg: '#ea580c' },
            effects: { glassBlur: 14, cardRadius: 16, cardOpacity: 0.92, liquidGlass: false },
            wallpaper: { type: 'none', url: '', opacity: 0.35, playbackRate: 0.6 }
        },
        {
            format: 'qwiztheme', schemaVersion: 1, id: 'dark', name: 'Тёмная', author: 'QwizМЭШ', version: '1.1R',
            description: 'Нейтральная графитовая тема для повседневной учёбы', mode: 'dark', builtin: true,
            colors: { bg1: '#1e1e22', bg2: '#111114', sidebar: '#202024', card: '#28282f', cardHover: '#3e3e48', border: '#454552', borderHover: '#70708a', primary: '#818cf8', primarySoft: '#a5b4fc', accentBg: '#2a2a3a', text: '#e8e8f0', muted: '#9a9aa8', divider: '#2a2a32', grade5: '#4ade80', grade4: '#60a5fa', grade3: '#fbbf24', grade2: '#f87171', replacedBg: '#fb923c' },
            effects: { glassBlur: 16, cardRadius: 16, cardOpacity: 0.88, liquidGlass: false },
            wallpaper: { type: 'none', url: '', opacity: 0.35, playbackRate: 0.6 }
        },
        {
            format: 'qwiztheme', schemaVersion: 1, id: 'sea', name: 'Морская (Liquid Glass)', author: 'QwizМЭШ', version: '1.1R',
            description: 'Самая стеклянная тема поверх морских волн', mode: 'dark', builtin: true,
            colors: { bg1: '#0a1e32', bg2: '#051428', sidebar: '#0f2540', card: '#1c2e4a', cardHover: '#243a5c', border: '#5fa8d3', borderHover: '#90e0ef', primary: '#38bdf8', primarySoft: '#7dd3fc', accentBg: '#1a3d5f', text: '#f0f9ff', muted: '#bae6fd', divider: '#234560', grade5: '#4ade80', grade4: '#60a5fa', grade3: '#fbbf24', grade2: '#f87171', replacedBg: '#fb923c' },
            effects: { glassBlur: 18, cardRadius: 20, cardOpacity: 0.28, liquidGlass: true, glassPreset: 'ultra' },
            wallpaper: { type: 'video', url: 'media/bg1.mp4', opacity: 0.94, blur: 0, saturate: 1.25, playbackRate: 0.65, scale: 1.08 }
        },
        {
            format: 'qwiztheme', schemaVersion: 1, id: 'winter', name: 'Зимняя (видео)', author: 'QwizМЭШ', version: '1.1R',
            description: 'Живой зимний видео-фон с ледяным голубым акцентом', mode: 'dark', builtin: true,
            colors: { bg1: '#141a2c', bg2: '#0a0f1e', sidebar: '#1a2238', card: '#222b42', cardHover: '#303b58', border: '#46547a', borderHover: '#6a7aa8', primary: '#38bdf8', primarySoft: '#7dd3fc', accentBg: '#1f2d4d', text: '#e8f1ff', muted: '#9cb2d6', divider: '#2a3552', grade5: '#4ade80', grade4: '#60a5fa', grade3: '#fbbf24', grade2: '#f87171', replacedBg: '#fb923c' },
            effects: { glassBlur: 16, cardRadius: 16, cardOpacity: 0.68, liquidGlass: false },
            wallpaper: { type: 'video', url: 'media/bg2.mp4', opacity: 0.85, blur: 2, saturate: 1.1, playbackRate: 0.7, scale: 1.05 }
        }
    ];

    const DEFAULT_SETTINGS = {
        nav_position: 'bottom',
        days_position: 'top',
        ui_scale: 100,
        compact_cards: false,
        show_time_scale: true,
        pause_video_blur: true,
        reduce_motion: false
    };

    const pwaStateInfo = window.__QWIZ_PWA_STATE__ || { isPwa: false, isRealStandalone: false, isPreviewParam: false };

    // ---------- Service Worker ----------
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
        });
    }

    if (window.matchMedia) {
        try {
            const mq = window.matchMedia('(display-mode: standalone)');
            const onChange = (e) => { if (e.matches && !pwaStateInfo.isPwa) location.reload(); };
            if (mq.addEventListener) mq.addEventListener('change', onChange);
        } catch {}
    }

    // ---------- Safe DOM Helpers ----------
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = String(text);
        return node;
    }

    function svgEl(pathD, size = 19, viewBox = '0 0 24 24', fill = 'none') {
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('width', String(size));
        svg.setAttribute('height', String(size));
        svg.setAttribute('viewBox', viewBox);
        svg.setAttribute('fill', fill);
        svg.setAttribute('stroke', fill === 'none' ? 'currentColor' : 'none');
        svg.setAttribute('stroke-width', '1.9');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');
        (Array.isArray(pathD) ? pathD : [pathD]).forEach((d) => {
            const p = document.createElementNS(ns, 'path');
            p.setAttribute('d', d);
            svg.appendChild(p);
        });
        return svg;
    }

    // ---------- Website PWA Installer + Scannable QR Modal ----------
    let deferredInstallPrompt = null;

    function detectPlatform() {
        const ua = navigator.userAgent || '';
        const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        const isAndroid = /Android/i.test(ua);
        return { isIOS, isAndroid };
    }

    function buildInstallModalContent() {
        const container = document.getElementById('pwaInstallModalBody');
        if (!container) return;
        container.textContent = '';

        const { isIOS, isAndroid } = detectPlatform();

        const preview = el('div', 'pwa-install-preview-row');
        const icon = document.createElement('img');
        icon.src = 'icons/icon-180.png';
        icon.alt = 'Иконка QwizМЭШ';
        const pInfo = el('div');
        const sub = el('div', '', 'Все вкладки с ПК: Дневник, Оценки и архив, Обзор, ИИ и QwizThemes.');
        sub.style.fontSize = '12px';
        sub.style.color = 'var(--muted)';
        sub.style.marginTop = '2px';
        pInfo.append(el('strong', '', 'QwizМЭШ 1.1R · Web App'), sub);
        preview.append(icon, pInfo);
        container.appendChild(preview);

        if (!isIOS && !isAndroid) {
            const qrWrap = el('div', 'pwa-promo-qr');
            qrWrap.style.marginBottom = '12px';
            const qrImg = document.createElement('img');
            qrImg.src = 'icons/qr-pwa.svg';
            qrImg.alt = 'QR-код QwizМЭШ';
            qrImg.className = 'pwa-qr-img';
            qrImg.style.width = '168px';
            qrImg.style.height = '168px';
            qrWrap.append(qrImg, el('strong', '', 'Отсканируйте камерой телефона'));
            container.appendChild(qrWrap);
        }

        const steps = el('div', 'pwa-install-steps');
        const addStep = (n, text) => {
            const s = el('div', 'pwa-install-step');
            s.append(el('span', 'pwa-step-num', String(n)), el('span', '', text));
            steps.appendChild(s);
        };
        if (isIOS) {
            addStep(1, 'Откройте сайт в Safari на iPhone или iPad.');
            addStep(2, 'Нажмите «Поделиться» (квадрат со стрелкой вверх).');
            addStep(3, 'Выберите «На экран „Домой“» → «Добавить».');
            addStep(4, 'Запустите с чёрной иконки МЭШ — откроется мобильное приложение без адресной строки.');
        } else if (isAndroid) {
            addStep(1, 'Откройте сайт в Chrome, Edge или Samsung Internet.');
            addStep(2, 'Нажмите меню «⋮» → «Установить приложение» / «Добавить на главный экран».');
            addStep(3, 'Запустите с иконки МЭШ — сайт сам определит режим Web App.');
        } else {
            addStep(1, 'Наведите камеру телефона на QR-код выше или откройте idk1365.github.io/MESH-Site.');
            addStep(2, 'На iOS: Safari → «Поделиться» → «На экран „Домой“». На Android: Chrome → «Установить».');
        }
        container.appendChild(steps);

        const actions = el('div');
        actions.style.display = 'flex';
        actions.style.flexWrap = 'wrap';
        actions.style.gap = '10px';
        actions.style.marginTop = '10px';

        if (deferredInstallPrompt) {
            const installNow = el('button', 'btn-primary', 'Установить сейчас');
            installNow.type = 'button';
            installNow.addEventListener('click', async () => {
                try {
                    deferredInstallPrompt.prompt();
                    await deferredInstallPrompt.userChoice;
                } finally {
                    deferredInstallPrompt = null;
                    const modal = document.getElementById('pwaInstallModal');
                    if (modal) modal.classList.remove('open');
                }
            });
            actions.appendChild(installNow);
        }

        const previewLink = el('a', 'btn-secondary', 'Открыть предпросмотр (?app=1)');
        previewLink.href = '?app=1';
        actions.appendChild(previewLink);
        container.appendChild(actions);
    }

    function openInstallModal() {
        const { isIOS, isAndroid } = detectPlatform();
        if (deferredInstallPrompt && (isIOS || isAndroid)) {
            deferredInstallPrompt.prompt();
            deferredInstallPrompt.userChoice.finally(() => { deferredInstallPrompt = null; });
            return;
        }
        buildInstallModalContent();
        const modal = document.getElementById('pwaInstallModal');
        if (modal) modal.classList.add('open');
    }

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
    });
    window.addEventListener('appinstalled', () => { deferredInstallPrompt = null; });

    function wireSiteInstallerButtons() {
        const modal = document.getElementById('pwaInstallModal');
        document.querySelectorAll('#openPwaInstallBtn, .js-open-pwa-install').forEach((b) => b.addEventListener('click', openInstallModal));
        const closeBtn = document.getElementById('closePwaInstallBtn');
        if (closeBtn && modal) closeBtn.addEventListener('click', () => modal.classList.remove('open'));
        if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
    }

    if (!pwaStateInfo.isPwa) {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireSiteInstallerButtons);
        else wireSiteInstallerButtons();
        return;
    }

    // ============================================================
    // STANDALONE MOBILE WEB APP (QwizМЭШ 1.1R — FULL PC PARITY)
    // ============================================================
    const root = document.getElementById('qwizPwaRoot');
    if (!root) return;

    function loadJsonLS(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return parsed !== null && parsed !== undefined ? parsed : fallback;
        } catch {
            return fallback;
        }
    }

    function saveJsonLS(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
    }

    function makeDraftTheme() {
        const base = BUILTIN_THEMES[0];
        return {
            format: 'qwiztheme', schemaVersion: 1, id: 'my-custom-theme', name: 'Моя QwizТема', author: 'idk-user',
            version: '1.0.0', description: 'Создано в конструкторе QwizМЭШ', mode: 'dark', builtin: false,
            colors: Object.assign({}, base.colors),
            effects: { glassBlur: 18, cardRadius: 16, cardOpacity: 0.84, liquidGlass: false },
            wallpaper: { type: 'none', url: '', opacity: 0.65, blur: 4, playbackRate: 0.7 }
        };
    }

    const state = {
        tab: 'diary', // 'diary' | 'marks' | 'overview' | 'ai' | 'settings'
        sessionToken: (() => { try { return localStorage.getItem(WEB_SESSION_KEY) || ''; } catch { return ''; } })(),
        settings: Object.assign({}, DEFAULT_SETTINGS, loadJsonLS(SETTINGS_KEY, {})),
        customThemes: Array.isArray(loadJsonLS(CUSTOM_THEMES_KEY, [])) ? loadJsonLS(CUSTOM_THEMES_KEY, []) : [],
        activeThemeId: (() => { try { return localStorage.getItem(THEME_KEY) || 'dark'; } catch { return 'dark'; } })(),
        authMode: 'login',
        authBusy: false,
        authFeedback: '',
        authOk: null,
        loading: false,
        tokenExpired: false,
        isOfflineCache: false,
        cacheSavedAt: 0,
        serverState: null,
        announceDismissed: false,
        dashboard: null,
        selectedDay: '',
        weekOffset: 0,
        diaryViewMode: 'day', // 'day' | 'week'
        expandedLessonKey: '',
        lessonDetailsCache: {},
        // Marks state
        selectedYearKey: '',
        historyCache: {},
        loadingYearKey: '',
        historyError: '',
        marksPeriod: 'ALL',
        marksQuery: '',
        marksSort: 'name',
        marksTarget: 4.5,
        expandedSubj: {},
        // Overview state
        schoolInfoOpen: false,
        // AI state
        aiMessages: [{ role: 'ai', text: 'Привет! Я ИИ-помощник QwizМЭШ 1.1R. Я вижу твоё расписание, оценки и рейтинг — спрашивай что угодно!' }],
        aiBusy: false,
        aiUnrestricted: false,
        // Settings state
        settingsSubTab: 'layout', // 'layout' | 'catalog' | 'studio'
        communityThemes: [],
        catalogLoading: false,
        catalogError: '',
        catalogQuery: '',
        installingThemeId: '',
        draftTheme: makeDraftTheme(),
        studioStatus: '',
        // Popovers / Modals
        notifOpen: false,
        themeSheetOpen: false,
        profileSheetOpen: false,
        adminSheetOpen: false,
        adminLogin: '', adminRole: '', reading: false,
        adminUnlocked: false,
        adminPwd: '',
        adminPwdErr: '',
        adminBusy: false,
        adminStatus: '',
        adminDraft: null,
        logoClicks: 0,
        logoLastClick: 0,
        errorText: ''
    };

    function allThemes() {
        return [...BUILTIN_THEMES, ...state.customThemes];
    }

    function getActiveTheme() {
        return allThemes().find((t) => t.id === state.activeThemeId) || BUILTIN_THEMES.find((t) => t.id === 'dark') || BUILTIN_THEMES[0];
    }

    function applyThemeVariables(theme) {
        const doc = document.documentElement;
        const c = theme.colors || BUILTIN_THEMES[0].colors;
        const ef = theme.effects || {};
        doc.setAttribute('data-theme', theme.id);
        doc.setAttribute('data-mode', theme.mode || 'dark');
        if (state.settings.reduce_motion) doc.setAttribute('data-reduced-fx', '1');
        else doc.removeAttribute('data-reduced-fx');

        const map = {
            '--bg1': c.bg1, '--bg2': c.bg2 || c.bg1, '--sidebar': c.sidebar || c.card,
            '--surface': c.card, '--surface-2': c.cardHover || c.card,
            '--border': c.border, '--border-hover': c.borderHover || c.border,
            '--primary': c.primary, '--primary-soft': c.primarySoft || c.primary,
            '--accent-bg': c.accentBg || 'rgba(59,130,246,0.14)',
            '--text': c.text, '--muted': c.muted, '--divider': c.divider || c.border,
            '--grade5': c.grade5 || '#22c55e', '--grade4': c.grade4 || '#3b82f6',
            '--grade3': c.grade3 || '#eab308', '--grade2': c.grade2 || '#ef4444',
            '--replaced': c.replacedBg || '#f97316'
        };
        Object.keys(map).forEach((k) => { if (map[k]) doc.style.setProperty(k, map[k]); });

        const meta = document.getElementById('metaThemeColor');
        if (meta && c.sidebar) meta.setAttribute('content', c.sidebar);

        root.style.setProperty('--pwa-card-radius', `${Number(ef.cardRadius || 16)}px`);
        root.style.setProperty('--pwa-glass-blur', `${state.settings.reduce_motion ? 0 : Number(ef.glassBlur ?? 16)}px`);
        root.style.setProperty('--pwa-card-alpha', String(state.settings.reduce_motion ? 0.96 : Number(ef.cardOpacity ?? 0.84)));

        const scalePct = Number(state.settings.ui_scale || 100) / 100;
        root.style.fontSize = `${Math.round(16 * scalePct)}px`;
    }

    function selectTheme(id) {
        state.activeThemeId = id;
        try { localStorage.setItem(THEME_KEY, id); } catch {}
        applyThemeVariables(getActiveTheme());
        syncWallpaperLayer();
        render();
    }

    function updateSettings(patch) {
        state.settings = Object.assign({}, state.settings, patch);
        saveJsonLS(SETTINGS_KEY, state.settings);
        applyThemeVariables(getActiveTheme());
        syncWallpaperLayer();
        render();
    }

    // Persistent wallpaper DOM layer so video doesn't restart on every state render!
    let wallpaperEl = null;
    let currentWallpaperKey = '';
    function syncWallpaperLayer() {
        const theme = getActiveTheme();
        const wp = theme.wallpaper || { type: 'none', url: '' };
        const key = state.settings.reduce_motion ? 'none' : `${wp.type}|${wp.url}|${wp.opacity}|${wp.blur}|${wp.saturate}|${wp.playbackRate}|${wp.scale}`;
        if (key === currentWallpaperKey && wallpaperEl) return;
        currentWallpaperKey = key;

        if (!wallpaperEl) {
            wallpaperEl = el('div', 'pwa-wallpaper');
            root.prepend(wallpaperEl);
        }
        wallpaperEl.textContent = '';

        if (state.settings.reduce_motion || !wp.url || wp.type === 'none') {
            wallpaperEl.style.display = 'none';
            return;
        }
        wallpaperEl.style.display = 'block';

        const filters = [];
        if (wp.blur) filters.push(`blur(${wp.blur}px)`);
        if (wp.saturate) filters.push(`saturate(${wp.saturate})`);
        const mediaStyle = (node) => {
            node.style.opacity = String(wp.opacity ?? 0.88);
            if (filters.length) node.style.filter = filters.join(' ');
            if (wp.scale) node.style.transform = `scale(${wp.scale})`;
        };

        if (wp.type === 'video') {
            const vid = document.createElement('video');
            vid.src = wp.url;
            vid.autoplay = true;
            vid.loop = true;
            vid.muted = true;
            vid.playsInline = true;
            vid.setAttribute('playsinline', '');
            vid.playbackRate = Number(wp.playbackRate || 0.75);
            mediaStyle(vid);
            wallpaperEl.appendChild(vid);
            vid.play().catch(() => {});
        } else if (wp.type === 'image') {
            const img = document.createElement('img');
            img.src = wp.url;
            img.alt = '';
            mediaStyle(img);
            wallpaperEl.appendChild(img);
        }
        wallpaperEl.appendChild(el('div', 'pwa-wallpaper-scrim'));
    }

    document.addEventListener('visibilitychange', () => {
        if (!wallpaperEl || !state.settings.pause_video_blur) return;
        const vid = wallpaperEl.querySelector('video');
        if (!vid) return;
        if (document.hidden) vid.pause();
        else vid.play().catch(() => {});
    });

    // ---------- Date / Lesson / Grade Helpers ----------
    function todayIso() {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    }
    state.selectedDay = todayIso();

    function addDaysIso(iso, delta) {
        const dt = new Date(iso + 'T12:00:00');
        dt.setDate(dt.getDate() + delta);
        return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    }

    function getCurrentMondayIso() {
        const now = new Date();
        const dow = now.getDay();
        return addDaysIso(todayIso(), dow === 0 ? -6 : 1 - dow);
    }

    function prettyDayLong(dayStr) {
        if (!dayStr || dayStr === 'no-date') return 'Без даты';
        const dt = new Date(dayStr + 'T12:00:00');
        if (Number.isNaN(dt.getTime())) return dayStr;
        const wd = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'][dt.getDay()];
        const mo = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'][dt.getMonth()];
        return `${wd}, ${dt.getDate()} ${mo}`;
    }

    function prettyDayShort(dayStr) {
        if (!dayStr || dayStr === 'no-date') return 'Без даты';
        const dt = new Date(dayStr + 'T12:00:00');
        if (Number.isNaN(dt.getTime())) return dayStr;
        const wd = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'][dt.getDay()];
        const mo = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'][dt.getMonth()];
        return `${wd} ${dt.getDate()} ${mo}`;
    }

    function gradeColorVar(val) {
        const s = String(val || '').trim();
        if (s.startsWith('5')) return 'var(--grade5)';
        if (s.startsWith('4')) return 'var(--grade4)';
        if (s.startsWith('3')) return 'var(--grade3)';
        if (s.startsWith('2') || s.startsWith('1')) return 'var(--grade2)';
        const n = Number(s.replace(',', '.'));
        if (Number.isFinite(n) && n > 0) {
            if (n >= 4.5) return 'var(--grade5)';
            if (n >= 3.5) return 'var(--grade4)';
            if (n >= 2.5) return 'var(--grade3)';
            return 'var(--grade2)';
        }
        return 'var(--muted)';
    }

    function applyGradeStyle(node, val) {
        const col = gradeColorVar(val);
        node.style.color = col;
        node.style.background = `color-mix(in srgb, ${col} 15%, transparent)`;
        node.style.borderColor = `color-mix(in srgb, ${col} 36%, transparent)`;
    }

    function extractPersonName(person) {
        if (!person) return '';
        if (typeof person === 'string') return person.trim();
        const nested = person.person || person.teacher_info;
        if (nested) {
            const n = extractPersonName(nested);
            if (n) return n;
        }
        const parts = [person.last_name || person.lastName || '', person.first_name || person.firstName || '', person.middle_name || person.middleName || ''].map((x) => String(x).trim()).filter(Boolean);
        if (parts.length) return parts.join(' ');
        return String(person.name || person.full_name || person.fullName || person.display_name || person.short_name || '').trim();
    }

    function formatAddress(val) {
        if (!val) return '';
        if (typeof val === 'string') return val.trim();
        if (typeof val === 'object') return [val.address, val.district].filter(Boolean).join(', ');
        return String(val);
    }

    function parseLesson(ev, idx) {
        const startIso = String((ev && ev.start_at) || '');
        const finishIso = String((ev && ev.finish_at) || '');
        const hm = (iso) => (iso.match(/(\d{2}:\d{2})/) || [])[1] || '';
        const sT = hm(startIso);
        const fT = hm(finishIso);
        const time = sT && fT ? `${sT} – ${fT}` : sT;
        const roomName = String((ev && ev.room_name) || '').trim();
        const roomNum = String((ev && ev.room_number) || '').trim();
        const cabinet = roomNum ? (roomName ? `${roomName} ${roomNum}` : `каб. ${roomNum}`) : roomName;
        const hwParts = [];
        let materialCount = 0;
        const hw = ev && ev.homework;
        if (hw) {
            if (Array.isArray(hw.descriptions)) hw.descriptions.forEach((d) => { if (d && String(d).trim()) hwParts.push(String(d).trim()); });
            if (Array.isArray(hw.entries)) hw.entries.forEach((en) => {
                if (en && en.description && String(en.description).trim()) hwParts.push(String(en.description).trim());
                if (en && Array.isArray(en.attachments)) materialCount += en.attachments.length;
            });
            if (hw.materials) materialCount += Number(hw.materials.count_execute || 0) + Number(hw.materials.count_learn || 0);
        }
        const homework = Array.from(new Set(hwParts)).join(' • ');
        const grades = [];
        if (ev && Array.isArray(ev.marks)) ev.marks.forEach((m) => { if (m && m.value) grades.push(String(m.value)); });
        const dm = startIso.match(/^(\d{4}-\d{2}-\d{2})/);
        return {
            num: idx + 1, time, sT, fT, startIso, finishIso, cabinet,
            subject: (ev && ev.subject_name) || 'Урок', homework, grades, materialCount,
            replaced: Boolean(ev && ev.replaced), eventId: ev && ev.id !== undefined ? ev.id : null,
            teacher: extractPersonName(ev && (ev.teacher || ev.teacher_name)),
            replacementTeacher: extractPersonName(ev && (ev.replacement_teacher || ev.substitute_teacher || ev.replaced_by_teacher)),
            dateStr: dm ? dm[1] : 'no-date', source: (ev && ev.source) || 'PLAN', hasCdz: /цдз/i.test(homework)
        };
    }

    function groupEventsByDate(eventsPayload) {
        const rawList = Array.isArray(eventsPayload) ? eventsPayload : ((eventsPayload && (eventsPayload.response || eventsPayload.payload)) || []);
        const buckets = {};
        rawList.forEach((ev) => {
            const m = String((ev && ev.start_at) || '').match(/^(\d{4}-\d{2}-\d{2})/);
            const k = m ? m[1] : 'no-date';
            if (!buckets[k]) buckets[k] = [];
            buckets[k].push(ev);
        });
        const out = {};
        Object.keys(buckets).sort().forEach((k) => {
            out[k] = buckets[k].slice().sort((a, b) => String((a && a.start_at) || '').localeCompare(String((b && b.start_at) || ''))).map((ev, i) => parseLesson(ev, i));
        });
        return out;
    }

    function computeLessonStatuses(lessons) {
        const now = Date.now();
        const today = todayIso();
        const out = {};
        let nextIdx = -1;
        lessons.forEach((l, i) => {
            if (l.dateStr !== today) return;
            const st = Date.parse(l.startIso);
            const en = Date.parse(l.finishIso);
            if (!Number.isNaN(st) && !Number.isNaN(en)) {
                if (st <= now && now < en) out[i] = 'current';
                else if (st > now && nextIdx === -1) nextIdx = i;
            }
        });
        if (!Object.values(out).includes('current') && nextIdx >= 0) out[nextIdx] = 'next';
        return out;
    }

    function timeDiffMin(aIso, bIso) {
        const a = Date.parse(aIso);
        const b = Date.parse(bIso);
        if (Number.isNaN(a) || Number.isNaN(b)) return 0;
        return Math.round((b - a) / 60000);
    }

    // ---------- cleanLatex + Safe Markdown ----------
    function cleanLatex(text) {
        if (!text) return '';
        const segments = String(text).split(/(```[\s\S]*?```)/g);
        const supMap = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾', n: 'ⁿ', x: 'ˣ', y: 'ʸ' };
        const subMap = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎', n: 'ₙ', x: 'ₓ', y: 'ᵧ' };
        return segments.map((seg) => {
            if (seg.startsWith('```')) return seg;
            let t = seg.replace(/\r\n/g, '\n');
            t = t.replace(/\\(?:boxed|text|mathrm|textbf|mathbf)\{([^{}]*)\}/g, '$1');
            for (let i = 0; i < 3; i++) t = t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)');
            t = t.replace(/\\sqrt\[([^\]]+)\]\{([^{}]*)\}/g, (_, n, x) => n.split('').map((c) => supMap[c] || c).join('') + `√(${x})`);
            t = t.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
            t = t.replace(/\\cdot/g, '·').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\\pm/g, '±')
                .replace(/\\approx/g, '≈').replace(/\\leq|\\le/g, '≤').replace(/\\geq|\\ge/g, '≥')
                .replace(/\\neq|\\ne/g, '≠').replace(/\\Rightarrow/g, '⇒').replace(/\\rightarrow|\\to/g, '→')
                .replace(/\\infty/g, '∞').replace(/\\circ/g, '°').replace(/\\angle/g, '∠').replace(/\\triangle/g, '△')
                .replace(/\\alpha/g, 'α').replace(/\\beta/g, 'β').replace(/\\gamma/g, 'γ').replace(/\\delta/g, 'δ')
                .replace(/\\Delta/g, 'Δ').replace(/\\Sigma/g, 'Σ').replace(/\\Omega/g, 'Ω').replace(/\\omega/g, 'ω').replace(/\\pi/g, 'π');
            t = t.replace(/\^\{([0-9+\-=()nxy]+)\}/g, (_, d) => d.split('').map((c) => supMap[c] || c).join(''));
            t = t.replace(/\^([0-9nxy])/g, (_, d) => supMap[d] || d);
            t = t.replace(/_\{([0-9+\-=()nxy]+)\}/g, (_, d) => d.split('').map((c) => subMap[c] || c).join(''));
            t = t.replace(/_([0-9nxy])/g, (_, d) => subMap[d] || d);
            t = t.replace(/\\left|\\right|\\\[|\\\]|\\\(|\\\)/g, '');
            t = t.replace(/\$\$([\s\S]+?)\$\$/g, (_, inner) => ` ${inner.trim()} `);
            t = t.replace(/\$([^$\n]+?)\$/g, (_, inner) => inner.trim());
            t = t.replace(/\\[a-zA-Z]+/g, '');
            return t;
        }).join('').replace(/\n{3,}/g, '\n\n').trim();
    }

    function appendInlineMd(parent, text) {
        const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
        let last = 0, match;
        while ((match = regex.exec(text)) !== null) {
            if (match.index > last) parent.appendChild(document.createTextNode(text.slice(last, match.index)));
            const tok = match[0];
            if (tok.startsWith('**')) parent.appendChild(el('strong', '', tok.slice(2, -2)));
            else if (tok.startsWith('`')) parent.appendChild(el('code', '', tok.slice(1, -1)));
            else parent.appendChild(el('em', '', tok.slice(1, -1)));
            last = regex.lastIndex;
        }
        if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
    }

    function renderSafeMarkdown(container, rawText) {
        const cleaned = cleanLatex(rawText);
        cleaned.split(/(```[\s\S]*?```)/g).forEach((blk) => {
            if (blk.startsWith('```') && blk.endsWith('```')) {
                const pre = el('pre');
                pre.appendChild(el('code', '', blk.slice(3, -3).replace(/^[a-zA-Z0-9_-]*\n/, '')));
                container.appendChild(pre);
                return;
            }
            let listEl = null, listType = '';
            const flush = () => { listEl = null; listType = ''; };
            blk.split('\n').forEach((line) => {
                const tr = line.trim();
                if (!tr) { flush(); return; }
                const hm = tr.match(/^(#{1,4})\s+(.+)/);
                if (hm) { flush(); const h = el(hm[1].length <= 2 ? 'h3' : 'h4'); appendInlineMd(h, hm[2]); container.appendChild(h); return; }
                const ul = tr.match(/^[-•*]\s+(.+)/);
                if (ul) { if (listType !== 'ul') { listEl = el('ul'); listType = 'ul'; container.appendChild(listEl); } const li = el('li'); appendInlineMd(li, ul[1]); listEl.appendChild(li); return; }
                const ol = tr.match(/^\d+[.)]\s+(.+)/);
                if (ol) { if (listType !== 'ol') { listEl = el('ol'); listType = 'ol'; container.appendChild(listEl); } const li = el('li'); appendInlineMd(li, ol[1]); listEl.appendChild(li); return; }
                flush();
                const p = el('p');
                appendInlineMd(p, tr);
                container.appendChild(p);
            });
        });
    }

    // ---------- Marks Normalization (Exact Port of MarksPage.tsx) ----------
    function parseNumericGrade(val) {
        if (val === null || val === undefined) return null;
        const n = parseFloat(String(val).trim().replace(',', '.'));
        return Number.isFinite(n) && n > 0 && n <= 10 ? n : null;
    }

    function weightedAverage(marks) {
        let sum = 0, wSum = 0;
        marks.forEach((m) => {
            const num = parseNumericGrade(m.value);
            if (num !== null) { const w = m.weight > 0 ? m.weight : 1; sum += num * w; wSum += w; }
        });
        return wSum > 0 ? sum / wSum : null;
    }

    function normalizeMarkEntry(m) {
        const val = m && (m.value !== undefined ? m.value : m.mark);
        if (val === undefined || val === null || String(val).trim() === '') return null;
        return {
            value: String(val).trim(),
            weight: Number((m && m.weight) || 1) || 1,
            date: String((m && (m.date || m.point_date || m.created_at)) || '').slice(0, 10),
            controlForm: String((m && (m.control_form_name || m.controlFormName)) || '').trim(),
            comment: String((m && m.comment) || '').trim()
        };
    }

    function extractSubjectName(m) {
        let s = (m && (m.subject_name || m.subjectName)) || '';
        if (!s && m && m.subject) s = typeof m.subject === 'string' ? m.subject : (m.subject.name || m.subject.title || '');
        return String(s || '').trim();
    }

    function normalizeCurrentYear(d) {
        const fullRaw = d && d.subject_marks_full;
        const shortRaw = d && d.subject_marks;
        const rawMarks = d && d.marks;
        const fullPayload = Array.isArray(fullRaw) ? fullRaw : ((fullRaw && fullRaw.payload) || []);
        const shortPayload = Array.isArray(shortRaw) ? shortRaw : ((shortRaw && shortRaw.payload) || []);
        const rawList = Array.isArray(rawMarks) ? rawMarks : ((rawMarks && (rawMarks.payload || rawMarks.response)) || []);

        const rawBySubj = {};
        rawList.forEach((m) => {
            const subj = extractSubjectName(m);
            const norm = normalizeMarkEntry(m);
            if (subj && norm) { const k = subj.toLowerCase(); if (!rawBySubj[k]) rawBySubj[k] = []; rawBySubj[k].push(norm); }
        });
        const shortBySubj = {};
        shortPayload.forEach((s) => { const n = String((s && s.subject_name) || '').trim(); if (n) shortBySubj[n.toLowerCase()] = s; });

        if (fullPayload.length > 0) {
            return fullPayload.map((item) => {
                const subjectName = String(item.subject_name || item.subjectName || '—').trim();
                const shortEntry = shortBySubj[subjectName.toLowerCase()];
                const periods = (Array.isArray(item.periods) ? item.periods : []).map((p, idx) => {
                    const title = String(p.title || p.name || `${idx + 1} период`).trim();
                    const marks = (Array.isArray(p.marks) ? p.marks : []).map(normalizeMarkEntry).filter(Boolean);
                    const avg = parseNumericGrade(p.value) ?? weightedAverage(marks);
                    const fixedRaw = p.fixed_value !== undefined ? p.fixed_value : p.fixedValue;
                    return { key: title, title, avg, fixedMark: fixedRaw !== null && fixedRaw !== undefined && String(fixedRaw).trim() ? String(fixedRaw).trim() : null, count: Number(p.count ?? marks.length) || marks.length, marks };
                });
                const withAvg = periods.filter((p) => p.avg !== null);
                const overallAvg = parseNumericGrade(item.average_by_all) ?? parseNumericGrade(item.average) ?? parseNumericGrade(shortEntry && shortEntry.average) ?? (withAvg.length ? withAvg.reduce((a, b) => a + b.avg, 0) / withAvg.length : null);
                const ymRaw = item.year_mark !== undefined ? item.year_mark : item.yearMark;
                const yearMark = ymRaw && typeof ymRaw === 'object' ? String(ymRaw.value || ymRaw.fixed_value || '') || null : (ymRaw ? String(ymRaw).trim() : null);
                return { subjectName, overallAvg, yearMark, dynamic: String(item.dynamic || (shortEntry && shortEntry.dynamic) || 'NONE'), periods };
            }).filter((s) => s.subjectName !== '—');
        }
        return shortPayload.map((s) => {
            const subjectName = String(s.subject_name || '—').trim();
            const marks = rawBySubj[subjectName.toLowerCase()] || [];
            const title = String(s.period || 'Текущий период').trim();
            const avg = parseNumericGrade(s.average) ?? weightedAverage(marks);
            return { subjectName, overallAvg: avg, yearMark: null, dynamic: String(s.dynamic || 'NONE'), periods: [{ key: title, title, avg, fixedMark: null, count: Number(s.count ?? marks.length) || marks.length, marks }] };
        });
    }

    function defaultTrimesterBucket(dateStr) {
        const m = parseInt((dateStr || '').slice(5, 7), 10);
        if (m >= 9 && m <= 11) return '1 триместр';
        if (m === 12 || m === 1 || m === 2) return '2 триместр';
        return '3 триместр';
    }

    function normalizeHistoricalYear(res, year) {
        const className = String((res && res.class_name) || '').trim();
        const prog = res && res.progress;
        const progArr = Array.isArray(prog) ? prog : ((prog && (prog.subjects || prog.payload)) || []);
        if (Array.isArray(progArr) && progArr.length > 0 && progArr[0] && progArr[0].periods) {
            const subjects = progArr.map((item) => {
                const subjectName = String(item.subject_name || item.name || item.subjectName || '—').trim();
                const periods = (Array.isArray(item.periods) ? item.periods : []).map((p, idx) => {
                    const title = String(p.title || p.name || `${idx + 1} период`).trim();
                    const marks = (Array.isArray(p.marks) ? p.marks : []).map(normalizeMarkEntry).filter(Boolean);
                    const avg = parseNumericGrade(p.avg_five ?? p.average ?? p.value) ?? weightedAverage(marks);
                    const fx = p.fixed_value ?? p.final_mark ?? null;
                    return { key: title, title, avg, fixedMark: fx ? String(fx).trim() : null, count: Number(p.count ?? marks.length) || marks.length, marks };
                });
                const ym = item.year_mark ?? item.final_mark ?? null;
                const withAvg = periods.filter((p) => p.avg !== null);
                return {
                    subjectName,
                    overallAvg: parseNumericGrade(item.avg_five ?? item.average) ?? (withAvg.length ? withAvg.reduce((a, b) => a + b.avg, 0) / withAvg.length : null),
                    yearMark: ym && typeof ym === 'object' ? String(ym.value || '') || null : (ym ? String(ym) : null),
                    dynamic: 'NONE',
                    periods
                };
            }).filter((s) => s.subjectName !== '—');
            if (subjects.length > 0) return { subjects, className };
        }
        const marksArr = Array.isArray(res && res.marks) ? res.marks : [];
        const rawScheds = Array.isArray(res && res.periods_schedules) ? res.periods_schedules : ((res && res.periods_schedules && res.periods_schedules.payload) || []);
        const periodDefs = [];
        const seen = new Set();
        rawScheds.forEach((ps) => {
            const plist = Array.isArray(ps && ps.periods) ? ps.periods : [ps];
            plist.forEach((p) => {
                const title = String((p && (p.title || p.name)) || '').trim();
                const startIso = String((p && (p.start || p.begin_date || p.start_iso)) || '').slice(0, 10);
                const endIso = String((p && (p.end || p.end_date || p.end_iso)) || '').slice(0, 10);
                if (title && !seen.has(title)) { seen.add(title); periodDefs.push({ key: title, title, startIso, endIso }); }
            });
        });
        if (periodDefs.length === 0) {
            const sy = Number((year.begin_date || '').slice(0, 4)) || new Date().getFullYear() - 1;
            const ey = Number((year.end_date || '').slice(0, 4)) || sy + 1;
            periodDefs.push(
                { key: '1 триместр', title: '1 триместр', startIso: `${sy}-09-01`, endIso: `${sy}-11-30` },
                { key: '2 триместр', title: '2 триместр', startIso: `${sy}-12-01`, endIso: `${ey}-02-29` },
                { key: '3 триместр', title: '3 триместр', startIso: `${ey}-03-01`, endIso: `${ey}-06-15` }
            );
        }
        const bySubj = {};
        marksArr.forEach((m) => {
            const subj = extractSubjectName(m);
            const norm = normalizeMarkEntry(m);
            if (!subj || !norm) return;
            let pKey = '';
            for (const pd of periodDefs) {
                if (pd.startIso && pd.endIso && norm.date >= pd.startIso && norm.date <= pd.endIso) { pKey = pd.key; break; }
            }
            if (!pKey) pKey = defaultTrimesterBucket(norm.date);
            if (!bySubj[subj]) bySubj[subj] = {};
            if (!bySubj[subj][pKey]) bySubj[subj][pKey] = [];
            bySubj[subj][pKey].push(norm);
        });
        const finalBySubj = {};
        (Array.isArray(res && res.final_marks) ? res.final_marks : []).forEach((fm) => {
            const s = extractSubjectName(fm);
            const v = fm && (fm.value ?? fm.mark ?? fm.grade);
            if (s && v !== undefined && v !== null) finalBySubj[s.toLowerCase()] = String(v).trim();
        });
        const subjects = Object.keys(bySubj).sort((a, b) => a.localeCompare(b, 'ru')).map((subjectName) => {
            const pMap = bySubj[subjectName];
            const periods = periodDefs.map((pd) => {
                const list = (pMap[pd.key] || []).slice().sort((a, b) => a.date.localeCompare(b.date));
                return { key: pd.key, title: pd.title, avg: weightedAverage(list), fixedMark: null, count: list.length, marks: list };
            }).filter((p) => p.marks.length > 0 || periodDefs.length <= 4);
            const withAvg = periods.filter((p) => p.avg !== null);
            return {
                subjectName,
                overallAvg: withAvg.length ? withAvg.reduce((a, b) => a + b.avg, 0) / withAvg.length : null,
                yearMark: finalBySubj[subjectName.toLowerCase()] || null,
                dynamic: 'NONE',
                periods
            };
        });
        return { subjects, className };
    }

    function neededFives(avg, marks, count, goal) {
        if (!avg || avg >= goal) return 0;
        if (goal >= 5.0) return Infinity;
        let totalW = 0, weightedSum = 0;
        if (marks.length > 0) {
            marks.forEach((m) => {
                const v = parseNumericGrade(m.value);
                if (v !== null) { const w = m.weight > 0 ? m.weight : 1; totalW += w; weightedSum += v * w; }
            });
        }
        if (totalW === 0 && count > 0) { totalW = count; weightedSum = avg * count; }
        if (totalW === 0) return 0;
        return Math.max(1, Math.ceil((goal * totalW - weightedSum) / (5 - goal)));
    }

    // ---------- API Calls ----------
    function clearDiary() {
        state.dashboard = null;
        state.historyCache = {};
        state.lessonDetailsCache = {};
        state.aiMessages = [];
        state.expandedLessonKey = '';
        state.tab = 'diary';
        state.reading = false;
        setLocalMesToken('');
        try { localStorage.removeItem(CACHE_KEY); } catch {}
    }

    async function apiJson(path, body) {
        const resp = await fetch(`${QWIZ_API}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
            const err = new Error(data.detail || `Ошибка HTTP ${resp.status}`);
            if (resp.status === 403 && String(data.detail).includes('QWIZ_BANNED')
                && body.session_token && body.session_token === state.sessionToken) {
                clearDiary();
                state.sessionToken = '';
                state.authFeedback = 'Аккаунт заблокирован';
                try { localStorage.removeItem(WEB_SESSION_KEY); } catch {}
                render();
            }
            err.status = resp.status;
            err.detail = data.detail || '';
            throw err;
        }
        return data;
    }

    function getYearsList() {
        const list = state.dashboard && Array.isArray(state.dashboard.academic_years) ? state.dashboard.academic_years : [];
        if (list.length > 0) return list;
        const now = new Date();
        const sy = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
        return [{ id: null, name: `${sy}/${sy + 1}`, begin_date: `${sy}-09-01`, end_date: `${sy + 1}-06-15`, current_year: true }];
    }

    // ---------- iOS Standalone True Physical Screen Height Sync ----------
    function syncViewportHeight() {
        let h = window.innerHeight;
        const isPortrait = !window.matchMedia || window.matchMedia('(orientation: portrait)').matches;
        if (window.navigator.standalone && window.screen && window.screen.height) {
            const sh = isPortrait
                ? Math.max(window.screen.height, window.screen.width)
                : Math.min(window.screen.height, window.screen.width);
            if (sh >= h && sh - h <= 95) {
                h = sh;
            }
        }
        const vv = window.visualViewport;
        if (vv && h - vv.height > 140) {
            document.documentElement.setAttribute('data-kb-open', '1');
            document.documentElement.style.setProperty('--pwa-app-h', Math.round(vv.height) + 'px');
            return;
        }
        document.documentElement.removeAttribute('data-kb-open');
        document.documentElement.style.setProperty('--pwa-app-h', Math.round(h) + 'px');
    }
    syncViewportHeight();
    window.addEventListener('resize', syncViewportHeight);
    window.addEventListener('orientationchange', () => setTimeout(syncViewportHeight, 120));
    if (window.visualViewport) window.visualViewport.addEventListener('resize', syncViewportHeight);

    // ---------- Direct Browser -> school.mos.ru CORS Client ----------
    function decodeJwtPayload(token) {
        try {
            const parts = String(token || '').trim().split('.');
            if (parts.length !== 3) return null;
            let b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
            while (b64.length % 4) b64 += '=';
            const bin = atob(b64);
            const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
            return JSON.parse(new TextDecoder().decode(bytes));
        } catch {
            return null;
        }
    }

    function getTokenExp(token) {
        const p = decodeJwtPayload(token);
        return p && typeof p.exp === 'number' ? Math.floor(p.exp) : null;
    }

    function isValidMesJwt(token) {
        const t = String(token || '').trim();
        return t.length > 100 && t.startsWith('eyJ') && t.split('.').length === 3;
    }

    function getLocalMesToken() {
        try { return localStorage.getItem(MES_TOKEN_KEY) || ''; } catch { return ''; }
    }

    function setLocalMesToken(token) {
        try {
            if (token) localStorage.setItem(MES_TOKEN_KEY, token.trim());
            else localStorage.removeItem(MES_TOKEN_KEY);
        } catch {}
    }

    async function fetchWithTimeout(url, opts, timeoutMs = 10000) {
        const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
        try {
            return await fetch(url, ctrl ? Object.assign({}, opts, { signal: ctrl.signal }) : opts);
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    async function mesFetch(pathAndQuery, token, extraHeaders = {}, strict = false) {
        // NEVER send 'client-type' — school.mos.ru CORS preflight rejects it with HTTP 400
        const headers = Object.assign({
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + token,
            'auth-token': token,
            'x-mes-subsystem': 'familymp'
        }, extraHeaders);
        try {
            const resp = await fetchWithTimeout('https://school.mos.ru' + pathAndQuery, { method: 'GET', headers }, 18000);
            if (resp.status === 401 || resp.status === 403) {
                if (strict) {
                    const err = new Error('Токен МЭШ устарел');
                    err.status = 401;
                    err.detail = 'MESH_TOKEN_EXPIRED';
                    throw err;
                }
                return null;
            }
            if (!resp.ok) {
                if (strict) throw new Error(`МЭШ HTTP ${resp.status}`);
                return null;
            }
            return await resp.json().catch(() => null);
        } catch (err) {
            if (strict) throw err;
            return null;
        }
    }

    function moscowDateParts() {
        const now = new Date(Date.now() + 3 * 3600 * 1000);
        const y = now.getUTCFullYear();
        const m = String(now.getUTCMonth() + 1).padStart(2, '0');
        const d = String(now.getUTCDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function buildDefaultAcademicYears() {
        const now = new Date();
        const curSy = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
        const arr = [];
        for (let off = 0; off < 5; off++) {
            const sy = curSy - off;
            const ey = sy + 1;
            arr.push({ id: null, name: `${sy}/${ey}`, begin_date: `${sy}-09-01`, end_date: `${ey}-06-15`, current_year: off === 0 });
        }
        return arr;
    }

    async function fetchDirectMesDashboard(token, accountMeta, serverState) {
        const family = await mesFetch('/api/family/mobile/v1/profile', token, {}, true);
        if (!family || typeof family !== 'object') throw new Error('Не удалось получить профиль МЭШ');

        const profObj = family.profile || {};
        const children = Array.isArray(family.children) ? family.children : [];
        const child = children[0] || {};
        const jwt = decodeJwtPayload(token) || {};

        const studentId = child.id;
        if (!studentId) throw new Error('В профиле МЭШ не найден ученик');
        const profileId = Number(profObj.id || child.user_id || studentId || 0);
        const personId = String(child.contingent_guid || jwt.msh || '');
        const mesRole = String(profObj.type || 'student');
        const classUnitId = child.class_unit_id || null;
        const schoolObj = child.school && typeof child.school === 'object' ? child.school : {};
        const schoolId = schoolObj.id || child.school_id || null;
        const contractId = child.contract_id || null;

        const pHdr = profileId ? { 'profile-id': String(profileId) } : {};
        const rHdr = Object.assign({}, pHdr, { 'x-mes-role': mesRole });

        const today = moscowDateParts();
        const yesterday = addDaysIso(today, -1);
        const dow = new Date(today + 'T12:00:00').getDay();
        const monday = addDaysIso(today, dow === 0 ? -6 : 1 - dow);
        const endEvents = addDaysIso(monday, 13);
        const fromMarks = addDaysIso(today, -30);
        const toHw = addDaysIso(today, 7);
        const fromVisits = addDaysIso(today, -14);

        const nonEmpty = (v) => {
            if (!v) return false;
            if (Array.isArray(v)) return v.length > 0;
            if (typeof v === 'object') {
                if (Array.isArray(v.payload)) return v.payload.length > 0;
                if (Array.isArray(v.response)) return v.response.length > 0;
                return Object.keys(v).length > 0;
            }
            return true;
        };

        const rankSubjectsTask = async () => {
            const r1 = await mesFetch(`/api/ej/rating/v1/rank/subjects?personId=${encodeURIComponent(personId)}&date=${today}`, token, rHdr);
            if (nonEmpty(r1)) return r1;
            const r2 = await mesFetch(`/api/ej/rating/v1/rank/subjects?personId=${encodeURIComponent(personId)}&date=${yesterday}`, token, rHdr);
            if (nonEmpty(r2)) return r2;
            return mesFetch(`/api/ej/rating/v1/rank/subjects?personId=${encodeURIComponent(personId)}`, token, rHdr);
        };

        const rankClassTask = async () => {
            if (!classUnitId) return null;
            const r1 = await mesFetch(`/api/ej/rating/v1/rank/class?personId=${encodeURIComponent(personId)}&person_id=${encodeURIComponent(personId)}&classUnitId=${classUnitId}&date=${today}`, token, rHdr);
            if (nonEmpty(r1)) return r1;
            return mesFetch(`/api/ej/rating/v1/rank/class?personId=${encodeURIComponent(personId)}&person_id=${encodeURIComponent(personId)}&classUnitId=${classUnitId}`, token, rHdr);
        };

        const [
            events,
            subjectMarks,
            subjectMarksFull,
            marks,
            homeworks,
            notifications,
            ratingShort,
            ratingSubjects,
            ratingClass,
            visits,
            schoolInfo
        ] = await Promise.all([
            mesFetch(`/api/eventcalendar/v1/api/events?person_ids=${encodeURIComponent(personId)}&begin_date=${monday}&end_date=${endEvents}&expand=marks,homework,absence_reason_id,health_status,nonattendance_reason_id`, token, { 'x-mes-role': mesRole }, true),
            mesFetch(`/api/family/mobile/v1/subject_marks/short?student_id=${studentId}`, token, pHdr),
            mesFetch(`/api/family/mobile/v1/subject_marks?student_id=${studentId}`, token, pHdr),
            mesFetch(`/api/family/mobile/v1/marks?student_id=${studentId}&from=${fromMarks}&to=${today}`, token, pHdr),
            mesFetch(`/api/family/mobile/v1/homeworks/short?student_id=${studentId}&from=${today}&to=${toHw}&sort_column=date&sort_direction=asc`, token, pHdr),
            mesFetch(`/api/family/mobile/v1/notifications/search?student_id=${studentId}`, token, pHdr),
            mesFetch(`/api/ej/rating/v1/rank/rankShort?personId=${encodeURIComponent(personId)}&beginDate=${fromMarks}&endDate=${today}`, token, rHdr),
            rankSubjectsTask(),
            rankClassTask(),
            contractId ? mesFetch(`/api/family/mobile/v1/visits?student_id=${studentId}&contract_id=${contractId}&from=${fromVisits}&to=${today}`, token, pHdr) : Promise.resolve(null),
            (schoolId && classUnitId) ? mesFetch(`/api/family/mobile/v1/school_info?school_id=${schoolId}&class_unit_id=${classUnitId}`, token, pHdr) : Promise.resolve(null)
        ]);

        const name = extractPersonName(child) || String(profObj.name || '') || 'Ученик';
        return {
            state: serverState || state.serverState || { maintenance: false, announcement: {} },
            account: {
                nickname: (accountMeta && accountMeta.nickname) || 'QwizАккаунт',
                avatar_b64: (accountMeta && accountMeta.avatar_b64) || '',
                token_exp: getTokenExp(token)
            },
            profile_id: profileId,
            student_id: studentId,
            profile: {
                profile_id: profileId,
                person_id: personId,
                name,
                school: String(schoolObj.name || ''),
                class: String(child.class_name || ''),
                role: mesRole,
                email: String(profObj.email || ''),
                phone: String(profObj.phone || ''),
                birthday: String(child.birth_date || '')
            },
            events,
            subject_marks: subjectMarks,
            subject_marks_full: subjectMarksFull,
            academic_years: buildDefaultAcademicYears(),
            marks,
            extra: {
                homeworks,
                notifications,
                rating_short: ratingShort,
                rating_subjects: ratingSubjects,
                rating_class: ratingClass,
                visits,
                meals: null,
                school_info: schoolInfo,
                class_members: null
            }
        };
    }

    async function loadDashboard(isManual = false) {
        if (!state.sessionToken) return;
        const loadingSession = state.sessionToken;
        state.loading = true;
        state.errorText = '';
        if (!state.dashboard) {
            const cached = loadJsonLS(CACHE_KEY, null);
            if (cached && cached.data) {
                state.dashboard = cached.data;
                if (!state.selectedDay) state.selectedDay = todayIso();
                state.cacheSavedAt = cached.savedAt || 0;
                state.isOfflineCache = true;
                if (cached.data.state) state.serverState = cached.data.state;
            }
        }
        render();

        // 1. Fetch QwizAccount metadata & server token (short timeout so Render never blocks МЭШ!)
        let accountMeta = (state.dashboard && state.dashboard.account) || { nickname: 'QwizАккаунт', avatar_b64: '' };
        let serverState = state.serverState;
        let serverToken = '';
        let authInvalid = false;

        try {
            const [stRes, profRes, tokRes] = await Promise.all([
                fetchWithTimeout(`${QWIZ_API}/state`, { cache: 'no-store' }, 9000).then((r) => r.ok ? r.json() : null).catch(() => null),
                apiJson('/account/profile/get', { session_token: state.sessionToken }).catch((e) => { if (e && e.status === 401) authInvalid = true; return null; }),
                apiJson('/account/token', { session_token: state.sessionToken }).catch((e) => { if (e && e.status === 401) authInvalid = true; return null; })
            ]);
            if (stRes) serverState = stRes;
            if (profRes) accountMeta = { nickname: profRes.nickname || accountMeta.nickname, avatar_b64: profRes.avatar_b64 || '' };
            if (tokRes && tokRes.access_token) serverToken = String(tokRes.access_token).trim();
        } catch {}

        if (loadingSession !== state.sessionToken) { state.loading = false; return; }
        if (serverState) state.serverState = serverState;
        if (serverState?.maintenance) {
            if (!state.selectedDay) state.selectedDay = todayIso();
            state.loading = false;
            render();
            return;
        }

        if (authInvalid) {
            clearDiary();
            state.sessionToken = '';
            try { localStorage.removeItem(WEB_SESSION_KEY); } catch {}
            state.authFeedback = 'Сессия истекла. Войдите снова.';
            state.authOk = false;
            state.loading = false;
            render();
            return;
        }

        // 2. Choose the freshest valid МЭШ token (local vs server)
        const localToken = getLocalMesToken();
        const localExp = isValidMesJwt(localToken) ? (getTokenExp(localToken) || 0) : -1;
        const serverExp = isValidMesJwt(serverToken) ? (getTokenExp(serverToken) || 0) : -1;
        let activeToken = '';
        if (localExp >= serverExp && localExp > -1) activeToken = localToken;
        else if (serverExp > -1) activeToken = serverToken;

        if (activeToken) {
            setLocalMesToken(activeToken);
            if (activeToken === localToken && localExp > serverExp && state.sessionToken) {
                try { await apiJson('/account/token/sync', {session_token:state.sessionToken,token:activeToken}); }
                catch(err) {
                    if (err.status === 409 || err.status === 403) {
                        clearDiary();
                        state.errorText = err.message;
                        state.loading = false;
                        render();
                        return;
                    }
                }
            }
        }

        const nowSec = Math.floor(Date.now() / 1000);
        const activeExp = activeToken ? getTokenExp(activeToken) : null;
        if (!activeToken || (activeExp !== null && activeExp <= nowSec + 30)) {
            state.tokenExpired = true;
            state.errorText = 'Токен МЭШ устарел. Обновите его через mos.ru или вставьте вручную.';
            state.loading = false;
            render();
            return;
        }

        // 3. Fetch lessons, marks, ratings DIRECTLY from school.mos.ru via browser CORS (~150ms!)
        try {
            const data = await fetchDirectMesDashboard(activeToken, accountMeta, serverState);
            if (state.sessionToken !== loadingSession || state.serverState?.maintenance) return;
            state.dashboard = data;
            state.tokenExpired = false;
            state.isOfflineCache = false;
            state.errorText = '';
            saveJsonLS(CACHE_KEY, { savedAt: Date.now(), data });
            state.cacheSavedAt = Date.now();
            if (!state.selectedYearKey) {
                const yl = getYearsList();
                state.selectedYearKey = (yl.find((y) => y.current_year) || yl[0]).name;
            }
        } catch (err) {
            if (err && (err.detail === 'MESH_TOKEN_EXPIRED' || err.status === 401)) {
                state.tokenExpired = true;
                state.errorText = 'Токен МЭШ устарел. Обновите его через mos.ru или вставьте вручную.';
            } else if (state.dashboard) {
                state.isOfflineCache = true;
                state.errorText = isManual ? 'Не удалось обновить данные — показан кэш.' : '';
            } else {
                state.errorText = (err && err.message) || 'Не удалось связаться с school.mos.ru.';
            }
        } finally {
            state.loading = false;
            render();
        }
    }

    async function fetchServerStateOnly() {
        try {
            const resp = await fetchWithTimeout(`${QWIZ_API}/state`, { cache: 'no-store' }, 9000);
            if (resp.ok) { state.serverState = await resp.json(); render(); }
        } catch {}
    }

    async function ensureLessonDetails(lesson) {
        if (state.serverState?.maintenance || !state.dashboard || !lesson || !lesson.eventId) return;
        const key = `${lesson.eventId}_${lesson.replaced ? '1' : '0'}`;
        if (state.lessonDetailsCache[key]) return;
        state.lessonDetailsCache[key] = { loading: true, teacher: '', replacementTeacher: '' };
        render();
        const token = getLocalMesToken();
        const pHdr = state.dashboard.profile_id ? { 'profile-id': String(state.dashboard.profile_id) } : {};
        try {
            const src = (!lesson.replaced && lesson.source && String(lesson.source).toUpperCase() === 'FACT') ? 'FACT' : 'PLAN';
            const plan = await mesFetch(`/api/family/mobile/v1/lesson_schedule_items/${lesson.eventId}?student_id=${state.dashboard.student_id}&type=${src}`, token, pHdr);
            const teacher = plan ? extractPersonName(plan.original_teacher || plan.plan_teacher || plan.teacher) : '';
            let replacementTeacher = '';
            if (lesson.replaced) {
                const fact = await mesFetch(`/api/family/mobile/v1/lesson_schedule_items/${lesson.eventId}?student_id=${state.dashboard.student_id}&type=FACT`, token, pHdr);
                if (fact) replacementTeacher = extractPersonName(fact.teacher);
            }
            state.lessonDetailsCache[key] = { loading: false, teacher, replacementTeacher };
        } catch {
            state.lessonDetailsCache[key] = { loading: false, teacher: '', replacementTeacher: '' };
        }
        render();
    }

    async function handleSelectYear(year) {
        state.selectedYearKey = year.name;
        state.marksPeriod = 'ALL';
        state.historyError = '';
        if (year.current_year || state.historyCache[year.name] || !state.dashboard) { render(); return; }
        state.loadingYearKey = year.name;
        render();
        const token = getLocalMesToken();
        const sid = state.dashboard.student_id;
        const pHdr = state.dashboard.profile_id ? { 'profile-id': String(state.dashboard.profile_id) } : {};
        try {
            const dStart = new Date((year.begin_date || '') + 'T12:00:00');
            const dEnd = new Date((year.end_date || '') + 'T12:00:00');
            const totalMs = Math.max(86400000, dEnd.getTime() - dStart.getTime());
            const isoOf = (ms) => new Date(ms).toISOString().slice(0, 10);
            const c1End = isoOf(dStart.getTime() + totalMs / 3);
            const c2Start = addDaysIso(c1End, 1);
            const c2End = isoOf(dStart.getTime() + (totalMs * 2) / 3);
            const c3Start = addDaysIso(c2End, 1);

            const [periodsSched, m1, m2, m3] = await Promise.all([
                mesFetch(`/api/family/mobile/v1/periods_schedules?student_id=${sid}&from=${year.begin_date}&to=${year.end_date}`, token, pHdr),
                mesFetch(`/api/family/mobile/v1/marks?student_id=${sid}&from=${year.begin_date}&to=${c1End}`, token, pHdr),
                mesFetch(`/api/family/mobile/v1/marks?student_id=${sid}&from=${c2Start}&to=${c2End}`, token, pHdr),
                mesFetch(`/api/family/mobile/v1/marks?student_id=${sid}&from=${c3Start}&to=${year.end_date}`, token, pHdr)
            ]);
            const seen = new Set();
            const merged = [];
            [m1, m2, m3].forEach((chunk) => {
                const arr = Array.isArray(chunk) ? chunk : ((chunk && (chunk.payload || chunk.response)) || []);
                arr.forEach((item) => {
                    const k = item && item.id ? `id:${item.id}` : `${item && item.subject_name}|${item && item.date}|${item && item.value}`;
                    if (!seen.has(k)) { seen.add(k); merged.push(item); }
                });
            });
            state.historyCache[year.name] = normalizeHistoricalYear({ class_name: '', progress: null, periods_schedules: periodsSched, marks: merged, final_marks: [] }, year);
        } catch (err) {
            state.historyError = (err && err.message) || 'Не удалось загрузить архив оценок';
        } finally {
            state.loadingYearKey = '';
            render();
        }
    }

    async function fetchCommunityThemes() {
        state.catalogLoading = true;
        state.catalogError = '';
        render();
        try {
            const resp = await fetch(CATALOG_URL, { cache: 'no-store' });
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const data = await resp.json();
            state.communityThemes = Array.isArray(data.themes) ? data.themes : (Array.isArray(data) ? data : []);
        } catch (err) {
            state.catalogError = `Не удалось загрузить каталог: ${err.message}`;
        } finally {
            state.catalogLoading = false;
            render();
        }
    }

    async function installCommunityTheme(entry) {
        state.installingThemeId = entry.id;
        render();
        try {
            const resp = await fetch(entry.downloadUrl, { cache: 'no-store' });
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const theme = await resp.json();
            if (theme.format !== 'qwiztheme' || !theme.id || !theme.colors) throw new Error('Некорректный формат .qwiztheme.json');
            saveCustomTheme(theme);
            selectTheme(theme.id);
        } catch (err) {
            alert(err.message || 'Ошибка установки темы');
        } finally {
            state.installingThemeId = '';
            render();
        }
    }

    function saveCustomTheme(theme) {
        const clean = Object.assign({}, theme, { builtin: false });
        const idx = state.customThemes.findIndex((t) => t.id === clean.id);
        if (idx >= 0) state.customThemes[idx] = clean;
        else state.customThemes.push(clean);
        saveJsonLS(CUSTOM_THEMES_KEY, state.customThemes);
    }

    function deleteCustomTheme(id) {
        state.customThemes = state.customThemes.filter((t) => t.id !== id);
        saveJsonLS(CUSTOM_THEMES_KEY, state.customThemes);
        if (state.activeThemeId === id) selectTheme('dark');
        else render();
    }

    function exportThemeJson(t) {
        const clean = Object.assign({}, t);
        delete clean.builtin;
        const blob = new Blob([JSON.stringify(clean, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${clean.id || 'theme'}.qwiztheme.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    function buildAiContext() {
        const d = state.dashboard;
        if (!d) return '';
        const byDate = groupEventsByDate(d.events);
        const parts = [];
        if (state.selectedDay && byDate[state.selectedDay]) {
            const ls = byDate[state.selectedDay].map((l) => `  • ${l.time} ${l.subject}${l.homework ? ' — ДЗ: ' + l.homework : ''}${l.grades.length ? ' [оценки: ' + l.grades.join(', ') + ']' : ''}`);
            parts.push(`ВЫБРАННЫЙ ДЕНЬ (${prettyDayLong(state.selectedDay)}):\n${ls.join('\n')}`);
        }
        const schedLines = [];
        Object.keys(byDate).forEach((dayStr) => {
            if (dayStr === 'no-date') return;
            schedLines.push(`\n### ${prettyDayShort(dayStr)}`);
            byDate[dayStr].forEach((l) => {
                schedLines.push(`  • ${l.time} ${l.subject}${l.cabinet ? ` (${l.cabinet})` : ''}${l.replaced ? ' [ЗАМЕНА]' : ''}${l.grades.length ? ` [оценки: ${l.grades.join(', ')}]` : ''}`);
                if (l.homework) schedLines.push(`      ДЗ: ${l.homework}`);
            });
        });
        if (schedLines.length) parts.push('РАСПИСАНИЕ И ДОМАШКИ:\n' + schedLines.join('\n'));
        const sp = Array.isArray(d.subject_marks) ? d.subject_marks : ((d.subject_marks && d.subject_marks.payload) || []);
        if (sp.length) parts.push('СРЕДНИЕ БАЛЛЫ:\n' + sp.map((s) => s.average ? `  • ${s.subject_name}: ${s.average}` : `  • ${s.subject_name}: —`).join('\n'));
        if (d.profile) parts.push(`ПРОФИЛЬ: ${d.profile.name || ''}, ${d.profile.class || ''}, ${d.profile.school || ''}`);
        return parts.join('\n\n');
    }

    async function sendAiQuestion(questionText) {
        const q = String(questionText || '').trim();
        if (!q || state.aiBusy) return;
        if (q === SECRET_CODE) {
            state.aiUnrestricted = !state.aiUnrestricted;
            state.aiMessages.push({ role: 'ai', text: state.aiUnrestricted ? 'Developer Mode активирован.' : 'Developer Mode выключен.' });
            render();
            return;
        }
        state.aiMessages.push({ role: 'user', text: q });
        state.aiBusy = true;
        render();
        scrollAiBottom();
        try {
            const res = await apiJson('/ask', { question: q, context: buildAiContext(), unrestricted: state.aiUnrestricted });
            state.aiMessages.push({ role: 'ai', text: res.answer || 'Пустой ответ от ИИ.' });
        } catch (err) {
            state.aiMessages.push({ role: 'ai', text: `Ошибка ИИ: ${err.message || 'нет связи'}` });
        } finally {
            state.aiBusy = false;
            render();
            scrollAiBottom();
        }
    }

    function scrollAiBottom() {
        setTimeout(() => { const b = document.getElementById('pwaAiMsgs'); if (b) b.scrollTop = b.scrollHeight; }, 25);
    }

    function askAiAbout(prompt) {
        state.tab = 'ai';
        render();
        sendAiQuestion(prompt);
    }

    function resizeImageToBase64(file, maxSize = 320) {
        return new Promise((resolve, reject) => {
            const r = new FileReader();
            r.onerror = () => reject(new Error('Не удалось прочитать фото'));
            r.onload = () => {
                const img = new Image();
                img.onerror = () => reject(new Error('Неподдерживаемый формат'));
                img.onload = () => {
                    const sc = Math.min(1, maxSize / Math.max(img.width, img.height));
                    const w = Math.max(1, Math.round(img.width * sc));
                    const h = Math.max(1, Math.round(img.height * sc));
                    const c = document.createElement('canvas');
                    c.width = w; c.height = h;
                    c.getContext('2d').drawImage(img, 0, 0, w, h);
                    const du = c.toDataURL('image/jpeg', 0.84);
                    resolve(du.includes(',') ? du.split(',')[1] : du);
                };
                img.src = String(r.result || '');
            };
            r.readAsDataURL(file);
        });
    }

    // ---------- Touch Swipe for Diary ----------
    let tStartX = 0, tStartY = 0;
    function attachSwipe(node) {
        node.addEventListener('touchstart', (e) => {
            if (!e.touches || !e.touches[0]) return;
            tStartX = e.touches[0].clientX;
            tStartY = e.touches[0].clientY;
        }, { passive: true });
        node.addEventListener('touchend', (e) => {
            if (!e.changedTouches || !e.changedTouches[0] || state.diaryViewMode !== 'day') return;
            const dx = e.changedTouches[0].clientX - tStartX;
            const dy = e.changedTouches[0].clientY - tStartY;
            if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.6) {
                const mon0 = getCurrentMondayIso();
                const next = addDaysIso(state.selectedDay, dx < 0 ? 1 : -1);
                if (next >= mon0 && next <= addDaysIso(mon0, 13)) {
                    state.selectedDay = next;
                    state.weekOffset = next >= addDaysIso(mon0, 7) ? 1 : 0;
                    state.expandedLessonKey = '';
                    render();
                }
            }
        }, { passive: true });
    }

    // ---------- Shared Nav Items ----------
    const NAV_ITEMS = [
        { id: 'diary', label: 'Дневник', icon: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z' },
        { id: 'marks', label: 'Оценки', icon: 'M18 20V10M12 20V4M6 20v-6' },
        { id: 'overview', label: 'Обзор', icon: ['M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z', 'M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z'] },
        { id: 'ai', label: 'ИИ', icon: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z' },
        { id: 'settings', label: 'Настройки', icon: ['M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'] }
    ];

    function buildDockEl(extraClass) {
        const dock = el('nav', 'pwa-dock' + (extraClass ? ' ' + extraClass : ''));
        dock.setAttribute('aria-label', 'Навигация QwizМЭШ');
        const slider = el('div', 'pwa-dock-slider');
        slider.setAttribute('aria-hidden', 'true');
        dock.appendChild(slider);
        const activeIdx = Math.max(0, NAV_ITEMS.findIndex((x) => x.id === state.tab));
        dock.style.setProperty('--active-idx', String(activeIdx));
        NAV_ITEMS.forEach((it, idx) => {
            const btn = el('button', 'pwa-dock-btn' + (state.tab === it.id ? ' active' : ''));
            btn.type = 'button';
            btn.dataset.tabId = it.id;
            btn.dataset.tabIdx = String(idx);
            btn.append(svgEl(it.icon, 18), el('span', '', it.label));
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (state.tab === it.id) return;
                state.tab = it.id;
                updateDockActiveVisual(dock);
                if (it.id === 'settings' && state.settingsSubTab === 'catalog' && state.communityThemes.length === 0) fetchCommunityThemes();
                render();
            });
            dock.appendChild(btn);
        });
        return dock;
    }

    function updateDockActiveVisual(dock) {
        if (!dock) return;
        const activeIdx = Math.max(0, NAV_ITEMS.findIndex((x) => x.id === state.tab));
        dock.style.setProperty('--active-idx', String(activeIdx));
        dock.querySelectorAll('.pwa-dock-btn').forEach((b) => {
            b.classList.toggle('active', b.dataset.tabId === state.tab);
        });
    }

    function getNotificationsList() {
        const raw = state.dashboard && state.dashboard.extra && state.dashboard.extra.notifications;
        const list = Array.isArray(raw) ? raw : ((raw && (raw.payload || raw.response || raw.items)) || []);
        return Array.isArray(list) ? list : [];
    }

    // ---------- Topbar ----------
    function renderTopbar() {
        const bar = el('header', 'pwa-topbar');
        const brandBtn = el('button', 'pwa-brand-btn');
        brandBtn.type = 'button';
        brandBtn.setAttribute('title', 'QwizМЭШ');
        const wm = el('span', 'pwa-wordmark');
        brandBtn.append(
            wm,
            el('span', 'pwa-ver-pill', '1.1R'),
            el('span', pwaStateInfo.isRealStandalone ? 'pwa-mode-badge' : 'pwa-mode-badge is-web', pwaStateInfo.isRealStandalone ? 'Web App' : 'Preview')
        );
        brandBtn.addEventListener('click', () => {
            const now = Date.now();
            const next = now - state.logoLastClick < 1500 ? state.logoClicks + 1 : 1;
            state.logoLastClick = now;
            if (next >= 3) {
                state.logoClicks = 0;
                const st = state.serverState || {};
                const ann = st.announcement || {};
                state.adminDraft = { maintenance: Boolean(st.maintenance), enabled: Boolean(ann.enabled), title: ann.title || '', text: ann.text || '', image_b64: ann.image_b64 || '', image_height: Number(ann.image_height || 150) };
                state.adminStatus = '';
                state.adminSheetOpen = true;
                render();
            } else {
                state.logoClicks = next;
            }
        });

        const actions = el('div', 'pwa-top-actions');
        if (pwaStateInfo.isPreviewParam) {
            const sl = el('a', 'pwa-site-link', 'Сайт');
            sl.href = '?site=1';
            actions.appendChild(sl);
        }

        const themeBtn = el('button', 'pwa-icon-btn');
        themeBtn.type = 'button';
        themeBtn.setAttribute('aria-label', 'Выбрать тему');
        themeBtn.appendChild(svgEl(['M12 22a10 10 0 1 1 10-10c0 2.76-2.24 4-5 4h-1.5a1.5 1.5 0 0 0-1.5 1.5c0 .4.16.78.44 1.06.28.28.44.66.44 1.06A2.38 2.38 0 0 1 12 22z'], 17));
        themeBtn.addEventListener('click', () => { state.themeSheetOpen = true; render(); });

        const notifs = getNotificationsList();
        const bellBtn = el('button', 'pwa-icon-btn allow-overflow');
        bellBtn.type = 'button';
        bellBtn.setAttribute('aria-label', 'Уведомления МЭШ');
        bellBtn.appendChild(svgEl(['M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9', 'M13.73 21a2 2 0 0 1-3.46 0'], 17));
        if (notifs.length > 0) bellBtn.appendChild(el('span', 'pwa-badge-dot', notifs.length > 9 ? '9+' : String(notifs.length)));
        bellBtn.addEventListener('click', () => { state.notifOpen = true; render(); });

        const refBtn = el('button', 'pwa-icon-btn' + (state.loading ? ' spinning' : ''));
        refBtn.type = 'button';
        refBtn.setAttribute('aria-label', 'Обновить');
        refBtn.appendChild(svgEl(['M21 12a9 9 0 1 1-2.64-6.36', 'M21 3v6h-6'], 16));
        refBtn.addEventListener('click', () => loadDashboard(true));

        const profBtn = el('button', 'pwa-icon-btn');
        profBtn.type = 'button';
        profBtn.setAttribute('aria-label', 'QwizАккаунт');
        const acct = (state.dashboard && state.dashboard.account) || {};
        if (acct.avatar_b64 && /^[A-Za-z0-9+/=]+$/.test(acct.avatar_b64)) {
            const img = document.createElement('img');
            img.src = 'data:image/jpeg;base64,' + acct.avatar_b64;
            img.alt = 'Аватар';
            profBtn.appendChild(img);
        } else {
            profBtn.appendChild(svgEl(['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'], 17));
        }
        profBtn.addEventListener('click', () => { state.profileSheetOpen = true; render(); });

        actions.append(themeBtn, bellBtn, refBtn, profBtn);
        bar.append(brandBtn, actions);
        return bar;
    }

    // ---------- Auth Screen ----------
    function renderAuthScreen() {
        const wrap = el('div', 'pwa-auth-wrap');
        const hero = el('div', 'pwa-auth-hero');
        const icon = document.createElement('img');
        icon.src = 'icons/icon-180.png';
        icon.alt = 'QwizМЭШ';
        icon.className = 'pwa-auth-icon';
        hero.append(icon, el('h1', '', 'QwizМЭШ 1.1R'), el('p', '', 'Войдите в QwizАккаунт: расписание, оценки и архив, обзор, ИИ и QwizThemes — 1 в 1 как на ПК.'));
        wrap.appendChild(hero);

        const card = el('div', 'pwa-card');
        const seg = el('div', 'pwa-seg');
        seg.style.marginBottom = '11px';
        [['login', 'Вход'], ['register', 'Регистрация'], ['rebind', 'Токен']].forEach(([m, lbl]) => {
            const b = el('button', state.authMode === m ? 'active' : '', lbl);
            b.type = 'button';
            b.addEventListener('click', () => { state.authMode = m; state.authFeedback = ''; render(); });
            seg.appendChild(b);
        });
        card.appendChild(seg);

        const form = el('form');
        const nickIn = el('input', 'pwa-input'); nickIn.placeholder = 'Никнейм'; nickIn.required = true; nickIn.autocomplete = 'username';
        const passIn = el('input', 'pwa-input'); passIn.type = 'password'; passIn.placeholder = 'Пароль (от 8 символов)'; passIn.required = true;
        form.append(el('label', 'pwa-field-label', 'Никнейм QwizАккаунта'), nickIn, el('label', 'pwa-field-label', 'Пароль'), passIn);
        let tokIn = null;
        if (state.authMode !== 'login') {
            const mosBtn = el('button', 'pwa-btn pwa-btn-primary', 'Получить доступ через mos.ru');
            mosBtn.type = 'button';
            mosBtn.style.marginBottom = '10px';
            mosBtn.addEventListener('click', () => openMosAuthSheet());
            form.appendChild(mosBtn);
            tokIn = el('input', 'pwa-input'); tokIn.placeholder = 'Или вставьте eyJ... токен'; tokIn.required = true;
            if (state.pendingMosToken) tokIn.value = state.pendingMosToken;
            form.append(el('label', 'pwa-field-label', 'AUPD_TOKEN из МЭШ'), tokIn);
        }
        const subBtn = el('button', 'pwa-btn pwa-btn-primary', state.authBusy ? 'Подключение…' : state.authMode === 'register' ? 'Создать QwizАккаунт' : state.authMode === 'rebind' ? 'Обновить токен и войти' : 'Войти');
        subBtn.type = 'submit'; subBtn.disabled = state.authBusy;
        form.appendChild(subBtn);
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            state.authBusy = true; state.authFeedback = 'Проверка…'; state.authOk = null; render();
            try {
                const payload = { nickname: nickIn.value.trim(), password: passIn.value };
                let res;
                if (state.authMode === 'register') res = await apiJson('/register', Object.assign(payload, { token: tokIn.value.trim() }));
                else if (state.authMode === 'rebind') res = await apiJson('/account/rebind', Object.assign(payload, { token: tokIn.value.trim() }));
                else res = await apiJson('/login', payload);
                if (res && res.session_token) {
                    clearDiary();
                    state.sessionToken = res.session_token;
                    try { localStorage.setItem(WEB_SESSION_KEY, res.session_token); } catch {}
                    state.authFeedback = ''; state.authBusy = false;
                    await loadDashboard(true);
                    return;
                }
            } catch (err) {
                state.authFeedback = err.message || 'Ошибка входа';
                state.authOk = false;
            } finally {
                state.authBusy = false; render();
            }
        });
        card.appendChild(form);
        if (state.authFeedback) {
            const fb = el('div', 'pwa-feedback', state.authFeedback);
            fb.style.color = state.authOk === true ? 'var(--grade5)' : state.authOk === false ? 'var(--grade2)' : 'var(--muted)';
            card.appendChild(fb);
        }
        const hd = el('details', 'pwa-helper-details');
        hd.append(el('summary', '', 'Нужен ли токен?'), el('p', '', 'Если вы уже вошли в QwizМЭШ на компьютере — токен на телефоне НЕ нужен! Просто введите никнейм и пароль во вкладке «Вход».'));
        card.appendChild(hd);
        wrap.appendChild(card);

        if (pwaStateInfo.isPreviewParam) {
            const back = el('a', 'pwa-btn pwa-btn-ghost', 'Вернуться на сайт');
            back.href = '?site=1';
            wrap.appendChild(back);
        }
        return wrap;
    }

    // ---------- Banners ----------
    function renderBanners(main) {
        const ann = state.serverState && state.serverState.announcement;
        if (!state.announceDismissed && ann && ann.enabled && (ann.title || ann.text || ann.image_b64)) {
            const b = el('div', 'pwa-banner announce');
            const body = el('div');
            body.style.flex = '1';
            if (ann.title) body.appendChild(el('strong', '', String(ann.title)));
            if (ann.text) body.appendChild(el('div', '', String(ann.text)));
            if (ann.image_b64 && /^[A-Za-z0-9+/=]+$/.test(ann.image_b64)) {
                const img = document.createElement('img');
                img.src = 'data:image/png;base64,' + ann.image_b64;
                img.alt = 'Объявление';
                img.className = 'pwa-announce-img';
                img.style.maxHeight = `${Math.max(50, Math.min(260, Number(ann.image_height || 150)))}px`;
                body.appendChild(img);
            }
            const x = el('button', 'pwa-banner-close', '×');
            x.type = 'button';
            x.addEventListener('click', () => { state.announceDismissed = true; render(); });
            b.append(body, x);
            main.appendChild(b);
        }

        if (state.tokenExpired) {
            const b = el('div', 'pwa-banner warn');
            const body = el('div');
            body.append(el('strong', '', 'Токен МЭШ устарел'), el('div', '', 'Обновите вход через mos.ru за пару секунд или откройте QwizМЭШ на ПК.'));
            const go = el('button', 'pwa-btn pwa-btn-primary pwa-btn-sm', 'mos.ru');
            go.type = 'button';
            go.addEventListener('click', () => openMosAuthSheet());
            b.append(body, go);
            main.appendChild(b);
        } else if (state.isOfflineCache && state.cacheSavedAt) {
            const tm = new Date(state.cacheSavedAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
            const b = el('div', 'pwa-banner warn');
            b.appendChild(el('span', '', state.loading ? `Кэш от ${tm} · Обновление…` : `Офлайн-кэш от ${tm}`));
            main.appendChild(b);
        } else if (state.errorText && !state.dashboard) {
            const b = el('div', 'pwa-banner warn');
            b.appendChild(el('span', '', state.errorText));
            main.appendChild(b);
        }
    }

    // ---------- Seamless About Footer (div to avoid global site footer bg) ----------
    function renderAboutFooter() {
        const foot = el('div', 'pwa-about-footer');
        foot.appendChild(el('div', 'pwa-about-divider'));
        const row = el('div', 'pwa-about-links');
        row.appendChild(el('strong', '', 'О нас'));
        const mkLink = (href, label, imgSrc) => {
            const a = el('a', 'pwa-about-link');
            a.href = href; a.target = '_blank'; a.rel = 'noopener';
            if (imgSrc) {
                const i = document.createElement('img');
                i.src = imgSrc; i.alt = ''; i.style.width = '14px'; i.style.height = '14px'; i.style.borderRadius = '3px';
                a.appendChild(i);
            }
            a.appendChild(document.createTextNode(label));
            return a;
        };
        row.append(
            mkLink('https://github.com/idk1365/MESH', 'GitHub (idk1365)'),
            mkLink('https://github.com/OctoDiary/OctoDiary', 'OctoDiary API', 'icons/octodiary_icon.png'),
            mkLink('https://github.com/idk1365/QwizThemes', 'QwizThemes'),
            mkLink('https://idk1365.github.io/MESH-Site/?site=1', 'Сайт')
        );
        foot.append(row, el('div', 'pwa-about-divider'), el('div', '', '© 2026 QwizМЭШ · 1.1R · Работает на базе OctoDiary API'));
        return foot;
    }

    // ---------- Tab 1: ДНЕВНИК (DiaryPage 1-to-1) ----------
    function buildDaysStrip(byDate) {
        const mon0 = getCurrentMondayIso();
        const today = todayIso();
        const strip = el('div', 'pwa-day-strip');
        const wdLabels = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
        const ws = addDaysIso(mon0, state.weekOffset * 7);
        for (let i = 0; i < 7; i++) {
            const dIso = addDaysIso(ws, i);
            const lessons = byDate[dIso] || [];
            const hasGrades = lessons.some((l) => l.grades.length > 0);
            const pill = el('button', 'pwa-day-pill' + (dIso === state.selectedDay ? ' active' : '') + (dIso === today ? ' is-today' : ''));
            pill.type = 'button';
            pill.append(el('span', 'wd', wdLabels[i]), el('span', 'num', String(new Date(dIso + 'T12:00:00').getDate())));
            const dots = el('span', 'dots');
            if (dIso === today) dots.appendChild(el('span', 'dot today'));
            else if (lessons.length > 0) dots.appendChild(el('span', 'dot'));
            if (hasGrades) dots.appendChild(el('span', 'dot grade'));
            pill.appendChild(dots);
            pill.addEventListener('click', () => {
                state.selectedDay = dIso;
                state.diaryViewMode = 'day';
                state.expandedLessonKey = '';
                render();
            });
            strip.appendChild(pill);
        }
        return strip;
    }

    function renderDiaryTab(main, shellExtraWrap) {
        const byDate = state.dashboard ? groupEventsByDate(state.dashboard.events) : {};
        const mon0 = getCurrentMondayIso();
        const today = todayIso();
        const daysPos = state.settings.days_position || 'top';

        // Toolbar: Day/Week, Today, Week switch, ЦДЗ
        const toolbar = el('div', 'pwa-diary-toolbar');
        const leftGrp = el('div');
        leftGrp.style.display = 'flex'; leftGrp.style.gap = '5px'; leftGrp.style.flexWrap = 'wrap';
        const mkT = (label, active, onClick) => {
            const b = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm' + (active ? ' active' : ''), label);
            b.type = 'button'; b.addEventListener('click', onClick); return b;
        };
        leftGrp.append(
            mkT('День', state.diaryViewMode === 'day', () => { state.diaryViewMode = 'day'; render(); }),
            mkT('Неделя', state.diaryViewMode === 'week', () => { state.diaryViewMode = 'week'; render(); }),
            mkT('Сегодня', false, () => { state.selectedDay = today; state.weekOffset = 0; state.diaryViewMode = 'day'; render(); }),
            mkT(state.weekOffset === 0 ? 'След. нед.' : 'Эта нед.', false, () => {
                state.weekOffset = state.weekOffset === 0 ? 1 : 0;
                const ws = addDaysIso(mon0, state.weekOffset * 7);
                state.selectedDay = (today >= ws && today <= addDaysIso(ws, 6)) ? today : ws;
                render();
            })
        );
        const cdzBtn = el('a', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'ЦДЗ');
        cdzBtn.href = 'https://uchebnik.mos.ru/'; cdzBtn.target = '_blank'; cdzBtn.rel = 'noopener';
        toolbar.append(leftGrp);
        if (!state.serverState?.maintenance) toolbar.append(cdzBtn);
        main.appendChild(toolbar);

        const layout = el('div', 'pwa-diary-layout days-' + daysPos);
        if (daysPos === 'top' || daysPos === 'left') {
            layout.appendChild(buildDaysStrip(byDate));
        } else if (daysPos === 'bottom') {
            const bBar = el('div', 'pwa-days-bottom-bar');
            const inner = el('div', 'pwa-days-bottom-inner');
            inner.appendChild(buildDaysStrip(byDate));
            bBar.appendChild(inner);
            shellExtraWrap.appendChild(bBar);
        }

        const feed = el('div', 'pwa-lessons');
        attachSwipe(feed);

        const ws = addDaysIso(mon0, state.weekOffset * 7);
        const displayDays = state.diaryViewMode === 'week'
            ? [0, 1, 2, 3, 4, 5, 6].map((i) => addDaysIso(ws, i)).filter((d) => (byDate[d] || []).length > 0)
            : [state.selectedDay];

        if (state.loading && !state.dashboard) {
            feed.appendChild(el('div', 'pwa-empty', 'Загружаем расписание из МЭШ…'));
        } else if (!displayDays.length) {
            feed.appendChild(el('div', 'pwa-empty', 'На выбранный период уроков нет.'));
        } else {
            displayDays.forEach((dayStr) => {
                const lessons = byDate[dayStr] || [];
                const statuses = computeLessonStatuses(lessons);
                const dh = el('div', 'pwa-day-header');
                const dl = el('div');
                dl.append(el('h2', '', prettyDayLong(dayStr)), el('div', 'pwa-day-meta', lessons.length ? `${lessons.length} ур.${lessons[0].sT ? ' · ' + lessons[0].sT : ''}${lessons[lessons.length - 1].fT ? ' – ' + lessons[lessons.length - 1].fT : ''}` : 'Выходной'));
                dh.appendChild(dl);
                if (lessons.length) {
                    const sumBtn = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'Сводка ДЗ');
                    sumBtn.type = 'button';
                    sumBtn.style.borderStyle = 'dashed';
                    sumBtn.style.color = 'var(--primary-soft)';
                    sumBtn.addEventListener('click', () => askAiAbout(`Сделай краткую и понятную сводку ДЗ на ${prettyDayLong(dayStr)}.`));
                    if (!state.serverState?.maintenance) dh.appendChild(sumBtn);
                }
                feed.appendChild(dh);

                if (!lessons.length) {
                    feed.appendChild(el('div', 'pwa-card pwa-empty', 'Уроков нет — можно отдохнуть!'));
                } else {
                    lessons.forEach((lesson, idx) => {
                        if (idx > 0) {
                            const br = timeDiffMin(lessons[idx - 1].finishIso, lesson.startIso);
                            if (br > 0 && br <= 90) {
                                const txt = state.settings.show_time_scale && lessons[idx - 1].fT && lesson.sT
                                    ? `Перемена ${br} мин · ${lessons[idx - 1].fT}–${lesson.sT}`
                                    : `Перемена ${br} мин`;
                                feed.appendChild(el('div', 'pwa-break-pill', txt));
                            }
                        }
                        const key = `${dayStr}_${lesson.eventId || idx}`;
                        const isExp = state.expandedLessonKey === key;
                        const stFlag = statuses[idx] || '';
                        const card = el('div', 'pwa-lesson-card' + (state.settings.compact_cards ? ' compact' : '') + (stFlag === 'current' ? ' is-current' : stFlag === 'next' ? ' is-next' : ''));

                        const head = el('button', 'pwa-lesson-head');
                        head.setAttribute('aria-expanded', String(isExp));
                        head.type = 'button';
                        head.appendChild(el('span', 'pwa-lesson-num', String(lesson.num)));
                        const body = el('div', 'pwa-lesson-body');
                        const top = el('div', 'pwa-lesson-top');
                        top.appendChild(el('div', 'pwa-lesson-subj', lesson.subject));
                        if (lesson.grades.length) {
                            const gr = el('div', 'pwa-grades');
                            lesson.grades.forEach((g) => {
                                const ch = el('span', 'pwa-grade-chip', g);
                                applyGradeStyle(ch, g);
                                gr.appendChild(ch);
                            });
                            top.appendChild(gr);
                        }
                        body.appendChild(top);

                        const meta = el('div', 'pwa-lesson-meta');
                        if (state.settings.show_time_scale && lesson.time) meta.appendChild(el('span', '', lesson.time));
                        if (lesson.cabinet) meta.appendChild(el('span', '', `· ${lesson.cabinet}`));
                        if (stFlag === 'current') meta.appendChild(el('span', 'pwa-tag live', 'ИДЁТ'));
                        if (stFlag === 'next') meta.appendChild(el('span', 'pwa-tag next', 'ДАЛЕЕ'));
                        if (lesson.replaced) meta.appendChild(el('span', 'pwa-tag replaced', 'ЗАМЕНА'));
                        if (lesson.hasCdz) meta.appendChild(el('span', 'pwa-tag cdz', 'ЦДЗ'));
                        if (lesson.materialCount > 0) meta.appendChild(el('span', '', `📎 ${lesson.materialCount}`));
                        body.appendChild(meta);

                        if (!isExp && lesson.homework) body.appendChild(el('div', 'pwa-hw-preview', lesson.homework));
                        head.appendChild(body);
                        head.addEventListener('click', () => {
                            state.expandedLessonKey = isExp ? '' : key;
                            if (!isExp) ensureLessonDetails(lesson);
                            render();
                        });
                        card.appendChild(head);

                        if (isExp) {
                            const det = el('div', 'pwa-lesson-detail');
                            const dk = `${lesson.eventId}_${lesson.replaced ? '1' : '0'}`;
                            const dCache = state.lessonDetailsCache[dk];
                            const teacher = dCache?.teacher || (!lesson.replaced ? lesson.teacher : '');
                            const rTeacher = dCache?.replacementTeacher || lesson.replacementTeacher || (lesson.replaced && lesson.source === 'FACT' ? lesson.teacher : '');
                            if (dCache && dCache.loading) det.appendChild(el('div', 'pwa-detail-label', 'Загрузка учителя…'));
                            else if (teacher || rTeacher || lesson.replaced) {
                                const tr = el('div');
                                tr.append(el('div', 'pwa-detail-label', lesson.replaced ? 'Основной учитель' : 'Учитель'),
                                    el('div', '', teacher && teacher !== rTeacher ? teacher : 'Нет данных в плане'));
                                if (lesson.replaced) tr.append(el('div','pwa-detail-label','Заменяет'),el('div','',rTeacher || 'Нет данных'));
                                det.appendChild(tr);
                            }
                            const hwBox = el('div');
                            hwBox.append(el('div', 'pwa-detail-label', 'Домашнее задание'), el('div', '', lesson.homework || 'Не указано.'));
                            det.appendChild(hwBox);
                            const ar = el('div'); ar.style.display = 'flex'; ar.style.gap = '7px'; ar.style.flexWrap = 'wrap';
                            if (lesson.homework) {
                                const cp = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'Копировать ДЗ');
                                cp.type = 'button';
                                cp.addEventListener('click', () => {
                                    if (navigator.clipboard) navigator.clipboard.writeText(lesson.homework).catch(() => {});
                                    cp.textContent = 'Скопировано';
                                    setTimeout(() => { cp.textContent = 'Копировать ДЗ'; }, 1200);
                                });
                                ar.appendChild(cp);
                            }
                            const aiB = el('button', 'pwa-btn pwa-btn-primary pwa-btn-sm', 'Разобрать с ИИ');
                            aiB.type = 'button';
                            aiB.addEventListener('click', () => askAiAbout(lesson.homework ? `Помоги с ДЗ по «${lesson.subject}»: ${lesson.homework}` : `Кратко объясни важные темы по «${lesson.subject}».`));
                            if (!state.serverState?.maintenance) ar.appendChild(aiB);
                            det.appendChild(ar);
                            card.appendChild(det);
                        }
                        feed.appendChild(card);
                    });
                }
            });
        }

        feed.appendChild(renderAboutFooter());
        layout.appendChild(feed);
        main.appendChild(layout);
    }

    // ---------- Tab 2: ОЦЕНКИ (MarksPage 1-to-1 + Archive + Summary Table) ----------
    function renderMarksTab(main) {
        if (!state.dashboard) { main.appendChild(el('div', 'pwa-empty', state.loading ? 'Загружаем оценки…' : 'Нет данных.')); return; }

        const years = getYearsList();
        const activeYearObj = years.find((y) => y.name === state.selectedYearKey) || years.find((y) => y.current_year) || years[0];
        const isCurrent = Boolean(activeYearObj.current_year);
        if (!state.selectedYearKey) state.selectedYearKey = activeYearObj.name;

        // Academic Year Switcher
        const yRow = el('div', 'pwa-pill-row');
        years.forEach((y) => {
            const b = el('button', 'pwa-pill-btn' + (y.name === activeYearObj.name ? ' active' : ''), y.name + (y.current_year ? ' (тек.)' : ''));
            b.type = 'button';
            b.addEventListener('click', () => handleSelectYear(y));
            yRow.appendChild(b);
        });
        main.appendChild(yRow);

        const activeSubjects = isCurrent ? normalizeCurrentYear(state.dashboard) : ((state.historyCache[activeYearObj.name] && state.historyCache[activeYearObj.name].subjects) || []);
        const periodTitlesSet = new Set();
        activeSubjects.forEach((s) => s.periods.forEach((p) => periodTitlesSet.add(p.title)));
        const periodTitles = Array.from(periodTitlesSet);

        // Search + Sort + Target row
        const ctrlCard = el('div', 'pwa-card pwa-card-compact');
        const searchIn = el('input', 'pwa-input');
        searchIn.placeholder = 'Поиск предмета…';
        searchIn.value = state.marksQuery;
        searchIn.style.marginBottom = '8px';
        searchIn.addEventListener('input', (e) => { state.marksQuery = e.target.value; renderMarksResultsOnly(); });
        ctrlCard.appendChild(searchIn);

        const sRow = el('div', 'pwa-pill-row');
        [['name', 'А–Я'], ['avg_desc', 'Лучшие'], ['avg_asc', 'Подтянуть']].forEach(([k, lbl]) => {
            const b = el('button', 'pwa-pill-btn' + (state.marksSort === k ? ' active' : ''), lbl);
            b.type = 'button';
            b.addEventListener('click', () => { state.marksSort = k; render(); });
            sRow.appendChild(b);
        });
        [4.5, 4.6, 5.0].forEach((g) => {
            const b = el('button', 'pwa-pill-btn' + (state.marksTarget === g ? ' active' : ''), `Цель ${g.toFixed(1)}`);
            b.type = 'button';
            b.addEventListener('click', () => { state.marksTarget = g; render(); });
            sRow.appendChild(b);
        });
        ctrlCard.appendChild(sRow);
        main.appendChild(ctrlCard);

        // Period switcher + Summary table toggle
        const pRow = el('div', 'pwa-pill-row');
        const mkP = (k, lbl) => {
            const b = el('button', 'pwa-pill-btn' + (state.marksPeriod === k ? ' active' : ''), lbl);
            b.type = 'button';
            b.addEventListener('click', () => { state.marksPeriod = k; render(); });
            return b;
        };
        pRow.appendChild(mkP('ALL', 'Все периоды'));
        periodTitles.forEach((pt) => pRow.appendChild(mkP(pt, pt)));
        pRow.appendChild(mkP('SUMMARY', 'Ведомость'));
        main.appendChild(pRow);

        const resultsHost = el('div');
        resultsHost.style.display = 'flex';
        resultsHost.style.flexDirection = 'column';
        resultsHost.style.gap = '9px';
        main.appendChild(resultsHost);

        function renderMarksResultsOnly() {
            resultsHost.textContent = '';
            if (state.loadingYearKey === activeYearObj.name) {
                resultsHost.appendChild(el('div', 'pwa-card pwa-empty', `Загрузка архива оценок за ${activeYearObj.name}…`));
                return;
            }
            if (state.historyError) {
                const errC = el('div', 'pwa-banner warn', state.historyError);
                resultsHost.appendChild(errC);
            }

            const q = state.marksQuery.trim().toLowerCase();
            const list = activeSubjects.map((s) => {
                let activeAvg = s.overallAvg, activeMarks = [], activeCount = 0, activeFixed = s.yearMark;
                if (state.marksPeriod === 'ALL' || state.marksPeriod === 'SUMMARY') {
                    s.periods.forEach((p) => { activeMarks = activeMarks.concat(p.marks); activeCount += p.count; });
                } else {
                    const matched = s.periods.find((p) => p.title === state.marksPeriod);
                    if (matched) { activeAvg = matched.avg; activeMarks = matched.marks; activeCount = matched.count; activeFixed = matched.fixedMark; }
                    else { activeAvg = null; activeFixed = null; }
                }
                return Object.assign({}, s, { activeAvg, activeMarks, activeCount, activeFixed });
            }).filter((s) => {
                if (q && !s.subjectName.toLowerCase().includes(q)) return false;
                if (state.marksPeriod !== 'ALL' && state.marksPeriod !== 'SUMMARY') return s.activeCount > 0 || s.activeAvg !== null || s.activeFixed !== null;
                return true;
            });

            list.sort((a, b) => {
                if (state.marksSort === 'avg_desc') return (b.activeAvg ?? -1) - (a.activeAvg ?? -1);
                if (state.marksSort === 'avg_asc') return (a.activeAvg ?? 99) - (b.activeAvg ?? 99);
                return a.subjectName.localeCompare(b.subjectName, 'ru');
            });

            if (!list.length) {
                resultsHost.appendChild(el('div', 'pwa-card pwa-empty', 'Оценок за выбранный период не найдено.'));
                return;
            }

            if (state.marksPeriod === 'SUMMARY') {
                const tc = el('div', 'pwa-card pwa-table-wrap');
                const tbl = el('table', 'pwa-table');
                const thead = el('thead');
                const hr = el('tr');
                hr.appendChild(el('th', '', 'Предмет'));
                periodTitles.forEach((pt) => hr.appendChild(el('th', '', pt)));
                hr.append(el('th', '', 'Сред.'), el('th', '', 'Год'));
                thead.appendChild(hr);
                tbl.appendChild(thead);

                const tb = el('tbody');
                list.forEach((s) => {
                    const tr = el('tr');
                    tr.appendChild(el('td', '', s.subjectName));
                    periodTitles.forEach((pt) => {
                        const p = s.periods.find((x) => x.title === pt);
                        const td = el('td', '', (p && (p.fixedMark || (p.avg ? p.avg.toFixed(2) : ''))) || '—');
                        td.style.fontWeight = '800';
                        td.style.color = gradeColorVar((p && (p.fixedMark || p.avg)) || null);
                        tr.appendChild(td);
                    });
                    const avgTd = el('td', '', s.overallAvg ? s.overallAvg.toFixed(2) : '—');
                    avgTd.style.fontWeight = '800'; avgTd.style.color = gradeColorVar(s.overallAvg);
                    const yTd = el('td', '', s.yearMark || '—');
                    yTd.style.fontWeight = '800'; yTd.style.color = gradeColorVar(s.yearMark);
                    tr.append(avgTd, yTd);
                    tb.appendChild(tr);
                });
                tbl.appendChild(tb);
                tc.appendChild(tbl);
                resultsHost.appendChild(tc);
                return;
            }

            list.forEach((s) => {
                const isOpen = Boolean(state.expandedSubj[s.subjectName]);
                const need = neededFives(s.activeAvg, s.activeMarks, s.activeCount, state.marksTarget);
                const card = el('div', 'pwa-card');
                card.style.cursor = 'pointer';
                const top = el('div'); top.style.display = 'flex'; top.style.justifyContent = 'space-between'; top.style.gap = '10px'; top.style.alignItems = 'flex-start';
                const left = el('div');
                left.append(el('div', 'pwa-lesson-subj', s.subjectName), el('div', 'pwa-day-meta', `${state.marksPeriod === 'ALL' ? s.periods.length + ' пер.' : state.marksPeriod} · ${s.activeCount} оц.`));
                const right = el('div'); right.style.display = 'flex'; right.style.alignItems = 'center'; right.style.gap = '7px';
                if (s.activeFixed) {
                    const fx = el('span', 'pwa-grade-chip', `Итог ${s.activeFixed}`);
                    applyGradeStyle(fx, s.activeFixed);
                    right.appendChild(fx);
                }
                const avgEl = el('strong', '', s.activeAvg ? s.activeAvg.toFixed(2) : '—');
                avgEl.style.fontSize = '19px'; avgEl.style.color = gradeColorVar(s.activeAvg);
                right.appendChild(avgEl);
                top.append(left, right);
                card.appendChild(top);

                if (s.dynamic === 'UP' || s.dynamic === 'DOWN') {
                    const dy = el('div', '', s.dynamic === 'UP' ? '↗ Рост' : '↘ Спад');
                    dy.style.fontSize = '11px'; dy.style.fontWeight = '700'; dy.style.marginTop = '3px';
                    dy.style.color = s.dynamic === 'UP' ? 'var(--grade5)' : 'var(--grade2)';
                    card.appendChild(dy);
                }

                if (state.marksPeriod === 'ALL' && s.periods.length > 0) {
                    const pr = el('div', 'pwa-pill-row');
                    pr.style.marginTop = '8px';
                    s.periods.forEach((p) => {
                        const pb = el('button', 'pwa-pill-btn', `${p.title}: ${p.fixedMark ? p.fixedMark + ' (итог)' : p.avg ? p.avg.toFixed(2) : '—'}`);
                        pb.type = 'button';
                        pb.addEventListener('click', (e) => { e.stopPropagation(); state.marksPeriod = p.title; render(); });
                        pr.appendChild(pb);
                    });
                    card.appendChild(pr);
                }

                if (s.activeMarks.length > 0) {
                    const mr = el('div'); mr.style.display = 'flex'; mr.style.flexWrap = 'wrap'; mr.style.gap = '4px'; mr.style.marginTop = '8px';
                    (isOpen ? s.activeMarks : s.activeMarks.slice(-14)).forEach((m) => {
                        const ch = el('span', 'pwa-grade-chip', m.value + (m.weight > 1 ? `×${m.weight}` : ''));
                        applyGradeStyle(ch, m.value);
                        mr.appendChild(ch);
                    });
                    card.appendChild(mr);
                }

                if (isOpen && s.activeMarks.length > 0) {
                    const tl = el('div'); tl.style.marginTop = '10px'; tl.style.display = 'flex'; tl.style.flexDirection = 'column'; tl.style.gap = '5px';
                    tl.addEventListener('click', (e) => e.stopPropagation());
                    s.activeMarks.slice().reverse().forEach((m) => {
                        const row = el('div', 'pwa-mark-timeline-item');
                        const info = el('div');
                        info.appendChild(el('strong', '', `${m.date || 'Без даты'}${m.controlForm ? ' · ' + m.controlForm : ''}`));
                        if (m.comment) {
                            const cm = el('div', '', m.comment);
                            cm.style.fontSize = '11px'; cm.style.color = 'var(--muted)';
                            info.appendChild(cm);
                        }
                        const mv = el('strong', '', m.value + (m.weight > 1 ? ` ×${m.weight}` : ''));
                        mv.style.color = gradeColorVar(m.value);
                        row.append(info, mv);
                        tl.appendChild(row);
                    });
                    card.appendChild(tl);
                }

                if (isCurrent && s.activeAvg !== null) {
                    const hint = el('div', '', need === 0 ? `✓ Цель ${state.marksTarget.toFixed(1)} достигнута` : need === Infinity ? 'Для 5.0 нужны только пятёрки' : `До ${state.marksTarget.toFixed(1)}: ещё ${need} «5» подряд`);
                    hint.style.fontSize = '11.5px'; hint.style.marginTop = '8px';
                    hint.style.color = need === 0 ? 'var(--grade5)' : 'var(--muted)';
                    card.appendChild(hint);
                }

                card.addEventListener('click', () => { state.expandedSubj[s.subjectName] = !isOpen; renderMarksResultsOnly(); });
                resultsHost.appendChild(card);
            });
        }
        renderMarksResultsOnly();
    }

    // ---------- Tab 3: ОБЗОР (OverviewPage 1-to-1) ----------
    function renderOverviewTab(main) {
        const d = state.dashboard;
        if (!d) { main.appendChild(el('div', 'pwa-empty', state.loading ? 'Загружаем аналитику…' : 'Нет данных.')); return; }

        const subjectMarks = Array.isArray(d.subject_marks) ? d.subject_marks : ((d.subject_marks && d.subject_marks.payload) || []);
        const rawMarks = Array.isArray(d.marks) ? d.marks : ((d.marks && (d.marks.payload || d.marks.response)) || []);
        const valid = subjectMarks.filter((s) => Number(s.average) > 0);
        const avg = valid.length ? valid.reduce((a, s) => a + Number(s.average), 0) / valid.length : 0;
        const dist = { 5: 0, 4: 0, 3: 0, 2: 0 };
        rawMarks.forEach((m) => { const v = parseInt(String(m.value ?? m.mark ?? ''), 10); if (dist[v] !== undefined) dist[v]++; });

        // 1. Donut Gauge Card
        const gCard = el('div', 'pwa-card');
        const gRow = el('div', 'pwa-gauge-row');
        const gw = el('div', 'pwa-gauge-wrap');
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('width', '86'); svg.setAttribute('height', '86'); svg.setAttribute('viewBox', '0 0 86 86');
        svg.style.transform = 'rotate(-90deg)';
        const r = 35, circ = 2 * Math.PI * r, pct = Math.max(0, Math.min(1, avg / 5));
        const c1 = document.createElementNS(ns, 'circle');
        c1.setAttribute('cx', '43'); c1.setAttribute('cy', '43'); c1.setAttribute('r', String(r)); c1.setAttribute('fill', 'none'); c1.setAttribute('stroke', 'var(--accent-bg)'); c1.setAttribute('stroke-width', '8');
        const c2 = document.createElementNS(ns, 'circle');
        c2.setAttribute('cx', '43'); c2.setAttribute('cy', '43'); c2.setAttribute('r', String(r)); c2.setAttribute('fill', 'none'); c2.setAttribute('stroke', 'var(--primary)'); c2.setAttribute('stroke-width', '8'); c2.setAttribute('stroke-linecap', 'round');
        c2.setAttribute('stroke-dasharray', String(circ)); c2.setAttribute('stroke-dashoffset', String(circ * (1 - pct)));
        svg.append(c1, c2);
        const gc = el('div', 'pwa-gauge-center');
        const gVal = el('strong', '', avg ? avg.toFixed(2) : '—');
        gVal.style.fontSize = '18px'; gVal.style.color = gradeColorVar(avg);
        const gSub = el('span', '', 'из 5.0'); gSub.style.fontSize = '9.5px'; gSub.style.color = 'var(--muted)';
        gc.append(gVal, gSub);
        gw.append(svg, gc);

        const gInfo = el('div');
        gInfo.append(el('div', 'pwa-detail-label', 'Общий средний балл'), el('strong', '', `${valid.length} предметов`));
        const dRow = el('div'); dRow.style.display = 'flex'; dRow.style.gap = '5px'; dRow.style.flexWrap = 'wrap'; dRow.style.marginTop = '7px';
        [5, 4, 3, 2].forEach((g) => {
            const ch = el('span', 'pwa-grade-chip', `${g}: ${dist[g]}`);
            applyGradeStyle(ch, g);
            dRow.appendChild(ch);
        });
        gInfo.appendChild(dRow);
        gRow.append(gw, gInfo);
        gCard.appendChild(gRow);
        main.appendChild(gCard);

        // 2. Class Rating Card
        const extra = d.extra || {};
        const rc = Array.isArray(extra.rating_class) ? extra.rating_class : ((extra.rating_class && extra.rating_class.payload) || []);
        const rs = Array.isArray(extra.rating_short) ? extra.rating_short : ((extra.rating_short && extra.rating_short.payload) || (extra.rating_short && typeof extra.rating_short === 'object' ? [extra.rating_short] : []));
        const myPid = d.profile && d.profile.person_id;
        const myEntry = rc.find((x) => (x.personId || x.person_id) === myPid);
        const validShort = rs.filter((x) => (x.rankPlace ?? x.rank_place ?? (x.rank && x.rank.rankPlace) ?? x.place) != null);
        const latestS = validShort[validShort.length - 1];
        const prevS = validShort.length >= 2 ? validShort[validShort.length - 2] : null;
        const placeRaw = (myEntry && myEntry.rank && (myEntry.rank.rankPlace ?? myEntry.rank.rank_place)) ?? (latestS && (latestS.rankPlace ?? latestS.rank_place ?? (latestS.rank && latestS.rank.rankPlace) ?? latestS.place));
        const prevPlaceRaw = (myEntry && myEntry.previousRank && (myEntry.previousRank.rankPlace ?? myEntry.previousRank.rank_place)) ?? (prevS && (prevS.rankPlace ?? prevS.rank_place ?? prevS.place));
        const place = placeRaw != null ? Number(placeRaw) : null;
        const delta = place !== null && prevPlaceRaw != null ? Number(prevPlaceRaw) - place : 0;

        const rCard = el('div', 'pwa-card');
        rCard.appendChild(el('div', 'pwa-detail-label', 'Рейтинг в классе'));
        const rNumRow = el('div'); rNumRow.style.display = 'flex'; rNumRow.style.alignItems = 'baseline'; rNumRow.style.gap = '9px'; rNumRow.style.margin = '6px 0';
        const rPlace = el('strong', '', place !== null ? `#${place}` : '—');
        rPlace.style.fontSize = '28px'; rPlace.style.color = 'var(--primary-soft)';
        rNumRow.appendChild(rPlace);
        if (rc.length) rNumRow.appendChild(el('span', 'pwa-day-meta', `из ${rc.length}`));
        if (delta !== 0) {
            const db = el('span', 'pwa-tag', delta > 0 ? `↑ +${delta}` : `↓ ${delta}`);
            db.style.background = 'var(--accent-bg)'; db.style.color = delta > 0 ? 'var(--grade5)' : 'var(--grade2)';
            rNumRow.appendChild(db);
        }
        rCard.appendChild(rNumRow);
        const rTrack = el('div', 'pwa-bar-track');
        const rFill = el('div', 'pwa-bar-fill');
        const rPct = place ? (rc.length > 1 ? Math.max(12, Math.round(((rc.length - place + 1) / rc.length) * 100)) : Math.max(15, 100 - (place - 1) * 4)) : 8;
        rFill.style.width = `${rPct}%`;
        rFill.style.background = 'linear-gradient(90deg, var(--primary), var(--grade5))';
        rTrack.appendChild(rFill);
        rCard.appendChild(rTrack);
        main.appendChild(rCard);

        // 3. Day Pulse Card
        const byDate = groupEventsByDate(d.events);
        const todayLessons = byDate[todayIso()] || [];
        const statuses = computeLessonStatuses(todayLessons);
        const now = Date.now();
        const finished = todayLessons.filter((l) => { const e = Date.parse(l.finishIso); return !Number.isNaN(e) && e <= now; }).length;
        const curIdx = Object.keys(statuses).find((k) => statuses[k] === 'current');
        const nxtIdx = Object.keys(statuses).find((k) => statuses[k] === 'next');
        const pCard = el('div', 'pwa-card');
        pCard.appendChild(el('div', 'pwa-detail-label', 'Пульс дня'));
        if (curIdx !== undefined) {
            const l = todayLessons[curIdx];
            pCard.append(el('strong', '', `Идёт сейчас: ${l.subject}`), el('div', 'pwa-day-meta', `${l.time}${l.cabinet ? ' · ' + l.cabinet : ''}`));
        } else if (nxtIdx !== undefined) {
            const l = todayLessons[nxtIdx];
            pCard.append(el('strong', '', `Далее: ${l.subject}`), el('div', 'pwa-day-meta', l.time));
        } else {
            pCard.appendChild(el('strong', '', todayLessons.length ? 'Уроки на сегодня завершены' : 'Сегодня уроков нет'));
        }
        const pTrack = el('div', 'pwa-bar-track'); pTrack.style.marginTop = '8px';
        const pFill = el('div', 'pwa-bar-fill');
        pFill.style.width = `${todayLessons.length ? Math.round((finished / todayLessons.length) * 100) : 0}%`;
        pFill.style.background = 'var(--grade4)';
        pTrack.appendChild(pFill);
        pCard.append(pTrack, el('div', 'pwa-day-meta', `Пройдено: ${finished}/${todayLessons.length}`));
        main.appendChild(pCard);

        // 4. Subject Ratings Chart
        const rSubjRaw = Array.isArray(extra.rating_subjects) ? extra.rating_subjects : ((extra.rating_subjects && extra.rating_subjects.payload) || []);
        const rSubj = rSubjRaw.map((it) => ({
            name: it.subjectName || it.subject_name || it.name || '',
            place: (it.rank && (it.rank.rankPlace ?? it.rank.rank_place)) ?? it.rankPlace ?? it.rank_place ?? null,
            avg: (it.rank && (it.rank.averageMarkFive ?? it.rank.average_mark_five)) ?? it.averageMarkFive ?? it.average_mark_five ?? null
        })).filter((x) => x.name && (x.place !== null || x.avg !== null)).sort((a, b) => (a.place ?? 999) - (b.place ?? 999)).slice(0, 12);

        const srCard = el('div', 'pwa-card');
        srCard.appendChild(el('strong', '', 'Рейтинг по предметам'));
        if (!rSubj.length) srCard.appendChild(el('div', 'pwa-day-meta', 'Данные рейтинга пока недоступны в МЭШ'));
        else {
            const box = el('div'); box.style.display = 'flex'; box.style.flexDirection = 'column'; box.style.gap = '9px'; box.style.marginTop = '10px';
            const pal = ['var(--grade5)', 'var(--grade4)', 'var(--primary-soft)', 'var(--grade3)'];
            rSubj.forEach((it, idx) => {
                const col = pal[idx % pal.length];
                const wrap = el('div');
                const hd = el('div'); hd.style.display = 'flex'; hd.style.justifyContent = 'space-between'; hd.style.fontSize = '12px'; hd.style.marginBottom = '3px';
                hd.appendChild(el('span', '', it.name));
                const rt = el('strong', '', `${it.place !== null ? '#' + it.place : ''}${it.avg ? ` (${Number(it.avg).toFixed(2)})` : ''}`);
                rt.style.color = col;
                hd.appendChild(rt);
                const tr = el('div', 'pwa-bar-track');
                const fl = el('div', 'pwa-bar-fill');
                fl.style.width = `${it.avg ? Math.max(12, Math.min(100, (Number(it.avg) / 5) * 100)) : Math.max(14, Math.min(100, 100 - (Number(it.place) - 1) * 4.5))}%`;
                fl.style.background = `linear-gradient(90deg, var(--primary), ${col})`;
                tr.appendChild(fl);
                wrap.append(hd, tr);
                box.appendChild(wrap);
            });
            srCard.appendChild(box);
        }
        main.appendChild(srCard);

        // 5. 30-day Marks Sparkline SVG
        const spark = rawMarks.map((m) => ({ val: Number(m.value ?? m.mark), subj: extractSubjectName(m), date: String(m.date || m.created_at || '').slice(0, 10) })).filter((m) => m.val >= 1 && m.val <= 5).slice(-24);
        const spCard = el('div', 'pwa-card');
        spCard.appendChild(el('strong', '', `Динамика оценок за 30 дней (${spark.length})`));
        if (spark.length < 2) spCard.appendChild(el('div', 'pwa-day-meta', 'Недостаточно оценок для графика'));
        else {
            const w = 360, h = 128, pad = 14;
            const pts = spark.map((m, i) => ({ x: pad + (i / (spark.length - 1)) * (w - pad * 2), y: pad + (1 - (m.val - 1) / 4) * (h - pad * 2), val: m.val }));
            const sSvg = document.createElementNS(ns, 'svg');
            sSvg.setAttribute('viewBox', `0 0 ${w} ${h}`); sSvg.style.width = '100%'; sSvg.style.height = '136px'; sSvg.style.marginTop = '6px';
            [5, 4, 3, 2].forEach((g) => {
                const gy = pad + (1 - (g - 1) / 4) * (h - pad * 2);
                const ln = document.createElementNS(ns, 'line');
                ln.setAttribute('x1', String(pad)); ln.setAttribute('y1', String(gy)); ln.setAttribute('x2', String(w - pad)); ln.setAttribute('y2', String(gy));
                ln.setAttribute('stroke', 'var(--border)'); ln.setAttribute('stroke-dasharray', '3 4');
                const tx = document.createElementNS(ns, 'text');
                tx.setAttribute('x', '2'); tx.setAttribute('y', String(gy + 3)); tx.setAttribute('font-size', '9'); tx.setAttribute('fill', 'var(--muted)'); tx.textContent = String(g);
                sSvg.append(ln, tx);
            });
            const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
            const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${h - pad} L ${pts[0].x.toFixed(1)} ${h - pad} Z`;
            const area = document.createElementNS(ns, 'path'); area.setAttribute('d', areaD); area.setAttribute('fill', 'var(--accent-bg)');
            const path = document.createElementNS(ns, 'path'); path.setAttribute('d', lineD); path.setAttribute('fill', 'none'); path.setAttribute('stroke', 'var(--primary-soft)'); path.setAttribute('stroke-width', '2.5'); path.setAttribute('stroke-linecap', 'round');
            sSvg.append(area, path);
            pts.forEach((p) => {
                const dot = document.createElementNS(ns, 'circle');
                dot.setAttribute('cx', p.x.toFixed(1)); dot.setAttribute('cy', p.y.toFixed(1)); dot.setAttribute('r', '3.6'); dot.setAttribute('fill', gradeColorVar(p.val));
                sSvg.appendChild(dot);
            });
            spCard.appendChild(sSvg);
        }
        main.appendChild(spCard);

        // 6. Visits (Turnstile)
        const vRaw = Array.isArray(extra.visits) ? extra.visits : ((extra.visits && extra.visits.payload) || []);
        const visits = vRaw.slice(0, 7).map((day) => ({ dateStr: String(day.date || '').slice(0, 10), entries: (day.visits || []).map((r) => `${r.in_ || r.in || '—'} → ${r.out || '—'}`) })).filter((x) => x.dateStr && x.entries.length);
        const vCard = el('div', 'pwa-card');
        vCard.appendChild(el('strong', '', 'Посещаемость (турникет)'));
        if (!visits.length) vCard.appendChild(el('div', 'pwa-day-meta', 'Нет записей за 14 дней'));
        else visits.forEach((v) => {
            const row = el('div', 'pwa-info-row');
            row.append(el('span', '', v.dateStr), el('strong', '', v.entries.join(', ')));
            vCard.appendChild(row);
        });
        main.appendChild(vCard);

        // 7. Upcoming Homeworks (7 days)
        const hwRaw = Array.isArray(extra.homeworks) ? extra.homeworks : ((extra.homeworks && extra.homeworks.payload) || []);
        const hws = hwRaw.filter((h) => String((h && h.description) || '').trim()).slice(0, 8);
        const hwCard = el('div', 'pwa-card');
        hwCard.appendChild(el('strong', '', 'Ближайшие задания (7 дней)'));
        if (!hws.length) hwCard.appendChild(el('div', 'pwa-day-meta', 'Ближайших заданий нет'));
        else hws.forEach((h) => {
            const row = el('div', 'pwa-mark-timeline-item');
            row.style.marginTop = '6px';
            const left = el('div');
            left.style.flex = '1'; left.style.minWidth = '0';
            left.append(el('strong', '', `${String(h.date || '').slice(0, 10)} · ${h.subject_name || 'Предмет'}`), el('div', 'pwa-day-meta', String(h.description || '').trim()));
            const aiB = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'ИИ');
            aiB.type = 'button';
            aiB.addEventListener('click', () => askAiAbout(`Помоги с ДЗ по «${h.subject_name || 'Предмет'}» на ${String(h.date || '').slice(0, 10)}: ${h.description}`));
            row.append(left, aiB);
            hwCard.appendChild(row);
        });
        main.appendChild(hwCard);

        // 8. Collapsible School, Meals (Москвёнок) & Classmates
        const sInfo = extra.school_info;
        const meals = extra.meals;
        const memRaw = Array.isArray(extra.class_members) ? extra.class_members : ((extra.class_members && extra.class_members.payload) || []);
        if (sInfo || meals || memRaw.length) {
            const btn = el('button', 'pwa-btn pwa-btn-ghost', state.schoolInfoOpen ? 'Скрыть данные о школе и классе' : 'Подробнее о школе, питании и классе');
            btn.type = 'button';
            btn.addEventListener('click', () => { state.schoolInfoOpen = !state.schoolInfoOpen; render(); });
            main.appendChild(btn);
            if (state.schoolInfoOpen) {
                const sc = el('div', 'pwa-card');
                const addR = (k, v) => { if (!v) return; const r = el('div', 'pwa-info-row'); r.append(el('span', 'pwa-day-meta', k), el('strong', '', v)); sc.appendChild(r); };
                if (sInfo) { addR('Школа', sInfo.name); addR('Адрес', formatAddress(sInfo.address)); addR('Телефон', sInfo.phone); addR('Email', sInfo.email); addR('Директор', sInfo.principal); }
                if (meals && meals.balance !== undefined && meals.balance !== null) {
                    const bal = Number(meals.balance);
                    addR('Москвёнок', bal > 500 ? `${(bal / 100).toFixed(2)} ₽` : `${bal} ₽`);
                }
                if (memRaw.length) addR(`Одноклассники (${memRaw.length})`, memRaw.slice(0, 15).map(extractPersonName).filter(Boolean).join(', '));
                main.appendChild(sc);
            }
        }
    }

    // ---------- Tab 4: ИИ ----------
    function renderAiTab(main) {
        const shell = el('div', 'pwa-ai-shell');
        const head = el('div'); head.style.display = 'flex'; head.style.justifyContent = 'space-between'; head.style.alignItems = 'center';
        head.appendChild(el('strong', '', state.aiUnrestricted ? 'ИИ · Developer Mode' : 'ИИ-помощник GigaChat'));
        const clr = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'Очистить'); clr.type = 'button';
        clr.addEventListener('click', () => { state.aiMessages = [{ role: 'ai', text: 'Чат очищен.' }]; render(); });
        head.appendChild(clr);
        shell.appendChild(head);

        const msgs = el('div', 'pwa-ai-msgs'); msgs.id = 'pwaAiMsgs';
        state.aiMessages.forEach((m) => {
            const b = el('div', 'pwa-msg ' + m.role);
            if (m.role === 'ai') renderSafeMarkdown(b, m.text);
            else b.textContent = m.text;
            msgs.appendChild(b);
        });
        if (state.aiBusy) msgs.appendChild(el('div', 'pwa-msg ai', 'Думаю…'));
        shell.appendChild(msgs);

        const pr = el('div', 'pwa-pill-row');
        ['Сводка ДЗ на сегодня', 'Что задали на завтра?', 'Какие предметы подтянуть?', 'Объясни тему просто'].forEach((t) => {
            const b = el('button', 'pwa-pill-btn', t); b.type = 'button';
            b.addEventListener('click', () => sendAiQuestion(t));
            pr.appendChild(b);
        });
        shell.appendChild(pr);

        const form = el('form', 'pwa-ai-form');
        const ta = el('textarea', 'pwa-ai-input'); ta.rows = 1; ta.placeholder = 'Спроси о ДЗ, оценках или теме…'; ta.disabled = state.aiBusy;
        ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
        const sb = el('button', 'pwa-ai-send'); sb.type = 'submit'; sb.disabled = state.aiBusy;
        sb.appendChild(svgEl('M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z', 17));
        form.append(ta, sb);
        form.addEventListener('submit', (e) => { e.preventDefault(); const v = ta.value; ta.value = ''; sendAiQuestion(v); });
        shell.appendChild(form);
        main.appendChild(shell);
        scrollAiBottom();
    }

    // ---------- Tab 5: НАСТРОЙКИ (SettingsPage 1-to-1: Layout, Catalog, Studio) ----------
    function renderSettingsTab(main) {
        const seg = el('div', 'pwa-seg pwa-settings-tabs');
        [['layout', 'Интерфейс'], ['catalog', 'Каталог тем'], ['studio', 'Конструктор']].forEach(([k, lbl]) => {
            const b = el('button', state.settingsSubTab === k ? 'active' : '', lbl);
            b.type = 'button';
            b.addEventListener('click', () => {
                state.settingsSubTab = k;
                if (k === 'catalog' && state.communityThemes.length === 0 && !state.catalogLoading) fetchCommunityThemes();
                render();
            });
            seg.appendChild(b);
        });
        main.appendChild(seg);

        if (state.settingsSubTab === 'layout') {
            const mkPosCard = (title, key, barColor) => {
                const card = el('div', 'pwa-card');
                card.appendChild(el('strong', '', title));
                const g = el('div', 'pwa-pos-grid'); g.style.marginTop = '9px';
                [['top', 'Сверху'], ['left', 'Сбоку'], ['bottom', 'Снизу']].forEach(([val, lbl]) => {
                    const pc = el('button', 'pwa-pos-card' + (state.settings[key] === val ? ' active' : ''));
                    pc.type = 'button';
                    pc.setAttribute('aria-pressed', String(state.settings[key] === val));
                    const mini = el('div', 'pwa-pos-mini');
                    const bar = el('div', 'pwa-pos-bar'); bar.style.background = barColor;
                    if (val === 'top') Object.assign(bar.style, { top: '0', left: '0', right: '0', height: '7px' });
                    else if (val === 'left') Object.assign(bar.style, { top: '0', bottom: '0', left: '0', width: '9px' });
                    else Object.assign(bar.style, { bottom: '2px', left: '6px', right: '6px', height: '6px', borderRadius: '3px' });
                    mini.appendChild(bar);
                    pc.append(mini, el('strong', '', lbl));
                    pc.addEventListener('click', () => updateSettings({ [key]: val }));
                    g.appendChild(pc);
                });
                card.appendChild(g);
                return card;
            };
            main.append(
                mkPosCard('Ориентация главной панели', 'nav_position', 'var(--primary)'),
                mkPosCard('Ориентация панели дней', 'days_position', 'var(--grade4)')
            );

            const perf = el('div', 'pwa-card');
            perf.appendChild(el('strong', '', 'Поведение и производительность'));
            const scRow = el('div', 'pwa-switch-row pwa-scale-row');
            scRow.appendChild(el('span', '', 'Масштаб интерфейса'));
            const scGrp = el('div'); scGrp.style.display = 'flex'; scGrp.style.gap = '4px';
            [90, 100, 110].forEach((sc) => {
                const b = el('button', 'pwa-pill-btn' + (Number(state.settings.ui_scale) === sc ? ' active' : ''), `${sc}%`);
                b.type = 'button'; b.addEventListener('click', () => updateSettings({ ui_scale: sc }));
                scGrp.appendChild(b);
            });
            scRow.appendChild(scGrp);
            perf.appendChild(scRow);

            [
                ['compact_cards', 'Компактные карточки уроков'],
                ['show_time_scale', 'Показывать время уроков и перемен'],
                ['pause_video_blur', 'Пауза видео-фона в свёрнутом режиме'],
                ['reduce_motion', 'Уменьшить анимации и стекло (макс. FPS)']
            ].forEach(([k, lbl]) => {
                const r = el('div', 'pwa-switch-row');
                const t = el('button', 'pwa-toggle' + (state.settings[k] ? ' on' : ''));
                t.type = 'button';
                t.addEventListener('click', () => updateSettings({ [k]: !state.settings[k] }));
                r.append(el('span', '', lbl), t);
                perf.appendChild(r);
            });
            main.appendChild(perf);

            const imp = el('div', 'pwa-card');
            imp.appendChild(el('strong', '', 'Импорт темы'));
            const fi = document.createElement('input'); fi.type = 'file'; fi.accept = '.json,.qwiztheme.json'; fi.style.display = 'none';
            fi.addEventListener('change', async () => {
                const f = fi.files && fi.files[0]; if (!f) return;
                try {
                    const parsed = JSON.parse(await f.text());
                    if (parsed.format !== 'qwiztheme' || !parsed.id || !parsed.colors) throw new Error('Неверный формат .qwiztheme.json');
                    saveCustomTheme(parsed);
                    selectTheme(parsed.id);
                } catch (err) { alert(err.message); }
                fi.value = '';
            });
            const ib = el('button', 'pwa-btn pwa-btn-ghost', 'Импортировать .qwiztheme.json');
            ib.type = 'button'; ib.style.marginTop = '8px';
            ib.addEventListener('click', () => fi.click());
            const replayBtn = el('button', 'pwa-btn pwa-btn-ghost', 'Посмотреть заставку ещё раз');
            replayBtn.type = 'button'; replayBtn.style.marginTop = '8px';
            replayBtn.addEventListener('click', () => showCinematicIntro(true));
            imp.append(fi, ib, replayBtn);
            main.appendChild(imp);
            return;
        }

        if (state.settingsSubTab === 'catalog') {
            const locCard = el('div', 'pwa-card');
            locCard.appendChild(el('strong', '', `Встроенные и установленные (${allThemes().length})`));
            const grid = el('div', 'pwa-theme-grid'); grid.style.marginTop = '9px';
            allThemes().forEach((t) => {
                const tile = el('div', 'pwa-card pwa-card-compact');
                if (t.id === state.activeThemeId) tile.style.borderColor = 'var(--primary)';
                tile.appendChild(el('strong', '', t.name));
                const sw = el('div', 'pwa-swatches'); sw.style.margin = '7px 0';
                [t.colors.bg1, t.colors.card, t.colors.primary, t.colors.primarySoft || t.colors.primary].forEach((c) => {
                    const s = el('span', 'pwa-swatch'); s.style.background = c; sw.appendChild(s);
                });
                tile.appendChild(sw);
                const br = el('div'); br.style.display = 'flex'; br.style.gap = '4px';
                const ap = el('button', 'pwa-btn ' + (t.id === state.activeThemeId ? 'pwa-btn-ghost' : 'pwa-btn-primary') + ' pwa-btn-sm', t.id === state.activeThemeId ? 'Активна' : 'Применить');
                ap.type = 'button'; ap.style.flex = '1'; ap.addEventListener('click', () => selectTheme(t.id));
                br.appendChild(ap);
                if (!t.builtin) {
                    const dl = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', '↓'); dl.type = 'button'; dl.addEventListener('click', () => exportThemeJson(t));
                    const rm = el('button', 'pwa-btn pwa-btn-danger pwa-btn-sm', '×'); rm.type = 'button'; rm.addEventListener('click', () => deleteCustomTheme(t.id));
                    br.append(dl, rm);
                }
                tile.appendChild(br);
                grid.appendChild(tile);
            });
            locCard.appendChild(grid);
            main.appendChild(locCard);

            const ghCard = el('div', 'pwa-card');
            const ghHead = el('div'); ghHead.style.display = 'flex'; ghHead.style.justifyContent = 'space-between'; ghHead.style.alignItems = 'center'; ghHead.style.gap = '8px';
            ghHead.appendChild(el('strong', '', 'Каталог QwizThemes (GitHub)'));
            const rf = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', state.catalogLoading ? '…' : 'Обновить');
            rf.type = 'button'; rf.addEventListener('click', fetchCommunityThemes);
            ghHead.appendChild(rf);
            ghCard.appendChild(ghHead);

            const qIn = el('input', 'pwa-input'); qIn.placeholder = 'Поиск тем…'; qIn.value = state.catalogQuery; qIn.style.marginTop = '8px';
            qIn.addEventListener('input', (e) => { state.catalogQuery = e.target.value; render(); });
            ghCard.appendChild(qIn);

            if (state.catalogError) ghCard.appendChild(el('div', 'pwa-day-meta', state.catalogError));
            const filtered = state.communityThemes.filter((c) => {
                const q = state.catalogQuery.trim().toLowerCase();
                return !q || String(c.name || '').toLowerCase().includes(q) || String(c.author || '').toLowerCase().includes(q);
            });
            const cg = el('div', 'pwa-theme-grid');
            filtered.forEach((c) => {
                const isInst = state.customThemes.some((ct) => ct.id === c.id);
                const tile = el('div', 'pwa-card pwa-card-compact');
                tile.append(el('strong', '', c.name), el('div', 'pwa-day-meta', `@${c.author}`));
                const sw = el('div', 'pwa-swatches'); sw.style.margin = '6px 0';
                (c.previewColors || []).forEach((col) => { const s = el('span', 'pwa-swatch'); s.style.background = col; sw.appendChild(s); });
                tile.appendChild(sw);
                const btn = el('button', 'pwa-btn ' + (isInst ? 'pwa-btn-ghost' : 'pwa-btn-primary') + ' pwa-btn-sm', state.installingThemeId === c.id ? 'Установка…' : isInst ? 'Применить' : 'Скачать');
                btn.type = 'button'; btn.style.width = '100%';
                btn.addEventListener('click', () => isInst ? selectTheme(c.id) : installCommunityTheme(c));
                tile.appendChild(btn);
                cg.appendChild(tile);
            });
            ghCard.appendChild(cg);
            main.appendChild(ghCard);
            return;
        }

        // Theme Studio (Конструктор тем)
        const d = state.draftTheme;
        const stCard = el('div', 'pwa-card');
        stCard.appendChild(el('strong', '', 'Конструктор .qwiztheme.json'));
        const presetRow = el('div'); presetRow.style.display = 'flex'; presetRow.style.gap = '6px'; presetRow.style.margin = '8px 0';
        ['sakura-glass-light', 'sakura-glass-dark'].forEach((pid) => {
            const p = BUILTIN_THEMES.find((x) => x.id === pid); if (!p) return;
            const b = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', `База: ${p.mode === 'light' ? 'Sakura Light' : 'Sakura Dark'}`);
            b.type = 'button';
            b.addEventListener('click', () => {
                state.draftTheme = JSON.parse(JSON.stringify(Object.assign({}, p, { id: pid + '-custom', name: p.name + ' Custom', builtin: false })));
                render();
            });
            presetRow.appendChild(b);
        });
        stCard.appendChild(presetRow);

        const idIn = el('input', 'pwa-input'); idIn.value = d.id; idIn.addEventListener('input', (e) => { d.id = e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ''); });
        const nmIn = el('input', 'pwa-input'); nmIn.value = d.name; nmIn.addEventListener('input', (e) => { d.name = e.target.value; });
        const auIn = el('input', 'pwa-input'); auIn.value = d.author; auIn.addEventListener('input', (e) => { d.author = e.target.value; });
        stCard.append(el('label', 'pwa-field-label', 'ID темы'), idIn, el('label', 'pwa-field-label', 'Название'), nmIn, el('label', 'pwa-field-label', 'Автор'), auIn);

        const cg = el('div', 'pwa-color-grid'); cg.style.margin = '8px 0';
        [['bg1', 'Фон 1'], ['bg2', 'Фон 2'], ['sidebar', 'Шапка'], ['card', 'Карточка'], ['cardHover', 'Ховер'], ['border', 'Рамка'], ['primary', 'Акцент'], ['primarySoft', 'Мягкий'], ['accentBg', 'Бейдж'], ['text', 'Текст'], ['muted', 'Вторичный'], ['grade5', 'Оценка 5']].forEach(([k, lbl]) => {
            const lb = el('label', 'pwa-color-item');
            const ci = document.createElement('input'); ci.type = 'color'; ci.value = d.colors[k] || '#3b82f6';
            ci.addEventListener('input', (e) => { d.colors[k] = e.target.value; });
            lb.append(ci, el('span', '', lbl));
            cg.appendChild(lb);
        });
        stCard.appendChild(cg);

        const brWrap = el('label', 'pwa-field-label', `Скругление: ${d.effects.cardRadius || 16}px`);
        const brIn = document.createElement('input'); brIn.type = 'range'; brIn.min = '8'; brIn.max = '28'; brIn.value = String(d.effects.cardRadius || 16); brIn.style.width = '100%';
        brIn.addEventListener('input', (e) => { d.effects.cardRadius = Number(e.target.value); });
        stCard.append(brWrap, brIn);

        const wpType = el('select', 'pwa-select');
        [['none', 'Без фона'], ['image', 'Картинка URL'], ['video', 'Видео MP4 URL']].forEach(([v, l]) => {
            const op = el('option', '', l); op.value = v; if ((d.wallpaper && d.wallpaper.type) === v) op.selected = true; wpType.appendChild(op);
        });
        wpType.addEventListener('change', (e) => { d.wallpaper = Object.assign({ type: 'none', url: '' }, d.wallpaper, { type: e.target.value }); });
        const wpUrl = el('input', 'pwa-input'); wpUrl.placeholder = 'https://... или media/bg_sakura.mp4'; wpUrl.value = (d.wallpaper && d.wallpaper.url) || '';
        wpUrl.addEventListener('input', (e) => { d.wallpaper = Object.assign({ type: 'none', url: '' }, d.wallpaper, { url: e.target.value }); });
        stCard.append(el('label', 'pwa-field-label', 'Фоновая медиа'), wpType, wpUrl);

        // Live preview card
        const prev = el('div');
        prev.style.padding = '12px'; prev.style.margin = '10px 0';
        prev.style.borderRadius = `${d.effects.cardRadius || 16}px`;
        prev.style.background = `linear-gradient(145deg, ${d.colors.bg1}, ${d.colors.bg2})`;
        prev.style.border = `1px solid ${d.colors.border}`;
        prev.style.color = d.colors.text;
        const pInner = el('div');
        pInner.style.padding = '10px'; pInner.style.borderRadius = '10px'; pInner.style.background = d.colors.card; pInner.style.border = `1px solid ${d.colors.border}`;
        pInner.append(el('strong', '', 'Информатика · 5'), el('div', '', 'Предпросмотр вашей темы'));
        prev.appendChild(pInner);
        stCard.appendChild(prev);

        const acts = el('div'); acts.style.display = 'flex'; acts.style.gap = '7px'; acts.style.flexWrap = 'wrap';
        const saveB = el('button', 'pwa-btn pwa-btn-primary pwa-btn-sm', 'Сохранить и применить'); saveB.type = 'button';
        saveB.addEventListener('click', () => {
            if (!d.id) { state.studioStatus = 'Укажите ID темы'; render(); return; }
            saveCustomTheme(d);
            selectTheme(d.id);
            state.studioStatus = '✓ Тема сохранена и применена';
        });
        const expB = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'Экспорт JSON'); expB.type = 'button';
        expB.addEventListener('click', () => exportThemeJson(d));
        acts.append(saveB, expB);
        stCard.appendChild(acts);
        if (state.studioStatus) stCard.appendChild(el('div', 'pwa-feedback', state.studioStatus));
        main.appendChild(stCard);
    }

    // ---------- Modals / Sheets ----------
    function renderNotificationsSheet() {
        const bd = el('div', 'pwa-sheet-backdrop');
        const sh = el('div', 'pwa-sheet');
        const hd = el('div', 'pwa-sheet-head');
        hd.appendChild(el('h3', '', 'Уведомления МЭШ'));
        const cl = el('button', 'pwa-icon-btn', '×'); cl.type = 'button'; cl.style.fontSize = '20px';
        cl.addEventListener('click', () => { state.notifOpen = false; render(); });
        hd.appendChild(cl); sh.appendChild(hd);
        const list = getNotificationsList();
        if (!list.length) sh.appendChild(el('div', 'pwa-empty', 'Новых уведомлений пока нет.'));
        else list.slice(0, 25).forEach((n) => {
            const box = el('div', 'pwa-card pwa-card-compact');
            const mv = n.new_mark_value;
            box.style.borderLeft = `3px solid ${mv ? gradeColorVar(mv) : 'var(--primary)'}`;
            const top = el('div'); top.style.display = 'flex'; top.style.justifyContent = 'space-between'; top.style.gap = '6px';
            top.appendChild(el('strong', '', n.subject_name || n.event_type || 'Событие МЭШ'));
            if (mv) { const ch = el('span', 'pwa-grade-chip', String(mv)); applyGradeStyle(ch, mv); top.appendChild(ch); }
            box.appendChild(top);
            const msg = n.message || (mv ? `Новая оценка: ${mv}` : n.homework_name ? `ДЗ: ${n.homework_name}` : '');
            if (msg) box.appendChild(el('div', 'pwa-day-meta', String(msg)));
            const dt = String(n.datetime || n.created_at || '').slice(0, 16).replace('T', ' ');
            if (dt) box.appendChild(el('div', 'pwa-day-meta', dt));
            sh.appendChild(box);
        });
        bd.appendChild(sh);
        bd.addEventListener('click', (e) => { if (e.target === bd) { state.notifOpen = false; render(); } });
        return bd;
    }

    function renderThemeSheet() {
        const bd = el('div', 'pwa-sheet-backdrop');
        const sh = el('div', 'pwa-sheet');
        const hd = el('div', 'pwa-sheet-head');
        hd.appendChild(el('h3', '', 'Темы QwizМЭШ'));
        const cl = el('button', 'pwa-icon-btn', '×'); cl.type = 'button'; cl.style.fontSize = '20px';
        cl.addEventListener('click', () => { state.themeSheetOpen = false; render(); });
        hd.appendChild(cl); sh.appendChild(hd);
        const grid = el('div', 'pwa-theme-grid');
        allThemes().forEach((t) => {
            const b = el('button', 'pwa-pos-card' + (t.id === state.activeThemeId ? ' active' : ''));
            b.type = 'button'; b.style.display = 'flex'; b.style.alignItems = 'center'; b.style.gap = '8px';
            const sw = el('span', 'pwa-swatch'); sw.style.background = `linear-gradient(135deg, ${t.colors.bg1} 45%, ${t.colors.primary} 55%)`;
            b.append(sw, el('strong', '', t.name));
            b.addEventListener('click', () => { state.themeSheetOpen = false; selectTheme(t.id); });
            grid.appendChild(b);
        });
        sh.appendChild(grid);
        const goCat = el('button', 'pwa-btn pwa-btn-ghost', 'Открыть каталог и конструктор тем');
        goCat.type = 'button';
        goCat.addEventListener('click', () => { state.themeSheetOpen = false; state.tab = 'settings'; state.settingsSubTab = 'catalog'; fetchCommunityThemes(); });
        sh.appendChild(goCat);
        bd.appendChild(sh);
        bd.addEventListener('click', (e) => { if (e.target === bd) { state.themeSheetOpen = false; render(); } });
        return bd;
    }

    function renderProfileSheet() {
        const bd = el('div', 'pwa-sheet-backdrop');
        const sh = el('div', 'pwa-sheet');
        const hd = el('div', 'pwa-sheet-head');
        hd.appendChild(el('h3', '', 'QwizАккаунт'));
        const cl = el('button', 'pwa-icon-btn', '×'); cl.type = 'button'; cl.style.fontSize = '20px';
        cl.addEventListener('click', () => { state.profileSheetOpen = false; render(); });
        hd.appendChild(cl); sh.appendChild(hd);

        const acct = (state.dashboard && state.dashboard.account) || {};
        const prof = (state.dashboard && state.dashboard.profile) || {};
        const nick = acct.nickname || 'Пользователь';
        const hero = el('div'); hero.style.display = 'flex'; hero.style.alignItems = 'center'; hero.style.gap = '12px';
        const av = el('div', 'pwa-avatar-lg');
        if (acct.avatar_b64 && /^[A-Za-z0-9+/=]+$/.test(acct.avatar_b64)) {
            const img = document.createElement('img'); img.src = 'data:image/jpeg;base64,' + acct.avatar_b64; img.alt = 'Аватар'; av.appendChild(img);
        } else av.textContent = nick[0].toUpperCase();
        const hi = el('div'); hi.style.flex = '1';
        hi.append(el('strong', '', nick), el('div', 'pwa-day-meta', prof.name || 'Ученик'));
        hero.append(av, hi); sh.appendChild(hero);

        const fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'image/*'; fi.style.display = 'none';
        fi.addEventListener('change', async () => {
            const f = fi.files && fi.files[0]; if (!f) return;
            try {
                const b64 = await resizeImageToBase64(f, 320);
                await apiJson('/account/profile/update', { session_token: state.sessionToken, avatar_b64: b64 });
                if (state.dashboard && state.dashboard.account) state.dashboard.account.avatar_b64 = b64;
                render();
            } catch (err) { alert(err.message); }
            fi.value = '';
        });
        const br = el('div'); br.style.display = 'flex'; br.style.gap = '8px';
        const avB = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'Сменить фото'); avB.type = 'button'; avB.addEventListener('click', () => fi.click());
        const loB = el('button', 'pwa-btn pwa-btn-danger pwa-btn-sm', 'Выйти'); loB.type = 'button';
        loB.addEventListener('click', () => {
            state.sessionToken = ''; clearDiary(); state.profileSheetOpen = false;
            try { localStorage.removeItem(WEB_SESSION_KEY); localStorage.removeItem(CACHE_KEY); } catch {}
            render();
        });
        br.append(fi, avB, loB); sh.appendChild(br);

        const addR = (k, v, col) => {
            if (!v) return;
            const r = el('div', 'pwa-info-row');
            const val = el('strong', '', v); if (col) val.style.color = col;
            r.append(el('span', 'pwa-day-meta', k), val); sh.appendChild(r);
        };
        addR('Режим', pwaStateInfo.isRealStandalone ? 'Web App (Standalone)' : 'Предпросмотр', pwaStateInfo.isRealStandalone ? 'var(--grade5)' : 'var(--muted)');
        addR('Класс', prof.class); addR('Школа', prof.school); addR('Email', prof.email); addR('Телефон', prof.phone); addR('Дата рождения', prof.birthday);
        if (typeof acct.token_exp === 'number') {
            const diff = Math.floor(acct.token_exp - Date.now() / 1000);
            addR('Токен МЭШ', diff > 60 ? `Активен (${Math.floor(diff / 3600)} ч ${Math.floor((diff % 3600) / 60)} мин)` : 'Устарел', diff > 60 ? 'var(--grade5)' : 'var(--grade3)');
        }

        const mosSyncBtn = el('button', 'pwa-btn pwa-btn-primary', 'Войти / обновить через mos.ru');
        mosSyncBtn.type = 'button';
        mosSyncBtn.style.marginTop = '10px';
        mosSyncBtn.addEventListener('click', () => { state.profileSheetOpen = false; openMosAuthSheet(); });
        sh.appendChild(mosSyncBtn);

        const det = el('details', 'pwa-helper-details');
        det.appendChild(el('summary', '', 'Обновить AUPD_TOKEN вручную'));
        const f = el('form'); f.style.marginTop = '8px';
        const ti = el('input', 'pwa-input'); ti.placeholder = 'eyJ...';
        const sb = el('button', 'pwa-btn pwa-btn-primary pwa-btn-sm', 'Сохранить'); sb.type = 'submit';
        f.append(ti, sb);
        f.addEventListener('submit', async (e) => {
            e.preventDefault();
            const tok = ti.value.trim();
            if (!isValidMesJwt(tok)) { alert('Проверьте AUPD_TOKEN (должен начинаться с eyJ...).'); return; }
            sb.disabled = true;
            try { await apiJson('/account/token/sync', {session_token:state.sessionToken,token:tok}); }
            catch(err) { sb.disabled=false; alert(err.message); return; }
            setLocalMesToken(tok);
            ti.value = '';
            state.profileSheetOpen = false;
            sb.disabled = false;
            await loadDashboard(true);
        });
        det.appendChild(f); sh.appendChild(det);

        bd.appendChild(sh);
        bd.addEventListener('click', (e) => { if (e.target === bd) { state.profileSheetOpen = false; render(); } });
        return bd;
    }

    function closeAdmin() {
        state.adminSheetOpen = false;
        state.adminUnlocked = false;
        state.adminPwd = state.adminLogin = state.adminRole = state.adminPwdErr = '';
        render();
    }

    function renderAdminSheet() {
        const bd = el('div', 'pwa-sheet-backdrop');
        const sh = el('div', 'pwa-sheet');
        const hd = el('div', 'pwa-sheet-head');
        hd.appendChild(el('h3', '', 'Панель администратора'));
        const cl = el('button', 'pwa-icon-btn', '×'); cl.type = 'button'; cl.style.fontSize = '20px';
        cl.addEventListener('click', () => { closeAdmin(); });
        hd.appendChild(cl); sh.appendChild(hd);

        if (!state.adminUnlocked) {
            const f = el('form');
            const pi = el('input', 'pwa-input'); pi.type = 'password'; pi.placeholder = 'Пароль администратора'; pi.value = state.adminPwd; pi.required = true;
            pi.addEventListener('input', (e) => { state.adminPwd = e.target.value; });
            const sb = el('button', 'pwa-btn pwa-btn-primary', state.adminBusy ? 'Проверка…' : 'Войти в панель'); sb.type = 'submit'; sb.disabled = state.adminBusy;
            const login = el('input', 'pwa-input');
            login.placeholder = 'Ник Qwiz или @логин сотрудника';
            login.value = state.adminLogin;
            login.oninput = () => { state.adminLogin = login.value; };
            f.append(el('small','','Владелец оставляет логин пустым'),login, pi, sb);
            f.addEventListener('submit', async (e) => {
                e.preventDefault();
                state.adminBusy = true; state.adminPwdErr = ''; render();
                try {
                    const result = await apiJson('/admin/verify', { login:state.adminLogin,password:state.adminPwd });
                    if (state.adminSheetOpen) { state.adminRole = result.role; state.adminUnlocked = true; }
                }
                catch (err) { state.adminPwdErr = err.message || 'Неверный пароль'; }
                finally { state.adminBusy = false; render(); }
            });
            sh.appendChild(f);
            if (state.adminPwdErr) { const er = el('div', 'pwa-feedback', state.adminPwdErr); er.style.color = 'var(--grade2)'; sh.appendChild(er); }
        } else {
            const host = el('div');
            sh.append(host);
            window.QwizStaff.mount(host, {login:state.adminLogin,password:state.adminPwd}, state.adminRole);
            const ad = state.adminDraft || { maintenance: false, enabled: false, title: '', text: '', image_b64: '', image_height: 150 };
            const mr = el('div', 'pwa-switch-row');
            const mt = el('button', 'pwa-toggle' + (ad.maintenance ? ' on' : '')); mt.type = 'button';
            mt.addEventListener('click', () => { ad.maintenance = !ad.maintenance; render(); });
            mr.append(el('strong', '', 'Режим техработ'), mt);
            const ar = el('div', 'pwa-switch-row');
            const at = el('button', 'pwa-toggle' + (ad.enabled ? ' on' : '')); at.type = 'button';
            at.addEventListener('click', () => { ad.enabled = !ad.enabled; render(); });
            ar.append(el('strong', '', 'Показывать объявление'), at);
            const ti = el('input', 'pwa-input'); ti.placeholder = 'Заголовок'; ti.value = ad.title; ti.addEventListener('input', (e) => { ad.title = e.target.value; });
            const tx = el('textarea', 'pwa-textarea'); tx.rows = 3; tx.placeholder = 'Текст объявления…'; tx.value = ad.text; tx.addEventListener('input', (e) => { ad.text = e.target.value; });
            const sv = el('button', 'pwa-btn pwa-btn-primary', state.adminBusy ? 'Сохранение…' : 'Сохранить на сервере'); sv.type = 'button'; sv.disabled = state.adminBusy;
            sv.addEventListener('click', async () => {
                state.adminBusy = true; state.adminStatus = 'Сохранение…'; render();
                try {
                    const announcement = { enabled: ad.enabled, title: ad.title.trim(), text: ad.text.trim(), image_b64: ad.image_b64 || '', image_height: ad.image_height || 150 };
                    await apiJson('/admin/update', { login:state.adminLogin, password: state.adminPwd, maintenance: ad.maintenance, announcement });
                    state.serverState = { maintenance: ad.maintenance, announcement };
                    state.adminStatus = '✓ Сохранено на сервере';
                } catch (err) { state.adminStatus = `Ошибка: ${err.message}`; }
                finally { state.adminBusy = false; render(); }
            });
            if (state.adminRole !== 'moderator') sh.append(mr, ar, ti, tx, sv);
            if (state.adminStatus) sh.appendChild(el('div', 'pwa-feedback', state.adminStatus));
        }

        bd.appendChild(sh);
        bd.addEventListener('click', (e) => { if (e.target === bd) { closeAdmin(); } });
        return bd;
    }

    function renderMaintenanceOverlay() {
        const w = el('div', 'pwa-maintenance');
        const ic = document.createElement('img'); ic.src = 'icons/icon-180.png'; ic.alt = 'QwizМЭШ'; ic.className = 'pwa-auth-icon';
        const ann = state.serverState && state.serverState.announcement;
        w.append(ic, el('h1', '', 'Технические работы'), el('p', '', (ann && ann.text) ? String(ann.text) : 'QwizМЭШ временно недоступен. Попробуйте зайти позже.'));
        const b = el('button', 'pwa-btn pwa-btn-primary', 'Проверить снова'); b.type = 'button'; b.style.maxWidth = '240px';
        b.addEventListener('click', () => state.sessionToken ? loadDashboard(true) : fetchServerStateOnly());
        const view = el('button','pwa-btn pwa-btn-primary',state.dashboard ? 'Посмотреть расписание и ДЗ' : 'Нет сохранённого расписания');
        view.disabled = !state.dashboard;
        view.onclick = () => { state.tab='diary'; state.reading=true; render(); };
        const settings = el('button','pwa-btn pwa-btn-ghost','Настройки и темы');
        settings.onclick = () => { state.tab='settings'; state.reading=true; render(); };
        const admin = el('button','pwa-btn pwa-btn-ghost','Администрирование');
        admin.onclick = () => {
            state.adminDraft = {...(ann || {}),maintenance:true};
            state.adminSheetOpen=true;
            render();
        };
        w.append(view,settings,b,admin);
        return w;
    }

    function renderSaved() {
        const nav = el('div','qw-offline');
        const switchTo = (label,tab) => {
            const b = el('button','pwa-btn pwa-btn-sm '+(state.tab===tab?'pwa-btn-primary':'pwa-btn-ghost'),label);
            b.disabled = tab==='diary' && !state.dashboard;
            b.onclick = () => {state.reading=!!tab;state.tab=tab||'diary';render();};
            nav.append(b);
        };
        switchTo('Расписание и ДЗ','diary');
        switchTo('Настройки и темы','settings');
        switchTo('Назад','');
        const layout=el('div','pwa-body-layout nav-top'+(state.settings.days_position==='bottom'?' has-days-bottom':''));
        const main=el('main','pwa-main');
        const extra=el('div');
        layout.append(main,extra);
        root.append(nav,layout);
        main.append(el('div','qw-offline','Техработы · '+(state.cacheSavedAt ? new Date(state.cacheSavedAt).toLocaleString('ru') : 'Нет сохранённых уроков')));
        if (state.tab==='diary' && state.dashboard) renderDiaryTab(main,extra);
        else renderSettingsTab(main);
    }

    // ---------- Mobile mos.ru Login / Handoff Sheet ----------
    let mosPollTimer = null;
    function stopMosPolling() {
        if (mosPollTimer) { clearInterval(mosPollTimer); mosPollTimer = null; }
    }

    async function pollMosHandoffOnce() {
        if (!state.mosSheetOpen || !state.mosHandoffId) return;
        try {
            const res = await apiJson('/auth/mos_handoff/poll', { handoff_id: state.mosHandoffId });
            if (res.status === 'ready') {
                stopMosPolling();
                if (res.synced) {
                    state.mosSheetOpen = false;
                    state.mosStatusText = '';
                    await loadDashboard(true);
                } else if (res.token) {
                    state.pendingMosToken = res.token;
                    state.mosSheetOpen = false;
                    state.authFeedback = '✓ Токен mos.ru получен! Введите никнейм/пароль и нажмите кнопку.';
                    state.authOk = true;
                    render();
                }
            }
        } catch {}
    }

    async function openMosAuthSheet() {
        state.mosSheetOpen = true;
        state.mosStatusText = 'Подготовка ссылки входа mos.ru…';
        state.mosHandoffId = '';
        state.mosQuickKey = '';
        stopMosPolling();
        render();
        try {
            const res = await apiJson('/auth/mos_handoff/start', { session_token: state.sessionToken || '' });
            state.mosHandoffId = res.handoff_id || '';
            state.mosQuickKey = res.quick_sync_key || '';
            state.mosStatusText = 'Войдите на mos.ru и нажмите закладку «QwizМЭШ» — мы ждём токен…';
            mosPollTimer = setInterval(pollMosHandoffOnce, 2200);
        } catch (err) {
            state.mosStatusText = 'Сервер просыпается. Можно вставить токен из буфера или повторить.';
        }
        render();
    }

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && state.mosSheetOpen && state.mosHandoffId) pollMosHandoffOnce();
    });
    window.addEventListener('focus', () => {
        if (state.mosSheetOpen && state.mosHandoffId) pollMosHandoffOnce();
    });

    function buildMosBookmarklet() {
        const qp = [];
        if (state.mosHandoffId) qp.push('id=' + encodeURIComponent(state.mosHandoffId));
        if (state.mosQuickKey) qp.push('k=' + encodeURIComponent(state.mosQuickKey));
        const qs = qp.length ? qp.join('&') + '&' : '';
        const base = QWIZ_API + '/auth/mos_handoff/catch?' + qs + 't=';
        // Reads aupd_token/aupdtoken cookie, falls back to same-origin /v2/token/refresh (handles HttpOnly cookies).
        return "javascript:(async()=>{var rx=/eyJ[A-Za-z0-9_-]{20,}\\.[A-Za-z0-9_-]{20,}\\.[A-Za-z0-9_-]{20,}/,m=document.cookie.match(/(?:^|;\\s*)aupd_?token=([^;]+)/i),t=m?decodeURIComponent(m[1]):'';if(!rx.test(t)){try{var r=await fetch('https://school.mos.ru/v2/token/refresh',{credentials:'include'}),x=await r.text(),f=x.match(rx);if(f)t=f[0];}catch(e){}}if(!rx.test(t)){try{var s=[localStorage,sessionStorage];for(var i=0;i<2;i++){for(var j=0;j<s[i].length;j++){var f=String(s[i].getItem(s[i].key(j))||'').match(rx);if(f){t=f[0];break;}}if(rx.test(t))break;}}catch(e){}}location.href='" + base + "'+encodeURIComponent(t);})()";
    }

    async function consumeHashMesToken() {
        const hash = String(location.hash || '');
        const m = hash.match(/mes_token=([^&]+)/);
        if (!m) return false;
        let tok = '';
        try { tok = decodeURIComponent(m[1]).trim(); } catch { return false; }
        try { history.replaceState(null, '', location.pathname + location.search); } catch {}
        if (!/^eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}$/.test(tok)) return false;

        stopMosPolling();
        state.mosSheetOpen = false;
        if (state.sessionToken) {
            try {
                await apiJson('/account/token/sync', { session_token: state.sessionToken, token: tok });
                setLocalMesToken(tok);
                await loadDashboard(true);
                return true;
            } catch (err) {
                state.errorText = err.message || 'Не удалось сохранить токен mos.ru';
                render();
                return false;
            }
        }
        state.pendingMosToken = tok;
        if (state.authMode === 'login') state.authMode = 'register';
        state.authFeedback = '✓ Токен mos.ru получен! Введите никнейм/пароль и нажмите кнопку.';
        state.authOk = true;
        render();
        return true;
    }
    window.addEventListener('hashchange', () => { consumeHashMesToken(); });

    function renderMosAuthSheet() {
        const bd = el('div', 'pwa-sheet-backdrop');
        const sh = el('div', 'pwa-sheet');
        const hd = el('div', 'pwa-sheet-head');
        hd.appendChild(el('h3', '', 'Вход через mos.ru'));
        const cl = el('button', 'pwa-icon-btn', '×'); cl.type = 'button'; cl.style.fontSize = '20px';
        cl.addEventListener('click', () => { state.mosSheetOpen = false; stopMosPolling(); render(); });
        hd.appendChild(cl); sh.appendChild(hd);

        const stBox = el('div', 'pwa-banner warn');
        stBox.appendChild(el('span', '', 'Сам mos.ru не возвращает в QwizМЭШ — после входа откроется обычный дневник. Чтобы передать вход обратно, выполните шаги 1 → 2 → 3 ниже.'));
        sh.appendChild(stBox);

        const s1 = el('div', 'pwa-card pwa-card-compact');
        s1.appendChild(el('strong', '', '1. Один раз сохраните закладку «QwizМЭШ»'));
        const d1 = el('div', 'pwa-day-meta', 'Нажмите «Скопировать», добавьте любую страницу в закладки браузера → нажмите «Изменить» → назовите «QwizМЭШ» и вставьте скопированный код в поле «Адрес (URL)».');
        d1.style.margin = '4px 0 8px';
        const copyBm = el('button', 'pwa-btn pwa-btn-primary pwa-btn-sm', state.mosQuickKey ? 'Скопировать код закладки (привязана)' : 'Скопировать код закладки');
        copyBm.type = 'button';
        copyBm.addEventListener('click', () => {
            const bm = buildMosBookmarklet();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(bm).then(() => {
                    copyBm.textContent = '✓ Код скопирован! Вставьте в адрес закладки';
                    setTimeout(() => { copyBm.textContent = state.mosQuickKey ? 'Скопировать код закладки (привязана)' : 'Скопировать код закладки'; }, 2600);
                }).catch(() => { window.prompt('Скопируйте код закладки:', bm); });
            } else {
                window.prompt('Скопируйте код закладки:', bm);
            }
        });
        s1.append(d1, copyBm);
        sh.appendChild(s1);

        const s2 = el('div', 'pwa-card pwa-card-compact');
        s2.appendChild(el('strong', '', '2. Войдите на school.mos.ru'));
        const d2 = el('div', 'pwa-day-meta', 'Войдите через mos.ru — откроется обычный сайт МЭШ. Не закрывайте его.');
        d2.style.margin = '4px 0 8px';
        const openMos = el('a', 'pwa-btn pwa-btn-ghost', 'Открыть вход mos.ru');
        openMos.href = 'https://school.mos.ru/v3/auth/sudir/login';
        openMos.target = '_blank';
        openMos.rel = 'noopener';
        s2.append(d2, openMos);
        sh.appendChild(s2);

        const s3 = el('div', 'pwa-card pwa-card-compact');
        s3.appendChild(el('strong', '', '3. Нажмите закладку «QwizМЭШ» на странице МЭШ'));
        const d3 = el('div', 'pwa-day-meta', 'Пока открыт дневник school.mos.ru, откройте закладки браузера (или начните вводить «QwizМЭШ» в адресной строке) и нажмите её — появится зелёный экран возврата входа.');
        d3.style.margin = '4px 0 0';
        s3.append(d3);
        sh.appendChild(s3);

        const clipBtn = el('button', 'pwa-btn pwa-btn-ghost', 'Вставить токен из буфера обмена');
        clipBtn.type = 'button';
        clipBtn.addEventListener('click', async () => {
            try {
                const txt = await navigator.clipboard.readText();
                const m = String(txt || '').match(/eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/);
                if (!m) { alert('В буфере обмена не найден токен МЭШ (eyJ...).'); return; }
                const tok = m[0];
                if (state.sessionToken) {
                    try { await apiJson('/account/token/sync',{session_token:state.sessionToken,token:tok}); }
                    catch (err) { alert(err.message); return; }
                    setLocalMesToken(tok);
                    state.mosSheetOpen = false;
                    stopMosPolling();
                    await loadDashboard(true);
                } else {
                    state.pendingMosToken = tok;
                    state.mosSheetOpen = false;
                    stopMosPolling();
                    state.authFeedback = '✓ Токен подставлен!';
                    state.authOk = true;
                    render();
                }
            } catch {
                alert('Браузер не разрешил чтение буфера — используйте закладку или вставьте токен вручную в Профиле.');
            }
        });
        sh.appendChild(clipBtn);

        const note = el('div', 'pwa-day-meta', 'Совет: сервер теперь сам продлевает сессию mos.ru в фоне, поэтому входить заново нужно гораздо реже. Также вход на ПК автоматически обновляет телефон.');
        note.style.textAlign = 'center';
        sh.appendChild(note);

        bd.appendChild(sh);
        bd.addEventListener('click', (e) => { if (e.target === bd) { state.mosSheetOpen = false; stopMosPolling(); render(); } });
        return bd;
    }

    // ---------- Persistent Shell Main Render (Zero Dock Teardown & Scroll Preservation) ----------
    let persistentNavPos = '';
    let persistentDockEl = null;
    let persistentBodyLayout = null;
    let persistentTopbar = null;
    let persistentMain = null;
    let persistentDaysBottomHost = null;
    let persistentModalsHost = null;
    let persistentMode = ''; // 'maint' | 'auth' | 'app'
    let lastRenderedTab = '';

    function render() {
        applyThemeVariables(getActiveTheme());
        syncWallpaperLayer();

        document.documentElement.dataset.reduceMotion = String(state.settings.reduce_motion);
        if (!state.serverState?.maintenance) state.reading = false;
        const nextMode = (state.serverState && state.serverState.maintenance)
            ? 'maint'
            : (!state.sessionToken ? 'auth' : 'app');

        if (nextMode !== 'app') {
            persistentMode = nextMode;
            persistentNavPos = '';
            persistentDockEl = null;
            persistentBodyLayout = null;
            persistentTopbar = null;
            persistentMain = null;
            persistentDaysBottomHost = null;
            persistentModalsHost = null;
            Array.from(root.children).forEach((ch) => { if (ch !== wallpaperEl) root.removeChild(ch); });
            if (nextMode === 'maint') {
                if (state.adminSheetOpen) root.appendChild(renderAdminSheet());
                else if (state.reading) renderSaved();
                else root.appendChild(renderMaintenanceOverlay());
                return;
            }
            root.appendChild(renderTopbar());
            root.appendChild(renderAuthScreen());
            if (state.adminSheetOpen) root.appendChild(renderAdminSheet());
            if (state.mosSheetOpen) root.appendChild(renderMosAuthSheet());
            return;
        }

        const navPos = state.settings.nav_position || 'bottom';
        const hasDaysBottom = state.tab === 'diary' && (state.settings.days_position || 'top') === 'bottom';

        if (persistentMode !== 'app' || persistentNavPos !== navPos) {
            persistentMode = 'app';
            persistentNavPos = navPos;
            Array.from(root.children).forEach((ch) => { if (ch !== wallpaperEl) root.removeChild(ch); });

            persistentTopbar = renderTopbar();
            root.appendChild(persistentTopbar);

            persistentBodyLayout = el('div', `pwa-body-layout nav-${navPos}` + (hasDaysBottom ? ' has-days-bottom' : ''));
            persistentDockEl = null;

            if (navPos === 'top') {
                const topNav = el('div', 'pwa-nav-top-wrap');
                persistentDockEl = buildDockEl();
                topNav.appendChild(persistentDockEl);
                persistentBodyLayout.appendChild(topNav);
            } else if (navPos === 'left') {
                const rail = el('aside', 'pwa-nav-left-rail');
                NAV_ITEMS.forEach((it) => {
                    const btn = el('button', 'pwa-dock-btn' + (state.tab === it.id ? ' active' : ''));
                    btn.type = 'button';
                    btn.dataset.tabId = it.id;
                    btn.style.padding = '9px 2px';
                    btn.append(svgEl(it.icon, 18), el('span', '', it.label.slice(0, 7)));
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (state.tab === it.id) return;
                        state.tab = it.id;
                        render();
                    });
                    rail.appendChild(btn);
                });
                persistentDockEl = rail;
                persistentBodyLayout.appendChild(rail);
            }

            persistentMain = el('main', 'pwa-main' + (state.tab === 'ai' ? ' is-ai' : ''));
            persistentBodyLayout.appendChild(persistentMain);

            persistentDaysBottomHost = el('div');
            persistentBodyLayout.appendChild(persistentDaysBottomHost);

            if (navPos === 'bottom') {
                const dockWrap = el('div', 'pwa-dock-wrap');
                persistentDockEl = buildDockEl();
                dockWrap.appendChild(persistentDockEl);
                persistentBodyLayout.appendChild(dockWrap);
            }

            root.appendChild(persistentBodyLayout);

            persistentModalsHost = el('div');
            root.appendChild(persistentModalsHost);
        } else {
            // Replace topbar cleanly (badges/avatar/spinner) without touching dock or scroll
            const newTopbar = renderTopbar();
            root.replaceChild(newTopbar, persistentTopbar);
            persistentTopbar = newTopbar;
            persistentBodyLayout.className = `pwa-body-layout nav-${navPos}` + (hasDaysBottom ? ' has-days-bottom' : '');
            persistentMain.className = 'pwa-main' + (state.tab === 'ai' ? ' is-ai' : '');
            updateDockActiveVisual(persistentDockEl);
        }

        const prevScroll = (lastRenderedTab === state.tab) ? persistentMain.scrollTop : 0;
        lastRenderedTab = state.tab;

        persistentMain.textContent = '';
        persistentDaysBottomHost.textContent = '';
        renderBanners(persistentMain);

        if (state.tab === 'diary') renderDiaryTab(persistentMain, persistentDaysBottomHost);
        else if (state.tab === 'marks') renderMarksTab(persistentMain);
        else if (state.tab === 'overview') renderOverviewTab(persistentMain);
        else if (state.tab === 'ai') renderAiTab(persistentMain);
        else renderSettingsTab(persistentMain);

        persistentMain.scrollTop = prevScroll;

        persistentModalsHost.textContent = '';
        if (state.notifOpen) persistentModalsHost.appendChild(renderNotificationsSheet());
        if (state.themeSheetOpen) persistentModalsHost.appendChild(renderThemeSheet());
        if (state.profileSheetOpen) persistentModalsHost.appendChild(renderProfileSheet());
        if (state.adminSheetOpen) persistentModalsHost.appendChild(renderAdminSheet());
        if (state.mosSheetOpen) persistentModalsHost.appendChild(renderMosAuthSheet());
    }

    async function checkStatus() {
        try {
            const resp = await fetchWithTimeout(QWIZ_API+'/state',{cache:'no-store'},9000);
            if (!resp.ok) return;
            const st = await resp.json();
            const was = Boolean(state.serverState?.maintenance);
            if (was !== Boolean(st.maintenance)) {
                state.serverState = st;
                state.profileSheetOpen = state.notifOpen = state.mosSheetOpen = false;
                render();
                if (was && state.sessionToken) loadDashboard();
            }
            if (state.sessionToken) await apiJson('/account/status',{session_token:state.sessionToken});
        } catch { /* Keep the last known state offline. */ }
    }
    setInterval(checkStatus, 45000);
    window.addEventListener('focus', checkStatus);

    // First-launch cinematic loading screen (live Canvas aurora + skyline + bokeh, theme-aware)
    const INTRO_SEEN_KEY = 'qwiz_pwa_intro_seen_v1';
    function showCinematicIntro(force) {
        if (!pwaStateInfo.isPwa) return;
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!force && (reduced || state.settings.reduce_motion)) return;
        try {
            if (!force && localStorage.getItem(INTRO_SEEN_KEY) === '1') return;
        } catch {}
        if (document.getElementById('qwizCinematicIntro')) return;

        const overlay = el('div', 'qwiz-intro');
        overlay.id = 'qwizCinematicIntro';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-label', 'Загрузка QwizМЭШ');

        const sky = el('div', 'qi-sky');
        const halftone = el('div', 'qi-halftone');
        const canvas = document.createElement('canvas');
        canvas.className = 'qi-canvas';
        const sweep = el('div', 'qi-sweep');

        const titleWrap = el('div', 'qi-title-wrap');
        const halo = el('div', 'qi-halo');
        const icon = document.createElement('img');
        icon.className = 'qi-mark';
        icon.src = 'icons/icon-180.png';
        icon.alt = '';
        halo.appendChild(icon);
        const h = el('h1', 'qi-title', 'QwizМЭШ');
        const sub = el('p', 'qi-sub', 'Школьный дневник нового поколения');
        titleWrap.append(halo, h, sub);

        const skipBtn = el('button', 'qi-skip', 'Пропустить');
        skipBtn.type = 'button';

        const statusEl = el('span', 'qi-status', 'Запуск QwizМЭШ…');
        const pWrap = el('div', 'qi-progress-wrap');
        const pMeta = el('div', 'qi-progress-meta');
        pMeta.append(statusEl, el('span', '', 'Москва · 1.1R'));
        const pTrack = el('div', 'qi-progress-track');
        pTrack.appendChild(el('div', 'qi-progress-fill'));
        pWrap.append(pMeta, pTrack);

        overlay.append(sky, canvas, halftone, titleWrap, sweep, skipBtn, pWrap);
        document.body.appendChild(overlay);

        // Live 60 FPS Canvas: aurora waves, glowing horizon orb, parallax skyline + twinkling windows, bokeh motes
        const ctx = canvas.getContext('2d');
        const cs = getComputedStyle(document.documentElement);
        const primary = (cs.getPropertyValue('--primary') || '#3b82f6').trim();
        const primarySoft = (cs.getPropertyValue('--primary-soft') || '#93c5fd').trim();
        const bg1 = (cs.getPropertyValue('--bg1') || '#111214').trim();

        const motes = Array.from({ length: 28 }, (_, i) => ({
            x: (i * 0.371 + 0.08) % 1,
            y: (i * 0.619 + 0.05) % 1,
            r: 1.4 + (i % 5) * 1.15,
            sp: 0.018 + (i % 4) * 0.01,
            ph: i * 1.7,
        }));
        const towers = Array.from({ length: 18 }, (_, i) => ({
            x: i / 17,
            w: 0.048 + ((i * 19) % 10) * 0.0045,
            h: 0.11 + ((i * 37) % 13) * 0.012,
            far: i % 2 === 0,
            winSeed: i * 13 + 7,
        }));

        let raf = 0;
        let closed = false;
        let timer = 0;
        const startTs = performance.now();
        const hexToRgba = (hex, a) => {
            const c = hex.replace('#', '');
            if (c.length !== 6) return `rgba(99,140,255,${a})`;
            const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
            return `rgba(${r},${g},${b},${a})`;
        };

        const drawFrame = (now) => {
            if (closed || !ctx) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const W = Math.max(1, overlay.clientWidth);
            const H = Math.max(1, overlay.clientHeight);
            if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
                canvas.width = Math.round(W * dpr);
                canvas.height = Math.round(H * dpr);
            }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const t = (now - startTs) / 1000;
            const easeP = Math.min(1, t / 3.2);
            ctx.clearRect(0, 0, W, H);

            // Rising luminous horizon orb
            const orbY = H * (0.67 - 0.08 * easeP);
            const orbR = Math.min(W * 0.72, 340) * (0.85 + 0.16 * easeP);
            const og = ctx.createRadialGradient(W * 0.5, orbY, orbR * 0.05, W * 0.5, orbY, orbR);
            og.addColorStop(0, hexToRgba(primarySoft, 0.55));
            og.addColorStop(0.42, hexToRgba(primary, 0.28));
            og.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = og;
            ctx.beginPath();
            ctx.arc(W * 0.5, orbY, orbR, 0, Math.PI * 2);
            ctx.fill();

            // Drifting silk aurora ribbons
            for (let b = 0; b < 3; b++) {
                ctx.beginPath();
                const baseY = H * (0.28 + b * 0.11);
                ctx.moveTo(0, baseY);
                for (let x = 0; x <= W; x += 24) {
                    const y = baseY + Math.sin(x * 0.0085 + t * (0.65 + b * 0.18) + b * 1.9) * (20 + b * 8);
                    ctx.lineTo(x, y);
                }
                ctx.lineTo(W, baseY + 95);
                ctx.lineTo(0, baseY + 95);
                ctx.closePath();
                const ag = ctx.createLinearGradient(0, baseY - 24, 0, baseY + 95);
                ag.addColorStop(0, hexToRgba(b === 1 ? primarySoft : primary, 0.14 - b * 0.025));
                ag.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = ag;
                ctx.fill();
            }

            // Twinkling bokeh motes rising gently
            for (let i = 0; i < motes.length; i++) {
                const m = motes[i];
                const mx = (m.x + Math.sin(t * 0.35 + m.ph) * 0.015) * W;
                const my = ((m.y - t * m.sp) % 1 + 1) % 1 * H;
                const alpha = (0.22 + 0.3 * (0.5 + 0.5 * Math.sin(t * 1.6 + m.ph)));
                const mg = ctx.createRadialGradient(mx, my, 0, mx, my, m.r * 2.8);
                mg.addColorStop(0, hexToRgba(primarySoft, alpha));
                mg.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = mg;
                ctx.beginPath();
                ctx.arc(mx, my, m.r * 2.8, 0, Math.PI * 2);
                ctx.fill();
            }

            // 2-layer parallax city skyline with soft twinkling campus windows
            for (let pass = 0; pass < 2; pass++) {
                const isFar = pass === 0;
                const drift = (isFar ? -10 : 14) * easeP;
                ctx.fillStyle = isFar ? hexToRgba(primary, 0.24) : hexToRgba(bg1, 0.94);
                for (let i = 0; i < towers.length; i++) {
                    const tw = towers[i];
                    if (tw.far !== isFar) continue;
                    const tx = tw.x * W - (tw.w * W) * 0.4 + drift;
                    const twPx = tw.w * W * (isFar ? 1.15 : 1.35);
                    const thPx = tw.h * H * (isFar ? 1.18 : 0.86);
                    const ty = H - thPx + 6;
                    ctx.fillRect(tx, ty, twPx, thPx + 10);
                    if (!isFar) {
                        for (let wy = ty + 14; wy < H - 54; wy += 16) {
                            for (let wx = tx + 7; wx < tx + twPx - 10; wx += 11) {
                                const hsh = Math.sin(tw.winSeed + wx * 0.37 + wy * 0.19);
                                if (hsh > 0.52) {
                                    const blink = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.1 + hsh * 12));
                                    ctx.fillStyle = `rgba(255, 206, 128, ${blink.toFixed(2)})`;
                                    ctx.fillRect(wx, wy, 3.2, 4.5);
                                }
                            }
                        }
                        ctx.fillStyle = hexToRgba(bg1, 0.94);
                    }
                }
            }

            raf = requestAnimationFrame(drawFrame);
        };
        raf = requestAnimationFrame(drawFrame);

        const steps = [
            [700, 'Подключаем расписание…'],
            [1550, 'Проверяем оценки и темы…'],
            [2450, 'Почти готово…'],
        ];
        const stepTimers = steps.map(([ms, txt]) => setTimeout(() => {
            if (!closed) statusEl.textContent = txt;
        }, ms));

        const close = () => {
            if (closed) return;
            closed = true;
            cancelAnimationFrame(raf);
            clearTimeout(timer);
            stepTimers.forEach(clearTimeout);
            try { localStorage.setItem(INTRO_SEEN_KEY, '1'); } catch {}
            document.removeEventListener('keydown', onKey);
            overlay.classList.add('is-leaving');
            setTimeout(() => overlay.remove(), 540);
        };
        const onKey = (e) => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') close(); };
        overlay.addEventListener('click', close);
        skipBtn.addEventListener('click', (e) => { e.stopPropagation(); close(); });
        document.addEventListener('keydown', onKey);
        timer = setTimeout(close, 3350);
    }

    // Boot
    render();
    showCinematicIntro(false);
    consumeHashMesToken().then((handled) => {
        if (handled) return;
        if (state.sessionToken) loadDashboard(false);
        else fetchServerStateOnly();
    });
})();
