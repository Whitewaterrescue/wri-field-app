System.register(["jimu-core/emotion","jimu-core","jimu-arcgis","esri/core/reactiveUtils","esri/layers/ImageryTileLayer","esri/layers/ImageryLayer","esri/layers/GroupLayer","esri/request"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryTileLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_GroupLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_request__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryTileLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_GroupLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_request__, "__esModule", { value: true });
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
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryTileLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryTileLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_GroupLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_GroupLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_request__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_request__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./your-extensions/widgets/wri-map-guard/src/runtime/popup-clearance.ts"
/*!******************************************************************************!*\
  !*** ./your-extensions/widgets/wri-map-guard/src/runtime/popup-clearance.ts ***!
  \******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   POPUP_CLEAR_CSS: () => (/* binding */ POPUP_CLEAR_CSS),
/* harmony export */   bottomOverlap: () => (/* binding */ bottomOverlap),
/* harmony export */   watchPopupClearance: () => (/* binding */ watchPopupClearance)
/* harmony export */ });
/* harmony import */ var esri_core_reactiveUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! esri/core/reactiveUtils */ "esri/core/reactiveUtils");
/**
 * Popup clearance (2026-11-12, Field App walkthrough r1 at 390 px: the map's bottom toolbar covered the last line
 * of every popup).
 *
 * On a phone the JS API docks the popup at the bottom of the view (default dock breakpoint 544 px; ExB's
 * updatePopupDockParams also turns a configured dock into "bottom-center" at the xsmall breakpoint). ExB's map
 * tools sit on top of the view in their own layer, so the docked popup's last line ends up under them.
 *
 * This measures what sits over the bottom edge of the view (whatever is drawn there that isn't the map or the popup
 * and is less than 40 % of the view's height: the toolbar, the scale bar) and lifts a bottom-docked popup by that
 * much (CSS var --wri-popup-clear on the view container). Re-measured each time a popup opens and when the view
 * resizes, so a toolbar that differs per map or per screen size is followed. Nothing changes on wide screens where
 * nothing overlaps the bottom edge (the var stays 0).
 */

const POPUP_CLEAR_CSS = `
.esri-popup--is-docked-bottom-center .esri-popup__main-container,
.esri-popup--is-docked-bottom-left .esri-popup__main-container,
.esri-popup--is-docked-bottom-right .esri-popup__main-container{margin-bottom:var(--wri-popup-clear,0px)!important;max-height:calc(100% - var(--wri-popup-clear,0px) - 8px)!important}
`;
let styled = false;
function addStyle() {
    if (styled)
        return;
    styled = true;
    const s = document.createElement('style');
    s.setAttribute('data-wri', 'popup-clear');
    s.textContent = POPUP_CLEAR_CSS;
    document.head.appendChild(s);
}
/** px of the view's bottom edge covered by something that isn't the map or its popup */
function bottomOverlap(container) {
    const r = container.getBoundingClientRect();
    if (!r.width || !r.height)
        return 0;
    let top = r.bottom;
    for (const fx of [0.08, 0.25, 0.5, 0.75, 0.92]) {
        const x = r.left + r.width * fx, y = r.bottom - 3;
        const stack = (document.elementsFromPoint ? document.elementsFromPoint(x, y) : []);
        for (const el of stack) {
            if (el === container || el.contains(container))
                break; // reached the map itself (or its ancestors): nothing above
            if (el.closest('.esri-popup') || el.closest('.esri-view-surface'))
                continue;
            const er = el.getBoundingClientRect();
            if (er.height >= r.height * 0.4 || er.top < r.top + r.height * 0.5)
                continue; // a full-size layer, not a bar
            if (er.top < top)
                top = er.top;
        }
    }
    return Math.max(0, Math.min(Math.round(r.bottom - top), Math.round(r.height * 0.4)));
}
/** Keep a bottom-docked popup clear of the bars over the bottom of the view. Returns a remover. */
function watchPopupClearance(view) {
    addStyle();
    const apply = () => {
        const c = view === null || view === void 0 ? void 0 : view.container;
        if (!c || view.destroyed)
            return;
        const px = bottomOverlap(c);
        c.style.setProperty('--wri-popup-clear', px + 'px');
    };
    // a frame later: the popup / ExB's tool layout render after the change that triggers this
    const later = () => requestAnimationFrame(() => requestAnimationFrame(apply));
    const handles = [
        (0,esri_core_reactiveUtils__WEBPACK_IMPORTED_MODULE_0__.watch)(() => { var _a, _b; return [(_a = view === null || view === void 0 ? void 0 : view.popup) === null || _a === void 0 ? void 0 : _a.visible, (_b = view === null || view === void 0 ? void 0 : view.popup) === null || _b === void 0 ? void 0 : _b.currentDockPosition]; }, later),
        (0,esri_core_reactiveUtils__WEBPACK_IMPORTED_MODULE_0__.watch)(() => [view === null || view === void 0 ? void 0 : view.width, view === null || view === void 0 ? void 0 : view.height], later, { initial: true })
    ];
    return () => handles.forEach(h => { try {
        h.remove();
    }
    catch (e) { } });
}


/***/ },

/***/ "esri/core/reactiveUtils"
/*!******************************************!*\
  !*** external "esri/core/reactiveUtils" ***!
  \******************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__;

/***/ },

/***/ "esri/layers/GroupLayer"
/*!*****************************************!*\
  !*** external "esri/layers/GroupLayer" ***!
  \*****************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_layers_GroupLayer__;

/***/ },

/***/ "esri/layers/ImageryLayer"
/*!*******************************************!*\
  !*** external "esri/layers/ImageryLayer" ***!
  \*******************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryLayer__;

/***/ },

/***/ "esri/layers/ImageryTileLayer"
/*!***********************************************!*\
  !*** external "esri/layers/ImageryTileLayer" ***!
  \***********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryTileLayer__;

/***/ },

/***/ "esri/request"
/*!*******************************!*\
  !*** external "esri/request" ***!
  \*******************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_request__;

/***/ },

/***/ "jimu-arcgis"
/*!******************************!*\
  !*** external "jimu-arcgis" ***!
  \******************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__;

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
/*!**********************************************************************!*\
  !*** ./your-extensions/widgets/wri-map-guard/src/runtime/widget.tsx ***!
  \**********************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-arcgis */ "jimu-arcgis");
/* harmony import */ var esri_core_reactiveUtils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! esri/core/reactiveUtils */ "esri/core/reactiveUtils");
/* harmony import */ var esri_layers_ImageryTileLayer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! esri/layers/ImageryTileLayer */ "esri/layers/ImageryTileLayer");
/* harmony import */ var esri_layers_ImageryLayer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! esri/layers/ImageryLayer */ "esri/layers/ImageryLayer");
/* harmony import */ var esri_layers_GroupLayer__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! esri/layers/GroupLayer */ "esri/layers/GroupLayer");
/* harmony import */ var esri_request__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! esri/request */ "esri/request");
/* harmony import */ var _popup_clearance__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./popup-clearance */ "./your-extensions/widgets/wri-map-guard/src/runtime/popup-clearance.ts");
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
 * WRI Map Guard — runtime. One invisible 1px instance per map page, bound to
 * that page's map widget (same wiring as google-directions / ortho-trim).
 *
 * 1. Context-loss backstop. The JS API sets view.fatalError when WebGL loses
 *    its context (iOS does this under memory pressure before it kills the
 *    tab). ExB's map widget already calls tryFatalErrorRecovery when the map
 *    is visible (mapbase.tsx fatalErrorWatchHandle). This widget only steps
 *    in if the error is STILL there 8 s later, with a one-tap reload — the
 *    URL carries ?page=page_N, so the reload lands on the same map.
 *
 * 2. Release-on-hide (config.releaseOnHide — reference maps only). ExB keeps
 *    every visited page mounted; when a map page hides, the map widget parks
 *    its MapView in the MutableStore instead of destroying it (mapbase.tsx:
 *    "JS API limits only 16 canvas with WebGL context ... cache the map
 *    widget"). Three map pages = three live WebGL contexts + webmaps on a
 *    phone. releaseDelayMs after the page hides, this mirrors ExB's own
 *    MapBase.destroyMapbaseView on the PARKED view (never a mounted one:
 *    view.isInCaching must be true) and clears the cache entry, so the next
 *    visit builds a fresh view via MapBase's normal create path. The Incident
 *    Map keeps releaseOnHide=false and ExB's instant restore.
 *
 * 3. Ghost-pointer heal (all maps). The SDK's PointerClickHoldAndDrag keeps a
 *    _pointerState map keyed by pointerId and treats a second pointer-down
 *    while one is tracked as a two-finger drag (pinch). If a pointer's up /
 *    cancel / lostpointercapture never arrives (seen on Chrome iOS after the
 *    Spill Trajectory tap), every later single finger reads as a pinch: one
 *    finger zooms and the map jumps, until reload. A document-level capture
 *    listener (runs before the SDK's own) remembers pointers that went down
 *    on the map and, when a new pointer goes down while another has been
 *    silent for GHOST_STALE_MS, dispatches a synthetic pointercancel for it so
 *    the SDK forgets it first.
 *
 * 4. Live ortho sync. The Field App's Drone Orthos panel (same origin) posts
 *    {type:'wri-ortho-sync', mapId, layers:[{id,url,title,itemId,sourceKml}]} to
 *    window.top whenever it has read the incident web map. If mapId is this
 *    map widget's web map, the guard reconciles the LIVE MapView: adds missing
 *    hosted tiled-imagery layers into the "Overflights" group, removes ortho
 *    layers the map no longer has, and drops KML layers of sources that are
 *    now tiled — so a freshly published ortho shows without reopening the map.
 *    The guard ALSO polls the web map item itself (config.orthoPollMs, default
 *    2 min; ~3 KB `modified` check, the map JSON only when it changed) and
 *    reconciles the same way — that is what keeps the ICP viewers' TVs and
 *    phones that never open the panel current without a reload.
 *
 * 5. Live pano refresh. Appending a feature does NOT change the web map's
 *    `modified` stamp, so (4)'s poll can never see a new 360 sphere, and a
 *    FeatureLayer already on the map keeps serving its cached features. So on
 *    every poll tick — before the `modified` early-out — the guard calls
 *    .refresh() on the incident pano layer, and the 360 Panoramas panel posts
 *    {type:'wri-pano-sync', mapId} for an immediate refresh on the uploader's
 *    own device. Refreshing a handful of points costs nothing.
 *
 * 6. Incident switch notice (Phase 2, 2026-10-24). Activation re-filters the
 *    stable map in place (refresh_incident_map.py rewrites every project-style
 *    definitionExpression value). An open viewer keeps the old filters until a
 *    reload. When (4)'s poll fetches a changed map JSON, the guard compares the
 *    incident value of its project filters with the live view's; if they
 *    differ it shows a one-tap "Reload" banner naming the new incident.
 *
 * 7. Incident Picker (Phase 3). While incident-scope shows a crew-picked incident other than the
 *    web map's, it owns the orthos (window.__wriIncident.ownsOrthos) and the reload banner stays
 *    quiet; (4) leaves the live map's orthos alone.
 *
 * 8. Popup clearance (2026-11-12, popup-clearance.ts): on a phone the docked popup is lifted above the bars
 *    ExB draws over the bottom of the view, so its last line is no longer under the map toolbar.
 *
 * Bound tool widgets see destroy as onActiveViewChange(null) and then the new
 * view — spill-trace / fire-cone cleanups were made view-null-safe for this.
 */








const TAG = '[wri-map-guard]';
const LOST_GRACE_MS = 8000;
const DEFAULT_RELEASE_MS = 20000;
const DEFAULT_ORTHO_POLL_MS = 120000;
// MapbaseView fields released by MapBase.destroyMapbaseView (mapbase.tsx)
const VIEW_HANDLES = ['watchInteractingHandle', 'extentWatchHandle', 'watchLodsHandle', 'fatalErrorWatchHandle'];
const VIEW_HANDLE_MAPS = ['highLightHandles', 'mapBaseViewEventHandles'];
const CSS = `
.wri-mg-wrap{position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 104px);z-index:10050;display:flex;justify-content:center;pointer-events:none}
.wri-mg-btn{pointer-events:auto;background:#EC2329;color:#fff;border:0;border-radius:999px;padding:12px 18px;font:700 14px/1.2 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.5);cursor:pointer}
.wri-mg-btn:active{background:#c41c22}
.wri-mg-top{position:fixed;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 72px);z-index:10050;display:flex;justify-content:center;pointer-events:none;padding:0 12px}
.wri-mg-note{pointer-events:auto;display:flex;align-items:center;gap:12px;background:#0c3346;color:#e0f2fe;border:1px solid #0369a1;border-radius:12px;padding:10px 12px 10px 16px;font:600 14px/1.3 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.5);max-width:560px}
.wri-mg-note button{border:0;border-radius:999px;background:#EC2329;color:#fff;font:700 13px/1 inherit;padding:9px 14px;cursor:pointer;white-space:nowrap}
`;
// Same project-style filter fields the activation runner rewrites
// (wri-incident-setup/refresh_incident_map.py PROJECT_FIELDS).
const PROJECT_FILTER_RE = /\b(ProjectName|project_name|incident_id|IncidentID|project|Project)\s*(?:=|LIKE)\s*'([^']*)'/gi;
/** Most common project-style filter value across these definitionExpressions. */
function incidentValue(exprs) {
    const n = {};
    exprs.forEach(de => {
        if (!de)
            return;
        PROJECT_FILTER_RE.lastIndex = 0;
        let m;
        while ((m = PROJECT_FILTER_RE.exec(de))) {
            if (m[2])
                n[m[2]] = (n[m[2]] || 0) + 1;
        }
    });
    let best = '', bestN = 0;
    Object.keys(n).forEach(v => { if (n[v] > bestN) {
        best = v;
        bestN = n[v];
    } });
    return best;
}
function webmapExprs(data) {
    const out = [];
    const walk = (ls) => (ls || []).forEach(l => {
        var _a;
        const de = (_a = l === null || l === void 0 ? void 0 : l.layerDefinition) === null || _a === void 0 ? void 0 : _a.definitionExpression;
        if (de)
            out.push(de);
        if (l === null || l === void 0 ? void 0 : l.layers)
            walk(l.layers);
    });
    walk(data === null || data === void 0 ? void 0 : data.operationalLayers);
    return out;
}
function viewExprs(view) {
    try {
        return view.map.allLayers.toArray().map((l) => (l === null || l === void 0 ? void 0 : l.definitionExpression) || '').filter(Boolean);
    }
    catch (e) {
        return [];
    }
}
// A real finger keeps emitting pointermove; 1.5 s of silence from a pointer the
// SDK still holds is a lost one. (Cost of a false positive: a finger resting
// >1.5 s before a pinch is dropped by the SDK until it lifts and re-touches.)
const GHOST_STALE_MS = 1500;
/** Watch pointers on this view's container; before a new pointer-down reaches the
 *  SDK, cancel any pointer that has been silent for GHOST_STALE_MS (a real finger
 *  keeps emitting pointermove; a lost one never will). Returns a disposer. */
