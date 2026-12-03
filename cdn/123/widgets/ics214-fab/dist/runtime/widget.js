System.register(["jimu-core/emotion","jimu-core"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_core__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./your-extensions/widgets/ics214-fab/src/runtime/feedback.tsx"
/*!*********************************************************************!*\
  !*** ./your-extensions/widgets/ics214-fab/src/runtime/feedback.tsx ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_FEEDBACK_URL: () => (/* binding */ DEFAULT_FEEDBACK_URL),
/* harmony export */   DEV_EMAIL: () => (/* binding */ DEV_EMAIL),
/* harmony export */   FEEDBACK_CSS: () => (/* binding */ FEEDBACK_CSS),
/* harmony export */   openFeedback: () => (/* binding */ openFeedback),
/* harmony export */   watchErrors: () => (/* binding */ watchErrors)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
/**
 * "Report a problem / Share an idea" (Cody 2026-11-07), same pattern as the BNSF Asset Readiness button:
 * a panel where the crew types what happened (or the idea), with the details the developers need underneath.
 * "Send to Cody" posts it to the Logistics web app (action 'feedback', Feedback.js), which checks the crew
 * member's ArcGIS token is a WRI org account and emails Cody (Cody 2026-11-07: "Email from app"). No signal,
 * a run-out sign-in or a server error falls back to "Email instead" (pre-filled mailto) and "Copy". A small
 * buffer of recent page errors rides along so failures the crew never saw are in the report too.
 *
 * Opened from a button in the menu (menu-helper.tsx adds it under the "Signed in as" line).
 */

const DEV_EMAIL = 'cody@whitewaterrescue.com';
/** Logistics web app (the deployment Field Forms posts 214s to); the widget's feedbackUrl config overrides it. */
const DEFAULT_FEEDBACK_URL = 'https://script.google.com/macros/s/AKfycbzdbJxKm9RKm58deSqvrsFQ5GFb-zbaLIZxokwL7JQH-UL5gOAnxqurHaLVuS0NSHyA/exec';
const FEEDBACK_CSS = `
.wri-fb-open{display:block;width:calc(100% - 40px);margin:6px 20px 8px;min-height:44px;padding:10px 14px;border:1px solid #55595a;border-radius:10px;background:#2a2c2c;color:#f3f4f6;font:700 14px system-ui,sans-serif;text-align:left;cursor:pointer}
.wri-fb-open:active{background:#3a3c3c}
.wri-fb{position:fixed;inset:0;z-index:10080;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;padding:12px}
@media(min-width:641px){.wri-fb{align-items:center}}
.wri-fb .bm{background:#1f2121;color:#e5e7eb;border:1px solid #3a3c3c;border-radius:14px;max-width:520px;width:100%;max-height:90vh;overflow-y:auto;padding:16px;font:14px/1.4 system-ui,sans-serif;box-sizing:border-box}
.wri-fb h3{margin:0 0 8px;font:800 17px system-ui,sans-serif;color:#fff}
.wri-fb .seg{display:flex;gap:8px;margin-bottom:10px}
.wri-fb .seg button{flex:1;min-height:44px;border:1px solid #55595a;border-radius:10px;background:#2a2c2c;color:#d1d5db;font:700 14px system-ui,sans-serif;cursor:pointer}
.wri-fb .seg button.on{background:#EC2329;border-color:#EC2329;color:#fff}
.wri-fb .cd{color:#9ca3af;font-size:13px;margin:4px 0 8px}
.wri-fb textarea{width:100%;min-height:110px;box-sizing:border-box;border:1px solid #55595a;border-radius:10px;background:#111313;color:#fff;padding:10px;font:16px/1.4 system-ui,sans-serif}
.wri-fb pre{white-space:pre-wrap;word-break:break-word;background:#111313;border-radius:8px;padding:8px;font:11px/1.35 ui-monospace,monospace;color:#9ca3af;max-height:140px;overflow:auto;margin:8px 0}
.wri-fb .btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.wri-fb .btns button{flex:1;min-width:90px;min-height:44px;border:0;border-radius:10px;font:700 14px system-ui,sans-serif;cursor:pointer;background:#4a4d4d;color:#fff}
.wri-fb .btns .go{background:#EC2329}
.wri-fb .btns button:disabled{opacity:.6;cursor:default}
.wri-fb .spin{display:inline-block;width:14px;height:14px;border:3px solid rgba(255,255,255,.35);border-top-color:#fff;border-radius:50%;animation:wrifbspin .8s linear infinite;vertical-align:-2px;margin-right:6px}
@keyframes wrifbspin{to{transform:rotate(360deg)}}
.wri-fb .ok{color:#86efac;font-weight:700}
.wri-fb .bad{color:#fca5a5}
`;
const recentErrs = [];
const keepErr = (m) => {
    recentErrs.push(new Date().toISOString().slice(11, 19) + ' ' + String(m).slice(0, 300));
    if (recentErrs.length > 8)
        recentErrs.shift();
};
let watching = false;
/** Start catching page errors (once). */
function watchErrors() {
    if (watching)
        return;
    watching = true;
    window.addEventListener('error', e => { keepErr(e.message); });
    window.addEventListener('unhandledrejection', e => { const r = e.reason; keepErr(r && (r.message || r)); });
}
const readJson = (k) => { try {
    return JSON.parse(localStorage.getItem(k) || 'null');
}
catch (e) {
    return null;
} };
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function details(who) {
    var _a, _b, _c, _d;
    const inc = readJson('wri_incident_choice');
    const ci = readJson('wri_checkin_state');
    // the page's own title from the ExB app (the URL only holds its id), else the menu's marked page, else ?page=
    let page = '';
    try {
        const st = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState();
        const id = ((_a = st === null || st === void 0 ? void 0 : st.appRuntimeInfo) === null || _a === void 0 ? void 0 : _a.currentPageId) || new URLSearchParams(location.search).get('page');
        page = (id && ((_d = (_c = (_b = st === null || st === void 0 ? void 0 : st.appConfig) === null || _b === void 0 ? void 0 : _b.pages) === null || _c === void 0 ? void 0 : _c[id]) === null || _d === void 0 ? void 0 : _d.label)) || '';
    }
    catch (e) { }
    page = page || [...document.querySelectorAll('.jimu-nav-link.jimu-active')].map(a => (a.textContent || '').trim()).find(Boolean) ||
        new URLSearchParams(location.search).get('page') || '?';
    return ['---- details for the developers ----',
        'Page: ' + page,
        'Incident: ' + (inc && inc.id ? inc.id + (inc.name ? ' (' + inc.name + ')' : '') : 'none picked'),
        'Signed in as: ' + (who || '?'),
        'Checked in as: ' + (ci && ci.name ? ci.name : 'not checked in'),
        'Link: ' + location.href,
        'Time: ' + new Date().toString(),
        'Online: ' + navigator.onLine,
        'Device: ' + navigator.userAgent,
        'Recent errors:'].concat(recentErrs.length ? recentErrs : ['none']).join('\n');
}
const newId = () => { try {
    return crypto.randomUUID();
}
catch (e) {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
} };
const arcgisToken = () => { try {
    const x = jimu_core__WEBPACK_IMPORTED_MODULE_0__.SessionManager.getInstance().getMainSession();
    return (x && x.token) || '';
}
catch (e) {
    return '';
} };
/** Open the panel. `who` = the ArcGIS user shown in the menu; `url` = the Logistics web app. */
function openFeedback(who, url) {
    let m = document.getElementById('wriFeedback');
    if (!m) {
        m = document.createElement('div');
        m.id = 'wriFeedback';
        m.className = 'wri-fb';
        document.body.appendChild(m);
    }
    const det = details(who);
    const api = url || DEFAULT_FEEDBACK_URL;
    const reportId = newId(); // one per report: a retry replays the first reply instead of sending twice
    let kind = 'problem';
    let sent = false;
    m.innerHTML = `<div class="bm" role="dialog" aria-label="Report a problem or share an idea">
    <h3>Report a problem or share an idea</h3>
    <div class="seg"><button type="button" data-k="problem" class="on">Problem</button><button type="button" data-k="idea">Idea</button></div>
    <div class="cd" data-hint>Say what happened and what you expected. The details underneath tell Cody which page and incident you were on.</div>
    <textarea data-text placeholder="What happened, and what did you expect?"></textarea>
    <pre data-det>${esc(det)}</pre>
    <div class="btns"><button type="button" class="go" data-send>Send to Cody</button><button type="button" data-close>Close</button></div>
    <div class="cd" data-foot>It goes straight to Cody by email.</div>
    <div class="btns" data-alt style="display:none"><button type="button" data-mail>Email instead</button><button type="button" data-copy>Copy</button></div></div>`;
    m.style.display = 'flex';
    const q = (s) => m.querySelector(s);
    const text = q('[data-text]');
    const send = q('[data-send]');
    const foot = q('[data-foot]');
    const showAlt = () => { q('[data-alt]').style.display = 'flex'; };
    const full = () => (kind === 'idea' ? 'IDEA: ' : 'PROBLEM: ') + (text.value.trim() || '(no description)') + '\n\n' + det;
    const close = () => { m.style.display = 'none'; };
    m.querySelectorAll('.seg button').forEach(b => {
        b.onclick = () => {
            if (sent)
                return;
            kind = b.dataset.k;
            m.querySelectorAll('.seg button').forEach(x => x.classList.toggle('on', x === b));
            text.placeholder = kind === 'idea' ? 'What would make the app better for you?' : 'What happened, and what did you expect?';
            q('[data-hint]').textContent = kind === 'idea'
                ? 'Tell Cody what you want added or changed. The details underneath say which page you were on.'
                : 'Say what happened and what you expected. The details underneath tell Cody which page and incident you were on.';
        };
    });
    q('[data-close]').onclick = close;
    m.onclick = e => { if (e.target === m)
        close(); };
    const fail = (msg) => {
        send.disabled = false;
        send.textContent = 'Try again';
        foot.innerHTML = `<span class="bad">${esc(msg)}</span> Or tap <b>Email instead</b> or <b>Copy</b> and send it to ${DEV_EMAIL}.`;
        showAlt();
    };
    send.onclick = () => __awaiter(this, void 0, void 0, function* () {
        if (send.disabled || sent)
            return;
        if (!text.value.trim()) {
            foot.innerHTML = '<span class="bad">Type what happened or your idea first.</span>';
            text.focus();
            return;
        }
        if (!navigator.onLine) {
            fail('No signal right now.');
            return;
        }
        const token = arcgisToken();
        if (!token) {
            fail('You are not signed in to ArcGIS in the Field App.');
            return;
        }
        send.disabled = true;
        send.innerHTML = '<span class="spin"></span>Sending…';
        const page = (det.match(/^Page: (.*)$/m) || [])[1] || '';
        const inc = (det.match(/^Incident: (\S+)/m) || [])[1] || '';
        const body = JSON.stringify({
            action: 'feedback',
            idempotency_key: 'fb-' + reportId,
            payload: { token, kind, text: text.value.trim(), details: det, page, incident_id: inc === 'none' ? '' : inc }
        });
        const ctl = new AbortController();
        const t = setTimeout(() => { ctl.abort(); }, 30000);
        try {
            // text/plain: a "simple" request, so no CORS preflight (Apps Script can't answer one)
            const r = yield fetch(api, { method: 'POST', body, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: ctl.signal });
            const j = yield r.json();
            if (j && j.ok) {
                sent = true;
                send.textContent = 'Sent ✓';
                text.readOnly = true;
                foot.innerHTML = '<span class="ok">Sent to Cody. Thanks!</span>';
                return;
            }
            fail((j && j.error && j.error.message) || 'Could not send it.');
        }
        catch (e) {
            fail(ctl.signal.aborted ? 'Sending took too long.' : 'Could not reach the server.');
        }
        finally {
            clearTimeout(t);
        }
    });
    q('[data-copy]').onclick = () => __awaiter(this, void 0, void 0, function* () {
        try {
            yield navigator.clipboard.writeText(full());
            foot.innerHTML = 'Copied. Paste it into an email or text to ' + DEV_EMAIL + '.';
        }
        catch (e) {
            const pre = q('[data-det]');
            pre.textContent = full();
            const r = document.createRange();
            r.selectNodeContents(pre);
            const sel = getSelection();
            sel.removeAllRanges();
            sel.addRange(r);
            foot.innerHTML = 'Selected. Copy it with your phone’s Copy, then paste it into an email or text to ' + DEV_EMAIL + '.';
        }
    });
    q('[data-mail]').onclick = () => {
        const page = (det.match(/^Page: (.*)$/m) || [])[1] || '';
        const subj = 'Field App ' + (kind === 'idea' ? 'idea' : 'problem') + (page && page !== '?' ? ' (' + page + ')' : '');
        // a plain link click (a mailto never unloads the page; no target, which leaves a blank tab on iOS)
        const a = document.createElement('a');
        a.href = 'mailto:' + DEV_EMAIL + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(full());
        document.body.appendChild(a);
        a.click();
        a.remove();
        foot.innerHTML = 'Your email app should open with this filled in. Press Send there. Nothing opened? Tap <b>Copy</b> instead.';
    };
    setTimeout(() => text.focus(), 50);
}


/***/ },

/***/ "./your-extensions/widgets/ics214-fab/src/runtime/frame-unloader.tsx"
/*!***************************************************************************!*\
  !*** ./your-extensions/widgets/ics214-fab/src/runtime/frame-unloader.tsx ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FrameUnloader: () => (/* binding */ FrameUnloader)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/**
 * Unload pages you left (2026-11-04; Cody: "the app crashes sometimes, guessing it is using too much memory for
 * iPhone"). ExB keeps every visited page mounted, and most Field App pages are a whole app in an iframe: one walk
 * through the menu left 10 running at once (~250 MB of frames + 90 MB for the shell, signed out; real maps, 360s
 * and live video add more), past what iOS Safari allows a tab, and a left Live Stream kept pulling video.
 * So a hidden page's iframe is blanked and given back its address when that page shows again (it reloads).
 * Never unloaded: pages where crew type or build (Check In, Field Forms drafts / photo uploads, the Forms page's
 * open form, Trailer Inspections, the annotators, GRP Office). The last page you left also stays loaded, so a
 * quick look at the map and back loses nothing (a 360 you were looking at).
 * Sit Stat stays loaded too (2026-11-05, Cody: "super slow to load"; an Apps Script page takes seconds to
 * start): it refreshes itself when shown again (RM SitStat.html) and never while hidden.
 * Drone > Upload and Drone > Mission Planner stay loaded too (2026-11-05, Field App Drone menu): a video or
 * photo upload in progress, or a half-built mission, would be lost.
 * Lives in the LOG 214 widget because that one is mounted on every page.
 */

const KEEP = /\/wri-checkin\/|\/wri-recon\/|\/panels\/(forms|trailers|grp-annotator|pano-annotator|grp-office|drone-upload)\/|[?&]role=sitstat\b|\/drone-live\/\?page=missions\b/i;
const RECENT = 1; // hidden pages left loaded, most recently left first
const BLANK = 'about:blank';
const hidden = (el) => el.getClientRects().length === 0;
const hiddenAt = new WeakMap();
function sweep() {
    const left = [];
    document.querySelectorAll('iframe').forEach(f => {
        if (f.closest('.wri-kp, .wri-214-sheet'))
            return; // our own overlays
        const parked = f.dataset.wriSrc;
        if (!hidden(f)) {
            hiddenAt.delete(f);
            if (parked) {
                delete f.dataset.wriSrc;
                f.setAttribute('src', parked);
            }
            return;
        }
        const src = f.getAttribute('src') || '';
        if (parked || !src || src === BLANK || KEEP.test(src))
            return;
        if (!hiddenAt.has(f))
            hiddenAt.set(f, Date.now());
        left.push(f);
    });
    left.sort((a, b) => hiddenAt.get(b) - hiddenAt.get(a)).slice(RECENT).forEach(f => {
        f.dataset.wriSrc = f.getAttribute('src') || '';
        f.setAttribute('src', BLANK);
    });
}
const FrameUnloader = () => {
    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useEffect(() => {
        let last = '';
        const timers = [];
        const onChange = () => {
            var _a, _b;
            const id = ((_b = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState()) === null || _a === void 0 ? void 0 : _a.appRuntimeInfo) === null || _b === void 0 ? void 0 : _b.currentPageId) || '';
            if (id === last)
                return;
            last = id;
            // the new page shows first (restore at once), the old one finishes hiding a moment later
            timers.forEach(clearTimeout);
            timers.length = 0;
            sweep();
            timers.push(setTimeout(sweep, 400), setTimeout(sweep, 2000));
        };
        // windows / views shown inside a page don't change the page: re-check after taps too
        let tap;
        const onTap = () => { clearTimeout(tap); tap = setTimeout(sweep, 600); };
        const unsub = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().subscribe(onChange);
        document.addEventListener('click', onTap, true);
        onChange();
        return () => { unsub(); document.removeEventListener('click', onTap, true); clearTimeout(tap); timers.forEach(clearTimeout); };
    }, []);
    return null;
};


/***/ },

/***/ "./your-extensions/widgets/ics214-fab/src/runtime/menu-helper.tsx"
/*!************************************************************************!*\
  !*** ./your-extensions/widgets/ics214-fab/src/runtime/menu-helper.tsx ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MENU_CSS: () => (/* binding */ MENU_CSS),
/* harmony export */   MenuHelper: () => (/* binding */ MenuHelper),
/* harmony export */   sessionState: () => (/* binding */ sessionState)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var _feedback__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./feedback */ "./your-extensions/widgets/ics214-fab/src/runtime/feedback.tsx");

/**
 * Menu fixes (2026-11-04, batch 8; Casey: the menu slid in and its items jumped ~100 px under the thumb, a tap
 * meant for "Imagery & Panos" landed on Checklist; every folder folded up on each open; nothing marked the
 * page you were on; and nothing said who you are signed in / checked in as).
 *
 * The ExB menu (header drawer) is left as it is; this only adjusts it when it opens:
 *  - no slide-in animation (the drawer paper's 0.225 s transform transition), so items never move under a thumb
 *  - the current page is marked (red bar, bold), and the folder holding it is always shown open (CSS: ExB's
 *    menu ignores scripted taps, so folders can't be opened from code; "remember the last folder" isn't possible)
 *  - a "Signed in as … · Checked in as …" line at the top, with a "Report a problem / Share an idea" button under it (feedback.tsx)
 * 2026-11-05 (batch 11; Alex: the board said the ArcGIS sign-in had run out while the menu still said "Signed in
 * as Cody Harris"): the line reads the session itself (the app's user record outlives an expired sign-in), says
 * when it has run out with a Sign in again button, and a banner warns 2 h before it runs out.
 * 2026-11-12 (walkthrough r1: the banner's "runs out at" time moved 9:13 -> 9:28 -> 9:48 in one session and it
 * popped up twice): the time came from the short-lived ACCESS token (tokenExpires) whenever the session had no
 * refresh-token end, and ExB renews that token on its own (SessionManager.refreshSessions, when <= 20 min left),
 * so every renewal moved the time and gave the banner a new dismiss key; and an ArcGIS OAuth access token lives
 * about 2 h, so with a 2 h warning window it was "about to run out" from the moment it was issued. Now:
 *  - a session that renews itself (canRefresh) is judged by the refresh token's end (stable for weeks); with no
 *    known refresh-token end it gets no early warning, only "has run out" if a renewal actually failed
 *  - a token that can't renew warns 15 min before its end (ExB would have renewed it by then if it could)
 *  - the time shown is the first one seen for that token, and the warning shows once per token: "Later" is kept
 *    per token (sessionStorage) across page changes and reloads; a new token warns again only when it too is near its end
 * Also sets the browser tab title to the page's name (it stayed "Incident Map" on every page).
 * Lives in the LOG 214 widget because that one is mounted on every page.
 */


const MENU_CSS = `
.jimu-drawer .jimu-surface{transition:none!important}
.jimu-drawer li.jimu-nav-item:has(.jimu-nav-link.jimu-active) > .collapse{display:block!important;height:auto!important;overflow:visible!important;visibility:visible!important}
.jimu-drawer .jimu-nav-link.jimu-active{box-shadow:inset 5px 0 0 #EC2329!important;background:rgba(236,35,41,.16)!important;font-weight:800!important}
.wri-who{padding:12px 20px 10px;font:600 13px/1.4 system-ui,sans-serif;color:#d1d5db;border-bottom:1px solid #3a3c3c;margin-bottom:4px}
.wri-who b{color:#fff}
.wri-who .bad,.wri-sess .bad{color:#fca5a5}
.wri-who button,.wri-sess button{margin-top:6px;min-height:40px;padding:8px 14px;border:0;border-radius:10px;background:#EC2329;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer}
.wri-who button:disabled,.wri-sess button:disabled{opacity:.6}
.wri-sess{position:fixed;left:8px;right:8px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:10060;background:#3b2a08;border:2px solid #f59e0b;color:#ffe8b3;border-radius:12px;padding:10px 12px;font:600 14px/1.35 system-ui,sans-serif;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.wri-sess span{flex:1;min-width:180px}
.wri-sess .x{background:#4a4d4d}
`;
const WARN_MS = 2 * 3600 * 1000; // warn this long before a refresh token (the sign-in itself) runs out
const WARN_TOKEN_MS = 15 * 60 * 1000; // a token that can't renew: warn this long before it runs out
const GRACE_MS = 2 * 60 * 1000; // a renewing token past its end this long = the renewal failed
// the end first seen for each token, so the time shown stays put for that token's life
const firstEnd = {};
const fingerprint = (s) => String(s.refreshToken || s.token || '').slice(-16);
/**
 * The ArcGIS sign-in as the session sees it: who, until when, run out yet?
 * `until` is the refresh token's end for a session that renews itself, the token's own end otherwise (null when a
 * renewing session doesn't say when its refresh token ends). `key` identifies the token: one warning per key.
 */
function sessionState() {
    var _a;
    const none = { user: '', until: null, expired: false, warnAt: 0, key: '' };
    try {
        const s = jimu_core__WEBPACK_IMPORTED_MODULE_1__.SessionManager.getInstance().getMainSession();
        if (!s)
            return none;
        const u = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().getState()) === null || _a === void 0 ? void 0 : _a.user;
        const user = (u && u.username === s.username && (u.fullName || u.username)) || s.username || '';
        const t = (d) => (d ? new Date(d).getTime() : 0) || 0;
        const fp = fingerprint(s);
        if (s.canRefresh) {
            const rEnd = t(s.refreshTokenExpires);
            if (rEnd) {
                const end = firstEnd[fp] || (firstEnd[fp] = rEnd);
                return { user, until: new Date(end), expired: end <= Date.now(), warnAt: end - WARN_MS, key: 'r' + fp };
            }
            // renews itself, refresh-token end unknown: no early warning; run out only if the renewal failed
            const tEnd = t(s.tokenExpires);
            return { user, until: null, expired: !!tEnd && tEnd + GRACE_MS <= Date.now(), warnAt: 0, key: 'a' + fp };
        }
        const tEnd = t(s.tokenExpires);
        if (!tEnd)
            return Object.assign(Object.assign({}, none), { user });
        const end = firstEnd[fp] || (firstEnd[fp] = tEnd);
        return { user, until: new Date(end), expired: end <= Date.now(), warnAt: end - WARN_TOKEN_MS, key: 't' + fp };
    }
    catch (e) {
        return none;
    }
}
const hhmm = (d) => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
function signInAgain(btn) {
    if (btn) {
        btn.disabled = true;
        btn.textContent = 'Opening sign-in…';
    }
    // redirect, not a popup: popups break in a home-screen (standalone) app
    return Promise.resolve(jimu_core__WEBPACK_IMPORTED_MODULE_1__.SessionManager.getInstance().signIn({ popup: false, fromUrl: window.location.href }))
        .catch(() => { if (btn) {
        btn.disabled = false;
        btn.textContent = 'Sign in again';
    } });
}
const readJson = (k) => { try {
    return JSON.parse(localStorage.getItem(k) || 'null');
}
catch (e) {
    return null;
} };
function whoText() {
    const st = sessionState();
    const ci = readJson('wri_checkin_state');
    const signed = !st.user ? '<span>Signed in as <b>nobody yet (reload the app to sign in)</b></span>'
        : st.expired ? `<span class="bad">ArcGIS sign-in for <b>${esc(st.user)}</b> has run out</span><br><button type="button" data-wri-signin="1">Sign in again</button>`
            : `<span>Signed in as <b>${esc(st.user)}</b>${st.until && st.until.getTime() - Date.now() < 24 * 3600 * 1000 ? ` until ${hhmm(st.until)}` : ''}</span>`;
    return signed + '<br>' + `<span>${ci && ci.name ? `Checked in as <b>${esc(ci.name)}</b>` : 'Not checked in'}</span>`;
}
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function onDrawer(drawer) {
    // once per opening: the menu's items are rendered after the drawer itself, and a drawer may be reused
    const nav = drawer.querySelector('.menu-navigation, nav');
    if (!nav || !nav.querySelector('.jimu-nav-link'))
        return;
    let d = nav.querySelector('.wri-who');
    if (!d) {
        d = document.createElement('div');
        d.className = 'wri-who';
        nav.prepend(d);
        d.addEventListener('click', e => { const b = e.target.closest('[data-wri-signin]'); if (b)
            signInAgain(b); });
    }
    // "Report a problem / Share an idea" (Cody 2026-11-07), right under the who-line
    if (!nav.querySelector('.wri-fb-open')) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'wri-fb-open';
        b.innerHTML = '&#9873;&nbsp; Report a problem / Share an idea';
        b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); (0,_feedback__WEBPACK_IMPORTED_MODULE_2__.openFeedback)(sessionState().user, feedbackUrl); });
        d.after(b);
    }
    // fresh on every opening (a drawer is reused); only when it changed, so this observer doesn't feed itself
    const html = whoText();
    if (d.dataset.html !== html) {
        d.dataset.html = html;
        d.innerHTML = html;
    }
}
/** "Later" is remembered per token for this tab (sessionStorage), so a page change or reload doesn't bring it back. */
const LATER_KEY = 'wri_signin_later';
const readLater = () => { try {
    return sessionStorage.getItem(LATER_KEY) || '';
}
catch (e) {
    return '';
} };
const writeLater = (k) => { try {
    sessionStorage.setItem(LATER_KEY, k);
}
catch (e) { } };
/** The banner (bottom of the screen: the header holds the menu and LOG 214): once per token near its end, and once it has run out (online only). */
const SessionBanner = () => {
    const [, tick] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(0);
    const [hidden, setHidden] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(readLater);
    const [busy, setBusy] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const t = setInterval(() => tick(n => n + 1), 60000);
        const on = () => tick(n => n + 1);
        window.addEventListener('online', on);
        window.addEventListener('focus', on);
        return () => { clearInterval(t); window.removeEventListener('online', on); window.removeEventListener('focus', on); };
    }, []);
    const st = sessionState();
    if (!st.user || !st.key || !navigator.onLine)
        return null;
    if (!st.expired && !(st.until && st.warnAt && Date.now() >= st.warnAt))
        return null;
    const key = (st.expired ? 'x' : 'w') + st.key;
    if (hidden === key)
        return null;
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-sess", role: "alert", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: st.expired ? 'bad' : '', children: st.expired
                    ? 'Your ArcGIS sign-in has run out. Org maps, the Incident Board and imagery won’t load until you sign in again.'
                    : `Your ArcGIS sign-in runs out at ${hhmm(st.until)}. Sign in again now so it doesn’t stop mid-job.` }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", disabled: busy, onClick: () => { setBusy(true); signInAgain().then(() => setBusy(false)); }, children: busy ? 'Opening sign-in…' : 'Sign in again' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: "x", onClick: () => { writeLater(key); setHidden(key); }, children: "Later" })] }));
};
/** The browser tab title follows the page (it said "Incident Map" on every page). */
function pageTitle() {
    var _a, _b, _c, _d, _e, _f;
    const st = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().getState();
    const id = (_a = st === null || st === void 0 ? void 0 : st.appRuntimeInfo) === null || _a === void 0 ? void 0 : _a.currentPageId;
    const label = id && ((_d = (_c = (_b = st === null || st === void 0 ? void 0 : st.appConfig) === null || _b === void 0 ? void 0 : _b.pages) === null || _c === void 0 ? void 0 : _c[id]) === null || _d === void 0 ? void 0 : _d.label);
    const app = ((_f = (_e = st === null || st === void 0 ? void 0 : st.appConfig) === null || _e === void 0 ? void 0 : _e.attributes) === null || _f === void 0 ? void 0 : _f.title) || '';
    return label ? (app && app !== label ? `${label} · ${app}` : label) : '';
}
let feedbackUrl = '';
const MenuHelper = (props) => {
    feedbackUrl = props.feedbackUrl || '';
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        (0,_feedback__WEBPACK_IMPORTED_MODULE_2__.watchErrors)();
        const scan = () => document.querySelectorAll('.jimu-drawer').forEach(onDrawer);
        const mo = new MutationObserver(scan);
        mo.observe(document.body, { childList: true, subtree: true });
        scan();
        // tab title: on every store change (cheap: only writes when it differs; ExB may set its own after a page change)
        const setTitle = () => { const t = pageTitle(); if (t && document.title !== t)
            document.title = t; };
        setTitle();
        const unsub = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().subscribe(setTitle);
        return () => { mo.disconnect(); unsub(); };
    }, []);
    return (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("style", { children: MENU_CSS + _feedback__WEBPACK_IMPORTED_MODULE_2__.FEEDBACK_CSS }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(SessionBanner, {})] });
};


/***/ },

/***/ "./your-extensions/widgets/ics214-fab/src/runtime/signin-gate.tsx"
/*!************************************************************************!*\
  !*** ./your-extensions/widgets/ics214-fab/src/runtime/signin-gate.tsx ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SignInGate: () => (/* binding */ SignInGate)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");

/**
 * One sign-in at the start (2026-11-04, batch 7; Cody after the Sam run 2 walkthrough).
 *
 * WRI crew always have a WRI ArcGIS account; anyone else uses the Gateway app. The incident map is
 * public, so the Field App used to open without a sign-in and the org-only pages (Incident Board,
 * Drone Orthos, 360s) then hit "ArcGIS sign-in needed". When the phone has no ArcGIS session this
 * covers the app with one Sign in screen. ExB's OAuth sign-in keeps a refresh token in localStorage
 * (exb_auth), so it lasts on the phone (the token is refreshed every 20 min) until the refresh token
 * expires or someone signs out.
 *
 * Lives in the LOG 214 widget because that one is mounted on every page (header). Never blocks
 * offline (the phone keeps working on its cached pages), in the builder, or when
 * localStorage.wri_signin_skip === '1' (the Playwright suite: this screen is convenience, not
 * security; the org-only layers still need the account).
 */

const GATEWAY = 'https://www.whitewaterrescue.com/gateway';
const SETTLE_MS = 2500; // ExB restores / refreshes a stored session on load: give it a moment
const CSS = `
.wri-sig{position:fixed;inset:0;z-index:10100;background:#171919;color:#f0f0f0;display:flex;align-items:center;justify-content:center;padding:24px;font:16px/1.45 system-ui,sans-serif}
.wri-sig-box{max-width:420px;width:100%;text-align:center}
.wri-sig h1{font:800 24px/1.2 system-ui,sans-serif;margin:0 0 10px}
.wri-sig p{margin:0 0 22px;color:#d1d5db}
.wri-sig-btn{width:100%;min-height:58px;border:0;border-radius:14px;background:#EC2329;color:#fff;font:800 18px system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px}
.wri-sig-btn:disabled{opacity:.7}
.wri-sig-spin{width:18px;height:18px;border:3px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:wriSigSpin .8s linear infinite}
@keyframes wriSigSpin{to{transform:rotate(360deg)}}
.wri-sig-alt{display:block;margin-top:22px;padding:14px;border:1px solid #55595a;border-radius:14px;color:#f0f0f0;text-decoration:none;font-weight:700}
.wri-sig-alt small{display:block;font-weight:500;color:#b8bcbc;margin-top:3px}
.wri-sig-err{margin-top:14px;color:#fca5a5;font-size:14px}
`;
const skip = () => {
    try {
        if (localStorage.getItem('wri_signin_skip') === '1')
            return true;
    }
    catch (e) { }
    const jc = window.jimuConfig;
    return !!(jc && jc.isInBuilder);
};
const signedIn = () => {
    var _a, _b;
    try {
        if (jimu_core__WEBPACK_IMPORTED_MODULE_1__.SessionManager.getInstance().getMainSession())
            return true;
    }
    catch (e) { }
    return !!((_b = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().getState()) === null || _a === void 0 ? void 0 : _a.user) === null || _b === void 0 ? void 0 : _b.username);
};
const SignInGate = () => {
    const [need, setNeed] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [busy, setBusy] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [err, setErr] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState('');
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        if (skip())
            return;
        const check = () => setNeed(navigator.onLine && !signedIn());
        const t = setTimeout(check, SETTLE_MS);
        const unsub = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().subscribe(() => { if (signedIn())
            setNeed(false); });
        window.addEventListener('online', check);
        return () => { clearTimeout(t); unsub(); window.removeEventListener('online', check); };
    }, []);
    if (!need)
        return null;
    const onSignIn = () => {
        setBusy(true);
        setErr('');
        // redirect, not a popup: popups break in a home-screen (standalone) app
        jimu_core__WEBPACK_IMPORTED_MODULE_1__.SessionManager.getInstance().signIn({ popup: false, fromUrl: window.location.href })
            .then(() => { setBusy(false); setNeed(!signedIn()); })
            .catch((e) => { setBusy(false); setErr('Sign-in didn’t finish' + (e && e.message ? ': ' + e.message : '') + '. Try again.'); });
    };
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-sig", role: "dialog", "aria-label": "Sign in to the WRI Field App", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("style", { children: CSS }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-sig-box", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("h1", { children: "Sign in to the WRI Field App" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { children: "Use your WRI ArcGIS account. You only do this once: the phone stays signed in." }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", { className: "wri-sig-btn", disabled: busy, onClick: onSignIn, children: [busy && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-sig-spin" }), busy ? 'Opening sign-in…' : 'Sign in'] }), err && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-sig-err", children: err }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("a", { className: "wri-sig-alt", href: GATEWAY, children: ["Not WRI crew? Use the Gateway app", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("small", { children: "Contractors and agencies check in there" })] })] })] }));
};


