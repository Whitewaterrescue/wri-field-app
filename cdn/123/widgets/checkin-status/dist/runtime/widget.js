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
/*!***********************************************************************!*\
  !*** ./your-extensions/widgets/checkin-status/src/runtime/widget.tsx ***!
  \***********************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");

/**
 * Check-In Status button — runtime.
 *
 * Invisible layout slot (1px in the header). While checked in, a single
 * compact button renders IN the header where the "WRI Field App" title sits
 * (the title widget is hidden while the button is visible and restored when
 * it goes away): "● On site 3h12m". A tap opens a sheet that says who is
 * checked in, since when and where, with a big Check out button (via the
 * check-in app's JSON API) and Cancel. (2026-11-04, batch 7: the chip sits
 * where a thumb goes for "back", and "6m — CHECK OUT" didn't say what the
 * minutes were; a stray tap now only opens the sheet.)
 *
 * State flow:
 *  - The embedded wri-check-in survey posts {type:'wri-checkin', action,
 *    name, location, time} to window.top on a successful submit. A check-in
 *    saves device state and jumps to the Home page; a check-out clears it.
 *  - State persists in localStorage and is reconciled against ?api=status on
 *    startup (checked out elsewhere → clears; still checked in while landing
 *    on the Check In page → jump to Home).
 *  - On site longer than REMIND_MS → amber pulse as a check-out reminder.
 */

