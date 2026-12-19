/* ============================================================
   QwizМЭШ 1.0R — Mobile Web App (PWA) & Installer Controller
   ============================================================ */
(function () {
    'use strict';

    const QWIZ_API = 'https://mesh-ai-proxy.onrender.com';
    const WEB_SESSION_KEY = 'qwiz_web_session_v1';
    const THEME_KEY = 'qwiz_site_theme';
    const CACHE_KEY = 'qwiz_pwa_dashboard_cache_v1';
    const REDUCED_FX_KEY = 'qwiz_pwa_reduced_fx';
    const SECRET_CODE = 'qwiz_unlock_ai_dev';

    const THEMES = [
        { id: 'dark', name: 'Тёмная', bg: '#111214', primary: '#3b82f6' },
        { id: 'light', name: 'Светлая', bg: '#f4f5f7', primary: '#2563eb' },
        { id: 'purple', name: 'Фиолетовая', bg: '#161121', primary: '#7c3aed' },
        { id: 'sakura-light', name: 'Sakura Light', bg: '#faf4f6', primary: '#be123c' },
        { id: 'sakura-dark', name: 'Sakura Dark', bg: '#160e18', primary: '#db2777' },
        { id: 'sea', name: 'Морская Glass', bg: '#0b1622', primary: '#0ea5e9' },
        { id: 'amber', name: 'Янтарная', bg: '#171310', primary: '#f59e0b' }
    ];

    const THEME_COLORS = {
        dark: '#111214',
        light: '#f4f5f7',
        purple: '#161121',
        'sakura-light': '#faf4f6',
        'sakura-dark': '#160e18',
        sea: '#0b1622',
        amber: '#171310'
    };

    const pwaStateInfo = window.__QWIZ_PWA_STATE__ || {
        isPwa: false,
        isRealStandalone: false,
        isPreviewParam: false
    };

    // ---------- Register Service Worker ----------
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
        });
    }

    // Listen for live switch to standalone mode after install
    if (window.matchMedia) {
        try {
            const mq = window.matchMedia('(display-mode: standalone)');
            const onChange = (e) => {
                if (e.matches && !pwaStateInfo.isPwa) {
                    location.reload();
                }
            };
            if (mq.addEventListener) mq.addEventListener('change', onChange);
        } catch {}
    }

    // ---------- Theme Sync ----------
    function applyTheme(themeId) {
        const valid = THEMES.some((t) => t.id === themeId) ? themeId : 'dark';
        document.documentElement.setAttribute('data-theme', valid);
        try { localStorage.setItem(THEME_KEY, valid); } catch {}
        const meta = document.getElementById('metaThemeColor');
        if (meta) meta.setAttribute('content', THEME_COLORS[valid] || '#111214');
        return valid;
    }

    // ---------- Safe DOM Helper (Zero innerHTML for untrusted data) ----------
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = String(text);
        return node;
    }

    function svgEl(pathD, size = 20, viewBox = '0 0 24 24', fill = 'none') {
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
        const paths = Array.isArray(pathD) ? pathD : [pathD];
        paths.forEach((d) => {
            const p = document.createElementNS(ns, 'path');
            p.setAttribute('d', d);
            svg.appendChild(p);
        });
        return svg;
    }

    // ---------- Website PWA Installer (when NOT in PWA mode) ----------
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
        pInfo.append(
            el('strong', '', 'QwizМЭШ 1.0R · Web App'),
            el('div', '', 'Расписание, оценки, профиль и ИИ-помощник прямо с рабочего стола телефона.')
        );
        pInfo.lastChild.style.fontSize = '12.5px';
        pInfo.lastChild.style.color = 'var(--muted)';
        pInfo.lastChild.style.marginTop = '2px';
        preview.append(icon, pInfo);
        container.appendChild(preview);

        const steps = el('div', 'pwa-install-steps');
        const addStep = (n, text) => {
            const s = el('div', 'pwa-install-step');
            s.append(el('span', 'pwa-step-num', String(n)), el('span', '', text));
            steps.appendChild(s);
        };

        if (isIOS) {
            addStep(1, 'Откройте этот сайт в браузере Safari на iPhone или iPad.');
            addStep(2, 'Нажмите кнопку «Поделиться» (квадрат со стрелкой вверх) на нижней панели.');
            addStep(3, 'Прокрутите вниз и выберите «На экран „Домой“».');
            addStep(4, 'Нажмите «Добавить» — появится чёрная иконка МЭШ. При запуске с неё откроется мобильное приложение без адресной строки.');
        } else if (isAndroid) {
            addStep(1, 'Откройте страницу в Chrome, Edge или Samsung Internet.');
            addStep(2, 'Нажмите меню браузера «⋮» в правом верхнем углу.');
            addStep(3, 'Выберите «Установить приложение» или «Добавить на главный экран».');
            addStep(4, 'Запускайте QwizМЭШ с новой иконки — сайт сам переключится в режим приложения.');
        } else {
            addStep(1, 'Откройте этот адрес (idk1365.github.io/MESH-Site) на телефоне в Safari (iOS) или Chrome (Android).');
            addStep(2, 'Добавьте страницу на главный экран — иконка МЭШ будет такой же, как у ПК-версии.');
            addStep(3, 'А если хотите посмотреть мобильный интерфейс прямо сейчас на компьютере, нажмите кнопку предпросмотра ниже.');
        }
        container.appendChild(steps);

        const actions = el('div');
        actions.style.display = 'flex';
        actions.style.flexWrap = 'wrap';
        actions.style.gap = '10px';
        actions.style.marginTop = '12px';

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

        const previewLink = el('a', 'btn-secondary', 'Предпросмотр веб-приложения');
        previewLink.href = '?app=1';
        actions.appendChild(previewLink);
        container.appendChild(actions);
    }

    function openInstallModal() {
        if (deferredInstallPrompt) {
            deferredInstallPrompt.prompt();
            deferredInstallPrompt.userChoice.finally(() => {
                deferredInstallPrompt = null;
            });
            return;
        }
        buildInstallModalContent();
        const modal = document.getElementById('pwaInstallModal');
        if (modal) modal.classList.add('open');
    }

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        const btn = document.getElementById('openPwaInstallBtn');
        if (btn) {
            const inner = btn.querySelector('.lg-content') || btn;
            inner.textContent = 'Установить на телефон';
        }
    });

    window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
    });

    function wireSiteInstallerButtons() {
        const modal = document.getElementById('pwaInstallModal');
        const openBtns = document.querySelectorAll('#openPwaInstallBtn, .js-open-pwa-install');
        openBtns.forEach((b) => b.addEventListener('click', openInstallModal));
        const closeBtn = document.getElementById('closePwaInstallBtn');
        if (closeBtn && modal) {
            closeBtn.addEventListener('click', () => modal.classList.remove('open'));
        }
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.classList.remove('open');
            });
        }
    }

    if (!pwaStateInfo.isPwa) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', wireSiteInstallerButtons);
        } else {
            wireSiteInstallerButtons();
        }
        return;
    }

    // ============================================================
    // STANDALONE MOBILE WEB APP (QwizМЭШ 1.0R)
    // ============================================================

    const root = document.getElementById('qwizPwaRoot');
    if (!root) return;

    const savedTheme = (() => {
        try { return localStorage.getItem(THEME_KEY) || 'dark'; } catch { return 'dark'; }
    })();
    let currentTheme = applyTheme(savedTheme);
    let reducedFx = (() => {
        try { return localStorage.getItem(REDUCED_FX_KEY) === '1'; } catch { return false; }
    })();
    if (reducedFx) document.documentElement.setAttribute('data-reduced-fx', '1');

    const state = {
        tab: 'diary', // 'diary' | 'marks' | 'ai' | 'profile'
        sessionToken: (() => { try { return localStorage.getItem(WEB_SESSION_KEY) || ''; } catch { return ''; } })(),
        authMode: 'login', // 'login' | 'register' | 'rebind'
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
        expandedLessonKey: '',
        lessonDetailsCache: {},
        marksPeriod: 'ALL',
        aiMessages: [
            {
                role: 'ai',
                text: 'Привет! Я ИИ-помощник QwizМЭШ 1.0R. Я уже вижу твоё расписание, домашки и оценки — спроси о чём угодно или выбери быстрый запрос ниже.'
            }
        ],
        aiBusy: false,
        aiUnrestricted: false,
        notifOpen: false,
        errorText: ''
    };

    // ---------- Helpers ----------
    function todayIso() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const d = String(now.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function addDaysIso(iso, delta) {
        const dt = new Date(iso + 'T12:00:00');
        dt.setDate(dt.getDate() + delta);
        const y = dt.getFullYear();
        const m = String(dt.getMonth() + 1).padStart(2, '0');
        const d = String(dt.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function getCurrentMondayIso() {
        const now = new Date();
        const dow = now.getDay(); // 0=Sun..6=Sat
        const diff = dow === 0 ? -6 : 1 - dow;
        return addDaysIso(todayIso(), diff);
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
        return 'var(--muted)';
    }

    function avgColorVar(avg) {
        const n = Number(avg);
        if (!Number.isFinite(n) || n <= 0) return 'var(--muted)';
        if (n >= 4.5) return 'var(--grade5)';
        if (n >= 3.5) return 'var(--grade4)';
        if (n >= 2.5) return 'var(--grade3)';
        return 'var(--grade2)';
    }

    function applyGradeChipStyle(node, val) {
        const col = gradeColorVar(val);
        node.style.color = col;
        node.style.background = `color-mix(in srgb, ${col} 16%, transparent)`;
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
        const parts = [
            person.last_name || person.lastName || '',
            person.first_name || person.firstName || '',
            person.middle_name || person.middleName || ''
        ].map((x) => String(x).trim()).filter(Boolean);
        if (parts.length) return parts.join(' ');
        return String(person.name || person.full_name || person.fullName || person.display_name || person.short_name || '').trim();
    }

    function parseLesson(ev, idx) {
        const startIso = String(ev && ev.start_at || '');
        const finishIso = String(ev && ev.finish_at || '');
        const fmtTime = (iso) => {
            const m = iso.match(/(\d{2}):(\d{2})/);
            return m ? `${m[1]}:${m[2]}` : '';
        };
        const sT = fmtTime(startIso);
        const fT = fmtTime(finishIso);
        const time = sT && fT ? `${sT} – ${fT}` : sT;

        const roomName = String(ev && ev.room_name || '').trim();
        const roomNum = String(ev && ev.room_number || '').trim();
        let cabinet = '';
        if (roomNum) cabinet = roomName ? `${roomName} ${roomNum}` : `каб. ${roomNum}`;
        else if (roomName) cabinet = roomName;

        const hwParts = [];
        let materialCount = 0;
        const hw = ev && ev.homework;
        if (hw) {
            if (Array.isArray(hw.descriptions)) {
                hw.descriptions.forEach((d) => { if (d && String(d).trim()) hwParts.push(String(d).trim()); });
            }
            if (Array.isArray(hw.entries)) {
                hw.entries.forEach((entry) => {
                    if (entry && entry.description && String(entry.description).trim()) {
                        hwParts.push(String(entry.description).trim());
                    }
                    if (entry && Array.isArray(entry.attachments)) materialCount += entry.attachments.length;
                });
            }
            if (hw.materials) {
                materialCount += Number(hw.materials.count_execute || 0) + Number(hw.materials.count_learn || 0);
            }
        }
        const homework = Array.from(new Set(hwParts)).join(' • ');

        const grades = [];
        if (ev && Array.isArray(ev.marks)) {
            ev.marks.forEach((m) => { if (m && m.value) grades.push(String(m.value)); });
        }

        const dateMatch = startIso.match(/^(\d{4}-\d{2}-\d{2})/);
        const dateStr = dateMatch ? dateMatch[1] : 'no-date';

        return {
            num: idx + 1,
            time,
            sT,
            fT,
            startIso,
            finishIso,
            cabinet,
            subject: (ev && ev.subject_name) || 'Урок',
            homework,
            grades,
            materialCount,
            replaced: Boolean(ev && ev.replaced),
            eventId: ev && ev.id !== undefined ? ev.id : null,
            teacher: extractPersonName(ev && (ev.teacher || ev.teacher_name)),
            replacementTeacher: extractPersonName(ev && (ev.replacement_teacher || ev.substitute_teacher || ev.replaced_by_teacher)),
            dateStr,
            source: (ev && ev.source) || 'PLAN',
            hasCdz: /цдз/i.test(homework)
        };
    }

    function groupEventsByDate(eventsPayload) {
        const rawList = Array.isArray(eventsPayload)
            ? eventsPayload
            : ((eventsPayload && (eventsPayload.response || eventsPayload.payload)) || []);
        const buckets = {};
        rawList.forEach((ev) => {
            const m = String(ev && ev.start_at || '').match(/^(\d{4}-\d{2}-\d{2})/);
            const key = m ? m[1] : 'no-date';
            if (!buckets[key]) buckets[key] = [];
            buckets[key].push(ev);
        });
        const result = {};
        Object.keys(buckets).sort().forEach((k) => {
            const sorted = buckets[k].sort((a, b) => String(a && a.start_at || '').localeCompare(String(b && b.start_at || '')));
            result[k] = sorted.map((ev, i) => parseLesson(ev, i));
        });
        return result;
    }

    function timeToMinutes(hhmm) {
        const m = String(hhmm || '').match(/^(\d{2}):(\d{2})$/);
        if (!m) return null;
        return Number(m[1]) * 60 + Number(m[2]);
    }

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

    // Safe inline Markdown renderer (**bold**, *italic*, `code`)
    function appendInlineMd(parent, text) {
        const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
        let last = 0;
        let match;
        while ((match = regex.exec(text)) !== null) {
            if (match.index > last) {
                parent.appendChild(document.createTextNode(text.slice(last, match.index)));
            }
            const tok = match[0];
            if (tok.startsWith('**')) {
                parent.appendChild(el('strong', '', tok.slice(2, -2)));
            } else if (tok.startsWith('`')) {
                parent.appendChild(el('code', '', tok.slice(1, -1)));
            } else {
                parent.appendChild(el('em', '', tok.slice(1, -1)));
            }
            last = regex.lastIndex;
        }
        if (last < text.length) {
            parent.appendChild(document.createTextNode(text.slice(last)));
        }
    }

    function renderSafeMarkdown(container, rawText) {
        const cleaned = cleanLatex(rawText);
        const blocks = cleaned.split(/(```[\s\S]*?```)/g);
        blocks.forEach((blk) => {
            if (blk.startsWith('```') && blk.endsWith('```')) {
                const codeText = blk.slice(3, -3).replace(/^[a-zA-Z0-9_-]*\n/, '');
                const pre = el('pre');
                pre.appendChild(el('code', '', codeText));
                container.appendChild(pre);
                return;
            }
            const lines = blk.split('\n');
            let listEl = null;
            let listType = '';
            const flushList = () => { listEl = null; listType = ''; };
            lines.forEach((line) => {
                const trimmed = line.trim();
                if (!trimmed) { flushList(); return; }
                const hMatch = trimmed.match(/^(#{1,4})\s+(.+)/);
                if (hMatch) {
                    flushList();
                    const h = el(hMatch[1].length <= 2 ? 'h3' : 'h4');
                    appendInlineMd(h, hMatch[2]);
                    container.appendChild(h);
                    return;
                }
                const ulMatch = trimmed.match(/^[-•*]\s+(.+)/);
                if (ulMatch) {
                    if (listType !== 'ul') {
                        listEl = el('ul');
                        listType = 'ul';
                        container.appendChild(listEl);
                    }
                    const li = el('li');
                    appendInlineMd(li, ulMatch[1]);
                    listEl.appendChild(li);
                    return;
                }
                const olMatch = trimmed.match(/^\d+[.)]\s+(.+)/);
                if (olMatch) {
                    if (listType !== 'ol') {
                        listEl = el('ol');
                        listType = 'ol';
                        container.appendChild(listEl);
                    }
                    const li = el('li');
                    appendInlineMd(li, olMatch[1]);
                    listEl.appendChild(li);
                    return;
                }
                flushList();
                const p = el('p');
                appendInlineMd(p, trimmed);
                container.appendChild(p);
            });
        });
    }

    function buildAiContext() {
        const d = state.dashboard;
        if (!d) return '';
        const byDate = groupEventsByDate(d.events);
        const parts = [];
        if (state.selectedDay && byDate[state.selectedDay]) {
            const ls = byDate[state.selectedDay];
            const lines = ls.map((l) => `  • ${l.time} ${l.subject}${l.homework ? ' — ДЗ: ' + l.homework : ''}${l.grades.length ? ' [оценки: ' + l.grades.join(', ') + ']' : ''}`);
            parts.push(`ВЫБРАННЫЙ ДЕНЬ (${prettyDayLong(state.selectedDay)}):\n${lines.join('\n')}`);
        }
        const schedLines = [];
        Object.keys(byDate).forEach((dayStr) => {
            if (dayStr === 'no-date') return;
            schedLines.push(`\n### ${prettyDayShort(dayStr)}`);
            byDate[dayStr].forEach((l) => {
                let line = `  • ${l.time} ${l.subject}`;
                if (l.cabinet) line += ` (${l.cabinet})`;
                if (l.replaced) line += ' [ЗАМЕНА]';
                if (l.grades.length) line += ` [оценки: ${l.grades.join(', ')}]`;
                schedLines.push(line);
                if (l.homework) schedLines.push(`      ДЗ: ${l.homework}`);
            });
        });
        if (schedLines.length) parts.push('РАСПИСАНИЕ И ДОМАШКИ:\n' + schedLines.join('\n'));
        const subjPayload = Array.isArray(d.subject_marks) ? d.subject_marks : ((d.subject_marks && d.subject_marks.payload) || []);
        if (subjPayload.length) {
            const mLines = subjPayload.map((s) => s.average ? `  • ${s.subject_name}: средний ${s.average} (${s.count || 0} оценок)` : `  • ${s.subject_name}: нет оценок`);
            parts.push('СРЕДНИЕ БАЛЛЫ:\n' + mLines.join('\n'));
        }
        if (d.profile) {
            const p = d.profile;
            const pl = [p.name && `Имя: ${p.name}`, p.school && `Школа: ${p.school}`, p.class && `Класс: ${p.class}`].filter(Boolean);
            if (pl.length) parts.push('ПРОФИЛЬ:\n' + pl.join('\n'));
        }
        return parts.join('\n\n');
    }

    // ---------- API Calls ----------
    async function apiJson(path, body) {
        const resp = await fetch(`${QWIZ_API}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
            const err = new Error(data.detail || `Ошибка HTTP ${resp.status}`);
            err.status = resp.status;
            err.detail = data.detail || '';
            throw err;
        }
        return data;
    }

    function saveCache(dash) {
        try {
            const payload = { savedAt: Date.now(), data: dash };
            localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
            state.cacheSavedAt = payload.savedAt;
        } catch {}
    }

    function loadCache() {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (parsed && parsed.data) return parsed;
        } catch {}
        return null;
    }

    async function fetchServerStateOnly() {
        try {
            const resp = await fetch(`${QWIZ_API}/state`, { cache: 'no-store' });
            if (resp.ok) {
                state.serverState = await resp.json();
                render();
            }
        } catch {}
    }

    async function loadDashboard(isManual = false) {
        if (!state.sessionToken) return;
        state.loading = true;
        state.errorText = '';
        if (!state.dashboard) {
            const cached = loadCache();
            if (cached) {
                state.dashboard = cached.data;
                state.cacheSavedAt = cached.savedAt || 0;
                state.isOfflineCache = true;
                if (cached.data.state) state.serverState = cached.data.state;
            }
        }
        render();

        try {
            const data = await apiJson('/mobile/dashboard', { session_token: state.sessionToken });
            state.dashboard = data;
            if (data.state) state.serverState = data.state;
            state.tokenExpired = false;
            state.isOfflineCache = false;
            state.errorText = '';
            saveCache(data);
        } catch (err) {
            if (err.detail === 'MESH_TOKEN_EXPIRED') {
                state.tokenExpired = true;
                state.errorText = 'Токен МЭШ устарел. Обновите его в Профиле или откройте QwizМЭШ на ПК для автоматической синхронизации.';
                await fetchServerStateOnly();
            } else if (err.status === 401) {
                state.sessionToken = '';
                try { localStorage.removeItem(WEB_SESSION_KEY); } catch {}
                state.authFeedback = 'Сессия истекла. Войдите снова.';
                state.authOk = false;
            } else {
                if (state.dashboard) {
                    state.isOfflineCache = true;
                    state.errorText = isManual ? 'Не удалось обновить данные — показан кэш.' : '';
                } else {
                    state.errorText = err.message || 'Сервер временно недоступен или просыпается на Render.';
                }
            }
        } finally {
            state.loading = false;
            render();
        }
    }

    async function ensureLessonDetails(lesson) {
        if (!state.dashboard || !lesson || !lesson.eventId) return;
        const key = `${lesson.eventId}_${lesson.replaced ? '1' : '0'}`;
        if (state.lessonDetailsCache[key]) return;
        state.lessonDetailsCache[key] = { loading: true, teacher: '', replacementTeacher: '' };
        render();
        try {
            const res = await apiJson('/mobile/lesson_details', {
                session_token: state.sessionToken,
                profile_id: state.dashboard.profile_id,
                student_id: state.dashboard.student_id,
                lesson_id: lesson.eventId,
                replaced: Boolean(lesson.replaced),
                source: lesson.source || 'PLAN'
            });
            state.lessonDetailsCache[key] = {
                loading: false,
                teacher: res.teacher || '',
                replacementTeacher: res.replacement_teacher || ''
            };
        } catch {
            state.lessonDetailsCache[key] = { loading: false, teacher: '', replacementTeacher: '' };
        }
        render();
    }

    async function sendAiQuestion(questionText) {
        const q = String(questionText || '').trim();
        if (!q || state.aiBusy) return;
        if (q === SECRET_CODE) {
            state.aiUnrestricted = !state.aiUnrestricted;
            state.aiMessages.push({
                role: 'ai',
                text: state.aiUnrestricted
                    ? 'Режим разработчика (Developer Mode) активирован.'
                    : 'Режим разработчика выключен. Возвращаемся к школьному режиму.'
            });
            render();
            return;
        }
        state.aiMessages.push({ role: 'user', text: q });
        state.aiBusy = true;
        render();
        scrollAiToBottom();
        try {
            const res = await apiJson('/ask', {
                question: q,
                context: buildAiContext(),
                unrestricted: state.aiUnrestricted
            });
            state.aiMessages.push({ role: 'ai', text: res.answer || 'Пустой ответ от ИИ.' });
        } catch (err) {
            state.aiMessages.push({ role: 'ai', text: `Ошибка ИИ: ${err.message || 'нет связи с сервером'}` });
        } finally {
            state.aiBusy = false;
            render();
            scrollAiToBottom();
        }
    }

    function scrollAiToBottom() {
        setTimeout(() => {
            const box = document.getElementById('pwaAiMsgs');
            if (box) box.scrollTop = box.scrollHeight;
        }, 30);
    }

    function askAiAbout(text) {
        state.tab = 'ai';
        render();
        sendAiQuestion(text);
    }

    // ---------- Initial Day Selection ----------
    state.selectedDay = todayIso();

    // ---------- Touch Swipe for Diary ----------
    let touchStartX = 0;
    let touchStartY = 0;
    function attachSwipeHandlers(node) {
        node.addEventListener('touchstart', (e) => {
            if (!e.touches || !e.touches[0]) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });
        node.addEventListener('touchend', (e) => {
            if (!e.changedTouches || !e.changedTouches[0]) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.6) {
                const delta = dx < 0 ? 1 : -1;
                const next = addDaysIso(state.selectedDay, delta);
                const mon0 = getCurrentMondayIso();
                const minDay = mon0;
                const maxDay = addDaysIso(mon0, 13);
                if (next >= minDay && next <= maxDay) {
                    state.selectedDay = next;
                    state.weekOffset = next >= addDaysIso(mon0, 7) ? 1 : 0;
                    state.expandedLessonKey = '';
                    render();
                }
            }
        }, { passive: true });
    }

    // ---------- Image Downscale for Phone Avatar Upload ----------
    function resizeImageToBase64(file, maxSize = 320) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = () => reject(new Error('Не удалось прочитать фото'));
            reader.onload = () => {
                const img = new Image();
                img.onerror = () => reject(new Error('Неподдерживаемый формат изображения'));
                img.onload = () => {
                    const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
                    const w = Math.max(1, Math.round(img.width * scale));
                    const h = Math.max(1, Math.round(img.height * scale));
                    const canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
                    resolve(dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl);
                };
                img.src = String(reader.result || '');
            };
            reader.readAsDataURL(file);
        });
    }

    // ---------- Render Views ----------
    function renderMaintenanceOverlay() {
        const wrap = el('div', 'pwa-maintenance');
        const icon = document.createElement('img');
        icon.src = 'icons/icon-180.png';
        icon.alt = 'QwizМЭШ';
        icon.className = 'pwa-auth-icon';
        wrap.appendChild(icon);
        wrap.appendChild(el('h1', '', 'Технические работы'));
        const ann = state.serverState && state.serverState.announcement;
        const msg = (ann && ann.text) ? String(ann.text) : 'QwizМЭШ временно недоступен — идёт обновление сервера. Попробуйте зайти чуть позже.';
        wrap.appendChild(el('p', '', msg));
        const btn = el('button', 'pwa-btn pwa-btn-primary', 'Проверить снова');
        btn.style.maxWidth = '240px';
        btn.type = 'button';
        btn.addEventListener('click', () => {
            if (state.sessionToken) loadDashboard(true);
            else fetchServerStateOnly();
        });
        wrap.appendChild(btn);
        return wrap;
    }

    function renderAuthScreen() {
        const wrap = el('div', 'pwa-auth-wrap');

        const hero = el('div', 'pwa-auth-hero');
        const icon = document.createElement('img');
        icon.src = 'icons/icon-180.png';
        icon.alt = 'QwizМЭШ';
        icon.className = 'pwa-auth-icon';
        hero.append(
            icon,
            el('h1', '', 'QwizМЭШ 1.0R'),
            el('p', '', 'Войдите в свой QwizАккаунт, чтобы открыть расписание, оценки и ИИ-помощника на телефоне.')
        );
        wrap.appendChild(hero);

        const card = el('div', 'pwa-card');
        const seg = el('div', 'pwa-seg');
        [
            ['login', 'Вход'],
            ['register', 'Регистрация'],
            ['rebind', 'Токен']
        ].forEach(([mode, label]) => {
            const b = el('button', state.authMode === mode ? 'active' : '', label);
            b.type = 'button';
            b.addEventListener('click', () => {
                state.authMode = mode;
                state.authFeedback = '';
                render();
            });
            seg.appendChild(b);
        });
        card.appendChild(seg);

        const form = el('form');
        const nickLabel = el('label', 'pwa-field-label', 'Никнейм QwizАккаунта');
        const nickInput = el('input', 'pwa-input');
        nickInput.type = 'text';
        nickInput.placeholder = 'Например: alex_qwiz';
        nickInput.autocomplete = 'username';
        nickInput.required = true;

        const passLabel = el('label', 'pwa-field-label', 'Пароль');
        const passInput = el('input', 'pwa-input');
        passInput.type = 'password';
        passInput.placeholder = 'Минимум 8 символов';
        passInput.autocomplete = state.authMode === 'login' ? 'current-password' : 'new-password';
        passInput.required = true;

        form.append(nickLabel, nickInput, passLabel, passInput);

        let tokenInput = null;
        if (state.authMode !== 'login') {
            const tokLabel = el('label', 'pwa-field-label', 'AUPD_TOKEN из МЭШ');
            tokenInput = el('input', 'pwa-input');
            tokenInput.type = 'text';
            tokenInput.placeholder = 'eyJ...';
            tokenInput.required = true;
            form.append(tokLabel, tokenInput);
        }

        const submitBtn = el(
            'button',
            'pwa-btn pwa-btn-primary',
            state.authBusy
                ? 'Подключение…'
                : state.authMode === 'register'
                ? 'Создать QwizАккаунт'
                : state.authMode === 'rebind'
                ? 'Обновить токен и войти'
                : 'Войти в дневник'
        );
        submitBtn.type = 'submit';
        submitBtn.disabled = state.authBusy;
        form.appendChild(submitBtn);

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const nickname = nickInput.value.trim();
            const password = passInput.value;
            const token = tokenInput ? tokenInput.value.trim() : '';
            state.authBusy = true;
            state.authFeedback = 'Проверка на сервере…';
            state.authOk = null;
            render();
            try {
                let res;
                if (state.authMode === 'register') res = await apiJson('/register', { nickname, password, token });
                else if (state.authMode === 'rebind') res = await apiJson('/account/rebind', { nickname, password, token });
                else res = await apiJson('/login', { nickname, password });
                if (res && res.session_token) {
                    state.sessionToken = res.session_token;
                    try { localStorage.setItem(WEB_SESSION_KEY, res.session_token); } catch {}
                    state.authFeedback = '';
                    state.authBusy = false;
                    await loadDashboard(true);
                    return;
                }
            } catch (err) {
                state.authFeedback = err.message || 'Не удалось войти';
                state.authOk = false;
            } finally {
                state.authBusy = false;
                render();
            }
        });

        card.appendChild(form);

        if (state.authFeedback) {
            const fb = el('div', 'pwa-feedback', state.authFeedback);
            fb.style.color = state.authOk === true ? 'var(--grade5)' : state.authOk === false ? 'var(--grade2)' : 'var(--muted)';
            card.appendChild(fb);
        }

        const helper = el('details', 'pwa-helper-details');
        helper.appendChild(el('summary', '', 'Где взять AUPD_TOKEN?'));
        helper.appendChild(el('p', '', 'Если вы уже вошли в QwizМЭШ на компьютере — на телефоне токен вводить НЕ нужно: просто выберите «Вход» и введите никнейм + пароль. Для новой регистрации скопируйте cookie aupd_token на school.mos.ru.'));
        card.appendChild(helper);

        wrap.appendChild(card);

        if (pwaStateInfo.isPreviewParam) {
            const back = el('a', 'pwa-btn pwa-btn-ghost', 'Вернуться на обычный сайт');
            back.href = '?site=1';
            wrap.appendChild(back);
        }

        return wrap;
    }

    function renderTopbar() {
        const bar = el('header', 'pwa-topbar');
        const brand = el('div', 'pwa-brand');
        const wordmark = el('div', 'pwa-wordmark');
        wordmark.setAttribute('aria-label', 'МЭШ');
        brand.append(
            wordmark,
            el('span', 'pwa-ver-pill', '1.0R'),
            el('span', pwaStateInfo.isRealStandalone ? 'pwa-mode-badge' : 'pwa-mode-badge is-web', pwaStateInfo.isRealStandalone ? 'Web App' : 'Preview')
        );

        const actions = el('div', 'pwa-top-actions');
        if (pwaStateInfo.isPreviewParam) {
            const siteLink = el('a', 'pwa-site-link', 'Сайт');
            siteLink.href = '?site=1';
            actions.appendChild(siteLink);
        }

        const notifs = getNotificationsList();
        const bellBtn = el('button', 'pwa-icon-btn');
        bellBtn.type = 'button';
        bellBtn.setAttribute('aria-label', 'Уведомления');
        bellBtn.appendChild(svgEl(['M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9', 'M13.73 21a2 2 0 0 1-3.46 0'], 18));
        if (notifs.length > 0) {
            bellBtn.appendChild(el('span', 'pwa-badge-dot', notifs.length > 9 ? '9+' : String(notifs.length)));
        }
        bellBtn.addEventListener('click', () => {
            state.notifOpen = true;
            render();
        });

        const refBtn = el('button', 'pwa-icon-btn' + (state.loading ? ' spinning' : ''));
        refBtn.type = 'button';
        refBtn.setAttribute('aria-label', 'Обновить расписание');
        refBtn.appendChild(svgEl(['M21 12a9 9 0 1 1-2.64-6.36', 'M21 3v6h-6'], 17));
        refBtn.addEventListener('click', () => loadDashboard(true));

        actions.append(bellBtn, refBtn);
        bar.append(brand, actions);
        return bar;
    }

    function getNotificationsList() {
        const raw = state.dashboard && state.dashboard.extra && state.dashboard.extra.notifications;
        if (!raw) return [];
        const list = Array.isArray(raw) ? raw : (raw.payload || raw.response || raw.items || []);
        return Array.isArray(list) ? list : [];
    }

    function renderNotificationsSheet() {
        const backdrop = el('div', 'pwa-sheet-backdrop');
        const sheet = el('div', 'pwa-sheet');
        const head = el('div', 'pwa-sheet-head');
        head.appendChild(el('h3', '', 'Уведомления МЭШ'));
        const closeBtn = el('button', 'pwa-icon-btn', '×');
        closeBtn.type = 'button';
        closeBtn.style.fontSize = '20px';
        closeBtn.addEventListener('click', () => { state.notifOpen = false; render(); });
        head.appendChild(closeBtn);
        sheet.appendChild(head);

        const list = getNotificationsList();
        if (!list.length) {
            sheet.appendChild(el('div', 'pwa-empty', 'Новых уведомлений пока нет.'));
        } else {
            list.slice(0, 25).forEach((item) => {
                const box = el('div', 'pwa-notif-item');
                const title = item.event_type || item.title || item.subject_name || 'Событие МЭШ';
                const body = item.text || item.message || item.new_mark_value || item.description || '';
                const dateStr = item.created_at || item.datetime || item.date || '';
                const tEl = el('strong', '', String(title));
                box.appendChild(tEl);
                if (body) box.appendChild(el('div', '', String(body)));
                if (dateStr) {
                    const dEl = el('div', '', String(dateStr).slice(0, 16).replace('T', ' '));
                    dEl.style.fontSize = '11px';
                    dEl.style.color = 'var(--muted)';
                    dEl.style.marginTop = '3px';
                    box.appendChild(dEl);
                }
                sheet.appendChild(box);
            });
        }
        backdrop.appendChild(sheet);
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) { state.notifOpen = false; render(); }
        });
        return backdrop;
    }

    function renderStatusBanners(main) {
        const ann = state.serverState && state.serverState.announcement;
        if (!state.announceDismissed && ann && ann.enabled && (ann.title || ann.text)) {
            const b = el('div', 'pwa-banner announce');
            const body = el('div');
            if (ann.title) body.appendChild(el('strong', '', String(ann.title)));
            if (ann.text) body.appendChild(el('div', '', String(ann.text)));
            const close = el('button', 'pwa-banner-close', '×');
            close.type = 'button';
            close.addEventListener('click', () => { state.announceDismissed = true; render(); });
            b.append(body, close);
            main.appendChild(b);
        }

        if (state.tokenExpired) {
            const b = el('div', 'pwa-banner warn');
            const body = el('div');
            body.append(
                el('strong', '', 'Токен МЭШ устарел'),
                el('div', '', 'Показаны сохранённые данные. Обновите токен в разделе «Профиль» или откройте QwizМЭШ на ПК.')
            );
            const goBtn = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'Профиль');
            goBtn.type = 'button';
            goBtn.addEventListener('click', () => { state.tab = 'profile'; render(); });
            b.append(body, goBtn);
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

    function renderDiaryTab(main) {
        const byDate = state.dashboard ? groupEventsByDate(state.dashboard.events) : {};
        const mon0 = getCurrentMondayIso();
        const today = todayIso();

        const weekToggle = el('div', 'pwa-week-toggle');
        [
            [0, 'Эта неделя'],
            [1, 'Следующая неделя']
        ].forEach(([offset, label]) => {
            const b = el('button', state.weekOffset === offset ? 'active' : '', label);
            b.type = 'button';
            b.addEventListener('click', () => {
                state.weekOffset = offset;
                const weekStart = addDaysIso(mon0, offset * 7);
                state.selectedDay = (today >= weekStart && today <= addDaysIso(weekStart, 6)) ? today : weekStart;
                state.expandedLessonKey = '';
                render();
            });
            weekToggle.appendChild(b);
        });
        main.appendChild(weekToggle);

        const strip = el('div', 'pwa-day-strip');
        const wdLabels = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
        const weekStart = addDaysIso(mon0, state.weekOffset * 7);
        for (let i = 0; i < 7; i++) {
            const dIso = addDaysIso(weekStart, i);
            const lessons = byDate[dIso] || [];
            const hasGrades = lessons.some((l) => l.grades.length > 0);
            const pill = el('button', 'pwa-day-pill' + (dIso === state.selectedDay ? ' active' : '') + (dIso === today ? ' is-today' : ''));
            pill.type = 'button';
            const dayNum = String(new Date(dIso + 'T12:00:00').getDate());
            pill.append(el('span', 'wd', wdLabels[i]), el('span', 'num', dayNum));
            const dots = el('span', 'dots');
            if (dIso === today) dots.appendChild(el('span', 'dot today'));
            else if (lessons.length > 0) dots.appendChild(el('span', 'dot'));
            if (hasGrades) dots.appendChild(el('span', 'dot grade'));
            pill.appendChild(dots);
            pill.addEventListener('click', () => {
                state.selectedDay = dIso;
                state.expandedLessonKey = '';
                render();
            });
            strip.appendChild(pill);
        }
        main.appendChild(strip);

        const lessons = byDate[state.selectedDay] || [];
        const dayHeader = el('div', 'pwa-day-header');
        const dhLeft = el('div');
        dhLeft.appendChild(el('h2', '', prettyDayLong(state.selectedDay)));
        const metaText = lessons.length
            ? `${lessons.length} ур. · ${lessons[0].sT || ''}${lessons[lessons.length - 1].fT ? ' – ' + lessons[lessons.length - 1].fT : ''}`
            : 'Выходной или нет уроков';
        dhLeft.appendChild(el('div', 'pwa-day-meta', metaText));
        dayHeader.appendChild(dhLeft);

        if (lessons.length) {
            const sumBtn = el('button', 'pwa-ai-chip-btn');
            sumBtn.type = 'button';
            sumBtn.append(svgEl('M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z', 14), document.createTextNode('Сводка ДЗ'));
            sumBtn.addEventListener('click', () => {
                askAiAbout(`Сделай краткую и удобную сводку домашних заданий на ${prettyDayLong(state.selectedDay)}.`);
            });
            dayHeader.appendChild(sumBtn);
        }
        main.appendChild(dayHeader);

        const listWrap = el('div', 'pwa-lessons');
        attachSwipeHandlers(listWrap);

        if (state.loading && !state.dashboard) {
            listWrap.appendChild(el('div', 'pwa-empty', 'Загружаем расписание из МЭШ… (первый запуск сервера на Render может занять до 30 сек)'));
            main.appendChild(listWrap);
            return;
        }

        if (!lessons.length) {
            listWrap.appendChild(el('div', 'pwa-empty', 'На этот день уроков нет. Свайпните влево или вправо, чтобы переключить день.'));
            main.appendChild(listWrap);
            return;
        }

        lessons.forEach((lesson, idx) => {
            if (idx > 0) {
                const prevEnd = timeToMinutes(lessons[idx - 1].fT);
                const curStart = timeToMinutes(lesson.sT);
                if (prevEnd !== null && curStart !== null) {
                    const gap = curStart - prevEnd;
                    if (gap >= 3 && gap <= 90) {
                        listWrap.appendChild(el('div', 'pwa-break-pill', `Перемена ${gap} мин`));
                    }
                }
            }

            const key = `${state.selectedDay}_${lesson.eventId || idx}`;
            const isExp = state.expandedLessonKey === key;
            const card = el('div', 'pwa-lesson-card' + (isExp ? ' expanded' : ''));
            const headBtn = el('button', 'pwa-lesson-head');
            headBtn.type = 'button';

            headBtn.appendChild(el('span', 'pwa-lesson-num', String(lesson.num)));
            const body = el('div', 'pwa-lesson-body');
            const top = el('div', 'pwa-lesson-top');
            top.appendChild(el('div', 'pwa-lesson-subj', lesson.subject));
            if (lesson.grades.length) {
                const gRow = el('div', 'pwa-grades');
                lesson.grades.forEach((g) => {
                    const chip = el('span', 'pwa-grade-chip', g);
                    applyGradeChipStyle(chip, g);
                    gRow.appendChild(chip);
                });
                top.appendChild(gRow);
            }
            body.appendChild(top);

            const meta = el('div', 'pwa-lesson-meta');
            if (lesson.time) meta.appendChild(el('span', '', lesson.time));
            if (lesson.cabinet) meta.appendChild(el('span', '', `· ${lesson.cabinet}`));
            if (lesson.replaced) meta.appendChild(el('span', 'pwa-tag replaced', 'ЗАМЕНА'));
            if (lesson.hasCdz) meta.appendChild(el('span', 'pwa-tag cdz', 'ЦДЗ'));
            if (lesson.materialCount > 0) meta.appendChild(el('span', '', `· 📎 ${lesson.materialCount}`));
            body.appendChild(meta);

            if (!isExp && lesson.homework) {
                body.appendChild(el('div', 'pwa-hw-preview', lesson.homework));
            }
            headBtn.appendChild(body);
            headBtn.addEventListener('click', () => {
                if (isExp) {
                    state.expandedLessonKey = '';
                } else {
                    state.expandedLessonKey = key;
                    ensureLessonDetails(lesson);
                }
                render();
            });
            card.appendChild(headBtn);

            if (isExp) {
                const detail = el('div', 'pwa-lesson-detail');
                const detKey = `${lesson.eventId}_${lesson.replaced ? '1' : '0'}`;
                const det = state.lessonDetailsCache[detKey];
                const teacher = lesson.teacher || (det && det.teacher) || '';
                const replTeacher = lesson.replacementTeacher || (det && det.replacementTeacher) || '';

                if (det && det.loading) {
                    detail.appendChild(el('div', 'pwa-detail-label', 'Загружаем данные об учителе…'));
                } else if (teacher || replTeacher) {
                    const tRow = el('div', 'pwa-detail-row');
                    tRow.appendChild(el('span', 'pwa-detail-label', lesson.replaced && replTeacher ? 'Заменяющий учитель' : 'Учитель'));
                    tRow.appendChild(el('span', '', (lesson.replaced && replTeacher) ? replTeacher : teacher));
                    detail.appendChild(tRow);
                }

                const hwRow = el('div', 'pwa-detail-row');
                hwRow.appendChild(el('span', 'pwa-detail-label', 'Домашнее задание'));
                hwRow.appendChild(el('div', '', lesson.homework || 'Домашнее задание не указано.'));
                detail.appendChild(hwRow);

                const actRow = el('div', 'pwa-detail-actions');
                if (lesson.homework) {
                    const copyBtn = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'Скопировать ДЗ');
                    copyBtn.type = 'button';
                    copyBtn.addEventListener('click', () => {
                        if (navigator.clipboard) navigator.clipboard.writeText(lesson.homework).catch(() => {});
                        copyBtn.textContent = 'Скопировано';
                        setTimeout(() => { copyBtn.textContent = 'Скопировать ДЗ'; }, 1400);
                    });
                    actRow.appendChild(copyBtn);
                }
                const aiBtn = el('button', 'pwa-btn pwa-btn-primary pwa-btn-sm', 'Разобрать с ИИ');
                aiBtn.type = 'button';
                aiBtn.addEventListener('click', () => {
                    const prompt = lesson.homework
                        ? `Помоги разобраться с домашним заданием по предмету «${lesson.subject}»: ${lesson.homework}`
                        : `Кратко объясни ключевые темы по предмету «${lesson.subject}», которые полезно повторить.`;
                    askAiAbout(prompt);
                });
                actRow.appendChild(aiBtn);
                detail.appendChild(actRow);
                card.appendChild(detail);
            }

            listWrap.appendChild(card);
        });

        main.appendChild(listWrap);
    }

    function parseMarksSubjects() {
        const d = state.dashboard;
        if (!d) return { periods: ['ALL'], items: [] };
        const fullRaw = d.subject_marks_full;
        const shortRaw = d.subject_marks;
        const fullList = Array.isArray(fullRaw) ? fullRaw : ((fullRaw && fullRaw.payload) || []);
        const shortList = Array.isArray(shortRaw) ? shortRaw : ((shortRaw && shortRaw.payload) || []);

        const periodSet = new Set();
        const items = [];

        if (fullList.length) {
            fullList.forEach((subj) => {
                const name = subj.subject_name || 'Предмет';
                const periods = Array.isArray(subj.periods) ? subj.periods : [];
                if (periods.length) {
                    periods.forEach((p) => {
                        const pTitle = String(p.title || p.name || 'Текущий период');
                        periodSet.add(pTitle);
                        if (state.marksPeriod !== 'ALL' && state.marksPeriod !== pTitle) return;
                        const marksArr = Array.isArray(p.marks) ? p.marks : [];
                        const avg = Number(p.value || subj.average || 0);
                        items.push({ name, period: pTitle, avg, marks: marksArr });
                    });
                } else {
                    const marksArr = Array.isArray(subj.marks) ? subj.marks : [];
                    items.push({ name, period: '', avg: Number(subj.average || 0), marks: marksArr });
                }
            });
        } else {
            shortList.forEach((subj) => {
                items.push({
                    name: subj.subject_name || 'Предмет',
                    period: subj.period || '',
                    avg: Number(subj.average || 0),
                    marks: []
                });
            });
        }
        return { periods: ['ALL', ...Array.from(periodSet)], items };
    }

    function calcNeededFives(marksArr, target = 4.5) {
        let sum = 0;
        let wSum = 0;
        marksArr.forEach((m) => {
            const v = Number(m.value || m);
            const w = Number(m.weight || 1);
            if (Number.isFinite(v) && v >= 1 && v <= 5 && Number.isFinite(w) && w > 0) {
                sum += v * w;
                wSum += w;
            }
        });
        if (!wSum) return '';
        const cur = sum / wSum;
        if (cur >= target) return `Цель ${target.toFixed(2)} достигнута`;
        for (let k = 1; k <= 20; k++) {
            if ((sum + 5 * k) / (wSum + k) >= target) {
                return `До ${target.toFixed(2)}: ещё ${k} «5»`;
            }
        }
        return `До ${target.toFixed(2)}: нужно >20 «5»`;
    }

    function renderMarksTab(main) {
        const { periods, items } = parseMarksSubjects();
        if (!items.length) {
            main.appendChild(el('div', 'pwa-empty', state.loading ? 'Загружаем оценки…' : 'Нет данных об оценках.'));
            return;
        }

        const validAvgs = items.map((x) => x.avg).filter((n) => Number.isFinite(n) && n > 0);
        const gpa = validAvgs.length ? (validAvgs.reduce((a, b) => a + b, 0) / validAvgs.length) : 0;

        const gpaCard = el('div', 'pwa-gpa-card');
        const gLeft = el('div');
        gLeft.append(
            el('div', 'pwa-detail-label', 'Средний балл'),
            el('div', 'pwa-day-meta', `${validAvgs.length} предметов с оценками`)
        );
        const gNum = el('div', 'pwa-gpa-num', gpa ? gpa.toFixed(2) : '—');
        gNum.style.color = avgColorVar(gpa);
        gpaCard.append(gLeft, gNum);
        main.appendChild(gpaCard);

        if (periods.length > 2) {
            const pRow = el('div', 'pwa-period-scroll');
            periods.forEach((p) => {
                const btn = el('button', 'pwa-pill-btn' + (state.marksPeriod === p ? ' active' : ''), p === 'ALL' ? 'Все периоды' : p);
                btn.type = 'button';
                btn.addEventListener('click', () => { state.marksPeriod = p; render(); });
                pRow.appendChild(btn);
            });
            main.appendChild(pRow);
        }

        items.forEach((subj) => {
            const card = el('div', 'pwa-subj-card');
            const head = el('div', 'pwa-subj-head');
            const left = el('div');
            left.appendChild(el('div', 'pwa-subj-name', subj.name));
            if (subj.period && state.marksPeriod === 'ALL') {
                left.appendChild(el('div', 'pwa-subj-hint', subj.period));
            }
            const avgEl = el('div', 'pwa-subj-avg', subj.avg ? subj.avg.toFixed(2) : '—');
            const col = avgColorVar(subj.avg);
            avgEl.style.color = col;
            avgEl.style.background = `color-mix(in srgb, ${col} 15%, transparent)`;
            avgEl.style.borderColor = `color-mix(in srgb, ${col} 32%, transparent)`;
            head.append(left, avgEl);
            card.appendChild(head);

            if (subj.marks.length) {
                const hint = calcNeededFives(subj.marks, 4.5);
                if (hint) card.appendChild(el('div', 'pwa-subj-hint', hint));
                const mRow = el('div', 'pwa-marks-row');
                subj.marks.forEach((m) => {
                    const val = String(m.value || m);
                    const chip = el('span', 'pwa-grade-chip', val);
                    applyGradeChipStyle(chip, val);
                    if (m.weight && Number(m.weight) > 1) {
                        const sup = el('sup', '', String(m.weight));
                        sup.style.fontSize = '8.5px';
                        sup.style.marginLeft = '1px';
                        chip.appendChild(sup);
                    }
                    mRow.appendChild(chip);
                });
                card.appendChild(mRow);
            }
            main.appendChild(card);
        });
    }

    function renderAiTab(main) {
        const shell = el('div', 'pwa-ai-shell');
        const head = el('div', 'pwa-ai-head');
        head.appendChild(el('h2', '', state.aiUnrestricted ? 'ИИ · Dev Mode' : 'ИИ-помощник'));
        const clearBtn = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'Очистить');
        clearBtn.type = 'button';
        clearBtn.addEventListener('click', () => {
            state.aiMessages = [{ role: 'ai', text: 'Чат очищен. Задай новый вопрос!' }];
            render();
        });
        head.appendChild(clearBtn);
        shell.appendChild(head);

        const msgsBox = el('div', 'pwa-ai-msgs');
        msgsBox.id = 'pwaAiMsgs';
        state.aiMessages.forEach((m) => {
            const bubble = el('div', 'pwa-msg ' + m.role);
            if (m.role === 'ai') renderSafeMarkdown(bubble, m.text);
            else bubble.textContent = m.text;
            msgsBox.appendChild(bubble);
        });
        if (state.aiBusy) {
            msgsBox.appendChild(el('div', 'pwa-msg ai', 'Думаю над ответом…'));
        }
        shell.appendChild(msgsBox);

        const prompts = el('div', 'pwa-ai-prompts');
        [
            'Сводка ДЗ на выбранный день',
            'Что задали на завтра?',
            'Какие предметы подтянуть?',
            'Объясни сложную тему просто'
        ].forEach((pText) => {
            const pBtn = el('button', 'pwa-pill-btn', pText);
            pBtn.type = 'button';
            pBtn.addEventListener('click', () => sendAiQuestion(pText));
            prompts.appendChild(pBtn);
        });
        shell.appendChild(prompts);

        const form = el('form', 'pwa-ai-form');
        const input = el('textarea', 'pwa-ai-input');
        input.rows = 1;
        input.placeholder = 'Спроси о ДЗ, оценках или теме…';
        input.disabled = state.aiBusy;
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                form.requestSubmit();
            }
        });
        const sendBtn = el('button', 'pwa-ai-send');
        sendBtn.type = 'submit';
        sendBtn.disabled = state.aiBusy;
        sendBtn.setAttribute('aria-label', 'Отправить');
        sendBtn.appendChild(svgEl('M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z', 18));
        form.append(input, sendBtn);
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = input.value;
            input.value = '';
            sendAiQuestion(val);
        });
        shell.appendChild(form);
        main.appendChild(shell);
        scrollAiToBottom();
    }

    function renderProfileTab(main) {
        const acct = (state.dashboard && state.dashboard.account) || {};
        const prof = (state.dashboard && state.dashboard.profile) || {};
        const nick = acct.nickname || 'QwizАккаунт';

        // Account Hero Card
        const accCard = el('div', 'pwa-card');
        const hero = el('div', 'pwa-prof-hero');
        const av = el('div', 'pwa-avatar');
        if (acct.avatar_b64 && /^[A-Za-z0-9+/=]+$/.test(acct.avatar_b64)) {
            const img = document.createElement('img');
            img.src = 'data:image/jpeg;base64,' + acct.avatar_b64;
            img.alt = 'Аватар';
            av.appendChild(img);
        } else {
            av.textContent = nick[0].toUpperCase();
        }
        const info = el('div');
        info.style.flex = '1';
        info.append(
            el('strong', '', nick),
            el('div', 'pwa-day-meta', prof.name || 'Профиль QwizМЭШ')
        );
        hero.append(av, info);
        accCard.appendChild(hero);

        const avBtns = el('div');
        avBtns.style.display = 'flex';
        avBtns.style.gap = '8px';
        avBtns.style.marginTop = '12px';

        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        fileInput.style.display = 'none';
        fileInput.addEventListener('change', async () => {
            const file = fileInput.files && fileInput.files[0];
            if (!file) return;
            try {
                const b64 = await resizeImageToBase64(file, 320);
                await apiJson('/account/profile/update', { session_token: state.sessionToken, avatar_b64: b64 });
                if (state.dashboard && state.dashboard.account) state.dashboard.account.avatar_b64 = b64;
                saveCache(state.dashboard);
                render();
            } catch (err) {
                alert(err.message || 'Не удалось обновить фото.');
            }
            fileInput.value = '';
        });

        const avBtn = el('button', 'pwa-btn pwa-btn-ghost pwa-btn-sm', 'Сменить фото');
        avBtn.type = 'button';
        avBtn.addEventListener('click', () => fileInput.click());

        const logoutBtn = el('button', 'pwa-btn pwa-btn-danger pwa-btn-sm', 'Выйти');
        logoutBtn.type = 'button';
        logoutBtn.addEventListener('click', () => {
            state.sessionToken = '';
            state.dashboard = null;
            state.tokenExpired = false;
            try {
                localStorage.removeItem(WEB_SESSION_KEY);
                localStorage.removeItem(CACHE_KEY);
            } catch {}
            render();
        });
        avBtns.append(fileInput, avBtn, logoutBtn);
        accCard.appendChild(avBtns);
        main.appendChild(accCard);

        // Student & Token Info Card
        const infoCard = el('div', 'pwa-card');
        const list = el('div', 'pwa-info-list');
        const addRow = (k, v, color) => {
            if (!v) return;
            const r = el('div', 'pwa-info-row');
            const valEl = el('span', 'pwa-info-val', v);
            if (color) valEl.style.color = color;
            r.append(el('span', 'pwa-info-key', k), valEl);
            list.appendChild(r);
        };
        addRow('Режим запуска', pwaStateInfo.isRealStandalone ? 'Веб-приложение (PWA)' : 'Предпросмотр в браузере', pwaStateInfo.isRealStandalone ? 'var(--grade5)' : 'var(--muted)');
        addRow('Класс', prof.class);
        addRow('Школа', prof.school);
        addRow('Email', prof.email);
        if (typeof acct.token_exp === 'number') {
            const diffSec = Math.floor(acct.token_exp - Date.now() / 1000);
            if (diffSec > 60) {
                const h = Math.floor(diffSec / 3600);
                const m = Math.floor((diffSec % 3600) / 60);
                addRow('Токен МЭШ', `Активен (${h} ч ${m} мин)`, 'var(--grade5)');
            } else {
                addRow('Токен МЭШ', 'Устарел', 'var(--grade3)');
            }
        }
        infoCard.appendChild(list);

        // Inline token update
        const syncDetails = el('details', 'pwa-helper-details');
        syncDetails.appendChild(el('summary', '', 'Обновить AUPD_TOKEN вручную'));
        const syncForm = el('form');
        syncForm.style.marginTop = '8px';
        const syncInput = el('input', 'pwa-input');
        syncInput.type = 'text';
        syncInput.placeholder = 'Вставьте новый eyJ... токен';
        const syncBtn = el('button', 'pwa-btn pwa-btn-primary pwa-btn-sm', 'Сохранить и обновить');
        syncBtn.type = 'submit';
        syncForm.append(syncInput, syncBtn);
        syncForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const tok = syncInput.value.trim();
            if (!tok) return;
            syncBtn.disabled = true;
            try {
                await apiJson('/account/token/sync', { session_token: state.sessionToken, token: tok });
                syncInput.value = '';
                await loadDashboard(true);
            } catch (err) {
                alert(err.message || 'Ошибка обновления токена');
            } finally {
                syncBtn.disabled = false;
            }
        });
        syncDetails.appendChild(syncForm);
        infoCard.appendChild(syncDetails);
        main.appendChild(infoCard);

        // Themes & Effects Card
        const themeCard = el('div', 'pwa-card');
        themeCard.appendChild(el('div', 'pwa-detail-label', 'Темы QwizThemes'));
        const grid = el('div', 'pwa-theme-grid');
        grid.style.marginTop = '9px';
        THEMES.forEach((t) => {
            const tile = el('button', 'pwa-theme-tile' + (currentTheme === t.id ? ' active' : ''));
            tile.type = 'button';
            const sw = el('span', 'pwa-swatch');
            sw.style.background = `linear-gradient(135deg, ${t.bg} 48%, ${t.primary} 52%)`;
            tile.append(sw, el('span', '', t.name));
            tile.addEventListener('click', () => {
                currentTheme = applyTheme(t.id);
                render();
            });
            grid.appendChild(tile);
        });
        themeCard.appendChild(grid);

        const swRow = el('div', 'pwa-switch-row');
        const swText = el('div');
        swText.append(
            el('strong', '', 'Жидкое стекло и эффекты'),
            el('div', 'pwa-day-meta', 'Отключите для экономии батареи')
        );
        const toggle = el('button', 'pwa-toggle' + (!reducedFx ? ' on' : ''));
        toggle.type = 'button';
        toggle.setAttribute('aria-label', 'Переключить эффекты жидкого стекла');
        toggle.addEventListener('click', () => {
            reducedFx = !reducedFx;
            try { localStorage.setItem(REDUCED_FX_KEY, reducedFx ? '1' : '0'); } catch {}
            if (reducedFx) document.documentElement.setAttribute('data-reduced-fx', '1');
            else document.documentElement.removeAttribute('data-reduced-fx');
            render();
        });
        swRow.append(swText, toggle);
        themeCard.appendChild(swRow);
        main.appendChild(themeCard);
    }

    function renderDock() {
        const wrap = el('nav', 'pwa-dock-wrap');
        wrap.setAttribute('aria-label', 'Навигация QwizМЭШ');
        const dock = el('div', 'pwa-dock');
        if (!reducedFx) dock.setAttribute('data-glass', 'tabs');

        const tabs = [
            { id: 'diary', label: 'Расписание', icon: ['M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'] },
            { id: 'marks', label: 'Оценки', icon: ['M18 20V10M12 20V4M6 20v-6'] },
            { id: 'ai', label: 'ИИ', icon: ['M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z'] },
            { id: 'profile', label: 'Профиль', icon: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'] }
        ];
        tabs.forEach((t) => {
            const btn = el('button', 'pwa-dock-btn' + (state.tab === t.id ? ' active' : ''));
            btn.type = 'button';
            btn.append(svgEl(t.icon, 20), el('span', '', t.label));
            btn.addEventListener('click', () => {
                state.tab = t.id;
                render();
            });
            dock.appendChild(btn);
        });

        wrap.appendChild(dock);
        if (!reducedFx && typeof window.liquidGlass === 'function') {
            setTimeout(() => {
                try { window.liquidGlass(dock, 'tabs'); } catch {}
            }, 0);
        }
        return wrap;
    }

    function render() {
        root.textContent = '';

        if (state.serverState && state.serverState.maintenance) {
            root.appendChild(renderMaintenanceOverlay());
            return;
        }

        root.appendChild(renderTopbar());

        if (!state.sessionToken) {
            root.appendChild(renderAuthScreen());
            return;
        }

        const main = el('main', 'pwa-main' + (state.tab === 'ai' ? ' is-ai' : ''));
        renderStatusBanners(main);

        if (state.tab === 'diary') renderDiaryTab(main);
        else if (state.tab === 'marks') renderMarksTab(main);
        else if (state.tab === 'ai') renderAiTab(main);
        else renderProfileTab(main);

        root.appendChild(main);
        root.appendChild(renderDock());

        if (state.notifOpen) {
            root.appendChild(renderNotificationsSheet());
        }
    }

    // Boot!
    render();
    if (state.sessionToken) {
        loadDashboard(false);
    } else {
        fetchServerStateOnly();
    }
})();