function installGhostHeal(view, mapWidgetId) {
    const container = (view === null || view === void 0 ? void 0 : view.container) || null;
    if (!container)
        return () => { };
    const active = new Map(); // pointerId -> last event time (ms)
    const inView = (e) => { try {
        return container.contains(e.target);
    }
    catch (err) {
        return false;
    } };
    const onDown = (e) => {
        if (!inView(e))
            return;
        const now = performance.now();
        active.forEach((t, id) => {
            // same id re-used = the previous touch ended without anyone seeing it (WebKit
            // recycles touch ids); any other id counts once it has been silent long enough
            if (id !== e.pointerId && now - t <= GHOST_STALE_MS)
                return;
            active.delete(id);
            try {
                const target = view.surface || container;
                target.dispatchEvent(new PointerEvent('pointercancel', {
                    pointerId: id, pointerType: e.pointerType || 'touch', bubbles: true, cancelable: true, isPrimary: false,
                }));
                const w = window;
                w.__wriGhostPointers = (w.__wriGhostPointers || 0) + 1;
                console.warn(`${TAG} ${mapWidgetId}: cleared a ghost pointer (id ${id}, silent ${Math.round((now - t) / 1000)} s) before pointer ${e.pointerId} went down`);
            }
            catch (err) {
                console.warn(TAG, 'ghost heal failed', err);
            }
        });
        active.set(e.pointerId, now);
    };
    const onMove = (e) => { if (active.has(e.pointerId))
        active.set(e.pointerId, performance.now()); };
    // an up/cancel that lands OUTSIDE the container (no capture) is one the SDK may
    // have missed too, so only forget the pointer when the map itself saw the end
    const onEnd = (e) => { if (inView(e))
        active.delete(e.pointerId); };
    const opts = { capture: true };
    document.addEventListener('pointerdown', onDown, opts);
    document.addEventListener('pointermove', onMove, opts);
    document.addEventListener('pointerup', onEnd, opts);
    document.addEventListener('pointercancel', onEnd, opts);
    return () => {
        document.removeEventListener('pointerdown', onDown, opts);
        document.removeEventListener('pointermove', onMove, opts);
        document.removeEventListener('pointerup', onEnd, opts);
        document.removeEventListener('pointercancel', onEnd, opts);
        active.clear();
    };
}
/** Destroy the MapView ExB parked for a hidden map page. Returns what happened. */
function releaseCachedView(mapWidgetId, dsId) {
    var _a, _b, _c, _d, _e;
    const ms = jimu_core__WEBPACK_IMPORTED_MODULE_1__.MutableStoreManager.getInstance();
    const key = `${mapWidgetId}-restoreData-${dsId}`;
    const rd = ms.getStateValue([mapWidgetId, 'restoreData', key]);
    if (!rd)
        return 'nothing parked';
    const view = rd.view;
    if (!view) {
        ms.updateStateValue(mapWidgetId, `restoreData.${key}`, null);
        return 'parked entry had no view; cleared';
    }
    if (!view.isInCaching)
        return 'view is mounted; left alone';
    try {
        for (const k of VIEW_HANDLES) {
            try {
                (_b = (_a = view[k]) === null || _a === void 0 ? void 0 : _a.remove) === null || _b === void 0 ? void 0 : _b.call(_a);
            }
            catch (e) { }
            view[k] = null;
        }
        for (const k of VIEW_HANDLE_MAPS) {
            const handles = view[k] || {};
            for (const h of Object.keys(handles)) {
                try {
                    (_d = (_c = handles[h]) === null || _c === void 0 ? void 0 : _c.remove) === null || _d === void 0 ? void 0 : _d.call(_c);
                }
                catch (e) { }
            }
            view[k] = {};
        }
        if (view.stationaryTimerId) {
            clearTimeout(view.stationaryTimerId);
            view.stationaryTimerId = null;
        }
        const jmvId = ((_e = view.dataSourceInfo) === null || _e === void 0 ? void 0 : _e.jimuMapViewId) || `${mapWidgetId}-${dsId}`;
        try {
            jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.MapViewManager.getInstance().destroyJimuMapView(jmvId);
        }
        catch (e) {
            console.warn(TAG, 'destroyJimuMapView failed', e);
        }
        if (!view.destroyed) {
            try {
                view.destroy();
            }
            catch (e) {
                console.warn(TAG, 'view.destroy failed', e);
            }
        }
    }
    finally {
        // MapBase's constructor reads this: null => build a fresh view
        ms.updateStateValue(mapWidgetId, `restoreData.${key}`, null);
    }
    return 'released the parked MapView';
}
const ORTHO_PREFIX = 'ortho_';
// layer id incident_panos.py writes for the 360 layer on every client stable map
const PANO_LAYER_ID = 'wri_incident_panos';
const OVERFLIGHTS = 'Overflights';
// Same rule as ortho-trim. On a phone the ortho layers start OFF and stay scale-gated (an
// iPhone 13 died the moment it zoomed into one screen of LERC tiles, 2026-09-21); the sync
// below may HIDE an ortho on a phone (superseded) but must never turn one on, and adds new
// ones hidden + gated -- otherwise the 2-minute poll undid the trim two minutes later.
const PHONE_ORTHO_MIN_SCALE = 5000;
const isPhone = () => {
    try {
        return window.matchMedia('(pointer: coarse)').matches && Math.min(window.screen.width, window.screen.height) <= 820;
    }
    catch (e) {
        return false;
    }
};
const phoneKeepsOrthosOff = () => {
    if (!isPhone())
        return false;
    try {
        return localStorage.getItem('wri_ortho_full') !== '1';
    }
    catch (e) {
        return true;
    }
};
/** The web map's ortho layers (what the panel would post), from item data JSON. */
function orthoLayersFromWebmap(data) {
    const out = [];
    const walk = (layers) => (layers || []).forEach((l) => {
        var _a;
        if (typeof (l === null || l === void 0 ? void 0 : l.id) === 'string' && l.id.startsWith(ORTHO_PREFIX) && l.url) {
            out.push({ id: l.id, url: l.url, title: l.title, itemId: l.itemId, visible: l.visibility !== false,
                kind: l.layerType === 'ArcGISImageServiceLayer' ? 'dynamic' : 'tiled', format: l.format,
                sourceKml: ((_a = l.wriOrtho) === null || _a === void 0 ? void 0 : _a.sourceKml) || l.id.slice(ORTHO_PREFIX.length) });
        }
        if ((l === null || l === void 0 ? void 0 : l.layerType) === 'GroupLayer')
            walk(l.layers);
    });
    walk(data === null || data === void 0 ? void 0 : data.operationalLayers);
    return out;
}
/** Make the live map match the web map's ortho layers. Returns a summary or null when nothing changed. */
function syncOrthos(view, desired) {
    const map = view === null || view === void 0 ? void 0 : view.map;
    if (!map || !Array.isArray(desired))
        return null;
    const isOrtho = (l) => typeof (l === null || l === void 0 ? void 0 : l.id) === 'string' && l.id.startsWith(ORTHO_PREFIX);
    const existing = map.allLayers.filter(isOrtho).toArray();
    const want = new Map(desired.filter(d => d && d.id && d.url).map(d => [d.id, d]));
    let removed = 0, added = 0, kml = 0, shown = 0;
    const phoneOff = phoneKeepsOrthosOff();
    const isDynamic = (d) => d.kind === 'dynamic' || (!d.kind && !!d.format);
    existing.forEach(l => {
        const d = want.get(l.id);
        if (!d) {
            try {
                (l.parent || map).remove(l);
                removed++;
            }
            catch (e) { }
            return;
        }
        // the web map swapped this ortho's service (tiled -> dynamic on the JPEG route, or a
        // --republish): the live layer must be rebuilt, not just toggled
        const liveDynamic = l.type === 'imagery';
        if (liveDynamic !== isDynamic(d) || (l.url && d.url && l.url.replace(/\/$/, '') !== d.url.replace(/\/$/, ''))) {
            try {
                (l.parent || map).remove(l);
                removed++;
            }
            catch (e) { }
            return;
        }
        // an ortho a newer one supersedes is hidden in the web map, not dropped (ortho_webmap
        // .apply_newest_at_location) — a live view must follow, or the TV keeps drawing the stale one
        const v = d.visible !== false;
        if (v && phoneOff && l.type === 'imagery-tile')
            return; // phones: never switch a LERC ortho on
        if (l.visible !== v) {
            try {
                l.visible = v;
                shown++;
            }
            catch (e) { }
        }
    });
    // KML layers of sources that are tiled now (desktop shells still hold them; phones purge on load)
    const kmlIds = new Set(desired.map(d => d.sourceKml).filter(Boolean));
    map.allLayers.filter((l) => l.type === 'kml').toArray().forEach((l) => {
        const hit = (l.portalItem && kmlIds.has(l.portalItem.id)) || [...kmlIds].some(id => (l.url || '').indexOf(id) >= 0);
        if (hit) {
            try {
                (l.parent || map).remove(l);
                kml++;
            }
            catch (e) { }
        }
    });
    const stillThere = new Set(map.allLayers.filter(isOrtho).toArray().map((l) => l.id));
    const missing = desired.filter(d => want.has(d.id) && !stillThere.has(d.id));
    if (missing.length) {
        let group = map.layers.find((l) => l.type === 'group' && l.title === OVERFLIGHTS);
        if (!group) {
            group = new esri_layers_GroupLayer__WEBPACK_IMPORTED_MODULE_6__["default"]({ id: 'wri_overflights', title: OVERFLIGHTS, visibilityMode: 'independent', visible: true });
            map.add(group);
        }
        group.visible = true;
        missing.forEach(d => {
            try {
                const props = { id: d.id, url: d.url, title: d.title || d.id, visible: d.visible !== false };
                if (isDynamic(d)) {
                    props.format = d.format || 'jpgpng'; // server-rendered picture per view: phone-safe
                    group.add(new esri_layers_ImageryLayer__WEBPACK_IMPORTED_MODULE_5__["default"](props), 0);
                }
                else {
                    if (phoneOff) {
                        props.visible = false;
                        props.minScale = PHONE_ORTHO_MIN_SCALE;
                    }
                    group.add(new esri_layers_ImageryTileLayer__WEBPACK_IMPORTED_MODULE_4__["default"](props), 0);
                }
                added++;
            }
            catch (e) {
                console.warn(TAG, 'could not add ortho layer', d.id, e);
            }
        });
    }
    if (!added && !removed && !kml && !shown)
        return null;
    return `+${added} ortho, -${removed} ortho, -${kml} kml, ${shown} visibility`;
}
function refreshPanos(view) {
    var _a, _b, _c;
    // The pano layer is on the map already (incident_panos.py put it there, filtered to the
    // project); only its feature cache is stale. Match on the layer id first and fall back to
    // the service name, because a map edited by hand in AGOL can lose the id.
    const layers = (((_c = (_b = (_a = view === null || view === void 0 ? void 0 : view.map) === null || _a === void 0 ? void 0 : _a.allLayers) === null || _b === void 0 ? void 0 : _b.toArray) === null || _c === void 0 ? void 0 : _c.call(_b)) || []);
    const hit = layers.find(l => (l === null || l === void 0 ? void 0 : l.id) === PANO_LAYER_ID) ||
        layers.find(l => typeof (l === null || l === void 0 ? void 0 : l.url) === 'string' && l.url.indexOf('Incident360Panoramas') >= 0);
    if (!hit || typeof hit.refresh !== 'function')
        return false;
    hit.refresh();
    const w = window;
    w.__wriPanoRefreshes = (w.__wriPanoRefreshes || 0) + 1;
    return true;
}
const Widget = (props) => {
    var _a;
    const cfg = props.config || {};
    const releaseOnHide = !!cfg.releaseOnHide;
    const releaseDelayMs = Number(cfg.releaseDelayMs) > 0 ? Number(cfg.releaseDelayMs) : DEFAULT_RELEASE_MS;
    // The same signal the map widget unmounts/parks on; undefined => treat as visible
    const visible = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useContext(jimu_core__WEBPACK_IMPORTED_MODULE_1__.PageVisibilityContext) !== false;
    const mapWidgetId = (_a = props.useMapWidgetIds) === null || _a === void 0 ? void 0 : _a[0];
    const [lost, setLost] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [switchedTo, setSwitchedTo] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState('');
    const watchRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(null);
    const lostTimerRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(null);
    const healRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(null);
    const viewRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(null);
    const dsId = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useMemo(() => {
        var _a, _b, _c, _d, _e;
        if (!mapWidgetId)
            return null;
        const w = (_b = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().getState().appConfig) === null || _a === void 0 ? void 0 : _a.widgets) === null || _b === void 0 ? void 0 : _b[mapWidgetId];
        return ((_d = (_c = w === null || w === void 0 ? void 0 : w.useDataSources) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.dataSourceId) || ((_e = w === null || w === void 0 ? void 0 : w.config) === null || _e === void 0 ? void 0 : _e.initialMapDataSourceID) || null;
    }, [mapWidgetId]);
    const webmapItemId = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useMemo(() => {
        var _a, _b;
        if (!dsId)
            return null;
        const ds = (_b = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().getState().appConfig) === null || _a === void 0 ? void 0 : _a.dataSources) === null || _b === void 0 ? void 0 : _b[dsId];
        return (ds === null || ds === void 0 ? void 0 : ds.itemId) || null;
    }, [dsId]);
    // (4) live ortho sync from the Drone Orthos panel (same-origin iframe -> window.top)
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const onMsg = (e) => {
            var _a;
            if (e.origin !== location.origin)
                return;
            const d = e.data;
            if (!d || !webmapItemId || d.mapId !== webmapItemId)
                return;
            if (d.type !== 'wri-ortho-sync' && d.type !== 'wri-pano-sync')
                return;
            const view = viewRef.current;
            if (!view || view.destroyed)
                return;
            if (d.type === 'wri-pano-sync') {
                try {
                    const did = refreshPanos(view);
                    console.log(`${TAG} ${mapWidgetId}: pano sync -> ${did ? 'refreshed' : 'no pano layer on this map'}`);
                }
                catch (err) {
                    console.warn(TAG, 'pano sync failed', err);
                }
                return;
            }
            // the Incident Picker shows another incident's orthos on this device: leave them be
            if ((_a = window.__wriIncident) === null || _a === void 0 ? void 0 : _a.ownsOrthos)
                return;
            try {
                const out = syncOrthos(view, d.layers || []);
                if (out)
                    console.log(`${TAG} ${mapWidgetId}: synced orthos on the live map (${out})`);
                const w = window;
                w.__wriOrthoSyncs = (w.__wriOrthoSyncs || 0) + 1;
            }
            catch (err) {
                console.warn(TAG, 'ortho sync failed', err);
            }
        };
        window.addEventListener('message', onMsg);
        return () => window.removeEventListener('message', onMsg);
    }, [webmapItemId, mapWidgetId]);
    // (4b) poll the web map item: `modified` first (tiny), the map JSON only on change. Runs while
    // (`_wri` timestamp: an identical GET is answered from cache and the poll never sees an edit; cacheBust is a no-op here)
    // this page is visible and the tab is in the foreground; the first tick only takes a baseline.
    let orthoPollMs = cfg.orthoPollMs === 0 ? 0 : (Number(cfg.orthoPollMs) > 0 ? Number(cfg.orthoPollMs) : DEFAULT_ORTHO_POLL_MS);
    try { // test hook: shorten the poll under wri_debug so a headless check need not wait 2 min per step
        if (localStorage.getItem('wri_debug') === '1' && Number(localStorage.getItem('wri_ortho_poll_ms')) > 0)
            orthoPollMs = Number(localStorage.getItem('wri_ortho_poll_ms'));
    }
    catch (e) { }
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        var _a, _b;
        if (!webmapItemId || !dsId || !orthoPollMs || !visible)
            return;
        const ds = (_b = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().getState().appConfig) === null || _a === void 0 ? void 0 : _a.dataSources) === null || _b === void 0 ? void 0 : _b[dsId];
        const portal = ((ds === null || ds === void 0 ? void 0 : ds.portalUrl) || 'https://www.arcgis.com').replace(/\/+$/, '');
        let last = 0;
        let busy = false;
        let dbg = false;
        try {
            dbg = localStorage.getItem('wri_debug') === '1';
        }
        catch (e) { }
        if (dbg)
            console.log(`${TAG} ${mapWidgetId}: ortho poll armed (${orthoPollMs} ms)`);
        const tick = () => __awaiter(void 0, void 0, void 0, function* () {
            var _a, _b, _c;
            const view = viewRef.current;
            if (busy || !view || view.destroyed || document.visibilityState === 'hidden') {
                if (dbg)
                    console.log(`${TAG} ${mapWidgetId}: ortho poll skip (busy=${busy} view=${!!view} destroyed=${!!(view === null || view === void 0 ? void 0 : view.destroyed)} vis=${document.visibilityState})`);
                return;
            }
            busy = true;
            try {
                // panos first: appending a feature does not bump `modified`, so this must not sit
                // behind the early-out below or a new sphere would never appear on an open map
                try {
                    refreshPanos(view);
                }
                catch (err) { /* a map without the layer is normal */ }
                const meta = yield (0,esri_request__WEBPACK_IMPORTED_MODULE_7__["default"])(`${portal}/sharing/rest/content/items/${webmapItemId}`, { query: { f: 'json', _wri: Date.now() }, responseType: 'json' });
                const mod = Number((_a = meta === null || meta === void 0 ? void 0 : meta.data) === null || _a === void 0 ? void 0 : _a.modified) || 0;
                if (dbg)
                    console.log(`${TAG} ${mapWidgetId}: ortho poll modified=${mod} last=${last}`);
                if (!last) {
                    last = mod;
                    return;
                }
                if (mod <= last)
                    return;
                last = mod;
                const data = yield (0,esri_request__WEBPACK_IMPORTED_MODULE_7__["default"])(`${portal}/sharing/rest/content/items/${webmapItemId}/data`, { query: { f: 'json', _wri: Date.now() }, responseType: 'json' });
                // (6) incident switched under an open viewer -> offer a reload
                const nowInc = incidentValue(webmapExprs(data === null || data === void 0 ? void 0 : data.data));
                const liveInc = incidentValue(viewExprs(view));
                if (dbg)
                    console.log(`${TAG} ${mapWidgetId}: incident filter live=${liveInc} map=${nowInc}`);
                // ...unless the crew PICKED an incident in the Incident Picker (incident-scope):
                // then the web map's value is the primary's, not what this device chose to see
                if (nowInc && liveInc && nowInc !== liveInc && !((_b = window.__wriIncident) === null || _b === void 0 ? void 0 : _b.picked))
                    setSwitchedTo(nowInc);
                const out = ((_c = window.__wriIncident) === null || _c === void 0 ? void 0 : _c.ownsOrthos) ? null : syncOrthos(view, orthoLayersFromWebmap(data === null || data === void 0 ? void 0 : data.data));
                const w = window;
                w.__wriOrthoPolls = (w.__wriOrthoPolls || 0) + 1;
                if (out)
                    console.log(`${TAG} ${mapWidgetId}: web map changed — synced orthos (${out})`);
            }
            catch (e) {
                console.warn(TAG, 'ortho poll', (e === null || e === void 0 ? void 0 : e.message) || e);
            }
            finally {
                busy = false;
            }
        });
        const t = setInterval(tick, orthoPollMs);
        tick();
        return () => { clearInterval(t); if (dbg)
            console.log(`${TAG} ${mapWidgetId}: ortho poll disarmed`); };
    }, [webmapItemId, dsId, orthoPollMs, visible, mapWidgetId]);
    // (2) release the parked view after the page has stayed hidden for a while
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        if (!releaseOnHide || visible || !mapWidgetId || !dsId)
            return;
        const t = setTimeout(() => {
            try {
                console.log(`${TAG} ${mapWidgetId}: ${releaseCachedView(mapWidgetId, dsId)}`);
            }
            catch (e) {
                console.warn(TAG, 'release failed', e);
            }
        }, releaseDelayMs);
        return () => clearTimeout(t); // came back early: keep the parked view
    }, [releaseOnHide, visible, mapWidgetId, dsId, releaseDelayMs]);
    const clearLostWatch = () => {
        var _a, _b;
        try {
            (_a = watchRef.current) === null || _a === void 0 ? void 0 : _a.remove();
        }
        catch (e) { }
        watchRef.current = null;
        try {
            (_b = healRef.current) === null || _b === void 0 ? void 0 : _b.call(healRef);
        }
        catch (e) { }
        healRef.current = null;
        if (lostTimerRef.current) {
            clearTimeout(lostTimerRef.current);
            lostTimerRef.current = null;
        }
    };
    // (1) fatalError backstop
    const onActiveViewChange = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useCallback((jmv) => {
        clearLostWatch();
        setLost(false);
        const view = jmv === null || jmv === void 0 ? void 0 : jmv.view;
        viewRef.current = view || null;
        // test hook: the MapView is otherwise unreachable from page context
        try {
            if (localStorage.getItem('wri_debug') === '1') {
                window.__wriViews = window.__wriViews || {};
                window.__wriViews[mapWidgetId] = view;
            }
        }
        catch (e) { }
        if (!view)
            return;
        // (3) ghost-pointer heal — needs the container, which exists from creation
        const unHeal = installGhostHeal(view, mapWidgetId);
        // (8) popup clearance (2026-11-12): a bottom-docked popup is lifted above the map's bottom toolbar
        const unClear = (0,_popup_clearance__WEBPACK_IMPORTED_MODULE_8__.watchPopupClearance)(view);
        healRef.current = () => { try {
            unHeal && unHeal();
        }
        finally {
            unClear();
        } };
        watchRef.current = (0,esri_core_reactiveUtils__WEBPACK_IMPORTED_MODULE_3__.watch)(() => view.fatalError, (err) => {
            if (!err) {
                setLost(false);
                if (lostTimerRef.current) {
                    clearTimeout(lostTimerRef.current);
                    lostTimerRef.current = null;
                }
                return;
            }
            console.warn(`${TAG} ${mapWidgetId}: WebGL context lost (${(err === null || err === void 0 ? void 0 : err.message) || err}); waiting ${LOST_GRACE_MS / 1000}s for ExB recovery`);
            if (lostTimerRef.current)
                clearTimeout(lostTimerRef.current);
            lostTimerRef.current = setTimeout(() => {
                if (view.fatalError && !view.destroyed)
                    setLost(true);
            }, LOST_GRACE_MS);
        }, { initial: true });
    }, [mapWidgetId]);
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => clearLostWatch, []);
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: [mapWidgetId
                ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.JimuMapViewComponent, { useMapWidgetId: mapWidgetId, onActiveViewChange: onActiveViewChange })
                : null, switchedTo && visible && !lost
                ? jimu_core__WEBPACK_IMPORTED_MODULE_1__.ReactDOM.createPortal((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-mg-top", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("style", { children: CSS }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-mg-note", role: "status", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { children: ["The incident map now shows ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", { children: switchedTo }), "."] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { onClick: () => { location.reload(); }, children: "Reload" })] })] }), document.body)
                : null, lost && visible
                ? jimu_core__WEBPACK_IMPORTED_MODULE_1__.ReactDOM.createPortal((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-mg-wrap", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("style", { children: CSS }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "wri-mg-btn", onClick: () => { location.reload(); }, children: "Map display was lost \u2014 tap to restore" })] }), document.body)
                : null] }));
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy93cmktbWFwLWd1YXJkL2Rpc3QvcnVudGltZS93aWRnZXQuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7Ozs7Ozs7Ozs7Ozs7R0FhRztBQUM0QztBQUV4QyxNQUFNLGVBQWUsR0FBRzs7OztDQUk5QjtBQUVELElBQUksTUFBTSxHQUFHLEtBQUs7QUFDbEIsU0FBUyxRQUFRO0lBQ2YsSUFBSSxNQUFNO1FBQUUsT0FBTTtJQUNsQixNQUFNLEdBQUcsSUFBSTtJQUNiLE1BQU0sQ0FBQyxHQUFHLFFBQVEsQ0FBQyxhQUFhLENBQUMsT0FBTyxDQUFDLENBQUM7SUFBQyxDQUFDLENBQUMsWUFBWSxDQUFDLFVBQVUsRUFBRSxhQUFhLENBQUMsQ0FBQztJQUFDLENBQUMsQ0FBQyxXQUFXLEdBQUcsZUFBZTtJQUNySCxRQUFRLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUM7QUFDOUIsQ0FBQztBQUVELHdGQUF3RjtBQUNqRixTQUFTLGFBQWEsQ0FBRSxTQUFzQjtJQUNuRCxNQUFNLENBQUMsR0FBRyxTQUFTLENBQUMscUJBQXFCLEVBQUU7SUFDM0MsSUFBSSxDQUFDLENBQUMsQ0FBQyxLQUFLLElBQUksQ0FBQyxDQUFDLENBQUMsTUFBTTtRQUFFLE9BQU8sQ0FBQztJQUNuQyxJQUFJLEdBQUcsR0FBRyxDQUFDLENBQUMsTUFBTTtJQUNsQixLQUFLLE1BQU0sRUFBRSxJQUFJLENBQUMsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUUsSUFBSSxFQUFFLElBQUksQ0FBQyxFQUFFLENBQUM7UUFDL0MsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksR0FBRyxDQUFDLENBQUMsS0FBSyxHQUFHLEVBQUUsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDLE1BQU0sR0FBRyxDQUFDO1FBQ2pELE1BQU0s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QUFDLEVBQUM7UUFBQyxDQUFDO0lBQ3RFLENBQUMsQ0FBQztJQUNGLGtHQUFrRztJQUNsRyxNQUFNLE1BQU0sR0FBRyxJQUFJLEdBQUcsQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLFNBQVMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQztJQUNyRSxHQUFHLENBQUMsU0FBUyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQU0sRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLElBQUksS0FBSyxLQUFLLENBQUMsQ0FBQyxPQUFPLEVBQUUsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFNLEVBQUUsRUFBRTtRQUM5RSxNQUFNLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxVQUFVLElBQUksTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLEVBQUUsQ0FBQyxDQUFDLElBQUksQ0FBQyxHQUFHLE1BQU0sQ0FBQyxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsSUFBSSxFQUFFLENBQUMsQ0FBQyxPQUFPLENBQUMsRUFBWSxDQUFDLElBQUksQ0FBQyxDQUFDO1FBQzdILElBQUksR0FBRyxFQUFFLENBQUM7WUFBQyxJQUFJLENBQUM7Z0JBQUMsQ0FBQyxDQUFDLENBQUMsTUFBTSxJQUFJLEdBQUcsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsQ0FBQztnQkFBQyxHQUFHLEVBQUU7WUFBQyxDQUFDO1lBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxFQUFDO1FBQUMsQ0FBQztJQUN0RSxDQUFDLENBQUM7SUFDRixNQUFNLFVBQVUsR0FBRyxJQUFJLEdBQUcsQ0FBQyxHQUFHLENBQUMsU0FBUyxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQyxPQUFPLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFNLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQztJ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Z2V0cy93cmktbWFwLWd1YXJkL3NyYy9ydW50aW1lL3BvcHVwLWNsZWFyYW5jZS50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvY29yZS9yZWFjdGl2ZVV0aWxzXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2xheWVycy9Hcm91cExheWVyXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2xheWVycy9JbWFnZXJ5TGF5ZXJcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvbGF5ZXJzL0ltYWdlcnlUaWxlTGF5ZXJcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvcmVxdWVzdFwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1hcmNnaXNcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlL2Vtb3Rpb25cIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL3dyaS1tYXAtZ3VhcmQvc3JjL3J1bnRpbWUvd2lkZ2V0LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvKipcclxuICogUG9wdXAgY2xlYXJhbmNlICgyMDI2LTExLTEyLCBGaWVsZCBBcHAgd2Fsa3Rocm91Z2ggcjEgYXQgMzkwIHB4OiB0aGUgbWFwJ3MgYm90dG9tIHRvb2xiYXIgY292ZXJlZCB0aGUgbGFzdCBsaW5lXHJcbiAqIG9mIGV2ZXJ5IHBvcHVwKS5cclxuICpcclxuICogT24gYSBwaG9uZSB0aGUgSlMgQVBJIGRvY2tzIHRoZSBwb3B1cCBhdCB0aGUgYm90dG9tIG9mIHRoZSB2aWV3IChkZWZhdWx0IGRvY2sgYnJlYWtwb2ludCA1NDQgcHg7IEV4QidzXHJcbiAqIHVwZGF0ZVBvcHVwRG9ja1BhcmFtcyBhbHNvIHR1cm5zIGEgY29uZmlndXJlZCBkb2NrIGludG8gXCJib3R0b20tY2VudGVyXCIgYXQgdGhlIHhzbWFsbCBicmVha3BvaW50KS4gRXhCJ3MgbWFwXHJcbiAqIHRvb2xzIHNpdCBvbiB0b3Agb2YgdGhlIHZpZXcgaW4gdGhlaXIgb3duIGxheWVyLCBzbyB0aGUgZG9ja2VkIHBvcHVwJ3MgbGFzdCBsaW5lIGVuZHMgdXAgdW5kZXIgdGhlbS5cclxuICpcclxuICogVGhpcyBtZWFzdXJlcyB3aGF0IHNpdHMgb3ZlciB0aGUgYm90dG9tIGVkZ2Ugb2YgdGhlIHZpZXcgKHdoYXRldmVyIGlzIGRyYXduIHRoZXJlIHRoYXQgaXNuJ3QgdGhlIG1hcCBvciB0aGUgcG9wdXBcclxuICogYW5kIGlzIGxlc3MgdGhhbiA0MCAlIG9mIHRoZSB2aWV3J3MgaGVpZ2h0OiB0aGUgdG9vbGJhciwgdGhlIHNjYWxlIGJhcikgYW5kIGxpZnRzIGEgYm90dG9tLWRvY2tlZCBwb3B1cCBieSB0aGF0XHJcbiAqIG11Y2ggKENTUyB2YXIgLS13cmktcG9wdXAtY2xlYXIgb24gdGhlIHZpZXcgY29udGFpbmVyKS4gUmUtbWVhc3VyZWQgZWFjaCB0aW1lIGEgcG9wdXAgb3BlbnMgYW5kIHdoZW4gdGhlIHZpZXdcclxuICogcmVzaXplcywgc28gYSB0b29sYmFyIHRoYXQgZGlmZmVycyBwZXIgbWFwIG9yIHBlciBzY3JlZW4gc2l6ZSBpcyBmb2xsb3dlZC4gTm90aGluZyBjaGFuZ2VzIG9uIHdpZGUgc2NyZWVucyB3aGVyZVxyXG4gKiBub3RoaW5nIG92ZXJsYXBzIHRoZSBib3R0b20gZWRnZSAodGhlIHZhciBzdGF5cyAwKS5cclxuICovXHJcbmltcG9ydCB7IHdhdGNoIH0gZnJvbSAnZXNyaS9jb3JlL3JlYWN0aXZlVXRpbHMnXHJcblxyXG5leHBvcnQgY29uc3QgUE9QVVBfQ0xFQVJfQ1NTID0gYFxyXG4uZXNyaS1wb3B1cC0taXMtZG9ja2VkLWJvdHRvbS1jZW50ZXIgLmVzcmktcG9wdXBfX21haW4tY29udGFpbmVyLFxyXG4uZXNyaS1wb3B1cC0taXMtZG9ja2VkLWJvdHRvbS1sZWZ0IC5lc3JpLXBvcHVwX19tYWluLWNvbnRhaW5lcixcclxuLmVzcmktcG9wdXAtLWlzLWRvY2tlZC1ib3R0b20tcmlnaHQgLmVzcmktcG9wdXBfX21haW4tY29udGFpbmVye21hcmdpbi1ib3R0b206dmFyKC0td3JpLXBvcHVwLWNsZWFyLDBweCkhaW1wb3J0YW50O21heC1oZWlnaHQ6Y2FsYygxMDAlIC0gdmFyKC0td3JpLXBvcHVwLWNsZWFyLDBweCkgLSA4cHgpIWltcG9ydGFudH1cclxuYFxyXG5cclxubGV0IHN0eWxlZCA9IGZhbHNlXHJcbmZ1bmN0aW9uIGFkZFN0eWxlICgpIHtcclxuICBpZiAoc3R5bGVkKSByZXR1cm5cclxuICBzdHlsZWQgPSB0cnVlXHJcbiAgY29uc3QgcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3N0eWxlJyk7IHMuc2V0QXR0cmlidXRlKCdkYXRhLXdyaScsICdwb3B1cC1jbGVhcicpOyBzLnRleHRDb250ZW50ID0gUE9QVVBfQ0xFQVJfQ1NTXHJcbiAgZG9jdW1lbnQuaGVhZC5hcHBlbmRDaGlsZChzKVxyXG59XHJcblxyXG4vKiogcHggb2YgdGhlIHZpZXcncyBib3R0b20gZWRnZSBjb3ZlcmVkIGJ5IHNvbWV0aGluZyB0aGF0IGlzbid0IHRoZSBtYXAgb3IgaXRzIHBvcHVwICovXHJcbmV4cG9ydCBmdW5jdGlvbiBib3R0b21PdmVybGFwIChjb250YWluZXI6IEhUTUxFbGVtZW50KTogbnVtYmVyIHtcclxuICBjb25zdCByID0gY29udGFpbmVyLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXHJcbiAgaWYgKCFyLndpZHRoIHx8ICFyLmhlaWdodCkgcmV0dXJuIDBcclxuICBsZXQgdG9wID0gci5ib3R0b21cclxuICBmb3IgKGNvbnN0IGZ4IG9mIFswLjA4LCAwLjI1LCAwLjUsIDAuNzUsIDAuOTJdKSB7XHJcbiAgICBjb25zdCB4ID0gci5sZWZ0ICsgci53aWR0aCAqIGZ4LCB5ID0gci5ib3R0b20gLSAzXHJcbiAgICBjb25zdCBzdGFjayA9IChkb2N1bWVudC5lbGVtZW50c0Zyb21Qb2ludCA/IGRvY3VtZW50LmVsZW1lbnRzRnJvbVBvaW50KHgsIHkpIDogW10pIGFzIEhUTUxFbGVtZW50W11cclxuICAgIGZvciAoY29uc3QgZWwgb2Ygc3RhY2spIHtcclxuICAgICAgaWYgKGVsID09PSBjb250YWluZXIgfHwgZWwuY29udGFpbnMoY29udGFpbmVyKSkgYnJlYWsgICAgICAgICAgIC8vIHJlYWNoZWQgdGhlIG1hcCBpdHNlbGYgKG9yIGl0cyBhbmNlc3RvcnMpOiBub3RoaW5nIGFib3ZlXHJcbiAgICAgIGlmIChlbC5jbG9zZXN0KCcuZXNyaS1wb3B1cCcpIHx8IGVsLmNsb3Nlc3QoJy5lc3JpLXZpZXctc3VyZmFjZScpKSBjb250aW51ZVxyXG4gICAgICBjb25zdCBlciA9IGVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXHJcbiAgICAgIGlmIChlci5oZWlnaHQgPj0gci5oZWlnaHQgKiAwLjQgfHwgZXIudG9wIDwgci50b3AgKyByLmhlaWdodCAqIDAuNSkgY29udGludWUgICAvLyBhIGZ1bGwtc2l6ZSBsYXllciwgbm90IGEgYmFyXHJcbiAgICAgIGlmIChlci50b3AgPCB0b3ApIHRvcCA9IGVyLnRvcFxyXG4gICAgfVxyXG4gIH1cclxuICByZXR1cm4gTWF0aC5tYXgoMCwgTWF0aC5taW4oTWF0aC5yb3VuZChyLmJvdHRvbSAtIHRvcCksIE1hdGgucm91bmQoci5oZWlnaHQgKiAwLjQpKSlcclxufVxyXG5cclxuLyoqIEtlZXAgYSBib3R0b20tZG9ja2VkIHBvcHVwIGNsZWFyIG9mIHRoZSBiYXJzIG92ZXIgdGhlIGJvdHRvbSBvZiB0aGUgdmlldy4gUmV0dXJucyBhIHJlbW92ZXIuICovXHJcbmV4cG9ydCBmdW5jdGlvbiB3YXRjaFBvcHVwQ2xlYXJhbmNlICh2aWV3OiBhbnkpOiAoKSA9PiB2b2lkIHtcclxuICBhZGRTdHlsZSgpXHJcbiAgY29uc3QgYXBwbHkgPSAoKSA9PiB7XHJcbiAgICBjb25zdCBjOiBIVE1MRWxlbWVudCA9IHZpZXc/LmNvbnRhaW5lclxyXG4gICAgaWYgKCFjIHx8IHZpZXcuZGVzdHJveWVkKSByZXR1cm5cclxuICAgIGNvbnN0IHB4ID0gYm90dG9tT3ZlcmxhcChjKVxyXG4gICAgYy5zdHlsZS5zZXRQcm9wZXJ0eSgnLS13cmktcG9wdXAtY2xlYXInLCBweCArICdweCcpXHJcbiAgfVxyXG4gIC8vIGEgZnJhbWUgbGF0ZXI6IHRoZSBwb3B1cCAvIEV4QidzIHRvb2wgbGF5b3V0IHJlbmRlciBhZnRlciB0aGUgY2hhbmdlIHRoYXQgdHJpZ2dlcnMgdGhpc1xyXG4gIGNvbnN0IGxhdGVyID0gKCkgPT4gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHJlcXVlc3RBbmltYXRpb25GcmFtZShhcHBseSkpXHJcbiAgY29uc3QgaGFuZGxlcyA9IFtcclxuICAgIHdhdGNoKCgpID0+IFt2aWV3Py5wb3B1cD8udmlzaWJsZSwgdmlldz8ucG9wdXA/LmN1cnJlbnREb2NrUG9zaXRpb25dLCBsYXRlciksXHJcbiAgICB3YXRjaCgoKSA9PiBbdmlldz8ud2lkdGgsIHZpZXc/LmhlaWdodF0sIGxhdGVyLCB7IGluaXRpYWw6IHRydWUgfSlcclxuICBdXHJcbiAgcmV0dXJuICgpID0+IGhhbmRsZXMuZm9yRWFjaChoID0+IHsgdHJ5IHsgaC5yZW1vdmUoKSB9IGNhdGNoIChlKSB7fSB9KVxyXG59XHJcbiIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2NvcmVfcmVhY3RpdmVVdGlsc19fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2xheWVyc19Hcm91cExheWVyX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfbGF5ZXJzX0ltYWdlcnlMYXllcl9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2xheWVyc19JbWFnZXJ5VGlsZUxheWVyX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfcmVxdWVzdF9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X2FyY2dpc19fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X2NvcmVfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfX2Vtb3Rpb25fcmVhY3RfanN4X3J1bnRpbWVfXzsiLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBleGlzdHMgKGRldmVsb3BtZW50IG9ubHkpXG5cdGlmIChfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXSA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0dmFyIGUgPSBuZXcgRXJyb3IoXCJDYW5ub3QgZmluZCBtb2R1bGUgJ1wiICsgbW9kdWxlSWQgKyBcIidcIik7XG5cdFx0ZS5jb2RlID0gJ01PRFVMRV9OT1RfRk9VTkQnO1xuXHRcdHRocm93IGU7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsIi8qKlxyXG4gKiBXUkkgTWFwIEd1YXJkIOKAlCBydW50aW1lLiBPbmUgaW52aXNpYmxlIDFweCBpbnN0YW5jZSBwZXIgbWFwIHBhZ2UsIGJvdW5kIHRvXHJcbiAqIHRoYXQgcGFnZSdzIG1hcCB3aWRnZXQgKHNhbWUgd2lyaW5nIGFzIGdvb2dsZS1kaXJlY3Rpb25zIC8gb3J0aG8tdHJpbSkuXHJcbiAqXHJcbiAqIDEuIENvbnRleHQtbG9zcyBiYWNrc3RvcC4gVGhlIEpTIEFQSSBzZXRzIHZpZXcuZmF0YWxFcnJvciB3aGVuIFdlYkdMIGxvc2VzXHJcbiAqICAgIGl0cyBjb250ZXh0IChpT1MgZG9lcyB0aGlzIHVuZGVyIG1lbW9yeSBwcmVzc3VyZSBiZWZvcmUgaXQga2lsbHMgdGhlXHJcbiAqICAgIHRhYikuIEV4QidzIG1hcCB3aWRnZXQgYWxyZWFkeSBjYWxscyB0cnlGYXRhbEVycm9yUmVjb3Zlcnkgd2hlbiB0aGUgbWFwXHJcbiAqICAgIGlzIHZpc2libGUgKG1hcGJhc2UudHN4IGZhdGFsRXJyb3JXYXRjaEhhbmRsZSkuIFRoaXMgd2lkZ2V0IG9ubHkgc3RlcHNcclxuICogICAgaW4gaWYgdGhlIGVycm9yIGlzIFNUSUxMIHRoZXJlIDggcyBsYXRlciwgd2l0aCBhIG9uZS10YXAgcmVsb2FkIOKAlCB0aGVcclxuICogICAgVVJMIGNhcnJpZXMgP3BhZ2U9cGFnZV9OLCBzbyB0aGUgcmVsb2FkIGxhbmRzIG9uIHRoZSBzYW1lIG1hcC5cclxuICpcclxuICogMi4gUmVsZWFzZS1vbi1oaWRlIChjb25maWcucmVsZWFzZU9uSGlkZSDigJQgcmVmZXJlbmNlIG1hcHMgb25seSkuIEV4QiBrZWVwc1xyXG4gKiAgICBldmVyeSB2aXNpdGVkIHBhZ2UgbW91bnRlZDsgd2hlbiBhIG1hcCBwYWdlIGhpZGVzLCB0aGUgbWFwIHdpZGdldCBwYXJrc1xyXG4gKiAgICBpdHMgTWFwVmlldyBpbiB0aGUgTXV0YWJsZVN0b3JlIGluc3RlYWQgb2YgZGVzdHJveWluZyBpdCAobWFwYmFzZS50c3g6XHJcbiAqICAgIFwiSlMgQVBJIGxpbWl0cyBvbmx5IDE2IGNhbnZhcyB3aXRoIFdlYkdMIGNvbnRleHQgLi4uIGNhY2hlIHRoZSBtYXBcclxuICogICAgd2lkZ2V0XCIpLiBUaHJlZSBtYXAgcGFnZXMgPSB0aHJlZSBsaXZlIFdlYkdMIGNvbnRleHRzICsgd2VibWFwcyBvbiBhXHJcbiAqICAgIHBob25lLiByZWxlYXNlRGVsYXlNcyBhZnRlciB0aGUgcGFnZSBoaWRlcywgdGhpcyBtaXJyb3JzIEV4QidzIG93blxyXG4gKiAgICBNYXBCYXNlLmRlc3Ryb3lNYXBiYXNlVmlldyBvbiB0aGUgUEFSS0VEIHZpZXcgKG5ldmVyIGEgbW91bnRlZCBvbmU6XHJcbiAqICAgIHZpZXcuaXNJbkNhY2hpbmcgbXVzdCBiZSB0cnVlKSBhbmQgY2xlYXJzIHRoZSBjYWNoZSBlbnRyeSwgc28gdGhlIG5leHRcclxuICogICAgdmlzaXQgYnVpbGRzIGEgZnJlc2ggdmlldyB2aWEgTWFwQmFzZSdzIG5vcm1hbCBjcmVhdGUgcGF0aC4gVGhlIEluY2lkZW50XHJcbiAqICAgIE1hcCBrZWVwcyByZWxlYXNlT25IaWRlPWZhbHNlIGFuZCBFeEIncyBpbnN0YW50IHJlc3RvcmUuXHJcbiAqXHJcbiAqIDMuIEdob3N0LXBvaW50ZXIgaGVhbCAoYWxsIG1hcHMpLiBUaGUgU0RLJ3MgUG9pbnRlckNsaWNrSG9sZEFuZERyYWcga2VlcHMgYVxyXG4gKiAgICBfcG9pbnRlclN0YXRlIG1hcCBrZXllZCBieSBwb2ludGVySWQgYW5kIHRyZWF0cyBhIHNlY29uZCBwb2ludGVyLWRvd25cclxuICogICAgd2hpbGUgb25lIGlzIHRyYWNrZWQgYXMgYSB0d28tZmluZ2VyIGRyYWcgKHBpbmNoKS4gSWYgYSBwb2ludGVyJ3MgdXAgL1xyXG4gKiAgICBjYW5jZWwgLyBsb3N0cG9pbnRlcmNhcHR1cmUgbmV2ZXIgYXJyaXZlcyAoc2VlbiBvbiBDaHJvbWUgaU9TIGFmdGVyIHRoZVxyXG4gKiAgICBTcGlsbCBUcmFqZWN0b3J5IHRhcCksIGV2ZXJ5IGxhdGVyIHNpbmdsZSBmaW5nZXIgcmVhZHMgYXMgYSBwaW5jaDogb25lXHJcbiAqICAgIGZpbmdlciB6b29tcyBhbmQgdGhlIG1hcCBqdW1wcywgdW50aWwgcmVsb2FkLiBBIGRvY3VtZW50LWxldmVsIGNhcHR1cmVcclxuICogICAgbGlzdGVuZXIgKHJ1bnMgYmVmb3JlIHRoZSBTREsncyBvd24pIHJlbWVtYmVycyBwb2ludGVycyB0aGF0IHdlbnQgZG93blxyXG4gKiAgICBvbiB0aGUgbWFwIGFuZCwgd2hlbiBhIG5ldyBwb2ludGVyIGdvZXMgZG93biB3aGlsZSBhbm90aGVyIGhhcyBiZWVuXHJcbiAqICAgIHNpbGVudCBmb3IgR0hPU1RfU1RBTEVfTVMsIGRpc3BhdGNoZXMgYSBzeW50aGV0aWMgcG9pbnRlcmNhbmNlbCBmb3IgaXQgc29cclxuICogICAgdGhlIFNESyBmb3JnZXRzIGl0IGZpcnN0LlxyXG4gKlxyXG4gKiA0LiBMaXZlIG9ydGhvIHN5bmMuIFRoZSBGaWVsZCBBcHAncyBEcm9uZSBPcnRob3MgcGFuZWwgKHNhbWUgb3JpZ2luKSBwb3N0c1xyXG4gKiAgICB7dHlwZTond3JpLW9ydGhvLXN5bmMnLCBtYXBJZCwgbGF5ZXJzOlt7aWQsdXJsLHRpdGxlLGl0ZW1JZCxzb3VyY2VLbWx9XX0gdG9cclxuICogICAgd2luZG93LnRvcCB3aGVuZXZlciBpdCBoYXMgcmVhZCB0aGUgaW5jaWRlbnQgd2ViIG1hcC4gSWYgbWFwSWQgaXMgdGhpc1xyXG4gKiAgICBtYXAgd2lkZ2V0J3Mgd2ViIG1hcCwgdGhlIGd1YXJkIHJlY29uY2lsZXMgdGhlIExJVkUgTWFwVmlldzogYWRkcyBtaXNzaW5nXHJcbiAqICAgIGhvc3RlZCB0aWxlZC1pbWFnZXJ5IGxheWVycyBpbnRvIHRoZSBcIk92ZXJmbGlnaHRzXCIgZ3JvdXAsIHJlbW92ZXMgb3J0aG9cclxuICogICAgbGF5ZXJzIHRoZSBtYXAgbm8gbG9uZ2VyIGhhcywgYW5kIGRyb3BzIEtNTCBsYXllcnMgb2Ygc291cmNlcyB0aGF0IGFyZVxyXG4gKiAgICBub3cgdGlsZWQg4oCUIHNvIGEgZnJlc2hseSBwdWJsaXNoZWQgb3J0aG8gc2hvd3Mgd2l0aG91dCByZW9wZW5pbmcgdGhlIG1hcC5cclxuICogICAgVGhlIGd1YXJkIEFMU08gcG9sbHMgdGhlIHdlYiBtYXAgaXRlbSBpdHNlbGYgKGNvbmZpZy5vcnRob1BvbGxNcywgZGVmYXVsdFxyXG4gKiAgICAyIG1pbjsgfjMgS0IgYG1vZGlmaWVkYCBjaGVjaywgdGhlIG1hcCBKU09OIG9ubHkgd2hlbiBpdCBjaGFuZ2VkKSBhbmRcclxuICogICAgcmVjb25jaWxlcyB0aGUgc2FtZSB3YXkg4oCUIHRoYXQgaXMgd2hhdCBrZWVwcyB0aGUgSUNQIHZpZXdlcnMnIFRWcyBhbmRcclxuICogICAgcGhvbmVzIHRoYXQgbmV2ZXIgb3BlbiB0aGUgcGFuZWwgY3VycmVudCB3aXRob3V0IGEgcmVsb2FkLlxyXG4gKlxyXG4gKiA1LiBMaXZlIHBhbm8gcmVmcmVzaC4gQXBwZW5kaW5nIGEgZmVhdHVyZSBkb2VzIE5PVCBjaGFuZ2UgdGhlIHdlYiBtYXAnc1xyXG4gKiAgICBgbW9kaWZpZWRgIHN0YW1wLCBzbyAoNCkncyBwb2xsIGNhbiBuZXZlciBzZWUgYSBuZXcgMzYwIHNwaGVyZSwgYW5kIGFcclxuICogICAgRmVhdHVyZUxheWVyIGFscmVhZHkgb24gdGhlIG1hcCBrZWVwcyBzZXJ2aW5nIGl0cyBjYWNoZWQgZmVhdHVyZXMuIFNvIG9uXHJcbiAqICAgIGV2ZXJ5IHBvbGwgdGljayDigJQgYmVmb3JlIHRoZSBgbW9kaWZpZWRgIGVhcmx5LW91dCDigJQgdGhlIGd1YXJkIGNhbGxzXHJcbiAqICAgIC5yZWZyZXNoKCkgb24gdGhlIGluY2lkZW50IHBhbm8gbGF5ZXIsIGFuZCB0aGUgMzYwIFBhbm9yYW1hcyBwYW5lbCBwb3N0c1xyXG4gKiAgICB7dHlwZTond3JpLXBhbm8tc3luYycsIG1hcElkfSBmb3IgYW4gaW1tZWRpYXRlIHJlZnJlc2ggb24gdGhlIHVwbG9hZGVyJ3NcclxuICogICAgb3duIGRldmljZS4gUmVmcmVzaGluZyBhIGhhbmRmdWwgb2YgcG9pbnRzIGNvc3RzIG5vdGhpbmcuXHJcbiAqXHJcbiAqIDYuIEluY2lkZW50IHN3aXRjaCBub3RpY2UgKFBoYXNlIDIsIDIwMjYtMTAtMjQpLiBBY3RpdmF0aW9uIHJlLWZpbHRlcnMgdGhlXHJcbiAqICAgIHN0YWJsZSBtYXAgaW4gcGxhY2UgKHJlZnJlc2hfaW5jaWRlbnRfbWFwLnB5IHJld3JpdGVzIGV2ZXJ5IHByb2plY3Qtc3R5bGVcclxuICogICAgZGVmaW5pdGlvbkV4cHJlc3Npb24gdmFsdWUpLiBBbiBvcGVuIHZpZXdlciBrZWVwcyB0aGUgb2xkIGZpbHRlcnMgdW50aWwgYVxyXG4gKiAgICByZWxvYWQuIFdoZW4gKDQpJ3MgcG9sbCBmZXRjaGVzIGEgY2hhbmdlZCBtYXAgSlNPTiwgdGhlIGd1YXJkIGNvbXBhcmVzIHRoZVxyXG4gKiAgICBpbmNpZGVudCB2YWx1ZSBvZiBpdHMgcHJvamVjdCBmaWx0ZXJzIHdpdGggdGhlIGxpdmUgdmlldydzOyBpZiB0aGV5XHJcbiAqICAgIGRpZmZlciBpdCBzaG93cyBhIG9uZS10YXAgXCJSZWxvYWRcIiBiYW5uZXIgbmFtaW5nIHRoZSBuZXcgaW5jaWRlbnQuXHJcbiAqXHJcbiAqIDcuIEluY2lkZW50IFBpY2tlciAoUGhhc2UgMykuIFdoaWxlIGluY2lkZW50LXNjb3BlIHNob3dzIGEgY3Jldy1waWNrZWQgaW5jaWRlbnQgb3RoZXIgdGhhbiB0aGVcclxuICogICAgd2ViIG1hcCdzLCBpdCBvd25zIHRoZSBvcnRob3MgKHdpbmRvdy5fX3dyaUluY2lkZW50Lm93bnNPcnRob3MpIGFuZCB0aGUgcmVsb2FkIGJhbm5lciBzdGF5c1xyXG4gKiAgICBxdWlldDsgKDQpIGxlYXZlcyB0aGUgbGl2ZSBtYXAncyBvcnRob3MgYWxvbmUuXHJcbiAqXHJcbiAqIDguIFBvcHVwIGNsZWFyYW5jZSAoMjAyNi0xMS0xMiwgcG9wdXAtY2xlYXJhbmNlLnRzKTogb24gYSBwaG9uZSB0aGUgZG9ja2VkIHBvcHVwIGlzIGxpZnRlZCBhYm92ZSB0aGUgYmFyc1xyXG4gKiAgICBFeEIgZHJhd3Mgb3ZlciB0aGUgYm90dG9tIG9mIHRoZSB2aWV3LCBzbyBpdHMgbGFzdCBsaW5lIGlzIG5vIGxvbmdlciB1bmRlciB0aGUgbWFwIHRvb2xiYXIuXHJcbiAqXHJcbiAqIEJvdW5kIHRvb2wgd2lkZ2V0cyBzZWUgZGVzdHJveSBhcyBvbkFjdGl2ZVZpZXdDaGFuZ2UobnVsbCkgYW5kIHRoZW4gdGhlIG5ld1xyXG4gKiB2aWV3IOKAlCBzcGlsbC10cmFjZSAvIGZpcmUtY29uZSBjbGVhbnVwcyB3ZXJlIG1hZGUgdmlldy1udWxsLXNhZmUgZm9yIHRoaXMuXHJcbiAqL1xyXG5pbXBvcnQgeyBSZWFjdCwgUmVhY3RET00sIGdldEFwcFN0b3JlLCBNdXRhYmxlU3RvcmVNYW5hZ2VyLCBQYWdlVmlzaWJpbGl0eUNvbnRleHQsIHR5cGUgQWxsV2lkZ2V0UHJvcHMgfSBmcm9tICdqaW11LWNvcmUnXHJcbmltcG9ydCB7IEppbXVNYXBWaWV3Q29tcG9uZW50LCBNYXBWaWV3TWFuYWdlciwgdHlwZSBKaW11TWFwVmlldyB9IGZyb20gJ2ppbXUtYXJjZ2lzJ1xyXG5pbXBvcnQgeyB3YXRjaCB9IGZyb20gJ2VzcmkvY29yZS9yZWFjdGl2ZVV0aWxzJ1xyXG5pbXBvcnQgSW1hZ2VyeVRpbGVMYXllciBmcm9tICdlc3JpL2xheWVycy9JbWFnZXJ5VGlsZUxheWVyJ1xyXG5pbXBvcnQgSW1hZ2VyeUxheWVyIGZyb20gJ2VzcmkvbGF5ZXJzL0ltYWdlcnlMYXllcidcclxuaW1wb3J0IEdyb3VwTGF5ZXIgZnJvbSAnZXNyaS9sYXllcnMvR3JvdXBMYXllcidcclxuaW1wb3J0IGVzcmlSZXF1ZXN0IGZyb20gJ2VzcmkvcmVxdWVzdCdcclxuaW1wb3J0IHsgd2F0Y2hQb3B1cENsZWFyYW5jZSB9IGZyb20gJy4vcG9wdXAtY2xlYXJhbmNlJ1xyXG5cclxuaW50ZXJmYWNlIENvbmZpZyB7XHJcbiAgcmVsZWFzZU9uSGlkZT86IGJvb2xlYW5cclxuICByZWxlYXNlRGVsYXlNcz86IG51bWJlclxyXG4gIG9ydGhvUG9sbE1zPzogbnVtYmVyICAgICAgLy8gMCBkaXNhYmxlcyB0aGUgd2ViLW1hcCBwb2xsXHJcbn1cclxuXHJcbmNvbnN0IFRBRyA9ICdbd3JpLW1hcC1ndWFyZF0nXHJcbmNvbnN0IExPU1RfR1JBQ0VfTVMgPSA4MDAwXHJcbmNvbnN0IERFRkFVTFRfUkVMRUFTRV9NUyA9IDIwMDAwXHJcbmNvbnN0IERFRkFVTFRfT1JUSE9fUE9MTF9NUyA9IDEyMDAwMFxyXG4vLyBNYXBiYXNlVmlldyBmaWVsZHMgcmVsZWFzZWQgYnkgTWFwQmFzZS5kZXN0cm95TWFwYmFzZVZpZXcgKG1hcGJhc2UudHN4KVxyXG5jb25zdCBWSUVXX0hBTkRMRVMgPSBbJ3dhdGNoSW50ZXJhY3RpbmdIYW5kbGUnLCAnZXh0ZW50V2F0Y2hIYW5kbGUnLCAnd2F0Y2hMb2RzSGFuZGxlJywgJ2ZhdGFsRXJyb3JXYXRjaEhhbmRsZSddXHJcbmNvbnN0IFZJRVdfSEFORExFX01BUFMgPSBbJ2hpZ2hMaWdodEhhbmRsZXMnLCAnbWFwQmFzZVZpZXdFdmVudEhhbmRsZXMnXVxyXG5cclxuY29uc3QgQ1NTID0gYFxyXG4ud3JpLW1nLXdyYXB7cG9zaXRpb246Zml4ZWQ7bGVmdDowO3JpZ2h0OjA7Ym90dG9tOmNhbGMoZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20sMHB4KSArIDEwNHB4KTt6LWluZGV4OjEwMDUwO2Rpc3BsYXk6ZmxleDtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO3BvaW50ZXItZXZlbnRzOm5vbmV9XHJcbi53cmktbWctYnRue3BvaW50ZXItZXZlbnRzOmF1dG87YmFja2dyb3VuZDojRUMyMzI5O2NvbG9yOiNmZmY7Ym9yZGVyOjA7Ym9yZGVyLXJhZGl1czo5OTlweDtwYWRkaW5nOjEycHggMThweDtmb250OjcwMCAxNHB4LzEuMiAtYXBwbGUtc3lzdGVtLHN5c3RlbS11aSxcIlNlZ29lIFVJXCIsUm9ib3RvLHNhbnMtc2VyaWY7Ym94LXNoYWRvdzowIDZweCAyMHB4IHJnYmEoMCwwLDAsLjUpO2N1cnNvcjpwb2ludGVyfVxyXG4ud3JpLW1nLWJ0bjphY3RpdmV7YmFja2dyb3VuZDojYzQxYzIyfVxyXG4ud3JpLW1nLXRvcHtwb3NpdGlvbjpmaXhlZDtsZWZ0OjA7cmlnaHQ6MDt0b3A6Y2FsYyhlbnYoc2FmZS1hcmVhLWluc2V0LXRvcCwwcHgpICsgNzJweCk7ei1pbmRleDoxMDA1MDtkaXNwbGF5OmZsZXg7anVzdGlmeS1jb250ZW50OmNlbnRlcjtwb2ludGVyLWV2ZW50czpub25lO3BhZGRpbmc6MCAxMnB4fVxyXG4ud3JpLW1nLW5vdGV7cG9pbnRlci1ldmVudHM6YXV0bztkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDoxMnB4O2JhY2tncm91bmQ6IzBjMzM0Njtjb2xvcjojZTBmMmZlO2JvcmRlcjoxcHggc29saWQgIzAzNjlhMTtib3JkZXItcmFkaXVzOjEycHg7cGFkZGluZzoxMHB4IDEycHggMTBweCAxNnB4O2ZvbnQ6NjAwIDE0cHgvMS4zIC1hcHBsZS1zeXN0ZW0sc3lzdGVtLXVpLFwiU2Vnb2UgVUlcIixSb2JvdG8sc2Fucy1zZXJpZjtib3gtc2hhZG93OjAgNnB4IDIwcHggcmdiYSgwLDAsMCwuNSk7bWF4LXdpZHRoOjU2MHB4fVxyXG4ud3JpLW1nLW5vdGUgYnV0dG9ue2JvcmRlcjowO2JvcmRlci1yYWRpdXM6OTk5cHg7YmFja2dyb3VuZDojRUMyMzI5O2NvbG9yOiNmZmY7Zm9udDo3MDAgMTNweC8xIGluaGVyaXQ7cGFkZGluZzo5cHggMTRweDtjdXJzb3I6cG9pbnRlcjt3aGl0ZS1zcGFjZTpub3dyYXB9XHJcbmBcclxuXHJcbi8vIFNhbWUgcHJvamVjdC1zdHlsZSBmaWx0ZXIgZmllbGRzIHRoZSBhY3RpdmF0aW9uIHJ1bm5lciByZXdyaXRlc1xyXG4vLyAod3JpLWluY2lkZW50LXNldHVwL3JlZnJlc2hfaW5jaWRlbnRfbWFwLnB5IFBST0pFQ1RfRklFTERTKS5cclxuY29uc3QgUFJPSkVDVF9GSUxURVJfUkUgPSAvXFxiKFByb2plY3ROYW1lfHByb2plY3RfbmFtZXxpbmNpZGVudF9pZHxJbmNpZGVudElEfHByb2plY3R8UHJvamVjdClcXHMqKD86PXxMSUtFKVxccyonKFteJ10qKScvZ2lcclxuXHJcbi8qKiBNb3N0IGNvbW1vbiBwcm9qZWN0LXN0eWxlIGZpbHRlciB2YWx1ZSBhY3Jvc3MgdGhlc2UgZGVmaW5pdGlvbkV4cHJlc3Npb25zLiAqL1xyXG5mdW5jdGlvbiBpbmNpZGVudFZhbHVlIChleHByczogc3RyaW5nW10pOiBzdHJpbmcge1xyXG4gIGNvbnN0IG46IHsgW3Y6IHN0cmluZ106IG51bWJlciB9ID0ge31cclxuICBleHBycy5mb3JFYWNoKGRlID0+IHtcclxuICAgIGlmICghZGUpIHJldHVyblxyXG4gICAgUFJPSkVDVF9GSUxURVJfUkUubGFzdEluZGV4ID0gMFxyXG4gICAgbGV0IG06IFJlZ0V4cEV4ZWNBcnJheSB8IG51bGxcclxuICAgIHdoaWxlICgobSA9IFBST0pFQ1RfRklMVEVSX1JFLmV4ZWMoZGUpKSkgeyBpZiAobVsyXSkgblttWzJdXSA9IChuW21bMl1dIHx8IDApICsgMSB9XHJcbiAgfSlcclxuICBsZXQgYmVzdCA9ICcnLCBiZXN0TiA9IDBcclxuICBPYmplY3Qua2V5cyhuKS5mb3JFYWNoKHYgPT4geyBpZiAoblt2XSA+IGJlc3ROKSB7IGJlc3QgPSB2OyBiZXN0TiA9IG5bdl0gfSB9KVxyXG4gIHJldHVybiBiZXN0XHJcbn1cclxuXHJcbmZ1bmN0aW9uIHdlYm1hcEV4cHJzIChkYXRhOiBhbnkpOiBzdHJpbmdbXSB7XHJcbiAgY29uc3Qgb3V0OiBzdHJpbmdbXSA9IFtdXHJcbiAgY29uc3Qgd2FsayA9IChsczogYW55W10pID0+IChscyB8fCBbXSkuZm9yRWFjaChsID0+IHtcclxuICAgIGNvbnN0IGRlID0gbD8ubGF5ZXJEZWZpbml0aW9uPy5kZWZpbml0aW9uRXhwcmVzc2lvblxyXG4gICAgaWYgKGRlKSBvdXQucHVzaChkZSlcclxuICAgIGlmIChsPy5sYXllcnMpIHdhbGsobC5sYXllcnMpXHJcbiAgfSlcclxuICB3YWxrKGRhdGE/Lm9wZXJhdGlvbmFsTGF5ZXJzKVxyXG4gIHJldHVybiBvdXRcclxufVxyXG5cclxuZnVuY3Rpb24gdmlld0V4cHJzICh2aWV3OiBhbnkpOiBzdHJpbmdbXSB7XHJcbiAgdHJ5IHtcclxuICAgIHJldHVybiB2aWV3Lm1hcC5hbGxMYXllcnMudG9BcnJheSgpLm1hcCgobDogYW55KSA9PiBsPy5kZWZpbml0aW9uRXhwcmVzc2lvbiB8fCAnJykuZmlsdGVyKEJvb2xlYW4pXHJcbiAgfSBjYXRjaCAoZSkgeyByZXR1cm4gW10gfVxyXG59XHJcblxyXG4vLyBBIHJlYWwgZmluZ2VyIGtlZXBzIGVtaXR0aW5nIHBvaW50ZXJtb3ZlOyAxLjUgcyBvZiBzaWxlbmNlIGZyb20gYSBwb2ludGVyIHRoZVxyXG4vLyBTREsgc3RpbGwgaG9sZHMgaXMgYSBsb3N0IG9uZS4gKENvc3Qgb2YgYSBmYWxzZSBwb3NpdGl2ZTogYSBmaW5nZXIgcmVzdGluZ1xyXG4vLyA+MS41IHMgYmVmb3JlIGEgcGluY2ggaXMgZHJvcHBlZCBieSB0aGUgU0RLIHVudGlsIGl0IGxpZnRzIGFuZCByZS10b3VjaGVzLilcclxuY29uc3QgR0hPU1RfU1RBTEVfTVMgPSAxNTAwXHJcblxyXG4vKiogV2F0Y2ggcG9pbnRlcnMgb24gdGhpcyB2aWV3J3MgY29udGFpbmVyOyBiZWZvcmUgYSBuZXcgcG9pbnRlci1kb3duIHJlYWNoZXMgdGhlXHJcbiAqICBTREssIGNhbmNlbCBhbnkgcG9pbnRlciB0aGF0IGhhcyBiZWVuIHNpbGVudCBmb3IgR0hPU1RfU1RBTEVfTVMgKGEgcmVhbCBmaW5nZXJcclxuICogIGtlZXBzIGVtaXR0aW5nIHBvaW50ZXJtb3ZlOyBhIGxvc3Qgb25lIG5ldmVyIHdpbGwpLiBSZXR1cm5zIGEgZGlzcG9zZXIuICovXHJcbmZ1bmN0aW9uIGluc3RhbGxHaG9zdEhlYWwgKHZpZXc6IGFueSwgbWFwV2lkZ2V0SWQ6IHN0cmluZyk6ICgpID0+IHZvaWQge1xyXG4gIGNvbnN0IGNvbnRhaW5lcjogSFRNTEVsZW1lbnQgfCBudWxsID0gdmlldz8uY29udGFpbmVyIHx8IG51bGxcclxuICBpZiAoIWNvbnRhaW5lcikgcmV0dXJuICgpID0+IHt9XHJcbiAgY29uc3QgYWN0aXZlID0gbmV3IE1hcDxudW1iZXIsIG51bWJlcj4oKSAvLyBwb2ludGVySWQgLT4gbGFzdCBldmVudCB0aW1lIChtcylcclxuICBjb25zdCBpblZpZXcgPSAoZTogRXZlbnQpID0+IHsgdHJ5IHsgcmV0dXJuIGNvbnRhaW5lci5jb250YWlucyhlLnRhcmdldCBhcyBOb2RlKSB9IGNhdGNoIChlcnIpIHsgcmV0dXJuIGZhbHNlIH0gfVxyXG4gIGNvbnN0IG9uRG93biA9IChlOiBQb2ludGVyRXZlbnQpID0+IHtcclxuICAgIGlmICghaW5WaWV3KGUpKSByZXR1cm5cclxuICAgIGNvbnN0IG5vdyA9IHBlcmZvcm1hbmNlLm5vdygpXHJcbiAgICBhY3RpdmUuZm9yRWFjaCgodCwgaWQpID0+IHtcclxuICAgICAgLy8gc2FtZSBpZCByZS11c2VkID0gdGhlIHByZXZpb3VzIHRvdWNoIGVuZGVkIHdpdGhvdXQgYW55b25lIHNlZWluZyBpdCAoV2ViS2l0XHJcbiAgICAgIC8vIHJlY3ljbGVzIHRvdWNoIGlkcyk7IGFueSBvdGhlciBpZCBjb3VudHMgb25jZSBpdCBoYXMgYmVlbiBzaWxlbnQgbG9uZyBlbm91Z2hcclxuICAgICAgaWYgKGlkICE9PSBlLnBvaW50ZXJJZCAmJiBub3cgLSB0IDw9IEdIT1NUX1NUQUxFX01TKSByZXR1cm5cclxuICAgICAgYWN0aXZlLmRlbGV0ZShpZClcclxuICAgICAgdHJ5IHtcclxuICAgICAgICBjb25zdCB0YXJnZXQ6IGFueSA9IHZpZXcuc3VyZmFjZSB8fCBjb250YWluZXJcclxuICAgICAgICB0YXJnZXQuZGlzcGF0Y2hFdmVudChuZXcgUG9pbnRlckV2ZW50KCdwb2ludGVyY2FuY2VsJywge1xyXG4gICAgICAgICAgcG9pbnRlcklkOiBpZCwgcG9pbnRlclR5cGU6IGUucG9pbnRlclR5cGUgfHwgJ3RvdWNoJywgYnViYmxlczogdHJ1ZSwgY2FuY2VsYWJsZTogdHJ1ZSwgaXNQcmltYXJ5OiBmYWxzZSxcclxuICAgICAgICB9KSlcclxuICAgICAgICBjb25zdCB3OiBhbnkgPSB3aW5kb3cgYXMgYW55XHJcbiAgICAgICAgdy5fX3dyaUdob3N0UG9pbnRlcnMgPSAody5fX3dyaUdob3N0UG9pbnRlcnMgfHwgMCkgKyAxXHJcbiAgICAgICAgY29uc29sZS53YXJuKGAke1RBR30gJHttYXBXaWRnZXRJZH06IGNsZWFyZWQgYSBnaG9zdCBwb2ludGVyIChpZCAke2lkfSwgc2lsZW50ICR7TWF0aC5yb3VuZCgobm93IC0gdCkgLyAxMDAwKX0gcykgYmVmb3JlIHBvaW50ZXIgJHtlLnBvaW50ZXJJZH0gd2VudCBkb3duYClcclxuICAgICAgfSBjYXRjaCAoZXJyKSB7IGNvbnNvbGUud2FybihUQUcsICdnaG9zdCBoZWFsIGZhaWxlZCcsIGVycikgfVxyXG4gICAgfSlcclxuICAgIGFjdGl2ZS5zZXQoZS5wb2ludGVySWQsIG5vdylcclxuICB9XHJcbiAgY29uc3Qgb25Nb3ZlID0gKGU6IFBvaW50ZXJFdmVudCkgPT4geyBpZiAoYWN0aXZlLmhhcyhlLnBvaW50ZXJJZCkpIGFjdGl2ZS5zZXQoZS5wb2ludGVySWQsIHBlcmZvcm1hbmNlLm5vdygpKSB9XHJcbiAgLy8gYW4gdXAvY2FuY2VsIHRoYXQgbGFuZHMgT1VUU0lERSB0aGUgY29udGFpbmVyIChubyBjYXB0dXJlKSBpcyBvbmUgdGhlIFNESyBtYXlcclxuICAvLyBoYXZlIG1pc3NlZCB0b28sIHNvIG9ubHkgZm9yZ2V0IHRoZSBwb2ludGVyIHdoZW4gdGhlIG1hcCBpdHNlbGYgc2F3IHRoZSBlbmRcclxuICBjb25zdCBvbkVuZCA9IChlOiBQb2ludGVyRXZlbnQpID0+IHsgaWYgKGluVmlldyhlKSkgYWN0aXZlLmRlbGV0ZShlLnBvaW50ZXJJZCkgfVxyXG4gIGNvbnN0IG9wdHMgPSB7IGNhcHR1cmU6IHRydWUgfSBhcyBBZGRFdmVudExpc3RlbmVyT3B0aW9uc1xyXG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25Eb3duLCBvcHRzKVxyXG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgb25Nb3ZlLCBvcHRzKVxyXG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIG9uRW5kLCBvcHRzKVxyXG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJjYW5jZWwnLCBvbkVuZCwgb3B0cylcclxuICByZXR1cm4gKCkgPT4ge1xyXG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkRvd24sIG9wdHMpXHJcbiAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIG9uTW92ZSwgb3B0cylcclxuICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIG9uRW5kLCBvcHRzKVxyXG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigncG9pbnRlcmNhbmNlbCcsIG9uRW5kLCBvcHRzKVxyXG4gICAgYWN0aXZlLmNsZWFyKClcclxuICB9XHJcbn1cclxuXHJcbi8qKiBEZXN0cm95IHRoZSBNYXBWaWV3IEV4QiBwYXJrZWQgZm9yIGEgaGlkZGVuIG1hcCBwYWdlLiBSZXR1cm5zIHdoYXQgaGFwcGVuZWQuICovXHJcbmZ1bmN0aW9uIHJlbGVhc2VDYWNoZWRWaWV3IChtYXBXaWRnZXRJZDogc3RyaW5nLCBkc0lkOiBzdHJpbmcpOiBzdHJpbmcge1xyXG4gIGNvbnN0IG1zID0gTXV0YWJsZVN0b3JlTWFuYWdlci5nZXRJbnN0YW5jZSgpXHJcbiAgY29uc3Qga2V5ID0gYCR7bWFwV2lkZ2V0SWR9LXJlc3RvcmVEYXRhLSR7ZHNJZH1gXHJcbiAgY29uc3QgcmQ6IGFueSA9IG1zLmdldFN0YXRlVmFsdWUoW21hcFdpZGdldElkLCAncmVzdG9yZURhdGEnLCBrZXldKVxyXG4gIGlmICghcmQpIHJldHVybiAnbm90aGluZyBwYXJrZWQnXHJcbiAgY29uc3QgdmlldzogYW55ID0gcmQudmlld1xyXG4gIGlmICghdmlldykge1xyXG4gICAgbXMudXBkYXRlU3RhdGVWYWx1ZShtYXBXaWRnZXRJZCwgYHJlc3RvcmVEYXRhLiR7a2V5fWAsIG51bGwpXHJcbiAgICByZXR1cm4gJ3BhcmtlZCBlbnRyeSBoYWQgbm8gdmlldzsgY2xlYXJlZCdcclxuICB9XHJcbiAgaWYgKCF2aWV3LmlzSW5DYWNoaW5nKSByZXR1cm4gJ3ZpZXcgaXMgbW91bnRlZDsgbGVmdCBhbG9uZSdcclxuICB0cnkge1xyXG4gICAgZm9yIChjb25zdCBrIG9mIFZJRVdfSEFORExFUykge1xyXG4gICAgICB0cnkgeyB2aWV3W2tdPy5yZW1vdmU/LigpIH0gY2F0Y2ggKGUpIHt9XHJcbiAgICAgIHZpZXdba10gPSBudWxsXHJcbiAgICB9XHJcbiAgICBmb3IgKGNvbnN0IGsgb2YgVklFV19IQU5ETEVfTUFQUykge1xyXG4gICAgICBjb25zdCBoYW5kbGVzID0gdmlld1trXSB8fCB7fVxyXG4gICAgICBmb3IgKGNvbnN0IGggb2YgT2JqZWN0LmtleXMoaGFuZGxlcykpIHsgdHJ5IHsgaGFuZGxlc1toXT8ucmVtb3ZlPy4oKSB9IGNhdGNoIChlKSB7fSB9XHJcbiAgICAgIHZpZXdba10gPSB7fVxyXG4gICAgfVxyXG4gICAgaWYgKHZpZXcuc3RhdGlvbmFyeVRpbWVySWQpIHsgY2xlYXJUaW1lb3V0KHZpZXcuc3RhdGlvbmFyeVRpbWVySWQpOyB2aWV3LnN0YXRpb25hcnlUaW1lcklkID0gbnVsbCB9XHJcbiAgICBjb25zdCBqbXZJZDogc3RyaW5nID0gdmlldy5kYXRhU291cmNlSW5mbz8uamltdU1hcFZpZXdJZCB8fCBgJHttYXBXaWRnZXRJZH0tJHtkc0lkfWBcclxuICAgIHRyeSB7IE1hcFZpZXdNYW5hZ2VyLmdldEluc3RhbmNlKCkuZGVzdHJveUppbXVNYXBWaWV3KGptdklkKSB9IGNhdGNoIChlKSB7IGNvbnNvbGUud2FybihUQUcsICdkZXN0cm95SmltdU1hcFZpZXcgZmFpbGVkJywgZSkgfVxyXG4gICAgaWYgKCF2aWV3LmRlc3Ryb3llZCkgeyB0cnkgeyB2aWV3LmRlc3Ryb3koKSB9IGNhdGNoIChlKSB7IGNvbnNvbGUud2FybihUQUcsICd2aWV3LmRlc3Ryb3kgZmFpbGVkJywgZSkgfSB9XHJcbiAgfSBmaW5hbGx5IHtcclxuICAgIC8vIE1hcEJhc2UncyBjb25zdHJ1Y3RvciByZWFkcyB0aGlzOiBudWxsID0+IGJ1aWxkIGEgZnJlc2ggdmlld1xyXG4gICAgbXMudXBkYXRlU3RhdGVWYWx1ZShtYXBXaWRnZXRJZCwgYHJlc3RvcmVEYXRhLiR7a2V5fWAsIG51bGwpXHJcbiAgfVxyXG4gIHJldHVybiAncmVsZWFzZWQgdGhlIHBhcmtlZCBNYXBWaWV3J1xyXG59XHJcblxyXG4vLyBraW5kOiAnZHluYW1pYycgPSBob3N0ZWQgZHluYW1pYyBpbWFnZXJ5IGRyYXduIGFzIGpwZ3BuZyAodGhlIEpQRUcgcm91dGUsIDIwMjYtMDktMjEgLS0gb25lXHJcbi8vIHNlcnZlci1yZW5kZXJlZCBwaWN0dXJlIHBlciB2aWV3LCBwaG9uZS1zYWZlKTsgJ3RpbGVkJyA9IGxlZ2FjeSBob3N0ZWQgVGlsZWQgSW1hZ2VyeSAoTEVSQykuXHJcbmludGVyZmFjZSBPcnRob0xheWVyIHsgaWQ6IHN0cmluZywgdXJsOiBzdHJpbmcsIHRpdGxlPzogc3RyaW5nLCBpdGVtSWQ/OiBzdHJpbmcsIHNvdXJjZUttbD86IHN0cmluZywgdmlzaWJsZT86IGJvb2xlYW4sIGtpbmQ/OiAnZHluYW1pYycgfCAndGlsZWQnLCBmb3JtYXQ/OiBzdHJpbmcgfVxyXG5jb25zdCBPUlRIT19QUkVGSVggPSAnb3J0aG9fJ1xyXG4vLyBsYXllciBpZCBpbmNpZGVudF9wYW5vcy5weSB3cml0ZXMgZm9yIHRoZSAzNjAgbGF5ZXIgb24gZXZlcnkgY2xpZW50IHN0YWJsZSBtYXBcclxuY29uc3QgUEFOT19MQVlFUl9JRCA9ICd3cmlfaW5jaWRlbnRfcGFub3MnXHJcbmNvbnN0IE9WRVJGTElHSFRTID0gJ092ZXJmbGlnaHRzJ1xyXG4vLyBTYW1lIHJ1bGUgYXMgb3J0aG8tdHJpbS4gT24gYSBwaG9uZSB0aGUgb3J0aG8gbGF5ZXJzIHN0YXJ0IE9GRiBhbmQgc3RheSBzY2FsZS1nYXRlZCAoYW5cclxuLy8gaVBob25lIDEzIGRpZWQgdGhlIG1vbWVudCBpdCB6b29tZWQgaW50byBvbmUgc2NyZWVuIG9mIExFUkMgdGlsZXMsIDIwMjYtMDktMjEpOyB0aGUgc3luY1xyXG4vLyBiZWxvdyBtYXkgSElERSBhbiBvcnRobyBvbiBhIHBob25lIChzdXBlcnNlZGVkKSBidXQgbXVzdCBuZXZlciB0dXJuIG9uZSBvbiwgYW5kIGFkZHMgbmV3XHJcbi8vIG9uZXMgaGlkZGVuICsgZ2F0ZWQgLS0gb3RoZXJ3aXNlIHRoZSAyLW1pbnV0ZSBwb2xsIHVuZGlkIHRoZSB0cmltIHR3byBtaW51dGVzIGxhdGVyLlxyXG5jb25zdCBQSE9ORV9PUlRIT19NSU5fU0NBTEUgPSA1MDAwXHJcbmNvbnN0IGlzUGhvbmUgPSAoKTogYm9vbGVhbiA9PiB7XHJcbiAgdHJ5IHsgcmV0dXJuIHdpbmRvdy5tYXRjaE1lZGlhKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMgJiYgTWF0aC5taW4od2luZG93LnNjcmVlbi53aWR0aCwgd2luZG93LnNjcmVlbi5oZWlnaHQpIDw9IDgyMCB9IGNhdGNoIChlKSB7IHJldHVybiBmYWxzZSB9XHJcbn1cclxuY29uc3QgcGhvbmVLZWVwc09ydGhvc09mZiA9ICgpOiBib29sZWFuID0+IHtcclxuICBpZiAoIWlzUGhvbmUoKSkgcmV0dXJuIGZhbHNlXHJcbiAgdHJ5IHsgcmV0dXJuIGxvY2FsU3RvcmFnZS5nZXRJdGVtKCd3cmlfb3J0aG9fZnVsbCcpICE9PSAnMScgfSBjYXRjaCAoZSkgeyByZXR1cm4gdHJ1ZSB9XHJcbn1cclxuXHJcbi8qKiBUaGUgd2ViIG1hcCdzIG9ydGhvIGxheWVycyAod2hhdCB0aGUgcGFuZWwgd291bGQgcG9zdCksIGZyb20gaXRlbSBkYXRhIEpTT04uICovXHJcbmZ1bmN0aW9uIG9ydGhvTGF5ZXJzRnJvbVdlYm1hcCAoZGF0YTogYW55KTogT3J0aG9MYXllcltdIHtcclxuICBjb25zdCBvdXQ6IE9ydGhvTGF5ZXJbXSA9IFtdXHJcbiAgY29uc3Qgd2FsayA9IChsYXllcnM6IGFueVtdKSA9PiAobGF5ZXJzIHx8IFtdKS5mb3JFYWNoKChsOiBhbnkpID0+IHtcclxuICAgIGlmICh0eXBlb2YgbD8uaWQgPT09ICdzdHJpbmcnICYmIGwuaWQuc3RhcnRzV2l0aChPUlRIT19QUkVGSVgpICYmIGwudXJsKSB7XHJcbiAgICAgIG91dC5wdXNoKHsgaWQ6IGwuaWQsIHVybDogbC51cmwsIHRpdGxlOiBsLnRpdGxlLCBpdGVtSWQ6IGwuaXRlbUlkLCB2aXNpYmxlOiBsLnZpc2liaWxpdHkgIT09IGZhbHNlLFxyXG4gICAgICAgIGtpbmQ6IGwubGF5ZXJUeXBlID09PSAnQXJjR0lTSW1hZ2VTZXJ2aWNlTGF5ZXInID8gJ2R5bmFtaWMnIDogJ3RpbGVkJywgZm9ybWF0OiBsLmZvcm1hdCxcclxuICAgICAgICBzb3VyY2VLbWw6IGwud3JpT3J0aG8/LnNvdXJjZUttbCB8fCBsLmlkLnNsaWNlKE9SVEhPX1BSRUZJWC5sZW5ndGgpIH0pXHJcbiAgICB9XHJcbiAgICBpZiAobD8ubGF5ZXJUeXBlID09PSAnR3JvdXBMYXllcicpIHdhbGsobC5sYXllcnMpXHJcbiAgfSlcclxuICB3YWxrKGRhdGE/Lm9wZXJhdGlvbmFsTGF5ZXJzKVxyXG4gIHJldHVybiBvdXRcclxufVxyXG5cclxuLyoqIE1ha2UgdGhlIGxpdmUgbWFwIG1hdGNoIHRoZSB3ZWIgbWFwJ3Mgb3J0aG8gbGF5ZXJzLiBSZXR1cm5zIGEgc3VtbWFyeSBvciBudWxsIHdoZW4gbm90aGluZyBjaGFuZ2VkLiAqL1xyXG5mdW5jdGlvbiBzeW5jT3J0aG9zICh2aWV3OiBhbnksIGRlc2lyZWQ6IE9ydGhvTGF5ZXJbXSk6IHN0cmluZyB8IG51bGwge1xyXG4gIGNvbnN0IG1hcCA9IHZpZXc/Lm1hcFxyXG4gIGlmICghbWFwIHx8ICFBcnJheS5pc0FycmF5KGRlc2lyZWQpKSByZXR1cm4gbnVsbFxyXG4gIGNvbnN0IGlzT3J0aG8gPSAobDogYW55KSA9PiB0eXBlb2YgbD8uaWQgPT09ICdzdHJpbmcnICYmIGwuaWQuc3RhcnRzV2l0aChPUlRIT19QUkVGSVgpXHJcbiAgY29uc3QgZXhpc3Rpbmc6IGFueVtdID0gbWFwLmFsbExheWVycy5maWx0ZXIoaXNPcnRobykudG9BcnJheSgpXHJcbiAgY29uc3Qgd2FudCA9IG5ldyBNYXAoZGVzaXJlZC5maWx0ZXIoZCA9PiBkICYmIGQuaWQgJiYgZC51cmwpLm1hcChkID0+IFtkLmlkLCBkXSkpXHJcbiAgbGV0IHJlbW92ZWQgPSAwLCBhZGRlZCA9IDAsIGttbCA9IDAsIHNob3duID0gMFxyXG4gIGNvbnN0IHBob25lT2ZmID0gcGhvbmVLZWVwc09ydGhvc09mZigpXHJcbiAgY29uc3QgaXNEeW5hbWljID0gKGQ6IE9ydGhvTGF5ZXIpID0+IGQua2luZCA9PT0gJ2R5bmFtaWMnIHx8ICghZC5raW5kICYmICEhZC5mb3JtYXQpXHJcbiAgZXhpc3RpbmcuZm9yRWFjaChsID0+IHtcclxuICAgIGNvbnN0IGQgPSB3YW50LmdldChsLmlkKVxyXG4gICAgaWYgKCFkKSB7IHRyeSB7IChsLnBhcmVudCB8fCBtYXApLnJlbW92ZShsKTsgcmVtb3ZlZCsrIH0gY2F0Y2ggKGUpIHt9IHJldHVybiB9XHJcbiAgICAvLyB0aGUgd2ViIG1hcCBzd2FwcGVkIHRoaXMgb3J0aG8ncyBzZXJ2aWNlICh0aWxlZCAtPiBkeW5hbWljIG9uIHRoZSBKUEVHIHJvdXRlLCBvciBhXHJcbiAgICAvLyAtLXJlcHVibGlzaCk6IHRoZSBsaXZlIGxheWVyIG11c3QgYmUgcmVidWlsdCwgbm90IGp1c3QgdG9nZ2xlZFxyXG4gICAgY29uc3QgbGl2ZUR5bmFtaWMgPSBsLnR5cGUgPT09ICdpbWFnZXJ5J1xyXG4gICAgaWYgKGxpdmVEeW5hbWljICE9PSBpc0R5bmFtaWMoZCkgfHwgKGwudXJsICYmIGQudXJsICYmIGwudXJsLnJlcGxhY2UoL1xcLyQvLCAnJykgIT09IGQudXJsLnJlcGxhY2UoL1xcLyQvLCAnJykpKSB7XHJcbiAgICAgIHRyeSB7IChsLnBhcmVudCB8fCBtYXApLnJlbW92ZShsKTsgcmVtb3ZlZCsrIH0gY2F0Y2ggKGUpIHt9XHJcbiAgICAgIHJldHVyblxyXG4gICAgfVxyXG4gICAgLy8gYW4gb3J0aG8gYSBuZXdlciBvbmUgc3VwZXJzZWRlcyBpcyBoaWRkZW4gaW4gdGhlIHdlYiBtYXAsIG5vdCBkcm9wcGVkIChvcnRob193ZWJtYXBcclxuICAgIC8vIC5hcHBseV9uZXdlc3RfYXRfbG9jYXRpb24pIOKAlCBhIGxpdmUgdmlldyBtdXN0IGZvbGxvdywgb3IgdGhlIFRWIGtlZXBzIGRyYXdpbmcgdGhlIHN0YWxlIG9uZVxyXG4gICAgY29uc3QgdiA9IGQudmlzaWJsZSAhPT0gZmFsc2VcclxuICAgIGlmICh2ICYmIHBob25lT2ZmICYmIGwudHlwZSA9PT0gJ2ltYWdlcnktdGlsZScpIHJldHVybiAgIC8vIHBob25lczogbmV2ZXIgc3dpdGNoIGEgTEVSQyBvcnRobyBvblxyXG4gICAgaWYgKGwudmlzaWJsZSAhPT0gdikgeyB0cnkgeyBsLnZpc2libGUgPSB2OyBzaG93bisrIH0gY2F0Y2ggKGUpIHt9IH1cclxuICB9KVxyXG4gIC8vIEtNTCBsYXllcnMgb2Ygc291cmNlcyB0aGF0IGFyZSB0aWxlZCBub3cgKGRlc2t0b3Agc2hlbGxzIHN0aWxsIGhvbGQgdGhlbTsgcGhvbmVzIHB1cmdlIG9uIGxvYWQpXHJcbiAgY29uc3Qga21sSWRzID0gbmV3IFNldChkZXNpcmVkLm1hcChkID0+IGQuc291cmNlS21sKS5maWx0ZXIoQm9vbGVhbikpXHJcbiAgbWFwLmFsbExheWVycy5maWx0ZXIoKGw6IGFueSkgPT4gbC50eXBlID09PSAna21sJykudG9BcnJheSgpLmZvckVhY2goKGw6IGFueSkgPT4ge1xyXG4gICAgY29uc3QgaGl0ID0gKGwucG9ydGFsSXRlbSAmJiBrbWxJZHMuaGFzKGwucG9ydGFsSXRlbS5pZCkpIHx8IFsuLi5rbWxJZHNdLnNvbWUoaWQgPT4gKGwudXJsIHx8ICcnKS5pbmRleE9mKGlkIGFzIHN0cmluZykgPj0gMClcclxuICAgIGlmIChoaXQpIHsgdHJ5IHsgKGwucGFyZW50IHx8IG1hcCkucmVtb3ZlKGwpOyBrbWwrKyB9IGNhdGNoIChlKSB7fSB9XHJcbiAgfSlcclxuICBjb25zdCBzdGlsbFRoZXJlID0gbmV3IFNldChtYXAuYWxsTGF5ZXJzLmZpbHRlcihpc09ydGhvKS50b0FycmF5KCkubWFwKChsOiBhbnkpID0+IGwuaWQpKVxyXG4gIGNvbnN0IG1pc3NpbmcgPSBkZXNpcmVkLmZpbHRlcihkID0+IHdhbnQuaGFzKGQuaWQpICYmICFzdGlsbFRoZXJlLmhhcyhkLmlkKSlcclxuICBpZiAobWlzc2luZy5sZW5ndGgpIHtcclxuICAgIGxldCBncm91cDogYW55ID0gbWFwLmxheWVycy5maW5kKChsOiBhbnkpID0+IGwudHlwZSA9PT0gJ2dyb3VwJyAmJiBsLnRpdGxlID09PSBPVkVSRkxJR0hUUylcclxuICAgIGlmICghZ3JvdXApIHtcclxuICAgICAgZ3JvdXAgPSBuZXcgR3JvdXBMYXllcih7IGlkOiAnd3JpX292ZXJmbGlnaHRzJywgdGl0bGU6IE9WRVJGTElHSFRTLCB2aXNpYmlsaXR5TW9kZTogJ2luZGVwZW5kZW50JywgdmlzaWJsZTogdHJ1ZSB9IGFzIGFueSlcclxuICAgICAgbWFwLmFkZChncm91cClcclxuICAgIH1cclxuICAgIGdyb3VwLnZpc2libGUgPSB0cnVlXHJcbiAgICBtaXNzaW5nLmZvckVhY2goZCA9PiB7XHJcbiAgICAgIHRyeSB7XHJcbiAgICAgICAgY29uc3QgcHJvcHM6IGFueSA9IHsgaWQ6IGQuaWQsIHVybDogZC51cmwsIHRpdGxlOiBkLnRpdGxlIHx8IGQuaWQsIHZpc2libGU6IGQudmlzaWJsZSAhPT0gZmFsc2UgfVxyXG4gICAgICAgIGlmIChpc0R5bmFtaWMoZCkpIHtcclxuICAgICAgICAgIHByb3BzLmZvcm1hdCA9IGQuZm9ybWF0IHx8ICdqcGdwbmcnICAgICAgICAgICAvLyBzZXJ2ZXItcmVuZGVyZWQgcGljdHVyZSBwZXIgdmlldzogcGhvbmUtc2FmZVxyXG4gICAgICAgICAgZ3JvdXAuYWRkKG5ldyBJbWFnZXJ5TGF5ZXIocHJvcHMpLCAwKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICBpZiAocGhvbmVPZmYpIHsgcHJvcHMudmlzaWJsZSA9IGZhbHNlOyBwcm9wcy5taW5TY2FsZSA9IFBIT05FX09SVEhPX01JTl9TQ0FMRSB9XHJcbiAgICAgICAgICBncm91cC5hZGQobmV3IEltYWdlcnlUaWxlTGF5ZXIocHJvcHMpLCAwKVxyXG4gICAgICAgIH1cclxuICAgICAgICBhZGRlZCsrXHJcbiAgICAgIH0gY2F0Y2ggKGUpIHsgY29uc29sZS53YXJuKFRBRywgJ2NvdWxkIG5vdCBhZGQgb3J0aG8gbGF5ZXInLCBkLmlkLCBlKSB9XHJcbiAgICB9KVxyXG4gIH1cclxuICBpZiAoIWFkZGVkICYmICFyZW1vdmVkICYmICFrbWwgJiYgIXNob3duKSByZXR1cm4gbnVsbFxyXG4gIHJldHVybiBgKyR7YWRkZWR9IG9ydGhvLCAtJHtyZW1vdmVkfSBvcnRobywgLSR7a21sfSBrbWwsICR7c2hvd259IHZpc2liaWxpdHlgXHJcbn1cclxuXHJcbmZ1bmN0aW9uIHJlZnJlc2hQYW5vcyAodmlldzogYW55KTogYm9vbGVhbiB7XHJcbiAgLy8gVGhlIHBhbm8gbGF5ZXIgaXMgb24gdGhlIG1hcCBhbHJlYWR5IChpbmNpZGVudF9wYW5vcy5weSBwdXQgaXQgdGhlcmUsIGZpbHRlcmVkIHRvIHRoZVxyXG4gIC8vIHByb2plY3QpOyBvbmx5IGl0cyBmZWF0dXJlIGNhY2hlIGlzIHN0YWxlLiBNYXRjaCBvbiB0aGUgbGF5ZXIgaWQgZmlyc3QgYW5kIGZhbGwgYmFjayB0b1xyXG4gIC8vIHRoZSBzZXJ2aWNlIG5hbWUsIGJlY2F1c2UgYSBtYXAgZWRpdGVkIGJ5IGhhbmQgaW4gQUdPTCBjYW4gbG9zZSB0aGUgaWQuXHJcbiAgY29uc3QgbGF5ZXJzOiBhbnlbXSA9ICh2aWV3Py5tYXA/LmFsbExheWVycz8udG9BcnJheT8uKCkgfHwgW10pXHJcbiAgY29uc3QgaGl0ID0gbGF5ZXJzLmZpbmQobCA9PiBsPy5pZCA9PT0gUEFOT19MQVlFUl9JRCkgfHxcclxuICAgIGxheWVycy5maW5kKGwgPT4gdHlwZW9mIGw/LnVybCA9PT0gJ3N0cmluZycgJiYgbC51cmwuaW5kZXhPZignSW5jaWRlbnQzNjBQYW5vcmFtYXMnKSA+PSAwKVxyXG4gIGlmICghaGl0IHx8IHR5cGVvZiBoaXQucmVmcmVzaCAhPT0gJ2Z1bmN0aW9uJykgcmV0dXJuIGZhbHNlXHJcbiAgaGl0LnJlZnJlc2goKVxyXG4gIGNvbnN0IHc6IGFueSA9IHdpbmRvdyBhcyBhbnlcclxuICB3Ll9fd3JpUGFub1JlZnJlc2hlcyA9ICh3Ll9fd3JpUGFub1JlZnJlc2hlcyB8fCAwKSArIDFcclxuICByZXR1cm4gdHJ1ZVxyXG59XHJcblxyXG5jb25zdCBXaWRnZXQgPSAocHJvcHM6IEFsbFdpZGdldFByb3BzPENvbmZpZz4pID0+IHtcclxuICBjb25zdCBjZmc6IENvbmZpZyA9IChwcm9wcy5jb25maWcgYXMgYW55KSB8fCB7fVxyXG4gIGNvbnN0IHJlbGVhc2VPbkhpZGUgPSAhIWNmZy5yZWxlYXNlT25IaWRlXHJcbiAgY29uc3QgcmVsZWFzZURlbGF5TXMgPSBOdW1iZXIoY2ZnLnJlbGVhc2VEZWxheU1zKSA+IDAgPyBOdW1iZXIoY2ZnLnJlbGVhc2VEZWxheU1zKSA6IERFRkFVTFRfUkVMRUFTRV9NU1xyXG4gIC8vIFRoZSBzYW1lIHNpZ25hbCB0aGUgbWFwIHdpZGdldCB1bm1vdW50cy9wYXJrcyBvbjsgdW5kZWZpbmVkID0+IHRyZWF0IGFzIHZpc2libGVcclxuICBjb25zdCB2aXNpYmxlID0gUmVhY3QudXNlQ29udGV4dChQYWdlVmlzaWJpbGl0eUNvbnRleHQpICE9PSBmYWxzZVxyXG4gIGNvbnN0IG1hcFdpZGdldElkID0gcHJvcHMudXNlTWFwV2lkZ2V0SWRzPy5bMF1cclxuICBjb25zdCBbbG9zdCwgc2V0TG9zdF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbc3dpdGNoZWRUbywgc2V0U3dpdGNoZWRUb10gPSBSZWFjdC51c2VTdGF0ZSgnJylcclxuICBjb25zdCB3YXRjaFJlZiA9IFJlYWN0LnVzZVJlZjxfX2VzcmkuSGFuZGxlPihudWxsKVxyXG4gIGNvbnN0IGxvc3RUaW1lclJlZiA9IFJlYWN0LnVzZVJlZjxhbnk+KG51bGwpXHJcbiAgY29uc3QgaGVhbFJlZiA9IFJlYWN0LnVzZVJlZjwoKSA9PiB2b2lkPihudWxsKVxyXG4gIGNvbnN0IHZpZXdSZWYgPSBSZWFjdC51c2VSZWY8YW55PihudWxsKVxyXG5cclxuICBjb25zdCBkc0lkID0gUmVhY3QudXNlTWVtbygoKSA9PiB7XHJcbiAgICBpZiAoIW1hcFdpZGdldElkKSByZXR1cm4gbnVsbFxyXG4gICAgY29uc3QgdzogYW55ID0gZ2V0QXBwU3RvcmUoKS5nZXRTdGF0ZSgpLmFwcENvbmZpZz8ud2lkZ2V0cz8uW21hcFdpZGdldElkXVxyXG4gICAgcmV0dXJuIHc/LnVzZURhdGFTb3VyY2VzPy5bMF0/LmRhdGFTb3VyY2VJZCB8fCB3Py5jb25maWc/LmluaXRpYWxNYXBEYXRhU291cmNlSUQgfHwgbnVsbFxyXG4gIH0sIFttYXBXaWRnZXRJZF0pXHJcbiAgY29uc3Qgd2VibWFwSXRlbUlkID0gUmVhY3QudXNlTWVtbygoKSA9PiB7XHJcbiAgICBpZiAoIWRzSWQpIHJldHVybiBudWxsXHJcbiAgICBjb25zdCBkczogYW55ID0gZ2V0QXBwU3RvcmUoKS5nZXRTdGF0ZSgpLmFwcENvbmZpZz8uZGF0YVNvdXJjZXM/Lltkc0lkXVxyXG4gICAgcmV0dXJuIGRzPy5pdGVtSWQgfHwgbnVsbFxyXG4gIH0sIFtkc0lkXSlcclxuXHJcbiAgLy8gKDQpIGxpdmUgb3J0aG8gc3luYyBmcm9tIHRoZSBEcm9uZSBPcnRob3MgcGFuZWwgKHNhbWUtb3JpZ2luIGlmcmFtZSAtPiB3aW5kb3cudG9wKVxyXG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBjb25zdCBvbk1zZyA9IChlOiBNZXNzYWdlRXZlbnQpID0+IHtcclxuICAgICAgaWYgKGUub3JpZ2luICE9PSBsb2NhdGlvbi5vcmlnaW4pIHJldHVyblxyXG4gICAgICBjb25zdCBkOiBhbnkgPSBlLmRhdGFcclxuICAgICAgaWYgKCFkIHx8ICF3ZWJtYXBJdGVtSWQgfHwgZC5tYXBJZCAhPT0gd2VibWFwSXRlbUlkKSByZXR1cm5cclxuICAgICAgaWYgKGQudHlwZSAhPT0gJ3dyaS1vcnRoby1zeW5jJyAmJiBkLnR5cGUgIT09ICd3cmktcGFuby1zeW5jJykgcmV0dXJuXHJcbiAgICAgIGNvbnN0IHZpZXcgPSB2aWV3UmVmLmN1cnJlbnRcclxuICAgICAgaWYgKCF2aWV3IHx8IHZpZXcuZGVzdHJveWVkKSByZXR1cm5cclxuICAgICAgaWYgKGQudHlwZSA9PT0gJ3dyaS1wYW5vLXN5bmMnKSB7XHJcbiAgICAgICAgdHJ5IHtcclxuICAgICAgICAgIGNvbnN0IGRpZCA9IHJlZnJlc2hQYW5vcyh2aWV3KVxyXG4gICAgICAgICAgY29uc29sZS5sb2coYCR7VEFHfSAke21hcFdpZGdldElkfTogcGFubyBzeW5jIC0+ICR7ZGlkID8gJ3JlZnJlc2hlZCcgOiAnbm8gcGFubyBsYXllciBvbiB0aGlzIG1hcCd9YClcclxuICAgICAgICB9IGNhdGNoIChlcnIpIHsgY29uc29sZS53YXJuKFRBRywgJ3Bhbm8gc3luYyBmYWlsZWQnLCBlcnIpIH1cclxuICAgICAgICByZXR1cm5cclxuICAgICAgfVxyXG4gICAgICAvLyB0aGUgSW5jaWRlbnQgUGlja2VyIHNob3dzIGFub3RoZXIgaW5jaWRlbnQncyBvcnRob3Mgb24gdGhpcyBkZXZpY2U6IGxlYXZlIHRoZW0gYmVcclxuICAgICAgaWYgKCh3aW5kb3cgYXMgYW55KS5fX3dyaUluY2lkZW50Py5vd25zT3J0aG9zKSByZXR1cm5cclxuICAgICAgdHJ5IHtcclxuICAgICAgICBjb25zdCBvdXQgPSBzeW5jT3J0aG9zKHZpZXcsIGQubGF5ZXJzIHx8IFtdKVxyXG4gICAgICAgIGlmIChvdXQpIGNvbnNvbGUubG9nKGAke1RBR30gJHttYXBXaWRnZXRJZH06IHN5bmNlZCBvcnRob3Mgb24gdGhlIGxpdmUgbWFwICgke291dH0pYClcclxuICAgICAgICBjb25zdCB3OiBhbnkgPSB3aW5kb3cgYXMgYW55XHJcbiAgICAgICAgdy5fX3dyaU9ydGhvU3luY3MgPSAody5fX3dyaU9ydGhvU3luY3MgfHwgMCkgKyAxXHJcbiAgICAgIH0gY2F0Y2ggKGVycikgeyBjb25zb2xlLndhcm4oVEFHLCAnb3J0aG8gc3luYyBmYWlsZWQnLCBlcnIpIH1cclxuICAgIH1cclxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdtZXNzYWdlJywgb25Nc2cpXHJcbiAgICByZXR1cm4gKCkgPT4gd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBvbk1zZylcclxuICB9LCBbd2VibWFwSXRlbUlkLCBtYXBXaWRnZXRJZF0pXHJcblxyXG4gIC8vICg0YikgcG9sbCB0aGUgd2ViIG1hcCBpdGVtOiBgbW9kaWZpZWRgIGZpcnN0ICh0aW55KSwgdGhlIG1hcCBKU09OIG9ubHkgb24gY2hhbmdlLiBSdW5zIHdoaWxlXHJcbiAgLy8gKGBfd3JpYCB0aW1lc3RhbXA6IGFuIGlkZW50aWNhbCBHRVQgaXMgYW5zd2VyZWQgZnJvbSBjYWNoZSBhbmQgdGhlIHBvbGwgbmV2ZXIgc2VlcyBhbiBlZGl0OyBjYWNoZUJ1c3QgaXMgYSBuby1vcCBoZXJlKVxyXG4gIC8vIHRoaXMgcGFnZSBpcyB2aXNpYmxlIGFuZCB0aGUgdGFiIGlzIGluIHRoZSBmb3JlZ3JvdW5kOyB0aGUgZmlyc3QgdGljayBvbmx5IHRha2VzIGEgYmFzZWxpbmUuXHJcbiAgbGV0IG9ydGhvUG9sbE1zID0gY2ZnLm9ydGhvUG9sbE1zID09PSAwID8gMCA6IChOdW1iZXIoY2ZnLm9ydGhvUG9sbE1zKSA+IDAgPyBOdW1iZXIoY2ZnLm9ydGhvUG9sbE1zKSA6IERFRkFVTFRfT1JUSE9fUE9MTF9NUylcclxuICB0cnkgeyAgLy8gdGVzdCBob29rOiBzaG9ydGVuIHRoZSBwb2xsIHVuZGVyIHdyaV9kZWJ1ZyBzbyBhIGhlYWRsZXNzIGNoZWNrIG5lZWQgbm90IHdhaXQgMiBtaW4gcGVyIHN0ZXBcclxuICAgIGlmIChsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnd3JpX2RlYnVnJykgPT09ICcxJyAmJiBOdW1iZXIobG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3dyaV9vcnRob19wb2xsX21zJykpID4gMCkgb3J0aG9Qb2xsTXMgPSBOdW1iZXIobG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3dyaV9vcnRob19wb2xsX21zJykpXHJcbiAgfSBjYXRjaCAoZSkge31cclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKCF3ZWJtYXBJdGVtSWQgfHwgIWRzSWQgfHwgIW9ydGhvUG9sbE1zIHx8ICF2aXNpYmxlKSByZXR1cm5cclxuICAgIGNvbnN0IGRzOiBhbnkgPSBnZXRBcHBTdG9yZSgpLmdldFN0YXRlKCkuYXBwQ29uZmlnPy5kYXRhU291cmNlcz8uW2RzSWRdXHJcbiAgICBjb25zdCBwb3J0YWwgPSAoZHM/LnBvcnRhbFVybCB8fCAnaHR0cHM6Ly93d3cuYXJjZ2lzLmNvbScpLnJlcGxhY2UoL1xcLyskLywgJycpXHJcbiAgICBsZXQgbGFzdCA9IDBcclxuICAgIGxldCBidXN5ID0gZmFsc2VcclxuICAgIGxldCBkYmcgPSBmYWxzZVxyXG4gICAgdHJ5IHsgZGJnID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3dyaV9kZWJ1ZycpID09PSAnMScgfSBjYXRjaCAoZSkge31cclxuICAgIGlmIChkYmcpIGNvbnNvbGUubG9nKGAke1RBR30gJHttYXBXaWRnZXRJZH06IG9ydGhvIHBvbGwgYXJtZWQgKCR7b3J0aG9Qb2xsTXN9IG1zKWApXHJcbiAgICBjb25zdCB0aWNrID0gYXN5bmMgKCkgPT4ge1xyXG4gICAgICBjb25zdCB2aWV3ID0gdmlld1JlZi5jdXJyZW50XHJcbiAgICAgIGlmIChidXN5IHx8ICF2aWV3IHx8IHZpZXcuZGVzdHJveWVkIHx8IGRvY3VtZW50LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHtcclxuICAgICAgICBpZiAoZGJnKSBjb25zb2xlLmxvZyhgJHtUQUd9ICR7bWFwV2lkZ2V0SWR9OiBvcnRobyBwb2xsIHNraXAgKGJ1c3k9JHtidXN5fSB2aWV3PSR7ISF2aWV3fSBkZXN0cm95ZWQ9JHshIXZpZXc/LmRlc3Ryb3llZH0gdmlzPSR7ZG9jdW1lbnQudmlzaWJpbGl0eVN0YXRlfSlgKVxyXG4gICAgICAgIHJldHVyblxyXG4gICAgICB9XHJcbiAgICAgIGJ1c3kgPSB0cnVlXHJcbiAgICAgIHRyeSB7XHJcbiAgICAgICAgLy8gcGFub3MgZmlyc3Q6IGFwcGVuZGluZyBhIGZlYXR1cmUgZG9lcyBub3QgYnVtcCBgbW9kaWZpZWRgLCBzbyB0aGlzIG11c3Qgbm90IHNpdFxyXG4gICAgICAgIC8vIGJlaGluZCB0aGUgZWFybHktb3V0IGJlbG93IG9yIGEgbmV3IHNwaGVyZSB3b3VsZCBuZXZlciBhcHBlYXIgb24gYW4gb3BlbiBtYXBcclxuICAgICAgICB0cnkgeyByZWZyZXNoUGFub3ModmlldykgfSBjYXRjaCAoZXJyKSB7IC8qIGEgbWFwIHdpdGhvdXQgdGhlIGxheWVyIGlzIG5vcm1hbCAqLyB9XHJcbiAgICAgICAgY29uc3QgbWV0YTogYW55ID0gYXdhaXQgZXNyaVJlcXVlc3QoYCR7cG9ydGFsfS9zaGFyaW5nL3Jlc3QvY29udGVudC9pdGVtcy8ke3dlYm1hcEl0ZW1JZH1gLCB7IHF1ZXJ5OiB7IGY6ICdqc29uJywgX3dyaTogRGF0ZS5ub3coKSB9LCByZXNwb25zZVR5cGU6ICdqc29uJyB9KVxyXG4gICAgICAgIGNvbnN0IG1vZCA9IE51bWJlcihtZXRhPy5kYXRhPy5tb2RpZmllZCkgfHwgMFxyXG4gICAgICAgIGlmIChkYmcpIGNvbnNvbGUubG9nKGAke1RBR30gJHttYXBXaWRnZXRJZH06IG9ydGhvIHBvbGwgbW9kaWZpZWQ9JHttb2R9IGxhc3Q9JHtsYXN0fWApXHJcbiAgICAgICAgaWYgKCFsYXN0KSB7IGxhc3QgPSBtb2Q7IHJldHVybiB9XHJcbiAgICAgICAgaWYgKG1vZCA8PSBsYXN0KSByZXR1cm5cclxuICAgICAgICBsYXN0ID0gbW9kXHJcbiAgICAgICAgY29uc3QgZGF0YTogYW55ID0gYXdhaXQgZXNyaVJlcXVlc3QoYCR7cG9ydGFsfS9zaGFyaW5nL3Jlc3QvY29udGVudC9pdGVtcy8ke3dlYm1hcEl0ZW1JZH0vZGF0YWAsIHsgcXVlcnk6IHsgZjogJ2pzb24nLCBfd3JpOiBEYXRlLm5vdygpIH0sIHJlc3BvbnNlVHlwZTogJ2pzb24nIH0pXHJcbiAgICAgICAgLy8gKDYpIGluY2lkZW50IHN3aXRjaGVkIHVuZGVyIGFuIG9wZW4gdmlld2VyIC0+IG9mZmVyIGEgcmVsb2FkXHJcbiAgICAgICAgY29uc3Qgbm93SW5jID0gaW5jaWRlbnRWYWx1ZSh3ZWJtYXBFeHBycyhkYXRhPy5kYXRhKSlcclxuICAgICAgICBjb25zdCBsaXZlSW5jID0gaW5jaWRlbnRWYWx1ZSh2aWV3RXhwcnModmlldykpXHJcbiAgICAgICAgaWYgKGRiZykgY29uc29sZS5sb2coYCR7VEFHfSAke21hcFdpZGdldElkfTogaW5jaWRlbnQgZmlsdGVyIGxpdmU9JHtsaXZlSW5jfSBtYXA9JHtub3dJbmN9YClcclxuICAgICAgICAvLyAuLi51bmxlc3MgdGhlIGNyZXcgUElDS0VEIGFuIGluY2lkZW50IGluIHRoZSBJbmNpZGVudCBQaWNrZXIgKGluY2lkZW50LXNjb3BlKTpcclxuICAgICAgICAvLyB0aGVuIHRoZSB3ZWIgbWFwJ3MgdmFsdWUgaXMgdGhlIHByaW1hcnkncywgbm90IHdoYXQgdGhpcyBkZXZpY2UgY2hvc2UgdG8gc2VlXHJcbiAgICAgICAgaWYgKG5vd0luYyAmJiBsaXZlSW5jICYmIG5vd0luYyAhPT0gbGl2ZUluYyAmJiAhKHdpbmRvdyBhcyBhbnkpLl9fd3JpSW5jaWRlbnQ/LnBpY2tlZCkgc2V0U3dpdGNoZWRUbyhub3dJbmMpXHJcbiAgICAgICAgY29uc3Qgb3V0ID0gKHdpbmRvdyBhcyBhbnkpLl9fd3JpSW5jaWRlbnQ/Lm93bnNPcnRob3MgPyBudWxsIDogc3luY09ydGhvcyh2aWV3LCBvcnRob0xheWVyc0Zyb21XZWJtYXAoZGF0YT8uZGF0YSkpXHJcbiAgICAgICAgY29uc3QgdzogYW55ID0gd2luZG93IGFzIGFueVxyXG4gICAgICAgIHcuX193cmlPcnRob1BvbGxzID0gKHcuX193cmlPcnRob1BvbGxzIHx8IDApICsgMVxyXG4gICAgICAgIGlmIChvdXQpIGNvbnNvbGUubG9nKGAke1RBR30gJHttYXBXaWRnZXRJZH06IHdlYiBtYXAgY2hhbmdlZCDigJQgc3luY2VkIG9ydGhvcyAoJHtvdXR9KWApXHJcbiAgICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgICBjb25zb2xlLndhcm4oVEFHLCAnb3J0aG8gcG9sbCcsIChlIGFzIGFueSk/Lm1lc3NhZ2UgfHwgZSlcclxuICAgICAgfSBmaW5hbGx5IHsgYnVzeSA9IGZhbHNlIH1cclxuICAgIH1cclxuICAgIGNvbnN0IHQgPSBzZXRJbnRlcnZhbCh0aWNrLCBvcnRob1BvbGxNcylcclxuICAgIHRpY2soKVxyXG4gICAgcmV0dXJuICgpID0+IHsgY2xlYXJJbnRlcnZhbCh0KTsgaWYgKGRiZykgY29uc29sZS5sb2coYCR7VEFHfSAke21hcFdpZGdldElkfTogb3J0aG8gcG9sbCBkaXNhcm1lZGApIH1cclxuICB9LCBbd2VibWFwSXRlbUlkLCBkc0lkLCBvcnRob1BvbGxNcywgdmlzaWJsZSwgbWFwV2lkZ2V0SWRdKVxyXG5cclxuICAvLyAoMikgcmVsZWFzZSB0aGUgcGFya2VkIHZpZXcgYWZ0ZXIgdGhlIHBhZ2UgaGFzIHN0YXllZCBoaWRkZW4gZm9yIGEgd2hpbGVcclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKCFyZWxlYXNlT25IaWRlIHx8IHZpc2libGUgfHwgIW1hcFdpZGdldElkIHx8ICFkc0lkKSByZXR1cm5cclxuICAgIGNvbnN0IHQgPSBzZXRUaW1lb3V0KCgpID0+IHtcclxuICAgICAgdHJ5IHtcclxuICAgICAgICBjb25zb2xlLmxvZyhgJHtUQUd9ICR7bWFwV2lkZ2V0SWR9OiAke3JlbGVhc2VDYWNoZWRWaWV3KG1hcFdpZGdldElkLCBkc0lkKX1gKVxyXG4gICAgICB9IGNhdGNoIChlKSB7IGNvbnNvbGUud2FybihUQUcsICdyZWxlYXNlIGZhaWxlZCcsIGUpIH1cclxuICAgIH0sIHJlbGVhc2VEZWxheU1zKVxyXG4gICAgcmV0dXJuICgpID0+IGNsZWFyVGltZW91dCh0KSAvLyBjYW1lIGJhY2sgZWFybHk6IGtlZXAgdGhlIHBhcmtlZCB2aWV3XHJcbiAgfSwgW3JlbGVhc2VPbkhpZGUsIHZpc2libGUsIG1hcFdpZGdldElkLCBkc0lkLCByZWxlYXNlRGVsYXlNc10pXHJcblxyXG4gIGNvbnN0IGNsZWFyTG9zdFdhdGNoID0gKCkgPT4ge1xyXG4gICAgdHJ5IHsgd2F0Y2hSZWYuY3VycmVudD8ucmVtb3ZlKCkgfSBjYXRjaCAoZSkge31cclxuICAgIHdhdGNoUmVmLmN1cnJlbnQgPSBudWxsXHJcbiAgICB0cnkgeyBoZWFsUmVmLmN1cnJlbnQ/LigpIH0gY2F0Y2ggKGUpIHt9XHJcbiAgICBoZWFsUmVmLmN1cnJlbnQgPSBudWxsXHJcbiAgICBpZiAobG9zdFRpbWVyUmVmLmN1cnJlbnQpIHsgY2xlYXJUaW1lb3V0KGxvc3RUaW1lclJlZi5jdXJyZW50KTsgbG9zdFRpbWVyUmVmLmN1cnJlbnQgPSBudWxsIH1cclxuICB9XHJcblxyXG4gIC8vICgxKSBmYXRhbEVycm9yIGJhY2tzdG9wXHJcbiAgY29uc3Qgb25BY3RpdmVWaWV3Q2hhbmdlID0gUmVhY3QudXNlQ2FsbGJhY2soKGptdjogSmltdU1hcFZpZXcpID0+IHtcclxuICAgIGNsZWFyTG9zdFdhdGNoKClcclxuICAgIHNldExvc3QoZmFsc2UpXHJcbiAgICBjb25zdCB2aWV3OiBhbnkgPSBqbXY/LnZpZXdcclxuICAgIHZpZXdSZWYuY3VycmVudCA9IHZpZXcgfHwgbnVsbFxyXG4gICAgLy8gdGVzdCBob29rOiB0aGUgTWFwVmlldyBpcyBvdGhlcndpc2UgdW5yZWFjaGFibGUgZnJvbSBwYWdlIGNvbnRleHRcclxuICAgIHRyeSB7IGlmIChsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnd3JpX2RlYnVnJykgPT09ICcxJykgeyAod2luZG93IGFzIGFueSkuX193cmlWaWV3cyA9ICh3aW5kb3cgYXMgYW55KS5fX3dyaVZpZXdzIHx8IHt9OyAod2luZG93IGFzIGFueSkuX193cmlWaWV3c1ttYXBXaWRnZXRJZF0gPSB2aWV3IH0gfSBjYXRjaCAoZSkge31cclxuICAgIGlmICghdmlldykgcmV0dXJuXHJcbiAgICAvLyAoMykgZ2hvc3QtcG9pbnRlciBoZWFsIOKAlCBuZWVkcyB0aGUgY29udGFpbmVyLCB3aGljaCBleGlzdHMgZnJvbSBjcmVhdGlvblxyXG4gICAgY29uc3QgdW5IZWFsID0gaW5zdGFsbEdob3N0SGVhbCh2aWV3LCBtYXBXaWRnZXRJZClcclxuICAgIC8vICg4KSBwb3B1cCBjbGVhcmFuY2UgKDIwMjYtMTEtMTIpOiBhIGJvdHRvbS1kb2NrZWQgcG9wdXAgaXMgbGlmdGVkIGFib3ZlIHRoZSBtYXAncyBib3R0b20gdG9vbGJhclxyXG4gICAgY29uc3QgdW5DbGVhciA9IHdhdGNoUG9wdXBDbGVhcmFuY2UodmlldylcclxuICAgIGhlYWxSZWYuY3VycmVudCA9ICgpID0+IHsgdHJ5IHsgdW5IZWFsICYmIHVuSGVhbCgpIH0gZmluYWxseSB7IHVuQ2xlYXIoKSB9IH1cclxuICAgIHdhdGNoUmVmLmN1cnJlbnQgPSB3YXRjaCgoKSA9PiB2aWV3LmZhdGFsRXJyb3IsIChlcnI6IGFueSkgPT4ge1xyXG4gICAgICBpZiAoIWVycikge1xyXG4gICAgICAgIHNldExvc3QoZmFsc2UpXHJcbiAgICAgICAgaWYgKGxvc3RUaW1lclJlZi5jdXJyZW50KSB7IGNsZWFyVGltZW91dChsb3N0VGltZXJSZWYuY3VycmVudCk7IGxvc3RUaW1lclJlZi5jdXJyZW50ID0gbnVsbCB9XHJcbiAgICAgICAgcmV0dXJuXHJcbiAgICAgIH1cclxuICAgICAgY29uc29sZS53YXJuKGAke1RBR30gJHttYXBXaWRnZXRJZH06IFdlYkdMIGNvbnRleHQgbG9zdCAoJHtlcnI/Lm1lc3NhZ2UgfHwgZXJyfSk7IHdhaXRpbmcgJHtMT1NUX0dSQUNFX01TIC8gMTAwMH1zIGZvciBFeEIgcmVjb3ZlcnlgKVxyXG4gICAgICBpZiAobG9zdFRpbWVyUmVmLmN1cnJlbnQpIGNsZWFyVGltZW91dChsb3N0VGltZXJSZWYuY3VycmVudClcclxuICAgICAgbG9zdFRpbWVyUmVmLmN1cnJlbnQgPSBzZXRUaW1lb3V0KCgpID0+IHtcclxuICAgICAgICBpZiAodmlldy5mYXRhbEVycm9yICYmICF2aWV3LmRlc3Ryb3llZCkgc2V0TG9zdCh0cnVlKVxyXG4gICAgICB9LCBMT1NUX0dSQUNFX01TKVxyXG4gICAgfSwgeyBpbml0aWFsOiB0cnVlIH0pXHJcbiAgfSwgW21hcFdpZGdldElkXSlcclxuXHJcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IGNsZWFyTG9zdFdhdGNoLCBbXSlcclxuXHJcbiAgcmV0dXJuIChcclxuICAgIDxSZWFjdC5GcmFnbWVudD5cclxuICAgICAge21hcFdpZGdldElkXHJcbiAgICAgICAgPyA8SmltdU1hcFZpZXdDb21wb25lbnQgdXNlTWFwV2lkZ2V0SWQ9e21hcFdpZGdldElkfSBvbkFjdGl2ZVZpZXdDaGFuZ2U9e29uQWN0aXZlVmlld0NoYW5nZX0gLz5cclxuICAgICAgICA6IG51bGx9XHJcbiAgICAgIHtzd2l0Y2hlZFRvICYmIHZpc2libGUgJiYgIWxvc3RcclxuICAgICAgICA/IFJlYWN0RE9NLmNyZWF0ZVBvcnRhbChcclxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLW1nLXRvcFwiPlxyXG4gICAgICAgICAgICA8c3R5bGU+e0NTU308L3N0eWxlPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIndyaS1tZy1ub3RlXCIgcm9sZT1cInN0YXR1c1wiPlxyXG4gICAgICAgICAgICAgIDxzcGFuPlRoZSBpbmNpZGVudCBtYXAgbm93IHNob3dzIDxiPntzd2l0Y2hlZFRvfTwvYj4uPC9zcGFuPlxyXG4gICAgICAgICAgICAgIDxidXR0b24gb25DbGljaz17KCkgPT4geyBsb2NhdGlvbi5yZWxvYWQoKSB9fT5SZWxvYWQ8L2J1dHRvbj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICA8L2Rpdj4sXHJcbiAgICAgICAgICBkb2N1bWVudC5ib2R5KVxyXG4gICAgICAgIDogbnVsbH1cclxuICAgICAge2xvc3QgJiYgdmlzaWJsZVxyXG4gICAgICAgID8gUmVhY3RET00uY3JlYXRlUG9ydGFsKFxyXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3cmktbWctd3JhcFwiPlxyXG4gICAgICAgICAgICA8c3R5bGU+e0NTU308L3N0eWxlPlxyXG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cIndyaS1tZy1idG5cIiBvbkNsaWNrPXsoKSA9PiB7IGxvY2F0aW9uLnJlbG9hZCgpIH19PlxyXG4gICAgICAgICAgICAgIE1hcCBkaXNwbGF5IHdhcyBsb3N0IOKAlCB0YXAgdG8gcmVzdG9yZVxyXG4gICAgICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICAgIDwvZGl2PixcclxuICAgICAgICAgIGRvY3VtZW50LmJvZHkpXHJcbiAgICAgICAgOiBudWxsfVxyXG4gICAgPC9SZWFjdC5GcmFnbWVudD5cclxuICApXHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IFdpZGdldFxyXG5cbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9