/***/ },

/***/ "jimu-core"
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ },

/***/ "@emotion/react/jsx-runtime"
/*!************************************!*\
  !*** external "jimu-core/emotion" ***!
  \************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other entry modules.
(() => {
/*!******************************************!*\
  !*** ./jimu-core/lib/set-public-path.ts ***!
  \******************************************/
/**
 * Webpack will replace __webpack_public_path__ with __webpack_require__.p to set the public path dynamically.
 * The reason why we can't set the publicPath in webpack config is: we change the publicPath when download.
 * */
__webpack_require__.p = window.jimuConfig.baseUrl;

})();

// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!*******************************************************************!*\
  !*** ./your-extensions/widgets/ics214-fab/src/runtime/widget.tsx ***!
  \*******************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var _signin_gate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./signin-gate */ "./your-extensions/widgets/ics214-fab/src/runtime/signin-gate.tsx");
/* harmony import */ var _menu_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./menu-helper */ "./your-extensions/widgets/ics214-fab/src/runtime/menu-helper.tsx");
/* harmony import */ var _frame_unloader__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./frame-unloader */ "./your-extensions/widgets/ics214-fab/src/runtime/frame-unloader.tsx");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};

/**
 * ICS 214 floating button — runtime.
 *
 * Invisible 1px slot in the header (shared by every page). Portals a
 * "LOG 214" button to <body>, docked in the header bar. Tapping it opens
 * WRI Field Forms' 214 tab (?embed=214) in a panel: full screen on phones, a
 * right-hand panel on wide screens.
 *
 * Field Forms lives on the same origin (whitewaterrescue.github.io/wri-recon),
 * so the panel shares its saved name, incident PIN and offline outbox: entries
 * save on the phone first and upload when there's signal. The incident comes
 * from the Field App's pick (wri_incident_choice) and the name from the
 * check-in (wri_checkin_state). The iframe stays mounted after the first open,
 * so a quick-log tap still saves (and uploads) after the panel is closed.
 *
 * Docked in the header (2026-11-04, Riley + Jordan walkthroughs): the floating
 * round button (even tucked to a slim tab while typing, 2026-11-03) still took
 * taps meant for forms and covered "Share link" and work-chart rows. It is now a
 * red "LOG 214" pill in the header bar, left of the menu, over no page content.
 *
 * Also hosts the one-time sign-in screen (signin-gate.tsx, batch 7): this widget is on every page.
 */




