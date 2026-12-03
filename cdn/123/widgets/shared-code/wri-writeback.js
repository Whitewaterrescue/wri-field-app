System.register(["jimu-core","esri/identity/IdentityManager"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_identity_IdentityManager__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_identity_IdentityManager__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_core__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_identity_IdentityManager__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_identity_IdentityManager__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "esri/identity/IdentityManager"
/*!************************************************!*\
  !*** external "esri/identity/IdentityManager" ***!
  \************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_identity_IdentityManager__;

/***/ },

/***/ "jimu-core"
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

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
/*!**************************************************************!*\
  !*** ./your-extensions/widgets/shared-code/wri-writeback.ts ***!
  \**************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addResources: () => (/* binding */ addResources),
/* harmony export */   addWorkAssignments: () => (/* binding */ addWorkAssignments),
/* harmony export */   agolToken: () => (/* binding */ agolToken),
/* harmony export */   incidentContext: () => (/* binding */ incidentContext),
/* harmony export */   summarize: () => (/* binding */ summarize)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var esri_identity_IdentityManager__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! esri/identity/IdentityManager */ "esri/identity/IdentityManager");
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
 * COP write-back — POSTs from the viewer widgets to the WRI GAS apps.
 *
 *   wri-resource-manager  Api.gs  'add-resources'         → Reviewed Resources (review_status Pending)
 *   ops-dashboard         Api.js  'add-work-assignments'  → Work Assignments (Planned)
 *
 * Both endpoints take a text/plain JSON body (a CORS "simple request" — no
 * preflight, which GAS can't answer) and authenticate with the viewer user's
 * own AGOL token, verified server-side against portals/self. Nothing secret
 * ships in widget JS. A widget only shows its write-back buttons when the
 * endpoint URL is set in its config, so apps opt in one at a time.
 */


const DEFAULT_PORTAL = 'https://wrienviro.maps.arcgis.com';
const TIMEOUT_MS = 60000;
const portalUrl = () => {
    var _a, _b;
    try {
        const p = (_b = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)()) === null || _a === void 0 ? void 0 : _a.getState()) === null || _b === void 0 ? void 0 : _b.portalUrl;
        if (p)
            return String(p).replace(/\/+$/, '');
    }
    catch (e) { /* builder preview */ }
    return DEFAULT_PORTAL;
};
/** The viewer user's AGOL token. interactive=false never shows a sign-in
 *  dialog (background lookups on anonymous viewers); true prompts if needed
 *  (only from an explicit button click). */