const STORAGE_KEY = 'wri_checkin_state';
const DEFAULT_URL = 'https://script.google.com/macros/s/AKfycbyR4Jppf7ddQ4N1rtNkD-Hhrntm9iYmLuC16jWPwAiv9vulbDCTWquogksW_WSzhMHT/exec';
const REMIND_MS = 10 * 60 * 60 * 1000; // amber reminder after 10h on site
const CSS = `
.wri-ci-wrap{position:fixed;left:12px;top:0;height:67px;z-index:10050;display:flex;align-items:center;pointer-events:none;max-width:calc(100vw - 240px)}
@media(max-width:640px){.wri-ci-wrap{height:56px;left:8px;max-width:calc(100vw - 222px)}}
.wri-ci-hbtn{pointer-events:auto;display:flex;align-items:center;gap:8px;border:1px solid #EC2329;background:#1c1e21;color:#fff;border-radius:999px;padding:8px 14px;font-size:13px;font-weight:800;letter-spacing:.3px;cursor:pointer;white-space:nowrap;overflow:hidden;max-width:100%}
@media(max-width:640px){.wri-ci-hbtn{font-size:12px;padding:7px 10px;gap:5px;letter-spacing:0}}
.wri-ci-long{animation:wriCiPulse 1.6s infinite;border-color:#f59e0b}
@keyframes wriCiPulse{0%,100%{box-shadow:none}50%{box-shadow:0 0 14px rgba(245,158,11,.9)}}
.wri-ci-dot{width:9px;height:9px;border-radius:50%;background:#22c55e;box-shadow:0 0 6px #22c55e;flex:none}
@media(max-width:640px){.wri-ci-dot{display:none}}
.wri-ci-time{color:#e5e7eb;font-weight:600;flex:none}
.wri-ci-sheet{position:fixed;inset:0;z-index:10070;background:rgba(0,0,0,.55);display:flex;align-items:flex-start;justify-content:center;padding:calc(env(safe-area-inset-top,0px) + 64px) 12px 12px;pointer-events:auto}
.wri-ci-card{background:#232526;color:#f0f0f0;border:1px solid #3a3c3c;border-radius:16px;padding:18px;width:100%;max-width:420px;font:15px/1.45 system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.6)}
.wri-ci-card b{font-size:17px}
.wri-ci-card .m{color:#c4c8c8;margin:6px 0 16px}
.wri-ci-go{width:100%;min-height:56px;border:0;border-radius:12px;background:#EC2329;color:#fff;font:800 17px system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px}
.wri-ci-go:disabled{opacity:.7}
.wri-ci-no{width:100%;min-height:50px;margin-top:10px;border:1px solid #55595a;border-radius:12px;background:transparent;color:#f0f0f0;font:700 16px system-ui,sans-serif;cursor:pointer}
.wri-ci-spin{width:18px;height:18px;border:3px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:wriCiSpin .8s linear infinite}
@keyframes wriCiSpin{to{transform:rotate(360deg)}}
.wri-ci-note{pointer-events:auto;background:#1c1e21;border:1px solid #3a3c3c;color:#e5e7eb;border-radius:999px;padding:8px 14px;font-size:13px;font-weight:600;white-space:nowrap}
`;
const loadState = () => {
    try {
        const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        return s && s.name ? s : null;
    }
    catch (e) {
        return null;
    }
};
// Merge into what the check-in page saved for the same person (position, role, shift…): replacing it dropped
// the position the 214 and Time Tracker read (2026-11-06, batch 13). A different person replaces it whole.
const saveState = (s) => {
    try {
        if (s) {
            let prev = null;
            try {
                prev = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
            }
            catch (e) { }
            const same = prev && prev.name && String(prev.name).trim().toLowerCase() === String(s.name).trim().toLowerCase();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(same ? Object.assign({}, prev, s) : s));
        }
        else
            localStorage.removeItem(STORAGE_KEY);
    }
    catch (e) { }
};
const fmtClock = (iso) => {
    const d = new Date(iso);
    return isFinite(d.getTime()) ? d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '';
};
const fmtElapsed = (sinceIso) => {
    const ms = Date.now() - new Date(sinceIso).getTime();
    if (!isFinite(ms) || ms < 0)
        return '';
    const m = Math.floor(ms / 60000);
    const h = Math.floor(m / 60);
    return h > 0 ? `${h}h${m % 60}m` : `${m}m`;
};
const currentPageId = () => { var _a, _b; return (_b = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().getState()) === null || _a === void 0 ? void 0 : _a.appRuntimeInfo) === null || _b === void 0 ? void 0 : _b.currentPageId; };
const Widget = (props) => {
    const cfg = (props.config || {});
    const apiUrl = cfg.checkinUrl || DEFAULT_URL;
    const homePage = cfg.homePage || 'page_1';
    const checkinPage = cfg.checkinPage || 'page_10';
    const titleWidget = cfg.titleWidget || 'widget_10';
    const [state, setState] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(loadState);
    const [sheet, setSheet] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [busy, setBusy] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [note, setNote] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState('');
    const [, tick] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(0);
    const disarm = () => setSheet(false);
    const visible = !!state || !!note;
    // Swap with the header title: hide the title widget while the button is
    // visible, restore it when the button goes away (and on unmount).
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const els = document.querySelectorAll(`[data-widgetid="${titleWidget}"]`);
        els.forEach(el => { el.style.visibility = visible ? 'hidden' : ''; });
        return () => els.forEach(el => { el.style.visibility = ''; });
    }, [visible, titleWidget]);
    // Re-render each minute so the elapsed time stays current.
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const t = setInterval(() => tick(n => n + 1), 60000);
        return () => clearInterval(t);
    }, []);
    // Survey → app messages.
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const onMsg = (e) => {
            const d = e.data;
            if (!d || d.type !== 'wri-checkin' || !d.name)
                return;
            if (d.action === 'checkin') {
                const s = {
                    name: String(d.name),
                    since: String(d.time || new Date().toISOString()),
                    location: String(d.location || '')
                };
                saveState(s);
                setState(s);
                setNote('');
                disarm();
                jimu_core__WEBPACK_IMPORTED_MODULE_1__.jimuHistory.changePage(homePage);
            }
            else if (d.action === 'checkout') {
                saveState(null);
                setState(null);
                setNote('');
                disarm();
            }
        };
        window.addEventListener('message', onMsg);
        return () => window.removeEventListener('message', onMsg);
    }, [homePage]);
    // Startup reconciliation with the server (device state can be stale if
    // they checked out from another device or an admin cleared them).
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const s = loadState();
        if (!s)
            return;
        fetch(`${apiUrl}?api=status&name=${encodeURIComponent(s.name)}`)
            .then(r => r.json())
            .then(j => {
            if (!j || !j.success)
                return;
            if (j.checkedIn) {
                const upd = { name: j.name || s.name, since: j.since || s.since, location: j.location || s.location };
                saveState(upd);
                setState(upd);
                if (currentPageId() === checkinPage)
                    jimu_core__WEBPACK_IMPORTED_MODULE_1__.jimuHistory.changePage(homePage);
            }
            else {
                saveState(null);
                setState(null);
            }
        })
            .catch(() => { }); // offline — keep device state
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const onTap = () => { if (!busy && state)
        setSheet(true); };
    const onCheckOut = () => {
        if (busy || !state)
            return;
        setBusy(true);
        setNote('');
        // The person's own check-in session (wri-checkin PWA, same origin) proves who
        // is checking out; the gateway refuses name-only check-out once
        // CHECKOUT_REQUIRE_SESSION is on (P5 step 0).
        let sess = '';
        try {
            const s = JSON.parse(localStorage.getItem('wri_checkin_session') || 'null');
            if (s && s.checkin_id && s.session_token && !s.pending) {
                sess = `&cid=${encodeURIComponent(s.checkin_id)}&tok=${encodeURIComponent(s.session_token)}`;
            }
        }
        catch (e) { }
        fetch(`${apiUrl}?api=checkout&name=${encodeURIComponent(state.name)}${sess}`)
            .then(r => r.json())
            .then(j => {
            setBusy(false);
            setSheet(false);
            if (j && (j.success || j.checkedIn === false)) {
                saveState(null);
                setState(null);
                setNote(j.success ? 'Checked out ✓' : 'Already checked out');
                setTimeout(() => setNote(''), 4000);
            }
            else {
                setNote((j && j.message) || 'Check-out failed — use the Check In page');
                setTimeout(() => setNote(''), 6000);
            }
        })
            .catch(() => {
            setBusy(false);
            setSheet(false);
            setNote('Offline — try again later');
            setTimeout(() => setNote(''), 6000);
        });
    };
    if (!visible)
        return null;
    const long = state ? Date.now() - new Date(state.since).getTime() > REMIND_MS : false;
    // Portal to <body>: the widget's slot lives inside the header's stacking
    // context, and page embed iframes hit-test over anything leaking out of it.
    return jimu_core__WEBPACK_IMPORTED_MODULE_1__.ReactDOM.createPortal((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-ci-wrap", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("style", { children: CSS }), state ? ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: 'wri-ci-hbtn' + (long ? ' wri-ci-long' : ''), disabled: busy, onClick: onTap, "aria-label": `Checked in ${fmtElapsed(state.since)} ago. Tap to check out`, children: busy ? '…' : ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-ci-dot" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { children: long ? 'Check out?' : 'On site' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-ci-time", children: fmtElapsed(state.since) })] })) })) : ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-ci-note", children: note })), sheet && state && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-ci-sheet", onClick: e => { if (e.target === e.currentTarget && !busy)
                    setSheet(false); }, children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-ci-card", role: "dialog", "aria-label": "Check out", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("b", { children: [state.name, " is checked in"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "m", children: ["Since ", fmtClock(state.since), " (", fmtElapsed(state.since), " on site)", state.location ? ` at ${state.location}` : '', ". Check out when you leave the site."] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", { className: "wri-ci-go", disabled: busy, onClick: onCheckOut, children: [busy && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-ci-spin" }), busy ? 'Checking out…' : 'Check out now'] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "wri-ci-no", disabled: busy, onClick: () => setSheet(false), children: "Cancel, stay checked in" })] }) }))] }), document.body);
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9jaGVja2luLXN0YXR1cy9kaXN0L3J1bnRpbWUvd2lkZ2V0LmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsdUQ7Ozs7Ozs7Ozs7O0FDQUEsd0U7Ozs7OztVQ0FBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDNUJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQSx3Rjs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0QsRTs7Ozs7V0NOQSwyQjs7Ozs7Ozs7OztBQ0FBOzs7S0FHSztBQUNMLHFCQUF1QixHQUFHLE1BQU0sQ0FBQyxVQUFVLENBQUMsT0FBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDSm5EOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQW9CRztBQUN1RjtBQVcxRixNQUFNLFdBQVcsR0FBRyxtQkFBbUI7QUFDdkMsTUFBTSxXQUFXLEdBQUcsa0hBQWtIO0FBQ3RJLE1BQU0sU0FBUyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLElBQUksRUFBQyxtQ0FBbUM7QUFFekUsTUFBTSxHQUFHLEdBQUc7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0NBb0JYO0FBRUQsTUFBTSxTQUFTLEdBQUcsR0FBd0IsRUFBRTtJQUMxQyxJQUFJLENBQUM7UUFDSCxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsV0FBVyxDQUFDLElBQUksTUFBTSxDQUFDO1FBQ2pFLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFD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akIseUVBQUssU0FBUyxFQUFDLGNBQWMsRUFBQyxPQUFPLEVBQUUsQ0FBQyxDQUFDLEVBQUUsR0FBRyxJQUFJLENBQUMsQ0FBQyxNQUFNLEtBQUssQ0FBQyxDQUFDLGFBQWEsSUFBSSxDQUFDLElBQUk7b0JBQUUsUUFBUSxDQUFDLEtBQUssQ0FBQyxFQUFDLENBQUMsWUFDeEcsMEVBQUssU0FBUyxFQUFDLGFBQWEsRUFBQyxJQUFJLEVBQUMsUUFBUSxnQkFBWSxXQUFXLGFBQy9ELG1GQUFJLEtBQUssQ0FBQyxJQUFJLHNCQUFtQixFQUNqQywwRUFBSyxTQUFTLEVBQUMsR0FBRyx1QkFDVCxRQUFRLENBQUMsS0FBSyxDQUFDLEtBQUssQ0FBQyxRQUFJLFVBQVUsQ0FBQyxLQUFLLENBQUMsS0FBSyxDQUFDLGVBQVcsS0FBSyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsT0FBTyxLQUFLLENBQUMsUUFBUSxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUUsNENBRTNHLEVBQ04sNkVBQVEsU0FBUyxFQUFDLFdBQVcsRUFBQyxRQUFRLEVBQUUsSUFBSSxFQUFFLE9BQU8sRUFBRSxVQUFVLGFBQzlELElBQUksSUFBSSwwRUFBTSxTQUFTLEVBQUMsYUFBYSxHQUFHLEVBQUUsSUFBSSxDQUFDLENBQUMsQ0FBQyxlQUFlLENBQUMsQ0FBQyxDQUFDLGVBQWUsSUFDNUUsRUFDVCw0RUFBUSxTQUFTLEVBQUMsV0FBVyxFQUFDLFFBQVEsRUFBRSxJQUFJLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDLFFBQVEsQ0FBQyxLQUFLLENBQUMsd0NBQWtDLElBQzFHLEdBQ0YsQ0FDUCxJQUNHLEVBQ04sUUFBUSxDQUFDLElBQUksQ0FDZDtBQUNILENBQUM7QUFFRCxpRUFBZSxNQUFNO0FBRWIsU0FBUywyQkFBMkIsQ0FBQyxHQUFHLElBQUkscUJBQXVCLEdBQUcsR0FBRyxFQUFDLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlL2Vtb3Rpb25cIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2NoZWNraW4tc3RhdHVzL3NyYy9ydW50aW1lL3dpZGdldC50c3giXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9fZW1vdGlvbl9yZWFjdF9qc3hfcnVudGltZV9fOyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGV4aXN0cyAoZGV2ZWxvcG1lbnQgb25seSlcblx0aWYgKF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdID09PSB1bmRlZmluZWQpIHtcblx0XHR2YXIgZSA9IG5ldyBFcnJvcihcIkNhbm5vdCBmaW5kIG1vZHVsZSAnXCIgKyBtb2R1bGVJZCArIFwiJ1wiKTtcblx0XHRlLmNvZGUgPSAnTU9EVUxFX05PVF9GT1VORCc7XG5cdFx0dGhyb3cgZTtcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiOyIsIi8qKlxyXG4gKiBXZWJwYWNrIHdpbGwgcmVwbGFjZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB3aXRoIF9fd2VicGFja19yZXF1aXJlX18ucCB0byBzZXQgdGhlIHB1YmxpYyBwYXRoIGR5bmFtaWNhbGx5LlxyXG4gKiBUaGUgcmVhc29uIHdoeSB3ZSBjYW4ndCBzZXQgdGhlIHB1YmxpY1BhdGggaW4gd2VicGFjayBjb25maWcgaXM6IHdlIGNoYW5nZSB0aGUgcHVibGljUGF0aCB3aGVuIGRvd25sb2FkLlxyXG4gKiAqL1xyXG5fX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHdpbmRvdy5qaW11Q29uZmlnLmJhc2VVcmxcclxuIiwiLyoqXHJcbiAqIENoZWNrLUluIFN0YXR1cyBidXR0b24g4oCUIHJ1bnRpbWUuXHJcbiAqXHJcbiAqIEludmlzaWJsZSBsYXlvdXQgc2xvdCAoMXB4IGluIHRoZSBoZWFkZXIpLiBXaGlsZSBjaGVja2VkIGluLCBhIHNpbmdsZVxyXG4gKiBjb21wYWN0IGJ1dHRvbiByZW5kZXJzIElOIHRoZSBoZWFkZXIgd2hlcmUgdGhlIFwiV1JJIEZpZWxkIEFwcFwiIHRpdGxlIHNpdHNcclxuICogKHRoZSB0aXRsZSB3aWRnZXQgaXMgaGlkZGVuIHdoaWxlIHRoZSBidXR0b24gaXMgdmlzaWJsZSBhbmQgcmVzdG9yZWQgd2hlblxyXG4gKiBpdCBnb2VzIGF3YXkpOiBcIuKXjyBPbiBzaXRlIDNoMTJtXCIuIEEgdGFwIG9wZW5zIGEgc2hlZXQgdGhhdCBzYXlzIHdobyBpc1xyXG4gKiBjaGVja2VkIGluLCBzaW5jZSB3aGVuIGFuZCB3aGVyZSwgd2l0aCBhIGJpZyBDaGVjayBvdXQgYnV0dG9uICh2aWEgdGhlXHJcbiAqIGNoZWNrLWluIGFwcCdzIEpTT04gQVBJKSBhbmQgQ2FuY2VsLiAoMjAyNi0xMS0wNCwgYmF0Y2ggNzogdGhlIGNoaXAgc2l0c1xyXG4gKiB3aGVyZSBhIHRodW1iIGdvZXMgZm9yIFwiYmFja1wiLCBhbmQgXCI2bSDigJQgQ0hFQ0sgT1VUXCIgZGlkbid0IHNheSB3aGF0IHRoZVxyXG4gKiBtaW51dGVzIHdlcmU7IGEgc3RyYXkgdGFwIG5vdyBvbmx5IG9wZW5zIHRoZSBzaGVldC4pXHJcbiAqXHJcbiAqIFN0YXRlIGZsb3c6XHJcbiAqICAtIFRoZSBlbWJlZGRlZCB3cmktY2hlY2staW4gc3VydmV5IHBvc3RzIHt0eXBlOid3cmktY2hlY2tpbicsIGFjdGlvbixcclxuICogICAgbmFtZSwgbG9jYXRpb24sIHRpbWV9IHRvIHdpbmRvdy50b3Agb24gYSBzdWNjZXNzZnVsIHN1Ym1pdC4gQSBjaGVjay1pblxyXG4gKiAgICBzYXZlcyBkZXZpY2Ugc3RhdGUgYW5kIGp1bXBzIHRvIHRoZSBIb21lIHBhZ2U7IGEgY2hlY2stb3V0IGNsZWFycyBpdC5cclxuICogIC0gU3RhdGUgcGVyc2lzdHMgaW4gbG9jYWxTdG9yYWdlIGFuZCBpcyByZWNvbmNpbGVkIGFnYWluc3QgP2FwaT1zdGF0dXMgb25cclxuICogICAgc3RhcnR1cCAoY2hlY2tlZCBvdXQgZWxzZXdoZXJlIOKGkiBjbGVhcnM7IHN0aWxsIGNoZWNrZWQgaW4gd2hpbGUgbGFuZGluZ1xyXG4gKiAgICBvbiB0aGUgQ2hlY2sgSW4gcGFnZSDihpIganVtcCB0byBIb21lKS5cclxuICogIC0gT24gc2l0ZSBsb25nZXIgdGhhbiBSRU1JTkRfTVMg4oaSIGFtYmVyIHB1bHNlIGFzIGEgY2hlY2stb3V0IHJlbWluZGVyLlxyXG4gKi9cclxuaW1wb3J0IHsgUmVhY3QsIFJlYWN0RE9NLCBnZXRBcHBTdG9yZSwgamltdUhpc3RvcnksIHR5cGUgQWxsV2lkZ2V0UHJvcHMgfSBmcm9tICdqaW11LWNvcmUnXHJcblxyXG5pbnRlcmZhY2UgQ29uZmlnIHtcclxuICBjaGVja2luVXJsPzogc3RyaW5nXHJcbiAgaG9tZVBhZ2U/OiBzdHJpbmdcclxuICBjaGVja2luUGFnZT86IHN0cmluZ1xyXG4gIHRpdGxlV2lkZ2V0Pzogc3RyaW5nXHJcbn1cclxuXHJcbmludGVyZmFjZSBDaGVja2luU3RhdGUgeyBuYW1lOiBzdHJpbmc7IHNpbmNlOiBzdHJpbmc7IGxvY2F0aW9uPzogc3RyaW5nIH1cclxuXHJcbmNvbnN0IFNUT1JBR0VfS0VZID0gJ3dyaV9jaGVja2luX3N0YXRlJ1xyXG5jb25zdCBERUZBVUxUX1VSTCA9ICdodHRwczovL3NjcmlwdC5nb29nbGUuY29tL21hY3Jvcy9zL0FLZnljYnlSNEpwcGY3ZGRRNE4xcnROa0QtSGhybnRtOWlZbUx1QzE2aldQd0Fpdjl2dWxiRENUV3F1b2drc1dfV1N6aE1IVC9leGVjJ1xyXG5jb25zdCBSRU1JTkRfTVMgPSAxMCAqIDYwICogNjAgKiAxMDAwIC8vIGFtYmVyIHJlbWluZGVyIGFmdGVyIDEwaCBvbiBzaXRlXHJcblxyXG5jb25zdCBDU1MgPSBgXHJcbi53cmktY2ktd3JhcHtwb3NpdGlvbjpmaXhlZDtsZWZ0OjEycHg7dG9wOjA7aGVpZ2h0OjY3cHg7ei1pbmRleDoxMDA1MDtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO3BvaW50ZXItZXZlbnRzOm5vbmU7bWF4LXdpZHRoOmNhbGMoMTAwdncgLSAyNDBweCl9XHJcbkBtZWRpYShtYXgtd2lkdGg6NjQwcHgpey53cmktY2ktd3JhcHtoZWlnaHQ6NTZweDtsZWZ0OjhweDttYXgtd2lkdGg6Y2FsYygxMDB2dyAtIDIyMnB4KX19XHJcbi53cmktY2ktaGJ0bntwb2ludGVyLWV2ZW50czphdXRvO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjhweDtib3JkZXI6MXB4IHNvbGlkICNFQzIzMjk7YmFja2dyb3VuZDojMWMxZTIxO2NvbG9yOiNmZmY7Ym9yZGVyLXJhZGl1czo5OTlweDtwYWRkaW5nOjhweCAxNHB4O2ZvbnQtc2l6ZToxM3B4O2ZvbnQtd2VpZ2h0OjgwMDtsZXR0ZXItc3BhY2luZzouM3B4O2N1cnNvcjpwb2ludGVyO3doaXRlLXNwYWNlOm5vd3JhcDtvdmVyZmxvdzpoaWRkZW47bWF4LXdpZHRoOjEwMCV9XHJcbkBtZWRpYShtYXgtd2lkdGg6NjQwcHgpey53cmktY2ktaGJ0bntmb250LXNpemU6MTJweDtwYWRkaW5nOjdweCAxMHB4O2dhcDo1cHg7bGV0dGVyLXNwYWNpbmc6MH19XHJcbi53cmktY2ktbG9uZ3thbmltYXRpb246d3JpQ2lQdWxzZSAxLjZzIGluZmluaXRlO2JvcmRlci1jb2xvcjojZjU5ZTBifVxyXG5Aa2V5ZnJhbWVzIHdyaUNpUHVsc2V7MCUsMTAwJXtib3gtc2hhZG93Om5vbmV9NTAle2JveC1zaGFkb3c6MCAwIDE0cHggcmdiYSgyNDUsMTU4LDExLC45KX19XHJcbi53cmktY2ktZG90e3dpZHRoOjlweDtoZWlnaHQ6OXB4O2JvcmRlci1yYWRpdXM6NTAlO2JhY2tncm91bmQ6IzIyYzU1ZTtib3gtc2hhZG93OjAgMCA2cHggIzIyYzU1ZTtmbGV4Om5vbmV9XHJcbkBtZWRpYShtYXgtd2lkdGg6NjQwcHgpey53cmktY2ktZG90e2Rpc3BsYXk6bm9uZX19XHJcbi53cmktY2ktdGltZXtjb2xvcjojZTVlN2ViO2ZvbnQtd2VpZ2h0OjYwMDtmbGV4Om5vbmV9XHJcbi53cmktY2ktc2hlZXR7cG9zaXRpb246Zml4ZWQ7aW5zZXQ6MDt6LWluZGV4OjEwMDcwO2JhY2tncm91bmQ6cmdiYSgwLDAsMCwuNTUpO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpmbGV4LXN0YXJ0O2p1c3RpZnktY29udGVudDpjZW50ZXI7cGFkZGluZzpjYWxjKGVudihzYWZlLWFyZWEtaW5zZXQtdG9wLDBweCkgKyA2NHB4KSAxMnB4IDEycHg7cG9pbnRlci1ldmVudHM6YXV0b31cclxuLndyaS1jaS1jYXJke2JhY2tncm91bmQ6IzIzMjUyNjtjb2xvcjojZjBmMGYwO2JvcmRlcjoxcHggc29saWQgIzNhM2MzYztib3JkZXItcmFkaXVzOjE2cHg7cGFkZGluZzoxOHB4O3dpZHRoOjEwMCU7bWF4LXdpZHRoOjQyMHB4O2ZvbnQ6MTVweC8xLjQ1IHN5c3RlbS11aSxzYW5zLXNlcmlmO2JveC1zaGFkb3c6MCA4cHggMjhweCByZ2JhKDAsMCwwLC42KX1cclxuLndyaS1jaS1jYXJkIGJ7Zm9udC1zaXplOjE3cHh9XHJcbi53cmktY2ktY2FyZCAubXtjb2xvcjojYzRjOGM4O21hcmdpbjo2cHggMCAxNnB4fVxyXG4ud3JpLWNpLWdve3dpZHRoOjEwMCU7bWluLWhlaWdodDo1NnB4O2JvcmRlcjowO2JvcmRlci1yYWRpdXM6MTJweDtiYWNrZ3JvdW5kOiNFQzIzMjk7Y29sb3I6I2ZmZjtmb250OjgwMCAxN3B4IHN5c3RlbS11aSxzYW5zLXNlcmlmO2N1cnNvcjpwb2ludGVyO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtnYXA6MTBweH1cclxuLndyaS1jaS1nbzpkaXNhYmxlZHtvcGFjaXR5Oi43fVxyXG4ud3JpLWNpLW5ve3dpZHRoOjEwMCU7bWluLWhlaWdodDo1MHB4O21hcmdpbi10b3A6MTBweDtib3JkZXI6MXB4IHNvbGlkICM1NTU5NWE7Ym9yZGVyLXJhZGl1czoxMnB4O2JhY2tncm91bmQ6dHJhbnNwYXJlbnQ7Y29sb3I6I2YwZjBmMDtmb250OjcwMCAxNnB4IHN5c3RlbS11aSxzYW5zLXNlcmlmO2N1cnNvcjpwb2ludGVyfVxyXG4ud3JpLWNpLXNwaW57d2lkdGg6MThweDtoZWlnaHQ6MThweDtib3JkZXI6M3B4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsLjQpO2JvcmRlci10b3AtY29sb3I6I2ZmZjtib3JkZXItcmFkaXVzOjUwJTthbmltYXRpb246d3JpQ2lTcGluIC44cyBsaW5lYXIgaW5maW5pdGV9XHJcbkBrZXlmcmFtZXMgd3JpQ2lTcGlue3Rve3RyYW5zZm9ybTpyb3RhdGUoMzYwZGVnKX19XHJcbi53cmktY2ktbm90ZXtwb2ludGVyLWV2ZW50czphdXRvO2JhY2tncm91bmQ6IzFjMWUyMTtib3JkZXI6MXB4IHNvbGlkICMzYTNjM2M7Y29sb3I6I2U1ZTdlYjtib3JkZXItcmFkaXVzOjk5OXB4O3BhZGRpbmc6OHB4IDE0cHg7Zm9udC1zaXplOjEzcHg7Zm9udC13ZWlnaHQ6NjAwO3doaXRlLXNwYWNlOm5vd3JhcH1cclxuYFxyXG5cclxuY29uc3QgbG9hZFN0YXRlID0gKCk6IENoZWNraW5TdGF0ZSB8IG51bGwgPT4ge1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCBzID0gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbShTVE9SQUdFX0tFWSkgfHwgJ251bGwnKVxyXG4gICAgcmV0dXJuIHMgJiYgcy5uYW1lID8gcyA6IG51bGxcclxuICB9IGNhdGNoIChlKSB7IHJldHVybiBudWxsIH1cclxufVxyXG4vLyBNZXJnZSBpbnRvIHdoYXQgdGhlIGNoZWNrLWluIHBhZ2Ugc2F2ZWQgZm9yIHRoZSBzYW1lIHBlcnNvbiAocG9zaXRpb24sIHJvbGUsIHNoaWZ04oCmKTogcmVwbGFjaW5nIGl0IGRyb3BwZWRcclxuLy8gdGhlIHBvc2l0aW9uIHRoZSAyMTQgYW5kIFRpbWUgVHJhY2tlciByZWFkICgyMDI2LTExLTA2LCBiYXRjaCAxMykuIEEgZGlmZmVyZW50IHBlcnNvbiByZXBsYWNlcyBpdCB3aG9sZS5cclxuY29uc3Qgc2F2ZVN0YXRlID0gKHM6IENoZWNraW5TdGF0ZSB8IG51bGwpID0+IHtcclxuICB0cnkge1xyXG4gICAgaWYgKHMpIHtcclxuICAgICAgbGV0IHByZXY6IGFueSA9IG51bGxcclxuICAgICAgdHJ5IHsgcHJldiA9IEpTT04ucGFyc2UobG9jYWxTdG9yYWdlLmdldEl0ZW0oU1RPUkFHRV9LRVkpIHx8ICdudWxsJykgfSBjYXRjaCAoZSkge31cclxuICAgICAgY29uc3Qgc2FtZSA9IHByZXYgJiYgcHJldi5uYW1lICYmIFN0cmluZyhwcmV2Lm5hbWUpLnRyaW0oKS50b0xvd2VyQ2FzZSgpID09PSBTdHJpbmcocy5uYW1lKS50cmltKCkudG9Mb3dlckNhc2UoKVxyXG4gICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShTVE9SQUdFX0tFWSwgSlNPTi5zdHJpbmdpZnkoc2FtZSA/IE9iamVjdC5hc3NpZ24oe30sIHByZXYsIHMpIDogcykpXHJcbiAgICB9XHJcbiAgICBlbHNlIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKFNUT1JBR0VfS0VZKVxyXG4gIH0gY2F0Y2ggKGUpIHt9XHJcbn1cclxuXHJcbmNvbnN0IGZtdENsb2NrID0gKGlzbzogc3RyaW5nKTogc3RyaW5nID0+IHtcclxuICBjb25zdCBkID0gbmV3IERhdGUoaXNvKVxyXG4gIHJldHVybiBpc0Zpbml0ZShkLmdldFRpbWUoKSkgPyBkLnRvTG9jYWxlVGltZVN0cmluZyhbXSwgeyBob3VyOiAnbnVtZXJpYycsIG1pbnV0ZTogJzItZGlnaXQnIH0pIDogJydcclxufVxyXG5cclxuY29uc3QgZm10RWxhcHNlZCA9IChzaW5jZUlzbzogc3RyaW5nKTogc3RyaW5nID0+IHtcclxuICBjb25zdCBtcyA9IERhdGUubm93KCkgLSBuZXcgRGF0ZShzaW5jZUlzbykuZ2V0VGltZSgpXHJcbiAgaWYgKCFpc0Zpbml0ZShtcykgfHwgbXMgPCAwKSByZXR1cm4gJydcclxuICBjb25zdCBtID0gTWF0aC5mbG9vcihtcyAvIDYwMDAwKVxyXG4gIGNvbnN0IGggPSBNYXRoLmZsb29yKG0gLyA2MClcclxuICByZXR1cm4gaCA+IDAgPyBgJHtofWgke20gJSA2MH1tYCA6IGAke219bWBcclxufVxyXG5cclxuY29uc3QgY3VycmVudFBhZ2VJZCA9ICgpOiBzdHJpbmcgPT5cclxuICAoZ2V0QXBwU3RvcmUoKS5nZXRTdGF0ZSgpIGFzIGFueSk/LmFwcFJ1bnRpbWVJbmZvPy5jdXJyZW50UGFnZUlkXHJcblxyXG5jb25zdCBXaWRnZXQgPSAocHJvcHM6IEFsbFdpZGdldFByb3BzPENvbmZpZz4pID0+IHtcclxuICBjb25zdCBjZmcgPSAocHJvcHMuY29uZmlnIHx8IHt9KSBhcyBDb25maWdcclxuICBjb25zdCBhcGlVcmwgPSBjZmcuY2hlY2tpblVybCB8fCBERUZBVUxUX1VSTFxyXG4gIGNvbnN0IGhvbWVQYWdlID0gY2ZnLmhvbWVQYWdlIHx8ICdwYWdlXzEnXHJcbiAgY29uc3QgY2hlY2tpblBhZ2UgPSBjZmcuY2hlY2tpblBhZ2UgfHwgJ3BhZ2VfMTAnXHJcbiAgY29uc3QgdGl0bGVXaWRnZXQgPSBjZmcudGl0bGVXaWRnZXQgfHwgJ3dpZGdldF8xMCdcclxuXHJcbiAgY29uc3QgW3N0YXRlLCBzZXRTdGF0ZV0gPSBSZWFjdC51c2VTdGF0ZTxDaGVja2luU3RhdGUgfCBudWxsPihsb2FkU3RhdGUpXHJcbiAgY29uc3QgW3NoZWV0LCBzZXRTaGVldF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbYnVzeSwgc2V0QnVzeV0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbbm90ZSwgc2V0Tm90ZV0gPSBSZWFjdC51c2VTdGF0ZSgnJylcclxuICBjb25zdCBbLCB0aWNrXSA9IFJlYWN0LnVzZVN0YXRlKDApXHJcbiAgY29uc3QgZGlzYXJtID0gKCkgPT4gc2V0U2hlZXQoZmFsc2UpXHJcblxyXG4gIGNvbnN0IHZpc2libGUgPSAhIXN0YXRlIHx8ICEhbm90ZVxyXG5cclxuICAvLyBTd2FwIHdpdGggdGhlIGhlYWRlciB0aXRsZTogaGlkZSB0aGUgdGl0bGUgd2lkZ2V0IHdoaWxlIHRoZSBidXR0b24gaXNcclxuICAvLyB2aXNpYmxlLCByZXN0b3JlIGl0IHdoZW4gdGhlIGJ1dHRvbiBnb2VzIGF3YXkgKGFuZCBvbiB1bm1vdW50KS5cclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgY29uc3QgZWxzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oYFtkYXRhLXdpZGdldGlkPVwiJHt0aXRsZVdpZGdldH1cIl1gKVxyXG4gICAgZWxzLmZvckVhY2goZWwgPT4geyBlbC5zdHlsZS52aXNpYmlsaXR5ID0gdmlzaWJsZSA/ICdoaWRkZW4nIDogJycgfSlcclxuICAgIHJldHVybiAoKSA9PiBlbHMuZm9yRWFjaChlbCA9PiB7IGVsLnN0eWxlLnZpc2liaWxpdHkgPSAnJyB9KVxyXG4gIH0sIFt2aXNpYmxlLCB0aXRsZVdpZGdldF0pXHJcblxyXG4gIC8vIFJlLXJlbmRlciBlYWNoIG1pbnV0ZSBzbyB0aGUgZWxhcHNlZCB0aW1lIHN0YXlzIGN1cnJlbnQuXHJcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGNvbnN0IHQgPSBzZXRJbnRlcnZhbCgoKSA9PiB0aWNrKG4gPT4gbiArIDEpLCA2MDAwMClcclxuICAgIHJldHVybiAoKSA9PiBjbGVhckludGVydmFsKHQpXHJcbiAgfSwgW10pXHJcblxyXG4gIC8vIFN1cnZleSDihpIgYXBwIG1lc3NhZ2VzLlxyXG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBjb25zdCBvbk1zZyA9IChlOiBNZXNzYWdlRXZlbnQpID0+IHtcclxuICAgICAgY29uc3QgZCA9IGUuZGF0YSBhcyBhbnlcclxuICAgICAgaWYgKCFkIHx8IGQudHlwZSAhPT0gJ3dyaS1jaGVja2luJyB8fCAhZC5uYW1lKSByZXR1cm5cclxuICAgICAgaWYgKGQuYWN0aW9uID09PSAnY2hlY2tpbicpIHtcclxuICAgICAgICBjb25zdCBzOiBDaGVja2luU3RhdGUgPSB7XHJcbiAgICAgICAgICBuYW1lOiBTdHJpbmcoZC5uYW1lKSxcclxuICAgICAgICAgIHNpbmNlOiBTdHJpbmcoZC50aW1lIHx8IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSksXHJcbiAgICAgICAgICBsb2NhdGlvbjogU3RyaW5nKGQubG9jYXRpb24gfHwgJycpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHNhdmVTdGF0ZShzKTsgc2V0U3RhdGUocyk7IHNldE5vdGUoJycpOyBkaXNhcm0oKVxyXG4gICAgICAgIGppbXVIaXN0b3J5LmNoYW5nZVBhZ2UoaG9tZVBhZ2UpXHJcbiAgICAgIH0gZWxzZSBpZiAoZC5hY3Rpb24gPT09ICdjaGVja291dCcpIHtcclxuICAgICAgICBzYXZlU3RhdGUobnVsbCk7IHNldFN0YXRlKG51bGwpOyBzZXROb3RlKCcnKTsgZGlzYXJtKClcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBvbk1zZylcclxuICAgIHJldHVybiAoKSA9PiB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignbWVzc2FnZScsIG9uTXNnKVxyXG4gIH0sIFtob21lUGFnZV0pXHJcblxyXG4gIC8vIFN0YXJ0dXAgcmVjb25jaWxpYXRpb24gd2l0aCB0aGUgc2VydmVyIChkZXZpY2Ugc3RhdGUgY2FuIGJlIHN0YWxlIGlmXHJcbiAgLy8gdGhleSBjaGVja2VkIG91dCBmcm9tIGFub3RoZXIgZGV2aWNlIG9yIGFuIGFkbWluIGNsZWFyZWQgdGhlbSkuXHJcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGNvbnN0IHMgPSBsb2FkU3RhdGUoKVxyXG4gICAgaWYgKCFzKSByZXR1cm5cclxuICAgIGZldGNoKGAke2FwaVVybH0/YXBpPXN0YXR1cyZuYW1lPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHMubmFtZSl9YClcclxuICAgICAgLnRoZW4ociA9PiByLmpzb24oKSlcclxuICAgICAgLnRoZW4oaiA9PiB7XHJcbiAgICAgICAgaWYgKCFqIHx8ICFqLnN1Y2Nlc3MpIHJldHVyblxyXG4gICAgICAgIGlmIChqLmNoZWNrZWRJbikge1xyXG4gICAgICAgICAgY29uc3QgdXBkOiBDaGVja2luU3RhdGUgPSB7IG5hbWU6IGoubmFtZSB8fCBzLm5hbWUsIHNpbmNlOiBqLnNpbmNlIHx8IHMuc2luY2UsIGxvY2F0aW9uOiBqLmxvY2F0aW9uIHx8IHMubG9jYXRpb24gfVxyXG4gICAgICAgICAgc2F2ZVN0YXRlKHVwZCk7IHNldFN0YXRlKHVwZClcclxuICAgICAgICAgIGlmIChjdXJyZW50UGFnZUlkKCkgPT09IGNoZWNraW5QYWdlKSBqaW11SGlzdG9yeS5jaGFuZ2VQYWdlKGhvbWVQYWdlKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICBzYXZlU3RhdGUobnVsbCk7IHNldFN0YXRlKG51bGwpXHJcbiAgICAgICAgfVxyXG4gICAgICB9KVxyXG4gICAgICAuY2F0Y2goKCkgPT4ge30pIC8vIG9mZmxpbmUg4oCUIGtlZXAgZGV2aWNlIHN0YXRlXHJcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaG9va3MvZXhoYXVzdGl2ZS1kZXBzXHJcbiAgfSwgW10pXHJcblxyXG4gIGNvbnN0IG9uVGFwID0gKCkgPT4geyBpZiAoIWJ1c3kgJiYgc3RhdGUpIHNldFNoZWV0KHRydWUpIH1cclxuXHJcbiAgY29uc3Qgb25DaGVja091dCA9ICgpID0+IHtcclxuICAgIGlmIChidXN5IHx8ICFzdGF0ZSkgcmV0dXJuXHJcbiAgICBzZXRCdXN5KHRydWUpOyBzZXROb3RlKCcnKVxyXG4gICAgLy8gVGhlIHBlcnNvbidzIG93biBjaGVjay1pbiBzZXNzaW9uICh3cmktY2hlY2tpbiBQV0EsIHNhbWUgb3JpZ2luKSBwcm92ZXMgd2hvXHJcbiAgICAvLyBpcyBjaGVja2luZyBvdXQ7IHRoZSBnYXRld2F5IHJlZnVzZXMgbmFtZS1vbmx5IGNoZWNrLW91dCBvbmNlXHJcbiAgICAvLyBDSEVDS09VVF9SRVFVSVJFX1NFU1NJT04gaXMgb24gKFA1IHN0ZXAgMCkuXHJcbiAgICBsZXQgc2VzcyA9ICcnXHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCBzID0gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnd3JpX2NoZWNraW5fc2Vzc2lvbicpIHx8ICdudWxsJylcclxuICAgICAgaWYgKHMgJiYgcy5jaGVja2luX2lkICYmIHMuc2Vzc2lvbl90b2tlbiAmJiAhcy5wZW5kaW5nKSB7XHJcbiAgICAgICAgc2VzcyA9IGAmY2lkPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHMuY2hlY2tpbl9pZCl9JnRvaz0ke2VuY29kZVVSSUNvbXBvbmVudChzLnNlc3Npb25fdG9rZW4pfWBcclxuICAgICAgfVxyXG4gICAgfSBjYXRjaCAoZSkge31cclxuICAgIGZldGNoKGAke2FwaVVybH0/YXBpPWNoZWNrb3V0Jm5hbWU9JHtlbmNvZGVVUklDb21wb25lbnQoc3RhdGUubmFtZSl9JHtzZXNzfWApXHJcbiAgICAgIC50aGVuKHIgPT4gci5qc29uKCkpXHJcbiAgICAgIC50aGVuKGogPT4ge1xyXG4gICAgICAgIHNldEJ1c3koZmFsc2UpOyBzZXRTaGVldChmYWxzZSlcclxuICAgICAgICBpZiAoaiAmJiAoai5zdWNjZXNzIHx8IGouY2hlY2tlZEluID09PSBmYWxzZSkpIHtcclxuICAgICAgICAgIHNhdmVTdGF0ZShudWxsKTsgc2V0U3RhdGUobnVsbClcclxuICAgICAgICAgIHNldE5vdGUoai5zdWNjZXNzID8gJ0NoZWNrZWQgb3V0IOKckycgOiAnQWxyZWFkeSBjaGVja2VkIG91dCcpXHJcbiAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHNldE5vdGUoJycpLCA0MDAwKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICBzZXROb3RlKChqICYmIGoubWVzc2FnZSkgfHwgJ0NoZWNrLW91dCBmYWlsZWQg4oCUIHVzZSB0aGUgQ2hlY2sgSW4gcGFnZScpXHJcbiAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHNldE5vdGUoJycpLCA2MDAwKVxyXG4gICAgICAgIH1cclxuICAgICAgfSlcclxuICAgICAgLmNhdGNoKCgpID0+IHtcclxuICAgICAgICBzZXRCdXN5KGZhbHNlKTsgc2V0U2hlZXQoZmFsc2UpXHJcbiAgICAgICAgc2V0Tm90ZSgnT2ZmbGluZSDigJQgdHJ5IGFnYWluIGxhdGVyJylcclxuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHNldE5vdGUoJycpLCA2MDAwKVxyXG4gICAgICB9KVxyXG4gIH1cclxuXHJcbiAgaWYgKCF2aXNpYmxlKSByZXR1cm4gbnVsbFxyXG5cclxuICBjb25zdCBsb25nID0gc3RhdGUgPyBEYXRlLm5vdygpIC0gbmV3IERhdGUoc3RhdGUuc2luY2UpLmdldFRpbWUoKSA+IFJFTUlORF9NUyA6IGZhbHNlXHJcblxyXG4gIC8vIFBvcnRhbCB0byA8Ym9keT46IHRoZSB3aWRnZXQncyBzbG90IGxpdmVzIGluc2lkZSB0aGUgaGVhZGVyJ3Mgc3RhY2tpbmdcclxuICAvLyBjb250ZXh0LCBhbmQgcGFnZSBlbWJlZCBpZnJhbWVzIGhpdC10ZXN0IG92ZXIgYW55dGhpbmcgbGVha2luZyBvdXQgb2YgaXQuXHJcbiAgcmV0dXJuIFJlYWN0RE9NLmNyZWF0ZVBvcnRhbChcclxuICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLWNpLXdyYXBcIj5cclxuICAgICAgPHN0eWxlPntDU1N9PC9zdHlsZT5cclxuICAgICAge3N0YXRlID8gKFxyXG4gICAgICAgIDxidXR0b25cclxuICAgICAgICAgIGNsYXNzTmFtZT17J3dyaS1jaS1oYnRuJyArIChsb25nID8gJyB3cmktY2ktbG9uZycgOiAnJyl9XHJcbiAgICAgICAgICBkaXNhYmxlZD17YnVzeX1cclxuICAgICAgICAgIG9uQ2xpY2s9e29uVGFwfVxyXG4gICAgICAgICAgYXJpYS1sYWJlbD17YENoZWNrZWQgaW4gJHtmbXRFbGFwc2VkKHN0YXRlLnNpbmNlKX0gYWdvLiBUYXAgdG8gY2hlY2sgb3V0YH1cclxuICAgICAgICA+XHJcbiAgICAgICAgICB7YnVzeSA/ICfigKYnIDogKFxyXG4gICAgICAgICAgICA8UmVhY3QuRnJhZ21lbnQ+XHJcbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwid3JpLWNpLWRvdFwiIC8+XHJcbiAgICAgICAgICAgICAgPHNwYW4+e2xvbmcgPyAnQ2hlY2sgb3V0PycgOiAnT24gc2l0ZSd9PC9zcGFuPlxyXG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cIndyaS1jaS10aW1lXCI+e2ZtdEVsYXBzZWQoc3RhdGUuc2luY2UpfTwvc3Bhbj5cclxuICAgICAgICAgICAgPC9SZWFjdC5GcmFnbWVudD5cclxuICAgICAgICAgICl9XHJcbiAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICkgOiAoXHJcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3cmktY2ktbm90ZVwiPntub3RlfTwvZGl2PlxyXG4gICAgICApfVxyXG4gICAgICB7c2hlZXQgJiYgc3RhdGUgJiYgKFxyXG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLWNpLXNoZWV0XCIgb25DbGljaz17ZSA9PiB7IGlmIChlLnRhcmdldCA9PT0gZS5jdXJyZW50VGFyZ2V0ICYmICFidXN5KSBzZXRTaGVldChmYWxzZSkgfX0+XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIndyaS1jaS1jYXJkXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbGFiZWw9XCJDaGVjayBvdXRcIj5cclxuICAgICAgICAgICAgPGI+e3N0YXRlLm5hbWV9IGlzIGNoZWNrZWQgaW48L2I+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwibVwiPlxyXG4gICAgICAgICAgICAgIFNpbmNlIHtmbXRDbG9jayhzdGF0ZS5zaW5jZSl9ICh7Zm10RWxhcHNlZChzdGF0ZS5zaW5jZSl9IG9uIHNpdGUpe3N0YXRlLmxvY2F0aW9uID8gYCBhdCAke3N0YXRlLmxvY2F0aW9ufWAgOiAnJ30uXHJcbiAgICAgICAgICAgICAgQ2hlY2sgb3V0IHdoZW4geW91IGxlYXZlIHRoZSBzaXRlLlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJ3cmktY2ktZ29cIiBkaXNhYmxlZD17YnVzeX0gb25DbGljaz17b25DaGVja091dH0+XHJcbiAgICAgICAgICAgICAge2J1c3kgJiYgPHNwYW4gY2xhc3NOYW1lPVwid3JpLWNpLXNwaW5cIiAvPn17YnVzeSA/ICdDaGVja2luZyBvdXTigKYnIDogJ0NoZWNrIG91dCBub3cnfVxyXG4gICAgICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJ3cmktY2ktbm9cIiBkaXNhYmxlZD17YnVzeX0gb25DbGljaz17KCkgPT4gc2V0U2hlZXQoZmFsc2UpfT5DYW5jZWwsIHN0YXkgY2hlY2tlZCBpbjwvYnV0dG9uPlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICl9XHJcbiAgICA8L2Rpdj4sXHJcbiAgICBkb2N1bWVudC5ib2R5XHJcbiAgKVxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBXaWRnZXRcclxuXG4gZXhwb3J0IGZ1bmN0aW9uIF9fc2V0X3dlYnBhY2tfcHVibGljX3BhdGhfXyh1cmwpIHsgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB1cmwgfSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==