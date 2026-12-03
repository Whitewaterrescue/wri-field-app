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
/*!*******************************************************************!*\
  !*** ./your-extensions/widgets/ortho-trim/src/runtime/widget.tsx ***!
  \*******************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-arcgis */ "jimu-arcgis");

/**
 * Ortho Trim — runtime.
 *
 * Invisible companion widget: binds to one map widget and, on phones only, keeps
 * KML ground overlays off the map. KML layers are pulled out of the map the
 * instant the webmap adds them (map.allLayers 'change'), so the JS API never
 * loads them. Measured 2026-09-17 on the Field App: two HIDDEN "Overflights" KML
 * GroundOverlays still fetched their Nova PNGs at map load — 31 MB over the
 * air, ~100 MB decoded (3796x3999 + 4000x2639 px), more again as GPU textures —
 * on every Incident Map open, and iOS kills the tab for exactly that footprint.
 * Hidden is not enough; on a phone they must not exist. (An esriRequest
 * interceptor was tried first: the JS API honours only the FIRST matching
 * interceptor and ExB registers a catch-all, so ours never ran.)
 *
 * Tiled orthos (hosted Tiled Imagery, the ortho-tiles pipeline's output) stay
 * VISIBLE on phones — Cody, 2026-09-17: tiles only fetch the area on screen, so
 * phones can show drone imagery like the ICP does — but, since 2026-09-21, only
 * once the phone is zoomed in to where the imagery means something: on phones
 * every imagery-tile layer gets a scale gate (PHONE_ORTHO_MIN_SCALE) so at the
 * incident-overview scale no LERC tile is fetched, decoded or held as a texture
 * for any ortho. Desktops and the ICP TVs are untouched. An iPhone 13 was still
 * dying on the Incident Map with three 3857 orthos on it (2026-09-21); the gate
 * bounds the worst case to the tiles of one screen at one zoom level.
 * 2026-09-21, later: the gate was not enough -- the same phone still died the moment it
 * zoomed into an ortho (one screen of 4-band LERC tiles). So on phones every imagery-tile
 * layer now starts SWITCHED OFF as well; the layer list can turn one on (the gate still
 * applies then). Drone imagery on phones waits for a plain-JPEG tile path (ortho-tiles
 * README: dynamic imagery / map tiles), not LERC.
 * 2026-09-21, the JPEG route: orthos are now published as hosted DYNAMIC imagery drawn as
 * jpgpng ('imagery' layers) -- one server-rendered picture per view, basemap-cheap. Those
 * stay on for phones. Only 'imagery-tile' (LERC) layers are still hidden + gated here.
 * Bypass for testing: localStorage wri_ortho_full = '1' (no gate, no hide), wri_no_purge = '1'.
 */


