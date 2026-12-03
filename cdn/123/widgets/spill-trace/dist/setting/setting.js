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
/*!*********************************************************************!*\
  !*** ./your-extensions/widgets/spill-trace/src/setting/setting.tsx ***!
  \*********************************************************************/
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
 * Spill Trajectory widget — settings panel.
 * Map selector + numeric model params + JSON editors for site/receptor/width
 * layer configs (kept as JSON for MVP; the per-app configs are short).
 */



const { useState } = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React;
const Setting = (props) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
    const { config, id, onSettingChange } = props;
    // always apply against the LATEST config — a stale render-time snapshot let a
    // paste into one JSON box clobber a just-applied paste in another
    const cfgRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(config);
    cfgRef.current = config;
    const [siteJson, setSiteJson] = useState(JSON.stringify((_c = (_b = (_a = config.siteLayers) === null || _a === void 0 ? void 0 : _a.asMutable) === null || _b === void 0 ? void 0 : _b.call(_a, { deep: true })) !== null && _c !== void 0 ? _c : [], null, 1));
    const [receptorJson, setReceptorJson] = useState(JSON.stringify((_f = (_e = (_d = config.receptorLayers) === null || _d === void 0 ? void 0 : _d.asMutable) === null || _e === void 0 ? void 0 : _e.call(_d, { deep: true })) !== null && _f !== void 0 ? _f : [], null, 1));
    const [widthJson, setWidthJson] = useState(JSON.stringify((_j = (_h = (_g = config.widthLayer) === null || _g === void 0 ? void 0 : _g.asMutable) === null || _h === void 0 ? void 0 : _h.call(_g, { deep: true })) !== null && _j !== void 0 ? _j : null, null, 1));
    const [equipJson, setEquipJson] = useState(JSON.stringify((_m = (_l = (_k = config.equipment) === null || _k === void 0 ? void 0 : _k.asMutable) === null || _l === void 0 ? void 0 : _l.call(_k, { deep: true })) !== null && _m !== void 0 ? _m : { enabled: true, entrainmentMs: 0.35, anchorSpacingFt: 100, reservePct: 20 }, null, 1));
    const [assetJson, setAssetJson] = useState(JSON.stringify((_q = (_p = (_o = config.assetLayer) === null || _o === void 0 ? void 0 : _o.asMutable) === null || _p === void 0 ? void 0 : _p.call(_o, { deep: true })) !== null && _q !== void 0 ? _q : null, null, 1));
    const [jsonErr, setJsonErr] = useState('');
    const set = (key, value) => {
        const next = cfgRef.current.set(key, value);
        cfgRef.current = next;
        onSettingChange({ id, config: next });
    };
    const onMapChange = (useMapWidgetIds) => {
        onSettingChange({ id, useMapWidgetIds });
    };
    const applyJson = (key, text) => {
        try {
            const v = text.trim()
                ? JSON.parse(text)
                : (key === 'widthLayer' || key === 'equipment' || key === 'assetLayer' ? null : []);
            set(key, v);
            setJsonErr('');
            return true;
        }
        catch (e) {
            setJsonErr(`${key}: ${String(e).slice(0, 80)}`);
            return false;
        }
    };
    // apply live on every keystroke — valid JSON saves immediately, invalid shows error
    const liveEdit = (key, setText) => (e) => { const t = e.target.value; setText(t); applyJson(key, t); };
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "jimu-widget-setting", style: { fontSize: 13 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Map", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.MapWidgetSelector, { useMapWidgetIds: props.useMapWidgetIds, onSelect: onMapChange }) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Model", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Safety factor", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", value: config.safetyFactor, min: 1, max: 3, step: 0.25, onChange: (v) => set('safetyFactor', v) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Min stream order (snap)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", value: config.minStreamOrder, min: 1, max: 8, step: 1, onChange: (v) => set('minStreamOrder', v) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Max hours", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", value: config.maxHours, min: 1, max: 72, step: 1, onChange: (v) => set('maxHours', v) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Max distance (km)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", value: config.maxDistanceKm, min: 10, max: 500, step: 10, onChange: (v) => set('maxDistanceKm', v) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Load incident run on open", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.Switch, { checked: config.incidentAutoLoad !== false, title: "When the map carries the incident admin's trajectory layer, opening the widget lists that run's sites and resources", onChange: (e) => set('incidentAutoLoad', e.target.checked) }) })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Site layers (JSON)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: '[{"url","nameField","bufferM","where","extraFields":[]}]', children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextArea, { style: { minHeight: 110, fontFamily: 'monospace' }, value: siteJson, onChange: liveEdit('siteLayers', setSiteJson) }) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Receptor layers (JSON)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Warnings when trace passes within bufferM", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextArea, { style: { minHeight: 90, fontFamily: 'monospace' }, value: receptorJson, onChange: liveEdit('receptorLayers', setReceptorJson) }) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Width override layer (JSON, optional)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: '{"url","widthField","where"} or empty', children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextArea, { style: { minHeight: 70, fontFamily: 'monospace' }, value: widthJson, onChange: liveEdit('widthLayer', setWidthJson) }) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Equipment (JSON)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: 'Boom sizing. Optional "boomLayer":{"url","siteKeyField"} uses drawn boom lines (add "GlobalID" to the site layer extraFields to match).', children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextArea, { style: { minHeight: 100, fontFamily: 'monospace' }, value: equipJson, onChange: liveEdit('equipment', setEquipJson) }) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Response assets layer (JSON, optional)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: 'Nearest-asset panel after a run. {"url","nameField","idField","boomFtField","skimmerEdrcField","storageBblField","statusField","locationField","where","maxResults"} or empty', children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextArea, { style: { minHeight: 100, fontFamily: 'monospace' }, value: assetJson, onChange: liveEdit('assetLayer', setAssetJson) }) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "COP write-back (optional)", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Resource Manager /exec URL \u2014 adds '+ list' to resource rows (lands Pending review)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextInput, { size: "sm", style: { width: '100%' }, defaultValue: config.rmEndpoint || '', onAcceptValue: (v) => set('rmEndpoint', v.trim()) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Ops Dashboard /exec URL \u2014 adds strategy checkboxes + 'Send to Ops' (Planned work assignments)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextInput, { size: "sm", style: { width: '100%' }, defaultValue: config.opsEndpoint || '', onAcceptValue: (v) => set('opsEndpoint', v.trim()) }) })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "COP write-back (optional)", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Resource Manager /exec URL \u2014 adds '+ list' to resource rows (lands Pending review)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextInput, { size: "sm", style: { width: '100%' }, defaultValue: config.rmEndpoint || '', onAcceptValue: (v) => set('rmEndpoint', v.trim()) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Ops Dashboard /exec URL \u2014 adds strategy checkboxes + 'Send to Ops' (Planned work assignments)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextInput, { size: "sm", style: { width: '100%' }, defaultValue: config.opsEndpoint || '', onAcceptValue: (v) => set('opsEndpoint', v.trim()) }) })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "COP write-back (optional)", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Resource Manager /exec URL \u2014 adds '+ list' to resource rows (lands Pending review)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextInput, { size: "sm", style: { width: '100%' }, defaultValue: config.rmEndpoint || '', onAcceptValue: (v) => set('rmEndpoint', v.trim()) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Ops Dashboard /exec URL \u2014 adds strategy checkboxes + 'Send to Ops' (Planned work assignments)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextInput, { size: "sm", style: { width: '100%' }, defaultValue: config.opsEndpoint || '', onAcceptValue: (v) => set('opsEndpoint', v.trim()) }) })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { padding: 6, color: jsonErr ? '#b00' : '#2a7', fontSize: 12 }, children: jsonErr || 'Config OK — applied.' })] }));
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9zcGlsbC10cmFjZS9kaXN0L3NldHRpbmcvc2V0dGluZy5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSx1RDs7Ozs7Ozs7Ozs7QUNBQSx3RTs7Ozs7Ozs7Ozs7QUNBQSxxRDs7Ozs7Ozs7Ozs7QUNBQSxpRjs7Ozs7O1VDQUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0M1QkE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQSxFOzs7OztXQ1BBLHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7OztXQ05BLDJCOzs7Ozs7Ozs7O0FDQUE7OztLQUdLO0FBQ0wscUJBQXVCLEdBQUcsTUFBTSxDQUFDLFVBQVUsQ0FBQyxPQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0puRDs7OztHQUlHO0FBQzhCO0FBRWtFO0FBQ2hDO0FBR25FLE1BQU0sRUFBRSxRQUFRLEVBQUUsR0FBRyw0Q0FBSztBQUUxQixNQUFNLE9BQU8sR0FBRyxDQUFDLEtBQXNDLEVBQUUsRUFBRTs7SUFDekQsTUFBTSxFQUFFLE1BQU0sRUFBRSxFQUFFLEVBQUUsZUFBZSxFQUFFLEdBQUcsS0FBSztJQUM3Qyw4RUFBOEU7SUFDOUUsa0VBQWtFO0lBQ2xFLE1BQU0sTUFBTSxHQUFHLDRDQUFLLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQztJQUNuQyxNQUFNLENBQUMsT0FBTyxHQUFHLE1BQU07SUFDdkIsTUFBTSxDQUFDLFFBQVEsRUFBRSxXQUFXLENBQUMsR0FBRyxRQUFRLENBQUMsSUFBSSxDQUFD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QUNiLGdFQUFDLDJFQUFVLElBQUMsSUFBSSxFQUFDLE1BQU0sRUFBQyxLQUFLLEVBQUMsb0dBQStGLFlBQzNILGdFQUFDLDhDQUFTLElBQUMsSUFBSSxFQUFDLElBQUksRUFBQyxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLEVBQUUsWUFBWSxFQUFFLE1BQU0sQ0FBQyxXQUFXLElBQUksRUFBRSxFQUNuRixhQUFhLEVBQUUsQ0FBQyxDQUFTLEVBQUUsRUFBRSxDQUFDLEdBQUcsQ0FBQyxhQUFhLEVBQUUsQ0FBQyxDQUFDLElBQUksRUFBRSxDQUFDLEdBQUksR0FDckQsSUFDRSxFQUVqQix5RUFBSyxLQUFLLEVBQUUsRUFBRSxPQUFPLEVBQUUsQ0FBQyxFQUFFLEtBQUssRUFBRSxPQUFPLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsTUFBTSxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsWUFDdkUsT0FBTyxJQUFJLHNCQUFzQixHQUM5QixJQUNGLENBQ1A7QUFDSCxDQUFDO0FBRUQsaUVBQWUsT0FBTztBQUVkLFNBQVMsMkJBQTJCLENBQUMsR0FBRyxJQUFJLHFCQUF1QixHQUFHLEdBQUcsRUFBQyxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZS9lbW90aW9uXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXVpXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXVpL2FkdmFuY2VkL3NldHRpbmctY29tcG9uZW50c1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9qaW11LWNvcmUvbGliL3NldC1wdWJsaWMtcGF0aC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvc3BpbGwtdHJhY2Uvc3JjL3NldHRpbmcvc2V0dGluZy50c3giXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9fZW1vdGlvbl9yZWFjdF9qc3hfcnVudGltZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X3VpX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfdWlfYWR2YW5jZWRfc2V0dGluZ19jb21wb25lbnRzX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDaGVjayBpZiBtb2R1bGUgZXhpc3RzIChkZXZlbG9wbWVudCBvbmx5KVxuXHRpZiAoX193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0gPT09IHVuZGVmaW5lZCkge1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIG1vZHVsZUlkICsgXCInXCIpO1xuXHRcdGUuY29kZSA9ICdNT0RVTEVfTk9UX0ZPVU5EJztcblx0XHR0aHJvdyBlO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCIvKipcclxuICogU3BpbGwgVHJhamVjdG9yeSB3aWRnZXQg4oCUIHNldHRpbmdzIHBhbmVsLlxyXG4gKiBNYXAgc2VsZWN0b3IgKyBudW1lcmljIG1vZGVsIHBhcmFtcyArIEpTT04gZWRpdG9ycyBmb3Igc2l0ZS9yZWNlcHRvci93aWR0aFxyXG4gKiBsYXllciBjb25maWdzIChrZXB0IGFzIEpTT04gZm9yIE1WUDsgdGhlIHBlci1hcHAgY29uZmlncyBhcmUgc2hvcnQpLlxyXG4gKi9cclxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tICdqaW11LWNvcmUnXHJcbmltcG9ydCB0eXBlIHsgQWxsV2lkZ2V0U2V0dGluZ1Byb3BzIH0gZnJvbSAnamltdS1mb3ItYnVpbGRlcidcclxuaW1wb3J0IHsgTWFwV2lkZ2V0U2VsZWN0b3IsIFNldHRpbmdTZWN0aW9uLCBTZXR0aW5nUm93IH0gZnJvbSAnamltdS11aS9hZHZhbmNlZC9zZXR0aW5nLWNvbXBvbmVudHMnXHJcbmltcG9ydCB7IE51bWVyaWNJbnB1dCwgU3dpdGNoLCBUZXh0QXJlYSwgVGV4dElucHV0IH0gZnJvbSAnamltdS11aSdcclxuaW1wb3J0IHR5cGUgeyBJTUNvbmZpZyB9IGZyb20gJy4uL2NvbmZpZydcclxuXHJcbmNvbnN0IHsgdXNlU3RhdGUgfSA9IFJlYWN0XHJcblxyXG5jb25zdCBTZXR0aW5nID0gKHByb3BzOiBBbGxXaWRnZXRTZXR0aW5nUHJvcHM8SU1Db25maWc+KSA9PiB7XHJcbiAgY29uc3QgeyBjb25maWcsIGlkLCBvblNldHRpbmdDaGFuZ2UgfSA9IHByb3BzXHJcbiAgLy8gYWx3YXlzIGFwcGx5IGFnYWluc3QgdGhlIExBVEVTVCBjb25maWcg4oCUIGEgc3RhbGUgcmVuZGVyLXRpbWUgc25hcHNob3QgbGV0IGFcclxuICAvLyBwYXN0ZSBpbnRvIG9uZSBKU09OIGJveCBjbG9iYmVyIGEganVzdC1hcHBsaWVkIHBhc3RlIGluIGFub3RoZXJcclxuICBjb25zdCBjZmdSZWYgPSBSZWFjdC51c2VSZWYoY29uZmlnKVxyXG4gIGNmZ1JlZi5jdXJyZW50ID0gY29uZmlnXHJcbiAgY29uc3QgW3NpdGVKc29uLCBzZXRTaXRlSnNvbl0gPSB1c2VTdGF0ZShKU09OLnN0cmluZ2lmeShjb25maWcuc2l0ZUxheWVycz8uYXNNdXRhYmxlPy4oeyBkZWVwOiB0cnVlIH0pID8/IFtdLCBudWxsLCAxKSlcclxuICBjb25zdCBbcmVjZXB0b3JKc29uLCBzZXRSZWNlcHRvckpzb25dID0gdXNlU3RhdGUoSlNPTi5zdHJpbmdpZnkoY29uZmlnLnJlY2VwdG9yTGF5ZXJzPy5hc011dGFibGU/Lih7IGRlZXA6IHRydWUgfSkgPz8gW10sIG51bGwsIDEpKVxyXG4gIGNvbnN0IFt3aWR0aEpzb24sIHNldFdpZHRoSnNvbl0gPSB1c2VTdGF0ZShKU09OLnN0cmluZ2lmeShjb25maWcud2lkdGhMYXllcj8uYXNNdXRhYmxlPy4oeyBkZWVwOiB0cnVlIH0pID8/IG51bGwsIG51bGwsIDEpKVxyXG4gIGNvbnN0IFtlcXVpcEpzb24sIHNldEVxdWlwSnNvbl0gPSB1c2VTdGF0ZShKU09OLnN0cmluZ2lmeShcclxuICAgIGNvbmZpZy5lcXVpcG1lbnQ/LmFzTXV0YWJsZT8uKHsgZGVlcDogdHJ1ZSB9KSA/P1xyXG4gICAgeyBlbmFibGVkOiB0cnVlLCBlbnRyYWlubWVudE1zOiAwLjM1LCBhbmNob3JTcGFjaW5nRnQ6IDEwMCwgcmVzZXJ2ZVBjdDogMjAgfSwgbnVsbCwgMSkpXHJcbiAgY29uc3QgW2Fzc2V0SnNvbiwgc2V0QXNzZXRKc29uXSA9IHVzZVN0YXRlKEpTT04uc3RyaW5naWZ5KGNvbmZpZy5hc3NldExheWVyPy5hc011dGFibGU/Lih7IGRlZXA6IHRydWUgfSkgPz8gbnVsbCwgbnVsbCwgMSkpXHJcbiAgY29uc3QgW2pzb25FcnIsIHNldEpzb25FcnJdID0gdXNlU3RhdGUoJycpXHJcblxyXG4gIGNvbnN0IHNldCA9IChrZXk6IHN0cmluZywgdmFsdWU6IGFueSkgPT4ge1xyXG4gICAgY29uc3QgbmV4dCA9IGNmZ1JlZi5jdXJyZW50LnNldChrZXksIHZhbHVlKVxyXG4gICAgY2ZnUmVmLmN1cnJlbnQgPSBuZXh0XHJcbiAgICBvblNldHRpbmdDaGFuZ2UoeyBpZCwgY29uZmlnOiBuZXh0IH0pXHJcbiAgfVxyXG5cclxuICBjb25zdCBvbk1hcENoYW5nZSA9ICh1c2VNYXBXaWRnZXRJZHM6IHN0cmluZ1tdKSA9PiB7XHJcbiAgICBvblNldHRpbmdDaGFuZ2UoeyBpZCwgdXNlTWFwV2lkZ2V0SWRzIH0pXHJcbiAgfVxyXG5cclxuICBjb25zdCBhcHBseUpzb24gPSAoa2V5OiBzdHJpbmcsIHRleHQ6IHN0cmluZykgPT4ge1xyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgdiA9IHRleHQudHJpbSgpXHJcbiAgICAgICAgPyBKU09OLnBhcnNlKHRleHQpXHJcbiAgICAgICAgOiAoa2V5ID09PSAnd2lkdGhMYXllcicgfHwga2V5ID09PSAnZXF1aXBtZW50JyB8fCBrZXkgPT09ICdhc3NldExheWVyJyA/IG51bGwgOiBbXSlcclxuICAgICAgc2V0KGtleSwgdilcclxuICAgICAgc2V0SnNvbkVycignJylcclxuICAgICAgcmV0dXJuIHRydWVcclxuICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgc2V0SnNvbkVycihgJHtrZXl9OiAke1N0cmluZyhlKS5zbGljZSgwLCA4MCl9YClcclxuICAgICAgcmV0dXJuIGZhbHNlXHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyBhcHBseSBsaXZlIG9uIGV2ZXJ5IGtleXN0cm9rZSDigJQgdmFsaWQgSlNPTiBzYXZlcyBpbW1lZGlhdGVseSwgaW52YWxpZCBzaG93cyBlcnJvclxyXG4gIGNvbnN0IGxpdmVFZGl0ID0gKGtleTogc3RyaW5nLCBzZXRUZXh0OiAodDogc3RyaW5nKSA9PiB2b2lkKSA9PlxyXG4gICAgKGU6IGFueSkgPT4geyBjb25zdCB0ID0gZS50YXJnZXQudmFsdWU7IHNldFRleHQodCk7IGFwcGx5SnNvbihrZXksIHQpIH1cclxuXHJcbiAgcmV0dXJuIChcclxuICAgIDxkaXYgY2xhc3NOYW1lPVwiamltdS13aWRnZXQtc2V0dGluZ1wiIHN0eWxlPXt7IGZvbnRTaXplOiAxMyB9fT5cclxuICAgICAgPFNldHRpbmdTZWN0aW9uIHRpdGxlPVwiTWFwXCI+XHJcbiAgICAgICAgPFNldHRpbmdSb3c+XHJcbiAgICAgICAgICA8TWFwV2lkZ2V0U2VsZWN0b3IgdXNlTWFwV2lkZ2V0SWRzPXtwcm9wcy51c2VNYXBXaWRnZXRJZHN9IG9uU2VsZWN0PXtvbk1hcENoYW5nZX0gLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcbiAgICAgIDwvU2V0dGluZ1NlY3Rpb24+XHJcblxyXG4gICAgICA8U2V0dGluZ1NlY3Rpb24gdGl0bGU9XCJNb2RlbFwiPlxyXG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiU2FmZXR5IGZhY3RvclwiPlxyXG4gICAgICAgICAgPE51bWVyaWNJbnB1dCBzaXplPVwic21cIiB2YWx1ZT17Y29uZmlnLnNhZmV0eUZhY3Rvcn0gbWluPXsxfSBtYXg9ezN9IHN0ZXA9ezAuMjV9XHJcbiAgICAgICAgICAgIG9uQ2hhbmdlPXsodikgPT4gc2V0KCdzYWZldHlGYWN0b3InLCB2KX0gLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgbGFiZWw9XCJNaW4gc3RyZWFtIG9yZGVyIChzbmFwKVwiPlxyXG4gICAgICAgICAgPE51bWVyaWNJbnB1dCBzaXplPVwic21cIiB2YWx1ZT17Y29uZmlnLm1pblN0cmVhbU9yZGVyfSBtaW49ezF9IG1heD17OH0gc3RlcD17MX1cclxuICAgICAgICAgICAgb25DaGFuZ2U9eyh2KSA9PiBzZXQoJ21pblN0cmVhbU9yZGVyJywgdil9IC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiTWF4IGhvdXJzXCI+XHJcbiAgICAgICAgICA8TnVtZXJpY0lucHV0IHNpemU9XCJzbVwiIHZhbHVlPXtjb25maWcubWF4SG91cnN9IG1pbj17MX0gbWF4PXs3Mn0gc3RlcD17MX1cclxuICAgICAgICAgICAgb25DaGFuZ2U9eyh2KSA9PiBzZXQoJ21heEhvdXJzJywgdil9IC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiTWF4IGRpc3RhbmNlIChrbSlcIj5cclxuICAgICAgICAgIDxOdW1lcmljSW5wdXQgc2l6ZT1cInNtXCIgdmFsdWU9e2NvbmZpZy5tYXhEaXN0YW5jZUttfSBtaW49ezEwfSBtYXg9ezUwMH0gc3RlcD17MTB9XHJcbiAgICAgICAgICAgIG9uQ2hhbmdlPXsodikgPT4gc2V0KCdtYXhEaXN0YW5jZUttJywgdil9IC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiTG9hZCBpbmNpZGVudCBydW4gb24gb3BlblwiPlxyXG4gICAgICAgICAgPFN3aXRjaCBjaGVja2VkPXsoY29uZmlnIGFzIGFueSkuaW5jaWRlbnRBdXRvTG9hZCAhPT0gZmFsc2V9XHJcbiAgICAgICAgICAgIHRpdGxlPVwiV2hlbiB0aGUgbWFwIGNhcnJpZXMgdGhlIGluY2lkZW50IGFkbWluJ3MgdHJhamVjdG9yeSBsYXllciwgb3BlbmluZyB0aGUgd2lkZ2V0IGxpc3RzIHRoYXQgcnVuJ3Mgc2l0ZXMgYW5kIHJlc291cmNlc1wiXHJcbiAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0KCdpbmNpZGVudEF1dG9Mb2FkJywgZS50YXJnZXQuY2hlY2tlZCl9IC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICA8L1NldHRpbmdTZWN0aW9uPlxyXG5cclxuICAgICAgPFNldHRpbmdTZWN0aW9uIHRpdGxlPVwiU2l0ZSBsYXllcnMgKEpTT04pXCI+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgZmxvdz1cIndyYXBcIlxyXG4gICAgICAgICAgbGFiZWw9J1t7XCJ1cmxcIixcIm5hbWVGaWVsZFwiLFwiYnVmZmVyTVwiLFwid2hlcmVcIixcImV4dHJhRmllbGRzXCI6W119XSc+XHJcbiAgICAgICAgICA8VGV4dEFyZWEgc3R5bGU9e3sgbWluSGVpZ2h0OiAxMTAsIGZvbnRGYW1pbHk6ICdtb25vc3BhY2UnIH19IHZhbHVlPXtzaXRlSnNvbn1cclxuICAgICAgICAgICAgb25DaGFuZ2U9e2xpdmVFZGl0KCdzaXRlTGF5ZXJzJywgc2V0U2l0ZUpzb24pfSAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cclxuXHJcbiAgICAgIDxTZXR0aW5nU2VjdGlvbiB0aXRsZT1cIlJlY2VwdG9yIGxheWVycyAoSlNPTilcIj5cclxuICAgICAgICA8U2V0dGluZ1JvdyBmbG93PVwid3JhcFwiIGxhYmVsPVwiV2FybmluZ3Mgd2hlbiB0cmFjZSBwYXNzZXMgd2l0aGluIGJ1ZmZlck1cIj5cclxuICAgICAgICAgIDxUZXh0QXJlYSBzdHlsZT17eyBtaW5IZWlnaHQ6IDkwLCBmb250RmFtaWx5OiAnbW9ub3NwYWNlJyB9fSB2YWx1ZT17cmVjZXB0b3JKc29ufVxyXG4gICAgICAgICAgICBvbkNoYW5nZT17bGl2ZUVkaXQoJ3JlY2VwdG9yTGF5ZXJzJywgc2V0UmVjZXB0b3JKc29uKX0gLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcbiAgICAgIDwvU2V0dGluZ1NlY3Rpb24+XHJcblxyXG4gICAgICA8U2V0dGluZ1NlY3Rpb24gdGl0bGU9XCJXaWR0aCBvdmVycmlkZSBsYXllciAoSlNPTiwgb3B0aW9uYWwpXCI+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgZmxvdz1cIndyYXBcIiBsYWJlbD0ne1widXJsXCIsXCJ3aWR0aEZpZWxkXCIsXCJ3aGVyZVwifSBvciBlbXB0eSc+XHJcbiAgICAgICAgICA8VGV4dEFyZWEgc3R5bGU9e3sgbWluSGVpZ2h0OiA3MCwgZm9udEZhbWlseTogJ21vbm9zcGFjZScgfX0gdmFsdWU9e3dpZHRoSnNvbn1cclxuICAgICAgICAgICAgb25DaGFuZ2U9e2xpdmVFZGl0KCd3aWR0aExheWVyJywgc2V0V2lkdGhKc29uKX0gLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcbiAgICAgIDwvU2V0dGluZ1NlY3Rpb24+XHJcblxyXG4gICAgICA8U2V0dGluZ1NlY3Rpb24gdGl0bGU9XCJFcXVpcG1lbnQgKEpTT04pXCI+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgZmxvdz1cIndyYXBcIlxyXG4gICAgICAgICAgbGFiZWw9J0Jvb20gc2l6aW5nLiBPcHRpb25hbCBcImJvb21MYXllclwiOntcInVybFwiLFwic2l0ZUtleUZpZWxkXCJ9IHVzZXMgZHJhd24gYm9vbSBsaW5lcyAoYWRkIFwiR2xvYmFsSURcIiB0byB0aGUgc2l0ZSBsYXllciBleHRyYUZpZWxkcyB0byBtYXRjaCkuJz5cclxuICAgICAgICAgIDxUZXh0QXJlYSBzdHlsZT17eyBtaW5IZWlnaHQ6IDEwMCwgZm9udEZhbWlseTogJ21vbm9zcGFjZScgfX0gdmFsdWU9e2VxdWlwSnNvbn1cclxuICAgICAgICAgICAgb25DaGFuZ2U9e2xpdmVFZGl0KCdlcXVpcG1lbnQnLCBzZXRFcXVpcEpzb24pfSAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cclxuXHJcbiAgICAgIDxTZXR0aW5nU2VjdGlvbiB0aXRsZT1cIlJlc3BvbnNlIGFzc2V0cyBsYXllciAoSlNPTiwgb3B0aW9uYWwpXCI+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgZmxvdz1cIndyYXBcIlxyXG4gICAgICAgICAgbGFiZWw9J05lYXJlc3QtYXNzZXQgcGFuZWwgYWZ0ZXIgYSBydW4uIHtcInVybFwiLFwibmFtZUZpZWxkXCIsXCJpZEZpZWxkXCIsXCJib29tRnRGaWVsZFwiLFwic2tpbW1lckVkcmNGaWVsZFwiLFwic3RvcmFnZUJibEZpZWxkXCIsXCJzdGF0dXNGaWVsZFwiLFwibG9jYXRpb25GaWVsZFwiLFwid2hlcmVcIixcIm1heFJlc3VsdHNcIn0gb3IgZW1wdHknPlxyXG4gICAgICAgICAgPFRleHRBcmVhIHN0eWxlPXt7IG1pbkhlaWdodDogMTAwLCBmb250RmFtaWx5OiAnbW9ub3NwYWNlJyB9fSB2YWx1ZT17YXNzZXRKc29ufVxyXG4gICAgICAgICAgICBvbkNoYW5nZT17bGl2ZUVkaXQoJ2Fzc2V0TGF5ZXInLCBzZXRBc3NldEpzb24pfSAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cclxuXHJcbiAgICAgIDxTZXR0aW5nU2VjdGlvbiB0aXRsZT1cIkNPUCB3cml0ZS1iYWNrIChvcHRpb25hbClcIj5cclxuICAgICAgICA8U2V0dGluZ1JvdyBmbG93PVwid3JhcFwiIGxhYmVsPVwiUmVzb3VyY2UgTWFuYWdlciAvZXhlYyBVUkwg4oCUIGFkZHMgJysgbGlzdCcgdG8gcmVzb3VyY2Ugcm93cyAobGFuZHMgUGVuZGluZyByZXZpZXcpXCI+XHJcbiAgICAgICAgICA8VGV4dElucHV0IHNpemU9XCJzbVwiIHN0eWxlPXt7IHdpZHRoOiAnMTAwJScgfX0gZGVmYXVsdFZhbHVlPXtjb25maWcucm1FbmRwb2ludCB8fCAnJ31cclxuICAgICAgICAgICAgb25BY2NlcHRWYWx1ZT17KHY6IHN0cmluZykgPT4gc2V0KCdybUVuZHBvaW50Jywgdi50cmltKCkpfSAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgICA8U2V0dGluZ1JvdyBmbG93PVwid3JhcFwiIGxhYmVsPVwiT3BzIERhc2hib2FyZCAvZXhlYyBVUkwg4oCUIGFkZHMgc3RyYXRlZ3kgY2hlY2tib3hlcyArICdTZW5kIHRvIE9wcycgKFBsYW5uZWQgd29yayBhc3NpZ25tZW50cylcIj5cclxuICAgICAgICAgIDxUZXh0SW5wdXQgc2l6ZT1cInNtXCIgc3R5bGU9e3sgd2lkdGg6ICcxMDAlJyB9fSBkZWZhdWx0VmFsdWU9e2NvbmZpZy5vcHNFbmRwb2ludCB8fCAnJ31cclxuICAgICAgICAgICAgb25BY2NlcHRWYWx1ZT17KHY6IHN0cmluZykgPT4gc2V0KCdvcHNFbmRwb2ludCcsIHYudHJpbSgpKX0gLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcbiAgICAgIDwvU2V0dGluZ1NlY3Rpb24+XHJcblxyXG4gICAgICA8U2V0dGluZ1NlY3Rpb24gdGl0bGU9XCJDT1Agd3JpdGUtYmFjayAob3B0aW9uYWwpXCI+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgZmxvdz1cIndyYXBcIiBsYWJlbD1cIlJlc291cmNlIE1hbmFnZXIgL2V4ZWMgVVJMIOKAlCBhZGRzICcrIGxpc3QnIHRvIHJlc291cmNlIHJvd3MgKGxhbmRzIFBlbmRpbmcgcmV2aWV3KVwiPlxyXG4gICAgICAgICAgPFRleHRJbnB1dCBzaXplPVwic21cIiBzdHlsZT17eyB3aWR0aDogJzEwMCUnIH19IGRlZmF1bHRWYWx1ZT17Y29uZmlnLnJtRW5kcG9pbnQgfHwgJyd9XHJcbiAgICAgICAgICAgIG9uQWNjZXB0VmFsdWU9eyh2OiBzdHJpbmcpID0+IHNldCgncm1FbmRwb2ludCcsIHYudHJpbSgpKX0gLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgZmxvdz1cIndyYXBcIiBsYWJlbD1cIk9wcyBEYXNoYm9hcmQgL2V4ZWMgVVJMIOKAlCBhZGRzIHN0cmF0ZWd5IGNoZWNrYm94ZXMgKyAnU2VuZCB0byBPcHMnIChQbGFubmVkIHdvcmsgYXNzaWdubWVudHMpXCI+XHJcbiAgICAgICAgICA8VGV4dElucHV0IHNpemU9XCJzbVwiIHN0eWxlPXt7IHdpZHRoOiAnMTAwJScgfX0gZGVmYXVsdFZhbHVlPXtjb25maWcub3BzRW5kcG9pbnQgfHwgJyd9XHJcbiAgICAgICAgICAgIG9uQWNjZXB0VmFsdWU9eyh2OiBzdHJpbmcpID0+IHNldCgnb3BzRW5kcG9pbnQnLCB2LnRyaW0oKSl9IC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICA8L1NldHRpbmdTZWN0aW9uPlxyXG5cclxuICAgICAgPFNldHRpbmdTZWN0aW9uIHRpdGxlPVwiQ09QIHdyaXRlLWJhY2sgKG9wdGlvbmFsKVwiPlxyXG4gICAgICAgIDxTZXR0aW5nUm93IGZsb3c9XCJ3cmFwXCIgbGFiZWw9XCJSZXNvdXJjZSBNYW5hZ2VyIC9leGVjIFVSTCDigJQgYWRkcyAnKyBsaXN0JyB0byByZXNvdXJjZSByb3dzIChsYW5kcyBQZW5kaW5nIHJldmlldylcIj5cclxuICAgICAgICAgIDxUZXh0SW5wdXQgc2l6ZT1cInNtXCIgc3R5bGU9e3sgd2lkdGg6ICcxMDAlJyB9fSBkZWZhdWx0VmFsdWU9e2NvbmZpZy5ybUVuZHBvaW50IHx8ICcnfVxyXG4gICAgICAgICAgICBvbkFjY2VwdFZhbHVlPXsodjogc3RyaW5nKSA9PiBzZXQoJ3JtRW5kcG9pbnQnLCB2LnRyaW0oKSl9IC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICAgIDxTZXR0aW5nUm93IGZsb3c9XCJ3cmFwXCIgbGFiZWw9XCJPcHMgRGFzaGJvYXJkIC9leGVjIFVSTCDigJQgYWRkcyBzdHJhdGVneSBjaGVja2JveGVzICsgJ1NlbmQgdG8gT3BzJyAoUGxhbm5lZCB3b3JrIGFzc2lnbm1lbnRzKVwiPlxyXG4gICAgICAgICAgPFRleHRJbnB1dCBzaXplPVwic21cIiBzdHlsZT17eyB3aWR0aDogJzEwMCUnIH19IGRlZmF1bHRWYWx1ZT17Y29uZmlnLm9wc0VuZHBvaW50IHx8ICcnfVxyXG4gICAgICAgICAgICBvbkFjY2VwdFZhbHVlPXsodjogc3RyaW5nKSA9PiBzZXQoJ29wc0VuZHBvaW50Jywgdi50cmltKCkpfSAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cclxuXHJcbiAgICAgIDxkaXYgc3R5bGU9e3sgcGFkZGluZzogNiwgY29sb3I6IGpzb25FcnIgPyAnI2IwMCcgOiAnIzJhNycsIGZvbnRTaXplOiAxMiB9fT5cclxuICAgICAgICB7anNvbkVyciB8fCAnQ29uZmlnIE9LIOKAlCBhcHBsaWVkLid9XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgPC9kaXY+XHJcbiAgKVxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBTZXR0aW5nXHJcblxuIGV4cG9ydCBmdW5jdGlvbiBfX3NldF93ZWJwYWNrX3B1YmxpY19wYXRoX18odXJsKSB7IF9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gdXJsIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=