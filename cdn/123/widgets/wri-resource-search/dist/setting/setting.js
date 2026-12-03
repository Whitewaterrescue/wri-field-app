System.register(["jimu-core/emotion","jimu-core","jimu-ui/advanced/setting-components","jimu-ui"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui__, "__esModule", { value: true });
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
				__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_ui__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui__[key] = module[key];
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

/***/ },

/***/ "jimu-ui"
/*!**************************!*\
  !*** external "jimu-ui" ***!
  \**************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui__;

/***/ },

/***/ "jimu-ui/advanced/setting-components"
/*!******************************************************!*\
  !*** external "jimu-ui/advanced/setting-components" ***!
  \******************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__;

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
/*!*****************************************************************************!*\
  !*** ./your-extensions/widgets/wri-resource-search/src/setting/setting.tsx ***!
  \*****************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-ui/advanced/setting-components */ "jimu-ui/advanced/setting-components");
/* harmony import */ var jimu_ui__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! jimu-ui */ "jimu-ui");

/**
 * Resource Search widget — settings panel.
 * Map selector, search defaults, and a JSON editor for the resource layer
 * config (same pattern as the spill-trace settings — the per-app config is
 * short and pasting JSON beats a dozen bespoke inputs).
 */



const { useState } = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React;
const Setting = (props) => {
    var _a, _b, _c, _d, _e, _f, _g;
    const { config, id, onSettingChange } = props;
    // always apply against the LATEST config — a stale render-time snapshot lets
    // one box clobber a just-applied edit in another (learned in spill-trace)
    const cfgRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(config);
    cfgRef.current = config;
    const [layerJson, setLayerJson] = useState(JSON.stringify((_c = (_b = (_a = config.resourceLayer) === null || _a === void 0 ? void 0 : _a.asMutable) === null || _b === void 0 ? void 0 : _b.call(_a, { deep: true })) !== null && _c !== void 0 ? _c : {
        url: 'https://services6.arcgis.com/Ji79lWGR5B33LhY7/arcgis/rest/services/WRI_WRRL_Resources/FeatureServer/0',
        where: '1=1',
    }, null, 1));
    const [jsonErr, setJsonErr] = useState('');
    const set = (key, value) => {
        const next = cfgRef.current.set(key, value);
        cfgRef.current = next;
        onSettingChange({ id, config: next });
    };
    const applyJson = (text) => {
        try {
            set('resourceLayer', text.trim() ? JSON.parse(text) : null);
            setJsonErr('');
        }
        catch (e) {
            setJsonErr(String(e).slice(0, 90));
        }
    };
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "jimu-widget-setting", style: { fontSize: 13 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Map", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.MapWidgetSelector, { onSelect: (ids) => onSettingChange({ id, useMapWidgetIds: ids }), useMapWidgetIds: props.useMapWidgetIds }) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Resource layer (JSON)", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextArea, { height: 190, value: layerJson, onChange: (e) => { setLayerJson(e.target.value); applyJson(e.target.value); } }) }), jsonErr && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { color: '#a00' }, children: jsonErr }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { color: '#666', fontSize: 12 }, children: ["Point to WRI_WRRL_Resources. Only ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", { children: "url" }), " is required; every field name defaults to the published schema. Use ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", { children: "where" }), " to scope a client viewer to particular organizations."] }) })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Search defaults", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Default radius (mi)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { value: (_d = config.defaultRadiusMi) !== null && _d !== void 0 ? _d : 100, min: 1, max: 3000, onChange: (v) => set('defaultRadiusMi', v) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Mobilization speed (mph)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { value: (_e = config.speedMph) !== null && _e !== void 0 ? _e : 35, min: 5, max: 80, onChange: (v) => set('speedMph', v) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Max results", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { value: (_f = config.maxResults) !== null && _f !== void 0 ? _f : 200, min: 10, max: 2000, onChange: (v) => set('maxResults', v) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Detour factor (fallback)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { value: (_g = config.detourFactor) !== null && _g !== void 0 ? _g : 1.3, min: 1, max: 3, step: 0.05, onChange: (v) => set('detourFactor', v) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { color: '#666', fontSize: 12 }, children: "Drive time is always road distance \u00F7 speed, not the routing service's own free-flow estimate \u2014 responders are towing. The detour factor only applies when no road route can be solved." }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Resource Manager endpoint", flow: "wrap", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextInput, { size: "sm", style: { width: '100%' }, defaultValue: config.rmEndpoint || '', placeholder: "https://script.google.com/macros/s/\u2026/exec", onAcceptValue: (v) => set('rmEndpoint', v.trim()) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { color: '#666', fontSize: 12 }, children: "Optional. When set, each result gets an \"Add to resource list\" button that sends it to the RM dashboard's review queue (Pending) for the active incident. Leave blank to hide." }) })] })] }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Setting);
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy93cmktcmVzb3VyY2Utc2VhcmNoL2Rpc3Qvc2V0dGluZy9zZXR0aW5nLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEOzs7Ozs7Ozs7OztBQ0FBLHdFOzs7Ozs7Ozs7OztBQ0FBLHFEOzs7Ozs7Ozs7OztBQ0FBLGlGOzs7Ozs7VUNBQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOzs7OztXQzVCQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLHlDQUF5Qyx3Q0FBd0M7V0FDakY7V0FDQTtXQUNBLEU7Ozs7O1dDUEEsd0Y7Ozs7O1dDQUE7V0FDQTtXQUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdELEU7Ozs7O1dDTkEsMkI7Ozs7Ozs7Ozs7QUNBQTs7O0tBR0s7QUFDTCxxQkFBdUIsR0FBRyxNQUFNLENBQUMsVUFBVSxDQUFDLE9BQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDSm5EOzs7OztHQUtHO0FBQzhCO0FBRWtFO0FBQ3hDO0FBRzNELE1BQU0sRUFBRSxRQUFRLEVBQUUsR0FBRyw0Q0FBSztBQUUxQixNQUFNLE9BQU8sR0FBRyxDQUFDLEtBQXNDLEVBQUUsRUFBRTs7SUFDekQsTUFBTSxFQUFFLE1BQU0sRUFBRSxFQUFFLEVBQUUsZUFBZSxFQUFFLEdBQUcsS0FBSztJQUM3Qyw2RUFBNkU7SUFDN0UsMEVBQTBFO0lBQzFFLE1BQU0sTUFBTSxHQUFHLDRDQUFLLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQztJQUNuQyxNQUFNLENBQUMsT0FBTyxHQUFHLE1BQU07SUFFdkIsTUFBTSxDQUFDLFNBQVMsRUFBRSxZQUFZLENBQUMsR0FBRyxRQUFRLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FDdkQsd0JBQU0sQ0FBQyxhQUFhLDBDQUFFLFNBQVMsbURBQUcsRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLENBQUMsbUNBQUk7UUFDbkQsR0FBRyxFQUFFLHVHQUF1RztRQUM1RyxLQUFLLEVBQUUsS0FBSztLQUNiLEVBQUUsSUFBSSxFQUFFLENBQUMsQ0FBQyxDQUFDO0lBQ2QsTUFBTSxDQUFDLE9BQU8sRUFBRSxVQUFVLENBQUMsR0FBRyxRQUFRLENBQUMsRUFBRSxDQUFDO0lBRTFDLE1BQU0sR0FBRyxHQUFHLENBQUMsR0FBVyxFQUFFLEtBQVUsRUFBRSxFQUFFO1FBQ3RDLE1BQU0sSUFBSSxHQUFHLE1BQU0sQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLEdBQUcsRUFBRSxLQUFLLENBQUM7UUFDM0MsTUFBTSxDQUFDLE9BQU8sR0FBRyxJQUFJO1FBQ3JCLGVBQWUsQ0FBQyxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLENBQUM7SUFDdkMsQ0FBQztJQUVELE1BQU0sU0FBUyxHQUFHLENBQUMsSUFBWSxFQUFFLEVBQUU7UUFDakMsSUFBSSxDQUFDO1lBQ0gsR0FBRyxDQUFDLGVBQWUsRUFBRSxJQUFJLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQztZQUMzRCxVQUFVLENBQUMsRUFBRSxDQUFDO1FBQ2hCLENBQUM7UUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDO1lBQ1gsVUFBVSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQ3BDLENBQUM7SUFDSCxDQUFDO0lBRUQsT0FBTyxDQUNMLDBFQUFLLFNBQVMsRUFBQyxxQkFBcUIsRUFBQyxLQUFLLEVBQUUsRUFBRSxRQUFRLEVBQUUsRUFBRSxFQUFFLGFBQzFELGdFQUFDLCtFQUFjLElBQUMsS0FBSyxFQUFDLEtBQUssWUFDekIsZ0VBQUMsMkVBQVUsY0FDVCxnRUFBQyxrRkFBaUIsSUFDaEIsUUFBUSxFQUFFLENBQUMsR0FBYSxFQUFFLEVBQUUsQ0FBQyxlQUFlLENBQUMsRUFBRSxFQUFFLEVBQUUsZUFBZSxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQzFFLGVBQWUsRUFBRSxLQUFLLENBQUMsZUFBZSxHQUN0QyxHQUNTLEdBQ0UsRUFFakIsaUVBQUMsK0VBQWMsSUFBQyxLQUFLLEVBQUMsdUJBQXVCLGFBQzNDLGdFQUFDLDJFQUFVLGNBQ1QsZ0VBQUMsNkNBQVEsSUFDUCxNQUFNLEVBQUUsR0FBRyxFQUNYLEtBQUssRUFBRSxTQUFTLEVBQ2hCLFFBQVEsRUFBRSxDQUFDLENBQU0sRUFBRSxFQUFFLEdBQUcsWUFBWSxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxLQUFLLENBQUMsRUFBQyxDQUFDLEdBQ2pGLEdBQ1MsRUFDWixPQUFPLElBQUksZ0VBQUMsMkVBQVUsY0FBQywwRUFBTSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLFlBQUcsT0FBTyxHQUFRLEdBQWEsRUFDckYsZ0VBQUMsMkVBQVUsY0FDVCwyRUFBTSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsbURBQ1IsNEZBQWdCLDJFQUNaLDhGQUFrQiw4REFFbkQsR0FDSSxJQUNFLEVBRWpCLGlFQUFDLCtFQUFjLElBQUMsS0FBSyxFQUFDLGlCQUFpQixhQUNyQyxnRUFBQywyRUFBVSxJQUFDLEtBQUssRUFBQyxxQkFBcUIsWUFDckMsZ0VBQUMsaURBQVksSUFBQyxLQUFLLEVBQUUsWUFBTSxDQUFDLGVBQWUsbUNBQUksR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLElBQUksRUFDbkUsUUFBUSxFQUFFLENBQUMsQ0FBUyxFQUFFLEVBQUUsQ0FBQyxHQUFHLENBQUMsaUJBQWlCLEVBQUUsQ0FBQyxDQUFDLEdBQUksR0FDN0MsRUFDYixnRUFBQywyRUFBVSxJQUFDLEtBQUssRUFBQywwQkFBMEIsWUFDMUMsZ0VBQUMsaURBQVksSUFBQyxLQUFLLEVBQUUsWUFBTSxDQUFDLFFBQVEsbUNBQUksRUFBRSxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFDekQsUUFBUSxFQUFFLENBQUMsQ0FBUyxFQUFFLEVBQUUsQ0FBQyxHQUFHLENBQUMsVUFBVSxFQUFFLENBQUMsQ0FBQyxHQUFJLEdBQ3RDLEVBQ2IsZ0VBQUMsMkVBQVUsSUFBQyxLQUFLLEVBQUMsYUFBYSxZQUM3QixnRUFBQyxpREFBWSxJQUFDLEtBQUssRUFBRSxZQUFNLENBQUMsVUFBVSxtQ0FBSSxHQUFHLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxHQUFHLEVBQUUsSUFBSSxFQUMvRCxRQUFRLEVBQUUsQ0FBQyxDQUFTLEVBQUUsRUFBRSxDQUFDLEdBQUcsQ0FBQyxZQUFZLEVBQUUsQ0FBQyxDQUFDLEdBQUksR0FDeEMsRUFDYixnRUFBQywyRUFBVSxJQUFDLEtBQUssRUFBQywwQkFBMEIsWUFDMUMsZ0VBQUMsaURBQVksSUFBQyxLQUFLLEVBQUUsWUFBTSxDQUFDLFlBQVksbUNBQUksR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUN6RSxRQUFRLEVBQUUsQ0FBQyxDQUFTLEVBQUUsRUFBRSxDQUFDLEdBQUcsQ0FBQyxjQUFjLEVBQUUsQ0FBQyxDQUFDLEdBQUksR0FDMUMsRUFDYixnRUFBQywyRUFBVSxjQUNULDBFQUFNLEtBQUssRUFBRSxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsUUFBUSxFQUFFLEVBQUUsRUFBRSxpTkFJckMsR0FDSSxFQUNiLGdFQUFDLDJFQUFVLElBQUMsS0FBSyxFQUFDLDJCQUEyQixFQUFDLElBQUksRUFBQyxNQUFNLFlBQ3ZELGdFQUFDLDhDQUFTLElBQUMsSUFBSSxFQUFDLElBQUksRUFBQyxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLEVBQUUsWUFBWSxFQUFFLE1BQU0sQ0FBQyxVQUFVLElBQUksRUFBRSxFQUNsRixXQUFXLEVBQUMsZ0RBQTJDLEVBQ3ZELGFBQWEsRUFBRSxDQUFDLENBQVMsRUFBRSxFQUFFLENBQUMsR0FBRyxDQUFDLFlBQVksRUFBRSxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUMsR0FBSSxHQUNwRCxFQUNiLGdFQUFDLDJFQUFVLGNBQ1QsMEVBQU0sS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxRQUFRLEVBQUUsRUFBRSxFQUFFLGlNQUdyQyxHQUNJLElBQ0UsSUFDYixDQUNQO0FBQ0gsQ0FBQztBQUVELGlFQUFlLE9BQU87QUFFZCxTQUFTLDJCQUEyQixDQUFDLEdBQUcsSUFBSSxxQkFBdUIsR0FBRyxHQUFHLEVBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmUvZW1vdGlvblwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS11aVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS11aS9hZHZhbmNlZC9zZXR0aW5nLWNvbXBvbmVudHNcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL3dyaS1yZXNvdXJjZS1zZWFyY2gvc3JjL3NldHRpbmcvc2V0dGluZy50c3giXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9fZW1vdGlvbl9yZWFjdF9qc3hfcnVudGltZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X3VpX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfdWlfYWR2YW5jZWRfc2V0dGluZ19jb21wb25lbnRzX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDaGVjayBpZiBtb2R1bGUgZXhpc3RzIChkZXZlbG9wbWVudCBvbmx5KVxuXHRpZiAoX193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0gPT09IHVuZGVmaW5lZCkge1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIG1vZHVsZUlkICsgXCInXCIpO1xuXHRcdGUuY29kZSA9ICdNT0RVTEVfTk9UX0ZPVU5EJztcblx0XHR0aHJvdyBlO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCIvKipcbiAqIFJlc291cmNlIFNlYXJjaCB3aWRnZXQg4oCUIHNldHRpbmdzIHBhbmVsLlxuICogTWFwIHNlbGVjdG9yLCBzZWFyY2ggZGVmYXVsdHMsIGFuZCBhIEpTT04gZWRpdG9yIGZvciB0aGUgcmVzb3VyY2UgbGF5ZXJcbiAqIGNvbmZpZyAoc2FtZSBwYXR0ZXJuIGFzIHRoZSBzcGlsbC10cmFjZSBzZXR0aW5ncyDigJQgdGhlIHBlci1hcHAgY29uZmlnIGlzXG4gKiBzaG9ydCBhbmQgcGFzdGluZyBKU09OIGJlYXRzIGEgZG96ZW4gYmVzcG9rZSBpbnB1dHMpLlxuICovXG5pbXBvcnQgeyBSZWFjdCB9IGZyb20gJ2ppbXUtY29yZSdcbmltcG9ydCB0eXBlIHsgQWxsV2lkZ2V0U2V0dGluZ1Byb3BzIH0gZnJvbSAnamltdS1mb3ItYnVpbGRlcidcbmltcG9ydCB7IE1hcFdpZGdldFNlbGVjdG9yLCBTZXR0aW5nU2VjdGlvbiwgU2V0dGluZ1JvdyB9IGZyb20gJ2ppbXUtdWkvYWR2YW5jZWQvc2V0dGluZy1jb21wb25lbnRzJ1xuaW1wb3J0IHsgTnVtZXJpY0lucHV0LCBUZXh0QXJlYSwgVGV4dElucHV0IH0gZnJvbSAnamltdS11aSdcbmltcG9ydCB0eXBlIHsgSU1Db25maWcgfSBmcm9tICcuLi9jb25maWcnXG5cbmNvbnN0IHsgdXNlU3RhdGUgfSA9IFJlYWN0XG5cbmNvbnN0IFNldHRpbmcgPSAocHJvcHM6IEFsbFdpZGdldFNldHRpbmdQcm9wczxJTUNvbmZpZz4pID0+IHtcbiAgY29uc3QgeyBjb25maWcsIGlkLCBvblNldHRpbmdDaGFuZ2UgfSA9IHByb3BzXG4gIC8vIGFsd2F5cyBhcHBseSBhZ2FpbnN0IHRoZSBMQVRFU1QgY29uZmlnIOKAlCBhIHN0YWxlIHJlbmRlci10aW1lIHNuYXBzaG90IGxldHNcbiAgLy8gb25lIGJveCBjbG9iYmVyIGEganVzdC1hcHBsaWVkIGVkaXQgaW4gYW5vdGhlciAobGVhcm5lZCBpbiBzcGlsbC10cmFjZSlcbiAgY29uc3QgY2ZnUmVmID0gUmVhY3QudXNlUmVmKGNvbmZpZylcbiAgY2ZnUmVmLmN1cnJlbnQgPSBjb25maWdcblxuICBjb25zdCBbbGF5ZXJKc29uLCBzZXRMYXllckpzb25dID0gdXNlU3RhdGUoSlNPTi5zdHJpbmdpZnkoXG4gICAgY29uZmlnLnJlc291cmNlTGF5ZXI/LmFzTXV0YWJsZT8uKHsgZGVlcDogdHJ1ZSB9KSA/PyB7XG4gICAgICB1cmw6ICdodHRwczovL3NlcnZpY2VzNi5hcmNnaXMuY29tL0ppNzlsV0dSNUIzM0xoWTcvYXJjZ2lzL3Jlc3Qvc2VydmljZXMvV1JJX1dSUkxfUmVzb3VyY2VzL0ZlYXR1cmVTZXJ2ZXIvMCcsXG4gICAgICB3aGVyZTogJzE9MScsXG4gICAgfSwgbnVsbCwgMSkpXG4gIGNvbnN0IFtqc29uRXJyLCBzZXRKc29uRXJyXSA9IHVzZVN0YXRlKCcnKVxuXG4gIGNvbnN0IHNldCA9IChrZXk6IHN0cmluZywgdmFsdWU6IGFueSkgPT4ge1xuICAgIGNvbnN0IG5leHQgPSBjZmdSZWYuY3VycmVudC5zZXQoa2V5LCB2YWx1ZSlcbiAgICBjZmdSZWYuY3VycmVudCA9IG5leHRcbiAgICBvblNldHRpbmdDaGFuZ2UoeyBpZCwgY29uZmlnOiBuZXh0IH0pXG4gIH1cblxuICBjb25zdCBhcHBseUpzb24gPSAodGV4dDogc3RyaW5nKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIHNldCgncmVzb3VyY2VMYXllcicsIHRleHQudHJpbSgpID8gSlNPTi5wYXJzZSh0ZXh0KSA6IG51bGwpXG4gICAgICBzZXRKc29uRXJyKCcnKVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIHNldEpzb25FcnIoU3RyaW5nKGUpLnNsaWNlKDAsIDkwKSlcbiAgICB9XG4gIH1cblxuICByZXR1cm4gKFxuICAgIDxkaXYgY2xhc3NOYW1lPVwiamltdS13aWRnZXQtc2V0dGluZ1wiIHN0eWxlPXt7IGZvbnRTaXplOiAxMyB9fT5cbiAgICAgIDxTZXR0aW5nU2VjdGlvbiB0aXRsZT1cIk1hcFwiPlxuICAgICAgICA8U2V0dGluZ1Jvdz5cbiAgICAgICAgICA8TWFwV2lkZ2V0U2VsZWN0b3JcbiAgICAgICAgICAgIG9uU2VsZWN0PXsoaWRzOiBzdHJpbmdbXSkgPT4gb25TZXR0aW5nQ2hhbmdlKHsgaWQsIHVzZU1hcFdpZGdldElkczogaWRzIH0pfVxuICAgICAgICAgICAgdXNlTWFwV2lkZ2V0SWRzPXtwcm9wcy51c2VNYXBXaWRnZXRJZHN9XG4gICAgICAgICAgLz5cbiAgICAgICAgPC9TZXR0aW5nUm93PlxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cblxuICAgICAgPFNldHRpbmdTZWN0aW9uIHRpdGxlPVwiUmVzb3VyY2UgbGF5ZXIgKEpTT04pXCI+XG4gICAgICAgIDxTZXR0aW5nUm93PlxuICAgICAgICAgIDxUZXh0QXJlYVxuICAgICAgICAgICAgaGVpZ2h0PXsxOTB9XG4gICAgICAgICAgICB2YWx1ZT17bGF5ZXJKc29ufVxuICAgICAgICAgICAgb25DaGFuZ2U9eyhlOiBhbnkpID0+IHsgc2V0TGF5ZXJKc29uKGUudGFyZ2V0LnZhbHVlKTsgYXBwbHlKc29uKGUudGFyZ2V0LnZhbHVlKSB9fVxuICAgICAgICAgIC8+XG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cbiAgICAgICAge2pzb25FcnIgJiYgPFNldHRpbmdSb3c+PHNwYW4gc3R5bGU9e3sgY29sb3I6ICcjYTAwJyB9fT57anNvbkVycn08L3NwYW4+PC9TZXR0aW5nUm93Pn1cbiAgICAgICAgPFNldHRpbmdSb3c+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9e3sgY29sb3I6ICcjNjY2JywgZm9udFNpemU6IDEyIH19PlxuICAgICAgICAgICAgUG9pbnQgdG8gV1JJX1dSUkxfUmVzb3VyY2VzLiBPbmx5IDxjb2RlPnVybDwvY29kZT4gaXMgcmVxdWlyZWQ7IGV2ZXJ5IGZpZWxkIG5hbWVcbiAgICAgICAgICAgIGRlZmF1bHRzIHRvIHRoZSBwdWJsaXNoZWQgc2NoZW1hLiBVc2UgPGNvZGU+d2hlcmU8L2NvZGU+IHRvIHNjb3BlIGEgY2xpZW50IHZpZXdlclxuICAgICAgICAgICAgdG8gcGFydGljdWxhciBvcmdhbml6YXRpb25zLlxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPC9TZXR0aW5nUm93PlxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cblxuICAgICAgPFNldHRpbmdTZWN0aW9uIHRpdGxlPVwiU2VhcmNoIGRlZmF1bHRzXCI+XG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiRGVmYXVsdCByYWRpdXMgKG1pKVwiPlxuICAgICAgICAgIDxOdW1lcmljSW5wdXQgdmFsdWU9e2NvbmZpZy5kZWZhdWx0UmFkaXVzTWkgPz8gMTAwfSBtaW49ezF9IG1heD17MzAwMH1cbiAgICAgICAgICAgIG9uQ2hhbmdlPXsodjogbnVtYmVyKSA9PiBzZXQoJ2RlZmF1bHRSYWRpdXNNaScsIHYpfSAvPlxuICAgICAgICA8L1NldHRpbmdSb3c+XG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiTW9iaWxpemF0aW9uIHNwZWVkIChtcGgpXCI+XG4gICAgICAgICAgPE51bWVyaWNJbnB1dCB2YWx1ZT17Y29uZmlnLnNwZWVkTXBoID8/IDM1fSBtaW49ezV9IG1heD17ODB9XG4gICAgICAgICAgICBvbkNoYW5nZT17KHY6IG51bWJlcikgPT4gc2V0KCdzcGVlZE1waCcsIHYpfSAvPlxuICAgICAgICA8L1NldHRpbmdSb3c+XG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiTWF4IHJlc3VsdHNcIj5cbiAgICAgICAgICA8TnVtZXJpY0lucHV0IHZhbHVlPXtjb25maWcubWF4UmVzdWx0cyA/PyAyMDB9IG1pbj17MTB9IG1heD17MjAwMH1cbiAgICAgICAgICAgIG9uQ2hhbmdlPXsodjogbnVtYmVyKSA9PiBzZXQoJ21heFJlc3VsdHMnLCB2KX0gLz5cbiAgICAgICAgPC9TZXR0aW5nUm93PlxuICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIkRldG91ciBmYWN0b3IgKGZhbGxiYWNrKVwiPlxuICAgICAgICAgIDxOdW1lcmljSW5wdXQgdmFsdWU9e2NvbmZpZy5kZXRvdXJGYWN0b3IgPz8gMS4zfSBtaW49ezF9IG1heD17M30gc3RlcD17MC4wNX1cbiAgICAgICAgICAgIG9uQ2hhbmdlPXsodjogbnVtYmVyKSA9PiBzZXQoJ2RldG91ckZhY3RvcicsIHYpfSAvPlxuICAgICAgICA8L1NldHRpbmdSb3c+XG4gICAgICAgIDxTZXR0aW5nUm93PlxuICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGNvbG9yOiAnIzY2NicsIGZvbnRTaXplOiAxMiB9fT5cbiAgICAgICAgICAgIERyaXZlIHRpbWUgaXMgYWx3YXlzIHJvYWQgZGlzdGFuY2Ugw7cgc3BlZWQsIG5vdCB0aGUgcm91dGluZyBzZXJ2aWNlJ3Mgb3duXG4gICAgICAgICAgICBmcmVlLWZsb3cgZXN0aW1hdGUg4oCUIHJlc3BvbmRlcnMgYXJlIHRvd2luZy4gVGhlIGRldG91ciBmYWN0b3Igb25seSBhcHBsaWVzXG4gICAgICAgICAgICB3aGVuIG5vIHJvYWQgcm91dGUgY2FuIGJlIHNvbHZlZC5cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cbiAgICAgICAgPFNldHRpbmdSb3cgbGFiZWw9XCJSZXNvdXJjZSBNYW5hZ2VyIGVuZHBvaW50XCIgZmxvdz1cIndyYXBcIj5cbiAgICAgICAgICA8VGV4dElucHV0IHNpemU9XCJzbVwiIHN0eWxlPXt7IHdpZHRoOiAnMTAwJScgfX0gZGVmYXVsdFZhbHVlPXtjb25maWcucm1FbmRwb2ludCB8fCAnJ31cbiAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwiaHR0cHM6Ly9zY3JpcHQuZ29vZ2xlLmNvbS9tYWNyb3Mvcy/igKYvZXhlY1wiXG4gICAgICAgICAgICBvbkFjY2VwdFZhbHVlPXsodjogc3RyaW5nKSA9PiBzZXQoJ3JtRW5kcG9pbnQnLCB2LnRyaW0oKSl9IC8+XG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cbiAgICAgICAgPFNldHRpbmdSb3c+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9e3sgY29sb3I6ICcjNjY2JywgZm9udFNpemU6IDEyIH19PlxuICAgICAgICAgICAgT3B0aW9uYWwuIFdoZW4gc2V0LCBlYWNoIHJlc3VsdCBnZXRzIGFuIFwiQWRkIHRvIHJlc291cmNlIGxpc3RcIiBidXR0b24gdGhhdCBzZW5kcyBpdFxuICAgICAgICAgICAgdG8gdGhlIFJNIGRhc2hib2FyZCdzIHJldmlldyBxdWV1ZSAoUGVuZGluZykgZm9yIHRoZSBhY3RpdmUgaW5jaWRlbnQuIExlYXZlIGJsYW5rIHRvIGhpZGUuXG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L1NldHRpbmdSb3c+XG4gICAgICA8L1NldHRpbmdTZWN0aW9uPlxuICAgIDwvZGl2PlxuICApXG59XG5cbmV4cG9ydCBkZWZhdWx0IFNldHRpbmdcblxuIGV4cG9ydCBmdW5jdGlvbiBfX3NldF93ZWJwYWNrX3B1YmxpY19wYXRoX18odXJsKSB7IF9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gdXJsIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=