// layer types a phone never loads at all (see header)
const PURGE_TYPES = { kml: true };
// layer types a phone draws only when zoomed in past this scale denominator
// only the LEGACY tiled (LERC) orthos; dynamic orthos ('imagery', drawn as jpgpng) are the JPEG
// route built for phones (2026-09-21) and stay on
const GATE_TYPES = { 'imagery-tile': true };
const PHONE_ORTHO_MIN_SCALE = 5000;
const isPhone = () => {
    try {
        return window.matchMedia('(pointer: coarse)').matches &&
            Math.min(window.screen.width, window.screen.height) <= 820;
    }
    catch (e) {
        return false;
    }
};
/** Remove phone-hostile layers from the map (and a parent group left empty). */
const purgeLayers = (map, layers) => {
    const removed = [];
    layers.forEach((lyr) => {
        if (!lyr || !PURGE_TYPES[lyr.type])
            return;
        const parent = lyr.parent || map;
        try {
            parent.remove(lyr);
            removed.push(`${lyr.title || lyr.id} [${lyr.type}]`);
            if (parent !== map && parent.type === 'group' && parent.layers && parent.layers.length === 0) {
                const grand = parent.parent || map;
                grand.remove(parent);
                removed.push(`${parent.title || parent.id} (emptied group)`);
            }
        }
        catch (e) {
            console.warn('[ortho-trim] could not remove', lyr.title, e);
        }
    });
    return removed;
};
/** Scale-gate the ortho layers so a phone only renders them when zoomed in. */
const gateLayers = (layers) => {
    const gated = [];
    layers.forEach((lyr) => {
        if (!lyr || !GATE_TYPES[lyr.type])
            return;
        try {
            // minScale = the LARGEST scale denominator at which the layer draws; 0 = no limit.
            // Keep a tighter web-map gate if one is already set.
            if (!lyr.minScale || lyr.minScale > PHONE_ORTHO_MIN_SCALE) {
                lyr.minScale = PHONE_ORTHO_MIN_SCALE;
                gated.push(`${lyr.title || lyr.id} [${lyr.type}]`);
            }
            // and off by default: one screen of LERC tiles still killed an iPhone 13 (2026-09-21)
            if (lyr.visible) {
                lyr.visible = false;
                gated.push(`${lyr.title || lyr.id} switched off`);
            }
        }
        catch (e) {
            console.warn('[ortho-trim] could not gate', lyr.title, e);
        }
    });
    return gated;
};
const Widget = (props) => {
    var _a;
    const handleRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(null);
    const clear = () => { var _a; try {
        (_a = handleRef.current) === null || _a === void 0 ? void 0 : _a.remove();
    }
    catch (e) { } handleRef.current = null; };
    const onActiveViewChange = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useCallback((jmv) => {
        clear();
        if (!(jmv === null || jmv === void 0 ? void 0 : jmv.view))
            return;
        const view = jmv.view;
        const map = view.map;
        if (!map || !isPhone())
            return;
        let noPurge = false, fullOrthos = false;
        try {
            noPurge = localStorage.getItem('wri_no_purge') === '1';
            fullOrthos = localStorage.getItem('wri_ortho_full') === '1';
        }
        catch (e) { }
        if (noPurge) {
            console.log('[ortho-trim] purge bypassed (wri_no_purge)');
        }
        if (fullOrthos) {
            console.log('[ortho-trim] ortho scale gate bypassed (wri_ortho_full)');
        }
        if (noPurge && fullOrthos)
            return;
        const apply = (layers, when) => {
            // (1) purge what is already there and whatever the webmap adds next.
            // Collection 'change' is scheduler-batched (one tick after the add), so the
            // LayerViewManager sees the add first — but layer-view creation is async too,
            // and removing the layer here cancels it before any image fetch: measured
            // zero Nova requests on the Incident Map (local_check_field_maps.js).
            const gone = noPurge ? [] : purgeLayers(map, layers);
            if (gone.length)
                console.log(`[ortho-trim] phone: removed ${gone.length} layer(s) ${when} — ${gone.join('; ')}`);
            // (2) gate the orthos to zoomed-in scales
            const gated = fullOrthos ? [] : gateLayers(layers);
            if (gated.length)
                console.log(`[ortho-trim] phone: orthos off by default + gated to 1:${PHONE_ORTHO_MIN_SCALE} ${when} — ${gated.join('; ')}`);
        };
        apply(map.allLayers.toArray(), 'before load');
        handleRef.current = map.allLayers.on('change', (evt) => {
            const added = (evt === null || evt === void 0 ? void 0 : evt.added) ? (evt.added.toArray ? evt.added.toArray() : evt.added) : [];
            if (added.length)
                apply(added, 'on add');
        });
    }, []);
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => clear, []);
    return ((_a = props.useMapWidgetIds) === null || _a === void 0 ? void 0 : _a.length) > 0
        ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.JimuMapViewComponent, { useMapWidgetId: props.useMapWidgetIds[0], onActiveViewChange: onActiveViewChange })
        : null;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9vcnRoby10cmltL2Rpc3QvcnVudGltZS93aWRnZXQuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHlEOzs7Ozs7Ozs7OztBQ0FBLHVEOzs7Ozs7Ozs7OztBQ0FBLHdFOzs7Ozs7VUNBQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOzs7OztXQzVCQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLHlDQUF5Qyx3Q0FBd0M7V0FDakY7V0FDQTtXQUNBLEU7Ozs7O1dDUEEsd0Y7Ozs7O1dDQUE7V0FDQTtXQUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdELEU7Ozs7O1dDTkEsMkI7Ozs7Ozs7Ozs7QUNBQTs7O0tBR0s7QUFDTCxxQkFBdUIsR0FBRyxNQUFNLENBQUMsVUFBVSxDQUFDLE9BQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNKbkQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBZ0NHO0FBQ21EO0FBQ2M7QUFFcEUsc0RBQXNEO0FBQ3RELE1BQU0sV0FBVyxHQUE2QixFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUU7QUFDM0QsNEVBQTRFO0FBQzVFLGdHQUFnRztBQUNoRyxrREFBa0Q7QUFDbEQsTUFBTSxVQUFVLEdBQTZCLEVBQUUsY0FBYyxFQUFFLElBQUksRUFBRTtBQUNyRSxNQUFNLHFCQUFxQixHQUFHLElBQUk7QUFFbEMsTUFBTSxPQUFPLEdBQUcsR0FBWSxFQUFFO0lBQzVCLElBQUksQ0FBQztRQUNILE9BQU8sTUFBTSxDQUFDLFVBQVUsQ0FBQyxtQkFBbUIsQ0FBQyxDQUFDLE9BQU87WUFDbkQsSUFBSSxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsTUFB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LElBQUksS0FBSyxDQUFDLE1BQU07Z0JBQUUsS0FBSyxDQUFDLEtBQUssRUFBRSxRQUFRLENBQUM7UUFDMUMsQ0FBQyxDQUFDO0lBQ0osQ0FBQyxFQUFFLEVBQUUsQ0FBQztJQUVOLDRDQUFLLENBQUMsU0FBUyxDQUFDLEdBQUcsRUFBRSxDQUFDLEtBQUssRUFBRSxFQUFFLENBQUM7SUFFaEMsT0FBTyxZQUFLLENBQUMsZUFBZSwwQ0FBRSxNQUFNLElBQUcsQ0FBQztRQUN0QyxDQUFDLENBQUMsZ0VBQUMsNkRBQW9CLElBQ25CLGNBQWMsRUFBRSxLQUFLLENBQUMsZUFBZSxDQUFDLENBQUMsQ0FBQyxFQUN4QyxrQkFBa0IsRUFBRSxrQkFBa0IsR0FDdEM7UUFDSixDQUFDLENBQUMsSUFBSTtBQUNWLENBQUM7QUFFRCxpRUFBZSxNQUFNO0FBRWIsU0FBUywyQkFBMkIsQ0FBQyxHQUFHLElBQUkscUJBQXVCLEdBQUcsR0FBRyxFQUFDLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtYXJjZ2lzXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZS9lbW90aW9uXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9vcnRoby10cmltL3NyYy9ydW50aW1lL3dpZGdldC50c3giXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfYXJjZ2lzX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9fZW1vdGlvbl9yZWFjdF9qc3hfcnVudGltZV9fOyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGV4aXN0cyAoZGV2ZWxvcG1lbnQgb25seSlcblx0aWYgKF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdID09PSB1bmRlZmluZWQpIHtcblx0XHR2YXIgZSA9IG5ldyBFcnJvcihcIkNhbm5vdCBmaW5kIG1vZHVsZSAnXCIgKyBtb2R1bGVJZCArIFwiJ1wiKTtcblx0XHRlLmNvZGUgPSAnTU9EVUxFX05PVF9GT1VORCc7XG5cdFx0dGhyb3cgZTtcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiOyIsIi8qKlxyXG4gKiBXZWJwYWNrIHdpbGwgcmVwbGFjZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB3aXRoIF9fd2VicGFja19yZXF1aXJlX18ucCB0byBzZXQgdGhlIHB1YmxpYyBwYXRoIGR5bmFtaWNhbGx5LlxyXG4gKiBUaGUgcmVhc29uIHdoeSB3ZSBjYW4ndCBzZXQgdGhlIHB1YmxpY1BhdGggaW4gd2VicGFjayBjb25maWcgaXM6IHdlIGNoYW5nZSB0aGUgcHVibGljUGF0aCB3aGVuIGRvd25sb2FkLlxyXG4gKiAqL1xyXG5fX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHdpbmRvdy5qaW11Q29uZmlnLmJhc2VVcmxcclxuIiwiLyoqXG4gKiBPcnRobyBUcmltIOKAlCBydW50aW1lLlxuICpcbiAqIEludmlzaWJsZSBjb21wYW5pb24gd2lkZ2V0OiBiaW5kcyB0byBvbmUgbWFwIHdpZGdldCBhbmQsIG9uIHBob25lcyBvbmx5LCBrZWVwc1xuICogS01MIGdyb3VuZCBvdmVybGF5cyBvZmYgdGhlIG1hcC4gS01MIGxheWVycyBhcmUgcHVsbGVkIG91dCBvZiB0aGUgbWFwIHRoZVxuICogaW5zdGFudCB0aGUgd2VibWFwIGFkZHMgdGhlbSAobWFwLmFsbExheWVycyAnY2hhbmdlJyksIHNvIHRoZSBKUyBBUEkgbmV2ZXJcbiAqIGxvYWRzIHRoZW0uIE1lYXN1cmVkIDIwMjYtMDktMTcgb24gdGhlIEZpZWxkIEFwcDogdHdvIEhJRERFTiBcIk92ZXJmbGlnaHRzXCIgS01MXG4gKiBHcm91bmRPdmVybGF5cyBzdGlsbCBmZXRjaGVkIHRoZWlyIE5vdmEgUE5HcyBhdCBtYXAgbG9hZCDigJQgMzEgTUIgb3ZlciB0aGVcbiAqIGFpciwgfjEwMCBNQiBkZWNvZGVkICgzNzk2eDM5OTkgKyA0MDAweDI2MzkgcHgpLCBtb3JlIGFnYWluIGFzIEdQVSB0ZXh0dXJlcyDigJRcbiAqIG9uIGV2ZXJ5IEluY2lkZW50IE1hcCBvcGVuLCBhbmQgaU9TIGtpbGxzIHRoZSB0YWIgZm9yIGV4YWN0bHkgdGhhdCBmb290cHJpbnQuXG4gKiBIaWRkZW4gaXMgbm90IGVub3VnaDsgb24gYSBwaG9uZSB0aGV5IG11c3Qgbm90IGV4aXN0LiAoQW4gZXNyaVJlcXVlc3RcbiAqIGludGVyY2VwdG9yIHdhcyB0cmllZCBmaXJzdDogdGhlIEpTIEFQSSBob25vdXJzIG9ubHkgdGhlIEZJUlNUIG1hdGNoaW5nXG4gKiBpbnRlcmNlcHRvciBhbmQgRXhCIHJlZ2lzdGVycyBhIGNhdGNoLWFsbCwgc28gb3VycyBuZXZlciByYW4uKVxuICpcbiAqIFRpbGVkIG9ydGhvcyAoaG9zdGVkIFRpbGVkIEltYWdlcnksIHRoZSBvcnRoby10aWxlcyBwaXBlbGluZSdzIG91dHB1dCkgc3RheVxuICogVklTSUJMRSBvbiBwaG9uZXMg4oCUIENvZHksIDIwMjYtMDktMTc6IHRpbGVzIG9ubHkgZmV0Y2ggdGhlIGFyZWEgb24gc2NyZWVuLCBzb1xuICogcGhvbmVzIGNhbiBzaG93IGRyb25lIGltYWdlcnkgbGlrZSB0aGUgSUNQIGRvZXMg4oCUIGJ1dCwgc2luY2UgMjAyNi0wOS0yMSwgb25seVxuICogb25jZSB0aGUgcGhvbmUgaXMgem9vbWVkIGluIHRvIHdoZXJlIHRoZSBpbWFnZXJ5IG1lYW5zIHNvbWV0aGluZzogb24gcGhvbmVzXG4gKiBldmVyeSBpbWFnZXJ5LXRpbGUgbGF5ZXIgZ2V0cyBhIHNjYWxlIGdhdGUgKFBIT05FX09SVEhPX01JTl9TQ0FMRSkgc28gYXQgdGhlXG4gKiBpbmNpZGVudC1vdmVydmlldyBzY2FsZSBubyBMRVJDIHRpbGUgaXMgZmV0Y2hlZCwgZGVjb2RlZCBvciBoZWxkIGFzIGEgdGV4dHVyZVxuICogZm9yIGFueSBvcnRoby4gRGVza3RvcHMgYW5kIHRoZSBJQ1AgVFZzIGFyZSB1bnRvdWNoZWQuIEFuIGlQaG9uZSAxMyB3YXMgc3RpbGxcbiAqIGR5aW5nIG9uIHRoZSBJbmNpZGVudCBNYXAgd2l0aCB0aHJlZSAzODU3IG9ydGhvcyBvbiBpdCAoMjAyNi0wOS0yMSk7IHRoZSBnYXRlXG4gKiBib3VuZHMgdGhlIHdvcnN0IGNhc2UgdG8gdGhlIHRpbGVzIG9mIG9uZSBzY3JlZW4gYXQgb25lIHpvb20gbGV2ZWwuXG4gKiAyMDI2LTA5LTIxLCBsYXRlcjogdGhlIGdhdGUgd2FzIG5vdCBlbm91Z2ggLS0gdGhlIHNhbWUgcGhvbmUgc3RpbGwgZGllZCB0aGUgbW9tZW50IGl0XG4gKiB6b29tZWQgaW50byBhbiBvcnRobyAob25lIHNjcmVlbiBvZiA0LWJhbmQgTEVSQyB0aWxlcykuIFNvIG9uIHBob25lcyBldmVyeSBpbWFnZXJ5LXRpbGVcbiAqIGxheWVyIG5vdyBzdGFydHMgU1dJVENIRUQgT0ZGIGFzIHdlbGw7IHRoZSBsYXllciBsaXN0IGNhbiB0dXJuIG9uZSBvbiAodGhlIGdhdGUgc3RpbGxcbiAqIGFwcGxpZXMgdGhlbikuIERyb25lIGltYWdlcnkgb24gcGhvbmVzIHdhaXRzIGZvciBhIHBsYWluLUpQRUcgdGlsZSBwYXRoIChvcnRoby10aWxlc1xuICogUkVBRE1FOiBkeW5hbWljIGltYWdlcnkgLyBtYXAgdGlsZXMpLCBub3QgTEVSQy5cbiAqIDIwMjYtMDktMjEsIHRoZSBKUEVHIHJvdXRlOiBvcnRob3MgYXJlIG5vdyBwdWJsaXNoZWQgYXMgaG9zdGVkIERZTkFNSUMgaW1hZ2VyeSBkcmF3biBhc1xuICoganBncG5nICgnaW1hZ2VyeScgbGF5ZXJzKSAtLSBvbmUgc2VydmVyLXJlbmRlcmVkIHBpY3R1cmUgcGVyIHZpZXcsIGJhc2VtYXAtY2hlYXAuIFRob3NlXG4gKiBzdGF5IG9uIGZvciBwaG9uZXMuIE9ubHkgJ2ltYWdlcnktdGlsZScgKExFUkMpIGxheWVycyBhcmUgc3RpbGwgaGlkZGVuICsgZ2F0ZWQgaGVyZS5cbiAqIEJ5cGFzcyBmb3IgdGVzdGluZzogbG9jYWxTdG9yYWdlIHdyaV9vcnRob19mdWxsID0gJzEnIChubyBnYXRlLCBubyBoaWRlKSwgd3JpX25vX3B1cmdlID0gJzEnLlxuICovXG5pbXBvcnQgeyBSZWFjdCwgdHlwZSBBbGxXaWRnZXRQcm9wcyB9IGZyb20gJ2ppbXUtY29yZSdcbmltcG9ydCB7IEppbXVNYXBWaWV3Q29tcG9uZW50LCB0eXBlIEppbXVNYXBWaWV3IH0gZnJvbSAnamltdS1hcmNnaXMnXG5cbi8vIGxheWVyIHR5cGVzIGEgcGhvbmUgbmV2ZXIgbG9hZHMgYXQgYWxsIChzZWUgaGVhZGVyKVxuY29uc3QgUFVSR0VfVFlQRVM6IHsgW3Q6IHN0cmluZ106IGJvb2xlYW4gfSA9IHsga21sOiB0cnVlIH1cbi8vIGxheWVyIHR5cGVzIGEgcGhvbmUgZHJhd3Mgb25seSB3aGVuIHpvb21lZCBpbiBwYXN0IHRoaXMgc2NhbGUgZGVub21pbmF0b3Jcbi8vIG9ubHkgdGhlIExFR0FDWSB0aWxlZCAoTEVSQykgb3J0aG9zOyBkeW5hbWljIG9ydGhvcyAoJ2ltYWdlcnknLCBkcmF3biBhcyBqcGdwbmcpIGFyZSB0aGUgSlBFR1xuLy8gcm91dGUgYnVpbHQgZm9yIHBob25lcyAoMjAyNi0wOS0yMSkgYW5kIHN0YXkgb25cbmNvbnN0IEdBVEVfVFlQRVM6IHsgW3Q6IHN0cmluZ106IGJvb2xlYW4gfSA9IHsgJ2ltYWdlcnktdGlsZSc6IHRydWUgfVxuY29uc3QgUEhPTkVfT1JUSE9fTUlOX1NDQUxFID0gNTAwMFxuXG5jb25zdCBpc1Bob25lID0gKCk6IGJvb2xlYW4gPT4ge1xuICB0cnkge1xuICAgIHJldHVybiB3aW5kb3cubWF0Y2hNZWRpYSgnKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzICYmXG4gICAgICBNYXRoLm1pbih3aW5kb3cuc2NyZWVuLndpZHRoLCB3aW5kb3cuc2NyZWVuLmhlaWdodCkgPD0gODIwXG4gIH0gY2F0Y2ggKGUpIHsgcmV0dXJuIGZhbHNlIH1cbn1cblxuLyoqIFJlbW92ZSBwaG9uZS1ob3N0aWxlIGxheWVycyBmcm9tIHRoZSBtYXAgKGFuZCBhIHBhcmVudCBncm91cCBsZWZ0IGVtcHR5KS4gKi9cbmNvbnN0IHB1cmdlTGF5ZXJzID0gKG1hcDogX19lc3JpLk1hcCwgbGF5ZXJzOiBfX2VzcmkuTGF5ZXJbXSk6IHN0cmluZ1tdID0+IHtcbiAgY29uc3QgcmVtb3ZlZDogc3RyaW5nW10gPSBbXVxuICBsYXllcnMuZm9yRWFjaCgobHlyOiBhbnkpID0+IHtcbiAgICBpZiAoIWx5ciB8fCAhUFVSR0VfVFlQRVNbbHlyLnR5cGVdKSByZXR1cm5cbiAgICBjb25zdCBwYXJlbnQ6IGFueSA9IGx5ci5wYXJlbnQgfHwgbWFwXG4gICAgdHJ5IHtcbiAgICAgIHBhcmVudC5yZW1vdmUobHlyKVxuICAgICAgcmVtb3ZlZC5wdXNoKGAke2x5ci50aXRsZSB8fCBseXIuaWR9IFske2x5ci50eXBlfV1gKVxuICAgICAgaWYgKHBhcmVudCAhPT0gbWFwICYmIHBhcmVudC50eXBlID09PSAnZ3JvdXAnICYmIHBhcmVudC5sYXllcnMgJiYgcGFyZW50LmxheWVycy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgY29uc3QgZ3JhbmQ6IGFueSA9IHBhcmVudC5wYXJlbnQgfHwgbWFwXG4gICAgICAgIGdyYW5kLnJlbW92ZShwYXJlbnQpXG4gICAgICAgIHJlbW92ZWQucHVzaChgJHtwYXJlbnQudGl0bGUgfHwgcGFyZW50LmlkfSAoZW1wdGllZCBncm91cClgKVxuICAgICAgfVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGNvbnNvbGUud2FybignW29ydGhvLXRyaW1dIGNvdWxkIG5vdCByZW1vdmUnLCBseXIudGl0bGUsIGUpXG4gICAgfVxuICB9KVxuICByZXR1cm4gcmVtb3ZlZFxufVxuXG4vKiogU2NhbGUtZ2F0ZSB0aGUgb3J0aG8gbGF5ZXJzIHNvIGEgcGhvbmUgb25seSByZW5kZXJzIHRoZW0gd2hlbiB6b29tZWQgaW4uICovXG5jb25zdCBnYXRlTGF5ZXJzID0gKGxheWVyczogX19lc3JpLkxheWVyW10pOiBzdHJpbmdbXSA9PiB7XG4gIGNvbnN0IGdhdGVkOiBzdHJpbmdbXSA9IFtdXG4gIGxheWVycy5mb3JFYWNoKChseXI6IGFueSkgPT4ge1xuICAgIGlmICghbHlyIHx8ICFHQVRFX1RZUEVTW2x5ci50eXBlXSkgcmV0dXJuXG4gICAgdHJ5IHtcbiAgICAgIC8vIG1pblNjYWxlID0gdGhlIExBUkdFU1Qgc2NhbGUgZGVub21pbmF0b3IgYXQgd2hpY2ggdGhlIGxheWVyIGRyYXdzOyAwID0gbm8gbGltaXQuXG4gICAgICAvLyBLZWVwIGEgdGlnaHRlciB3ZWItbWFwIGdhdGUgaWYgb25lIGlzIGFscmVhZHkgc2V0LlxuICAgICAgaWYgKCFseXIubWluU2NhbGUgfHwgbHlyLm1pblNjYWxlID4gUEhPTkVfT1JUSE9fTUlOX1NDQUxFKSB7XG4gICAgICAgIGx5ci5taW5TY2FsZSA9IFBIT05FX09SVEhPX01JTl9TQ0FMRVxuICAgICAgICBnYXRlZC5wdXNoKGAke2x5ci50aXRsZSB8fCBseXIuaWR9IFske2x5ci50eXBlfV1gKVxuICAgICAgfVxuICAgICAgLy8gYW5kIG9mZiBieSBkZWZhdWx0OiBvbmUgc2NyZWVuIG9mIExFUkMgdGlsZXMgc3RpbGwga2lsbGVkIGFuIGlQaG9uZSAxMyAoMjAyNi0wOS0yMSlcbiAgICAgIGlmIChseXIudmlzaWJsZSkge1xuICAgICAgICBseXIudmlzaWJsZSA9IGZhbHNlXG4gICAgICAgIGdhdGVkLnB1c2goYCR7bHlyLnRpdGxlIHx8IGx5ci5pZH0gc3dpdGNoZWQgb2ZmYClcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBjb25zb2xlLndhcm4oJ1tvcnRoby10cmltXSBjb3VsZCBub3QgZ2F0ZScsIGx5ci50aXRsZSwgZSlcbiAgICB9XG4gIH0pXG4gIHJldHVybiBnYXRlZFxufVxuXG5jb25zdCBXaWRnZXQgPSAocHJvcHM6IEFsbFdpZGdldFByb3BzPHVua25vd24+KSA9PiB7XG4gIGNvbnN0IGhhbmRsZVJlZiA9IFJlYWN0LnVzZVJlZjxfX2VzcmkuSGFuZGxlPihudWxsKVxuICBjb25zdCBjbGVhciA9ICgpID0+IHsgdHJ5IHsgaGFuZGxlUmVmLmN1cnJlbnQ/LnJlbW92ZSgpIH0gY2F0Y2ggKGUpIHt9IGhhbmRsZVJlZi5jdXJyZW50ID0gbnVsbCB9XG5cbiAgY29uc3Qgb25BY3RpdmVWaWV3Q2hhbmdlID0gUmVhY3QudXNlQ2FsbGJhY2soKGptdjogSmltdU1hcFZpZXcpID0+IHtcbiAgICBjbGVhcigpXG4gICAgaWYgKCFqbXY/LnZpZXcpIHJldHVyblxuICAgIGNvbnN0IHZpZXcgPSBqbXYudmlldyBhcyBfX2VzcmkuTWFwVmlld1xuICAgIGNvbnN0IG1hcCA9IHZpZXcubWFwXG4gICAgaWYgKCFtYXAgfHwgIWlzUGhvbmUoKSkgcmV0dXJuXG4gICAgbGV0IG5vUHVyZ2UgPSBmYWxzZSwgZnVsbE9ydGhvcyA9IGZhbHNlXG4gICAgdHJ5IHsgbm9QdXJnZSA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKCd3cmlfbm9fcHVyZ2UnKSA9PT0gJzEnOyBmdWxsT3J0aG9zID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3dyaV9vcnRob19mdWxsJykgPT09ICcxJyB9IGNhdGNoIChlKSB7fVxuICAgIGlmIChub1B1cmdlKSB7IGNvbnNvbGUubG9nKCdbb3J0aG8tdHJpbV0gcHVyZ2UgYnlwYXNzZWQgKHdyaV9ub19wdXJnZSknKSB9XG4gICAgaWYgKGZ1bGxPcnRob3MpIHsgY29uc29sZS5sb2coJ1tvcnRoby10cmltXSBvcnRobyBzY2FsZSBnYXRlIGJ5cGFzc2VkICh3cmlfb3J0aG9fZnVsbCknKSB9XG4gICAgaWYgKG5vUHVyZ2UgJiYgZnVsbE9ydGhvcykgcmV0dXJuXG5cbiAgICBjb25zdCBhcHBseSA9IChsYXllcnM6IF9fZXNyaS5MYXllcltdLCB3aGVuOiBzdHJpbmcpID0+IHtcbiAgICAgIC8vICgxKSBwdXJnZSB3aGF0IGlzIGFscmVhZHkgdGhlcmUgYW5kIHdoYXRldmVyIHRoZSB3ZWJtYXAgYWRkcyBuZXh0LlxuICAgICAgLy8gQ29sbGVjdGlvbiAnY2hhbmdlJyBpcyBzY2hlZHVsZXItYmF0Y2hlZCAob25lIHRpY2sgYWZ0ZXIgdGhlIGFkZCksIHNvIHRoZVxuICAgICAgLy8gTGF5ZXJWaWV3TWFuYWdlciBzZWVzIHRoZSBhZGQgZmlyc3Qg4oCUIGJ1dCBsYXllci12aWV3IGNyZWF0aW9uIGlzIGFzeW5jIHRvbyxcbiAgICAgIC8vIGFuZCByZW1vdmluZyB0aGUgbGF5ZXIgaGVyZSBjYW5jZWxzIGl0IGJlZm9yZSBhbnkgaW1hZ2UgZmV0Y2g6IG1lYXN1cmVkXG4gICAgICAvLyB6ZXJvIE5vdmEgcmVxdWVzdHMgb24gdGhlIEluY2lkZW50IE1hcCAobG9jYWxfY2hlY2tfZmllbGRfbWFwcy5qcykuXG4gICAgICBjb25zdCBnb25lID0gbm9QdXJnZSA/IFtdIDogcHVyZ2VMYXllcnMobWFwLCBsYXllcnMpXG4gICAgICBpZiAoZ29uZS5sZW5ndGgpIGNvbnNvbGUubG9nKGBbb3J0aG8tdHJpbV0gcGhvbmU6IHJlbW92ZWQgJHtnb25lLmxlbmd0aH0gbGF5ZXIocykgJHt3aGVufSDigJQgJHtnb25lLmpvaW4oJzsgJyl9YClcbiAgICAgIC8vICgyKSBnYXRlIHRoZSBvcnRob3MgdG8gem9vbWVkLWluIHNjYWxlc1xuICAgICAgY29uc3QgZ2F0ZWQgPSBmdWxsT3J0aG9zID8gW10gOiBnYXRlTGF5ZXJzKGxheWVycylcbiAgICAgIGlmIChnYXRlZC5sZW5ndGgpIGNvbnNvbGUubG9nKGBbb3J0aG8tdHJpbV0gcGhvbmU6IG9ydGhvcyBvZmYgYnkgZGVmYXVsdCArIGdhdGVkIHRvIDE6JHtQSE9ORV9PUlRIT19NSU5fU0NBTEV9ICR7d2hlbn0g4oCUICR7Z2F0ZWQuam9pbignOyAnKX1gKVxuICAgIH1cbiAgICBhcHBseSgobWFwLmFsbExheWVycyBhcyBhbnkpLnRvQXJyYXkoKSwgJ2JlZm9yZSBsb2FkJylcbiAgICBoYW5kbGVSZWYuY3VycmVudCA9IChtYXAuYWxsTGF5ZXJzIGFzIGFueSkub24oJ2NoYW5nZScsIChldnQ6IGFueSkgPT4ge1xuICAgICAgY29uc3QgYWRkZWQ6IF9fZXNyaS5MYXllcltdID0gZXZ0Py5hZGRlZCA/IChldnQuYWRkZWQudG9BcnJheSA/IGV2dC5hZGRlZC50b0FycmF5KCkgOiBldnQuYWRkZWQpIDogW11cbiAgICAgIGlmIChhZGRlZC5sZW5ndGgpIGFwcGx5KGFkZGVkLCAnb24gYWRkJylcbiAgICB9KVxuICB9LCBbXSlcblxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4gY2xlYXIsIFtdKVxuXG4gIHJldHVybiBwcm9wcy51c2VNYXBXaWRnZXRJZHM/Lmxlbmd0aCA+IDBcbiAgICA/IDxKaW11TWFwVmlld0NvbXBvbmVudFxuICAgICAgICB1c2VNYXBXaWRnZXRJZD17cHJvcHMudXNlTWFwV2lkZ2V0SWRzWzBdfVxuICAgICAgICBvbkFjdGl2ZVZpZXdDaGFuZ2U9e29uQWN0aXZlVmlld0NoYW5nZX1cbiAgICAgIC8+XG4gICAgOiBudWxsXG59XG5cbmV4cG9ydCBkZWZhdWx0IFdpZGdldFxuXG4gZXhwb3J0IGZ1bmN0aW9uIF9fc2V0X3dlYnBhY2tfcHVibGljX3BhdGhfXyh1cmwpIHsgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB1cmwgfSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==