const DEFAULT_FORMS = 'https://whitewaterrescue.github.io/wri-recon/';
const CSS = `
.wri-214-fab{position:fixed;right:var(--wri214-right);top:calc(env(safe-area-inset-top,0px) + 8px);z-index:10040;min-width:62px;height:40px;border-radius:20px;border:2px solid #fff;background:#EC2329;color:#fff;font:800 15px/1 system-ui,sans-serif;letter-spacing:.3px;box-shadow:0 2px 6px rgba(0,0,0,.4);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 8px}
.wri-214-fab .l{display:block;font:700 9px/1 system-ui,sans-serif;letter-spacing:.3px;margin-bottom:1px}
/* phones: the header logo's image sits left in its box so the pill doesn't cover its 24-hour number (batch 7) */
@media(max-width:640px){[data-widgetid="widget_9"] img{object-position:left center!important}}
.wri-214-fab.ok{background:#16a34a}
.wri-214-fab:active{transform:scale(.95)}
.wri-214-panel{position:fixed;z-index:10060;background:#171919;display:flex;flex-direction:column;box-shadow:0 0 24px rgba(0,0,0,.6);top:0;bottom:0;right:0;width:440px;max-width:100vw}
@media(max-width:700px){.wri-214-panel{left:0;width:auto}}
.wri-214-panel.closed{display:none}
.wri-214-bar{display:flex;align-items:center;gap:10px;background:#3A3C3C;color:#fff;padding:10px 12px;padding-top:calc(10px + env(safe-area-inset-top,0px))}
.wri-214-bar b{flex:1;font:700 16px system-ui,sans-serif}
.wri-214-bar a{color:#d1d5db;font:600 13px system-ui,sans-serif;text-decoration:underline}
.wri-214-x{background:#1c1e21;color:#fff;border:1px solid #55595a;border-radius:18px;padding:7px 14px;font:700 14px system-ui,sans-serif;cursor:pointer}
.wri-214-body{position:relative;flex:1}
.wri-214-body iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#171919}
.wri-214-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:10px;color:#d1d5db;font:600 14px system-ui,sans-serif;background:#171919}
.wri-214-spin{width:18px;height:18px;border:3px solid #55595a;border-top-color:#EC2329;border-radius:50%;animation:wri214spin .8s linear infinite}
@keyframes wri214spin{to{transform:rotate(360deg)}}
.wri-214-stale{flex-direction:column;gap:14px;padding:24px;text-align:center;line-height:1.45}
`;
const readJson = (k) => { try {
    return JSON.parse(localStorage.getItem(k) || 'null');
}
catch (e) {
    return null;
} };
/** The incident the crew picked in the Field App (else ?incident= on the URL). */
const pickedIncident = () => {
    const c = readJson('wri_incident_choice');
    if (c && c.id && c.expires > Date.now())
        return String(c.id);
    const m = /[?&]incident=([^&#]+)/.exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : '';
};
const checkedInName = () => {
    const s = readJson('wri_checkin_state');
    return s && s.name ? String(s.name) : '';
};
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
/** Bring this phone's Field Forms service worker up to date before the panel
 *  loads (same origin, so the Field App can ask). A phone that last opened
 *  Field Forms weeks ago, on weak signal, would otherwise get its old cached
 *  page -- the Recon steps -- in the 214 panel. Gives up after ~12 s. */
const freshenForms = (forms) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const sw = navigator.serviceWorker;
        if (!sw || !navigator.onLine)
            return;
        const reg = yield sw.getRegistration(new URL(forms).pathname);
        if (!reg)
            return;
        yield Promise.race([reg.update(), wait(8000)]);
        const next = reg.installing || reg.waiting;
        if (!next)
            return;
        yield Promise.race([
            new Promise(resolve => {
                const done = () => { if (next.state === 'activated' || next.state === 'redundant')
                    resolve(); };
                next.addEventListener('statechange', done);
                done();
            }),
            wait(4000)
        ]);
    }
    catch (e) { }
});
/** True when the panel holds the 214-only page (Field Forms 2026-10-31-3+). */
const isEmbed214 = (f) => {
    try {
        const w = f === null || f === void 0 ? void 0 : f.contentWindow;
        return !!(w && w.CONFIG && w.CONFIG.QUICK_214 && w.document.body.classList.contains('embed'));
    }
    catch (e) {
        return true;
    } // not readable (another origin): trust it
};
const Widget = (props) => {
    var _a;
    const cfg = (props.config || {});
    const forms = cfg.formsUrl || DEFAULT_FORMS;
    const hide = cfg.hidePages || ['page_10'];
    const [pageId, setPageId] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(() => { var _a, _b; return (_b = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().getState()) === null || _a === void 0 ? void 0 : _a.appRuntimeInfo) === null || _b === void 0 ? void 0 : _b.currentPageId; });
    const [open, setOpen] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [src, setSrc] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(''); // '' until the first open
    const [loading, setLoading] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [ok, setOk] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [stale, setStale] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false); // the panel got an old Field Forms page
    const [opening, setOpening] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const frame = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(null);
    const okTimer = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(null);
    // follow page changes (the slot is in the header, so it never remounts)
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const store = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)();
        return store.subscribe(() => {
            var _a, _b;
            const p = (_b = (_a = store.getState()) === null || _a === void 0 ? void 0 : _a.appRuntimeInfo) === null || _b === void 0 ? void 0 : _b.currentPageId;
            setPageId(prev => prev === p ? prev : p);
        });
    }, []);
    // "Show on map" from the Drone Orthos / 360 pages (batch 8): park it for the incident map widget (which may
    // not be mounted yet) and go to the Incident Map page; show-on-map.ts in incident-scope runs it there
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const onMsg = (e) => {
            const d = e.data;
            if (e.origin !== window.location.origin || !d || d.type !== 'wri-show-on-map')
                return;
            window.__wriShowOnMap = Object.assign(Object.assign({}, d), { at: Date.now() });
            try {
                jimu_core__WEBPACK_IMPORTED_MODULE_1__.jimuHistory.changePage(cfg.mapPage || 'page_2');
            }
            catch (x) { }
            setTimeout(() => window.dispatchEvent(new Event('wri-show-on-map')), 300);
        };
        window.addEventListener('message', onMsg);
        return () => window.removeEventListener('message', onMsg);
    }, []);
    // 2026-11-05 (batch 11 Part B): "Confirm today's hours" after check-out asks for the Time Tracker. Go to the Forms
    // page and have its panel open the form by name in its own overlay (it waits until its list has loaded).
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const onMsg = (e) => {
            const d = e.data;
            if (e.origin !== window.location.origin || !d || d.type !== 'wri-open-form' || typeof d.name !== 'string')
                return;
            const name = d.name.slice(0, 80);
            try {
                jimu_core__WEBPACK_IMPORTED_MODULE_1__.jimuHistory.changePage(cfg.formsPage || 'page_3');
            }
            catch (x) { }
            // the Forms panel may still be loading (a first visit): send until it answers, for up to 15 s
            let tries = 0, acked = false;
            const onAck = (ev) => { var _a; if (ev.origin === window.location.origin && ((_a = ev.data) === null || _a === void 0 ? void 0 : _a.type) === 'wri-open-form-ack')
                acked = true; };
            window.addEventListener('message', onAck);
            const send = () => {
                if (acked || ++tries > 30) {
                    window.removeEventListener('message', onAck);
                    return;
                }
                const f = [...document.querySelectorAll('iframe')].find(x => /\/panels\/forms\//.test(x.getAttribute('src') || ''));
                if (f && f.contentWindow && f.getClientRects().length)
                    f.contentWindow.postMessage({ type: 'wri-open-form', name }, window.location.origin);
                setTimeout(send, 500);
            };
            setTimeout(send, 300);
        };
        window.addEventListener('message', onMsg);
        return () => window.removeEventListener('message', onMsg);
    }, []);
    // "saved" from the panel: flash the button green (useful once it's closed)
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const onMsg = (e) => {
            const d = e.data;
            if (e.origin !== window.location.origin || !d || d.type !== 'wri-214' || d.action !== 'saved')
                return;
            setOk(true);
            clearTimeout(okTimer.current);
            okTimer.current = setTimeout(() => setOk(false), 3000);
        };
        window.addEventListener('message', onMsg);
        return () => { window.removeEventListener('message', onMsg); clearTimeout(okTimer.current); };
    }, []);
    const onOpen = (retry) => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b, _c, _d;
        if (opening)
            return;
        const inc = pickedIncident();
        const name = checkedInName();
        const want = `${forms}?embed=214${inc ? '&incident=' + encodeURIComponent(inc) : ''}${name ? '&name=' + encodeURIComponent(name) : ''}#214`;
        if (want !== src || stale || retry) { // first open, the incident / name changed, or an old page
            setOpening(true);
            setLoading(true);
            setStale(false);
            setOpen(true);
            yield freshenForms(forms);
            setOpening(false);
            if (want === src) {
                try {
                    (_b = (_a = frame.current) === null || _a === void 0 ? void 0 : _a.contentWindow) === null || _b === void 0 ? void 0 : _b.location.reload();
                }
                catch (e) {
                    setSrc('');
                    setTimeout(() => setSrc(want), 0);
                }
            }
            else
                setSrc(want);
        }
        else {
            try {
                (_d = (_c = frame.current) === null || _c === void 0 ? void 0 : _c.contentWindow) === null || _d === void 0 ? void 0 : _d.postMessage({ type: 'wri-214', action: 'open' }, window.location.origin);
            }
            catch (e) { }
            setOpen(true);
        }
    });
    const onFrameLoad = () => {
        setLoading(false);
        setStale(!isEmbed214(frame.current));
    };
    const showFab = !open && !hide.includes(pageId);
    const vars = { '--wri214-right': `${(_a = cfg.right) !== null && _a !== void 0 ? _a : 52}px` };
    return jimu_core__WEBPACK_IMPORTED_MODULE_1__.ReactDOM.createPortal((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: vars, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("style", { children: CSS }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_signin_gate__WEBPACK_IMPORTED_MODULE_2__.SignInGate, {}), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_menu_helper__WEBPACK_IMPORTED_MODULE_3__.MenuHelper, { feedbackUrl: cfg.feedbackUrl }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_frame_unloader__WEBPACK_IMPORTED_MODULE_4__.FrameUnloader, {}), showFab && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: 'wri-214-fab' + (ok ? ' ok' : ''), onClick: () => { onOpen(); }, title: "ICS 214 activity log", "aria-label": "Log a 214 activity entry", children: ok ? '✓' : (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "l", children: "LOG" }), "214"] }) })), (src || opening) && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: 'wri-214-panel' + (open ? '' : ' closed'), role: "dialog", "aria-label": "ICS 214 activity log", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-214-bar", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", { children: "ICS 214 Log" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", { href: "#", onClick: (e) => { e.preventDefault(); setOpen(false); try {
                                    jimu_core__WEBPACK_IMPORTED_MODULE_1__.jimuHistory.changePage(cfg.formsPage || 'page_3');
                                }
                                catch (x) { } }, children: "All forms" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "wri-214-x", onClick: () => setOpen(false), children: "Close \u2715" })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-214-body", children: [src && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("iframe", { ref: frame, src: src, title: "ICS 214 log", onLoad: onFrameLoad }), loading && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-214-load", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-214-spin" }), "Opening the 214 log\u2026"] }), stale && !loading && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-214-load wri-214-stale", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { children: "The 214 log saved on this phone is an old copy, so it can\u2019t open here yet." }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { children: "Get signal, then tap Retry. (Opening WRI Field Forms once with signal also updates it.)" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "wri-214-x", disabled: opening, onClick: () => { onOpen(true); }, children: opening ? 'Updating…' : 'Retry' })] }))] })] }))] }), document.body);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Widget);
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9pY3MyMTQtZmFiL2Rpc3QvcnVudGltZS93aWRnZXQuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7Ozs7Ozs7O0dBU0c7QUFDb0Q7QUFFaEQsTUFBTSxTQUFTLEdBQUcsMkJBQTJCO0FBQ3BELGtIQUFrSDtBQUMzRyxNQUFNLG9CQUFvQixHQUFHLGtIQUFrSDtBQUUvSSxNQUFNLFlBQVksR0FBRzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0NBcUIzQjtBQUVELE1BQU0sVUFBVSxHQUFhLEVBQUU7QUFDL0IsTUFBTSxPQUFPLEdBQUcsQ0FBQyxDQUFNLEVBQUUsRUFBRTtJQUN6QixVQUFVLENBQUMsSUFBSSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUMsV0FBVyxFQUFFLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsR0FBRyxHQUFHLEdBQUcsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUM7SUFDdkYsSUFBSSxVQUFVLENBQUMsTUFBTSxHQUFHLENBQUM7UUFBRSxVQUFVLENBQUMsS0FBSyxFQUFFO0FBQy9DLENBQUM7QUFDRCxJQUFJLFFBQVEsR0FBRyxLQUFLO0FBQ3BCLHlDQUF5QztBQUNsQyxTQUFTLFdBQVc7SUFDekIsSUFBSSxRQUFRO1FBQUUsT0FBTTtJQUNwQixRQUFRLEdBQUcsSUFBSTtJQUNmLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxPQUFPLEVBQUUsQ0FBQyxDQUFDLEVBQUUsR0FBRyxPQUFPLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxFQUFDLENBQUMsQ0FBQztJQUM3RCxNQUFNLENBQUMsZ0JBQWdCLENBQUMsb0JBQW9CLEVBQUUsQ0FBQyxDQUFDLEVBQUUsR0FBRyxNQUFNLENBQUMsR0FBUSxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxPQUFPLElBQUksQ0FBQyxDQUFDLENBQUMsRUFBQyxDQUFDLENBQUM7QUFDakgsQ0FBQztBQUVELE1BQU0sUUFBUSxHQUFHLENBQUMsQ0FBUyxFQUFPLEVBQUUsR0FBRyxJQUFJLENBQUM7SUFBQyxPQUFPLElBQUksQ0FBQyxLQUFLLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsSUFBSSxNQUFNLENBQUM7QUFBQyxDQUFDO0FBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQztJQUFDLE9BQU8sSUFBSTtBQUFDLENBQUMsQ0FBQyxDQUFDO0FBQy9ILE1BQU0sR0FBRyxHQUFHLENBQUMsQ0FBUyxFQUFFLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLFVBQVUsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxHQUFHLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsUUFBUSxFQUFFLEdBQUcsRUFBRSxPQUFPLEVBQVUsQ0FBQyxDQUFDLENBQUMsRUFBQztBQUVsSixTQUFTLE9BQU8sQ0FBRSxHQUFXOztJQUMzQixNQUFNLEdBQUcsR0FBRyxRQUFRLENBQUMscUJBQXFCLENBQUM7SUFDM0MsTUFBTSxFQUFFLEdBQUcsUUFBUSxDQUFDLG1CQUFtQixDQUFDO0lBQ3hDLDhHQUE4RztJQUM5RyxJQUFJLElBQUksR0FBRyxFQUFFO0lBQ2IsSUFBSSxDQUFDO1FBQ0gsTUFBTSxFQUFFLEdBQVEsc0RBQVcsRUFBRSxDQUFDLFFBQVEsRUFBRTtRQUN4QyxNQUFNLEVBQUUsR0FBRyxTQUFFLGFBQUYsRUFBRSx1QkFBRixFQUFFLENBQUUsY0FBYywwQ0FBRSxhQUFhLEtBQUksSUFBSSxlQUFlLENBQUMsUUFBUSxDQUFDLE1BQU0sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUM7UUFDaEcsSUFBSSxHQUFHLENBQUMsRUFBRSxLQUFJLG9CQUFFLGFBQUYsRUFBRSx1QkFBRixFQUFFLENBQUUsU0FBUywwQ0FBRSxLQUFLLDBDQUFHLEVBQUUsQ0FBQywwQ0FBRSxLQUFLLEVBQUMsSUFBSSxFQUFFO0lBQ3hELENBQUM7SUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUM7SUFDZCxJQUFJLEdBQUcsSUFBSSxJQUFJLENBQUMsR0FBRyxRQUFRLENBQUMsZ0JBQWdCLENBQWMsNEJBQTRCLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLFdBQVcsSUFBSSxFQUFFLENBQUMsQ0FBQyxJQUFJLEVBQUUsQ0FBQyxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUM7UUFDM0ksSUFBSSxlQUFlLENBQUMsUUFBUSxDQUFDLE1BQU0sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsSUFBSSxHQUFHO0lBQ3pELE9BQU8sQ0FBQyxzQ0FBc0M7UUFDNUMsUUFBUSxHQUFHLElBQUk7UUFDZixZQUFZLEdBQUcsQ0FBQyxHQUFHLElBQUksR0FBRyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLEVBQUUsR0FBRyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLElBQUksR0FBRyxHQUFHLENBQUMsSUFBSSxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLGFBQWEsQ0FBQztRQUNqRyxnQkFBZ0IsR0FBRyxDQUFDLEdBQUcsSUFBSSxHQUFHLENBQUM7UUFDL0IsaUJBQWlCLEdBQUcsQ0FBQyxFQUFFLElBQUksRUFBRSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsZ0JBQWdCLENBQUM7UUFDaEUsUUFBUSxHQUFHLFFBQVEsQ0FBQyxJQUFJO1FBQ3hCLFFBQVEsR0FBRyxJQUFJLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtRQUNoQyxVQUFVLEdBQUcsU0FBUyxDQUFDLE1BQU07UUFDN0IsVUFBVSxHQUFHLFNBQVMsQ0FBQyxTQUFTO1FBQ2hDLGdCQUFnQixDQUFDLENBQUMsTUFBTSxDQUFDLFVBQVUsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUM7QUFDbEYsQ0FBQztBQUVELE1BQU0sS0FBSyxHQUFHLEdBQUcsRUFBRSxHQUFHLElBQUksQ0FBQztJQUFDLE9BQVEsTUFBYyxDQUFDLFVBQVUsRUFBRTtBQUFDLENBQUM7QUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDO0lBQUMsT0FBTyxJQUFJLENBQUMsR0FBRyxFQUFFLENBQUMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQyxNQUFNLEVBQUUsQ0FBQyxRQUFRLENBQUMsRUFBRSxDQUFDLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQztBQUFDLENBQUMsQ0FBQyxDQUFDO0FBQ3RKLE1BQU0sV0FBVyxHQUFHLEdBQVcsRUFBRSxHQUFHLElBQUksQ0FBQztJQUFDLE1BQU0sQ0FBQyxHQUFRLHFEQUFjLENBQUMsV0FBVyxFQUFFLENBQUMsY0FBYyxFQUFFLENBQUM7SUFBQyxPQUFPLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxLQUFLLENBQUMsSUFBSSxFQUFFO0FBQUMsQ0FBQztBQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7SUFBQyxPQUFPLEVBQUU7QUFBQyxDQUFDLENBQUMsQ0FBQztBQUUvSixnR0FBZ0c7QUFDekYsU0FBUyxZQUFZLENBQUUsR0FBVyxFQUFFLEdBQVk7SUFDckQsSUFBSSxDQUFDLEdBQUcsUUFBUSxDQUFDLGNBQWMsQ0FBQyxhQUFhLENBQUM7SUFDOUMsSUFBSSxDQUFDLENBQUMsRUFBRSxDQUFDO1FBQUMsQ0FBQyxHQUFHLFFBQVEsQ0FBQyxhQUFhLENBQUMsS0FBSyxDQUFDLENBQUM7UUFBQyxDQUFDLENBQUMsRUFBRSxHQUFHLGFBQWEsQ0FBQztRQUFDLENBQUMsQ0FBQyxTQUFTLEdBQUcsUUFBUSxDQUFDO1FBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxDQUFDO0lBQUMsQ0FBQztJQUN6SCxNQUFNLEdBQUcsR0FBRyxPQUFPLENBQUMsR0FBRyxDQUFDO0lBQ3hCLE1BQU0sR0FBRyxHQUFHLEdBQUcsSUFBSSxvQkFBb0I7SUFDdkMsTUFBTSxRQUFRLEdBQUcsS0FBSyxFQUFFLEVBQUcsMkVBQTJFO0lBQ3RHLElBQUksSUFBSSxHQUF1QixTQUFTO0lBQ3hDLElBQUksSUFBSSxHQUFHLEtBQUs7SUFDaEIsQ0FBQyxDQUFDLFNBQVMsR0FBRzs7Ozs7b0JBS0ksR0FBRyxDQUFDLEdBQUcsQ0FBQzs7O29LQUd3STtJQUNsSyxDQUFDLENBQUMsS0FBSyxDQUFDLE9BQU8sR0FBRyxNQUFNO0lBQ3hCLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBUyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsYUFBYSxDQUFDLENBQUMsQ0FBZ0I7SUFDMUQsTUFBTSxJQUFJLEdBQUcsQ0FBQyxDQUFDLGFBQWEsQ0FBd0I7SUFDcEQsTUFBTSxJQUFJLEdBQUcsQ0FBQyxDQUFDLGFBQWEsQ0FBc0I7SUFDbEQsTUFBTSxJQUFJLEdBQUcsQ0FBQyxDQUFDLGFBQWEsQ0FBQztJQUM3QixNQUFNLE9BQU8sR0FBRyxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUMsWUFBWSxDQUFDLENBQUMsS0FBSyxDQUFDLE9BQU8sR0FBRyxNQUFNLEVBQUMsQ0FBQztJQUNoRSxNQUFNLElBQUksR0FBRyxHQUFHLEVBQUUsQ0FBQyxDQUFDLElBQUksS0FBSyxNQUFNLENBQUMsQ0FBQyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsV0FBVyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLElBQUksRUFBRSxJQUFJLGtCQUFrQixDQUFDLEdBQUcsTUFBTSxHQUFHLEdBQUc7SUFDeEgsTUFBTSxLQUFLLEdBQUcsR0FBRyxFQUFFLEdBQUcsQ0FBQyxDQUFDLEtBQUssQ0FBQyxPQUFPLEdBQUcsTUFBTSxFQUFDLENBQUM7SUFDaEQsQ0FBQyxDQUFDLGdCQUFnQixDQUFvQixhQUFhLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLEVBQUU7UUFDL0QsQ0FBQyxDQUFDLE9BQU8sR0FBRyxHQUFHLEVBQUU7WUFDZixJQUFJLElBQUk7Z0JBQUUsT0FBTTtZQUNoQixJQUFJLEdBQUcsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFRO1lBQ3pCLENBQUMsQ0FBQyxnQkFBZ0IsQ0FBQyxhQUFhLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsU0FBUyxDQUFDLE1BQU0sQ0FBQyxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDO1lBQ2pGLElBQUksQ0FBQyxXQUFXLEdBQUcsSUFBSSxLQUFLLE1BQU0sQ0FBQyxDQUFDLENBQUMseUNBQXlDLENBQUMsQ0FBQyxDQUFDLHlDQUF5QztZQUMxSCxDQUFDLENBQUMsYUFBYSxDQUFDLENBQUMsV0FBVyxHQUFHLElBQUksS0FBSyxNQUFNO2dCQUM1QyxDQUFDLENBQUMsOEZBQThGO2dCQUNoRyxDQUFDLENBQUMsZ0hBQWdIO1FBQ3RILENBQUM7SUFDSCxDQUFDLENBQUM7SUFDRixDQUFDLENBQUMsY0FBYyxDQUFDLENBQUMsT0FBTyxHQUFHLEtBQUs7SUFDakMsQ0FBQyxDQUFDLE9BQU8sR0FBRyxDQUFDLENBQUMsRUFBRSxHQUFHLElBQUksQ0FBQyxDQUFDLE1BQU0sS0FBSyxDQUFDO1FBQUUsS0FBSyxFQUFFLEVBQUMsQ0FBQztJQUNoRCxNQUFNLElBQUksR0FBRyxDQUFDLEdBQVcsRUFBRSxFQUFFO1FBQzNCLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1FBQUMsSUFBSSxDQUFDLFdBQVcsR0FBRyxXQUFXO1FBQ3JELElBQUksQ0FBQyxTQUFTLEdBQUcscUJBQXFCLEdBQUcsQ0FBQyxHQUFHLENBQUMscUVBQXFFLFNBQVMsR0FBRztRQUMvSCxPQUFPLEVBQUU7SUFDWCxDQUFDO0lBQ0QsSUFBSSxDQUFDLE9BQU8sR0FBRyxHQUFTLEVBQUU7UUFDeEIsSUFBSSxJQUFJLENBQUMsUUFBUSxJQUFJLElBQUk7WUFBRSxPQUFNO1FBQ2pDLElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLElBQUksRUFBRSxFQUFFLENBQUM7WUFBQyxJQUFJLENBQUMsU0FBUyxHQUFHLGlFQUFpRSxDQUFDO1lBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDO1lBQUMsT0FBTTtRQUFDLENBQUM7UUFDcEksSUFBSSxDQUFDLFNBQVMsQ0FBQyxNQUFNLEVBQUUsQ0FBQztZQUFDLElBQUksQ0FBQyxzQkFBc0IsQ0FBQyxDQUFDO1lBQUMsT0FBTTtRQUFDLENBQUM7UUFDL0QsTUFBTSxLQUFLLEdBQUcsV0FBVyxFQUFFO1FBQzNCLElBQUksQ0FBQyxLQUFLLEVBQUUsQ0FBQztZQUFDLElBQUksQ0FBQyxtREFBbUQsQ0FBQyxDQUFDO1lBQUMsT0FBTTtRQUFDLENBQUM7UUFDakYsSUFBSSxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUM7UUFBQyxJQUFJLENBQUMsU0FBUyxHQUFHLG9DQUFvQztRQUMzRSxNQUFNLElBQUksR0FBRyxDQUFDLEdBQUcsQ0FBQyxLQUFLLENBQUMsZUFBZSxDQUFDLElBQUksRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksRUFBRTtRQUN4RCxNQUFNLEdBQUcsR0FBRyxDQUFDLEdBQUcsQ0FBQyxLQUFLLENBQUMsbUJBQW1CLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxFQUFFO1FBQzNELE1BQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUM7WUFDMUIsTUFBTSxFQUFFLFVBQVU7WUFDbEIsZUFBZSxFQUFFLEtBQUssR0FBRyxRQUFRO1lBQ2pDLE9BQU8sRUFBRSxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxFQUFFLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUUsV0FBVyxFQUFFLEdBQUcsS0FBSyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsR0FBRyxFQUFFO1NBQzlHLENBQUM7UUFDRixNQUFNLEdBQUcsR0FBRyxJQUFJLGVBQWUsRUFBRTtRQUNqQyxNQUFNLENBQUMsR0FBRyxVQUFVLENBQUMsR0FBRyxFQUFFLEdBQUcsR0FBRyxDQUFDLEtBQUssRUFBRSxFQUFDLENBQUMsRUFBRSxLQUFLLENBQUM7UUFDbEQsSUFBSSxDQUFDO1lBQ0gsc0ZBQXNGO1lBQ3RGLE1BQU0sQ0FBQyxHQUFHLE1BQU0sS0FBSyxDQUFDLEdBQUcsRUFBRSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLE9BQU8sRUFBRSxFQUFFLGNBQWMsRUFBRSwwQkFBMEIsRUFBRSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsTUFBTSxFQUFFLENBQUM7WUFDakksTUFBTSxDQUFDLEdBQUcsTUFBTSxDQUFDLENBQUMsSUFBSSxFQUFFO1lBQ3hCLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQztnQkFDZCxJQUFJLEdBQUcsSUFBSTtnQkFDWCxJQUFJLENBQUMsV0FBVyxHQUFHLFFBQVE7Z0JBQzNCLElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSTtnQkFDcEIsSUFBSSxDQUFDLFNBQVMsR0FBRywrQ0FBK0M7Z0JBQ2hFLE9BQU07WUFDUixDQUFDO1lBQ0QsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxLQUFLLElBQUksQ0FBQyxDQUFDLEtBQUssQ0FBQyxPQUFPLENBQUMsSUFBSSxvQkFBb0IsQ0FBQztRQUNqRSxDQUFDO1FBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQztZQUNYLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsd0JBQXdCLENBQUMsQ0FBQyxDQUFDLDZCQUE2QixDQUFDO1FBQ3JGLENBQUM7Z0JBQVMsQ0FBQztZQUFDLFlBQVksQ0FBQyxDQUFDLENBQUM7UUFBQyxDQUFDO0lBQy9CLENBQUM7SUFDRCxDQUFDLENBQUMsYUFBYSxDQUFDLENBQUMsT0FBTyxHQUFHLEdBQVMsRUFBRTtRQUNwQyxJQUFJLENBQUM7WUFDSCxNQUFNLFNBQVMsQ0FBQyxTQUFTLENBQUMsU0FBUyxDQUFDLElBQUksRUFBRSxDQUFDO1lBQzNDLElBQUksQ0FBQyxTQUFTLEdBQUcsNENBQTRDLEdBQUcsU0FBUyxHQUFHLEdBQUc7UUFDakYsQ0FBQztRQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7WUFDWCxNQUFNLEdBQUcsR0FBRyxDQUFDLENBQUMsWUFBWSxDQUFDLENBQUM7WUFBQyxHQUFHLENBQUMsV0FBVyxHQUFHLElBQUksRUFBRTtZQUNyRCxNQUFNLENBQUMsR0FBRyxRQUFRLENBQUMsV0FBVyxFQUFFLENBQUM7WUFBQyxDQUFDLENBQUMsa0JBQWtCLENBQUMsR0FBRyxDQUFDO1lBQzNELE1BQU0sR0FBRyxHQUFHLFlBQVksRUFBRSxDQUFDO1lBQUMsR0FBRyxDQUFDLGVBQWUsRUFBRSxDQUFDO1lBQUMsR0FBRyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUM7WUFDbEUsSUFBSSxDQUFDLFNBQVMsR0FBRyxtRkFBbUYsR0FBRyxTQUFTLEdBQUcsR0FBRztRQUN4SCxDQUFDO0lBQ0gsQ0FBQztJQUNELENBQUMsQ0FBQyxhQUFhLENBQUMsQ0FBQyxPQUFPLEdBQUcsR0FBRyxFQUFFO1FBQzlCLE1BQU0sSUFBSSxHQUFHLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxlQUFlLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxFQUFFO1FBQ3hELE1BQU0sSUFBSSxHQUFHLFlBQVksR0FBRyxDQUFDLElBQUksS0FBSyxNQUFNLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsU0FBUyxDQUFDLEdBQUcsQ0FBQyxJQUFJLElBQUksSUFBSSxLQUFLLEdBQUcsQ0FBQyxDQUFDLENBQUMsSUFBSSxHQUFHLElBQUksR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQztRQUNwSCxtR0FBbUc7UUFDbkcsTUFBTSxDQUFDLEdBQUcsUUFBUSxDQUFDLGFBQWEsQ0FBQyxHQUFHLENBQUM7UUFDckMsQ0FBQyxDQUFDLElBQUksR0FBRyxTQUFTLEdBQUcsU0FBUyxHQUFHLFdBQVcsR0FBRyxrQkFBa0IsQ0FBQyxJQUFJLENBQUMsR0FBRyxRQUFRLEdBQUcsa0JBQWtCLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDL0csUUFBUSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFBQyxDQUFDLENBQUMsS0FBSyxFQUFFLENBQUM7UUFBQyxDQUFDLENBQUMsTUFBTSxFQUFFO1FBQ25ELElBQUksQ0FBQyxTQUFTLEdBQUcsNEdBQTRHO0lBQy9ILENBQUM7SUFDRCxVQUFVLENBQUMsR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxFQUFFLEVBQUUsQ0FBQztBQUNwQyxDQUFDOzs7Ozs7Ozs7Ozs7Ozs7OztBQ3BMRDs7Ozs7Ozs7Ozs7Ozs7R0FjRztBQUMyQztBQUU5QyxNQUFNLElBQUksR0FBRyxxS0FBcUs7QUFDbEwsTUFBTSxNQUFNLEdBQUcsQ0FBQyxFQUFHLHFEQUFxRDtBQUN4RSxNQUFNLEtBQUssR0FBRyxhQUFhO0FBRTNCLE1BQU0sTUFBTSxHQUFHLENBQUMsRUFBZSxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsY0FBYyxFQUFFLENBQUMsTUFBTSxLQUFLLENBQUM7QUFFcEUsTUFBTSxRQUFRLEdBQUcsSUFBSSxPQUFPLEVBQTZCO0FBRXpELFNBQVMsS0FBSztJQUNaLE1BQU0sSUFBSSxHQUF3QixFQUFFO0lBQ3BDLFFBQVEsQ0FBQyxnQkFBZ0IsQ0FBb0IsUUFBUSxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxFQUFFO1FBQ2pFLElBQUksQ0FBQyxDQUFDLE9BQU8sQ0FBQyx5QkFBeUIsQ0FBQztZQUFFLE9BQU0sQ0FBRyxtQkFBbUI7UUFDdEUsTUFBTSxNQUFNLEdBQUcsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxNQUFNO1FBQy9CLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQztZQUNmLFFBQVEsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDO1lBQ2xCLElBQUksTUFBTSxFQUFFLENBQUM7Z0JBQUMsT0FBTyxDQUFDLENBQUMsT0FBTyxDQUFDLE1BQU0sQ0FBQztnQkFBQyxDQUFDLENBQUMsWUFBWSxDQUFDLEtBQUssRUFBRSxNQUFNLENBQUM7WUFBQyxDQUFDO1lBQ3RFLE9BQU07UUFDUixDQUFDO1FBQ0QsTUFBTSxHQUFHLEdBQUcsQ0FBQyxDQUFDLFlBQVksQ0FBQyxLQUFLLENBQUMsSUFBSSxFQUFFO1FBQ3ZDLElBQUksTUFBTSxJQUFJLENBQUMsR0FBRyxJQUFJLEdBQUcsS0FBSyxLQUFLLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUM7WUFBRSxPQUFNO1FBQzdELElBQUksQ0FBQyxRQUFRLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQztZQUFFLFFBQVEsQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQyxHQUFHLEVBQUUsQ0FBQztRQUNqRCxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQztJQUNkLENBQUMsQ0FBQztJQUNGLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxRQUFRLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLFFBQVEsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxFQUFFO1FBQy9FLENBQUMsQ0FBQyxPQUFPLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBQyxZQUFZLENBQUMsS0FBSyxDQUFDLElBQUksRUFBRTtRQUM5QyxDQUFDLENBQUMsWUFBWSxDQUFDLEtBQUssRUFBRSxLQUFLLENBQUM7SUFDOUIsQ0FBQyxDQUFDO0FBQ0osQ0FBQztBQUVNLE1BQU0sYUFBYSxHQUFHLEdBQUcsRUFBRTtJQUNoQyw0Q0FBSyxDQUFDLFNBQVMsQ0FBQyxHQUFHLEVBQUU7UUFDbkIsSUFBSSxJQUFJLEdBQUcsRUFBRTtRQUNiLE1BQU0sTUFBTSxHQUFVLEVBQUU7UUFDeEIsTUFBTSxRQUFRLEdBQUcsR0FBRyxFQUFFOztZQUNwQixNQUFNLEVBQUUsR0FBRyxhQUFDLHNEQUFXLEVBQUUsQ0FBQyxRQUFRLEVBQVUsMENBQUUsY0FBYywwQ0FBRSxhQUFhLEtBQUksRUFBRTtZQUNqRixJQUFJLEVBQUUsS0FBSyxJQUFJO2dCQUFFLE9BQU07WUFDdkIsSUFBSSxHQUFHLEVBQUU7WUFDVCx5RkFBeUY7WUFDekYsTUFBTSxDQUFDLE9BQU8sQ0FBQyxZQUFZLENBQUMsQ0FBQztZQUFDLE1BQU0sQ0FBQyxNQUFNLEdBQUcsQ0FBQztZQUMvQyxLQUFLLEVBQUUsQ0FBQztZQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLEtBQUssRUFBRSxHQUFHLENBQUMsRUFBRSxVQUFVLENBQUMsS0FBSyxFQUFFLElBQUksQ0FBQyxDQUFDO1FBQ3ZFLENBQUM7UUFDRCxxRkFBcUY7UUFDckYsSUFBSSxHQUFRO1FBQ1osTUFBTSxLQUFLLEdBQUcsR0FBRyxFQUFFLEdBQUcsWUFBWSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLFVBQVUsQ0FBQyxLQUFLLEVBQUUsR0FBRyxDQUFDLEVBQUMsQ0FBQztRQUN2RSxNQUFNLEtBQUssR0FBRyxzREFBVyxFQUFFLENBQUMsU0FBUyxDQUFDLFFBQVEsQ0FBQztRQUMvQyxRQUFRLENBQUMsZ0JBQWdCLENBQUMsT0FBTyxFQUFFLEtBQUssRUFBRSxJQUFJLENBQUM7UUFDL0MsUUFBUSxFQUFFO1FBQ1YsT0FBTyxHQUFHLEVBQUUsR0FBRyxLQUFLLEVBQUUsQ0FBQyxDQUFDLFFBQVEsQ0FBQyxtQkFBbUIsQ0FBQyxPQUFPLEVBQUUsS0FBSyxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUMsWUFBWSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxZQUFZLENBQUMsRUFBQyxDQUFDO0lBQy9ILENBQUMsRUFBRSxFQUFFLENBQUM7SUFDTixPQUFPLElBQUk7QUFDYixDQUFDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDbkVEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBeUJHO0FBQzJEO0FBQ007QUFFN0QsTUFBTSxRQUFRLEdBQUc7Ozs7Ozs7Ozs7OztDQVl2QjtBQUVELE1BQU0sT0FBTyxHQUFHLENBQUMsR0FBRyxJQUFJLEdBQUcsSUFBSSxFQUFRLHNFQUFzRTtBQUM3RyxNQUFNLGFBQWEsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLElBQUksRUFBRyw4REFBOEQ7QUFDckcsTUFBTSxRQUFRLEdBQUcsQ0FBQyxHQUFHLEVBQUUsR0FBRyxJQUFJLEVBQVMsK0RBQStEO0FBRXRHLHVGQUF1RjtBQUN2RixNQUFNLFFBQVEsR0FBNkIsRUFBRTtBQUM3QyxNQUFNLFdBQVcsR0FBRyxDQUFDLENBQU0sRUFBVSxFQUFFLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxZQUFZLElBQUksQ0FBQyxDQUFDLEtBQUssSUFBSSxFQUFFLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLENBQUM7QUFFMUY7Ozs7R0FJRztBQUNJLFNBQVMsWUFBWTs7SUFDMUIsTUFBTSxJQUFJLEdBQUcsRUFBRSxJQUFJLEVBQUUsRUFBRSxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsT0FBTyxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsQ0FBQyxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUU7SUFDMUUsSUFBSSxDQUFDO1FBQ0gsTUFBTSxDQUFDLEdBQVEscURBQWMsQ0FBQyxXQUFXLEVBQUUsQ0FBQyxjQUFjLEVBQUU7UUFDNUQsSUFBSSxDQUFDLENBQUM7WUFBRSxPQUFPLElBQUk7UUFDbkIsTUFBTSxDQUFDLEdBQVEsTUFBQyxzREFBVyxFQUFFLENBQUMsUUFBUSxFQUFVLDBDQUFFLElBQUk7UUFDdEQsTUFBTSxJQUFJLEdBQUcsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsS0FBSyxDQUFDLENBQUMsUUFBUSxJQUFJLENBQUMsQ0FBQyxDQUFDLFFBQVEsSUFBSSxDQUFDLENBQUMsUUFBUSxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsUUFBUSxJQUFJLEVBQUU7UUFDL0YsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFNLEVBQVUsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxPQUFPLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQztRQUNsRSxNQUFNLEVBQUUsR0FBRyxXQUFXLENBQUMsQ0FBQyxDQUFDO1FBQ3pCLElBQUksQ0FBQyxDQUFDLFVBQVUsRUFBRSxDQUFDO1lBQ2pCLE1BQU0sSUFBSSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsbUJBQW1CLENBQUM7WUFDckMsSUFBSSxJQUFJLEVBQUUsQ0FBQztnQkFDVCxNQUFNLEdBQUcsR0FBRyxRQUFRLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDO2dCQUNqRCxPQUFPLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxJQUFJLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxPQUFPLEVBQUUsR0FBRyxJQUFJLElBQUksQ0FBQyxHQUFHLEVBQUUsRUFBRSxNQUFNLEVBQUUsR0FBRyxHQUFHLE9BQU8sRUFBRSxHQUFHLEVBQUUsR0FBRyxHQUFHLEVBQUUsRUFBRTtZQUN6RyxDQUFDO1lBQ0QsaUdBQWlHO1lBQ2pHLE1BQU0sSUFBSSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsWUFBWSxDQUFDO1lBQzlCLE9BQU8sRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxPQUFPLEVBQUUsQ0FBQyxDQUFDLElBQUksSUFBSSxJQUFJLEdBQUcsUUFBUSxJQUFJLElBQUksQ0FBQyxHQUFHLEVBQUUsRUFBRSxNQUFNLEVBQUUsQ0FBQyxFQUFFLEdBQUcsRUFBRSxHQUFHLEdBQUcsRUFBRSxFQUFFO1FBQzFHLENBQUM7UUFDRCxNQUFNLElBQUksR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLFlBQVksQ0FBQztRQUM5QixJQUFJLENBQUMsSUFBSTtZQUFFLHVDQUFZLElBQUksS0FBRSxJQUFJLElBQUU7UUFDbkMsTUFBTSxHQUFHLEdBQUcsUUFBUSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQztRQUNqRCxPQUFPLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxJQUFJLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxPQUFPLEVBQUUsR0FBRyxJQUFJLElBQUksQ0FBQyxHQUFHLEVBQUUsRUFBRSxNQUFNLEVBQUUsR0FBRyxHQUFHLGFBQWEsRUFBRSxHQUFHLEVBQUUsR0FBRyxHQUFHLEVBQUUsRUFBRTtJQUMvRyxDQUFDO0lBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQztRQUFDLE9BQU8sSUFBSTtJQUFDLENBQUM7QUFDN0IsQ0FBQztBQUNELE1BQU0sSUFBSSxHQUFHLENBQUMsQ0FBTyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsa0JBQWtCLENBQUMsRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLFNBQVMsRUFBRSxNQUFNLEVBQUUsU0FBUyxFQUFFLENBQUM7QUFDMUYsU0FBUyxXQUFXLENBQUUsR0FBdUI7SUFDM0MsSUFBSSxHQUFHLEVBQUUsQ0FBQztRQUFDLEdBQUcsQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDO1FBQUMsR0FBRyxDQUFDLFdBQVcsR0FBRyxrQkFBa0I7SUFBQyxDQUFDO0lBQ3RFLHdFQUF3RTtJQUN4RSxPQUFPLE9BQU8sQ0FBQyxPQUFPLENBQUMscURBQWMsQ0FBQyxXQUFXLEVBQUUsQ0FBQyxNQUFNLENBQUMsRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLE9BQU8sRUFBRSxNQUFNLENBQUMsUUFBUSxDQUFDLElBQUksRUFBUyxDQUFDLENBQUM7U0FDaEgsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLElBQUksR0FBRyxFQUFFLENBQUM7UUFBQyxHQUFHLENBQUMsUUFBUSxHQUFHLEtBQUssQ0FBQztRQUFDLEdBQUcsQ0FBQyxXQUFXLEdBQUcsZUFBZTtJQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7QUFDMUYsQ0FBQztBQUVELE1BQU0sUUFBUSxHQUFHLENBQUMsQ0FBUyxFQUFPLEVBQUUsR0FBRyxJQUFJLENBQUM7SUFBQyxPQUFPLElBQUksQ0FBQyxLQUFLLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsSUFBSSxNQUFNLENBQUM7QUFBQyxDQUFDO0FBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQztJQUFDLE9BQU8sSUFBSTtBQUFDLENBQUMsQ0FBQyxDQUFDO0FBRS9ILFNBQVMsT0FBTztJQUNkLE1BQU0sRUFBRSxHQUFHLFlBQVksRUFBRTtJQUN6QixNQUFNLEVBQUUsR0FBRyxRQUFRLENBQUMsbUJBQW1CLENBQUM7SUFDeEMsTUFBTSxNQUFNLEdBQUcsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyx5RUFBeUU7UUFDakcsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLDJDQUEyQyxHQUFHLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyw2RkFBNkY7WUFDakssQ0FBQyxDQUFDLHlCQUF5QixHQUFHLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQyxLQUFLLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxPQUFPLEVBQUUsR0FBRyxJQUFJLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLElBQUksR0FBRyxJQUFJLENBQUMsQ0FBQyxDQUFDLFVBQVUsSUFBSSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLFNBQVM7SUFDM0osT0FBTyxNQUFNLEdBQUcsTUFBTSxHQUFHLFNBQVMsRUFBRSxJQUFJLEVBQUUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLG9CQUFvQixHQUFHLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLGdCQUFnQixTQUFTO0FBQ3RILENBQUM7QUFDRCxNQUFNLEdBQUcsR0FBRyxDQUFDLENBQVMsRUFBRSxFQUFFLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxVQUFVLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsR0FBRyxFQUFFLE9BQU8sRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEdBQUcsRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsT0FBTyxFQUFVLENBQUMsQ0FBQyxDQUFDLEVBQUM7QUFFbEosU0FBUyxRQUFRLENBQUUsTUFBbUI7SUFDcEMsc0dBQXNHO0lBQ3RHLE1BQU0sR0FBRyxHQUFHLE1BQU0sQ0FBQyxhQUFhLENBQUMsdUJBQXVCLENBQWdCO0lBQ3hFLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsYUFBYSxDQUFDLGdCQUFnQixDQUFDO1FBQUUsT0FBTTtJQUN4RCxJQUFJLENBQUMsR0FBRyxHQUFHLENBQUMsYUFBYSxDQUFDLFVBQVUsQ0FBZ0I7SUFDcEQsSUFBSSxDQUFDLENBQUMsRUFBRSxDQUFDO1FBQ1AsQ0FBQyxHQUFHLFFBQVEsQ0FBQyxhQUFhLENBQUMsS0FBSyxDQUFDLENBQUM7UUFBQyxDQUFDLENBQUMsU0FBUyxHQUFHLFNBQVMsQ0FBQztRQUFDLEdBQUcsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDO1FBQzFFLENBQUMsQ0FBQyxnQkFBZ0IsQ0FBQyxPQUFPLEVBQUUsQ0FBQyxDQUFDLEVBQUUsR0FBRyxNQUFNLENBQUMsR0FBSSxDQUFDLENBQUMsTUFBc0IsQ0FBQyxPQUFPLENBQUMsbUJBQW1CLENBQXNCLENBQUMsQ0FBQyxJQUFJLENBQUM7WUFBRSxXQUFXLENBQUMsQ0FBQyxDQUFDLEVBQUMsQ0FBQyxDQUFDO0lBQ3BKLENBQUM7SUFDRCxpRkFBaUY7SUFDakYsSUFBSSxDQUFDLEdBQUcsQ0FBQyxhQUFhLENBQUMsY0FBYyxDQUFDLEVBQUUsQ0FBQztRQUN2QyxNQUFNLENBQUMsR0FBRyxRQUFRLENBQUMsYUFBYSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQUMsQ0FBQyxDQUFDLElBQUksR0FBRyxRQUFRLENBQUM7UUFBQyxDQUFDLENBQUMsU0FBUyxHQUFHLGFBQWE7UUFDMUYsQ0FBQyxDQUFDLFNBQVMsR0FBRyxnREFBZ0Q7UUFDOUQsQ0FBQyxDQUFDLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUMsRUFBRSxHQUFHLENBQUMsQ0FBQyxjQUFjLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxlQUFlLEVBQUUsQ0FBQyxDQUFDLHVEQUFZLENBQUMsWUFBWSxFQUFFLENBQUMsSUFBSSxFQUFFLFdBQVcsQ0FBQyxFQUFDLENBQUMsQ0FBQztRQUM3SCxDQUFDLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQztJQUNaLENBQUM7SUFDRCwwR0FBMEc7SUFDMUcsTUFBTSxJQUFJLEdBQUcsT0FBTyxFQUFFO0lBQ3RCLElBQUksQ0FBQyxDQUFDLE9BQU8sQ0FBQyxJQUFJLEtBQUssSUFBSSxFQUFFLENBQUM7UUFBQyxDQUFDLENBQUMsT0FBTyxDQUFDLElBQUksR0FBRyxJQUFJLENBQUM7UUFBQyxDQUFDLENBQUMsU0FBUyxHQUFHLElBQUk7SUFBQyxDQUFDO0FBQzVFLENBQUM7QUFFRCx1SEFBdUg7QUFDdkgsTUFBTSxTQUFTLEdBQUcsa0JBQWtCO0FBQ3BDLE1BQU0sU0FBUyxHQUFHLEdBQVcsRUFBRSxHQUFHLElBQUksQ0FBQztJQUFDLE9BQU8sY0FBYyxDQUFDLE9BQU8sQ0FBQyxTQUFTLENBQUMsSUFBSSxFQUFFO0FBQUMsQ0FBQztBQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7SUFBQyxPQUFPLEVBQUU7QUFBQyxDQUFDLENBQUMsQ0FBQztBQUNsSCxNQUFNLFVBQVUsR0FBRyxDQUFDLENBQVMsRUFBRSxFQUFFLEdBQUcsSUFBSSxDQUFDO0lBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxTQUFTLEVBQUUsQ0FBQyxDQUFDO0FBQUMsQ0FBQztBQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBQyxDQUFDLENBQUM7QUFFL0Ysb0pBQW9KO0FBQ3BKLE1BQU0sYUFBYSxHQUFHLEdBQUcsRUFBRTtJQUN6QixNQUFNLENBQUMsRUFBRSxJQUFJLENBQUMsR0FBRyw0Q0FBSyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUM7SUFDbEMsTUFBTSxDQUFDLE1BQU0sRUFBRSxTQUFTLENBQUMsR0FBRyw0Q0FBSyxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUM7SUFDckQsTUFBTSxDQUFDLElBQUksRUFBRSxPQUFPLENBQUMsR0FBRyw0Q0FBSyxDQUFDLFFBQVEsQ0FBQyxLQUFLLENBQUM7SUFDN0MsNENBQUssQ0FBQyxTQUFTLENBQUMsR0FBRyxFQUFFO1FBQ25CLE1BQU0sQ0FBQyxHQUFHLFdBQVcsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsS0FBSyxDQUFDO1FBQ3BELE1BQU0sRUFBRSxHQUFHLEdBQUcsRUFBRSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDakMsTUFBTSxDQUFDLGdCQUFnQixDQUFDLFFBQVEsRUFBRSxFQUFFLENBQUMsQ0FBQztRQUFDLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxPQUFPLEVBQUUsRUFBRSxDQUFDO1FBQzNFLE9BQU8sR0FBRyxFQUFFLEdBQUcsYUFBYSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLG1CQUFtQixDQUFDLFFBQVEsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxtQkFBbUIsQ0FBQyxPQUFPLEVBQUUsRUFBRSxDQUFDLEVBQUMsQ0FBQztJQUN0SCxDQUFDLEVBQUUsRUFBRSxDQUFDO0lBQ04sTUFBTSxFQUFFLEdBQUcsWUFBWSxFQUFFO0lBQ3pCLElBQUksQ0FBQyxFQUFFLENBQUMsSUFBSSxJQUFJLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxNQUFNO1FBQUUsT0FBTyxJQUFJO0lBQ3pELElBQUksQ0FBQyxFQUFFLENBQUMsT0FBTyxJQUFJLENBQUMsQ0FBQyxFQUFFLENBQUMsS0FBSyxJQUFJLEVBQUUsQ0FBQyxNQUFNLElBQUksSUFBSSxDQUFDLEdBQUcsRUFBRSxJQUFJLEVBQUUsQ0FBQyxNQUFNLENBQUM7UUFBRSxPQUFPLElBQUk7SUFDbkYsTUFBTSxHQUFHLEdBQUcsQ0FBQyxFQUFFLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxHQUFHO0lBQzdDLElBQUksTUFBTSxLQUFLLEdBQUc7UUFBRSxPQUFPLElBQUk7SUFDL0IsT0FBTyxDQUNMLDBFQUFLLFNBQVMsRUFBQyxVQUFVLEVBQUMsSUFBSSxFQUFDLE9BQU8sYUFDcEMsMEVBQU0sU0FBUyxFQUFFLEVBQUUsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsRUFBRSxZQUFHLEVBQUUsQ0FBQyxPQUFPO29CQUNuRCxDQUFDLENBQUMsK0dBQStHO29CQUNqSCxDQUFDLENBQUMsbUNBQW1DLElBQUksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLGlEQUFpRCxHQUFRLEVBQzlHLDRFQUFRLElBQUksRUFBQyxRQUFRLEVBQUMsUUFBUSxFQUFFLElBQUksRUFBRSxPQUFPLEVBQUUsR0FBRyxFQUFFLEdBQUcsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsV0FBVyxFQUFFLENBQUMsSUFBSSxDQUFDLEdBQUcsRUFBRSxDQUFDLE9BQU8sQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFDLENBQUMsWUFBRyxJQUFJLENBQUMsQ0FBQyxDQUFDLGtCQUFrQixDQUFDLENBQUMsQ0FBQyxlQUFlLEdBQVUsRUFDeEssNEVBQVEsSUFBSSxFQUFDLFFBQVEsRUFBQyxTQUFTLEVBQUMsR0FBRyxFQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsR0FBRyxVQUFVLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxTQUFTLENBQUMsR0FBRyxDQUFDLEVBQUMsQ0FBQyxzQkFBZ0IsSUFDbEcsQ0FDUDtBQUNILENBQUM7QUFFRCxxRkFBcUY7QUFDckYsU0FBUyxTQUFTOztJQUNoQixNQUFNLEVBQUUsR0FBUSxzREFBVyxFQUFFLENBQUMsUUFBUSxFQUFFO0lBQ3hDLE1BQU0sRUFBRSxHQUFHLFFBQUUsYUFBRixFQUFFLHVCQUFGLEVBQUUsQ0FBRSxjQUFjLDBDQUFFLGFBQWE7SUFDNUMsTUFBTSxLQUFLLEdBQUcsRUFBRSxLQUFJLG9CQUFFLGFBQUYsRUFBRSx1QkFBRixFQUFFLENBQUUsU0FBUywwQ0FBRSxLQUFLLDBDQUFHLEVBQUUsQ0FBQywwQ0FBRSxLQUFLO0lBQ3JELE1BQU0sR0FBRyxHQUFHLGVBQUUsYUFBRixFQUFFLHVCQUFGLEVBQUUsQ0FBRSxTQUFTLDBDQUFFLFVBQVUsMENBQUUsS0FBSyxLQUFJLEVBQUU7SUFDbEQsT0FBTyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLEdBQUcsS0FBSyxLQUFLLENBQUMsQ0FBQyxDQUFDLEdBQUcsS0FBSyxNQUFNLEdBQUcsRUFBRSxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRTtBQUMxRSxDQUFDO0FBRUQsSUFBSSxXQUFXLEdBQUcsRUFBRTtBQUViLE1BQU0sVUFBVSxHQUFHLENBQUMsS0FBK0IsRUFBRSxFQUFFO0lBQzVELFdBQVcsR0FBRyxLQUFLLENBQUMsV0FBVyxJQUFJLEVBQUU7SUFDckMsNENBQUssQ0FBQyxTQUFTLENBQUMsR0FBRyxFQUFFO1FBQ25CLHNEQUFXLEVBQUU7UUFDYixNQUFNLElBQUksR0FBRyxHQUFHLEVBQUUsQ0FBQyxRQUFRLENBQUMsZ0JBQWdCLENBQWMsY0FBYyxDQUFDLENBQUMsT0FBTyxDQUFDLFFBQVEsQ0FBQztRQUMzRixNQUFNLEVBQUUsR0FBRyxJQUFJLGdCQUFnQixDQUFDLElBQUksQ0FBQztRQUNyQyxFQUFFLENBQUMsT0FBTyxDQUFDLFFBQVEsQ0FBQyxJQUFJLEVBQUUsRUFBRSxTQUFTLEVBQUUsSUFBSSxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsQ0FBQztRQUM3RCxJQUFJLEVBQUU7UUFDTixpSEFBaUg7UUFDakgsTUFBTSxRQUFRLEdBQUcsR0FBRyxFQUFFLEdBQUcsTUFBTSxDQUFDLEdBQUcsU0FBUyxFQUFFLENBQUMsQ0FBQyxJQUFJLENBQUMsSUFBSSxRQUFRLENBQUMsS0FBSyxLQUFLLENBQUM7WUFBRSxRQUFRLENBQUMsS0FBSyxHQUFHLENBQUMsRUFBQyxDQUFDO1FBQ25HLFFBQVEsRUFBRTtRQUNWLE1BQU0sS0FBSyxHQUFHLHNEQUFXLEVBQUUsQ0FBQyxTQUFTLENBQUMsUUFBUSxDQUFDO1FBQy9DLE9BQU8sR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDLFVBQVUsRUFBRSxDQUFDLENBQUMsS0FBSyxFQUFFLEVBQUMsQ0FBQztJQUMzQyxDQUFDLEVBQUUsRUFBRSxDQUFDO0lBQ04sT0FBTyxpRUFBQyw0Q0FBSyxDQUFDLFFBQVEsZUFBQyxxRkFBUSxRQUFRLEdBQUcsbURBQVksR0FBUyxrRUFBQyxhQUFhLEtBQUcsSUFBaUI7QUFDbkcsQ0FBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ3BMRDs7Ozs7Ozs7Ozs7Ozs7R0FjRztBQUMyRDtBQUU5RCxNQUFNLE9BQU8sR0FBRywwQ0FBMEM7QUFDMUQsTUFBTSxTQUFTLEdBQUcsSUFBSSxFQUFHLHNFQUFzRTtBQUUvRixNQUFNLEdBQUcsR0FBRzs7Ozs7Ozs7Ozs7O0NBWVg7QUFFRCxNQUFNLElBQUksR0FBRyxHQUFZLEVBQUU7SUFDekIsSUFBSSxDQUFDO1FBQUMsSUFBSSxZQUFZLENBQUMsT0FBTyxDQUFDLGlCQUFpQixDQUFDLEtBQUssR0FBRztZQUFFLE9BQU8sSUFBSTtJQUFDLENBQUM7SUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUM7SUFDckYsTUFBTSxFQUFFLEdBQUksTUFBYyxDQUFDLFVBQVU7SUFDckMsT0FBTyxDQUFDLENBQUMsQ0FBQyxFQUFFLElBQUksRUFBRSxDQUFDLFdBQVcsQ0FBQztBQUNqQyxDQUFDO0FBQ0QsTUFBTSxRQUFRLEdBQUcsR0FBWSxFQUFFOztJQUM3QixJQUFJLENBQUM7UUFBQyxJQUFJLHFEQUFjLENBQUMsV0FBVyxFQUFFLENBQUMsY0FBYyxFQUFFO1lBQUUsT0FBTyxJQUFJO0lBQUMsQ0FBQztJQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBQztJQUNuRixPQUFPLENBQUMsQ0FBQyxhQUFDLHNEQUFXLEVBQUUsQ0FBQyxRQUFRLEVBQVUsMENBQUUsSUFBSSwwQ0FBRSxRQUFRO0FBQzVELENBQUM7QUFFTSxNQUFNLFVBQVUsR0FBRyxHQUFHLEVBQUU7SUFDN0IsTUFBTSxDQUFDLElBQUksRUFBRSxPQUFPLENBQUMsR0FBRyw0Q0FBSyxDQUFDLFFBQVEsQ0FBQyxLQUFLLENBQUM7SUFDN0MsTUFBTSxDQUFDLElBQUksRUFBRSxPQUFPLENBQUMsR0FBRyw0Q0FBSyxDQUFDLFFBQVEsQ0FBQyxLQUFLLENBQUM7SUFDN0MsTUFBTSxDQUFDLEdBQUcsRUFBRSxNQUFNLENBQUMsR0FBRyw0Q0FBSyxDQUFDLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFFeEMsNENBQUssQ0FBQyxTQUFTLENBQUMsR0FBRyxFQUFFO1FBQ25CLElBQUksSUFBSSxFQUFFO1lBQUUsT0FBTTtRQUNsQixNQUFNLEtBQUssR0FBRyxHQUFHLEVBQUUsQ0FBQyxPQUFPLENBQUMsU0FBUyxDQUFDLE1BQU0sSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDO1FBQzVELE1BQU0sQ0FBQyxHQUFHLFVBQVUsQ0FBQyxLQUFLLEVBQUUsU0FBUyxDQUFDO1FBQ3RDLE1BQU0sS0FBSyxHQUFHLHNEQUFXLEVBQUUsQ0FBQyxTQUFTLENBQUMsR0FBRyxFQUFFLEdBQUcsSUFBSSxRQUFRLEVBQUU7WUFBRSxPQUFPLENBQUMsS0FBSyxDQUFDLEVBQUMsQ0FBQyxDQUFDO1FBQy9FLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxRQUFRLEVBQUUsS0FBSyxDQUFDO1FBQ3hDLE9BQU8sR0FBRyxFQUFFLEdBQUcsWUFBWSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsS0FBSyxFQUFFLENBQUMsQ0FBQyxNQUFNLENBQUMsbUJBQW1CLENBQUMsUUFBUSxFQUFFLEtBQUssQ0FBQyxFQUFDLENBQUM7SUFDeEYsQ0FBQyxFQUFFLEVBQUUsQ0FBQztJQUVOLElBQUksQ0FBQyxJQUFJO1FBQUUsT0FBTyxJQUFJO0lBRXRCLE1BQU0sUUFBUSxHQUFHLEdBQUcsRUFBRTtRQUNwQixPQUFPLENBQUMsSUFBSSxDQUFDLENBQUM7UUFBQyxNQUFNLENBQUMsRUFBRSxDQUFDO1FBQ3pCLHdFQUF3RTtRQUN4RSxxREFBYyxDQUFDLFdBQVcsRUFBRSxDQUFDLE1BQU0sQ0FBQyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLE1BQU0sQ0FBQyxRQUFRLENBQUMsSUFBSSxFQUFFLENBQUM7YUFDakYsSUFBSSxDQUFDLEdBQUcsRUFBRSxHQUFHLE9BQU8sQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLFFBQVEsRUFBRSxDQUFDLEVBQUMsQ0FBQyxDQUFDO2FBQ3BELEtBQUssQ0FBQyxDQUFDLENBQU0sRUFBRSxFQUFFLEdBQUcsT0FBTyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLHVCQUF1QixHQUFHLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLElBQUksR0FBRyxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsR0FBRyxjQUFjLENBQUMsRUFBQyxDQUFDLENBQUM7SUFDdkksQ0FBQztJQUVELE9BQU8sQ0FDTCwwRUFBSyxTQUFTLEVBQUMsU0FBUyxFQUFDLElBQUksRUFBQyxRQUFRLGdCQUFZLDhCQUE4QixhQUM5RSxxRkFBUSxHQUFHLEdBQVMsRUFDcEIsMEVBQUssU0FBUyxFQUFDLGFBQWEsYUFDMUIsbUhBQXFDLEVBQ3JDLG9LQUFxRixFQUNyRiw2RUFBUSxTQUFTLEVBQUMsYUFBYSxFQUFDLFFBQVEsRUFBRSxJQUFJLEVBQUUsT0FBTyxFQUFFLFFBQVEsYUFDOUQsSUFBSSxJQUFJLDBFQUFNLFNBQVMsRUFBQyxjQUFjLEdBQUcsRUFBRSxJQUFJLENBQUMsQ0FBQyxDQUFDLGtCQUFrQixDQUFDLENBQUMsQ0FBQyxTQUFTLElBQzFFLEVBQ1IsR0FBRyxJQUFJLHlFQUFLLFNBQVMsRUFBQyxhQUFhLFlBQUUsR0FBRyxHQUFPLEVBQ2hELHdFQUFHLFNBQVMsRUFBQyxhQUFhLEVBQUMsSUFBSSxFQUFFLE9BQU8sa0RBQW1DLGlJQUFzRCxJQUFJLElBQ2pJLElBQ0YsQ0FDUDtBQUNILENBQUM7Ozs7Ozs7Ozs7OztBQ2xGRCx1RDs7Ozs7Ozs7Ozs7QUNBQSx3RTs7Ozs7O1VDQUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0M1QkE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQSxFOzs7OztXQ1BBLHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7OztXQ05BLDJCOzs7Ozs7Ozs7O0FDQUE7OztLQUdLO0FBQ0wscUJBQXVCLEdBQUcsTUFBTSxDQUFDLFVBQVUsQ0FBQyxPQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNKbkQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQXFCRztBQUN1RjtBQUNoRDtBQUNBO0FBQ007QUFXaEQsTUFBTSxhQUFhLEdBQUcsK0NBQStDO0FBRXJFLE1BQU0sR0FBRyxHQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztDQW9CWDtBQUVELE1BQU0sUUFBUSxHQUFHLENBQUMsQ0FBUyxFQUFPLEVBQUUsR0FBRyxJQUFJLENBQUM7SUFBQyxPQUFPLElBQUksQ0FBQyxLQUFLLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsSUFBSSxNQUFNLENBQUM7QUFBQyxDQUFDO0FBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQztJQUFDLE9BQU8sSUFBSTtBQUFDLENBQUMsQ0FBQyxDQUFDO0FBRS9ILGtGQUFrRjtBQUNsRixNQUFNLGNBQWMsR0FBRyxHQUFXLEVBQUU7SUFDbEMsTUFBTSxDQUFDLEdBQUcsUUFBUSxDQUFDLHFCQUFxQixDQUFDO0lBQ3pDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDLE9BQU8sR0FBRyxJQUFJLENBQUMsR0FBRyxFQUFFO1FBQUUsT0FBTyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQztJQUM1RCxNQUFNLENBQUMsR0FBRyx1QkFBdUIsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxNQUFNLENBQUM7SUFDOUQsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLGtCQUFrQixDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFO0FBQzFDLENBQUM7QUFDRCxNQUFNLGFBQWEsR0FBRyxHQUFXLEVBQUU7SUFDakMsTUFBTSxDQUFDLEdBQUcsUUFBUSxDQUFDLG1CQUFtQixDQUFDO0lBQ3ZDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUU7QUFDMUMsQ0FBQztBQUVELE1BQU0sSUFBSSxHQUFHLENBQUMsRUFBVSxFQUFFLEVBQUUsQ0FBQyxJQUFJLE9BQU8sQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLFVBQVUsQ0FBQyxPQUFPLEVBQUUsRUFBRSxDQUFDLENBQUM7QUFFNUU7Ozt5RUFHeUU7QUFDekUsTUFBTSxZQUFZLEdBQUcsQ0FBTyxLQUFhLEVBQWlCLEVBQUU7SUFDMUQsSUFBSSxDQUFDO1FBQ0gsTUFBTSxFQUFFLEdBQUcsU0FBUyxDQUFDLGFBQWE7UUFDbEMsSUFBSSxDQUFDLEVBQUUsSUFBSSxDQUFDLFNBQVMsQ0FBQyxNQUFNO1lBQUUsT0FBTTtRQUNwQyxNQUFNLEdBQUcsR0FBRyxNQUFNLEVBQUUsQ0FBQyxlQUFlLENBQUMsSUFBSSxHQUFHLENBQUMsS0FBSyxDQUFDLENBQUMsUUFBUSxDQUFDO1FBQzdELElBQUksQ0FBQyxHQUFHO1lBQUUsT0FBTTtRQUNoQixNQUFNLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLENBQUMsTUFBTSxFQUFFLEVBQUUsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7UUFDOUMsTUFBTSxJQUFJLEdBQUcsR0FBRyxDQUFDLFVBQVUsSUFBSSxHQUFHLENBQUMsT0FBTztRQUMxQyxJQUFJLENBQUMsSUFBSTtZQUFFLE9BQU07UUFDakIsTUFBTSxPQUFPLENBQUMsSUFBSSxDQUFDO1lBQ2pCLElBQUksT0FBTyxDQUFPLE9BQU8sQ0FBQyxFQUFFO2dCQUMxQixNQUFNLElBQUksR0FBRyxHQUFHLEVBQUUsR0FBRyxJQUFJLElBQUksQ0FBQyxLQUFLLEtBQUssV0FBVyxJQUFJLElBQUksQ0FBQyxLQUFLLEtBQUssV0FBVztvQkFBRSxPQUFPLEVBQUUsRUFBQyxDQUFDO2dCQUM5RixJQUFJLENBQUMsZ0JBQWdCLENBQUMsYUFBYSxFQUFFLElBQUksQ0FBQyxDQUFDO2dCQUFDLElBQUksRUFBRTtZQUNwRCxDQUFDLENBQUM7WUFDRixJQUFJLENBQUMsSUFBSSxDQUFDO1NBQ1gsQ0FBQztJQUNKLENBQUM7SUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUM7QUFDaEIsQ0FBQztBQUVELCtFQUErRTtBQUMvRSxNQUFNLFVBQVUsR0FBRyxDQUFDLENBQTJCLEVBQVcsRUFBRTtJQUMxRCxJQUFJLENBQUM7UUFDSCxNQUFNLENBQUMsR0FBRyxDQUFDLGFBQUQsQ0FBQyx1QkFBRCxDQUFDLENBQUUsYUFBb0I7UUFDakMsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLE1BQU0sSUFBSSxDQUFDLENBQUMsTUFBTSxDQUFDLFNBQVMsSUFBSSxDQUFDLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsUUFBUSxDQUFDLE9BQU8sQ0FBQyxDQUFDO0lBQy9GLENBQUM7SUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDO1FBQUMsT0FBTyxJQUFJO0lBQUMsQ0FBQyxDQUFHLDBDQUEwQztBQUMxRSxDQUFDO0FBRUQsTUFBTSxNQUFNLEdBQUcsQ0FBQyxLQUE2QixFQUFFLEVBQUU7O0lBQy9DLE1BQU0sR0FBRyxHQUFHLENBQUMsS0FBSyxDQUFDLE1BQU0sSUFBSSxFQUFFLENBQVc7SUFDMUMsTUFBTSxLQUFLLEdBQUcsR0FBRyxDQUFDLFFBQVEsSUFBSSxhQUFhO0lBQzNDLE1BQU0sSUFBSSxHQUFHLEdBQUcsQ0FBQyxTQUFTLElBQUksQ0FBQyxTQUFTLENBQUM7SUFFekMsTUFBTSxDQUFDLE1BQU0sRUFBRSxTQUFTLENBQUMsR0FBRyw0Q0FBSyxDQUFDLFFBQVEsQ0FBUyxHQUFHLEVBQUUsZUFBQyxtQkFBQyxzREFBVyxFQUFFLENBQUMsUUFBUSxFQUFVLDBDQUFFLGNBQWMsMENBQUUsYUFBYSxJQUFDO0lBQzFILE1BQU0sQ0FBQyxJQUFJLEVBQUUsT0FBTyxDQUFDLEdBQUcsNENBQUssQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDO0lBQzdDLE1BQU0sQ0FBQyxHQUFHLEVBQUUsTUFBTSxDQUFDLEdBQUcsNENBQUssQ0FBQyxRQUFRLENBQUMsRUFBRSxDQUFDLEVBQVUsMEJBQTBCO0lBQzVFLE1BQU0sQ0FBQyxPQUFPLEVBQUUsVUFBVSxDQUFDLEdBQUcsNENBQUssQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDO0lBQ25ELE1BQU0sQ0FBQyxFQUFFLEVBQUUsS0FBSyxDQUFDLEdBQUcsNENBQUssQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDO0lBQ3pDLE1BQU0sQ0FBQyxLQUFLLEVBQUUsUUFBUSxDQUFDLEdBQUcsNENBQUssQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDLEVBQUcsd0NBQXdDO0lBQzFGLE1BQU0sQ0FBQyxPQUFPLEVBQUUsVUFBVSxDQUFDLEdBQUcsNENBQUssQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDO0lBQ25ELE1BQU0sS0FBSyxHQUFHLDRDQUFLLENBQUMsTUFBTSxDQUFvQixJQUFJLENBQUM7SUFDbkQsTUFBTSxPQUFPLEdBQUcsNENBQUssQ0FBQyxNQUFNLENBQU0sSUFBSSxDQUFDO0lBRXZDLHdFQUF3RTtJQUN4RSw0Q0FBSyxDQUFDLFNBQVMsQ0FBQyxHQUFHLEVBQUU7UUFDbkIsTUFBTSxLQUFLLEdBQUcsc0RBQVcsRUFBRTtRQUMzQixPQUFPLEtBQUssQ0FBQyxTQUFTLENBQUMsR0FBRyxFQUFFOztZQUMxQixNQUFNLENBQUMsR0FBRyxZQUFDLEtBQUssQ0FBQyxRQUFRLEVBQVUsMENBQUUsY0FBYywwQ0FBRSxhQUFhO1lBQ2xFLFNBQVMsQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLElBQUksS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQzFDLENBQUMsQ0FBQztJQUNKLENBQUMsRUFBRSxFQUFFLENBQUM7SUFFTiw0R0FBNEc7SUFDNUcsc0dBQXNHO0lBQ3RHLDRDQUFLLENBQUMsU0FBUyxDQUFDLEdBQUcsRUFBRTtRQUNuQixNQUFNLEtBQUssR0FBRyxDQUFDLENBQWUsRUFBRSxFQUFFO1lBQ2hDLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFXO1lBQ3ZCLElBQUksQ0FBQyxDQUFDLE1BQU0sS0FBSyxNQUFNLENBQUMsUUFBUSxDQUFDLE1BQU0sSUFBSSxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsSUFBSSxLQUFLLGlCQUFpQjtnQkFBRSxPQUM5RTtZQUFDLE1BQWMsQ0FBQyxjQUFjLG1DQUFRLENBQUMsS0FBRSxFQUFFLEVBQUUsSUFBSSxDQUFDLEdBQUcsRUFBRSxHQUFFO1lBQzFELElBQUksQ0FBQztnQkFBQyxrREFBVyxDQUFDLFVBQVUsQ0FBQyxHQUFHLENBQUMsT0FBTyxJQUFJLFFBQVEsQ0FBQztZQUFDLENBQUM7WUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUM7WUFDcEUsVUFBVSxDQUFDLEdBQUcsRUFBRSxDQUFDLE1BQU0sQ0FBQyxhQUFhLENBQUMsSUFBSSxLQUFLLENBQUMsaUJBQWlCLENBQUMsQ0FBQyxFQUFFLEdBQUcsQ0FBQztRQUMzRSxDQUFDO1FBQ0QsTUFBTSxDQUFDLGdCQUFnQixDQUFDLFNBQVMsRUFBRSxLQUFLLENBQUM7UUFDekMsT0FBTyxHQUFHLEVBQUUsQ0FBQyxNQUFNLENBQUMsbUJBQW1CLENBQUMsU0FBUyxFQUFFLEtBQUssQ0FBQztJQUMzRCxDQUFDLEVBQUUsRUFBRSxDQUFDO0lBRU4sbUhBQW1IO0lBQ25ILHlHQUF5RztJQUN6Ryw0Q0FBSyxDQUFDLFNBQVMsQ0FBQyxHQUFHLEVBQUU7UUFDbkIsTUFBTSxLQUFLLEdBQUcsQ0FBQyxDQUFlLEVBQUUsRUFBRTtZQUNoQyxNQUFNLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBVztZQUN2QixJQUFJLENBQUMsQ0FBQyxNQUFNLEtBQUssTUFBTSxDQUFDLFFBQVEsQ0FBQyxNQUFNLElBQUksQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLElBQUksS0FBSyxlQUFlLElBQUksT0FBTyxDQUFDLENBQUMsSUFBSSxLQUFLLFFBQVE7Z0JBQUUsT0FBTTtZQUNqSCxNQUFNLElBQUksR0FBRyxDQUFDLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDO1lBQ2hDLElBQUksQ0FBQztnQkFBQyxrREFBVyxDQUFDLFVBQVUsQ0FBQyxHQUFHLENBQUMsU0FBUyxJQUFJLFFBQVEsQ0FBQztZQUFDLENBQUM7WUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUM7WUFDdEUsOEZBQThGO1lBQzlGLElBQUksS0FBSyxHQUFHLENBQUMsRUFBRSxLQUFLLEdBQUcsS0FBSztZQUM1QixNQUFNLEtBQUssR0FBRyxDQUFDLEVBQWdCLEVBQUUsRUFBRSxXQUFHLElBQUksRUFBRSxDQUFDLE1BQU0sS0FBSyxNQUFNLENBQUMsUUFBUSxDQUFDLE1BQU0sSUFBSSxPQUFDLEVBQUUsQ0FBQyxJQUFZLDBDQUFFLElBQUksTUFBSyxtQkFBbUI7Z0JBQUUsS0FBSyxHQUFHLElBQUksRUFBQyxDQUFDO1lBQ2hKLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDO1lBQ3pDLE1BQU0sSUFBSSxHQUFHLEdBQUcsRUFBRTtnQkFDaEIsSUFBSSxLQUFLLElBQUksRUFBRSxLQUFLLEdBQUcsRUFBRSxFQUFFLENBQUM7b0JBQUMsTUFBTSxDQUFDLG1CQUFtQixDQUFDLFNBQVMsRUFBRSxLQUFLLENBQUMsQ0FBQztvQkFBQyxPQUFNO2dCQUFDLENBQUM7Z0JBQ25GLE1BQU0sQ0FBQyxHQUFHLENBQUMsR0FBRyxRQUFRLENBQUMsZ0JBQWdCLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxtQkFBbUIsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLFlBQVksQ0FBQyxLQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBc0I7Z0JBQ3hJLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxhQUFhLElBQUksQ0FBQyxDQUFDLGNBQWMsRUFBRSxDQUFDLE1BQU07b0JBQUUsQ0FBQyxDQUFDLGFBQWEsQ0FBQyxXQUFXLENBQUMsRUFBRSxJQUFJLEVBQUUsZUFBZSxFQUFFLElBQUksRUFBRSxFQUFFLE1BQU0sQ0FBQyxRQUFRLENBQUMsTUFBTSxDQUFDO2dCQUMzSSxVQUFVLENBQUMsSUFBSSxFQUFFLEdBQUcsQ0FBQztZQUN2QixDQUFDO1lBQ0QsVUFBVSxDQUFDLElBQUksRUFBRSxHQUFHLENBQUM7UUFDdkIsQ0FBQztRQUNELE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDO1FBQ3pDLE9BQU8sR0FBRyxFQUFFLENBQUMsTUFBTSxDQUFDLG1CQUFtQixDQUFDLFNBQVMsRUFBRSxLQUFLLENBQUM7SUFDM0QsQ0FBQyxFQUFFLEVBQUUsQ0FBQztJQUVOLDJFQUEyRTtJQUMzRSw0Q0FBSyxDQUFDLFNBQVMsQ0FBQyxHQUFHLEVBQUU7UUFDbkIsTUFBTSxLQUFLLEdBQUcsQ0FBQyxDQUFlLEVBQUUsRUFBRTtZQUNoQyxNQUFNLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBVztZQUN2QixJQUFJLENBQUMsQ0FBQyxNQUFNLEtBQUssTUFBTSxDQUFDLFFBQVEsQ0FBQyxNQUFNLElBQUksQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLElBQUksS0FBSyxTQUFTLElBQUksQ0FBQyxDQUFDLE1BQU0sS0FBSyxPQUFPO2dCQUFFLE9BQU07WUFDckcsS0FBSyxDQUFDLElBQUksQ0FBQztZQUNYLFlBQVksQ0FBQyxPQUFPLENBQUMsT0FBTyxDQUFDO1lBQzdCLE9BQU8sQ0FBQyxPQUFPLEdBQUcsVUFBVSxDQUFDLEdBQUcsRUFBRSxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUMsRUFBRSxJQUFJLENBQUM7UUFDeEQsQ0FBQztRQUNELE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDO1FBQ3pDLE9BQU8sR0FBRyxFQUFFLEdBQUcsTUFBTSxDQUFDLG1CQUFtQixDQUFDLFNBQVMsRUFBRSxLQUFLLENBQUMsQ0FBQyxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsT0FBTyxDQUFDLEVBQUMsQ0FBQztJQUM5RixDQUFDLEVBQUUsRUFBRSxDQUFDO0lBRU4sTUFBTSxNQUFNLEdBQUcsQ0FBTyxLQUFlLEVBQUUsRUFBRTs7UUFDdkMsSUFBSSxPQUFPO1lBQUUsT0FBTTtRQUNuQixNQUFNLEdBQUcsR0FBRyxjQUFjLEVBQUU7UUFDNUIsTUFBTSxJQUFJLEdBQUcsYUFBYSxFQUFFO1FBQzVCLE1BQU0sSUFBSSxHQUFHLEdBQUcsS0FBSyxhQUFhLEdBQUcsQ0FBQyxDQUFDLENBQUMsWUFBWSxHQUFHLGtCQUFrQixDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQyxRQUFRLEdBQUcsa0JBQWtCLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsTUFBTTtRQUMzSSxJQUFJLElBQUksS0FBSyxHQUFHLElBQUksS0FBSyxJQUFJLEtBQUssRUFBRSxDQUFDLENBQUMsMERBQTBEO1lBQzlGLFVBQVUsQ0FBQyxJQUFJLENBQUM7WUFDaEIsVUFBVSxDQUFDLElBQUksQ0FBQyxDQUFDO1lBQUMsUUFBUSxDQUFDLEtBQUssQ0FBQyxDQUFDO1lBQUMsT0FBTyxDQUFDLElBQUksQ0FBQztZQUNoRCxNQUFNLFlBQVksQ0FBQyxLQUFLLENBQUM7WUFDekIsVUFBVSxDQUFDLEtBQUssQ0FBQztZQUNqQixJQUFJLElBQUksS0FBSyxHQUFHLEVBQUUsQ0FBQztnQkFBQyxJQUFJLENBQUM7b0JBQUMsaUJBQUssQ0FBQyxPQUFPLDBDQUFFLGFBQWEsMENBQUUsUUFBUSxDQUFDLE1BQU0sRUFBRTtnQkFBQyxDQUFDO2dCQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7b0JBQUMsTUFBTSxDQUFDLEVBQUUsQ0FBQyxDQUFDO29CQUFDLFVBQVUsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxDQUFDO2dCQUFDLENBQUM7WUFBQyxDQUFDOztnQkFBTSxNQUFNLENBQUMsSUFBSSxDQUFDO1FBQzdKLENBQUM7YUFBTSxDQUFDO1lBQ04sSUFBSSxDQUFDO2dCQUFDLGlCQUFLLENBQUMsT0FBTywwQ0FBRSxhQUFhLDBDQUFFLFdBQVcsQ0FBQyxFQUFFLElBQUksRUFBRSxTQUFTLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxFQUFFLE1BQU0sQ0FBQyxRQUFRLENBQUMsTUFBTSxDQUFDO1lBQUMsQ0FBQztZQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBQztZQUMzSCxPQUFPLENBQUMsSUFBSSxDQUFDO1FBQ2YsQ0FBQztJQUNILENBQUM7SUFFRCxNQUFNLFdBQVcsR0FBRyxHQUFHLEVBQUU7UUFDdkIsVUFBVSxDQUFDLEtBQUssQ0FBQztRQUNqQixRQUFRLENBQUMsQ0FBQyxVQUFVLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxDQUFDO0lBQ3RDLENBQUM7SUFFRCxNQUFNLE9BQU8sR0FBRyxDQUFDLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsTUFBTSxDQUFDO0lBQy9DLE1BQU0sSUFBSSxHQUFHLEVBQUUsZ0JBQWdCLEVBQUUsR0FBRyxTQUFHLENBQUMsS0FBSyxtQ0FBSSxFQUFFLElBQUksRUFBeUI7SUFFaEYsT0FBTywrQ0FBUSxDQUFDLFlBQVksQ0FDMUIsMEVBQUssS0FBSyxFQUFFLElBQUksYUFDZCxxRkFBUSxHQUFHLEdBQVMsRUFDcEIsZ0VBQUMsb0RBQVUsS0FBRyxFQUNkLGdFQUFDLG9EQUFVLElBQUMsV0FBVyxFQUFFLEdBQUcsQ0FBQyxXQUFXLEdBQUksRUFDNUMsZ0VBQUMsMERBQWEsS0FBRyxFQUNoQixPQUFPLElBQUksQ0FDViw0RUFBUSxTQUFTLEVBQUUsYUFBYSxHQUFHLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLE9BQU8sRUFBRSxHQUFHLEVBQUUsR0FBRyxNQUFNLEVBQUUsRUFBQyxDQUFDLEVBQUUsS0FBSyxFQUFDLHNCQUFzQixnQkFBWSwwQkFBMEIsWUFDbEosRUFBRSxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLGdKQUFFLDBFQUFNLFNBQVMsRUFBQyxHQUFHLG9CQUFXLFdBQU0sR0FDM0MsQ0FDVixFQUNBLENBQUMsR0FBRyxJQUFJLE9BQU8sQ0FBQyxJQUFJLENBQ25CLDBFQUFLLFNBQVMsRUFBRSxlQUFlLEdBQUcsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsU0FBUyxDQUFDLEVBQUUsSUFBSSxFQUFDLFFBQVEsZ0JBQVksc0JBQXNCLGFBQ3hHLDBFQUFLLFNBQVMsRUFBQyxhQUFhLGFBQzFCLGlHQUFrQixFQUVsQix1RUFBRyxJQUFJLEVBQUMsR0FBRyxFQUFDLE9BQU8sRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLEdBQUcsQ0FBQyxDQUFDLGNBQWMsRUFBRSxDQUFDLENBQUMsT0FBTyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDO29DQUFDLGtEQUFXLENBQUMsVUFBVSxDQUFDLEdBQUcsQ0FBQyxTQUFTLElBQUksUUFBUSxDQUFDO2dDQUFDLENBQUM7Z0NBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxFQUFDLENBQUMsQ0FBQywwQkFBZSxFQUN6Siw0RUFBUSxTQUFTLEVBQUMsV0FBVyxFQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxPQUFPLENBQUMsS0FBSyxDQUFDLDZCQUF5QixJQUNoRixFQUNOLDBFQUFLLFNBQVMsRUFBQyxjQUFjLGFBQzFCLEdBQUcsSUFBSSw0RUFBUSxHQUFHLEVBQUUsS0FBSyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFDLGFBQWEsRUFBQyxNQUFNLEVBQUUsV0FBVyxHQUFJLEVBQ2hGLE9BQU8sSUFBSSwwRUFBSyxTQUFTLEVBQUMsY0FBYyxhQUFDLDBFQUFNLFNBQVMsRUFBQyxjQUFjLEdBQUcsaUNBQWlDLEVBQzNHLEtBQUssSUFBSSxDQUFDLE9BQU8sSUFBSSxDQUNwQiwwRUFBSyxTQUFTLEVBQUMsNEJBQTRCLGFBQ3pDLHVLQUEyRixFQUMzRiwrS0FBa0csRUFDbEcsNEVBQVEsU0FBUyxFQUFDLFdBQVcsRUFBQyxRQUFRLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxHQUFHLEVBQUUsR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLEVBQUMsQ0FBQyxZQUFHLE9BQU8sQ0FBQyxDQUFDLENBQUMsV0FBVyxDQUFDLENBQUMsQ0FBQyxPQUFPLEdBQVUsSUFDeEgsQ0FDUCxJQUNHLElBQ0YsQ0FDUCxJQUNHLEVBQ04sUUFBUSxDQUFDLElBQUksQ0FDZDtBQUNILENBQUM7QUFFRCxpRUFBZSxNQUFNO0FBRWIsU0FBUywyQkFBMkIsQ0FBQyxHQUFHLElBQUkscUJBQXVCLEdBQUcsR0FBRyxFQUFDLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvaWNzMjE0LWZhYi9zcmMvcnVudGltZS9mZWVkYmFjay50c3giLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2ljczIxNC1mYWIvc3JjL3J1bnRpbWUvZnJhbWUtdW5sb2FkZXIudHN4Iiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9pY3MyMTQtZmFiL3NyYy9ydW50aW1lL21lbnUtaGVscGVyLnRzeCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvaWNzMjE0LWZhYi9zcmMvcnVudGltZS9zaWduaW4tZ2F0ZS50c3giLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZS9lbW90aW9uXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9pY3MyMTQtZmFiL3NyYy9ydW50aW1lL3dpZGdldC50c3giXSwic291cmNlc0NvbnRlbnQiOlsiLyoqXHJcbiAqIFwiUmVwb3J0IGEgcHJvYmxlbSAvIFNoYXJlIGFuIGlkZWFcIiAoQ29keSAyMDI2LTExLTA3KSwgc2FtZSBwYXR0ZXJuIGFzIHRoZSBCTlNGIEFzc2V0IFJlYWRpbmVzcyBidXR0b246XHJcbiAqIGEgcGFuZWwgd2hlcmUgdGhlIGNyZXcgdHlwZXMgd2hhdCBoYXBwZW5lZCAob3IgdGhlIGlkZWEpLCB3aXRoIHRoZSBkZXRhaWxzIHRoZSBkZXZlbG9wZXJzIG5lZWQgdW5kZXJuZWF0aC5cclxuICogXCJTZW5kIHRvIENvZHlcIiBwb3N0cyBpdCB0byB0aGUgTG9naXN0aWNzIHdlYiBhcHAgKGFjdGlvbiAnZmVlZGJhY2snLCBGZWVkYmFjay5qcyksIHdoaWNoIGNoZWNrcyB0aGUgY3Jld1xyXG4gKiBtZW1iZXIncyBBcmNHSVMgdG9rZW4gaXMgYSBXUkkgb3JnIGFjY291bnQgYW5kIGVtYWlscyBDb2R5IChDb2R5IDIwMjYtMTEtMDc6IFwiRW1haWwgZnJvbSBhcHBcIikuIE5vIHNpZ25hbCxcclxuICogYSBydW4tb3V0IHNpZ24taW4gb3IgYSBzZXJ2ZXIgZXJyb3IgZmFsbHMgYmFjayB0byBcIkVtYWlsIGluc3RlYWRcIiAocHJlLWZpbGxlZCBtYWlsdG8pIGFuZCBcIkNvcHlcIi4gQSBzbWFsbFxyXG4gKiBidWZmZXIgb2YgcmVjZW50IHBhZ2UgZXJyb3JzIHJpZGVzIGFsb25nIHNvIGZhaWx1cmVzIHRoZSBjcmV3IG5ldmVyIHNhdyBhcmUgaW4gdGhlIHJlcG9ydCB0b28uXHJcbiAqXHJcbiAqIE9wZW5lZCBmcm9tIGEgYnV0dG9uIGluIHRoZSBtZW51IChtZW51LWhlbHBlci50c3ggYWRkcyBpdCB1bmRlciB0aGUgXCJTaWduZWQgaW4gYXNcIiBsaW5lKS5cclxuICovXHJcbmltcG9ydCB7IGdldEFwcFN0b3JlLCBTZXNzaW9uTWFuYWdlciB9IGZyb20gJ2ppbXUtY29yZSdcclxuXHJcbmV4cG9ydCBjb25zdCBERVZfRU1BSUwgPSAnY29keUB3aGl0ZXdhdGVycmVzY3VlLmNvbSdcclxuLyoqIExvZ2lzdGljcyB3ZWIgYXBwICh0aGUgZGVwbG95bWVudCBGaWVsZCBGb3JtcyBwb3N0cyAyMTRzIHRvKTsgdGhlIHdpZGdldCdzIGZlZWRiYWNrVXJsIGNvbmZpZyBvdmVycmlkZXMgaXQuICovXHJcbmV4cG9ydCBjb25zdCBERUZBVUxUX0ZFRURCQUNLX1VSTCA9ICdodHRwczovL3NjcmlwdC5nb29nbGUuY29tL21hY3Jvcy9zL0FLZnljYnpkYkp4S205UkttNThkZVNxdnJzRlE1R0ZiLXpiYUxJWnhva3dMN0pRSC1VTDVnT0FueHF1ckhhTFZ1UzBOU0h5QS9leGVjJ1xyXG5cclxuZXhwb3J0IGNvbnN0IEZFRURCQUNLX0NTUyA9IGBcclxuLndyaS1mYi1vcGVue2Rpc3BsYXk6YmxvY2s7d2lkdGg6Y2FsYygxMDAlIC0gNDBweCk7bWFyZ2luOjZweCAyMHB4IDhweDttaW4taGVpZ2h0OjQ0cHg7cGFkZGluZzoxMHB4IDE0cHg7Ym9yZGVyOjFweCBzb2xpZCAjNTU1OTVhO2JvcmRlci1yYWRpdXM6MTBweDtiYWNrZ3JvdW5kOiMyYTJjMmM7Y29sb3I6I2YzZjRmNjtmb250OjcwMCAxNHB4IHN5c3RlbS11aSxzYW5zLXNlcmlmO3RleHQtYWxpZ246bGVmdDtjdXJzb3I6cG9pbnRlcn1cclxuLndyaS1mYi1vcGVuOmFjdGl2ZXtiYWNrZ3JvdW5kOiMzYTNjM2N9XHJcbi53cmktZmJ7cG9zaXRpb246Zml4ZWQ7aW5zZXQ6MDt6LWluZGV4OjEwMDgwO2JhY2tncm91bmQ6cmdiYSgwLDAsMCwuNik7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmZsZXgtZW5kO2p1c3RpZnktY29udGVudDpjZW50ZXI7cGFkZGluZzoxMnB4fVxyXG5AbWVkaWEobWluLXdpZHRoOjY0MXB4KXsud3JpLWZie2FsaWduLWl0ZW1zOmNlbnRlcn19XHJcbi53cmktZmIgLmJte2JhY2tncm91bmQ6IzFmMjEyMTtjb2xvcjojZTVlN2ViO2JvcmRlcjoxcHggc29saWQgIzNhM2MzYztib3JkZXItcmFkaXVzOjE0cHg7bWF4LXdpZHRoOjUyMHB4O3dpZHRoOjEwMCU7bWF4LWhlaWdodDo5MHZoO292ZXJmbG93LXk6YXV0bztwYWRkaW5nOjE2cHg7Zm9udDoxNHB4LzEuNCBzeXN0ZW0tdWksc2Fucy1zZXJpZjtib3gtc2l6aW5nOmJvcmRlci1ib3h9XHJcbi53cmktZmIgaDN7bWFyZ2luOjAgMCA4cHg7Zm9udDo4MDAgMTdweCBzeXN0ZW0tdWksc2Fucy1zZXJpZjtjb2xvcjojZmZmfVxyXG4ud3JpLWZiIC5zZWd7ZGlzcGxheTpmbGV4O2dhcDo4cHg7bWFyZ2luLWJvdHRvbToxMHB4fVxyXG4ud3JpLWZiIC5zZWcgYnV0dG9ue2ZsZXg6MTttaW4taGVpZ2h0OjQ0cHg7Ym9yZGVyOjFweCBzb2xpZCAjNTU1OTVhO2JvcmRlci1yYWRpdXM6MTBweDtiYWNrZ3JvdW5kOiMyYTJjMmM7Y29sb3I6I2QxZDVkYjtmb250OjcwMCAxNHB4IHN5c3RlbS11aSxzYW5zLXNlcmlmO2N1cnNvcjpwb2ludGVyfVxyXG4ud3JpLWZiIC5zZWcgYnV0dG9uLm9ue2JhY2tncm91bmQ6I0VDMjMyOTtib3JkZXItY29sb3I6I0VDMjMyOTtjb2xvcjojZmZmfVxyXG4ud3JpLWZiIC5jZHtjb2xvcjojOWNhM2FmO2ZvbnQtc2l6ZToxM3B4O21hcmdpbjo0cHggMCA4cHh9XHJcbi53cmktZmIgdGV4dGFyZWF7d2lkdGg6MTAwJTttaW4taGVpZ2h0OjExMHB4O2JveC1zaXppbmc6Ym9yZGVyLWJveDtib3JkZXI6MXB4IHNvbGlkICM1NTU5NWE7Ym9yZGVyLXJhZGl1czoxMHB4O2JhY2tncm91bmQ6IzExMTMxMztjb2xvcjojZmZmO3BhZGRpbmc6MTBweDtmb250OjE2cHgvMS40IHN5c3RlbS11aSxzYW5zLXNlcmlmfVxyXG4ud3JpLWZiIHByZXt3aGl0ZS1zcGFjZTpwcmUtd3JhcDt3b3JkLWJyZWFrOmJyZWFrLXdvcmQ7YmFja2dyb3VuZDojMTExMzEzO2JvcmRlci1yYWRpdXM6OHB4O3BhZGRpbmc6OHB4O2ZvbnQ6MTFweC8xLjM1IHVpLW1vbm9zcGFjZSxtb25vc3BhY2U7Y29sb3I6IzljYTNhZjttYXgtaGVpZ2h0OjE0MHB4O292ZXJmbG93OmF1dG87bWFyZ2luOjhweCAwfVxyXG4ud3JpLWZiIC5idG5ze2Rpc3BsYXk6ZmxleDtnYXA6OHB4O2ZsZXgtd3JhcDp3cmFwO21hcmdpbi10b3A6NnB4fVxyXG4ud3JpLWZiIC5idG5zIGJ1dHRvbntmbGV4OjE7bWluLXdpZHRoOjkwcHg7bWluLWhlaWdodDo0NHB4O2JvcmRlcjowO2JvcmRlci1yYWRpdXM6MTBweDtmb250OjcwMCAxNHB4IHN5c3RlbS11aSxzYW5zLXNlcmlmO2N1cnNvcjpwb2ludGVyO2JhY2tncm91bmQ6IzRhNGQ0ZDtjb2xvcjojZmZmfVxyXG4ud3JpLWZiIC5idG5zIC5nb3tiYWNrZ3JvdW5kOiNFQzIzMjl9XHJcbi53cmktZmIgLmJ0bnMgYnV0dG9uOmRpc2FibGVke29wYWNpdHk6LjY7Y3Vyc29yOmRlZmF1bHR9XHJcbi53cmktZmIgLnNwaW57ZGlzcGxheTppbmxpbmUtYmxvY2s7d2lkdGg6MTRweDtoZWlnaHQ6MTRweDtib3JkZXI6M3B4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsLjM1KTtib3JkZXItdG9wLWNvbG9yOiNmZmY7Ym9yZGVyLXJhZGl1czo1MCU7YW5pbWF0aW9uOndyaWZic3BpbiAuOHMgbGluZWFyIGluZmluaXRlO3ZlcnRpY2FsLWFsaWduOi0ycHg7bWFyZ2luLXJpZ2h0OjZweH1cclxuQGtleWZyYW1lcyB3cmlmYnNwaW57dG97dHJhbnNmb3JtOnJvdGF0ZSgzNjBkZWcpfX1cclxuLndyaS1mYiAub2t7Y29sb3I6Izg2ZWZhYztmb250LXdlaWdodDo3MDB9XHJcbi53cmktZmIgLmJhZHtjb2xvcjojZmNhNWE1fVxyXG5gXHJcblxyXG5jb25zdCByZWNlbnRFcnJzOiBzdHJpbmdbXSA9IFtdXHJcbmNvbnN0IGtlZXBFcnIgPSAobTogYW55KSA9PiB7XHJcbiAgcmVjZW50RXJycy5wdXNoKG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKS5zbGljZSgxMSwgMTkpICsgJyAnICsgU3RyaW5nKG0pLnNsaWNlKDAsIDMwMCkpXHJcbiAgaWYgKHJlY2VudEVycnMubGVuZ3RoID4gOCkgcmVjZW50RXJycy5zaGlmdCgpXHJcbn1cclxubGV0IHdhdGNoaW5nID0gZmFsc2VcclxuLyoqIFN0YXJ0IGNhdGNoaW5nIHBhZ2UgZXJyb3JzIChvbmNlKS4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHdhdGNoRXJyb3JzICgpIHtcclxuICBpZiAod2F0Y2hpbmcpIHJldHVyblxyXG4gIHdhdGNoaW5nID0gdHJ1ZVxyXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdlcnJvcicsIGUgPT4geyBrZWVwRXJyKGUubWVzc2FnZSkgfSlcclxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigndW5oYW5kbGVkcmVqZWN0aW9uJywgZSA9PiB7IGNvbnN0IHI6IGFueSA9IGUucmVhc29uOyBrZWVwRXJyKHIgJiYgKHIubWVzc2FnZSB8fCByKSkgfSlcclxufVxyXG5cclxuY29uc3QgcmVhZEpzb24gPSAoazogc3RyaW5nKTogYW55ID0+IHsgdHJ5IHsgcmV0dXJuIEpTT04ucGFyc2UobG9jYWxTdG9yYWdlLmdldEl0ZW0oaykgfHwgJ251bGwnKSB9IGNhdGNoIChlKSB7IHJldHVybiBudWxsIH0gfVxyXG5jb25zdCBlc2MgPSAoczogc3RyaW5nKSA9PiBTdHJpbmcocykucmVwbGFjZSgvWyY8PlwiJ10vZywgYyA9PiAoeyAnJic6ICcmYW1wOycsICc8JzogJyZsdDsnLCAnPic6ICcmZ3Q7JywgJ1wiJzogJyZxdW90OycsIFwiJ1wiOiAnJiMzOTsnIH0gYXMgYW55KVtjXSlcclxuXHJcbmZ1bmN0aW9uIGRldGFpbHMgKHdobzogc3RyaW5nKTogc3RyaW5nIHtcclxuICBjb25zdCBpbmMgPSByZWFkSnNvbignd3JpX2luY2lkZW50X2Nob2ljZScpXHJcbiAgY29uc3QgY2kgPSByZWFkSnNvbignd3JpX2NoZWNraW5fc3RhdGUnKVxyXG4gIC8vIHRoZSBwYWdlJ3Mgb3duIHRpdGxlIGZyb20gdGhlIEV4QiBhcHAgKHRoZSBVUkwgb25seSBob2xkcyBpdHMgaWQpLCBlbHNlIHRoZSBtZW51J3MgbWFya2VkIHBhZ2UsIGVsc2UgP3BhZ2U9XHJcbiAgbGV0IHBhZ2UgPSAnJ1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCBzdDogYW55ID0gZ2V0QXBwU3RvcmUoKS5nZXRTdGF0ZSgpXHJcbiAgICBjb25zdCBpZCA9IHN0Py5hcHBSdW50aW1lSW5mbz8uY3VycmVudFBhZ2VJZCB8fCBuZXcgVVJMU2VhcmNoUGFyYW1zKGxvY2F0aW9uLnNlYXJjaCkuZ2V0KCdwYWdlJylcclxuICAgIHBhZ2UgPSAoaWQgJiYgc3Q/LmFwcENvbmZpZz8ucGFnZXM/LltpZF0/LmxhYmVsKSB8fCAnJ1xyXG4gIH0gY2F0Y2ggKGUpIHt9XHJcbiAgcGFnZSA9IHBhZ2UgfHwgWy4uLmRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCcuamltdS1uYXYtbGluay5qaW11LWFjdGl2ZScpXS5tYXAoYSA9PiAoYS50ZXh0Q29udGVudCB8fCAnJykudHJpbSgpKS5maW5kKEJvb2xlYW4pIHx8XHJcbiAgICBuZXcgVVJMU2VhcmNoUGFyYW1zKGxvY2F0aW9uLnNlYXJjaCkuZ2V0KCdwYWdlJykgfHwgJz8nXHJcbiAgcmV0dXJuIFsnLS0tLSBkZXRhaWxzIGZvciB0aGUgZGV2ZWxvcGVycyAtLS0tJyxcclxuICAgICdQYWdlOiAnICsgcGFnZSxcclxuICAgICdJbmNpZGVudDogJyArIChpbmMgJiYgaW5jLmlkID8gaW5jLmlkICsgKGluYy5uYW1lID8gJyAoJyArIGluYy5uYW1lICsgJyknIDogJycpIDogJ25vbmUgcGlja2VkJyksXHJcbiAgICAnU2lnbmVkIGluIGFzOiAnICsgKHdobyB8fCAnPycpLFxyXG4gICAgJ0NoZWNrZWQgaW4gYXM6ICcgKyAoY2kgJiYgY2kubmFtZSA/IGNpLm5hbWUgOiAnbm90IGNoZWNrZWQgaW4nKSxcclxuICAgICdMaW5rOiAnICsgbG9jYXRpb24uaHJlZixcclxuICAgICdUaW1lOiAnICsgbmV3IERhdGUoKS50b1N0cmluZygpLFxyXG4gICAgJ09ubGluZTogJyArIG5hdmlnYXRvci5vbkxpbmUsXHJcbiAgICAnRGV2aWNlOiAnICsgbmF2aWdhdG9yLnVzZXJBZ2VudCxcclxuICAgICdSZWNlbnQgZXJyb3JzOiddLmNvbmNhdChyZWNlbnRFcnJzLmxlbmd0aCA/IHJlY2VudEVycnMgOiBbJ25vbmUnXSkuam9pbignXFxuJylcclxufVxyXG5cclxuY29uc3QgbmV3SWQgPSAoKSA9PiB7IHRyeSB7IHJldHVybiAoY3J5cHRvIGFzIGFueSkucmFuZG9tVVVJRCgpIH0gY2F0Y2ggKGUpIHsgcmV0dXJuIERhdGUubm93KCkudG9TdHJpbmcoMzYpICsgTWF0aC5yYW5kb20oKS50b1N0cmluZygzNikuc2xpY2UoMikgfSB9XHJcbmNvbnN0IGFyY2dpc1Rva2VuID0gKCk6IHN0cmluZyA9PiB7IHRyeSB7IGNvbnN0IHg6IGFueSA9IFNlc3Npb25NYW5hZ2VyLmdldEluc3RhbmNlKCkuZ2V0TWFpblNlc3Npb24oKTsgcmV0dXJuICh4ICYmIHgudG9rZW4pIHx8ICcnIH0gY2F0Y2ggKGUpIHsgcmV0dXJuICcnIH0gfVxyXG5cclxuLyoqIE9wZW4gdGhlIHBhbmVsLiBgd2hvYCA9IHRoZSBBcmNHSVMgdXNlciBzaG93biBpbiB0aGUgbWVudTsgYHVybGAgPSB0aGUgTG9naXN0aWNzIHdlYiBhcHAuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBvcGVuRmVlZGJhY2sgKHdobzogc3RyaW5nLCB1cmw/OiBzdHJpbmcpIHtcclxuICBsZXQgbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3cmlGZWVkYmFjaycpXHJcbiAgaWYgKCFtKSB7IG0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTsgbS5pZCA9ICd3cmlGZWVkYmFjayc7IG0uY2xhc3NOYW1lID0gJ3dyaS1mYic7IGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQobSkgfVxyXG4gIGNvbnN0IGRldCA9IGRldGFpbHMod2hvKVxyXG4gIGNvbnN0IGFwaSA9IHVybCB8fCBERUZBVUxUX0ZFRURCQUNLX1VSTFxyXG4gIGNvbnN0IHJlcG9ydElkID0gbmV3SWQoKSAgIC8vIG9uZSBwZXIgcmVwb3J0OiBhIHJldHJ5IHJlcGxheXMgdGhlIGZpcnN0IHJlcGx5IGluc3RlYWQgb2Ygc2VuZGluZyB0d2ljZVxyXG4gIGxldCBraW5kOiAncHJvYmxlbScgfCAnaWRlYScgPSAncHJvYmxlbSdcclxuICBsZXQgc2VudCA9IGZhbHNlXHJcbiAgbS5pbm5lckhUTUwgPSBgPGRpdiBjbGFzcz1cImJtXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbGFiZWw9XCJSZXBvcnQgYSBwcm9ibGVtIG9yIHNoYXJlIGFuIGlkZWFcIj5cclxuICAgIDxoMz5SZXBvcnQgYSBwcm9ibGVtIG9yIHNoYXJlIGFuIGlkZWE8L2gzPlxyXG4gICAgPGRpdiBjbGFzcz1cInNlZ1wiPjxidXR0b24gdHlwZT1cImJ1dHRvblwiIGRhdGEtaz1cInByb2JsZW1cIiBjbGFzcz1cIm9uXCI+UHJvYmxlbTwvYnV0dG9uPjxidXR0b24gdHlwZT1cImJ1dHRvblwiIGRhdGEtaz1cImlkZWFcIj5JZGVhPC9idXR0b24+PC9kaXY+XHJcbiAgICA8ZGl2IGNsYXNzPVwiY2RcIiBkYXRhLWhpbnQ+U2F5IHdoYXQgaGFwcGVuZWQgYW5kIHdoYXQgeW91IGV4cGVjdGVkLiBUaGUgZGV0YWlscyB1bmRlcm5lYXRoIHRlbGwgQ29keSB3aGljaCBwYWdlIGFuZCBpbmNpZGVudCB5b3Ugd2VyZSBvbi48L2Rpdj5cclxuICAgIDx0ZXh0YXJlYSBkYXRhLXRleHQgcGxhY2Vob2xkZXI9XCJXaGF0IGhhcHBlbmVkLCBhbmQgd2hhdCBkaWQgeW91IGV4cGVjdD9cIj48L3RleHRhcmVhPlxyXG4gICAgPHByZSBkYXRhLWRldD4ke2VzYyhkZXQpfTwvcHJlPlxyXG4gICAgPGRpdiBjbGFzcz1cImJ0bnNcIj48YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImdvXCIgZGF0YS1zZW5kPlNlbmQgdG8gQ29keTwvYnV0dG9uPjxidXR0b24gdHlwZT1cImJ1dHRvblwiIGRhdGEtY2xvc2U+Q2xvc2U8L2J1dHRvbj48L2Rpdj5cclxuICAgIDxkaXYgY2xhc3M9XCJjZFwiIGRhdGEtZm9vdD5JdCBnb2VzIHN0cmFpZ2h0IHRvIENvZHkgYnkgZW1haWwuPC9kaXY+XHJcbiAgICA8ZGl2IGNsYXNzPVwiYnRuc1wiIGRhdGEtYWx0IHN0eWxlPVwiZGlzcGxheTpub25lXCI+PGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgZGF0YS1tYWlsPkVtYWlsIGluc3RlYWQ8L2J1dHRvbj48YnV0dG9uIHR5cGU9XCJidXR0b25cIiBkYXRhLWNvcHk+Q29weTwvYnV0dG9uPjwvZGl2PjwvZGl2PmBcclxuICBtLnN0eWxlLmRpc3BsYXkgPSAnZmxleCdcclxuICBjb25zdCBxID0gKHM6IHN0cmluZykgPT4gbS5xdWVyeVNlbGVjdG9yKHMpIGFzIEhUTUxFbGVtZW50XHJcbiAgY29uc3QgdGV4dCA9IHEoJ1tkYXRhLXRleHRdJykgYXMgSFRNTFRleHRBcmVhRWxlbWVudFxyXG4gIGNvbnN0IHNlbmQgPSBxKCdbZGF0YS1zZW5kXScpIGFzIEhUTUxCdXR0b25FbGVtZW50XHJcbiAgY29uc3QgZm9vdCA9IHEoJ1tkYXRhLWZvb3RdJylcclxuICBjb25zdCBzaG93QWx0ID0gKCkgPT4geyBxKCdbZGF0YS1hbHRdJykuc3R5bGUuZGlzcGxheSA9ICdmbGV4JyB9XHJcbiAgY29uc3QgZnVsbCA9ICgpID0+IChraW5kID09PSAnaWRlYScgPyAnSURFQTogJyA6ICdQUk9CTEVNOiAnKSArICh0ZXh0LnZhbHVlLnRyaW0oKSB8fCAnKG5vIGRlc2NyaXB0aW9uKScpICsgJ1xcblxcbicgKyBkZXRcclxuICBjb25zdCBjbG9zZSA9ICgpID0+IHsgbS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnIH1cclxuICBtLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuc2VnIGJ1dHRvbicpLmZvckVhY2goYiA9PiB7XHJcbiAgICBiLm9uY2xpY2sgPSAoKSA9PiB7XHJcbiAgICAgIGlmIChzZW50KSByZXR1cm5cclxuICAgICAga2luZCA9IGIuZGF0YXNldC5rIGFzIGFueVxyXG4gICAgICBtLnF1ZXJ5U2VsZWN0b3JBbGwoJy5zZWcgYnV0dG9uJykuZm9yRWFjaCh4ID0+IHguY2xhc3NMaXN0LnRvZ2dsZSgnb24nLCB4ID09PSBiKSlcclxuICAgICAgdGV4dC5wbGFjZWhvbGRlciA9IGtpbmQgPT09ICdpZGVhJyA/ICdXaGF0IHdvdWxkIG1ha2UgdGhlIGFwcCBiZXR0ZXIgZm9yIHlvdT8nIDogJ1doYXQgaGFwcGVuZWQsIGFuZCB3aGF0IGRpZCB5b3UgZXhwZWN0PydcclxuICAgICAgcSgnW2RhdGEtaGludF0nKS50ZXh0Q29udGVudCA9IGtpbmQgPT09ICdpZGVhJ1xyXG4gICAgICAgID8gJ1RlbGwgQ29keSB3aGF0IHlvdSB3YW50IGFkZGVkIG9yIGNoYW5nZWQuIFRoZSBkZXRhaWxzIHVuZGVybmVhdGggc2F5IHdoaWNoIHBhZ2UgeW91IHdlcmUgb24uJ1xyXG4gICAgICAgIDogJ1NheSB3aGF0IGhhcHBlbmVkIGFuZCB3aGF0IHlvdSBleHBlY3RlZC4gVGhlIGRldGFpbHMgdW5kZXJuZWF0aCB0ZWxsIENvZHkgd2hpY2ggcGFnZSBhbmQgaW5jaWRlbnQgeW91IHdlcmUgb24uJ1xyXG4gICAgfVxyXG4gIH0pXHJcbiAgcSgnW2RhdGEtY2xvc2VdJykub25jbGljayA9IGNsb3NlXHJcbiAgbS5vbmNsaWNrID0gZSA9PiB7IGlmIChlLnRhcmdldCA9PT0gbSkgY2xvc2UoKSB9XHJcbiAgY29uc3QgZmFpbCA9IChtc2c6IHN0cmluZykgPT4ge1xyXG4gICAgc2VuZC5kaXNhYmxlZCA9IGZhbHNlOyBzZW5kLnRleHRDb250ZW50ID0gJ1RyeSBhZ2FpbidcclxuICAgIGZvb3QuaW5uZXJIVE1MID0gYDxzcGFuIGNsYXNzPVwiYmFkXCI+JHtlc2MobXNnKX08L3NwYW4+IE9yIHRhcCA8Yj5FbWFpbCBpbnN0ZWFkPC9iPiBvciA8Yj5Db3B5PC9iPiBhbmQgc2VuZCBpdCB0byAke0RFVl9FTUFJTH0uYFxyXG4gICAgc2hvd0FsdCgpXHJcbiAgfVxyXG4gIHNlbmQub25jbGljayA9IGFzeW5jICgpID0+IHtcclxuICAgIGlmIChzZW5kLmRpc2FibGVkIHx8IHNlbnQpIHJldHVyblxyXG4gICAgaWYgKCF0ZXh0LnZhbHVlLnRyaW0oKSkgeyBmb290LmlubmVySFRNTCA9ICc8c3BhbiBjbGFzcz1cImJhZFwiPlR5cGUgd2hhdCBoYXBwZW5lZCBvciB5b3VyIGlkZWEgZmlyc3QuPC9zcGFuPic7IHRleHQuZm9jdXMoKTsgcmV0dXJuIH1cclxuICAgIGlmICghbmF2aWdhdG9yLm9uTGluZSkgeyBmYWlsKCdObyBzaWduYWwgcmlnaHQgbm93LicpOyByZXR1cm4gfVxyXG4gICAgY29uc3QgdG9rZW4gPSBhcmNnaXNUb2tlbigpXHJcbiAgICBpZiAoIXRva2VuKSB7IGZhaWwoJ1lvdSBhcmUgbm90IHNpZ25lZCBpbiB0byBBcmNHSVMgaW4gdGhlIEZpZWxkIEFwcC4nKTsgcmV0dXJuIH1cclxuICAgIHNlbmQuZGlzYWJsZWQgPSB0cnVlOyBzZW5kLmlubmVySFRNTCA9ICc8c3BhbiBjbGFzcz1cInNwaW5cIj48L3NwYW4+U2VuZGluZ+KApidcclxuICAgIGNvbnN0IHBhZ2UgPSAoZGV0Lm1hdGNoKC9eUGFnZTogKC4qKSQvbSkgfHwgW10pWzFdIHx8ICcnXHJcbiAgICBjb25zdCBpbmMgPSAoZGV0Lm1hdGNoKC9eSW5jaWRlbnQ6IChcXFMrKS9tKSB8fCBbXSlbMV0gfHwgJydcclxuICAgIGNvbnN0IGJvZHkgPSBKU09OLnN0cmluZ2lmeSh7XHJcbiAgICAgIGFjdGlvbjogJ2ZlZWRiYWNrJyxcclxuICAgICAgaWRlbXBvdGVuY3lfa2V5OiAnZmItJyArIHJlcG9ydElkLFxyXG4gICAgICBwYXlsb2FkOiB7IHRva2VuLCBraW5kLCB0ZXh0OiB0ZXh0LnZhbHVlLnRyaW0oKSwgZGV0YWlsczogZGV0LCBwYWdlLCBpbmNpZGVudF9pZDogaW5jID09PSAnbm9uZScgPyAnJyA6IGluYyB9XHJcbiAgICB9KVxyXG4gICAgY29uc3QgY3RsID0gbmV3IEFib3J0Q29udHJvbGxlcigpXHJcbiAgICBjb25zdCB0ID0gc2V0VGltZW91dCgoKSA9PiB7IGN0bC5hYm9ydCgpIH0sIDMwMDAwKVxyXG4gICAgdHJ5IHtcclxuICAgICAgLy8gdGV4dC9wbGFpbjogYSBcInNpbXBsZVwiIHJlcXVlc3QsIHNvIG5vIENPUlMgcHJlZmxpZ2h0IChBcHBzIFNjcmlwdCBjYW4ndCBhbnN3ZXIgb25lKVxyXG4gICAgICBjb25zdCByID0gYXdhaXQgZmV0Y2goYXBpLCB7IG1ldGhvZDogJ1BPU1QnLCBib2R5LCBoZWFkZXJzOiB7ICdDb250ZW50LVR5cGUnOiAndGV4dC9wbGFpbjtjaGFyc2V0PXV0Zi04JyB9LCBzaWduYWw6IGN0bC5zaWduYWwgfSlcclxuICAgICAgY29uc3QgaiA9IGF3YWl0IHIuanNvbigpXHJcbiAgICAgIGlmIChqICYmIGoub2spIHtcclxuICAgICAgICBzZW50ID0gdHJ1ZVxyXG4gICAgICAgIHNlbmQudGV4dENvbnRlbnQgPSAnU2VudCDinJMnXHJcbiAgICAgICAgdGV4dC5yZWFkT25seSA9IHRydWVcclxuICAgICAgICBmb290LmlubmVySFRNTCA9ICc8c3BhbiBjbGFzcz1cIm9rXCI+U2VudCB0byBDb2R5LiBUaGFua3MhPC9zcGFuPidcclxuICAgICAgICByZXR1cm5cclxuICAgICAgfVxyXG4gICAgICBmYWlsKChqICYmIGouZXJyb3IgJiYgai5lcnJvci5tZXNzYWdlKSB8fCAnQ291bGQgbm90IHNlbmQgaXQuJylcclxuICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgZmFpbChjdGwuc2lnbmFsLmFib3J0ZWQgPyAnU2VuZGluZyB0b29rIHRvbyBsb25nLicgOiAnQ291bGQgbm90IHJlYWNoIHRoZSBzZXJ2ZXIuJylcclxuICAgIH0gZmluYWxseSB7IGNsZWFyVGltZW91dCh0KSB9XHJcbiAgfVxyXG4gIHEoJ1tkYXRhLWNvcHldJykub25jbGljayA9IGFzeW5jICgpID0+IHtcclxuICAgIHRyeSB7XHJcbiAgICAgIGF3YWl0IG5hdmlnYXRvci5jbGlwYm9hcmQud3JpdGVUZXh0KGZ1bGwoKSlcclxuICAgICAgZm9vdC5pbm5lckhUTUwgPSAnQ29waWVkLiBQYXN0ZSBpdCBpbnRvIGFuIGVtYWlsIG9yIHRleHQgdG8gJyArIERFVl9FTUFJTCArICcuJ1xyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICBjb25zdCBwcmUgPSBxKCdbZGF0YS1kZXRdJyk7IHByZS50ZXh0Q29udGVudCA9IGZ1bGwoKVxyXG4gICAgICBjb25zdCByID0gZG9jdW1lbnQuY3JlYXRlUmFuZ2UoKTsgci5zZWxlY3ROb2RlQ29udGVudHMocHJlKVxyXG4gICAgICBjb25zdCBzZWwgPSBnZXRTZWxlY3Rpb24oKTsgc2VsLnJlbW92ZUFsbFJhbmdlcygpOyBzZWwuYWRkUmFuZ2UocilcclxuICAgICAgZm9vdC5pbm5lckhUTUwgPSAnU2VsZWN0ZWQuIENvcHkgaXQgd2l0aCB5b3VyIHBob25l4oCZcyBDb3B5LCB0aGVuIHBhc3RlIGl0IGludG8gYW4gZW1haWwgb3IgdGV4dCB0byAnICsgREVWX0VNQUlMICsgJy4nXHJcbiAgICB9XHJcbiAgfVxyXG4gIHEoJ1tkYXRhLW1haWxdJykub25jbGljayA9ICgpID0+IHtcclxuICAgIGNvbnN0IHBhZ2UgPSAoZGV0Lm1hdGNoKC9eUGFnZTogKC4qKSQvbSkgfHwgW10pWzFdIHx8ICcnXHJcbiAgICBjb25zdCBzdWJqID0gJ0ZpZWxkIEFwcCAnICsgKGtpbmQgPT09ICdpZGVhJyA/ICdpZGVhJyA6ICdwcm9ibGVtJykgKyAocGFnZSAmJiBwYWdlICE9PSAnPycgPyAnICgnICsgcGFnZSArICcpJyA6ICcnKVxyXG4gICAgLy8gYSBwbGFpbiBsaW5rIGNsaWNrIChhIG1haWx0byBuZXZlciB1bmxvYWRzIHRoZSBwYWdlOyBubyB0YXJnZXQsIHdoaWNoIGxlYXZlcyBhIGJsYW5rIHRhYiBvbiBpT1MpXHJcbiAgICBjb25zdCBhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYScpXHJcbiAgICBhLmhyZWYgPSAnbWFpbHRvOicgKyBERVZfRU1BSUwgKyAnP3N1YmplY3Q9JyArIGVuY29kZVVSSUNvbXBvbmVudChzdWJqKSArICcmYm9keT0nICsgZW5jb2RlVVJJQ29tcG9uZW50KGZ1bGwoKSlcclxuICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoYSk7IGEuY2xpY2soKTsgYS5yZW1vdmUoKVxyXG4gICAgZm9vdC5pbm5lckhUTUwgPSAnWW91ciBlbWFpbCBhcHAgc2hvdWxkIG9wZW4gd2l0aCB0aGlzIGZpbGxlZCBpbi4gUHJlc3MgU2VuZCB0aGVyZS4gTm90aGluZyBvcGVuZWQ/IFRhcCA8Yj5Db3B5PC9iPiBpbnN0ZWFkLidcclxuICB9XHJcbiAgc2V0VGltZW91dCgoKSA9PiB0ZXh0LmZvY3VzKCksIDUwKVxyXG59XHJcbiIsIi8qKlxyXG4gKiBVbmxvYWQgcGFnZXMgeW91IGxlZnQgKDIwMjYtMTEtMDQ7IENvZHk6IFwidGhlIGFwcCBjcmFzaGVzIHNvbWV0aW1lcywgZ3Vlc3NpbmcgaXQgaXMgdXNpbmcgdG9vIG11Y2ggbWVtb3J5IGZvclxyXG4gKiBpUGhvbmVcIikuIEV4QiBrZWVwcyBldmVyeSB2aXNpdGVkIHBhZ2UgbW91bnRlZCwgYW5kIG1vc3QgRmllbGQgQXBwIHBhZ2VzIGFyZSBhIHdob2xlIGFwcCBpbiBhbiBpZnJhbWU6IG9uZSB3YWxrXHJcbiAqIHRocm91Z2ggdGhlIG1lbnUgbGVmdCAxMCBydW5uaW5nIGF0IG9uY2UgKH4yNTAgTUIgb2YgZnJhbWVzICsgOTAgTUIgZm9yIHRoZSBzaGVsbCwgc2lnbmVkIG91dDsgcmVhbCBtYXBzLCAzNjBzXHJcbiAqIGFuZCBsaXZlIHZpZGVvIGFkZCBtb3JlKSwgcGFzdCB3aGF0IGlPUyBTYWZhcmkgYWxsb3dzIGEgdGFiLCBhbmQgYSBsZWZ0IExpdmUgU3RyZWFtIGtlcHQgcHVsbGluZyB2aWRlby5cclxuICogU28gYSBoaWRkZW4gcGFnZSdzIGlmcmFtZSBpcyBibGFua2VkIGFuZCBnaXZlbiBiYWNrIGl0cyBhZGRyZXNzIHdoZW4gdGhhdCBwYWdlIHNob3dzIGFnYWluIChpdCByZWxvYWRzKS5cclxuICogTmV2ZXIgdW5sb2FkZWQ6IHBhZ2VzIHdoZXJlIGNyZXcgdHlwZSBvciBidWlsZCAoQ2hlY2sgSW4sIEZpZWxkIEZvcm1zIGRyYWZ0cyAvIHBob3RvIHVwbG9hZHMsIHRoZSBGb3JtcyBwYWdlJ3NcclxuICogb3BlbiBmb3JtLCBUcmFpbGVyIEluc3BlY3Rpb25zLCB0aGUgYW5ub3RhdG9ycywgR1JQIE9mZmljZSkuIFRoZSBsYXN0IHBhZ2UgeW91IGxlZnQgYWxzbyBzdGF5cyBsb2FkZWQsIHNvIGFcclxuICogcXVpY2sgbG9vayBhdCB0aGUgbWFwIGFuZCBiYWNrIGxvc2VzIG5vdGhpbmcgKGEgMzYwIHlvdSB3ZXJlIGxvb2tpbmcgYXQpLlxyXG4gKiBTaXQgU3RhdCBzdGF5cyBsb2FkZWQgdG9vICgyMDI2LTExLTA1LCBDb2R5OiBcInN1cGVyIHNsb3cgdG8gbG9hZFwiOyBhbiBBcHBzIFNjcmlwdCBwYWdlIHRha2VzIHNlY29uZHMgdG9cclxuICogc3RhcnQpOiBpdCByZWZyZXNoZXMgaXRzZWxmIHdoZW4gc2hvd24gYWdhaW4gKFJNIFNpdFN0YXQuaHRtbCkgYW5kIG5ldmVyIHdoaWxlIGhpZGRlbi5cclxuICogRHJvbmUgPiBVcGxvYWQgYW5kIERyb25lID4gTWlzc2lvbiBQbGFubmVyIHN0YXkgbG9hZGVkIHRvbyAoMjAyNi0xMS0wNSwgRmllbGQgQXBwIERyb25lIG1lbnUpOiBhIHZpZGVvIG9yXHJcbiAqIHBob3RvIHVwbG9hZCBpbiBwcm9ncmVzcywgb3IgYSBoYWxmLWJ1aWx0IG1pc3Npb24sIHdvdWxkIGJlIGxvc3QuXHJcbiAqIExpdmVzIGluIHRoZSBMT0cgMjE0IHdpZGdldCBiZWNhdXNlIHRoYXQgb25lIGlzIG1vdW50ZWQgb24gZXZlcnkgcGFnZS5cclxuICovXHJcbmltcG9ydCB7IFJlYWN0LCBnZXRBcHBTdG9yZSB9IGZyb20gJ2ppbXUtY29yZSdcclxuXHJcbmNvbnN0IEtFRVAgPSAvXFwvd3JpLWNoZWNraW5cXC98XFwvd3JpLXJlY29uXFwvfFxcL3BhbmVsc1xcLyhmb3Jtc3x0cmFpbGVyc3xncnAtYW5ub3RhdG9yfHBhbm8tYW5ub3RhdG9yfGdycC1vZmZpY2V8ZHJvbmUtdXBsb2FkKVxcL3xbPyZdcm9sZT1zaXRzdGF0XFxifFxcL2Ryb25lLWxpdmVcXC9cXD9wYWdlPW1pc3Npb25zXFxiL2lcclxuY29uc3QgUkVDRU5UID0gMSAgIC8vIGhpZGRlbiBwYWdlcyBsZWZ0IGxvYWRlZCwgbW9zdCByZWNlbnRseSBsZWZ0IGZpcnN0XHJcbmNvbnN0IEJMQU5LID0gJ2Fib3V0OmJsYW5rJ1xyXG5cclxuY29uc3QgaGlkZGVuID0gKGVsOiBIVE1MRWxlbWVudCkgPT4gZWwuZ2V0Q2xpZW50UmVjdHMoKS5sZW5ndGggPT09IDBcclxuXHJcbmNvbnN0IGhpZGRlbkF0ID0gbmV3IFdlYWtNYXA8SFRNTElGcmFtZUVsZW1lbnQsIG51bWJlcj4oKVxyXG5cclxuZnVuY3Rpb24gc3dlZXAgKCkge1xyXG4gIGNvbnN0IGxlZnQ6IEhUTUxJRnJhbWVFbGVtZW50W10gPSBbXVxyXG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTElGcmFtZUVsZW1lbnQ+KCdpZnJhbWUnKS5mb3JFYWNoKGYgPT4ge1xyXG4gICAgaWYgKGYuY2xvc2VzdCgnLndyaS1rcCwgLndyaS0yMTQtc2hlZXQnKSkgcmV0dXJuICAgLy8gb3VyIG93biBvdmVybGF5c1xyXG4gICAgY29uc3QgcGFya2VkID0gZi5kYXRhc2V0LndyaVNyY1xyXG4gICAgaWYgKCFoaWRkZW4oZikpIHtcclxuICAgICAgaGlkZGVuQXQuZGVsZXRlKGYpXHJcbiAgICAgIGlmIChwYXJrZWQpIHsgZGVsZXRlIGYuZGF0YXNldC53cmlTcmM7IGYuc2V0QXR0cmlidXRlKCdzcmMnLCBwYXJrZWQpIH1cclxuICAgICAgcmV0dXJuXHJcbiAgICB9XHJcbiAgICBjb25zdCBzcmMgPSBmLmdldEF0dHJpYnV0ZSgnc3JjJykgfHwgJydcclxuICAgIGlmIChwYXJrZWQgfHwgIXNyYyB8fCBzcmMgPT09IEJMQU5LIHx8IEtFRVAudGVzdChzcmMpKSByZXR1cm5cclxuICAgIGlmICghaGlkZGVuQXQuaGFzKGYpKSBoaWRkZW5BdC5zZXQoZiwgRGF0ZS5ub3coKSlcclxuICAgIGxlZnQucHVzaChmKVxyXG4gIH0pXHJcbiAgbGVmdC5zb3J0KChhLCBiKSA9PiBoaWRkZW5BdC5nZXQoYikgLSBoaWRkZW5BdC5nZXQoYSkpLnNsaWNlKFJFQ0VOVCkuZm9yRWFjaChmID0+IHtcclxuICAgIGYuZGF0YXNldC53cmlTcmMgPSBmLmdldEF0dHJpYnV0ZSgnc3JjJykgfHwgJydcclxuICAgIGYuc2V0QXR0cmlidXRlKCdzcmMnLCBCTEFOSylcclxuICB9KVxyXG59XHJcblxyXG5leHBvcnQgY29uc3QgRnJhbWVVbmxvYWRlciA9ICgpID0+IHtcclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgbGV0IGxhc3QgPSAnJ1xyXG4gICAgY29uc3QgdGltZXJzOiBhbnlbXSA9IFtdXHJcbiAgICBjb25zdCBvbkNoYW5nZSA9ICgpID0+IHtcclxuICAgICAgY29uc3QgaWQgPSAoZ2V0QXBwU3RvcmUoKS5nZXRTdGF0ZSgpIGFzIGFueSk/LmFwcFJ1bnRpbWVJbmZvPy5jdXJyZW50UGFnZUlkIHx8ICcnXHJcbiAgICAgIGlmIChpZCA9PT0gbGFzdCkgcmV0dXJuXHJcbiAgICAgIGxhc3QgPSBpZFxyXG4gICAgICAvLyB0aGUgbmV3IHBhZ2Ugc2hvd3MgZmlyc3QgKHJlc3RvcmUgYXQgb25jZSksIHRoZSBvbGQgb25lIGZpbmlzaGVzIGhpZGluZyBhIG1vbWVudCBsYXRlclxyXG4gICAgICB0aW1lcnMuZm9yRWFjaChjbGVhclRpbWVvdXQpOyB0aW1lcnMubGVuZ3RoID0gMFxyXG4gICAgICBzd2VlcCgpOyB0aW1lcnMucHVzaChzZXRUaW1lb3V0KHN3ZWVwLCA0MDApLCBzZXRUaW1lb3V0KHN3ZWVwLCAyMDAwKSlcclxuICAgIH1cclxuICAgIC8vIHdpbmRvd3MgLyB2aWV3cyBzaG93biBpbnNpZGUgYSBwYWdlIGRvbid0IGNoYW5nZSB0aGUgcGFnZTogcmUtY2hlY2sgYWZ0ZXIgdGFwcyB0b29cclxuICAgIGxldCB0YXA6IGFueVxyXG4gICAgY29uc3Qgb25UYXAgPSAoKSA9PiB7IGNsZWFyVGltZW91dCh0YXApOyB0YXAgPSBzZXRUaW1lb3V0KHN3ZWVwLCA2MDApIH1cclxuICAgIGNvbnN0IHVuc3ViID0gZ2V0QXBwU3RvcmUoKS5zdWJzY3JpYmUob25DaGFuZ2UpXHJcbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIG9uVGFwLCB0cnVlKVxyXG4gICAgb25DaGFuZ2UoKVxyXG4gICAgcmV0dXJuICgpID0+IHsgdW5zdWIoKTsgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvblRhcCwgdHJ1ZSk7IGNsZWFyVGltZW91dCh0YXApOyB0aW1lcnMuZm9yRWFjaChjbGVhclRpbWVvdXQpIH1cclxuICB9LCBbXSlcclxuICByZXR1cm4gbnVsbFxyXG59XHJcbiIsIi8qKlxyXG4gKiBNZW51IGZpeGVzICgyMDI2LTExLTA0LCBiYXRjaCA4OyBDYXNleTogdGhlIG1lbnUgc2xpZCBpbiBhbmQgaXRzIGl0ZW1zIGp1bXBlZCB+MTAwIHB4IHVuZGVyIHRoZSB0aHVtYiwgYSB0YXBcclxuICogbWVhbnQgZm9yIFwiSW1hZ2VyeSAmIFBhbm9zXCIgbGFuZGVkIG9uIENoZWNrbGlzdDsgZXZlcnkgZm9sZGVyIGZvbGRlZCB1cCBvbiBlYWNoIG9wZW47IG5vdGhpbmcgbWFya2VkIHRoZVxyXG4gKiBwYWdlIHlvdSB3ZXJlIG9uOyBhbmQgbm90aGluZyBzYWlkIHdobyB5b3UgYXJlIHNpZ25lZCBpbiAvIGNoZWNrZWQgaW4gYXMpLlxyXG4gKlxyXG4gKiBUaGUgRXhCIG1lbnUgKGhlYWRlciBkcmF3ZXIpIGlzIGxlZnQgYXMgaXQgaXM7IHRoaXMgb25seSBhZGp1c3RzIGl0IHdoZW4gaXQgb3BlbnM6XHJcbiAqICAtIG5vIHNsaWRlLWluIGFuaW1hdGlvbiAodGhlIGRyYXdlciBwYXBlcidzIDAuMjI1IHMgdHJhbnNmb3JtIHRyYW5zaXRpb24pLCBzbyBpdGVtcyBuZXZlciBtb3ZlIHVuZGVyIGEgdGh1bWJcclxuICogIC0gdGhlIGN1cnJlbnQgcGFnZSBpcyBtYXJrZWQgKHJlZCBiYXIsIGJvbGQpLCBhbmQgdGhlIGZvbGRlciBob2xkaW5nIGl0IGlzIGFsd2F5cyBzaG93biBvcGVuIChDU1M6IEV4QidzXHJcbiAqICAgIG1lbnUgaWdub3JlcyBzY3JpcHRlZCB0YXBzLCBzbyBmb2xkZXJzIGNhbid0IGJlIG9wZW5lZCBmcm9tIGNvZGU7IFwicmVtZW1iZXIgdGhlIGxhc3QgZm9sZGVyXCIgaXNuJ3QgcG9zc2libGUpXHJcbiAqICAtIGEgXCJTaWduZWQgaW4gYXMg4oCmIMK3IENoZWNrZWQgaW4gYXMg4oCmXCIgbGluZSBhdCB0aGUgdG9wLCB3aXRoIGEgXCJSZXBvcnQgYSBwcm9ibGVtIC8gU2hhcmUgYW4gaWRlYVwiIGJ1dHRvbiB1bmRlciBpdCAoZmVlZGJhY2sudHN4KVxyXG4gKiAyMDI2LTExLTA1IChiYXRjaCAxMTsgQWxleDogdGhlIGJvYXJkIHNhaWQgdGhlIEFyY0dJUyBzaWduLWluIGhhZCBydW4gb3V0IHdoaWxlIHRoZSBtZW51IHN0aWxsIHNhaWQgXCJTaWduZWQgaW5cclxuICogYXMgQ29keSBIYXJyaXNcIik6IHRoZSBsaW5lIHJlYWRzIHRoZSBzZXNzaW9uIGl0c2VsZiAodGhlIGFwcCdzIHVzZXIgcmVjb3JkIG91dGxpdmVzIGFuIGV4cGlyZWQgc2lnbi1pbiksIHNheXNcclxuICogd2hlbiBpdCBoYXMgcnVuIG91dCB3aXRoIGEgU2lnbiBpbiBhZ2FpbiBidXR0b24sIGFuZCBhIGJhbm5lciB3YXJucyAyIGggYmVmb3JlIGl0IHJ1bnMgb3V0LlxyXG4gKiAyMDI2LTExLTEyICh3YWxrdGhyb3VnaCByMTogdGhlIGJhbm5lcidzIFwicnVucyBvdXQgYXRcIiB0aW1lIG1vdmVkIDk6MTMgLT4gOToyOCAtPiA5OjQ4IGluIG9uZSBzZXNzaW9uIGFuZCBpdFxyXG4gKiBwb3BwZWQgdXAgdHdpY2UpOiB0aGUgdGltZSBjYW1lIGZyb20gdGhlIHNob3J0LWxpdmVkIEFDQ0VTUyB0b2tlbiAodG9rZW5FeHBpcmVzKSB3aGVuZXZlciB0aGUgc2Vzc2lvbiBoYWQgbm9cclxuICogcmVmcmVzaC10b2tlbiBlbmQsIGFuZCBFeEIgcmVuZXdzIHRoYXQgdG9rZW4gb24gaXRzIG93biAoU2Vzc2lvbk1hbmFnZXIucmVmcmVzaFNlc3Npb25zLCB3aGVuIDw9IDIwIG1pbiBsZWZ0KSxcclxuICogc28gZXZlcnkgcmVuZXdhbCBtb3ZlZCB0aGUgdGltZSBhbmQgZ2F2ZSB0aGUgYmFubmVyIGEgbmV3IGRpc21pc3Mga2V5OyBhbmQgYW4gQXJjR0lTIE9BdXRoIGFjY2VzcyB0b2tlbiBsaXZlc1xyXG4gKiBhYm91dCAyIGgsIHNvIHdpdGggYSAyIGggd2FybmluZyB3aW5kb3cgaXQgd2FzIFwiYWJvdXQgdG8gcnVuIG91dFwiIGZyb20gdGhlIG1vbWVudCBpdCB3YXMgaXNzdWVkLiBOb3c6XHJcbiAqICAtIGEgc2Vzc2lvbiB0aGF0IHJlbmV3cyBpdHNlbGYgKGNhblJlZnJlc2gpIGlzIGp1ZGdlZCBieSB0aGUgcmVmcmVzaCB0b2tlbidzIGVuZCAoc3RhYmxlIGZvciB3ZWVrcyk7IHdpdGggbm9cclxuICogICAga25vd24gcmVmcmVzaC10b2tlbiBlbmQgaXQgZ2V0cyBubyBlYXJseSB3YXJuaW5nLCBvbmx5IFwiaGFzIHJ1biBvdXRcIiBpZiBhIHJlbmV3YWwgYWN0dWFsbHkgZmFpbGVkXHJcbiAqICAtIGEgdG9rZW4gdGhhdCBjYW4ndCByZW5ldyB3YXJucyAxNSBtaW4gYmVmb3JlIGl0cyBlbmQgKEV4QiB3b3VsZCBoYXZlIHJlbmV3ZWQgaXQgYnkgdGhlbiBpZiBpdCBjb3VsZClcclxuICogIC0gdGhlIHRpbWUgc2hvd24gaXMgdGhlIGZpcnN0IG9uZSBzZWVuIGZvciB0aGF0IHRva2VuLCBhbmQgdGhlIHdhcm5pbmcgc2hvd3Mgb25jZSBwZXIgdG9rZW46IFwiTGF0ZXJcIiBpcyBrZXB0XHJcbiAqICAgIHBlciB0b2tlbiAoc2Vzc2lvblN0b3JhZ2UpIGFjcm9zcyBwYWdlIGNoYW5nZXMgYW5kIHJlbG9hZHM7IGEgbmV3IHRva2VuIHdhcm5zIGFnYWluIG9ubHkgd2hlbiBpdCB0b28gaXMgbmVhciBpdHMgZW5kXHJcbiAqIEFsc28gc2V0cyB0aGUgYnJvd3NlciB0YWIgdGl0bGUgdG8gdGhlIHBhZ2UncyBuYW1lIChpdCBzdGF5ZWQgXCJJbmNpZGVudCBNYXBcIiBvbiBldmVyeSBwYWdlKS5cclxuICogTGl2ZXMgaW4gdGhlIExPRyAyMTQgd2lkZ2V0IGJlY2F1c2UgdGhhdCBvbmUgaXMgbW91bnRlZCBvbiBldmVyeSBwYWdlLlxyXG4gKi9cclxuaW1wb3J0IHsgUmVhY3QsIFNlc3Npb25NYW5hZ2VyLCBnZXRBcHBTdG9yZSB9IGZyb20gJ2ppbXUtY29yZSdcclxuaW1wb3J0IHsgRkVFREJBQ0tfQ1NTLCBvcGVuRmVlZGJhY2ssIHdhdGNoRXJyb3JzIH0gZnJvbSAnLi9mZWVkYmFjaydcclxuXHJcbmV4cG9ydCBjb25zdCBNRU5VX0NTUyA9IGBcclxuLmppbXUtZHJhd2VyIC5qaW11LXN1cmZhY2V7dHJhbnNpdGlvbjpub25lIWltcG9ydGFudH1cclxuLmppbXUtZHJhd2VyIGxpLmppbXUtbmF2LWl0ZW06aGFzKC5qaW11LW5hdi1saW5rLmppbXUtYWN0aXZlKSA+IC5jb2xsYXBzZXtkaXNwbGF5OmJsb2NrIWltcG9ydGFudDtoZWlnaHQ6YXV0byFpbXBvcnRhbnQ7b3ZlcmZsb3c6dmlzaWJsZSFpbXBvcnRhbnQ7dmlzaWJpbGl0eTp2aXNpYmxlIWltcG9ydGFudH1cclxuLmppbXUtZHJhd2VyIC5qaW11LW5hdi1saW5rLmppbXUtYWN0aXZle2JveC1zaGFkb3c6aW5zZXQgNXB4IDAgMCAjRUMyMzI5IWltcG9ydGFudDtiYWNrZ3JvdW5kOnJnYmEoMjM2LDM1LDQxLC4xNikhaW1wb3J0YW50O2ZvbnQtd2VpZ2h0OjgwMCFpbXBvcnRhbnR9XHJcbi53cmktd2hve3BhZGRpbmc6MTJweCAyMHB4IDEwcHg7Zm9udDo2MDAgMTNweC8xLjQgc3lzdGVtLXVpLHNhbnMtc2VyaWY7Y29sb3I6I2QxZDVkYjtib3JkZXItYm90dG9tOjFweCBzb2xpZCAjM2EzYzNjO21hcmdpbi1ib3R0b206NHB4fVxyXG4ud3JpLXdobyBie2NvbG9yOiNmZmZ9XHJcbi53cmktd2hvIC5iYWQsLndyaS1zZXNzIC5iYWR7Y29sb3I6I2ZjYTVhNX1cclxuLndyaS13aG8gYnV0dG9uLC53cmktc2VzcyBidXR0b257bWFyZ2luLXRvcDo2cHg7bWluLWhlaWdodDo0MHB4O3BhZGRpbmc6OHB4IDE0cHg7Ym9yZGVyOjA7Ym9yZGVyLXJhZGl1czoxMHB4O2JhY2tncm91bmQ6I0VDMjMyOTtjb2xvcjojZmZmO2ZvbnQ6NzAwIDE0cHggc3lzdGVtLXVpLHNhbnMtc2VyaWY7Y3Vyc29yOnBvaW50ZXJ9XHJcbi53cmktd2hvIGJ1dHRvbjpkaXNhYmxlZCwud3JpLXNlc3MgYnV0dG9uOmRpc2FibGVke29wYWNpdHk6LjZ9XHJcbi53cmktc2Vzc3twb3NpdGlvbjpmaXhlZDtsZWZ0OjhweDtyaWdodDo4cHg7Ym90dG9tOmNhbGMoMTJweCArIGVudihzYWZlLWFyZWEtaW5zZXQtYm90dG9tLDBweCkpO3otaW5kZXg6MTAwNjA7YmFja2dyb3VuZDojM2IyYTA4O2JvcmRlcjoycHggc29saWQgI2Y1OWUwYjtjb2xvcjojZmZlOGIzO2JvcmRlci1yYWRpdXM6MTJweDtwYWRkaW5nOjEwcHggMTJweDtmb250OjYwMCAxNHB4LzEuMzUgc3lzdGVtLXVpLHNhbnMtc2VyaWY7ZGlzcGxheTpmbGV4O2dhcDoxMHB4O2FsaWduLWl0ZW1zOmNlbnRlcjtmbGV4LXdyYXA6d3JhcH1cclxuLndyaS1zZXNzIHNwYW57ZmxleDoxO21pbi13aWR0aDoxODBweH1cclxuLndyaS1zZXNzIC54e2JhY2tncm91bmQ6IzRhNGQ0ZH1cclxuYFxyXG5cclxuY29uc3QgV0FSTl9NUyA9IDIgKiAzNjAwICogMTAwMCAgICAgICAgLy8gd2FybiB0aGlzIGxvbmcgYmVmb3JlIGEgcmVmcmVzaCB0b2tlbiAodGhlIHNpZ24taW4gaXRzZWxmKSBydW5zIG91dFxyXG5jb25zdCBXQVJOX1RPS0VOX01TID0gMTUgKiA2MCAqIDEwMDAgICAvLyBhIHRva2VuIHRoYXQgY2FuJ3QgcmVuZXc6IHdhcm4gdGhpcyBsb25nIGJlZm9yZSBpdCBydW5zIG91dFxyXG5jb25zdCBHUkFDRV9NUyA9IDIgKiA2MCAqIDEwMDAgICAgICAgICAvLyBhIHJlbmV3aW5nIHRva2VuIHBhc3QgaXRzIGVuZCB0aGlzIGxvbmcgPSB0aGUgcmVuZXdhbCBmYWlsZWRcclxuXHJcbi8vIHRoZSBlbmQgZmlyc3Qgc2VlbiBmb3IgZWFjaCB0b2tlbiwgc28gdGhlIHRpbWUgc2hvd24gc3RheXMgcHV0IGZvciB0aGF0IHRva2VuJ3MgbGlmZVxyXG5jb25zdCBmaXJzdEVuZDogeyBbZnA6IHN0cmluZ106IG51bWJlciB9ID0ge31cclxuY29uc3QgZmluZ2VycHJpbnQgPSAoczogYW55KTogc3RyaW5nID0+IFN0cmluZyhzLnJlZnJlc2hUb2tlbiB8fCBzLnRva2VuIHx8ICcnKS5zbGljZSgtMTYpXHJcblxyXG4vKipcclxuICogVGhlIEFyY0dJUyBzaWduLWluIGFzIHRoZSBzZXNzaW9uIHNlZXMgaXQ6IHdobywgdW50aWwgd2hlbiwgcnVuIG91dCB5ZXQ/XHJcbiAqIGB1bnRpbGAgaXMgdGhlIHJlZnJlc2ggdG9rZW4ncyBlbmQgZm9yIGEgc2Vzc2lvbiB0aGF0IHJlbmV3cyBpdHNlbGYsIHRoZSB0b2tlbidzIG93biBlbmQgb3RoZXJ3aXNlIChudWxsIHdoZW4gYVxyXG4gKiByZW5ld2luZyBzZXNzaW9uIGRvZXNuJ3Qgc2F5IHdoZW4gaXRzIHJlZnJlc2ggdG9rZW4gZW5kcykuIGBrZXlgIGlkZW50aWZpZXMgdGhlIHRva2VuOiBvbmUgd2FybmluZyBwZXIga2V5LlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHNlc3Npb25TdGF0ZSAoKTogeyB1c2VyOiBzdHJpbmcsIHVudGlsOiBEYXRlIHwgbnVsbCwgZXhwaXJlZDogYm9vbGVhbiwgd2FybkF0OiBudW1iZXIsIGtleTogc3RyaW5nIH0ge1xyXG4gIGNvbnN0IG5vbmUgPSB7IHVzZXI6ICcnLCB1bnRpbDogbnVsbCwgZXhwaXJlZDogZmFsc2UsIHdhcm5BdDogMCwga2V5OiAnJyB9XHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IHM6IGFueSA9IFNlc3Npb25NYW5hZ2VyLmdldEluc3RhbmNlKCkuZ2V0TWFpblNlc3Npb24oKVxyXG4gICAgaWYgKCFzKSByZXR1cm4gbm9uZVxyXG4gICAgY29uc3QgdTogYW55ID0gKGdldEFwcFN0b3JlKCkuZ2V0U3RhdGUoKSBhcyBhbnkpPy51c2VyXHJcbiAgICBjb25zdCB1c2VyID0gKHUgJiYgdS51c2VybmFtZSA9PT0gcy51c2VybmFtZSAmJiAodS5mdWxsTmFtZSB8fCB1LnVzZXJuYW1lKSkgfHwgcy51c2VybmFtZSB8fCAnJ1xyXG4gICAgY29uc3QgdCA9IChkOiBhbnkpOiBudW1iZXIgPT4gKGQgPyBuZXcgRGF0ZShkKS5nZXRUaW1lKCkgOiAwKSB8fCAwXHJcbiAgICBjb25zdCBmcCA9IGZpbmdlcnByaW50KHMpXHJcbiAgICBpZiAocy5jYW5SZWZyZXNoKSB7XHJcbiAgICAgIGNvbnN0IHJFbmQgPSB0KHMucmVmcmVzaFRva2VuRXhwaXJlcylcclxuICAgICAgaWYgKHJFbmQpIHtcclxuICAgICAgICBjb25zdCBlbmQgPSBmaXJzdEVuZFtmcF0gfHwgKGZpcnN0RW5kW2ZwXSA9IHJFbmQpXHJcbiAgICAgICAgcmV0dXJuIHsgdXNlciwgdW50aWw6IG5ldyBEYXRlKGVuZCksIGV4cGlyZWQ6IGVuZCA8PSBEYXRlLm5vdygpLCB3YXJuQXQ6IGVuZCAtIFdBUk5fTVMsIGtleTogJ3InICsgZnAgfVxyXG4gICAgICB9XHJcbiAgICAgIC8vIHJlbmV3cyBpdHNlbGYsIHJlZnJlc2gtdG9rZW4gZW5kIHVua25vd246IG5vIGVhcmx5IHdhcm5pbmc7IHJ1biBvdXQgb25seSBpZiB0aGUgcmVuZXdhbCBmYWlsZWRcclxuICAgICAgY29uc3QgdEVuZCA9IHQocy50b2tlbkV4cGlyZXMpXHJcbiAgICAgIHJldHVybiB7IHVzZXIsIHVudGlsOiBudWxsLCBleHBpcmVkOiAhIXRFbmQgJiYgdEVuZCArIEdSQUNFX01TIDw9IERhdGUubm93KCksIHdhcm5BdDogMCwga2V5OiAnYScgKyBmcCB9XHJcbiAgICB9XHJcbiAgICBjb25zdCB0RW5kID0gdChzLnRva2VuRXhwaXJlcylcclxuICAgIGlmICghdEVuZCkgcmV0dXJuIHsgLi4ubm9uZSwgdXNlciB9XHJcbiAgICBjb25zdCBlbmQgPSBmaXJzdEVuZFtmcF0gfHwgKGZpcnN0RW5kW2ZwXSA9IHRFbmQpXHJcbiAgICByZXR1cm4geyB1c2VyLCB1bnRpbDogbmV3IERhdGUoZW5kKSwgZXhwaXJlZDogZW5kIDw9IERhdGUubm93KCksIHdhcm5BdDogZW5kIC0gV0FSTl9UT0tFTl9NUywga2V5OiAndCcgKyBmcCB9XHJcbiAgfSBjYXRjaCAoZSkgeyByZXR1cm4gbm9uZSB9XHJcbn1cclxuY29uc3QgaGhtbSA9IChkOiBEYXRlKSA9PiBkLnRvTG9jYWxlVGltZVN0cmluZyhbXSwgeyBob3VyOiAnbnVtZXJpYycsIG1pbnV0ZTogJzItZGlnaXQnIH0pXHJcbmZ1bmN0aW9uIHNpZ25JbkFnYWluIChidG4/OiBIVE1MQnV0dG9uRWxlbWVudCk6IFByb21pc2U8YW55PiB7XHJcbiAgaWYgKGJ0bikgeyBidG4uZGlzYWJsZWQgPSB0cnVlOyBidG4udGV4dENvbnRlbnQgPSAnT3BlbmluZyBzaWduLWlu4oCmJyB9XHJcbiAgLy8gcmVkaXJlY3QsIG5vdCBhIHBvcHVwOiBwb3B1cHMgYnJlYWsgaW4gYSBob21lLXNjcmVlbiAoc3RhbmRhbG9uZSkgYXBwXHJcbiAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShTZXNzaW9uTWFuYWdlci5nZXRJbnN0YW5jZSgpLnNpZ25Jbih7IHBvcHVwOiBmYWxzZSwgZnJvbVVybDogd2luZG93LmxvY2F0aW9uLmhyZWYgfSBhcyBhbnkpKVxyXG4gICAgLmNhdGNoKCgpID0+IHsgaWYgKGJ0bikgeyBidG4uZGlzYWJsZWQgPSBmYWxzZTsgYnRuLnRleHRDb250ZW50ID0gJ1NpZ24gaW4gYWdhaW4nIH0gfSlcclxufVxyXG5cclxuY29uc3QgcmVhZEpzb24gPSAoazogc3RyaW5nKTogYW55ID0+IHsgdHJ5IHsgcmV0dXJuIEpTT04ucGFyc2UobG9jYWxTdG9yYWdlLmdldEl0ZW0oaykgfHwgJ251bGwnKSB9IGNhdGNoIChlKSB7IHJldHVybiBudWxsIH0gfVxyXG5cclxuZnVuY3Rpb24gd2hvVGV4dCAoKTogc3RyaW5nIHtcclxuICBjb25zdCBzdCA9IHNlc3Npb25TdGF0ZSgpXHJcbiAgY29uc3QgY2kgPSByZWFkSnNvbignd3JpX2NoZWNraW5fc3RhdGUnKVxyXG4gIGNvbnN0IHNpZ25lZCA9ICFzdC51c2VyID8gJzxzcGFuPlNpZ25lZCBpbiBhcyA8Yj5ub2JvZHkgeWV0IChyZWxvYWQgdGhlIGFwcCB0byBzaWduIGluKTwvYj48L3NwYW4+J1xyXG4gICAgOiBzdC5leHBpcmVkID8gYDxzcGFuIGNsYXNzPVwiYmFkXCI+QXJjR0lTIHNpZ24taW4gZm9yIDxiPiR7ZXNjKHN0LnVzZXIpfTwvYj4gaGFzIHJ1biBvdXQ8L3NwYW4+PGJyPjxidXR0b24gdHlwZT1cImJ1dHRvblwiIGRhdGEtd3JpLXNpZ25pbj1cIjFcIj5TaWduIGluIGFnYWluPC9idXR0b24+YFxyXG4gICAgICA6IGA8c3Bhbj5TaWduZWQgaW4gYXMgPGI+JHtlc2Moc3QudXNlcil9PC9iPiR7c3QudW50aWwgJiYgc3QudW50aWwuZ2V0VGltZSgpIC0gRGF0ZS5ub3coKSA8IDI0ICogMzYwMCAqIDEwMDAgPyBgIHVudGlsICR7aGhtbShzdC51bnRpbCl9YCA6ICcnfTwvc3Bhbj5gXHJcbiAgcmV0dXJuIHNpZ25lZCArICc8YnI+JyArIGA8c3Bhbj4ke2NpICYmIGNpLm5hbWUgPyBgQ2hlY2tlZCBpbiBhcyA8Yj4ke2VzYyhjaS5uYW1lKX08L2I+YCA6ICdOb3QgY2hlY2tlZCBpbid9PC9zcGFuPmBcclxufVxyXG5jb25zdCBlc2MgPSAoczogc3RyaW5nKSA9PiBTdHJpbmcocykucmVwbGFjZSgvWyY8PlwiJ10vZywgYyA9PiAoeyAnJic6ICcmYW1wOycsICc8JzogJyZsdDsnLCAnPic6ICcmZ3Q7JywgJ1wiJzogJyZxdW90OycsIFwiJ1wiOiAnJiMzOTsnIH0gYXMgYW55KVtjXSlcclxuXHJcbmZ1bmN0aW9uIG9uRHJhd2VyIChkcmF3ZXI6IEhUTUxFbGVtZW50KSB7XHJcbiAgLy8gb25jZSBwZXIgb3BlbmluZzogdGhlIG1lbnUncyBpdGVtcyBhcmUgcmVuZGVyZWQgYWZ0ZXIgdGhlIGRyYXdlciBpdHNlbGYsIGFuZCBhIGRyYXdlciBtYXkgYmUgcmV1c2VkXHJcbiAgY29uc3QgbmF2ID0gZHJhd2VyLnF1ZXJ5U2VsZWN0b3IoJy5tZW51LW5hdmlnYXRpb24sIG5hdicpIGFzIEhUTUxFbGVtZW50XHJcbiAgaWYgKCFuYXYgfHwgIW5hdi5xdWVyeVNlbGVjdG9yKCcuamltdS1uYXYtbGluaycpKSByZXR1cm5cclxuICBsZXQgZCA9IG5hdi5xdWVyeVNlbGVjdG9yKCcud3JpLXdobycpIGFzIEhUTUxFbGVtZW50XHJcbiAgaWYgKCFkKSB7XHJcbiAgICBkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7IGQuY2xhc3NOYW1lID0gJ3dyaS13aG8nOyBuYXYucHJlcGVuZChkKVxyXG4gICAgZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGUgPT4geyBjb25zdCBiID0gKGUudGFyZ2V0IGFzIEhUTUxFbGVtZW50KS5jbG9zZXN0KCdbZGF0YS13cmktc2lnbmluXScpIGFzIEhUTUxCdXR0b25FbGVtZW50OyBpZiAoYikgc2lnbkluQWdhaW4oYikgfSlcclxuICB9XHJcbiAgLy8gXCJSZXBvcnQgYSBwcm9ibGVtIC8gU2hhcmUgYW4gaWRlYVwiIChDb2R5IDIwMjYtMTEtMDcpLCByaWdodCB1bmRlciB0aGUgd2hvLWxpbmVcclxuICBpZiAoIW5hdi5xdWVyeVNlbGVjdG9yKCcud3JpLWZiLW9wZW4nKSkge1xyXG4gICAgY29uc3QgYiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpOyBiLnR5cGUgPSAnYnV0dG9uJzsgYi5jbGFzc05hbWUgPSAnd3JpLWZiLW9wZW4nXHJcbiAgICBiLmlubmVySFRNTCA9ICcmIzk4NzM7Jm5ic3A7IFJlcG9ydCBhIHByb2JsZW0gLyBTaGFyZSBhbiBpZGVhJ1xyXG4gICAgYi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGUgPT4geyBlLnByZXZlbnREZWZhdWx0KCk7IGUuc3RvcFByb3BhZ2F0aW9uKCk7IG9wZW5GZWVkYmFjayhzZXNzaW9uU3RhdGUoKS51c2VyLCBmZWVkYmFja1VybCkgfSlcclxuICAgIGQuYWZ0ZXIoYilcclxuICB9XHJcbiAgLy8gZnJlc2ggb24gZXZlcnkgb3BlbmluZyAoYSBkcmF3ZXIgaXMgcmV1c2VkKTsgb25seSB3aGVuIGl0IGNoYW5nZWQsIHNvIHRoaXMgb2JzZXJ2ZXIgZG9lc24ndCBmZWVkIGl0c2VsZlxyXG4gIGNvbnN0IGh0bWwgPSB3aG9UZXh0KClcclxuICBpZiAoZC5kYXRhc2V0Lmh0bWwgIT09IGh0bWwpIHsgZC5kYXRhc2V0Lmh0bWwgPSBodG1sOyBkLmlubmVySFRNTCA9IGh0bWwgfVxyXG59XHJcblxyXG4vKiogXCJMYXRlclwiIGlzIHJlbWVtYmVyZWQgcGVyIHRva2VuIGZvciB0aGlzIHRhYiAoc2Vzc2lvblN0b3JhZ2UpLCBzbyBhIHBhZ2UgY2hhbmdlIG9yIHJlbG9hZCBkb2Vzbid0IGJyaW5nIGl0IGJhY2suICovXHJcbmNvbnN0IExBVEVSX0tFWSA9ICd3cmlfc2lnbmluX2xhdGVyJ1xyXG5jb25zdCByZWFkTGF0ZXIgPSAoKTogc3RyaW5nID0+IHsgdHJ5IHsgcmV0dXJuIHNlc3Npb25TdG9yYWdlLmdldEl0ZW0oTEFURVJfS0VZKSB8fCAnJyB9IGNhdGNoIChlKSB7IHJldHVybiAnJyB9IH1cclxuY29uc3Qgd3JpdGVMYXRlciA9IChrOiBzdHJpbmcpID0+IHsgdHJ5IHsgc2Vzc2lvblN0b3JhZ2Uuc2V0SXRlbShMQVRFUl9LRVksIGspIH0gY2F0Y2ggKGUpIHt9IH1cclxuXHJcbi8qKiBUaGUgYmFubmVyIChib3R0b20gb2YgdGhlIHNjcmVlbjogdGhlIGhlYWRlciBob2xkcyB0aGUgbWVudSBhbmQgTE9HIDIxNCk6IG9uY2UgcGVyIHRva2VuIG5lYXIgaXRzIGVuZCwgYW5kIG9uY2UgaXQgaGFzIHJ1biBvdXQgKG9ubGluZSBvbmx5KS4gKi9cclxuY29uc3QgU2Vzc2lvbkJhbm5lciA9ICgpID0+IHtcclxuICBjb25zdCBbLCB0aWNrXSA9IFJlYWN0LnVzZVN0YXRlKDApXHJcbiAgY29uc3QgW2hpZGRlbiwgc2V0SGlkZGVuXSA9IFJlYWN0LnVzZVN0YXRlKHJlYWRMYXRlcilcclxuICBjb25zdCBbYnVzeSwgc2V0QnVzeV0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgY29uc3QgdCA9IHNldEludGVydmFsKCgpID0+IHRpY2sobiA9PiBuICsgMSksIDYwMDAwKVxyXG4gICAgY29uc3Qgb24gPSAoKSA9PiB0aWNrKG4gPT4gbiArIDEpXHJcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignb25saW5lJywgb24pOyB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignZm9jdXMnLCBvbilcclxuICAgIHJldHVybiAoKSA9PiB7IGNsZWFySW50ZXJ2YWwodCk7IHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdvbmxpbmUnLCBvbik7IHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdmb2N1cycsIG9uKSB9XHJcbiAgfSwgW10pXHJcbiAgY29uc3Qgc3QgPSBzZXNzaW9uU3RhdGUoKVxyXG4gIGlmICghc3QudXNlciB8fCAhc3Qua2V5IHx8ICFuYXZpZ2F0b3Iub25MaW5lKSByZXR1cm4gbnVsbFxyXG4gIGlmICghc3QuZXhwaXJlZCAmJiAhKHN0LnVudGlsICYmIHN0Lndhcm5BdCAmJiBEYXRlLm5vdygpID49IHN0Lndhcm5BdCkpIHJldHVybiBudWxsXHJcbiAgY29uc3Qga2V5ID0gKHN0LmV4cGlyZWQgPyAneCcgOiAndycpICsgc3Qua2V5XHJcbiAgaWYgKGhpZGRlbiA9PT0ga2V5KSByZXR1cm4gbnVsbFxyXG4gIHJldHVybiAoXHJcbiAgICA8ZGl2IGNsYXNzTmFtZT1cIndyaS1zZXNzXCIgcm9sZT1cImFsZXJ0XCI+XHJcbiAgICAgIDxzcGFuIGNsYXNzTmFtZT17c3QuZXhwaXJlZCA/ICdiYWQnIDogJyd9PntzdC5leHBpcmVkXHJcbiAgICAgICAgPyAnWW91ciBBcmNHSVMgc2lnbi1pbiBoYXMgcnVuIG91dC4gT3JnIG1hcHMsIHRoZSBJbmNpZGVudCBCb2FyZCBhbmQgaW1hZ2VyeSB3b27igJl0IGxvYWQgdW50aWwgeW91IHNpZ24gaW4gYWdhaW4uJ1xyXG4gICAgICAgIDogYFlvdXIgQXJjR0lTIHNpZ24taW4gcnVucyBvdXQgYXQgJHtoaG1tKHN0LnVudGlsKX0uIFNpZ24gaW4gYWdhaW4gbm93IHNvIGl0IGRvZXNu4oCZdCBzdG9wIG1pZC1qb2IuYH08L3NwYW4+XHJcbiAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGRpc2FibGVkPXtidXN5fSBvbkNsaWNrPXsoKSA9PiB7IHNldEJ1c3kodHJ1ZSk7IHNpZ25JbkFnYWluKCkudGhlbigoKSA9PiBzZXRCdXN5KGZhbHNlKSkgfX0+e2J1c3kgPyAnT3BlbmluZyBzaWduLWlu4oCmJyA6ICdTaWduIGluIGFnYWluJ308L2J1dHRvbj5cclxuICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3NOYW1lPVwieFwiIG9uQ2xpY2s9eygpID0+IHsgd3JpdGVMYXRlcihrZXkpOyBzZXRIaWRkZW4oa2V5KSB9fT5MYXRlcjwvYnV0dG9uPlxyXG4gICAgPC9kaXY+XHJcbiAgKVxyXG59XHJcblxyXG4vKiogVGhlIGJyb3dzZXIgdGFiIHRpdGxlIGZvbGxvd3MgdGhlIHBhZ2UgKGl0IHNhaWQgXCJJbmNpZGVudCBNYXBcIiBvbiBldmVyeSBwYWdlKS4gKi9cclxuZnVuY3Rpb24gcGFnZVRpdGxlICgpOiBzdHJpbmcge1xyXG4gIGNvbnN0IHN0OiBhbnkgPSBnZXRBcHBTdG9yZSgpLmdldFN0YXRlKClcclxuICBjb25zdCBpZCA9IHN0Py5hcHBSdW50aW1lSW5mbz8uY3VycmVudFBhZ2VJZFxyXG4gIGNvbnN0IGxhYmVsID0gaWQgJiYgc3Q/LmFwcENvbmZpZz8ucGFnZXM/LltpZF0/LmxhYmVsXHJcbiAgY29uc3QgYXBwID0gc3Q/LmFwcENvbmZpZz8uYXR0cmlidXRlcz8udGl0bGUgfHwgJydcclxuICByZXR1cm4gbGFiZWwgPyAoYXBwICYmIGFwcCAhPT0gbGFiZWwgPyBgJHtsYWJlbH0gwrcgJHthcHB9YCA6IGxhYmVsKSA6ICcnXHJcbn1cclxuXHJcbmxldCBmZWVkYmFja1VybCA9ICcnXHJcblxyXG5leHBvcnQgY29uc3QgTWVudUhlbHBlciA9IChwcm9wczogeyBmZWVkYmFja1VybD86IHN0cmluZyB9KSA9PiB7XHJcbiAgZmVlZGJhY2tVcmwgPSBwcm9wcy5mZWVkYmFja1VybCB8fCAnJ1xyXG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICB3YXRjaEVycm9ycygpXHJcbiAgICBjb25zdCBzY2FuID0gKCkgPT4gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJy5qaW11LWRyYXdlcicpLmZvckVhY2gob25EcmF3ZXIpXHJcbiAgICBjb25zdCBtbyA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKHNjYW4pXHJcbiAgICBtby5vYnNlcnZlKGRvY3VtZW50LmJvZHksIHsgY2hpbGRMaXN0OiB0cnVlLCBzdWJ0cmVlOiB0cnVlIH0pXHJcbiAgICBzY2FuKClcclxuICAgIC8vIHRhYiB0aXRsZTogb24gZXZlcnkgc3RvcmUgY2hhbmdlIChjaGVhcDogb25seSB3cml0ZXMgd2hlbiBpdCBkaWZmZXJzOyBFeEIgbWF5IHNldCBpdHMgb3duIGFmdGVyIGEgcGFnZSBjaGFuZ2UpXHJcbiAgICBjb25zdCBzZXRUaXRsZSA9ICgpID0+IHsgY29uc3QgdCA9IHBhZ2VUaXRsZSgpOyBpZiAodCAmJiBkb2N1bWVudC50aXRsZSAhPT0gdCkgZG9jdW1lbnQudGl0bGUgPSB0IH1cclxuICAgIHNldFRpdGxlKClcclxuICAgIGNvbnN0IHVuc3ViID0gZ2V0QXBwU3RvcmUoKS5zdWJzY3JpYmUoc2V0VGl0bGUpXHJcbiAgICByZXR1cm4gKCkgPT4geyBtby5kaXNjb25uZWN0KCk7IHVuc3ViKCkgfVxyXG4gIH0sIFtdKVxyXG4gIHJldHVybiA8UmVhY3QuRnJhZ21lbnQ+PHN0eWxlPntNRU5VX0NTUyArIEZFRURCQUNLX0NTU308L3N0eWxlPjxTZXNzaW9uQmFubmVyIC8+PC9SZWFjdC5GcmFnbWVudD5cclxufVxyXG4iLCIvKipcclxuICogT25lIHNpZ24taW4gYXQgdGhlIHN0YXJ0ICgyMDI2LTExLTA0LCBiYXRjaCA3OyBDb2R5IGFmdGVyIHRoZSBTYW0gcnVuIDIgd2Fsa3Rocm91Z2gpLlxyXG4gKlxyXG4gKiBXUkkgY3JldyBhbHdheXMgaGF2ZSBhIFdSSSBBcmNHSVMgYWNjb3VudDsgYW55b25lIGVsc2UgdXNlcyB0aGUgR2F0ZXdheSBhcHAuIFRoZSBpbmNpZGVudCBtYXAgaXNcclxuICogcHVibGljLCBzbyB0aGUgRmllbGQgQXBwIHVzZWQgdG8gb3BlbiB3aXRob3V0IGEgc2lnbi1pbiBhbmQgdGhlIG9yZy1vbmx5IHBhZ2VzIChJbmNpZGVudCBCb2FyZCxcclxuICogRHJvbmUgT3J0aG9zLCAzNjBzKSB0aGVuIGhpdCBcIkFyY0dJUyBzaWduLWluIG5lZWRlZFwiLiBXaGVuIHRoZSBwaG9uZSBoYXMgbm8gQXJjR0lTIHNlc3Npb24gdGhpc1xyXG4gKiBjb3ZlcnMgdGhlIGFwcCB3aXRoIG9uZSBTaWduIGluIHNjcmVlbi4gRXhCJ3MgT0F1dGggc2lnbi1pbiBrZWVwcyBhIHJlZnJlc2ggdG9rZW4gaW4gbG9jYWxTdG9yYWdlXHJcbiAqIChleGJfYXV0aCksIHNvIGl0IGxhc3RzIG9uIHRoZSBwaG9uZSAodGhlIHRva2VuIGlzIHJlZnJlc2hlZCBldmVyeSAyMCBtaW4pIHVudGlsIHRoZSByZWZyZXNoIHRva2VuXHJcbiAqIGV4cGlyZXMgb3Igc29tZW9uZSBzaWducyBvdXQuXHJcbiAqXHJcbiAqIExpdmVzIGluIHRoZSBMT0cgMjE0IHdpZGdldCBiZWNhdXNlIHRoYXQgb25lIGlzIG1vdW50ZWQgb24gZXZlcnkgcGFnZSAoaGVhZGVyKS4gTmV2ZXIgYmxvY2tzXHJcbiAqIG9mZmxpbmUgKHRoZSBwaG9uZSBrZWVwcyB3b3JraW5nIG9uIGl0cyBjYWNoZWQgcGFnZXMpLCBpbiB0aGUgYnVpbGRlciwgb3Igd2hlblxyXG4gKiBsb2NhbFN0b3JhZ2Uud3JpX3NpZ25pbl9za2lwID09PSAnMScgKHRoZSBQbGF5d3JpZ2h0IHN1aXRlOiB0aGlzIHNjcmVlbiBpcyBjb252ZW5pZW5jZSwgbm90XHJcbiAqIHNlY3VyaXR5OyB0aGUgb3JnLW9ubHkgbGF5ZXJzIHN0aWxsIG5lZWQgdGhlIGFjY291bnQpLlxyXG4gKi9cclxuaW1wb3J0IHsgUmVhY3QsIFNlc3Npb25NYW5hZ2VyLCBnZXRBcHBTdG9yZSB9IGZyb20gJ2ppbXUtY29yZSdcclxuXHJcbmNvbnN0IEdBVEVXQVkgPSAnaHR0cHM6Ly93d3cud2hpdGV3YXRlcnJlc2N1ZS5jb20vZ2F0ZXdheSdcclxuY29uc3QgU0VUVExFX01TID0gMjUwMCAgIC8vIEV4QiByZXN0b3JlcyAvIHJlZnJlc2hlcyBhIHN0b3JlZCBzZXNzaW9uIG9uIGxvYWQ6IGdpdmUgaXQgYSBtb21lbnRcclxuXHJcbmNvbnN0IENTUyA9IGBcclxuLndyaS1zaWd7cG9zaXRpb246Zml4ZWQ7aW5zZXQ6MDt6LWluZGV4OjEwMTAwO2JhY2tncm91bmQ6IzE3MTkxOTtjb2xvcjojZjBmMGYwO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtwYWRkaW5nOjI0cHg7Zm9udDoxNnB4LzEuNDUgc3lzdGVtLXVpLHNhbnMtc2VyaWZ9XHJcbi53cmktc2lnLWJveHttYXgtd2lkdGg6NDIwcHg7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOmNlbnRlcn1cclxuLndyaS1zaWcgaDF7Zm9udDo4MDAgMjRweC8xLjIgc3lzdGVtLXVpLHNhbnMtc2VyaWY7bWFyZ2luOjAgMCAxMHB4fVxyXG4ud3JpLXNpZyBwe21hcmdpbjowIDAgMjJweDtjb2xvcjojZDFkNWRifVxyXG4ud3JpLXNpZy1idG57d2lkdGg6MTAwJTttaW4taGVpZ2h0OjU4cHg7Ym9yZGVyOjA7Ym9yZGVyLXJhZGl1czoxNHB4O2JhY2tncm91bmQ6I0VDMjMyOTtjb2xvcjojZmZmO2ZvbnQ6ODAwIDE4cHggc3lzdGVtLXVpLHNhbnMtc2VyaWY7Y3Vyc29yOnBvaW50ZXI7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO2dhcDoxMHB4fVxyXG4ud3JpLXNpZy1idG46ZGlzYWJsZWR7b3BhY2l0eTouN31cclxuLndyaS1zaWctc3Bpbnt3aWR0aDoxOHB4O2hlaWdodDoxOHB4O2JvcmRlcjozcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwuNCk7Ym9yZGVyLXRvcC1jb2xvcjojZmZmO2JvcmRlci1yYWRpdXM6NTAlO2FuaW1hdGlvbjp3cmlTaWdTcGluIC44cyBsaW5lYXIgaW5maW5pdGV9XHJcbkBrZXlmcmFtZXMgd3JpU2lnU3Bpbnt0b3t0cmFuc2Zvcm06cm90YXRlKDM2MGRlZyl9fVxyXG4ud3JpLXNpZy1hbHR7ZGlzcGxheTpibG9jazttYXJnaW4tdG9wOjIycHg7cGFkZGluZzoxNHB4O2JvcmRlcjoxcHggc29saWQgIzU1NTk1YTtib3JkZXItcmFkaXVzOjE0cHg7Y29sb3I6I2YwZjBmMDt0ZXh0LWRlY29yYXRpb246bm9uZTtmb250LXdlaWdodDo3MDB9XHJcbi53cmktc2lnLWFsdCBzbWFsbHtkaXNwbGF5OmJsb2NrO2ZvbnQtd2VpZ2h0OjUwMDtjb2xvcjojYjhiY2JjO21hcmdpbi10b3A6M3B4fVxyXG4ud3JpLXNpZy1lcnJ7bWFyZ2luLXRvcDoxNHB4O2NvbG9yOiNmY2E1YTU7Zm9udC1zaXplOjE0cHh9XHJcbmBcclxuXHJcbmNvbnN0IHNraXAgPSAoKTogYm9vbGVhbiA9PiB7XHJcbiAgdHJ5IHsgaWYgKGxvY2FsU3RvcmFnZS5nZXRJdGVtKCd3cmlfc2lnbmluX3NraXAnKSA9PT0gJzEnKSByZXR1cm4gdHJ1ZSB9IGNhdGNoIChlKSB7fVxyXG4gIGNvbnN0IGpjID0gKHdpbmRvdyBhcyBhbnkpLmppbXVDb25maWdcclxuICByZXR1cm4gISEoamMgJiYgamMuaXNJbkJ1aWxkZXIpXHJcbn1cclxuY29uc3Qgc2lnbmVkSW4gPSAoKTogYm9vbGVhbiA9PiB7XHJcbiAgdHJ5IHsgaWYgKFNlc3Npb25NYW5hZ2VyLmdldEluc3RhbmNlKCkuZ2V0TWFpblNlc3Npb24oKSkgcmV0dXJuIHRydWUgfSBjYXRjaCAoZSkge31cclxuICByZXR1cm4gISEoZ2V0QXBwU3RvcmUoKS5nZXRTdGF0ZSgpIGFzIGFueSk/LnVzZXI/LnVzZXJuYW1lXHJcbn1cclxuXHJcbmV4cG9ydCBjb25zdCBTaWduSW5HYXRlID0gKCkgPT4ge1xyXG4gIGNvbnN0IFtuZWVkLCBzZXROZWVkXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtidXN5LCBzZXRCdXN5XSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtlcnIsIHNldEVycl0gPSBSZWFjdC51c2VTdGF0ZSgnJylcclxuXHJcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGlmIChza2lwKCkpIHJldHVyblxyXG4gICAgY29uc3QgY2hlY2sgPSAoKSA9PiBzZXROZWVkKG5hdmlnYXRvci5vbkxpbmUgJiYgIXNpZ25lZEluKCkpXHJcbiAgICBjb25zdCB0ID0gc2V0VGltZW91dChjaGVjaywgU0VUVExFX01TKVxyXG4gICAgY29uc3QgdW5zdWIgPSBnZXRBcHBTdG9yZSgpLnN1YnNjcmliZSgoKSA9PiB7IGlmIChzaWduZWRJbigpKSBzZXROZWVkKGZhbHNlKSB9KVxyXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ29ubGluZScsIGNoZWNrKVxyXG4gICAgcmV0dXJuICgpID0+IHsgY2xlYXJUaW1lb3V0KHQpOyB1bnN1YigpOyB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignb25saW5lJywgY2hlY2spIH1cclxuICB9LCBbXSlcclxuXHJcbiAgaWYgKCFuZWVkKSByZXR1cm4gbnVsbFxyXG5cclxuICBjb25zdCBvblNpZ25JbiA9ICgpID0+IHtcclxuICAgIHNldEJ1c3kodHJ1ZSk7IHNldEVycignJylcclxuICAgIC8vIHJlZGlyZWN0LCBub3QgYSBwb3B1cDogcG9wdXBzIGJyZWFrIGluIGEgaG9tZS1zY3JlZW4gKHN0YW5kYWxvbmUpIGFwcFxyXG4gICAgU2Vzc2lvbk1hbmFnZXIuZ2V0SW5zdGFuY2UoKS5zaWduSW4oeyBwb3B1cDogZmFsc2UsIGZyb21Vcmw6IHdpbmRvdy5sb2NhdGlvbi5ocmVmIH0pXHJcbiAgICAgIC50aGVuKCgpID0+IHsgc2V0QnVzeShmYWxzZSk7IHNldE5lZWQoIXNpZ25lZEluKCkpIH0pXHJcbiAgICAgIC5jYXRjaCgoZTogYW55KSA9PiB7IHNldEJ1c3koZmFsc2UpOyBzZXRFcnIoJ1NpZ24taW4gZGlkbuKAmXQgZmluaXNoJyArIChlICYmIGUubWVzc2FnZSA/ICc6ICcgKyBlLm1lc3NhZ2UgOiAnJykgKyAnLiBUcnkgYWdhaW4uJykgfSlcclxuICB9XHJcblxyXG4gIHJldHVybiAoXHJcbiAgICA8ZGl2IGNsYXNzTmFtZT1cIndyaS1zaWdcIiByb2xlPVwiZGlhbG9nXCIgYXJpYS1sYWJlbD1cIlNpZ24gaW4gdG8gdGhlIFdSSSBGaWVsZCBBcHBcIj5cclxuICAgICAgPHN0eWxlPntDU1N9PC9zdHlsZT5cclxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3cmktc2lnLWJveFwiPlxyXG4gICAgICAgIDxoMT5TaWduIGluIHRvIHRoZSBXUkkgRmllbGQgQXBwPC9oMT5cclxuICAgICAgICA8cD5Vc2UgeW91ciBXUkkgQXJjR0lTIGFjY291bnQuIFlvdSBvbmx5IGRvIHRoaXMgb25jZTogdGhlIHBob25lIHN0YXlzIHNpZ25lZCBpbi48L3A+XHJcbiAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJ3cmktc2lnLWJ0blwiIGRpc2FibGVkPXtidXN5fSBvbkNsaWNrPXtvblNpZ25Jbn0+XHJcbiAgICAgICAgICB7YnVzeSAmJiA8c3BhbiBjbGFzc05hbWU9XCJ3cmktc2lnLXNwaW5cIiAvPn17YnVzeSA/ICdPcGVuaW5nIHNpZ24taW7igKYnIDogJ1NpZ24gaW4nfVxyXG4gICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgIHtlcnIgJiYgPGRpdiBjbGFzc05hbWU9XCJ3cmktc2lnLWVyclwiPntlcnJ9PC9kaXY+fVxyXG4gICAgICAgIDxhIGNsYXNzTmFtZT1cIndyaS1zaWctYWx0XCIgaHJlZj17R0FURVdBWX0+Tm90IFdSSSBjcmV3PyBVc2UgdGhlIEdhdGV3YXkgYXBwPHNtYWxsPkNvbnRyYWN0b3JzIGFuZCBhZ2VuY2llcyBjaGVjayBpbiB0aGVyZTwvc21hbGw+PC9hPlxyXG4gICAgICA8L2Rpdj5cclxuICAgIDwvZGl2PlxyXG4gIClcclxufVxyXG4iLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9jb3JlX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX19lbW90aW9uX3JlYWN0X2pzeF9ydW50aW1lX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDaGVjayBpZiBtb2R1bGUgZXhpc3RzIChkZXZlbG9wbWVudCBvbmx5KVxuXHRpZiAoX193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0gPT09IHVuZGVmaW5lZCkge1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIG1vZHVsZUlkICsgXCInXCIpO1xuXHRcdGUuY29kZSA9ICdNT0RVTEVfTk9UX0ZPVU5EJztcblx0XHR0aHJvdyBlO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCIvKipcclxuICogSUNTIDIxNCBmbG9hdGluZyBidXR0b24g4oCUIHJ1bnRpbWUuXHJcbiAqXHJcbiAqIEludmlzaWJsZSAxcHggc2xvdCBpbiB0aGUgaGVhZGVyIChzaGFyZWQgYnkgZXZlcnkgcGFnZSkuIFBvcnRhbHMgYVxyXG4gKiBcIkxPRyAyMTRcIiBidXR0b24gdG8gPGJvZHk+LCBkb2NrZWQgaW4gdGhlIGhlYWRlciBiYXIuIFRhcHBpbmcgaXQgb3BlbnNcclxuICogV1JJIEZpZWxkIEZvcm1zJyAyMTQgdGFiICg/ZW1iZWQ9MjE0KSBpbiBhIHBhbmVsOiBmdWxsIHNjcmVlbiBvbiBwaG9uZXMsIGFcclxuICogcmlnaHQtaGFuZCBwYW5lbCBvbiB3aWRlIHNjcmVlbnMuXHJcbiAqXHJcbiAqIEZpZWxkIEZvcm1zIGxpdmVzIG9uIHRoZSBzYW1lIG9yaWdpbiAod2hpdGV3YXRlcnJlc2N1ZS5naXRodWIuaW8vd3JpLXJlY29uKSxcclxuICogc28gdGhlIHBhbmVsIHNoYXJlcyBpdHMgc2F2ZWQgbmFtZSwgaW5jaWRlbnQgUElOIGFuZCBvZmZsaW5lIG91dGJveDogZW50cmllc1xyXG4gKiBzYXZlIG9uIHRoZSBwaG9uZSBmaXJzdCBhbmQgdXBsb2FkIHdoZW4gdGhlcmUncyBzaWduYWwuIFRoZSBpbmNpZGVudCBjb21lc1xyXG4gKiBmcm9tIHRoZSBGaWVsZCBBcHAncyBwaWNrICh3cmlfaW5jaWRlbnRfY2hvaWNlKSBhbmQgdGhlIG5hbWUgZnJvbSB0aGVcclxuICogY2hlY2staW4gKHdyaV9jaGVja2luX3N0YXRlKS4gVGhlIGlmcmFtZSBzdGF5cyBtb3VudGVkIGFmdGVyIHRoZSBmaXJzdCBvcGVuLFxyXG4gKiBzbyBhIHF1aWNrLWxvZyB0YXAgc3RpbGwgc2F2ZXMgKGFuZCB1cGxvYWRzKSBhZnRlciB0aGUgcGFuZWwgaXMgY2xvc2VkLlxyXG4gKlxyXG4gKiBEb2NrZWQgaW4gdGhlIGhlYWRlciAoMjAyNi0xMS0wNCwgUmlsZXkgKyBKb3JkYW4gd2Fsa3Rocm91Z2hzKTogdGhlIGZsb2F0aW5nXHJcbiAqIHJvdW5kIGJ1dHRvbiAoZXZlbiB0dWNrZWQgdG8gYSBzbGltIHRhYiB3aGlsZSB0eXBpbmcsIDIwMjYtMTEtMDMpIHN0aWxsIHRvb2tcclxuICogdGFwcyBtZWFudCBmb3IgZm9ybXMgYW5kIGNvdmVyZWQgXCJTaGFyZSBsaW5rXCIgYW5kIHdvcmstY2hhcnQgcm93cy4gSXQgaXMgbm93IGFcclxuICogcmVkIFwiTE9HIDIxNFwiIHBpbGwgaW4gdGhlIGhlYWRlciBiYXIsIGxlZnQgb2YgdGhlIG1lbnUsIG92ZXIgbm8gcGFnZSBjb250ZW50LlxyXG4gKlxyXG4gKiBBbHNvIGhvc3RzIHRoZSBvbmUtdGltZSBzaWduLWluIHNjcmVlbiAoc2lnbmluLWdhdGUudHN4LCBiYXRjaCA3KTogdGhpcyB3aWRnZXQgaXMgb24gZXZlcnkgcGFnZS5cclxuICovXHJcbmltcG9ydCB7IFJlYWN0LCBSZWFjdERPTSwgZ2V0QXBwU3RvcmUsIGppbXVIaXN0b3J5LCB0eXBlIEFsbFdpZGdldFByb3BzIH0gZnJvbSAnamltdS1jb3JlJ1xyXG5pbXBvcnQgeyBTaWduSW5HYXRlIH0gZnJvbSAnLi9zaWduaW4tZ2F0ZSdcclxuaW1wb3J0IHsgTWVudUhlbHBlciB9IGZyb20gJy4vbWVudS1oZWxwZXInXHJcbmltcG9ydCB7IEZyYW1lVW5sb2FkZXIgfSBmcm9tICcuL2ZyYW1lLXVubG9hZGVyJ1xyXG5cclxuaW50ZXJmYWNlIENvbmZpZyB7XHJcbiAgZm9ybXNVcmw/OiBzdHJpbmdcclxuICBoaWRlUGFnZXM/OiBzdHJpbmdbXSAgIC8vIHBhZ2UgaWRzIHdpdGggbm8gYnV0dG9uIChkZWZhdWx0OiB0aGUgQ2hlY2sgSW4gcGFnZSlcclxuICByaWdodD86IG51bWJlciAgICAgICAgIC8vIHB4IGZyb20gdGhlIHJpZ2h0IGVkZ2U6IGNsZWFycyB0aGUgaGVhZGVyJ3MgbWVudSBidXR0b24gKGRlZmF1bHQgNTIpXHJcbiAgbWFwUGFnZT86IHN0cmluZyAgICAgICAvLyB0aGUgSW5jaWRlbnQgTWFwIHBhZ2UgXCJTaG93IG9uIG1hcFwiIGdvZXMgdG8gKGRlZmF1bHQgcGFnZV8yKVxyXG4gIGZvcm1zUGFnZT86IHN0cmluZyAgICAgLy8gdGhlIEZvcm1zIHBhZ2UgXCJDb25maXJtIHRvZGF5J3MgaG91cnNcIiBvcGVucyB0aGUgVGltZSBUcmFja2VyIG9uIChkZWZhdWx0IHBhZ2VfMylcclxuICBmZWVkYmFja1VybD86IHN0cmluZyAgIC8vIHRoZSBMb2dpc3RpY3Mgd2ViIGFwcCBcIlJlcG9ydCBhIHByb2JsZW0gLyBTaGFyZSBhbiBpZGVhXCIgcG9zdHMgdG8gKGZlZWRiYWNrLnRzeCBkZWZhdWx0KVxyXG59XHJcblxyXG5jb25zdCBERUZBVUxUX0ZPUk1TID0gJ2h0dHBzOi8vd2hpdGV3YXRlcnJlc2N1ZS5naXRodWIuaW8vd3JpLXJlY29uLydcclxuXHJcbmNvbnN0IENTUyA9IGBcclxuLndyaS0yMTQtZmFie3Bvc2l0aW9uOmZpeGVkO3JpZ2h0OnZhcigtLXdyaTIxNC1yaWdodCk7dG9wOmNhbGMoZW52KHNhZmUtYXJlYS1pbnNldC10b3AsMHB4KSArIDhweCk7ei1pbmRleDoxMDA0MDttaW4td2lkdGg6NjJweDtoZWlnaHQ6NDBweDtib3JkZXItcmFkaXVzOjIwcHg7Ym9yZGVyOjJweCBzb2xpZCAjZmZmO2JhY2tncm91bmQ6I0VDMjMyOTtjb2xvcjojZmZmO2ZvbnQ6ODAwIDE1cHgvMSBzeXN0ZW0tdWksc2Fucy1zZXJpZjtsZXR0ZXItc3BhY2luZzouM3B4O2JveC1zaGFkb3c6MCAycHggNnB4IHJnYmEoMCwwLDAsLjQpO2N1cnNvcjpwb2ludGVyO2Rpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpjZW50ZXI7cGFkZGluZzowIDhweH1cclxuLndyaS0yMTQtZmFiIC5se2Rpc3BsYXk6YmxvY2s7Zm9udDo3MDAgOXB4LzEgc3lzdGVtLXVpLHNhbnMtc2VyaWY7bGV0dGVyLXNwYWNpbmc6LjNweDttYXJnaW4tYm90dG9tOjFweH1cclxuLyogcGhvbmVzOiB0aGUgaGVhZGVyIGxvZ28ncyBpbWFnZSBzaXRzIGxlZnQgaW4gaXRzIGJveCBzbyB0aGUgcGlsbCBkb2Vzbid0IGNvdmVyIGl0cyAyNC1ob3VyIG51bWJlciAoYmF0Y2ggNykgKi9cclxuQG1lZGlhKG1heC13aWR0aDo2NDBweCl7W2RhdGEtd2lkZ2V0aWQ9XCJ3aWRnZXRfOVwiXSBpbWd7b2JqZWN0LXBvc2l0aW9uOmxlZnQgY2VudGVyIWltcG9ydGFudH19XHJcbi53cmktMjE0LWZhYi5va3tiYWNrZ3JvdW5kOiMxNmEzNGF9XHJcbi53cmktMjE0LWZhYjphY3RpdmV7dHJhbnNmb3JtOnNjYWxlKC45NSl9XHJcbi53cmktMjE0LXBhbmVse3Bvc2l0aW9uOmZpeGVkO3otaW5kZXg6MTAwNjA7YmFja2dyb3VuZDojMTcxOTE5O2Rpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47Ym94LXNoYWRvdzowIDAgMjRweCByZ2JhKDAsMCwwLC42KTt0b3A6MDtib3R0b206MDtyaWdodDowO3dpZHRoOjQ0MHB4O21heC13aWR0aDoxMDB2d31cclxuQG1lZGlhKG1heC13aWR0aDo3MDBweCl7LndyaS0yMTQtcGFuZWx7bGVmdDowO3dpZHRoOmF1dG99fVxyXG4ud3JpLTIxNC1wYW5lbC5jbG9zZWR7ZGlzcGxheTpub25lfVxyXG4ud3JpLTIxNC1iYXJ7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTBweDtiYWNrZ3JvdW5kOiMzQTNDM0M7Y29sb3I6I2ZmZjtwYWRkaW5nOjEwcHggMTJweDtwYWRkaW5nLXRvcDpjYWxjKDEwcHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LXRvcCwwcHgpKX1cclxuLndyaS0yMTQtYmFyIGJ7ZmxleDoxO2ZvbnQ6NzAwIDE2cHggc3lzdGVtLXVpLHNhbnMtc2VyaWZ9XHJcbi53cmktMjE0LWJhciBhe2NvbG9yOiNkMWQ1ZGI7Zm9udDo2MDAgMTNweCBzeXN0ZW0tdWksc2Fucy1zZXJpZjt0ZXh0LWRlY29yYXRpb246dW5kZXJsaW5lfVxyXG4ud3JpLTIxNC14e2JhY2tncm91bmQ6IzFjMWUyMTtjb2xvcjojZmZmO2JvcmRlcjoxcHggc29saWQgIzU1NTk1YTtib3JkZXItcmFkaXVzOjE4cHg7cGFkZGluZzo3cHggMTRweDtmb250OjcwMCAxNHB4IHN5c3RlbS11aSxzYW5zLXNlcmlmO2N1cnNvcjpwb2ludGVyfVxyXG4ud3JpLTIxNC1ib2R5e3Bvc2l0aW9uOnJlbGF0aXZlO2ZsZXg6MX1cclxuLndyaS0yMTQtYm9keSBpZnJhbWV7cG9zaXRpb246YWJzb2x1dGU7aW5zZXQ6MDt3aWR0aDoxMDAlO2hlaWdodDoxMDAlO2JvcmRlcjowO2JhY2tncm91bmQ6IzE3MTkxOX1cclxuLndyaS0yMTQtbG9hZHtwb3NpdGlvbjphYnNvbHV0ZTtpbnNldDowO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtnYXA6MTBweDtjb2xvcjojZDFkNWRiO2ZvbnQ6NjAwIDE0cHggc3lzdGVtLXVpLHNhbnMtc2VyaWY7YmFja2dyb3VuZDojMTcxOTE5fVxyXG4ud3JpLTIxNC1zcGlue3dpZHRoOjE4cHg7aGVpZ2h0OjE4cHg7Ym9yZGVyOjNweCBzb2xpZCAjNTU1OTVhO2JvcmRlci10b3AtY29sb3I6I0VDMjMyOTtib3JkZXItcmFkaXVzOjUwJTthbmltYXRpb246d3JpMjE0c3BpbiAuOHMgbGluZWFyIGluZmluaXRlfVxyXG5Aa2V5ZnJhbWVzIHdyaTIxNHNwaW57dG97dHJhbnNmb3JtOnJvdGF0ZSgzNjBkZWcpfX1cclxuLndyaS0yMTQtc3RhbGV7ZmxleC1kaXJlY3Rpb246Y29sdW1uO2dhcDoxNHB4O3BhZGRpbmc6MjRweDt0ZXh0LWFsaWduOmNlbnRlcjtsaW5lLWhlaWdodDoxLjQ1fVxyXG5gXHJcblxyXG5jb25zdCByZWFkSnNvbiA9IChrOiBzdHJpbmcpOiBhbnkgPT4geyB0cnkgeyByZXR1cm4gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbShrKSB8fCAnbnVsbCcpIH0gY2F0Y2ggKGUpIHsgcmV0dXJuIG51bGwgfSB9XHJcblxyXG4vKiogVGhlIGluY2lkZW50IHRoZSBjcmV3IHBpY2tlZCBpbiB0aGUgRmllbGQgQXBwIChlbHNlID9pbmNpZGVudD0gb24gdGhlIFVSTCkuICovXHJcbmNvbnN0IHBpY2tlZEluY2lkZW50ID0gKCk6IHN0cmluZyA9PiB7XHJcbiAgY29uc3QgYyA9IHJlYWRKc29uKCd3cmlfaW5jaWRlbnRfY2hvaWNlJylcclxuICBpZiAoYyAmJiBjLmlkICYmIGMuZXhwaXJlcyA+IERhdGUubm93KCkpIHJldHVybiBTdHJpbmcoYy5pZClcclxuICBjb25zdCBtID0gL1s/Jl1pbmNpZGVudD0oW14mI10rKS8uZXhlYyh3aW5kb3cubG9jYXRpb24uc2VhcmNoKVxyXG4gIHJldHVybiBtID8gZGVjb2RlVVJJQ29tcG9uZW50KG1bMV0pIDogJydcclxufVxyXG5jb25zdCBjaGVja2VkSW5OYW1lID0gKCk6IHN0cmluZyA9PiB7XHJcbiAgY29uc3QgcyA9IHJlYWRKc29uKCd3cmlfY2hlY2tpbl9zdGF0ZScpXHJcbiAgcmV0dXJuIHMgJiYgcy5uYW1lID8gU3RyaW5nKHMubmFtZSkgOiAnJ1xyXG59XHJcblxyXG5jb25zdCB3YWl0ID0gKG1zOiBudW1iZXIpID0+IG5ldyBQcm9taXNlKHJlc29sdmUgPT4gc2V0VGltZW91dChyZXNvbHZlLCBtcykpXHJcblxyXG4vKiogQnJpbmcgdGhpcyBwaG9uZSdzIEZpZWxkIEZvcm1zIHNlcnZpY2Ugd29ya2VyIHVwIHRvIGRhdGUgYmVmb3JlIHRoZSBwYW5lbFxyXG4gKiAgbG9hZHMgKHNhbWUgb3JpZ2luLCBzbyB0aGUgRmllbGQgQXBwIGNhbiBhc2spLiBBIHBob25lIHRoYXQgbGFzdCBvcGVuZWRcclxuICogIEZpZWxkIEZvcm1zIHdlZWtzIGFnbywgb24gd2VhayBzaWduYWwsIHdvdWxkIG90aGVyd2lzZSBnZXQgaXRzIG9sZCBjYWNoZWRcclxuICogIHBhZ2UgLS0gdGhlIFJlY29uIHN0ZXBzIC0tIGluIHRoZSAyMTQgcGFuZWwuIEdpdmVzIHVwIGFmdGVyIH4xMiBzLiAqL1xyXG5jb25zdCBmcmVzaGVuRm9ybXMgPSBhc3luYyAoZm9ybXM6IHN0cmluZyk6IFByb21pc2U8dm9pZD4gPT4ge1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCBzdyA9IG5hdmlnYXRvci5zZXJ2aWNlV29ya2VyXHJcbiAgICBpZiAoIXN3IHx8ICFuYXZpZ2F0b3Iub25MaW5lKSByZXR1cm5cclxuICAgIGNvbnN0IHJlZyA9IGF3YWl0IHN3LmdldFJlZ2lzdHJhdGlvbihuZXcgVVJMKGZvcm1zKS5wYXRobmFtZSlcclxuICAgIGlmICghcmVnKSByZXR1cm5cclxuICAgIGF3YWl0IFByb21pc2UucmFjZShbcmVnLnVwZGF0ZSgpLCB3YWl0KDgwMDApXSlcclxuICAgIGNvbnN0IG5leHQgPSByZWcuaW5zdGFsbGluZyB8fCByZWcud2FpdGluZ1xyXG4gICAgaWYgKCFuZXh0KSByZXR1cm5cclxuICAgIGF3YWl0IFByb21pc2UucmFjZShbXHJcbiAgICAgIG5ldyBQcm9taXNlPHZvaWQ+KHJlc29sdmUgPT4ge1xyXG4gICAgICAgIGNvbnN0IGRvbmUgPSAoKSA9PiB7IGlmIChuZXh0LnN0YXRlID09PSAnYWN0aXZhdGVkJyB8fCBuZXh0LnN0YXRlID09PSAncmVkdW5kYW50JykgcmVzb2x2ZSgpIH1cclxuICAgICAgICBuZXh0LmFkZEV2ZW50TGlzdGVuZXIoJ3N0YXRlY2hhbmdlJywgZG9uZSk7IGRvbmUoKVxyXG4gICAgICB9KSxcclxuICAgICAgd2FpdCg0MDAwKVxyXG4gICAgXSlcclxuICB9IGNhdGNoIChlKSB7fVxyXG59XHJcblxyXG4vKiogVHJ1ZSB3aGVuIHRoZSBwYW5lbCBob2xkcyB0aGUgMjE0LW9ubHkgcGFnZSAoRmllbGQgRm9ybXMgMjAyNi0xMC0zMS0zKykuICovXHJcbmNvbnN0IGlzRW1iZWQyMTQgPSAoZjogSFRNTElGcmFtZUVsZW1lbnQgfCBudWxsKTogYm9vbGVhbiA9PiB7XHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IHcgPSBmPy5jb250ZW50V2luZG93IGFzIGFueVxyXG4gICAgcmV0dXJuICEhKHcgJiYgdy5DT05GSUcgJiYgdy5DT05GSUcuUVVJQ0tfMjE0ICYmIHcuZG9jdW1lbnQuYm9keS5jbGFzc0xpc3QuY29udGFpbnMoJ2VtYmVkJykpXHJcbiAgfSBjYXRjaCAoZSkgeyByZXR1cm4gdHJ1ZSB9ICAgLy8gbm90IHJlYWRhYmxlIChhbm90aGVyIG9yaWdpbik6IHRydXN0IGl0XHJcbn1cclxuXHJcbmNvbnN0IFdpZGdldCA9IChwcm9wczogQWxsV2lkZ2V0UHJvcHM8Q29uZmlnPikgPT4ge1xyXG4gIGNvbnN0IGNmZyA9IChwcm9wcy5jb25maWcgfHwge30pIGFzIENvbmZpZ1xyXG4gIGNvbnN0IGZvcm1zID0gY2ZnLmZvcm1zVXJsIHx8IERFRkFVTFRfRk9STVNcclxuICBjb25zdCBoaWRlID0gY2ZnLmhpZGVQYWdlcyB8fCBbJ3BhZ2VfMTAnXVxyXG5cclxuICBjb25zdCBbcGFnZUlkLCBzZXRQYWdlSWRdID0gUmVhY3QudXNlU3RhdGU8c3RyaW5nPigoKSA9PiAoZ2V0QXBwU3RvcmUoKS5nZXRTdGF0ZSgpIGFzIGFueSk/LmFwcFJ1bnRpbWVJbmZvPy5jdXJyZW50UGFnZUlkKVxyXG4gIGNvbnN0IFtvcGVuLCBzZXRPcGVuXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtzcmMsIHNldFNyY10gPSBSZWFjdC51c2VTdGF0ZSgnJykgICAgICAgICAgLy8gJycgdW50aWwgdGhlIGZpcnN0IG9wZW5cclxuICBjb25zdCBbbG9hZGluZywgc2V0TG9hZGluZ10gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbb2ssIHNldE9rXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtzdGFsZSwgc2V0U3RhbGVdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpICAgLy8gdGhlIHBhbmVsIGdvdCBhbiBvbGQgRmllbGQgRm9ybXMgcGFnZVxyXG4gIGNvbnN0IFtvcGVuaW5nLCBzZXRPcGVuaW5nXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IGZyYW1lID0gUmVhY3QudXNlUmVmPEhUTUxJRnJhbWVFbGVtZW50PihudWxsKVxyXG4gIGNvbnN0IG9rVGltZXIgPSBSZWFjdC51c2VSZWY8YW55PihudWxsKVxyXG5cclxuICAvLyBmb2xsb3cgcGFnZSBjaGFuZ2VzICh0aGUgc2xvdCBpcyBpbiB0aGUgaGVhZGVyLCBzbyBpdCBuZXZlciByZW1vdW50cylcclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgY29uc3Qgc3RvcmUgPSBnZXRBcHBTdG9yZSgpXHJcbiAgICByZXR1cm4gc3RvcmUuc3Vic2NyaWJlKCgpID0+IHtcclxuICAgICAgY29uc3QgcCA9IChzdG9yZS5nZXRTdGF0ZSgpIGFzIGFueSk/LmFwcFJ1bnRpbWVJbmZvPy5jdXJyZW50UGFnZUlkXHJcbiAgICAgIHNldFBhZ2VJZChwcmV2ID0+IHByZXYgPT09IHAgPyBwcmV2IDogcClcclxuICAgIH0pXHJcbiAgfSwgW10pXHJcblxyXG4gIC8vIFwiU2hvdyBvbiBtYXBcIiBmcm9tIHRoZSBEcm9uZSBPcnRob3MgLyAzNjAgcGFnZXMgKGJhdGNoIDgpOiBwYXJrIGl0IGZvciB0aGUgaW5jaWRlbnQgbWFwIHdpZGdldCAod2hpY2ggbWF5XHJcbiAgLy8gbm90IGJlIG1vdW50ZWQgeWV0KSBhbmQgZ28gdG8gdGhlIEluY2lkZW50IE1hcCBwYWdlOyBzaG93LW9uLW1hcC50cyBpbiBpbmNpZGVudC1zY29wZSBydW5zIGl0IHRoZXJlXHJcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGNvbnN0IG9uTXNnID0gKGU6IE1lc3NhZ2VFdmVudCkgPT4ge1xyXG4gICAgICBjb25zdCBkID0gZS5kYXRhIGFzIGFueVxyXG4gICAgICBpZiAoZS5vcmlnaW4gIT09IHdpbmRvdy5sb2NhdGlvbi5vcmlnaW4gfHwgIWQgfHwgZC50eXBlICE9PSAnd3JpLXNob3ctb24tbWFwJykgcmV0dXJuXHJcbiAgICAgIDsod2luZG93IGFzIGFueSkuX193cmlTaG93T25NYXAgPSB7IC4uLmQsIGF0OiBEYXRlLm5vdygpIH1cclxuICAgICAgdHJ5IHsgamltdUhpc3RvcnkuY2hhbmdlUGFnZShjZmcubWFwUGFnZSB8fCAncGFnZV8yJykgfSBjYXRjaCAoeCkge31cclxuICAgICAgc2V0VGltZW91dCgoKSA9PiB3aW5kb3cuZGlzcGF0Y2hFdmVudChuZXcgRXZlbnQoJ3dyaS1zaG93LW9uLW1hcCcpKSwgMzAwKVxyXG4gICAgfVxyXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBvbk1zZylcclxuICAgIHJldHVybiAoKSA9PiB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignbWVzc2FnZScsIG9uTXNnKVxyXG4gIH0sIFtdKVxyXG5cclxuICAvLyAyMDI2LTExLTA1IChiYXRjaCAxMSBQYXJ0IEIpOiBcIkNvbmZpcm0gdG9kYXkncyBob3Vyc1wiIGFmdGVyIGNoZWNrLW91dCBhc2tzIGZvciB0aGUgVGltZSBUcmFja2VyLiBHbyB0byB0aGUgRm9ybXNcclxuICAvLyBwYWdlIGFuZCBoYXZlIGl0cyBwYW5lbCBvcGVuIHRoZSBmb3JtIGJ5IG5hbWUgaW4gaXRzIG93biBvdmVybGF5IChpdCB3YWl0cyB1bnRpbCBpdHMgbGlzdCBoYXMgbG9hZGVkKS5cclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgY29uc3Qgb25Nc2cgPSAoZTogTWVzc2FnZUV2ZW50KSA9PiB7XHJcbiAgICAgIGNvbnN0IGQgPSBlLmRhdGEgYXMgYW55XHJcbiAgICAgIGlmIChlLm9yaWdpbiAhPT0gd2luZG93LmxvY2F0aW9uLm9yaWdpbiB8fCAhZCB8fCBkLnR5cGUgIT09ICd3cmktb3Blbi1mb3JtJyB8fCB0eXBlb2YgZC5uYW1lICE9PSAnc3RyaW5nJykgcmV0dXJuXHJcbiAgICAgIGNvbnN0IG5hbWUgPSBkLm5hbWUuc2xpY2UoMCwgODApXHJcbiAgICAgIHRyeSB7IGppbXVIaXN0b3J5LmNoYW5nZVBhZ2UoY2ZnLmZvcm1zUGFnZSB8fCAncGFnZV8zJykgfSBjYXRjaCAoeCkge31cclxuICAgICAgLy8gdGhlIEZvcm1zIHBhbmVsIG1heSBzdGlsbCBiZSBsb2FkaW5nIChhIGZpcnN0IHZpc2l0KTogc2VuZCB1bnRpbCBpdCBhbnN3ZXJzLCBmb3IgdXAgdG8gMTUgc1xyXG4gICAgICBsZXQgdHJpZXMgPSAwLCBhY2tlZCA9IGZhbHNlXHJcbiAgICAgIGNvbnN0IG9uQWNrID0gKGV2OiBNZXNzYWdlRXZlbnQpID0+IHsgaWYgKGV2Lm9yaWdpbiA9PT0gd2luZG93LmxvY2F0aW9uLm9yaWdpbiAmJiAoZXYuZGF0YSBhcyBhbnkpPy50eXBlID09PSAnd3JpLW9wZW4tZm9ybS1hY2snKSBhY2tlZCA9IHRydWUgfVxyXG4gICAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignbWVzc2FnZScsIG9uQWNrKVxyXG4gICAgICBjb25zdCBzZW5kID0gKCkgPT4ge1xyXG4gICAgICAgIGlmIChhY2tlZCB8fCArK3RyaWVzID4gMzApIHsgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBvbkFjayk7IHJldHVybiB9XHJcbiAgICAgICAgY29uc3QgZiA9IFsuLi5kb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCdpZnJhbWUnKV0uZmluZCh4ID0+IC9cXC9wYW5lbHNcXC9mb3Jtc1xcLy8udGVzdCh4LmdldEF0dHJpYnV0ZSgnc3JjJykgfHwgJycpKSBhcyBIVE1MSUZyYW1lRWxlbWVudFxyXG4gICAgICAgIGlmIChmICYmIGYuY29udGVudFdpbmRvdyAmJiBmLmdldENsaWVudFJlY3RzKCkubGVuZ3RoKSBmLmNvbnRlbnRXaW5kb3cucG9zdE1lc3NhZ2UoeyB0eXBlOiAnd3JpLW9wZW4tZm9ybScsIG5hbWUgfSwgd2luZG93LmxvY2F0aW9uLm9yaWdpbilcclxuICAgICAgICBzZXRUaW1lb3V0KHNlbmQsIDUwMClcclxuICAgICAgfVxyXG4gICAgICBzZXRUaW1lb3V0KHNlbmQsIDMwMClcclxuICAgIH1cclxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdtZXNzYWdlJywgb25Nc2cpXHJcbiAgICByZXR1cm4gKCkgPT4gd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBvbk1zZylcclxuICB9LCBbXSlcclxuXHJcbiAgLy8gXCJzYXZlZFwiIGZyb20gdGhlIHBhbmVsOiBmbGFzaCB0aGUgYnV0dG9uIGdyZWVuICh1c2VmdWwgb25jZSBpdCdzIGNsb3NlZClcclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgY29uc3Qgb25Nc2cgPSAoZTogTWVzc2FnZUV2ZW50KSA9PiB7XHJcbiAgICAgIGNvbnN0IGQgPSBlLmRhdGEgYXMgYW55XHJcbiAgICAgIGlmIChlLm9yaWdpbiAhPT0gd2luZG93LmxvY2F0aW9uLm9yaWdpbiB8fCAhZCB8fCBkLnR5cGUgIT09ICd3cmktMjE0JyB8fCBkLmFjdGlvbiAhPT0gJ3NhdmVkJykgcmV0dXJuXHJcbiAgICAgIHNldE9rKHRydWUpXHJcbiAgICAgIGNsZWFyVGltZW91dChva1RpbWVyLmN1cnJlbnQpXHJcbiAgICAgIG9rVGltZXIuY3VycmVudCA9IHNldFRpbWVvdXQoKCkgPT4gc2V0T2soZmFsc2UpLCAzMDAwKVxyXG4gICAgfVxyXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBvbk1zZylcclxuICAgIHJldHVybiAoKSA9PiB7IHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdtZXNzYWdlJywgb25Nc2cpOyBjbGVhclRpbWVvdXQob2tUaW1lci5jdXJyZW50KSB9XHJcbiAgfSwgW10pXHJcblxyXG4gIGNvbnN0IG9uT3BlbiA9IGFzeW5jIChyZXRyeT86IGJvb2xlYW4pID0+IHtcclxuICAgIGlmIChvcGVuaW5nKSByZXR1cm5cclxuICAgIGNvbnN0IGluYyA9IHBpY2tlZEluY2lkZW50KClcclxuICAgIGNvbnN0IG5hbWUgPSBjaGVja2VkSW5OYW1lKClcclxuICAgIGNvbnN0IHdhbnQgPSBgJHtmb3Jtc30/ZW1iZWQ9MjE0JHtpbmMgPyAnJmluY2lkZW50PScgKyBlbmNvZGVVUklDb21wb25lbnQoaW5jKSA6ICcnfSR7bmFtZSA/ICcmbmFtZT0nICsgZW5jb2RlVVJJQ29tcG9uZW50KG5hbWUpIDogJyd9IzIxNGBcclxuICAgIGlmICh3YW50ICE9PSBzcmMgfHwgc3RhbGUgfHwgcmV0cnkpIHsgLy8gZmlyc3Qgb3BlbiwgdGhlIGluY2lkZW50IC8gbmFtZSBjaGFuZ2VkLCBvciBhbiBvbGQgcGFnZVxyXG4gICAgICBzZXRPcGVuaW5nKHRydWUpXHJcbiAgICAgIHNldExvYWRpbmcodHJ1ZSk7IHNldFN0YWxlKGZhbHNlKTsgc2V0T3Blbih0cnVlKVxyXG4gICAgICBhd2FpdCBmcmVzaGVuRm9ybXMoZm9ybXMpXHJcbiAgICAgIHNldE9wZW5pbmcoZmFsc2UpXHJcbiAgICAgIGlmICh3YW50ID09PSBzcmMpIHsgdHJ5IHsgZnJhbWUuY3VycmVudD8uY29udGVudFdpbmRvdz8ubG9jYXRpb24ucmVsb2FkKCkgfSBjYXRjaCAoZSkgeyBzZXRTcmMoJycpOyBzZXRUaW1lb3V0KCgpID0+IHNldFNyYyh3YW50KSwgMCkgfSB9IGVsc2Ugc2V0U3JjKHdhbnQpXHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0cnkgeyBmcmFtZS5jdXJyZW50Py5jb250ZW50V2luZG93Py5wb3N0TWVzc2FnZSh7IHR5cGU6ICd3cmktMjE0JywgYWN0aW9uOiAnb3BlbicgfSwgd2luZG93LmxvY2F0aW9uLm9yaWdpbikgfSBjYXRjaCAoZSkge31cclxuICAgICAgc2V0T3Blbih0cnVlKVxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgY29uc3Qgb25GcmFtZUxvYWQgPSAoKSA9PiB7XHJcbiAgICBzZXRMb2FkaW5nKGZhbHNlKVxyXG4gICAgc2V0U3RhbGUoIWlzRW1iZWQyMTQoZnJhbWUuY3VycmVudCkpXHJcbiAgfVxyXG5cclxuICBjb25zdCBzaG93RmFiID0gIW9wZW4gJiYgIWhpZGUuaW5jbHVkZXMocGFnZUlkKVxyXG4gIGNvbnN0IHZhcnMgPSB7ICctLXdyaTIxNC1yaWdodCc6IGAke2NmZy5yaWdodCA/PyA1Mn1weGAgfSBhcyBSZWFjdC5DU1NQcm9wZXJ0aWVzXHJcblxyXG4gIHJldHVybiBSZWFjdERPTS5jcmVhdGVQb3J0YWwoXHJcbiAgICA8ZGl2IHN0eWxlPXt2YXJzfT5cclxuICAgICAgPHN0eWxlPntDU1N9PC9zdHlsZT5cclxuICAgICAgPFNpZ25JbkdhdGUgLz5cclxuICAgICAgPE1lbnVIZWxwZXIgZmVlZGJhY2tVcmw9e2NmZy5mZWVkYmFja1VybH0gLz5cclxuICAgICAgPEZyYW1lVW5sb2FkZXIgLz5cclxuICAgICAge3Nob3dGYWIgJiYgKFxyXG4gICAgICAgIDxidXR0b24gY2xhc3NOYW1lPXsnd3JpLTIxNC1mYWInICsgKG9rID8gJyBvaycgOiAnJyl9IG9uQ2xpY2s9eygpID0+IHsgb25PcGVuKCkgfX0gdGl0bGU9XCJJQ1MgMjE0IGFjdGl2aXR5IGxvZ1wiIGFyaWEtbGFiZWw9XCJMb2cgYSAyMTQgYWN0aXZpdHkgZW50cnlcIj5cclxuICAgICAgICAgIHtvayA/ICfinJMnIDogPD48c3BhbiBjbGFzc05hbWU9XCJsXCI+TE9HPC9zcGFuPjIxNDwvPn1cclxuICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgKX1cclxuICAgICAgeyhzcmMgfHwgb3BlbmluZykgJiYgKFxyXG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPXsnd3JpLTIxNC1wYW5lbCcgKyAob3BlbiA/ICcnIDogJyBjbG9zZWQnKX0gcm9sZT1cImRpYWxvZ1wiIGFyaWEtbGFiZWw9XCJJQ1MgMjE0IGFjdGl2aXR5IGxvZ1wiPlxyXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3cmktMjE0LWJhclwiPlxyXG4gICAgICAgICAgICA8Yj5JQ1MgMjE0IExvZzwvYj5cclxuICAgICAgICAgICAgey8qIHRoZSBGaWVsZCBBcHAncyBGb3JtcyBwYWdlLCBpbiB0aGUgYXBwIChhIG5ldyB0YWIgb2YgdGhlIHNhbWUgMjE0IGxvb2tlZCBsaWtlIG5vdGhpbmcgaGFwcGVuZWQ6IHBlcnNvbmEgMjAyNi0xMS0wNikgKi99XHJcbiAgICAgICAgICAgIDxhIGhyZWY9XCIjXCIgb25DbGljaz17KGUpID0+IHsgZS5wcmV2ZW50RGVmYXVsdCgpOyBzZXRPcGVuKGZhbHNlKTsgdHJ5IHsgamltdUhpc3RvcnkuY2hhbmdlUGFnZShjZmcuZm9ybXNQYWdlIHx8ICdwYWdlXzMnKSB9IGNhdGNoICh4KSB7fSB9fT5BbGwgZm9ybXM8L2E+XHJcbiAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwid3JpLTIxNC14XCIgb25DbGljaz17KCkgPT4gc2V0T3BlbihmYWxzZSl9PkNsb3NlICYjeDI3MTU7PC9idXR0b24+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLTIxNC1ib2R5XCI+XHJcbiAgICAgICAgICAgIHtzcmMgJiYgPGlmcmFtZSByZWY9e2ZyYW1lfSBzcmM9e3NyY30gdGl0bGU9XCJJQ1MgMjE0IGxvZ1wiIG9uTG9hZD17b25GcmFtZUxvYWR9IC8+fVxyXG4gICAgICAgICAgICB7bG9hZGluZyAmJiA8ZGl2IGNsYXNzTmFtZT1cIndyaS0yMTQtbG9hZFwiPjxzcGFuIGNsYXNzTmFtZT1cIndyaS0yMTQtc3BpblwiIC8+T3BlbmluZyB0aGUgMjE0IGxvZyZoZWxsaXA7PC9kaXY+fVxyXG4gICAgICAgICAgICB7c3RhbGUgJiYgIWxvYWRpbmcgJiYgKFxyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLTIxNC1sb2FkIHdyaS0yMTQtc3RhbGVcIj5cclxuICAgICAgICAgICAgICAgIDxkaXY+VGhlIDIxNCBsb2cgc2F2ZWQgb24gdGhpcyBwaG9uZSBpcyBhbiBvbGQgY29weSwgc28gaXQgY2FuJnJzcXVvO3Qgb3BlbiBoZXJlIHlldC48L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXY+R2V0IHNpZ25hbCwgdGhlbiB0YXAgUmV0cnkuIChPcGVuaW5nIFdSSSBGaWVsZCBGb3JtcyBvbmNlIHdpdGggc2lnbmFsIGFsc28gdXBkYXRlcyBpdC4pPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cIndyaS0yMTQteFwiIGRpc2FibGVkPXtvcGVuaW5nfSBvbkNsaWNrPXsoKSA9PiB7IG9uT3Blbih0cnVlKSB9fT57b3BlbmluZyA/ICdVcGRhdGluZ+KApicgOiAnUmV0cnknfTwvYnV0dG9uPlxyXG4gICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICApfVxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICl9XHJcbiAgICA8L2Rpdj4sXHJcbiAgICBkb2N1bWVudC5ib2R5XHJcbiAgKVxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBXaWRnZXRcclxuXG4gZXhwb3J0IGZ1bmN0aW9uIF9fc2V0X3dlYnBhY2tfcHVibGljX3BhdGhfXyh1cmwpIHsgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB1cmwgfSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==