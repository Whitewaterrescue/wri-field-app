System.register(["jimu-core/emotion","jimu-core","jimu-arcgis"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__, "__esModule", { value: true });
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
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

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
/*!**********************************************************!*\
  !*** ./your-extensions/widgets/shared-code/map-view.tsx ***!
  \**********************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useMapView: () => (/* binding */ useMapView)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-arcgis */ "jimu-arcgis");

/**
 * useMapView — one map binding for every WRI map-bound widget.
 *
 * Wraps JimuMapViewComponent and, crucially, SAYS SO when the binding is dead.
 * A widget whose `useMapWidgetIds` names a Map widget that is not on the
 * current page mounts normally, never receives a view, and every button gated
 * on the view renders disabled with no error anywhere (the BNSF viewer shipped
 * that way on 2026-09-09 — see memory reference_exb_layout_slot_keys). The
 * warning below names the bound id so the config mistake is obvious.
 *
 * `jmv` is legitimately null for the first moments after mount, so the
 * "not connected" warning waits `delayMs` before it may show.
 *
 * Usage:
 *   const { jmv, binding, warning } = useMapView(props, { onChange: disarm })
 *   ...
 *   return <div>{binding}{warning} ...buttons disabled={!jmv}... </div>
 */


const { useState, useRef, useEffect, useCallback } = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React;
// WRI warn palette (brand-style.md) — self-contained so the host theme can't
// restyle it into a white slab on Rapids Gray.
const WARN = { bg: '#4a3a12', border: '#B8791B', text: '#f0e2c0' };
const warnBox = {
    color: WARN.text, background: WARN.bg, border: `1px solid ${WARN.border}`,
    padding: 6, borderRadius: 4, marginBottom: 8, fontSize: 12, lineHeight: 1.35,
};
function useMapView(props, opts = {}) {
    var _a;
    const mapWidgetId = ((_a = props.useMapWidgetIds) === null || _a === void 0 ? void 0 : _a[0]) || undefined;
    const [jmv, setJmv] = useState(null);
    const [waited, setWaited] = useState(false);
    // latest callback without re-creating the change handler every render
    const onChangeRef = useRef(opts.onChange);
    onChangeRef.current = opts.onChange;
    useEffect(() => {
        var _a;
        const t = setTimeout(() => setWaited(true), (_a = opts.delayMs) !== null && _a !== void 0 ? _a : 4000);
        return () => clearTimeout(t);
    }, [opts.delayMs]);
    const onActiveViewChange = useCallback((v) => {
        var _a;
        const next = v !== null && v !== void 0 ? v : null;
        try {
            (_a = onChangeRef.current) === null || _a === void 0 ? void 0 : _a.call(onChangeRef, next);
        }
        catch (e) { /* a caller's teardown must not break the binding */ }
        setJmv(next);
    }, []);
    const binding = mapWidgetId
        ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.JimuMapViewComponent, { useMapWidgetId: mapWidgetId, onActiveViewChange: onActiveViewChange })
        : null;
    let warning = null;
    if (!mapWidgetId) {
        warning = ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: warnBox, children: "No map selected \u2014 set a Map widget in this widget's settings." }));
    }
    else if (!jmv && waited) {
        warning = ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: warnBox, children: ["Not connected to a map. This widget is bound to ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", { children: mapWidgetId }), ", which is not on this page \u2014 fix ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", { children: "useMapWidgetIds" }), " in the app config."] }));
    }
    return { jmv, binding, warning, mapWidgetId };
}

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9zaGFyZWQtY29kZS9tYXAtdmlldy5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEseUQ7Ozs7Ozs7Ozs7O0FDQUEsdUQ7Ozs7Ozs7Ozs7O0FDQUEsd0U7Ozs7OztVQ0FBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDNUJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQSx3Rjs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0QsRTs7Ozs7V0NOQSwyQjs7Ozs7Ozs7OztBQ0FBOzs7S0FHSztBQUNMLHFCQUF1QixHQUFHLE1BQU0sQ0FBQyxVQUFVLENBQUMsT0FBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDSm5EOzs7Ozs7Ozs7Ozs7Ozs7OztHQWlCRztBQUM4QjtBQUNtQztBQUVwRSxNQUFNLEVBQUUsUUFBUSxFQUFFLE1BQU0sRUFBRSxTQUFTLEVBQUUsV0FBVyxFQUFFLEdBQUcsNENBQUs7QUFFMUQsNkVBQTZFO0FBQzdFLCtDQUErQztBQUMvQyxNQUFNLElBQUksR0FBRyxFQUFFLEVBQUUsRUFBRSxTQUFTLEVBQUUsTUFBTSxFQUFFLFNBQVMsRUFBRSxJQUFJLEVBQUUsU0FBUyxFQUFFO0FBQ2xFLE1BQU0sT0FBTyxHQUF3QjtJQUNuQyxLQUFLLEVBQUUsSUFBSSxDQUFDLElBQUksRUFBRSxVQUFVLEVBQUUsSUFBSSxDQUFDLEVBQUUsRUFBRSxNQUFNLEVBQUUsYUFBYSxJQUFJLENBQUMsTUFBTSxFQUFFO0lBQ3pFLE9BQU8sRUFBRSxDQUFDLEVBQUUsWUFBWSxFQUFFLENBQUMsRUFBRSxZQUFZLEVBQUUsQ0FBQyxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsVUFBVSxFQUFFLElBQUk7Q0FDN0U7QUFvQk0sU0FBUyxVQUFVLENBQ3hCLEtBQXFELEVBQ3JELE9BQXVCLEVBQUU7O0lBRXpCLE1BQU0sV0FBVyxHQUF1QixZQUFLLENBQUMsZUFBZSwwQ0FBRyxDQUFDLENBQUMsS0FBSSxTQUFTO0lBQy9FLE1BQU0sQ0FBQyxHQUFHLEVBQUUsTUFBTSxDQUFDLEdBQUcsUUFBUSxDQUFxQixJQUFJLENBQUM7SUFDeEQsTUFBTSxDQUFDLE1BQU0sRUFBRSxTQUFTLENBQUMsR0FBRyxRQUFRLENBQUMsS0FBSyxDQUFDO0lBRTNDLHNFQUFzRTtJQUN0RSxNQUFNLFdBQVcsR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQztJQUN6QyxXQUFXLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQyxRQUFRO0lBRW5DLFNBQVMsQ0FBQyxHQUFHLEVBQUU7O1FBQ2IsTUFBTSxDQUFDLEdBQUcsVUFBVSxDQUFDLEdBQUcsRUFBRSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsRUFBRSxVQUFJLENBQUMsT0FBTyxtQ0FBSSxJQUFJLENBQUM7UUFDakUsT0FBTyxHQUFHLEVBQUUsQ0FBQyxZQUFZLENBQUMsQ0FBQyxDQUFDO0lBQzlCLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQztJQUVsQixNQUFNLGtCQUFrQixHQUFHLFdBQVcsQ0FBQyxDQUFDLENBQWMsRUFBRSxFQUFFOztRQUN4RCxNQUFNLElBQUksR0FBRyxDQUFDLGFBQUQsQ0FBQyxjQUFELENBQUMsR0FBSSxJQUFJO1FBQ3RCLElBQUksQ0FBQztZQUFDLGlCQUFXLENBQUMsT0FBTyw0REFBRyxJQUFJLENBQUM7UUFBQyxDQUFDO1FBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxDQUFDLG9EQUFvRCxDQUFDLENBQUM7UUFDdEcsTUFBTSxDQUFDLElBQUksQ0FBQztJQUNkLENBQUMsRUFBRSxFQUFFLENBQUM7SUFFTixNQUFNLE9BQU8sR0FBRyxXQUFXO1FBQ3pCLENBQUMsQ0FBQyxnRUFBQyw2REFBb0IsSUFBQyxjQUFjLEVBQUUsV0FBVyxFQUFFLGtCQUFrQixFQUFFLGtCQUFrQixHQUFJO1FBQy9GLENBQUMsQ0FBQyxJQUFJO0lBRVIsSUFBSSxPQUFPLEdBQW9CLElBQUk7SUFDbkMsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQ2pCLE9BQU8sR0FBRyxDQUNSLHlFQUFLLEtBQUssRUFBRSxPQUFPLG1GQUViLENBQ1A7SUFDSCxDQUFDO1NBQU0sSUFBSSxDQUFDLEdBQUcsSUFBSSxNQUFNLEVBQUUsQ0FBQztRQUMxQixPQUFPLEdBQUcsQ0FDUiwwRUFBSyxLQUFLLEVBQUUsT0FBTyxpRUFDK0Isb0ZBQU8sV0FBVyxHQUFRLDZDQUN2RCx3R0FBNEIsMkJBQzNDLENBQ1A7SUFDSCxDQUFDO0lBRUQsT0FBTyxFQUFFLEdBQUcsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLFdBQVcsRUFBRTtBQUMvQyxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWFyY2dpc1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmUvZW1vdGlvblwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9qaW11LWNvcmUvbGliL3NldC1wdWJsaWMtcGF0aC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvc2hhcmVkLWNvZGUvbWFwLXZpZXcudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X2FyY2dpc19fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X2NvcmVfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfX2Vtb3Rpb25fcmVhY3RfanN4X3J1bnRpbWVfXzsiLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBleGlzdHMgKGRldmVsb3BtZW50IG9ubHkpXG5cdGlmIChfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXSA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0dmFyIGUgPSBuZXcgRXJyb3IoXCJDYW5ub3QgZmluZCBtb2R1bGUgJ1wiICsgbW9kdWxlSWQgKyBcIidcIik7XG5cdFx0ZS5jb2RlID0gJ01PRFVMRV9OT1RfRk9VTkQnO1xuXHRcdHRocm93IGU7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsIi8qKlxuICogdXNlTWFwVmlldyDigJQgb25lIG1hcCBiaW5kaW5nIGZvciBldmVyeSBXUkkgbWFwLWJvdW5kIHdpZGdldC5cbiAqXG4gKiBXcmFwcyBKaW11TWFwVmlld0NvbXBvbmVudCBhbmQsIGNydWNpYWxseSwgU0FZUyBTTyB3aGVuIHRoZSBiaW5kaW5nIGlzIGRlYWQuXG4gKiBBIHdpZGdldCB3aG9zZSBgdXNlTWFwV2lkZ2V0SWRzYCBuYW1lcyBhIE1hcCB3aWRnZXQgdGhhdCBpcyBub3Qgb24gdGhlXG4gKiBjdXJyZW50IHBhZ2UgbW91bnRzIG5vcm1hbGx5LCBuZXZlciByZWNlaXZlcyBhIHZpZXcsIGFuZCBldmVyeSBidXR0b24gZ2F0ZWRcbiAqIG9uIHRoZSB2aWV3IHJlbmRlcnMgZGlzYWJsZWQgd2l0aCBubyBlcnJvciBhbnl3aGVyZSAodGhlIEJOU0Ygdmlld2VyIHNoaXBwZWRcbiAqIHRoYXQgd2F5IG9uIDIwMjYtMDktMDkg4oCUIHNlZSBtZW1vcnkgcmVmZXJlbmNlX2V4Yl9sYXlvdXRfc2xvdF9rZXlzKS4gVGhlXG4gKiB3YXJuaW5nIGJlbG93IG5hbWVzIHRoZSBib3VuZCBpZCBzbyB0aGUgY29uZmlnIG1pc3Rha2UgaXMgb2J2aW91cy5cbiAqXG4gKiBgam12YCBpcyBsZWdpdGltYXRlbHkgbnVsbCBmb3IgdGhlIGZpcnN0IG1vbWVudHMgYWZ0ZXIgbW91bnQsIHNvIHRoZVxuICogXCJub3QgY29ubmVjdGVkXCIgd2FybmluZyB3YWl0cyBgZGVsYXlNc2AgYmVmb3JlIGl0IG1heSBzaG93LlxuICpcbiAqIFVzYWdlOlxuICogICBjb25zdCB7IGptdiwgYmluZGluZywgd2FybmluZyB9ID0gdXNlTWFwVmlldyhwcm9wcywgeyBvbkNoYW5nZTogZGlzYXJtIH0pXG4gKiAgIC4uLlxuICogICByZXR1cm4gPGRpdj57YmluZGluZ317d2FybmluZ30gLi4uYnV0dG9ucyBkaXNhYmxlZD17IWptdn0uLi4gPC9kaXY+XG4gKi9cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSAnamltdS1jb3JlJ1xuaW1wb3J0IHsgSmltdU1hcFZpZXdDb21wb25lbnQsIHR5cGUgSmltdU1hcFZpZXcgfSBmcm9tICdqaW11LWFyY2dpcydcblxuY29uc3QgeyB1c2VTdGF0ZSwgdXNlUmVmLCB1c2VFZmZlY3QsIHVzZUNhbGxiYWNrIH0gPSBSZWFjdFxuXG4vLyBXUkkgd2FybiBwYWxldHRlIChicmFuZC1zdHlsZS5tZCkg4oCUIHNlbGYtY29udGFpbmVkIHNvIHRoZSBob3N0IHRoZW1lIGNhbid0XG4vLyByZXN0eWxlIGl0IGludG8gYSB3aGl0ZSBzbGFiIG9uIFJhcGlkcyBHcmF5LlxuY29uc3QgV0FSTiA9IHsgYmc6ICcjNGEzYTEyJywgYm9yZGVyOiAnI0I4NzkxQicsIHRleHQ6ICcjZjBlMmMwJyB9XG5jb25zdCB3YXJuQm94OiBSZWFjdC5DU1NQcm9wZXJ0aWVzID0ge1xuICBjb2xvcjogV0FSTi50ZXh0LCBiYWNrZ3JvdW5kOiBXQVJOLmJnLCBib3JkZXI6IGAxcHggc29saWQgJHtXQVJOLmJvcmRlcn1gLFxuICBwYWRkaW5nOiA2LCBib3JkZXJSYWRpdXM6IDQsIG1hcmdpbkJvdHRvbTogOCwgZm9udFNpemU6IDEyLCBsaW5lSGVpZ2h0OiAxLjM1LFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFVzZU1hcFZpZXdPcHRzIHtcbiAgLyoqIENhbGxlZCBvbiBldmVyeSBhY3RpdmUtdmlldyBjaGFuZ2UgKGluY2x1ZGluZyBudWxsKSBCRUZPUkUgc3RhdGUgdXBkYXRlcyDigJRcbiAgICogIHRoZSBwbGFjZSB0byBkZXRhY2ggbWFwIGNsaWNrIGhhbmRsZXJzIHRoYXQgYmVsb25nIHRvIHRoZSBvbGQgdmlldy4gKi9cbiAgb25DaGFuZ2U/OiAodmlldzogSmltdU1hcFZpZXcgfCBudWxsKSA9PiB2b2lkXG4gIC8qKiBIb3cgbG9uZyBhIGJvdW5kIHdpZGdldCBtYXkgc2l0IHdpdGhvdXQgYSB2aWV3IGJlZm9yZSB0aGUgd2FybmluZyBzaG93cy4gRGVmYXVsdCA0MDAwLiAqL1xuICBkZWxheU1zPzogbnVtYmVyXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgTWFwVmlld0JpbmRpbmcge1xuICBqbXY6IEppbXVNYXBWaWV3IHwgbnVsbFxuICAvKiogUmVuZGVyIHRoaXMgd2hlcmUgdGhlIEppbXVNYXBWaWV3Q29tcG9uZW50IHVzZWQgdG8gc2l0IChudWxsIHdoZW4gdW5ib3VuZCkuICovXG4gIGJpbmRpbmc6IFJlYWN0LlJlYWN0Tm9kZVxuICAvKiogUmVuZGVyIHRoaXMgdG9vOiBudWxsIHdoaWxlIGhlYWx0aHksIGEgd2FybiBib3ggd2hlbiB1bmJvdW5kIG9yIGJvdW5kLWJ1dC1kZWFkLiAqL1xuICB3YXJuaW5nOiBSZWFjdC5SZWFjdE5vZGVcbiAgLyoqIFRoZSBib3VuZCBtYXAgd2lkZ2V0IGlkLCBmb3IgbWVzc2FnZXMuICovXG4gIG1hcFdpZGdldElkOiBzdHJpbmcgfCB1bmRlZmluZWRcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHVzZU1hcFZpZXcoXG4gIHByb3BzOiB7IHVzZU1hcFdpZGdldElkcz86IEFycmF5TGlrZTxzdHJpbmc+IHwgbnVsbCB9LFxuICBvcHRzOiBVc2VNYXBWaWV3T3B0cyA9IHt9LFxuKTogTWFwVmlld0JpbmRpbmcge1xuICBjb25zdCBtYXBXaWRnZXRJZDogc3RyaW5nIHwgdW5kZWZpbmVkID0gcHJvcHMudXNlTWFwV2lkZ2V0SWRzPy5bMF0gfHwgdW5kZWZpbmVkXG4gIGNvbnN0IFtqbXYsIHNldEptdl0gPSB1c2VTdGF0ZTxKaW11TWFwVmlldyB8IG51bGw+KG51bGwpXG4gIGNvbnN0IFt3YWl0ZWQsIHNldFdhaXRlZF0gPSB1c2VTdGF0ZShmYWxzZSlcblxuICAvLyBsYXRlc3QgY2FsbGJhY2sgd2l0aG91dCByZS1jcmVhdGluZyB0aGUgY2hhbmdlIGhhbmRsZXIgZXZlcnkgcmVuZGVyXG4gIGNvbnN0IG9uQ2hhbmdlUmVmID0gdXNlUmVmKG9wdHMub25DaGFuZ2UpXG4gIG9uQ2hhbmdlUmVmLmN1cnJlbnQgPSBvcHRzLm9uQ2hhbmdlXG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCB0ID0gc2V0VGltZW91dCgoKSA9PiBzZXRXYWl0ZWQodHJ1ZSksIG9wdHMuZGVsYXlNcyA/PyA0MDAwKVxuICAgIHJldHVybiAoKSA9PiBjbGVhclRpbWVvdXQodClcbiAgfSwgW29wdHMuZGVsYXlNc10pXG5cbiAgY29uc3Qgb25BY3RpdmVWaWV3Q2hhbmdlID0gdXNlQ2FsbGJhY2soKHY6IEppbXVNYXBWaWV3KSA9PiB7XG4gICAgY29uc3QgbmV4dCA9IHYgPz8gbnVsbFxuICAgIHRyeSB7IG9uQ2hhbmdlUmVmLmN1cnJlbnQ/LihuZXh0KSB9IGNhdGNoIChlKSB7IC8qIGEgY2FsbGVyJ3MgdGVhcmRvd24gbXVzdCBub3QgYnJlYWsgdGhlIGJpbmRpbmcgKi8gfVxuICAgIHNldEptdihuZXh0KVxuICB9LCBbXSlcblxuICBjb25zdCBiaW5kaW5nID0gbWFwV2lkZ2V0SWRcbiAgICA/IDxKaW11TWFwVmlld0NvbXBvbmVudCB1c2VNYXBXaWRnZXRJZD17bWFwV2lkZ2V0SWR9IG9uQWN0aXZlVmlld0NoYW5nZT17b25BY3RpdmVWaWV3Q2hhbmdlfSAvPlxuICAgIDogbnVsbFxuXG4gIGxldCB3YXJuaW5nOiBSZWFjdC5SZWFjdE5vZGUgPSBudWxsXG4gIGlmICghbWFwV2lkZ2V0SWQpIHtcbiAgICB3YXJuaW5nID0gKFxuICAgICAgPGRpdiBzdHlsZT17d2FybkJveH0+XG4gICAgICAgIE5vIG1hcCBzZWxlY3RlZCDigJQgc2V0IGEgTWFwIHdpZGdldCBpbiB0aGlzIHdpZGdldCdzIHNldHRpbmdzLlxuICAgICAgPC9kaXY+XG4gICAgKVxuICB9IGVsc2UgaWYgKCFqbXYgJiYgd2FpdGVkKSB7XG4gICAgd2FybmluZyA9IChcbiAgICAgIDxkaXYgc3R5bGU9e3dhcm5Cb3h9PlxuICAgICAgICBOb3QgY29ubmVjdGVkIHRvIGEgbWFwLiBUaGlzIHdpZGdldCBpcyBib3VuZCB0byA8Y29kZT57bWFwV2lkZ2V0SWR9PC9jb2RlPiwgd2hpY2ggaXMgbm90XG4gICAgICAgIG9uIHRoaXMgcGFnZSDigJQgZml4IDxjb2RlPnVzZU1hcFdpZGdldElkczwvY29kZT4gaW4gdGhlIGFwcCBjb25maWcuXG4gICAgICA8L2Rpdj5cbiAgICApXG4gIH1cblxuICByZXR1cm4geyBqbXYsIGJpbmRpbmcsIHdhcm5pbmcsIG1hcFdpZGdldElkIH1cbn1cbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==