function agolToken() {
    return __awaiter(this, arguments, void 0, function* (interactive = true) {
        const res = portalUrl() + '/sharing';
        try {
            const cred = interactive ? yield esri_identity_IdentityManager__WEBPACK_IMPORTED_MODULE_1__["default"].getCredential(res) : yield esri_identity_IdentityManager__WEBPACK_IMPORTED_MODULE_1__["default"].checkSignInStatus(res);
            return (cred === null || cred === void 0 ? void 0 : cred.token) || '';
        }
        catch (e) {
            return '';
        }
    });
}
/** incident_id the Incident Picker applied to the live map ('' = none / the primary). */
function pickedIncident() {
    var _a;
    try {
        return String(((_a = window.__wriIncident) === null || _a === void 0 ? void 0 : _a.incident_id) || '');
    }
    catch (e) {
        return '';
    }
}
function post(url_1, body_1) {
    return __awaiter(this, arguments, void 0, function* (url, body, interactive = true) {
        var _a;
        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
        try {
            const token = yield agolToken(interactive);
            if (!token)
                return { ok: false, error: 'Not signed in to ArcGIS Online' };
            const resp = yield fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                // P3: the incident the Incident Picker shows on this map (incident-scope). The
                // GAS side files to it when it is open; without it, to its primary as before.
                body: JSON.stringify(Object.assign(Object.assign(Object.assign({}, body), { token }), (pickedIncident() ? { incident_id: pickedIncident() } : {}))),
                signal: ctl.signal,
                redirect: 'follow',
            });
            const j = yield resp.json();
            if (!(j === null || j === void 0 ? void 0 : j.ok))
                return { ok: false, error: ((_a = j === null || j === void 0 ? void 0 : j.error) === null || _a === void 0 ? void 0 : _a.message) || `HTTP ${resp.status}` };
            const d = j.data || {};
            return { ok: true, incidentId: d.incident_id, incidentName: d.incident_name, results: d.results || [] };
        }
        catch (e) {
            const msg = (e === null || e === void 0 ? void 0 : e.name) === 'AbortError' ? 'Timed out — check the list before retrying' : String((e === null || e === void 0 ? void 0 : e.message) || e);
            return { ok: false, error: msg };
        }
        finally {
            clearTimeout(timer);
        }
    });
}
/** Active incident as the target app sees it — cached per endpoint for 2 min. */
const ctxCache = {};
function incidentContext(url) {
    const key = url + '#' + pickedIncident(); // cached per picked incident
    const hit = ctxCache[key];
    if (hit && Date.now() - hit.at < 120000)
        return hit.p;
    const p = post(url, { action: 'context' }, false);
    ctxCache[key] = { at: Date.now(), p };
    p.then((r) => { if (!r.ok)
        delete ctxCache[key]; });
    return p;
}
const addResources = (rmEndpoint, items) => post(rmEndpoint, { action: 'add-resources', items });
const addWorkAssignments = (opsEndpoint, items) => post(opsEndpoint, { action: 'add-work-assignments', items });
/** One-line summary of a write-back response for a status line / toast. */
function summarize(r, noun) {
    if (!r.ok)
        return `✗ ${r.error}`;
    const n = (s) => (r.results || []).filter((x) => x.status === s).length;
    const parts = [`${n('added')} ${noun} added`];
    if (n('duplicate'))
        parts.push(`${n('duplicate')} already there`);
    if (n('error'))
        parts.push(`${n('error')} failed`);
    return `${parts.join(' · ')}${r.incidentName ? ` — ${r.incidentName}` : ''}`;
}

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9zaGFyZWQtY29kZS93cmktd3JpdGViYWNrLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsMkU7Ozs7Ozs7Ozs7O0FDQUEsdUQ7Ozs7OztVQ0FBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDNUJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQSx3Rjs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0QsRTs7Ozs7V0NOQSwyQjs7Ozs7Ozs7OztBQ0FBOzs7S0FHSztBQUNMLHFCQUF1QixHQUFHLE1BQU0sQ0FBQyxVQUFVLENBQUMsT0FBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNKbkQ7Ozs7Ozs7Ozs7O0dBV0c7QUFDb0M7QUFDVztBQUVsRCxNQUFNLGNBQWMsR0FBRyxtQ0FBbUM7QUFDMUQsTUFBTSxVQUFVLEdBQUcsS0FBSztBQWtCeEIsTUFBTSxTQUFTLEdBQUcsR0FBVyxFQUFFOztJQUM3QixJQUFJLENBQUM7UUFDSCxNQUFNLENBQUMsR0FBRyxNQUFDLDREQUFXLEVBQUUsMENBQUUsUUFBUSxFQUFVLDBDQUFFLFNBQVM7UUFDdkQsSUFBSSxDQUFDO1lBQUUsT0FBTyxNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLE1BQU0sRUFBRSxFQUFFLENBQUM7SUFDN0MsQ0FBQztJQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsQ0FBQyxxQkFBcUIsQ0FBQyxDQUFDO0lBQ3JDLE9BQU8sY0FBYztBQUN2QixDQUFDO0FBRUQ7OzRDQUU0QztBQUNyQyxTQUFlLFNBQVM7eURBQUUsV0FBVyxHQUFHLElBQUk7UUFDakQsTUFBTSxHQUFHLEdBQUcsU0FBUyxFQUFFLEdBQUcsVUFBVTtRQUNwQyxJQUFJLENBQUM7WUFDSCxNQUFNLElBQUksR0FBRyxXQUFXLENBQUMsQ0FBQyxDQUFDLE1BQU0sbUZBQW9CLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLE1BQU0sdUZBQXdCLENBQUMsR0FBRyxDQUFDO1lBQ2hHLE9BQU8sS0FBSSxhQUFKLElBQUksdUJBQUosSUFBSSxDQUFFLEtBQUssS0FBSSxFQUFFO1FBQzFCLENBQUM7UUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDO1lBQ1gsT0FBTyxFQUFFO1FBQ1gsQ0FBQztJQUNILENBQUM7Q0FBQTtBQUVELHlGQUF5RjtBQUN6RixTQUFTLGNBQWM7O0lBQ3JCLElBQUksQ0FBQztRQUFDLE9BQU8sTUFBTSxDQUFDLE9BQUMsTUFBYyxDQUFDLGFBQWEsMENBQUUsV0FBVyxLQUFJLEVBQUUsQ0FBQztJQUFDLENBQUM7SUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDO1FBQUMsT0FBTyxFQUFFO0lBQUMsQ0FBQztBQUNqRyxDQUFDO0FBRUQsU0FBZSxJQUFJO3lEQUFFLEdBQVcsRUFBRSxJQUFTLEVBQUUsV0FBVyxHQUFHLElBQUk7O1FBQzdELE1BQU0sR0FBRyxHQUFHLElBQUksZUFBZSxFQUFFO1FBQ2pDLE1BQU0sS0FBSyxHQUFHLFVBQVUsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxHQUFHLENBQUMsS0FBSyxFQUFFLEVBQUUsVUFBVSxDQUFDO1FBQ3ZELElBQUksQ0FBQztZQUNILE1BQU0sS0FBSyxHQUFHLE1BQU0sU0FBUyxDQUFDLFdBQVcsQ0FBQztZQUMxQyxJQUFJLENBQUMsS0FBSztnQkFBRSxPQUFPLEVBQUUsRUFBRSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsZ0NBQWdDLEVBQUU7WUFDekUsTUFBTSxJQUFJLEdBQUcsTUFBTSxLQUFLLENBQUMsR0FBRyxFQUFFO2dCQUM1QixNQUFNLEVBQUUsTUFBTTtnQkFDZCxPQUFPLEVBQUUsRUFBRSxjQUFjLEVBQUUsMEJBQTBCLEVBQUU7Z0JBQ3ZELCtFQUErRTtnQkFDL0UsOEVBQThFO2dCQUM5RSxJQUFJLEVBQUUsSUFBSSxDQUFDLFNBQVMsK0NBQU0sSUFBSSxLQUFFLEtBQUssS0FBSyxDQUFDLGNBQWMsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLFdBQVcsRUFBRSxjQUFjLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRztnQkFDeEcsTUFBTSxFQUFFLEdBQUcsQ0FBQyxNQUFNO2dCQUNsQixRQUFRLEVBQUUsUUFBUTthQUNuQixDQUFDO1lBQ0YsTUFBTSxDQUFDLEdBQUcsTUFBTSxJQUFJLENBQUMsSUFBSSxFQUFFO1lBQzNCLElBQUksQ0FBQyxFQUFDLGFBQUQsQ0FBQyx1QkFBRCxDQUFDLENBQUUsRUFBRTtnQkFBRSxPQUFPLEVBQUUsRUFBRSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsUUFBQyxhQUFELENBQUMsdUJBQUQsQ0FBQyxDQUFFLEtBQUssMENBQUUsT0FBTyxLQUFJLFFBQVEsSUFBSSxDQUFDLE1BQU0sRUFBRSxFQUFFO1lBQ25GLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLElBQUksRUFBRTtZQUN0QixPQUFPLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxVQUFVLEVBQUUsQ0FBQyxDQUFDLFdBQVcsRUFBRSxZQUFZLEVBQUUsQ0FBQyxDQUFDLGFBQWEsRUFBRSxPQUFPLEVBQUUsQ0FBQyxDQUFDLE9BQU8sSUFBSSxFQUFFLEVBQUU7UUFDekcsQ0FBQztRQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7WUFDWCxNQUFNLEdBQUcsR0FBRyxDQUFDLENBQVMsYUFBVCxDQUFDLHVCQUFELENBQUMsQ0FBVSxJQUFJLE1BQUssWUFBWSxDQUFDLENBQUMsQ0FBQyw0Q0FBNEMsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBVyxhQUFYLENBQUMsdUJBQUQsQ0FBQyxDQUFZLE9BQU8sS0FBSSxDQUFDLENBQUM7WUFDakksT0FBTyxFQUFFLEVBQUUsRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEdBQUcsRUFBRTtRQUNsQyxDQUFDO2dCQUFTLENBQUM7WUFDVCxZQUFZLENBQUMsS0FBSyxDQUFDO1FBQ3JCLENBQUM7SUFDSCxDQUFDO0NBQUE7QUFFRCxpRkFBaUY7QUFDakYsTUFBTSxRQUFRLEdBQXFFLEVBQUU7QUFDOUUsU0FBUyxlQUFlLENBQUUsR0FBVztJQUMxQyxNQUFNLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLGNBQWMsRUFBRSxFQUFHLDZCQUE2QjtJQUN4RSxNQUFNLEdBQUcsR0FBRyxRQUFRLENBQUMsR0FBRyxDQUFDO0lBQ3pCLElBQUksR0FBRyxJQUFJLElBQUksQ0FBQyxHQUFHLEVBQUUsR0FBRyxHQUFHLENBQUMsRUFBRSxHQUFHLE1BQU07UUFBRSxPQUFPLEdBQUcsQ0FBQyxDQUFDO0lBQ3JELE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLEVBQUUsRUFBRSxNQUFNLEVBQUUsU0FBUyxFQUFFLEVBQUUsS0FBSyxDQUFDO0lBQ2pELFFBQVEsQ0FBQyxHQUFHLENBQUMsR0FBRyxFQUFFLEVBQUUsRUFBRSxJQUFJLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxFQUFFO0lBQ3JDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUMsRUFBRTtRQUFFLE9BQU8sUUFBUSxDQUFDLEdBQUcsQ0FBQyxFQUFDLENBQUMsQ0FBQztJQUNsRCxPQUFPLENBQUM7QUFDVixDQUFDO0FBb0JNLE1BQU0sWUFBWSxHQUFHLENBQUMsVUFBa0IsRUFBRSxLQUFxQixFQUFFLEVBQUUsQ0FDeEUsSUFBSSxDQUFDLFVBQVUsRUFBRSxFQUFFLE1BQU0sRUFBRSxlQUFlLEVBQUUsS0FBSyxFQUFFLENBQUM7QUFpQi9DLE1BQU0sa0JBQWtCLEdBQUcsQ0FBQyxXQUFtQixFQUFFLEtBQXFCLEVBQUUsRUFBRSxDQUMvRSxJQUFJLENBQUMsV0FBVyxFQUFFLEVBQUUsTUFBTSxFQUFFLHNCQUFzQixFQUFFLEtBQUssRUFBRSxDQUFDO0FBRTlELDJFQUEyRTtBQUNwRSxTQUFTLFNBQVMsQ0FBRSxDQUFvQixFQUFFLElBQVk7SUFDM0QsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFO1FBQUUsT0FBTyxLQUFLLENBQUMsQ0FBQyxLQUFLLEVBQUU7SUFDaEMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFTLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sSUFBSSxFQUFFLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxNQUFNLEtBQUssQ0FBQyxDQUFDLENBQUMsTUFBTTtJQUMvRSxNQUFNLEtBQUssR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxJQUFJLElBQUksUUFBUSxDQUFDO0lBQzdDLElBQUksQ0FBQyxDQUFDLFdBQVcsQ0FBQztRQUFFLEtBQUssQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsV0FBVyxDQUFDLGdCQUFnQixDQUFDO0lBQ2pFLElBQUksQ0FBQyxDQUFDLE9BQU8sQ0FBQztRQUFFLEtBQUssQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsT0FBTyxDQUFDLFNBQVMsQ0FBQztJQUNsRCxPQUFPLEdBQUcsS0FBSyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsWUFBWSxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxZQUFZLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFO0FBQzlFLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvaWRlbnRpdHkvSWRlbnRpdHlNYW5hZ2VyXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL3NoYXJlZC1jb2RlL3dyaS13cml0ZWJhY2sudHMiXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfaWRlbnRpdHlfSWRlbnRpdHlNYW5hZ2VyX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGV4aXN0cyAoZGV2ZWxvcG1lbnQgb25seSlcblx0aWYgKF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdID09PSB1bmRlZmluZWQpIHtcblx0XHR2YXIgZSA9IG5ldyBFcnJvcihcIkNhbm5vdCBmaW5kIG1vZHVsZSAnXCIgKyBtb2R1bGVJZCArIFwiJ1wiKTtcblx0XHRlLmNvZGUgPSAnTU9EVUxFX05PVF9GT1VORCc7XG5cdFx0dGhyb3cgZTtcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiOyIsIi8qKlxyXG4gKiBXZWJwYWNrIHdpbGwgcmVwbGFjZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB3aXRoIF9fd2VicGFja19yZXF1aXJlX18ucCB0byBzZXQgdGhlIHB1YmxpYyBwYXRoIGR5bmFtaWNhbGx5LlxyXG4gKiBUaGUgcmVhc29uIHdoeSB3ZSBjYW4ndCBzZXQgdGhlIHB1YmxpY1BhdGggaW4gd2VicGFjayBjb25maWcgaXM6IHdlIGNoYW5nZSB0aGUgcHVibGljUGF0aCB3aGVuIGRvd25sb2FkLlxyXG4gKiAqL1xyXG5fX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHdpbmRvdy5qaW11Q29uZmlnLmJhc2VVcmxcclxuIiwiLyoqXHJcbiAqIENPUCB3cml0ZS1iYWNrIOKAlCBQT1NUcyBmcm9tIHRoZSB2aWV3ZXIgd2lkZ2V0cyB0byB0aGUgV1JJIEdBUyBhcHBzLlxyXG4gKlxyXG4gKiAgIHdyaS1yZXNvdXJjZS1tYW5hZ2VyICBBcGkuZ3MgICdhZGQtcmVzb3VyY2VzJyAgICAgICAgIOKGkiBSZXZpZXdlZCBSZXNvdXJjZXMgKHJldmlld19zdGF0dXMgUGVuZGluZylcclxuICogICBvcHMtZGFzaGJvYXJkICAgICAgICAgQXBpLmpzICAnYWRkLXdvcmstYXNzaWdubWVudHMnICDihpIgV29yayBBc3NpZ25tZW50cyAoUGxhbm5lZClcclxuICpcclxuICogQm90aCBlbmRwb2ludHMgdGFrZSBhIHRleHQvcGxhaW4gSlNPTiBib2R5IChhIENPUlMgXCJzaW1wbGUgcmVxdWVzdFwiIOKAlCBub1xyXG4gKiBwcmVmbGlnaHQsIHdoaWNoIEdBUyBjYW4ndCBhbnN3ZXIpIGFuZCBhdXRoZW50aWNhdGUgd2l0aCB0aGUgdmlld2VyIHVzZXInc1xyXG4gKiBvd24gQUdPTCB0b2tlbiwgdmVyaWZpZWQgc2VydmVyLXNpZGUgYWdhaW5zdCBwb3J0YWxzL3NlbGYuIE5vdGhpbmcgc2VjcmV0XHJcbiAqIHNoaXBzIGluIHdpZGdldCBKUy4gQSB3aWRnZXQgb25seSBzaG93cyBpdHMgd3JpdGUtYmFjayBidXR0b25zIHdoZW4gdGhlXHJcbiAqIGVuZHBvaW50IFVSTCBpcyBzZXQgaW4gaXRzIGNvbmZpZywgc28gYXBwcyBvcHQgaW4gb25lIGF0IGEgdGltZS5cclxuICovXHJcbmltcG9ydCB7IGdldEFwcFN0b3JlIH0gZnJvbSAnamltdS1jb3JlJ1xyXG5pbXBvcnQgZXNyaUlkIGZyb20gJ2VzcmkvaWRlbnRpdHkvSWRlbnRpdHlNYW5hZ2VyJ1xyXG5cclxuY29uc3QgREVGQVVMVF9QT1JUQUwgPSAnaHR0cHM6Ly93cmllbnZpcm8ubWFwcy5hcmNnaXMuY29tJ1xyXG5jb25zdCBUSU1FT1VUX01TID0gNjAwMDBcclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgV3JpdGViYWNrUmVzdWx0IHtcclxuICBrZXk6IHN0cmluZ1xyXG4gIHN0YXR1czogJ2FkZGVkJyB8ICdkdXBsaWNhdGUnIHwgJ2Vycm9yJ1xyXG4gIG1lc3NhZ2U/OiBzdHJpbmdcclxuICBpZGVudGlmaWNhdGlvbj86IHN0cmluZ1xyXG4gIGxvY2F0aW9uPzogc3RyaW5nXHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgV3JpdGViYWNrUmVzcG9uc2Uge1xyXG4gIG9rOiBib29sZWFuXHJcbiAgZXJyb3I/OiBzdHJpbmdcclxuICBpbmNpZGVudElkPzogc3RyaW5nXHJcbiAgaW5jaWRlbnROYW1lPzogc3RyaW5nXHJcbiAgcmVzdWx0cz86IFdyaXRlYmFja1Jlc3VsdFtdXHJcbn1cclxuXHJcbmNvbnN0IHBvcnRhbFVybCA9ICgpOiBzdHJpbmcgPT4ge1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCBwID0gKGdldEFwcFN0b3JlKCk/LmdldFN0YXRlKCkgYXMgYW55KT8ucG9ydGFsVXJsXHJcbiAgICBpZiAocCkgcmV0dXJuIFN0cmluZyhwKS5yZXBsYWNlKC9cXC8rJC8sICcnKVxyXG4gIH0gY2F0Y2ggKGUpIHsgLyogYnVpbGRlciBwcmV2aWV3ICovIH1cclxuICByZXR1cm4gREVGQVVMVF9QT1JUQUxcclxufVxyXG5cclxuLyoqIFRoZSB2aWV3ZXIgdXNlcidzIEFHT0wgdG9rZW4uIGludGVyYWN0aXZlPWZhbHNlIG5ldmVyIHNob3dzIGEgc2lnbi1pblxyXG4gKiAgZGlhbG9nIChiYWNrZ3JvdW5kIGxvb2t1cHMgb24gYW5vbnltb3VzIHZpZXdlcnMpOyB0cnVlIHByb21wdHMgaWYgbmVlZGVkXHJcbiAqICAob25seSBmcm9tIGFuIGV4cGxpY2l0IGJ1dHRvbiBjbGljaykuICovXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhZ29sVG9rZW4gKGludGVyYWN0aXZlID0gdHJ1ZSk6IFByb21pc2U8c3RyaW5nPiB7XHJcbiAgY29uc3QgcmVzID0gcG9ydGFsVXJsKCkgKyAnL3NoYXJpbmcnXHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IGNyZWQgPSBpbnRlcmFjdGl2ZSA/IGF3YWl0IGVzcmlJZC5nZXRDcmVkZW50aWFsKHJlcykgOiBhd2FpdCBlc3JpSWQuY2hlY2tTaWduSW5TdGF0dXMocmVzKVxyXG4gICAgcmV0dXJuIGNyZWQ/LnRva2VuIHx8ICcnXHJcbiAgfSBjYXRjaCAoZSkge1xyXG4gICAgcmV0dXJuICcnXHJcbiAgfVxyXG59XHJcblxyXG4vKiogaW5jaWRlbnRfaWQgdGhlIEluY2lkZW50IFBpY2tlciBhcHBsaWVkIHRvIHRoZSBsaXZlIG1hcCAoJycgPSBub25lIC8gdGhlIHByaW1hcnkpLiAqL1xyXG5mdW5jdGlvbiBwaWNrZWRJbmNpZGVudCAoKTogc3RyaW5nIHtcclxuICB0cnkgeyByZXR1cm4gU3RyaW5nKCh3aW5kb3cgYXMgYW55KS5fX3dyaUluY2lkZW50Py5pbmNpZGVudF9pZCB8fCAnJykgfSBjYXRjaCAoZSkgeyByZXR1cm4gJycgfVxyXG59XHJcblxyXG5hc3luYyBmdW5jdGlvbiBwb3N0ICh1cmw6IHN0cmluZywgYm9keTogYW55LCBpbnRlcmFjdGl2ZSA9IHRydWUpOiBQcm9taXNlPFdyaXRlYmFja1Jlc3BvbnNlPiB7XHJcbiAgY29uc3QgY3RsID0gbmV3IEFib3J0Q29udHJvbGxlcigpXHJcbiAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IGN0bC5hYm9ydCgpLCBUSU1FT1VUX01TKVxyXG4gIHRyeSB7XHJcbiAgICBjb25zdCB0b2tlbiA9IGF3YWl0IGFnb2xUb2tlbihpbnRlcmFjdGl2ZSlcclxuICAgIGlmICghdG9rZW4pIHJldHVybiB7IG9rOiBmYWxzZSwgZXJyb3I6ICdOb3Qgc2lnbmVkIGluIHRvIEFyY0dJUyBPbmxpbmUnIH1cclxuICAgIGNvbnN0IHJlc3AgPSBhd2FpdCBmZXRjaCh1cmwsIHtcclxuICAgICAgbWV0aG9kOiAnUE9TVCcsXHJcbiAgICAgIGhlYWRlcnM6IHsgJ0NvbnRlbnQtVHlwZSc6ICd0ZXh0L3BsYWluO2NoYXJzZXQ9dXRmLTgnIH0sXHJcbiAgICAgIC8vIFAzOiB0aGUgaW5jaWRlbnQgdGhlIEluY2lkZW50IFBpY2tlciBzaG93cyBvbiB0aGlzIG1hcCAoaW5jaWRlbnQtc2NvcGUpLiBUaGVcclxuICAgICAgLy8gR0FTIHNpZGUgZmlsZXMgdG8gaXQgd2hlbiBpdCBpcyBvcGVuOyB3aXRob3V0IGl0LCB0byBpdHMgcHJpbWFyeSBhcyBiZWZvcmUuXHJcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgLi4uYm9keSwgdG9rZW4sIC4uLihwaWNrZWRJbmNpZGVudCgpID8geyBpbmNpZGVudF9pZDogcGlja2VkSW5jaWRlbnQoKSB9IDoge30pIH0pLFxyXG4gICAgICBzaWduYWw6IGN0bC5zaWduYWwsXHJcbiAgICAgIHJlZGlyZWN0OiAnZm9sbG93JyxcclxuICAgIH0pXHJcbiAgICBjb25zdCBqID0gYXdhaXQgcmVzcC5qc29uKClcclxuICAgIGlmICghaj8ub2spIHJldHVybiB7IG9rOiBmYWxzZSwgZXJyb3I6IGo/LmVycm9yPy5tZXNzYWdlIHx8IGBIVFRQICR7cmVzcC5zdGF0dXN9YCB9XHJcbiAgICBjb25zdCBkID0gai5kYXRhIHx8IHt9XHJcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgaW5jaWRlbnRJZDogZC5pbmNpZGVudF9pZCwgaW5jaWRlbnROYW1lOiBkLmluY2lkZW50X25hbWUsIHJlc3VsdHM6IGQucmVzdWx0cyB8fCBbXSB9XHJcbiAgfSBjYXRjaCAoZSkge1xyXG4gICAgY29uc3QgbXNnID0gKGUgYXMgYW55KT8ubmFtZSA9PT0gJ0Fib3J0RXJyb3InID8gJ1RpbWVkIG91dCDigJQgY2hlY2sgdGhlIGxpc3QgYmVmb3JlIHJldHJ5aW5nJyA6IFN0cmluZygoZSBhcyBFcnJvcik/Lm1lc3NhZ2UgfHwgZSlcclxuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgZXJyb3I6IG1zZyB9XHJcbiAgfSBmaW5hbGx5IHtcclxuICAgIGNsZWFyVGltZW91dCh0aW1lcilcclxuICB9XHJcbn1cclxuXHJcbi8qKiBBY3RpdmUgaW5jaWRlbnQgYXMgdGhlIHRhcmdldCBhcHAgc2VlcyBpdCDigJQgY2FjaGVkIHBlciBlbmRwb2ludCBmb3IgMiBtaW4uICovXHJcbmNvbnN0IGN0eENhY2hlOiB7IFt1cmw6IHN0cmluZ106IHsgYXQ6IG51bWJlciwgcDogUHJvbWlzZTxXcml0ZWJhY2tSZXNwb25zZT4gfSB9ID0ge31cclxuZXhwb3J0IGZ1bmN0aW9uIGluY2lkZW50Q29udGV4dCAodXJsOiBzdHJpbmcpOiBQcm9taXNlPFdyaXRlYmFja1Jlc3BvbnNlPiB7XHJcbiAgY29uc3Qga2V5ID0gdXJsICsgJyMnICsgcGlja2VkSW5jaWRlbnQoKSAgIC8vIGNhY2hlZCBwZXIgcGlja2VkIGluY2lkZW50XHJcbiAgY29uc3QgaGl0ID0gY3R4Q2FjaGVba2V5XVxyXG4gIGlmIChoaXQgJiYgRGF0ZS5ub3coKSAtIGhpdC5hdCA8IDEyMDAwMCkgcmV0dXJuIGhpdC5wXHJcbiAgY29uc3QgcCA9IHBvc3QodXJsLCB7IGFjdGlvbjogJ2NvbnRleHQnIH0sIGZhbHNlKVxyXG4gIGN0eENhY2hlW2tleV0gPSB7IGF0OiBEYXRlLm5vdygpLCBwIH1cclxuICBwLnRoZW4oKHIpID0+IHsgaWYgKCFyLm9rKSBkZWxldGUgY3R4Q2FjaGVba2V5XSB9KVxyXG4gIHJldHVybiBwXHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgUmVzb3VyY2VJdGVtIHtcclxuICBrZXk6IHN0cmluZ1xyXG4gIHdycmxJZD86IHN0cmluZ1xyXG4gIGlkZW50OiBzdHJpbmdcclxuICBvcmc/OiBzdHJpbmdcclxuICBraW5kPzogc3RyaW5nXHJcbiAga2luZFR5cGU/OiBzdHJpbmdcclxuICBzcGVjPzogc3RyaW5nXHJcbiAgYm9vbUZ0PzogbnVtYmVyXHJcbiAgc3RvcmFnZUJibD86IG51bWJlclxyXG4gIHJlY292ZXJ5QmJsPzogbnVtYmVyXHJcbiAgcGVvcGxlPzogbnVtYmVyXHJcbiAgbGF0PzogbnVtYmVyXHJcbiAgbG9uPzogbnVtYmVyXHJcbiAgZGlzdE1pPzogbnVtYmVyXHJcbiAgb3JpZ2luOiAnY29wLXNlYXJjaCcgfCAnY29wLXRyYWNlJ1xyXG59XHJcblxyXG5leHBvcnQgY29uc3QgYWRkUmVzb3VyY2VzID0gKHJtRW5kcG9pbnQ6IHN0cmluZywgaXRlbXM6IFJlc291cmNlSXRlbVtdKSA9PlxyXG4gIHBvc3Qocm1FbmRwb2ludCwgeyBhY3Rpb246ICdhZGQtcmVzb3VyY2VzJywgaXRlbXMgfSlcclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgU3RyYXRlZ3lJdGVtIHtcclxuICBrZXk6IHN0cmluZ1xyXG4gIHNvdXJjZVJlZjogc3RyaW5nXHJcbiAgc2l0ZU5hbWU6IHN0cmluZ1xyXG4gIHNpdGVDb2RlPzogc3RyaW5nXHJcbiAgZXRhSHI/OiBudW1iZXJcclxuICBkaXN0S20/OiBudW1iZXJcclxuICBib29tRnQ/OiBudW1iZXJcclxuICBhbmNob3JzPzogbnVtYmVyXHJcbiAgYW5nbGVEZWc/OiBudW1iZXJcclxuICBjYXNjYWRlPzogYm9vbGVhblxyXG4gIGJvb21Tb3VyY2U/OiBzdHJpbmdcclxuICBwZGZVcmw/OiBzdHJpbmdcclxufVxyXG5cclxuZXhwb3J0IGNvbnN0IGFkZFdvcmtBc3NpZ25tZW50cyA9IChvcHNFbmRwb2ludDogc3RyaW5nLCBpdGVtczogU3RyYXRlZ3lJdGVtW10pID0+XHJcbiAgcG9zdChvcHNFbmRwb2ludCwgeyBhY3Rpb246ICdhZGQtd29yay1hc3NpZ25tZW50cycsIGl0ZW1zIH0pXHJcblxyXG4vKiogT25lLWxpbmUgc3VtbWFyeSBvZiBhIHdyaXRlLWJhY2sgcmVzcG9uc2UgZm9yIGEgc3RhdHVzIGxpbmUgLyB0b2FzdC4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHN1bW1hcml6ZSAocjogV3JpdGViYWNrUmVzcG9uc2UsIG5vdW46IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgaWYgKCFyLm9rKSByZXR1cm4gYOKclyAke3IuZXJyb3J9YFxyXG4gIGNvbnN0IG4gPSAoczogc3RyaW5nKSA9PiAoci5yZXN1bHRzIHx8IFtdKS5maWx0ZXIoKHgpID0+IHguc3RhdHVzID09PSBzKS5sZW5ndGhcclxuICBjb25zdCBwYXJ0cyA9IFtgJHtuKCdhZGRlZCcpfSAke25vdW59IGFkZGVkYF1cclxuICBpZiAobignZHVwbGljYXRlJykpIHBhcnRzLnB1c2goYCR7bignZHVwbGljYXRlJyl9IGFscmVhZHkgdGhlcmVgKVxyXG4gIGlmIChuKCdlcnJvcicpKSBwYXJ0cy5wdXNoKGAke24oJ2Vycm9yJyl9IGZhaWxlZGApXHJcbiAgcmV0dXJuIGAke3BhcnRzLmpvaW4oJyDCtyAnKX0ke3IuaW5jaWRlbnROYW1lID8gYCDigJQgJHtyLmluY2lkZW50TmFtZX1gIDogJyd9YFxyXG59XHJcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==