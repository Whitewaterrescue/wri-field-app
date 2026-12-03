System.register(["jimu-core"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	return {
		setters: [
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
/*!************************************************************!*\
  !*** ./your-extensions/widgets/shared-code/panel-theme.ts ***!
  \************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   applyPanelHeaderTheme: () => (/* binding */ applyPanelHeaderTheme)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/**
 * Repaint the ExB floating-panel title bar to the app's own header colour.
 *
 * The title bar is ExB chrome (`.jimu-floating-panel-header`), not ours, and it
 * ships as the default primary blue — off-brand on every WRI viewer. Rather
 * than hardcode a colour per app, read whatever that app already uses for its
 * header; app 6 stores `var(--primary)`, which passes straight through and
 * resolves in CSS. Injected once, id-guarded, and deliberately NOT removed on
 * unmount so the panel keeps its colour after being closed.
 *
 * Shared by every WRI panel widget (was copy-pasted into each one).
 */

const applyPanelHeaderTheme = () => {
    var _a, _b, _c;
    const ID = 'wri-panel-header-theme';
    if (typeof document === 'undefined' || document.getElementById(ID))
        return;
    let bg = '';
    let fg = '';
    try {
        const header = (_c = (_b = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)()) === null || _a === void 0 ? void 0 : _a.getState()) === null || _b === void 0 ? void 0 : _b.appConfig) === null || _c === void 0 ? void 0 : _c.header;
        bg = (header === null || header === void 0 ? void 0 : header.backgroundColor) || '';
        fg = (header === null || header === void 0 ? void 0 : header.textColor) || '';
    }
    catch (e) { /* no app store (builder preview, tests) — leave ExB's default */ }
    if (!bg)
        return;
    const el = document.createElement('style');
    el.id = ID;
    el.textContent =
        `.jimu-floating-panel-header{background:${bg} !important;}` +
            (fg
                ? `.jimu-floating-panel-header,.jimu-floating-panel-header .title,` +
                    `.jimu-floating-panel-header .jimu-btn{color:${fg} !important;}`
                : '');
    document.head.appendChild(el);
};

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9zaGFyZWQtY29kZS9wYW5lbC10aGVtZS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSx1RDs7Ozs7O1VDQUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0M1QkE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQSxFOzs7OztXQ1BBLHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7OztXQ05BLDJCOzs7Ozs7Ozs7O0FDQUE7OztLQUdLO0FBQ0wscUJBQXVCLEdBQUcsTUFBTSxDQUFDLFVBQVUsQ0FBQyxPQUFPOzs7Ozs7Ozs7Ozs7Ozs7QUNKbkQ7Ozs7Ozs7Ozs7O0dBV0c7QUFDb0M7QUFFaEMsTUFBTSxxQkFBcUIsR0FBRyxHQUFHLEVBQUU7O0lBQ3hDLE1BQU0sRUFBRSxHQUFHLHdCQUF3QjtJQUNuQyxJQUFJLE9BQU8sUUFBUSxLQUFLLFdBQVcsSUFBSSxRQUFRLENBQUMsY0FBYyxDQUFDLEVBQUUsQ0FBQztRQUFFLE9BQU07SUFDMUUsSUFBSSxFQUFFLEdBQUcsRUFBRTtJQUNYLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDWCxJQUFJLENBQUM7UUFDSCxNQUFNLE1BQU0sR0FBUSxZQUFDLDREQUFXLEVBQUUsMENBQUUsUUFBUSxFQUFVLDBDQUFFLFNBQVMsMENBQUUsTUFBTTtRQUN6RSxFQUFFLEdBQUcsT0FBTSxhQUFOLE1BQU0sdUJBQU4sTUFBTSxDQUFFLGVBQWUsS0FBSSxFQUFFO1FBQ2xDLEVBQUUsR0FBRyxPQUFNLGFBQU4sTUFBTSx1QkFBTixNQUFNLENBQUUsU0FBUyxLQUFJLEVBQUU7SUFDOUIsQ0FBQztJQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsQ0FBQyxpRUFBaUUsQ0FBQyxDQUFDO0lBQ2pGLElBQUksQ0FBQyxFQUFFO1FBQUUsT0FBTTtJQUNmLE1BQU0sRUFBRSxHQUFHLFFBQVEsQ0FBQyxhQUFhLENBQUMsT0FBTyxDQUFDO0lBQzFDLEVBQUUsQ0FBQyxFQUFFLEdBQUcsRUFBRTtJQUNWLEVBQUUsQ0FBQyxXQUFXO1FBQ1osMENBQTBDLEVBQUUsZUFBZTtZQUMzRCxDQUFDLEVBQUU7Z0JBQ0QsQ0FBQyxDQUFDLGlFQUFpRTtvQkFDakUsK0NBQStDLEVBQUUsZUFBZTtnQkFDbEUsQ0FBQyxDQUFDLEVBQUUsQ0FBQztJQUNULFFBQVEsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLEVBQUUsQ0FBQztBQUMvQixDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL3NoYXJlZC1jb2RlL3BhbmVsLXRoZW1lLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X2NvcmVfXzsiLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBleGlzdHMgKGRldmVsb3BtZW50IG9ubHkpXG5cdGlmIChfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXSA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0dmFyIGUgPSBuZXcgRXJyb3IoXCJDYW5ub3QgZmluZCBtb2R1bGUgJ1wiICsgbW9kdWxlSWQgKyBcIidcIik7XG5cdFx0ZS5jb2RlID0gJ01PRFVMRV9OT1RfRk9VTkQnO1xuXHRcdHRocm93IGU7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsIi8qKlxuICogUmVwYWludCB0aGUgRXhCIGZsb2F0aW5nLXBhbmVsIHRpdGxlIGJhciB0byB0aGUgYXBwJ3Mgb3duIGhlYWRlciBjb2xvdXIuXG4gKlxuICogVGhlIHRpdGxlIGJhciBpcyBFeEIgY2hyb21lIChgLmppbXUtZmxvYXRpbmctcGFuZWwtaGVhZGVyYCksIG5vdCBvdXJzLCBhbmQgaXRcbiAqIHNoaXBzIGFzIHRoZSBkZWZhdWx0IHByaW1hcnkgYmx1ZSDigJQgb2ZmLWJyYW5kIG9uIGV2ZXJ5IFdSSSB2aWV3ZXIuIFJhdGhlclxuICogdGhhbiBoYXJkY29kZSBhIGNvbG91ciBwZXIgYXBwLCByZWFkIHdoYXRldmVyIHRoYXQgYXBwIGFscmVhZHkgdXNlcyBmb3IgaXRzXG4gKiBoZWFkZXI7IGFwcCA2IHN0b3JlcyBgdmFyKC0tcHJpbWFyeSlgLCB3aGljaCBwYXNzZXMgc3RyYWlnaHQgdGhyb3VnaCBhbmRcbiAqIHJlc29sdmVzIGluIENTUy4gSW5qZWN0ZWQgb25jZSwgaWQtZ3VhcmRlZCwgYW5kIGRlbGliZXJhdGVseSBOT1QgcmVtb3ZlZCBvblxuICogdW5tb3VudCBzbyB0aGUgcGFuZWwga2VlcHMgaXRzIGNvbG91ciBhZnRlciBiZWluZyBjbG9zZWQuXG4gKlxuICogU2hhcmVkIGJ5IGV2ZXJ5IFdSSSBwYW5lbCB3aWRnZXQgKHdhcyBjb3B5LXBhc3RlZCBpbnRvIGVhY2ggb25lKS5cbiAqL1xuaW1wb3J0IHsgZ2V0QXBwU3RvcmUgfSBmcm9tICdqaW11LWNvcmUnXG5cbmV4cG9ydCBjb25zdCBhcHBseVBhbmVsSGVhZGVyVGhlbWUgPSAoKSA9PiB7XG4gIGNvbnN0IElEID0gJ3dyaS1wYW5lbC1oZWFkZXItdGhlbWUnXG4gIGlmICh0eXBlb2YgZG9jdW1lbnQgPT09ICd1bmRlZmluZWQnIHx8IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKElEKSkgcmV0dXJuXG4gIGxldCBiZyA9ICcnXG4gIGxldCBmZyA9ICcnXG4gIHRyeSB7XG4gICAgY29uc3QgaGVhZGVyOiBhbnkgPSAoZ2V0QXBwU3RvcmUoKT8uZ2V0U3RhdGUoKSBhcyBhbnkpPy5hcHBDb25maWc/LmhlYWRlclxuICAgIGJnID0gaGVhZGVyPy5iYWNrZ3JvdW5kQ29sb3IgfHwgJydcbiAgICBmZyA9IGhlYWRlcj8udGV4dENvbG9yIHx8ICcnXG4gIH0gY2F0Y2ggKGUpIHsgLyogbm8gYXBwIHN0b3JlIChidWlsZGVyIHByZXZpZXcsIHRlc3RzKSDigJQgbGVhdmUgRXhCJ3MgZGVmYXVsdCAqLyB9XG4gIGlmICghYmcpIHJldHVyblxuICBjb25zdCBlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3N0eWxlJylcbiAgZWwuaWQgPSBJRFxuICBlbC50ZXh0Q29udGVudCA9XG4gICAgYC5qaW11LWZsb2F0aW5nLXBhbmVsLWhlYWRlcntiYWNrZ3JvdW5kOiR7Ymd9ICFpbXBvcnRhbnQ7fWAgK1xuICAgIChmZ1xuICAgICAgPyBgLmppbXUtZmxvYXRpbmctcGFuZWwtaGVhZGVyLC5qaW11LWZsb2F0aW5nLXBhbmVsLWhlYWRlciAudGl0bGUsYCArXG4gICAgICAgIGAuamltdS1mbG9hdGluZy1wYW5lbC1oZWFkZXIgLmppbXUtYnRue2NvbG9yOiR7Zmd9ICFpbXBvcnRhbnQ7fWBcbiAgICAgIDogJycpXG4gIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQoZWwpXG59XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=