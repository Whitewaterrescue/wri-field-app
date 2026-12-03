System.register(["jimu-core/emotion","jimu-core","widgets/shared-code/map-view","widgets/shared-code/panel-theme","widgets/shared-code/wri-writeback","esri/layers/GraphicsLayer","esri/layers/FeatureLayer","esri/Graphic","esri/geometry/Point","esri/geometry/geometryEngine","esri/rest/route","esri/rest/support/RouteParameters","esri/rest/support/FeatureSet"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__ = {};
	var __WEBPACK_EXTERNAL_MODULE_widgets_shared_code_panel_theme__ = {};
	var __WEBPACK_EXTERNAL_MODULE_widgets_shared_code_wri_writeback__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_Graphic__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_geometryEngine__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_rest_route__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_rest_support_RouteParameters__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_rest_support_FeatureSet__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_panel_theme__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_wri_writeback__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_Graphic__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_geometryEngine__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_rest_route__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_rest_support_RouteParameters__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_rest_support_FeatureSet__, "__esModule", { value: true });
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
				__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_panel_theme__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_panel_theme__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_wri_writeback__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_wri_writeback__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_Graphic__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_Graphic__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_geometryEngine__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_geometryEngine__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_rest_route__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_rest_route__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_rest_support_RouteParameters__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_rest_support_RouteParameters__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_rest_support_FeatureSet__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_rest_support_FeatureSet__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "esri/Graphic"
/*!*******************************!*\
  !*** external "esri/Graphic" ***!
  \*******************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_Graphic__;

/***/ },

/***/ "esri/geometry/Point"
/*!**************************************!*\
  !*** external "esri/geometry/Point" ***!
  \**************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__;

/***/ },

/***/ "esri/geometry/geometryEngine"
/*!***********************************************!*\
  !*** external "esri/geometry/geometryEngine" ***!
  \***********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_geometryEngine__;

/***/ },

/***/ "esri/layers/FeatureLayer"
/*!*******************************************!*\
  !*** external "esri/layers/FeatureLayer" ***!
  \*******************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__;

/***/ },

/***/ "esri/layers/GraphicsLayer"
/*!********************************************!*\
  !*** external "esri/layers/GraphicsLayer" ***!
  \********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__;

/***/ },

/***/ "esri/rest/route"
/*!**********************************!*\
  !*** external "esri/rest/route" ***!
  \**********************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_rest_route__;

/***/ },

/***/ "esri/rest/support/FeatureSet"
/*!***********************************************!*\
  !*** external "esri/rest/support/FeatureSet" ***!
  \***********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_rest_support_FeatureSet__;

/***/ },

/***/ "esri/rest/support/RouteParameters"
/*!****************************************************!*\
  !*** external "esri/rest/support/RouteParameters" ***!
  \****************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_rest_support_RouteParameters__;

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

/***/ },

/***/ "widgets/shared-code/map-view"
/*!***********************************************!*\
  !*** external "widgets/shared-code/map-view" ***!
  \***********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__;

/***/ },

/***/ "widgets/shared-code/panel-theme"
/*!**************************************************!*\
  !*** external "widgets/shared-code/panel-theme" ***!
  \**************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_widgets_shared_code_panel_theme__;

/***/ },

/***/ "widgets/shared-code/wri-writeback"
/*!****************************************************!*\
  !*** external "widgets/shared-code/wri-writeback" ***!
  \****************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_widgets_shared_code_wri_writeback__;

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
/*!****************************************************************************!*\
  !*** ./your-extensions/widgets/wri-resource-search/src/runtime/widget.tsx ***!
  \****************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var widgets_shared_code_map_view__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! widgets/shared-code/map-view */ "widgets/shared-code/map-view");
/* harmony import */ var widgets_shared_code_panel_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! widgets/shared-code/panel-theme */ "widgets/shared-code/panel-theme");
/* harmony import */ var widgets_shared_code_wri_writeback__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! widgets/shared-code/wri-writeback */ "widgets/shared-code/wri-writeback");
/* harmony import */ var esri_layers_GraphicsLayer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! esri/layers/GraphicsLayer */ "esri/layers/GraphicsLayer");
/* harmony import */ var esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! esri/layers/FeatureLayer */ "esri/layers/FeatureLayer");
/* harmony import */ var esri_Graphic__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! esri/Graphic */ "esri/Graphic");
/* harmony import */ var esri_geometry_Point__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! esri/geometry/Point */ "esri/geometry/Point");
/* harmony import */ var esri_geometry_geometryEngine__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! esri/geometry/geometryEngine */ "esri/geometry/geometryEngine");
/* harmony import */ var esri_rest_route__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! esri/rest/route */ "esri/rest/route");
/* harmony import */ var esri_rest_support_RouteParameters__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! esri/rest/support/RouteParameters */ "esri/rest/support/RouteParameters");
/* harmony import */ var esri_rest_support_FeatureSet__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! esri/rest/support/FeatureSet */ "esri/rest/support/FeatureSet");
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
 * Resource Search widget — runtime.
 *
 * Answers the mobilization question the old Asset Search couldn't: "who has
 * 1,500 ft of boom within 100 miles of here, and how long until it arrives?"
 *
 * Set an origin by clicking the map, set a radius (drawn as a geodesic circle),
 * then narrow by resource kind, type code, whole trailers, or free text. The
 * radius filter runs server-side in AGOL — the WRRL layer holds ~11.8k points,
 * so pulling them to the browser is not an option.
 *
 * Picking a result solves a real road route and reports the drive at a fixed
 * towing speed (35 mph by default) rather than the routing service's own
 * free-flow estimate — responders are towing trailers, not driving cars.
 * Everything is ephemeral: Clear (or unmount) removes all graphics.
 */












const { useState, useRef, useCallback, useEffect } = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React;
const DEFAULT_ROUTE_URL = 'https://route-api.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World';
// WRI 2025 brand (see .claude/skills/wri-stack/references/brand-style.md).
// Rapids Gray panel, Mayday Crimson accent, no blue. `dim` is the muted floor
// that still passes AA on Rapids Gray — #777/#888 do not.
const WRI = {
    surface: '#3A3C3C',
    surfaceAlt: '#2e3030',
    input: '#242626',
    accent: '#EC2329',
    text: '#e9eaea',
    dim: '#b8bcbc',
    faint: '#9fa3a3',
    border: '#55595a',
    rule: '#4a4d4d',
    warnBg: '#4a3a12',
    warnBorder: '#B8791B',
    warnText: '#f0e2c0',
    ok: '#7bd88f',
};
const FIELD_DEFAULTS = {
    orgField: 'org_code',
    idField: 'wrrl_id',
    groupField: 'wrrl_group_id',
    isParentField: 'is_parent',
    childCountField: 'child_count',
    kindField: 'resource_kind',
    kindTypeField: 'resource_kindtype',
    nameField: 'identification',
    specField: 'specification',
    boomFtField: 'boom_ft',
    storageBblField: 'storage_bbl',
    recoveryBblField: 'recovery_bbl',
    peopleField: 'people',
    cityField: 'city',
    stateField: 'state',
    addressField: 'address',
    contactNameField: 'contact_name',
    contactPhoneField: 'contact_phone',
    locSourceField: 'loc_source',
};
const fld = (cfg, key) => (cfg === null || cfg === void 0 ? void 0 : cfg[key]) || FIELD_DEFAULTS[key];
const R_EARTH_MI = 3958.8; // matches bnsf-asset-readiness/webapp distMi()
function haversineMi(aLat, aLon, bLat, bLon) {
    const rad = Math.PI / 180;
    const dLat = (bLat - aLat) * rad;
    const dLon = (bLon - aLon) * rad;
    const s = Math.pow(Math.sin(dLat / 2), 2) +
        Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.pow(Math.sin(dLon / 2), 2);
    return 2 * R_EARTH_MI * Math.asin(Math.sqrt(s));
}
const fmtHrs = (min) => {
    if (!isFinite(min))
        return '—';
    const h = Math.floor(min / 60);
    const m = Math.round(min % 60);
    return h ? `${h} h ${m} m` : `${m} m`;
};
/** SQL string literal — WRRL free text is full of apostrophes (O'Brien Boom). */
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const Widget = (props) => {
    var _a, _b;
    const cfg = props.config;
    // MUST be memoized. `asMutable({deep:true})` mints a NEW object every render;
    // when that object was a dependency of the facet effect below, the effect
    // re-ran on every render, and its setFacets() caused the next render — an
    // infinite render->fetch->render loop that fired ~24 AGOL queries a second
    // and leaked a FeatureLayer per pass. Measured live: 1,447 requests in 60s
    // while completely idle. Key everything off the config's own identity.
    const layerCfg = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useMemo(() => { var _a, _b, _c; return ((_c = (_b = (_a = cfg.resourceLayer) === null || _a === void 0 ? void 0 : _a.asMutable) === null || _b === void 0 ? void 0 : _b.call(_a, { deep: true })) !== null && _c !== void 0 ? _c : cfg.resourceLayer); }, [cfg.resourceLayer]);
    const speedMph = (_a = cfg.speedMph) !== null && _a !== void 0 ? _a : 35;
    const presets = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useMemo(() => { var _a, _b, _c, _d; return ((_d = (_c = (_b = (_a = cfg.radiusPresets) === null || _a === void 0 ? void 0 : _a.asMutable) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : cfg.radiusPresets) !== null && _d !== void 0 ? _d : [25, 50, 100, 250]); }, [cfg.radiusPresets]);
    // shared map binding; a view change detaches any armed origin click
    const { jmv, binding: mapBinding, warning: mapWarning } = (0,widgets_shared_code_map_view__WEBPACK_IMPORTED_MODULE_2__.useMapView)(props, {
        onChange: () => disarm('Map changed — set the search origin again.'),
    });
    const [arming, setArming] = useState(false);
    const [busy, setBusy] = useState(false);
    const [origin, setOrigin] = useState(null);
    const [radiusMi, setRadiusMi] = useState((_b = cfg.defaultRadiusMi) !== null && _b !== void 0 ? _b : 100);
    const [text, setText] = useState('');
    const [kind, setKind] = useState('');
    const [kindType, setKindType] = useState('');
    const [trailersOnly, setTrailersOnly] = useState(false);
    const [rows, setRows] = useState(null);
    const [status, setStatus] = useState('Set a search origin, then search.');
    const [facets, setFacets] = useState({ kinds: [], kindTypes: [] });
    const [expanded, setExpanded] = useState(null);
    const [children, setChildren] = useState({});
    const [routes, setRoutes] = useState({});
    const [showAll, setShowAll] = useState(false);
    // COP → RM write-back (only when this app sets rmEndpoint)
    const rmEndpoint = String(cfg.rmEndpoint || '').trim();
    const [listState, setListState] = useState({});
    const [listTarget, setListTarget] = useState('');
    const layerRef = useRef(null);
    const clickHandleRef = useRef(null);
    const armingRef = useRef(false); // mirrors `arming` for code that runs outside React (close, unmount)
    const runRef = useRef(0); // guards against a stale search painting over a newer one
    const gfx = (view) => {
        if (!layerRef.current) {
            layerRef.current = new esri_layers_GraphicsLayer__WEBPACK_IMPORTED_MODULE_5__["default"]({ title: 'Resource search (ephemeral)', listMode: 'hide' });
            view.map.add(layerRef.current);
        }
        return layerRef.current;
    };
    // One FeatureLayer per URL for the widget's lifetime. It used to be a fresh
    // `new FeatureLayer(...)` on every call — each one loading and retaining
    // service metadata for an 11.8k-point layer, none of them destroyed.
    const flRef = useRef(null);
    const url = layerCfg === null || layerCfg === void 0 ? void 0 : layerCfg.url;
    const featureLayer = useCallback(() => {
        var _a, _b, _c;
        if (!url)
            return null;
        if (((_a = flRef.current) === null || _a === void 0 ? void 0 : _a.url) !== url) {
            try {
                (_c = (_b = flRef.current) === null || _b === void 0 ? void 0 : _b.layer) === null || _c === void 0 ? void 0 : _c.destroy();
            }
            catch (e) { }
            flRef.current = { url, layer: new esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_6__["default"]({ url }) };
        }
        return flRef.current.layer;
    }, [url]);
    // ---- facets: distinct kinds / type codes, fetched ONCE per layer url ----
    const whereCfg = (layerCfg === null || layerCfg === void 0 ? void 0 : layerCfg.where) || '1=1';
    const kindF = fld(layerCfg, 'kindField');
    const kindTypeF = fld(layerCfg, 'kindTypeField');
    useEffect(() => {
        const fl = featureLayer();
        if (!fl)
            return;
        let dead = false;
        const distinct = (field) => __awaiter(void 0, void 0, void 0, function* () {
            const qy = fl.createQuery();
            qy.where = whereCfg;
            qy.outFields = [field];
            qy.returnDistinctValues = true;
            qy.returnGeometry = false;
            qy.orderByFields = [field];
            const fs = yield fl.queryFeatures(qy);
            return fs.features.map((f) => f.attributes[field]).filter((v) => v != null && String(v).trim());
        });
        Promise.all([distinct(kindF), distinct(kindTypeF)])
            .then(([kinds, kindTypes]) => {
            if (dead)
                return;
            // only set state when the values actually changed, so a stray re-render
            // can never restart the cycle
            setFacets((prev) => (prev.kinds.join('') === kinds.join('') &&
                prev.kindTypes.join('') === kindTypes.join(''))
                ? prev
                : { kinds, kindTypes });
        })
            .catch(() => { });
        return () => { dead = true; };
        // keyed on primitives only — never on an object identity
    }, [featureLayer, whereCfg, kindF, kindTypeF]);
    // ---- drawing ----
    /** Remove every graphic carrying the given attribute tag (isOrigin / isResult / isRoute). */
    const dropTagged = (g, tag) => {
        g.removeMany(g.graphics.filter((x) => { var _a; return !!((_a = x.attributes) === null || _a === void 0 ? void 0 : _a[tag]); }).toArray());
    };
    // Each kind of graphic is tagged and replaced independently, so a radius
    // change redraws the circle without wiping the results or a solved route,
    // and a new search replaces the markers without touching the origin.
    const drawOrigin = (view, lat, lon, mi) => {
        const g = gfx(view);
        dropTagged(g, 'isOrigin');
        const pt = new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_8__["default"]({ latitude: lat, longitude: lon });
        // the radius the user is actually searching, drawn so it can be argued with
        const circle = (0,esri_geometry_geometryEngine__WEBPACK_IMPORTED_MODULE_9__.geodesicBuffer)(pt, mi, 'miles');
        let at = 0;
        if (circle) {
            // inserted at the bottom so markers and the route stay on top of the fill
            g.graphics.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_7__["default"]({
                geometry: circle,
                symbol: {
                    type: 'simple-fill',
                    color: [236, 35, 41, 0.07],
                    outline: { color: [236, 35, 41, 0.85], width: 1.5, style: 'dash' },
                },
                attributes: { isOrigin: true },
            }), at++);
        }
        g.graphics.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_7__["default"]({
            geometry: pt,
            symbol: {
                type: 'simple-marker', style: 'x', size: 14,
                outline: { color: [236, 35, 41], width: 2.5 },
            },
            attributes: { isOrigin: true, title: 'Search origin' },
            popupTemplate: { title: 'Search origin', content: `${lat.toFixed(5)}, ${lon.toFixed(5)} · ${mi} mi radius` },
        }), at);
    };
    const drawResults = (view, list) => {
        const g = gfx(view);
        dropTagged(g, 'isResult');
        list.forEach((r) => {
            g.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_7__["default"]({
                geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_8__["default"]({ latitude: r.lat, longitude: r.lon }),
                symbol: {
                    type: 'simple-marker', style: 'circle', size: 8,
                    color: r.isParent ? [58, 60, 60, 230] : [0, 121, 193, 200],
                    outline: { color: [255, 255, 255], width: 1 },
                },
                attributes: { isResult: true },
                popupTemplate: {
                    title: r.name || r.wrrlId,
                    content: `<b>${r.org}</b> · ${r.kind}${r.kindType ? ` (${r.kindType})` : ''}<br>` +
                        (r.spec ? `${r.spec}<br>` : '') +
                        `${r.distMi.toFixed(1)} mi straight-line<br>` +
                        `${[r.address, r.city, r.state].filter(Boolean).join(', ')}<br>` +
                        (r.contactName ? `Contact: ${r.contactName} ${r.contactPhone || ''}` : ''),
                },
            }));
        });
    };
    /**
     * Detach the origin-click handler. `why` is shown as the status only if we
     * were actually armed, so calling this defensively is free. Works entirely
     * through refs so the panel-close and unmount paths can use it too.
     */
    const disarm = useCallback((why) => {
        if (clickHandleRef.current) {
            clickHandleRef.current.remove();
            clickHandleRef.current = null;
        }
        if (armingRef.current) {
            armingRef.current = false;
            setArming(false);
            if (why)
                setStatus(why);
        }
    }, []);
    const clearAll = () => {
        disarm();
        if (layerRef.current)
            layerRef.current.removeAll();
        setOrigin(null);
        setRows(null);
        setRoutes({});
        setChildren({});
        setExpanded(null);
        setListState({});
        setStatus('Cleared. Set a search origin to start again.');
    };
    useEffect(() => { (0,widgets_shared_code_panel_theme__WEBPACK_IMPORTED_MODULE_3__.applyPanelHeaderTheme)(); }, []);
    useEffect(() => () => {
        var _a, _b;
        disarm();
        // Layer.destroy() also removes it from its parent map
        if (layerRef.current) {
            try {
                layerRef.current.destroy();
            }
            catch (e) { }
        }
        layerRef.current = null;
        try {
            (_b = (_a = flRef.current) === null || _a === void 0 ? void 0 : _a.layer) === null || _b === void 0 ? void 0 : _b.destroy();
        }
        catch (e) { }
        flRef.current = null;
    }, [disarm]);
    // Closing the panel does NOT unmount this widget: the Widget Controller
    // renders hosted widgets with keepMount:true, so a close only flips
    // props.state to CLOSED (the presentation-mode widget learned this the hard
    // way). Left alone, an armed origin click would survive the close and eat
    // the user's next map click. props.state is undefined outside a controller
    // — treat that as open.
    useEffect(() => {
        const st = props.state;
        if (st !== jimu_core__WEBPACK_IMPORTED_MODULE_1__.WidgetState.Closed && st !== jimu_core__WEBPACK_IMPORTED_MODULE_1__.WidgetState.Hidden)
            return;
        disarm(origin
            ? `Origin ${origin.lat.toFixed(4)}, ${origin.lon.toFixed(4)} · ${radiusMi} mi. Search when ready.`
            : 'Set a search origin, then search.');
    }, [props.state, disarm, origin, radiusMi]);
    // ---- origin ----
    const armClick = useCallback(() => {
        if (!jmv || arming)
            return;
        armingRef.current = true;
        setArming(true);
        setStatus('Click the search origin on the map…');
        clickHandleRef.current = jmv.view.on('click', (evt) => {
            var _a;
            (_a = clickHandleRef.current) === null || _a === void 0 ? void 0 : _a.remove();
            clickHandleRef.current = null;
            armingRef.current = false;
            setArming(false);
            const lat = evt.mapPoint.latitude, lon = evt.mapPoint.longitude;
            const view = jmv.view;
            setOrigin({ lat, lon });
            setRows(null);
            setRoutes({});
            setChildren({});
            setExpanded(null);
            gfx(view).removeAll(); // a new origin invalidates old markers and routes
            drawOrigin(view, lat, lon, radiusMi);
            setStatus(`Origin ${lat.toFixed(4)}, ${lon.toFixed(4)} · ${radiusMi} mi. Search when ready.`);
        });
    }, [jmv, arming, radiusMi]);
    // redraw the circle whenever the radius changes so it always matches the number
    useEffect(() => {
        if (origin && jmv) {
            drawOrigin(jmv.view, origin.lat, origin.lon, radiusMi);
            if (rows)
                drawResults(jmv.view, rows);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [radiusMi]);
    // ---- search ----
    const buildWhere = () => {
        const parts = [layerCfg.where || '1=1'];
        if (kind)
            parts.push(`${fld(layerCfg, 'kindField')} = ${q(kind)}`);
        if (kindType)
            parts.push(`${fld(layerCfg, 'kindTypeField')} = ${q(kindType)}`);
        if (trailersOnly) {
            parts.push(`${fld(layerCfg, 'isParentField')} = 1`);
            parts.push(`${fld(layerCfg, 'kindField')} = ${q(layerCfg.trailerKind || 'Trailer')}`);
        }
        const t = text.trim();
        if (t) {
            const like = q(`%${t}%`);
            parts.push('(' + [
                fld(layerCfg, 'nameField'), fld(layerCfg, 'specField'),
                fld(layerCfg, 'kindField'), fld(layerCfg, 'kindTypeField'),
                fld(layerCfg, 'orgField'), fld(layerCfg, 'idField'),
            ].map((f) => `UPPER(${f}) LIKE UPPER(${like})`).join(' OR ') + ')');
        }
        return parts.join(' AND ');
    };
    const toRow = (f, o) => {
        var _a, _b, _c, _d, _e, _f;
        const a = f.attributes;
        const g = f.geometry;
        const lat = (_a = g === null || g === void 0 ? void 0 : g.latitude) !== null && _a !== void 0 ? _a : 0, lon = (_b = g === null || g === void 0 ? void 0 : g.longitude) !== null && _b !== void 0 ? _b : 0;
        return {
            // objectIdField is not in outFields; getObjectId() reads it off the
            // returned feature's layer, the attribute scan is the fallback
            oid: (_d = (_c = f.getObjectId) === null || _c === void 0 ? void 0 : _c.call(f)) !== null && _d !== void 0 ? _d : a[Object.keys(a).find((k) => k.toLowerCase() === 'objectid') || 'objectid'],
            org: a[fld(layerCfg, 'orgField')] || '',
            wrrlId: String((_e = a[fld(layerCfg, 'idField')]) !== null && _e !== void 0 ? _e : ''),
            groupId: String((_f = a[fld(layerCfg, 'groupField')]) !== null && _f !== void 0 ? _f : ''),
            isParent: !!a[fld(layerCfg, 'isParentField')],
            childCount: a[fld(layerCfg, 'childCountField')] || 0,
            kind: a[fld(layerCfg, 'kindField')] || '',
            kindType: a[fld(layerCfg, 'kindTypeField')] || '',
            name: a[fld(layerCfg, 'nameField')] || '',
            spec: a[fld(layerCfg, 'specField')] || '',
            boomFt: a[fld(layerCfg, 'boomFtField')] || 0,
            storageBbl: a[fld(layerCfg, 'storageBblField')] || 0,
            recoveryBbl: a[fld(layerCfg, 'recoveryBblField')] || 0,
            people: a[fld(layerCfg, 'peopleField')] || 0,
            city: a[fld(layerCfg, 'cityField')] || '',
            state: a[fld(layerCfg, 'stateField')] || '',
            address: a[fld(layerCfg, 'addressField')] || '',
            contactName: a[fld(layerCfg, 'contactNameField')] || '',
            contactPhone: a[fld(layerCfg, 'contactPhoneField')] || '',
            locSource: a[fld(layerCfg, 'locSourceField')] || '',
            lat, lon,
            distMi: haversineMi(o.lat, o.lon, lat, lon),
        };
    };
    const outFields = () => Array.from(new Set(Object.keys(FIELD_DEFAULTS)
        .map((k) => fld(layerCfg, k)).filter(Boolean)));
    const search = () => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b;
        if (!origin || !jmv)
            return;
        const fl = featureLayer();
        if (!fl) {
            setStatus('No resource layer configured — set it in the widget settings.');
            return;
        }
        const run = ++runRef.current;
        setBusy(true);
        setStatus('Searching…');
        setExpanded(null);
        setChildren({});
        setRoutes({});
        setShowAll(false);
        try {
            const qy = fl.createQuery();
            qy.where = buildWhere();
            qy.outFields = outFields();
            qy.returnGeometry = true;
            qy.outSpatialReference = { wkid: 4326 };
            qy.geometry = new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_8__["default"]({ latitude: origin.lat, longitude: origin.lon });
            qy.distance = radiusMi;
            qy.units = 'miles';
            qy.spatialRelationship = 'intersects';
            qy.num = (_a = cfg.maxResults) !== null && _a !== void 0 ? _a : 200;
            const fs = yield fl.queryFeatures(qy);
            if (run !== runRef.current)
                return; // a newer search already ran
            const list = fs.features
                .filter((f) => f.geometry)
                .map((f) => toRow(f, origin))
                .sort((a, b) => a.distMi - b.distMi);
            setRows(list);
            // routes state was reset above; the drawn line from the last search has to go too
            dropTagged(gfx(jmv.view), 'isRoute');
            drawResults(jmv.view, list);
            const capped = list.length >= ((_b = cfg.maxResults) !== null && _b !== void 0 ? _b : 200);
            setStatus(`${list.length}${capped ? '+' : ''} resource(s) within ${radiusMi} mi`);
        }
        catch (e) {
            if (run !== runRef.current)
                return;
            setRows([]);
            setStatus(`Search failed: ${String(e).slice(0, 120)}`);
        }
        finally {
            if (run === runRef.current)
                setBusy(false);
        }
    });
    // ---- trailer contents ----
    const toggleChildren = (r) => __awaiter(void 0, void 0, void 0, function* () {
        const key = r.wrrlId;
        if (expanded === key) {
            setExpanded(null);
            return;
        }
        setExpanded(key);
        if (children[key])
            return;
        const fl = featureLayer();
        if (!fl)
            return;
        try {
            const qy = fl.createQuery();
            qy.where = `${fld(layerCfg, 'groupField')} = ${q(r.wrrlId)} AND ${fld(layerCfg, 'idField')} <> ${q(r.wrrlId)}`;
            qy.outFields = outFields();
            qy.returnGeometry = true;
            qy.outSpatialReference = { wkid: 4326 };
            qy.num = 500;
            const fs = yield fl.queryFeatures(qy);
            setChildren((c) => (Object.assign(Object.assign({}, c), { [key]: fs.features.map((f) => toRow(f, origin)) })));
        }
        catch (e) {
            setChildren((c) => (Object.assign(Object.assign({}, c), { [key]: [] })));
        }
    });
    // ---- COP → Resource Manager ----
    // Show which incident an add will land on, once there are results to add.
    const hasRows = !!(rows === null || rows === void 0 ? void 0 : rows.length);
    useEffect(() => {
        if (!rmEndpoint || !hasRows)
            return;
        let live = true;
        (0,widgets_shared_code_wri_writeback__WEBPACK_IMPORTED_MODULE_4__.incidentContext)(rmEndpoint).then((r) => {
            if (!live)
                return;
            setListTarget(!r.ok ? '' : (r.incidentName || r.incidentId || 'NO ACTIVE INCIDENT'));
        });
        return () => { live = false; };
    }, [rmEndpoint, hasRows]);
    const addToList = (r) => __awaiter(void 0, void 0, void 0, function* () {
        const key = r.wrrlId + ':' + r.oid;
        if (!rmEndpoint || listState[key] === 'sending' || listState[key] === 'added')
            return;
        setListState((m) => (Object.assign(Object.assign({}, m), { [key]: 'sending' })));
        const res = yield (0,widgets_shared_code_wri_writeback__WEBPACK_IMPORTED_MODULE_4__.addResources)(rmEndpoint, [{
                key, wrrlId: r.wrrlId, ident: r.name, org: r.org, kind: r.kind, kindType: r.kindType,
                spec: r.spec, boomFt: r.boomFt, storageBbl: r.storageBbl, recoveryBbl: r.recoveryBbl,
                people: r.people, lat: r.lat, lon: r.lon, distMi: r.distMi, origin: 'cop-search',
            }]);
        const one = res.ok ? (res.results || []).find((x) => x.key === key) : null;
        setListState((m) => (Object.assign(Object.assign({}, m), { [key]: (one === null || one === void 0 ? void 0 : one.status) || 'error' })));
        if (res.ok && res.incidentName)
            setListTarget(res.incidentName);
        setStatus(`${r.name || 'WRRL ' + r.wrrlId}: ${(one === null || one === void 0 ? void 0 : one.status) === 'error' ? '✗ ' + one.message : (0,widgets_shared_code_wri_writeback__WEBPACK_IMPORTED_MODULE_4__.summarize)(res, 'resource')}`);
    });
    const listLabel = (k) => ({
        sending: 'Adding…',
        added: '✓ On list (pending review)',
        duplicate: '✓ Already on list',
        error: '✗ Retry add',
    }[listState[k]] || '+ Resource list');
    // ---- routing ----
    const routeTo = (r) => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b, _c, _d, _e, _f, _g;
        if (!origin || !jmv)
            return;
        const key = r.wrrlId + ':' + r.oid;
        setRoutes((s) => (Object.assign(Object.assign({}, s), { [key]: { roadMi: 0, minutes: 0, estimated: false, note: 'solving…' } })));
        const straight = haversineMi(origin.lat, origin.lon, r.lat, r.lon);
        const fallback = (why) => {
            var _a;
            const mi = straight * ((_a = cfg.detourFactor) !== null && _a !== void 0 ? _a : 1.3);
            setRoutes((s) => (Object.assign(Object.assign({}, s), { [key]: { roadMi: mi, minutes: (mi / speedMph) * 60, estimated: true, note: why } })));
        };
        try {
            const stops = new esri_rest_support_FeatureSet__WEBPACK_IMPORTED_MODULE_12__["default"]({
                features: [
                    new esri_Graphic__WEBPACK_IMPORTED_MODULE_7__["default"]({ geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_8__["default"]({ latitude: origin.lat, longitude: origin.lon }) }),
                    new esri_Graphic__WEBPACK_IMPORTED_MODULE_7__["default"]({ geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_8__["default"]({ latitude: r.lat, longitude: r.lon }) }),
                ],
            });
            const params = new esri_rest_support_RouteParameters__WEBPACK_IMPORTED_MODULE_11__["default"]({
                stops,
                outSpatialReference: { wkid: 4326 },
                returnDirections: false,
                returnRoutes: true,
            });
            const res = yield esri_rest_route__WEBPACK_IMPORTED_MODULE_10__.solve(cfg.routeUrl || DEFAULT_ROUTE_URL, params);
            const rr = (_b = (_a = res === null || res === void 0 ? void 0 : res.routeResults) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.route;
            if (!rr) {
                fallback('no route returned');
                return;
            }
            // Esri reports its own free-flow drive time; we deliberately ignore it and
            // re-time the ROAD distance at the towing speed the config asks for.
            const meters = (_d = (_c = rr.attributes) === null || _c === void 0 ? void 0 : _c.Total_Meters) !== null && _d !== void 0 ? _d : (_e = rr.attributes) === null || _e === void 0 ? void 0 : _e.Total_Length;
            const km = (_f = rr.attributes) === null || _f === void 0 ? void 0 : _f.Total_Kilometers;
            const roadMi = meters != null ? meters / 1609.344
                : km != null ? km * 0.621371
                    : straight * ((_g = cfg.detourFactor) !== null && _g !== void 0 ? _g : 1.3);
            setRoutes((s) => (Object.assign(Object.assign({}, s), { [key]: { roadMi, minutes: (roadMi / speedMph) * 60, estimated: false } })));
            if (rr.geometry) {
                const g = gfx(jmv.view);
                dropTagged(g, 'isRoute');
                g.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_7__["default"]({
                    geometry: rr.geometry,
                    attributes: { isRoute: true },
                    symbol: { type: 'simple-line', color: [0, 121, 193, 0.9], width: 4 },
                }));
            }
        }
        catch (e) {
            // most likely the signed-in account has no Network Analysis privilege
            fallback('road route unavailable');
        }
    });
    const gmapsUrl = (r) => `https://www.google.com/maps/dir/?api=1&origin=${origin.lat.toFixed(6)},${origin.lon.toFixed(6)}` +
        `&destination=${r.lat.toFixed(6)},${r.lon.toFixed(6)}&travelmode=driving`;
    // ---- render ----
    const shown = rows ? (showAll ? rows : rows.slice(0, 25)) : [];
    const totals = rows ? {
        boom: rows.reduce((t, r) => t + (r.boomFt || 0), 0),
        storage: rows.reduce((t, r) => t + (r.storageBbl || 0), 0),
        recovery: rows.reduce((t, r) => t + (r.recoveryBbl || 0), 0),
        people: rows.reduce((t, r) => t + (r.people || 0), 0),
    } : null;
    // ExB's .btn classes are painted by the host app's LIGHT theme and render
    // as near-white slabs on Rapids Gray, so state the colours explicitly.
    const btn = {
        fontSize: 12, padding: '2px 8px',
        background: 'transparent', color: WRI.text, border: `1px solid ${WRI.border}`,
    };
    const btnGo = Object.assign(Object.assign({}, btn), { background: WRI.accent, color: '#fff', border: `1px solid ${WRI.accent}` });
    // inputs and selects are unstyled by default, i.e. white boxes on the gray
    const field = {
        background: WRI.input, color: WRI.text,
        border: `1px solid ${WRI.border}`, borderRadius: 3, padding: '3px 6px',
    };
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "jimu-widget", style: {
            padding: 10, overflow: 'auto', fontSize: 13,
            color: WRI.text, background: WRI.surface, height: '100%',
        }, children: [mapBinding, mapWarning, (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 6, marginBottom: 8, flexWrap: 'wrap' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-primary btn-sm", style: btnGo, disabled: !jmv || arming, onClick: armClick, title: jmv ? undefined : 'No map view — check this widget\'s useMapWidgetIds', children: arming ? 'Click the map…' : origin ? 'Move origin' : 'Set search origin' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-primary btn-sm", style: btnGo, disabled: !origin || busy, onClick: search, children: busy ? 'Searching…' : 'Search' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", style: btn, onClick: clearAll, children: "Clear" })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, flexWrap: 'wrap' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { color: WRI.dim }, children: "Radius" }), presets.map((p) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: `btn btn-sm ${radiusMi === p ? 'btn-primary' : 'btn-secondary'}`, style: radiusMi === p ? btnGo : btn, onClick: () => setRadiusMi(p), children: p }, p))), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { type: "number", min: 1, max: 3000, value: radiusMi, onChange: (e) => setRadiusMi(Math.max(1, Number(e.target.value) || 1)), style: Object.assign(Object.assign({}, field), { width: 64 }), "aria-label": "Radius in miles" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { color: WRI.dim }, children: "mi" })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { type: "text", value: text, placeholder: "Search name, spec, org or WRRL ID\u2026", onChange: (e) => setText(e.target.value), onKeyDown: (e) => { if (e.key === 'Enter')
                    search(); }, style: Object.assign(Object.assign({}, field), { width: '100%', marginBottom: 6 }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 6, marginBottom: 6 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("select", { value: kind, onChange: (e) => setKind(e.target.value), style: Object.assign(Object.assign({}, field), { flex: 1, minWidth: 0 }), children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: "", children: "Any kind" }), facets.kinds.map((k) => (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: k, children: k }, k))] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("select", { value: kindType, onChange: (e) => setKindType(e.target.value), style: Object.assign(Object.assign({}, field), { flex: 1, minWidth: 0 }), children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: "", children: "Any type code" }), facets.kindTypes.map((k) => (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: k, children: k }, k))] })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", { style: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }, title: "Only group parents that are trailers \u2014 expand one to see what's on it", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { type: "checkbox", checked: trailersOnly, onChange: (e) => setTrailersOnly(e.target.checked) }), "Whole trailers only"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { marginBottom: 8, minHeight: 18, color: WRI.text }, children: status }), rows && rows.length > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: WRI.dim, marginBottom: 6 }, children: ["Totals in radius: ", totals.boom.toLocaleString(), " ft boom \u00B7", ' ', Math.round(totals.storage).toLocaleString(), " bbl storage \u00B7", ' ', Math.round(totals.recovery).toLocaleString(), " bbl/day recovery", totals.people ? ` · ${totals.people} people` : ''] }), rmEndpoint && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: WRI.faint, fontSize: 11, marginBottom: 4 }, children: ["\"+ Resource list\" sends to the RM review queue", listTarget ? ` — ${listTarget}` : ''] })), shown.map((r) => {
                        var _a, _b, _c;
                        const key = r.wrrlId + ':' + r.oid;
                        const rt = routes[key];
                        const isOpen = expanded === r.wrrlId;
                        return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { borderTop: `1px solid ${WRI.rule}`, padding: '5px 0' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 6, alignItems: 'baseline' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { fontWeight: 600, flex: 1 }, children: r.name || `WRRL ${r.wrrlId}` }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { color: WRI.dim, whiteSpace: 'nowrap' }, children: [r.distMi.toFixed(1), " mi"] })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: WRI.dim }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: {
                                                background: WRI.surfaceAlt, borderRadius: 3, padding: '0 4px', marginRight: 4, fontSize: 11,
                                            }, children: r.org }), r.kind, r.kindType ? ` · ${r.kindType}` : '', r.boomFt ? ` · ${r.boomFt.toLocaleString()} ft boom` : '', r.storageBbl ? ` · ${Math.round(r.storageBbl)} bbl` : '', r.recoveryBbl ? ` · ${Math.round(r.recoveryBbl)} bbl/day` : '', r.people ? ` · ${r.people} people` : ''] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: WRI.faint, fontSize: 11 }, children: [[r.city, r.state].filter(Boolean).join(', '), r.locSource === 'geocoded_city' && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { title: "Placed on the town centroid \u2014 the export had no coordinates for this row", children: [' ', "\u00B7 approx location"] })), r.contactName ? ` · ${r.contactName}` : '', r.contactPhone ? ` ${r.contactPhone}` : ''] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 8, alignItems: 'center', marginTop: 3, flexWrap: 'wrap' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", style: btn, onClick: () => routeTo(r), children: "Route" }), rmEndpoint && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", style: listState[key] === 'added' || listState[key] === 'duplicate' ? Object.assign(Object.assign({}, btn), { color: WRI.ok }) : btn, disabled: listState[key] === 'sending' || listState[key] === 'added' || listState[key] === 'duplicate', title: "Add to the Resource Manager's Reviewed Resources (pending review) for the active incident", onClick: () => addToList(r), children: listLabel(key) })), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", { href: gmapsUrl(r), target: "_blank", rel: "noopener noreferrer", style: { fontSize: 12 }, children: "Google Maps" }), r.isParent && r.childCount > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", { className: "btn btn-secondary btn-sm", style: btn, onClick: () => toggleChildren(r), children: [isOpen ? '▾' : '▸', " ", r.childCount, " item(s)"] })), rt && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { color: rt.estimated ? WRI.warnBorder : WRI.ok, whiteSpace: 'nowrap' }, title: rt.estimated
                                                ? `No road route (${rt.note}). Straight-line × ${(_a = cfg.detourFactor) !== null && _a !== void 0 ? _a : 1.3}.`
                                                : `Road distance from the routing service, timed at ${speedMph} mph.`, children: rt.note === 'solving…'
                                                ? 'solving…'
                                                : `${rt.roadMi.toFixed(0)} mi · ${fmtHrs(rt.minutes)} @ ${speedMph} mph${rt.estimated ? ' (est)' : ''}` }))] }), isOpen && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { margin: '4px 0 2px 12px', fontSize: 12, color: WRI.dim }, children: [!children[r.wrrlId] && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { children: "loading contents\u2026" }), ((_b = children[r.wrrlId]) === null || _b === void 0 ? void 0 : _b.length) === 0 && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { children: "No itemized contents in WRRL." }), (_c = children[r.wrrlId]) === null || _c === void 0 ? void 0 : _c.map((c, i) => {
                                            const ck = c.wrrlId + ':' + c.oid;
                                            return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { children: ["\u00B7 ", c.name || c.wrrlId, (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { color: WRI.faint }, children: [c.kind ? ` — ${c.kind}` : '', c.spec ? `, ${c.spec}` : '', c.boomFt ? ` (${c.boomFt.toLocaleString()} ft)` : ''] }), rmEndpoint && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { onClick: () => addToList(c), disabled: listState[ck] === 'sending' || listState[ck] === 'added' || listState[ck] === 'duplicate', title: "Add this item to the Resource Manager (pending review)", style: { background: 'none', border: 'none', padding: '0 0 0 6px', cursor: 'pointer', font: 'inherit', fontSize: 11,
                                                            color: listState[ck] === 'added' || listState[ck] === 'duplicate' ? WRI.ok : WRI.accent }, children: listLabel(ck) }))] }, i));
                                        })] }))] }, key));
                    }), rows.length > shown.length && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", { onClick: () => setShowAll(true), style: { background: 'none', border: 'none', padding: '4px 0', color: WRI.accent, cursor: 'pointer', font: 'inherit' }, children: ["+", rows.length - shown.length, " more"] }))] })), rows && rows.length === 0 && !busy && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: WRI.dim }, children: ["Nothing matched inside ", radiusMi, " mi. Try a wider radius or drop a filter."] })), !(layerCfg === null || layerCfg === void 0 ? void 0 : layerCfg.url) && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: WRI.warnText, background: WRI.warnBg, border: `1px solid ${WRI.warnBorder}`, padding: 6, borderRadius: 4 }, children: "No resource layer configured. Set the WRRL layer URL in this widget's settings." }))] }));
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy93cmktcmVzb3VyY2Utc2VhcmNoL2Rpc3QvcnVudGltZS93aWRnZXQuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsMEQ7Ozs7Ozs7Ozs7O0FDQUEsaUU7Ozs7Ozs7Ozs7O0FDQUEsMEU7Ozs7Ozs7Ozs7O0FDQUEsc0U7Ozs7Ozs7Ozs7O0FDQUEsdUU7Ozs7Ozs7Ozs7O0FDQUEsNkQ7Ozs7Ozs7Ozs7O0FDQUEsMEU7Ozs7Ozs7Ozs7O0FDQUEsK0U7Ozs7Ozs7Ozs7O0FDQUEsdUQ7Ozs7Ozs7Ozs7O0FDQUEsd0U7Ozs7Ozs7Ozs7O0FDQUEsMEU7Ozs7Ozs7Ozs7O0FDQUEsNkU7Ozs7Ozs7Ozs7O0FDQUEsK0U7Ozs7OztVQ0FBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDNUJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQSx3Rjs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0QsRTs7Ozs7V0NOQSwyQjs7Ozs7Ozs7OztBQ0FBOzs7S0FHSztBQUNMLHFCQUF1QixHQUFHLE1BQU0sQ0FBQyxVQUFVLENBQUMsT0FBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNKbkQ7Ozs7Ozs7Ozs7Ozs7OztHQWVHO0FBQ2dFO0FBQ1Y7QUFDYztBQUNxQjtBQUN2QztBQUNGO0FBQ2pCO0FBQ0s7QUFDc0I7QUFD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QUFVLENBQUMsS0FBSyxFQUFFO1FBQzFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsQ0FBQyxNQUFNLENBQUMsNENBQTRDLENBQUM7S0FDckUsQ0FBQztJQUNGLE1BQU0sQ0FBQyxNQUFNLEVBQUUsU0FBUyxDQUFDLEdBQUcsUUFBUSxDQUFDLEtBQUssQ0FBQztJQUMzQyxNQUFNLENBQUMsSUFBSSxFQUFFLE9BQU8sQ0FBQyxHQUFHLFFBQVEsQ0FBQyxLQUFLLENBQUM7SUFDdkMsTUFBTSxDQUFDLE1BQU0sRUFBRSxTQUFTLENBQUMsR0FBRyxRQUFRLENBQStCLElBQUksQ0FBQztJQUN4RSxNQUFNLENBQUMsUUFBUSxFQUFFLFdBQVcsQ0FBQyxHQUFHLFFBQVEsQ0FBUyxTQUFHLENBQUMsZUFBZSxtQ0FBSSxHQUFHLENBQUM7SUFDNUUsTUFBTSxDQUFDLElBQUksRUFBRSxPQUFPLENBQUMsR0FBRyxRQUFRLENBQUMsRUFBRSxDQUFDO0lBQ3BDLE1BQU0sQ0FBQyxJQUFJLEVBQUUsT0FBTyxDQUFDLEdBQUcsUUFBUSxDQUFDLEVBQUUsQ0FBQztJQUNwQyxNQUFNLENBQUMsUUFBUSxFQUFFLFdBQVcsQ0FBQyxHQUFHLFFBQVEsQ0FBQyxFQUFFLENBQUM7SUFDNUMsTUFBTSxDQUFDLFlBQVksRUFBRSxlQUFlLENBQUMsR0FBRyxRQUFRLENBQUMsS0FBSyxDQUFDO0lBQ3ZELE1BQU0sQ0FBQyxJQUFJLEVBQUUsT0FBTyxDQUFDLEdBQUcsUUFBUSxDQUFRLElBQUksQ0FBQztJQUM3QyxNQUFNLENBQUMsTUFBTSxFQUFFLFNBQVMsQ0FBQyxHQUFHLFFBQVEsQ0FBQyxtQ0FBbUMsQ0FBQztJQUN6RSxNQUFNLENBQUMsTUFBTSxFQUFFLFNBQVMsQ0FBQyxHQUFHLFFBQVEsQ0FBMkMsRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUUsQ0FBQztJQUM1RyxNQUFNLENBQUMsUUFBUSxFQUFFLFdBQVcsQ0FBQyxHQUFHLFFBQVEsQ0FBUyxJQUFJLENBQUM7SUFDdEQsTUFBTSxDQUFDLFFBQVEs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LENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFO0lBQzlELE1BQU0sTUFBTSxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUM7UUFDcEIsSUFBSSxFQUFFLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsTUFBTSxJQUFJLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUNuRCxPQUFPLEVBQUUsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxVQUFVLElBQUksQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQzFELFFBQVEsRUFBRSxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLFdBQVcsSUFBSSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDNUQsTUFBTSxFQUFFLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsTUFBTSxJQUFJLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQztLQUN0RCxDQUFDLENBQUMsQ0FBQyxJQUFJO0lBRVIsMEVBQTBFO0lBQzFFLHVFQUF1RTtJQUN2RSxNQUFNLEdBQUcsR0FBUTtRQUNmLFFBQVEsRUFBRSxFQUFFLEVBQUUsT0FBTyxFQUFFLFNBQVM7UUFDaEMsVUFBVSxFQUFFLGFBQWEsRUFBRSxLQUFLLEVBQUUsR0FBRyxDQUFDLElBQUksRUFBRSxNQUFNLEVBQUUsYUFBYSxHQUFHLENBQUMsTUFBTSxFQUFFO0tBQzlFO0lBQ0QsTUFBTSxLQUFLLG1DQUFhLEdBQUcsS0FBRSxVQUFVLEVBQUUsR0FBRyxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxhQUFhLEdBQUcsQ0FBQyxNQUFNLEVBQUUsR0FBRTtJQUN2RywyRUFBMkU7SUFDM0UsTUFBTSxLQUFLLEdBQVE7UUFDakIsVUFBVSxFQUFFLEdBQUcsQ0FBQyxLQUFLLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxJQUFJO1FBQ3RDLE1BQU0sRUFBRSxhQUFhLEdBQUcsQ0FBQyxNQUFNLEVBQUUsRUFBRSxZQUFZLEVBQUUsQ0FBQyxFQUFFLE9BQU8sRUFBRSxTQUFTO0tBQ3ZFO0lBRUQsT0FBTyxDQUNMLDBFQUFLLFNBQVMsRUFBQyxhQUFhLEVBQUMsS0FBSyxFQUFFO1lBQ2xDLE9BQU8sRUFBRSxFQUFFLEVBQUUsUUFBUSxFQUFFLE1BQU0sRUFBRSxRQUFRLEVBQUUsRUFBRTtZQUMzQyxLQUFLLEVBQUUsR0FBRyxDQUFDLElBQUksRUFBRSxVQUFVLEVBQUUsR0FBRyxDQUFDLE9BQU8sRUFBRSxNQUFNLEVBQUUsTUFBTTtTQUN6RCxhQUNFLFVBQVUsRUFDVixVQUFVLEVBRVgsMEVBQUssS0FBSyxFQUFFLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsQ0FBQyxFQUFFLFlBQVksRUFBRSxDQUFDLEVBQUUsUUFBUSxFQUFFLE1BQU0sRUFBRSxhQUN4RSw0RUFBUSxTQUFTLEVBQUMsd0JBQXdCLEVBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsQ0FBQyxHQUFHLElBQUksTUFBTSxFQUFFLE9BQU8sRUFBRSxRQUFRLEVBQ2xHLEtBQUssRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsb0RBQW9ELFlBQzVFLE1BQU0sQ0FBQyxDQUFDLENBQUMsZ0JBQWdCLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsYUFBYSxDQUFDLENBQUMsQ0FBQyxtQkFBbUIsR0FDbEUsRUFDVCw0RUFBUSxTQUFTLEVBQUMsd0JBQXdCLEVBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsQ0FBQyxNQUFNLElBQUksSUFBSSxFQUFFLE9BQU8sRUFBRSxNQUFNLFlBQ2hHLElBQUksQ0FBQyxDQUFDLENBQUMsWUFBWSxDQUFDLENBQUMsQ0FBQyxRQUFRLEdBQ3hCLEVBQ1QsNEVBQVEsU0FBUyxFQUFDLDBCQUEwQixFQUFDLEtBQUssRUFBRSxHQUFHLEVBQUUsT0FBTyxFQUFFLFFBQVEsc0JBQWdCLElBQ3RGLEVBRU4sMEVBQUssS0FBSyxFQUFFLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxVQUFVLEVBQUUsUUFBUSxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsWUFBWSxFQUFFLENBQUMsRUFBRSxRQUFRLEVBQUUsTUFBTSxFQUFFLGFBQzlGLDBFQUFNLEtBQUssRUFBRSxFQUFFLEtBQUssRUFBRSxHQUFHLENBQUMsR0FBRyxFQUFFLHVCQUFlLEVBQzdDLE9BQU8sQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQ2xCLDRFQUFnQixTQUFTLEVBQUUsY0FBYyxRQUFRLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxhQUFhLENBQUMsQ0FBQyxDQUFDLGVBQWUsRUFBRSxFQUN6RixLQUFLLEVBQUUsUUFBUSxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUMsWUFBRyxDQUFDLElBRDNELENBQUMsQ0FDb0UsQ0FDbkYsQ0FBQyxFQUNGLDJFQUFPLElBQUksRUFBQyxRQUFRLEVBQUMsR0FBRyxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQ3JELFFBQVEsRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsV0FBVyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLE1BQU0sQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQ3RFLEtBQUssa0NBQU8sS0FBSyxLQUFFLEtBQUssRUFBRSxFQUFFLG1CQUFlLGlCQUFpQixHQUFHLEVBQ2pFLDBFQUFNLEtBQUssRUFBRSxFQUFFLEtBQUssRUFBRSxHQUFHLENBQUMsR0FBRyxFQUFFLG1CQUFXLElBQ3RDLEVBRU4sMkVBQU8sSUFBSSxFQUFDLE1BQU0sRUFBQyxLQUFLLEVBQUUsSUFBSSxFQUFFLFdBQVcsRUFBQyx5Q0FBb0MsRUFDOUUsUUFBUSxFQUFFLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxLQUFLLENBQUMsRUFDeEMsU0FBUyxFQUFFLENBQUMsQ0FBQyxFQUFFLEVBQUUsR0FBRyxJQUFJLENBQUMsQ0FBQyxHQUFHLEtBQUssT0FBTztvQkFBRSxNQUFNLEVBQUUsRUFBQyxDQUFDLEVBQ3JELEtBQUssa0NBQU8sS0FBSyxLQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsWUFBWSxFQUFFLENBQUMsTUFBTSxFQUV6RCwwRUFBSyxLQUFLLEVBQUUsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsWUFBWSxFQUFFLENBQUMsRUFBRSxhQUN0RCw2RUFBUSxLQUFLLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDLEVBQUUsS0FBSyxrQ0FBTyxLQUFLLEtBQUUsSUFBSSxFQUFFLENBQUMsRUFBRSxRQUFRLEVBQUUsQ0FBQyxnQkFDcEcsNEVBQVEsS0FBSyxFQUFDLEVBQUUseUJBQWtCLEVBQ2pDLE1BQU0sQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyw0RUFBZ0IsS0FBSyxFQUFFLENBQUMsWUFBRyxDQUFDLElBQWYsQ0FBQyxDQUF3QixDQUFDLElBQ3pELEVBQ1QsNkVBQVEsS0FBSyxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQyxFQUFFLEtBQUssa0NBQU8sS0FBSyxLQUFFLElBQUksRUFBRSxDQUFDLEVBQUUsUUFBUSxFQUFFLENBQUMsZ0JBQzVHLDRFQUFRLEtBQUssRUFBQyxFQUFFLDhCQUF1QixFQUN0QyxNQUFNLENBQUMsU0FBUyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsNEVBQWdCLEtBQUssRUFBRSxDQUFDLFlBQUcsQ0FBQyxJQUFmLENBQUMsQ0FBd0IsQ0FBQyxJQUM3RCxJQUNMLEVBRU4sNEVBQU8sS0FBSyxFQUFFLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxVQUFVLEVBQUUsUUFBUSxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsWUFBWSxFQUFFLENBQUMsRUFBRSxFQUM5RSxLQUFLLEVBQUMsNEVBQXVFLGFBQzdFLDJFQUFPLElBQUksRUFBQyxVQUFVLEVBQUMsT0FBTyxFQUFFLFlBQVksRUFBRSxRQUFRLEVBQUUsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLGVBQWUsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxHQUFJLDJCQUU5RixFQUVSLHlFQUFLLEtBQUssRUFBRSxFQUFFLFlBQVksRUFBRSxDQUFDLEVBQUUsU0FBUyxFQUFFLEVBQUUsRUFBRSxLQUFLLEVBQUUsR0FBRyxDQUFDLElBQUksRUFBRSxZQUFHLE1BQU0sR0FBTyxFQUU5RSxJQUFJLElBQUksSUFBSSxDQUFDLE1BQU0sR0FBRyxDQUFDLElBQUksQ0FDMUIsZ0pBQ0UsMEVBQUssS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxHQUFHLEVBQUUsWUFBWSxFQUFFLENBQUMsRUFBRSxtQ0FDMUIsTUFBTSxDQUFDLElBQUksQ0FBQyxjQUFjLEVBQUUscUJBQVksR0FBRyxFQUM3RCxJQUFJLENBQUMsS0FBSyxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQyxjQUFjLEVBQUUseUJBQWdCLEdBQUcsRUFDOUQsSUFBSSxDQUFDLEtBQUssQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLENBQUMsY0FBYyxFQUFFLHVCQUM1QyxNQUFNLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxNQUFNLE1BQU0sQ0FBQyxNQUFNLFNBQVMsQ0FBQyxDQUFDLENBQUMsRUFBRSxJQUM5QyxFQUVMLFVBQVUsSUFBSSxDQUNiLDBFQUFLLEtBQUssRUFBRSxFQUFFLEtBQUssRUFBRSxHQUFHLENBQUMsS0FBSyxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsWUFBWSxFQUFFLENBQUMsRUFBRSxpRUFDZCxVQUFVLENBQUMsQ0FBQyxDQUFDLE1BQU0sVUFBVSxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUUsSUFDL0UsQ0FDUCxFQUVBLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRTs7d0JBQ2YsTUFBTSxHQUFHLEdBQUcsQ0FBQyxDQUFDLE1BQU0sR0FBRyxHQUFHLEdBQUcsQ0FBQyxDQUFDLEdBQUc7d0JBQ2xDLE1BQU0sRUFBRSxHQUFHLE1BQU0sQ0FBQyxHQUFHLENBQUM7d0JBQ3RCLE1BQU0sTUFBTSxHQUFHLFFBQVEsS0FBSyxDQUFDLENBQUMsTUFBTTt3QkFDcEMsT0FBTyxDQUNMLDBFQUFlLEtBQUssRUFBRSxFQUFFLFNBQVMsRUFBRSxhQUFhLEdBQUcsQ0FBQyxJQUFJLEVBQUUsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLGFBQzVFLDBFQUFLLEtBQUssRUFBRSxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRSxVQUFVLEVBQUUsVUFBVSxFQUFFLGFBQzdELDBFQUFNLEtBQUssRUFBRSxFQUFFLFVBQVUsRUFBRSxHQUFHLEVBQUUsSUFBSSxFQUFFLENBQUMsRUFBRSxZQUFHLENBQUMsQ0FBQyxJQUFJLElBQUksUUFBUSxDQUFDLENBQUMsTUFBTSxFQUFFLEdBQVEsRUFDaEYsMkVBQU0sS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxHQUFHLEVBQUUsVUFBVSxFQUFFLFFBQVEsRUFBRSxhQUFHLENBQUMsQ0FBQyxNQUFNLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxXQUFXLElBQ2xGLEVBQ04sMEVBQUssS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxHQUFHLEVBQUUsYUFDNUIsMEVBQU0sS0FBSyxFQUFFO2dEQUNYLFVBQVUsRUFBRSxHQUFHLENBQUMsVUFBVSxFQUFFLFlBQVksRUFBRSxDQUFDLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxXQUFXLEVBQUUsQ0FBQyxFQUFFLFFBQVEsRUFBRSxFQUFFOzZDQUM1RixZQUFHLENBQUMsQ0FBQyxHQUFHLEdBQVEsRUFDaEIsQ0FBQyxDQUFDLElBQUksRUFBRSxDQUFDLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxRQUFRLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUM1QyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxNQUFNLENBQUMsY0FBYyxFQUFFLFVBQVUsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUN6RCxDQUFDLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxNQUFNLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFDeEQsQ0FBQyxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUMsTUFBTSxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxXQUFXLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQzlELENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLE1BQU0sU0FBUyxDQUFDLENBQUMsQ0FBQyxFQUFFLElBQ3BDLEVBQ04sMEVBQUssS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxLQUFLLEVBQUUsUUFBUSxFQUFFLEVBQUUsRUFBRSxhQUMzQyxDQUFDLENBQUMsQ0FBQyxJQUFJLEVBQUUsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQzVDLENBQUMsQ0FBQyxTQUFTLEtBQUssZUFBZSxJQUFJLENBQ2xDLDJFQUFNLEtBQUssRUFBQywrRUFBMEUsYUFDbkYsR0FBRyw4QkFDQyxDQUNSLEVBQ0EsQ0FBQyxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsV0FBVyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFDMUMsQ0FBQyxDQUFDLFlBQVksQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsWUFBWSxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUUsSUFDdkMsRUFDTiwwRUFBSyxLQUFLLEVBQUUsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsVUFBVSxFQUFFLFFBQVEsRUFBRSxTQUFTLEVBQUUsQ0FBQyxFQUFFLFFBQVEsRUFBRSxNQUFNLEVBQUUsYUFDM0YsNEVBQVEsU0FBUyxFQUFDLDBCQUEwQixFQUFDLEtBQUssRUFBRSxHQUFHLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsc0JBRXpFLEVBQ1IsVUFBVSxJQUFJLENBQ2IsNEVBQVEsU0FBUyxFQUFDLDBCQUEwQixFQUMxQyxLQUFLLEVBQUUsU0FBUyxDQUFDLEdBQUcsQ0FBQyxLQUFLLE9BQU8sSUFBSSxTQUFTLENBQUMsR0FBRyxDQUFDLEtBQUssV0FBVyxDQUFDLENBQUMsaUNBQU0sR0FBRyxLQUFFLEtBQUssRUFBRSxHQUFHLENBQUMsRUFBRSxJQUFHLENBQUMsQ0FBQyxHQUFHLEVBQ3JHLFFBQVEsRUFBRSxTQUFTLENBQUMsR0FBRyxDQUFDLEtBQUssU0FBUyxJQUFJLFNBQVMsQ0FBQyxHQUFHLENBQUMsS0FBSyxPQUFPLElBQUksU0FBUyxDQUFDLEdBQUcsQ0FBQyxLQUFLLFdBQVcsRUFDdEcsS0FBSyxFQUFDLDJGQUEyRixFQUNqRyxPQUFPLEVBQUUsR0FBRyxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUMsQ0FBQyxZQUMxQixTQUFTLENBQUMsR0FBRyxDQUFDLEdBQ1IsQ0FDVixFQUNELHVFQUFHLElBQUksRUFBRSxRQUFRLENBQUMsQ0FBQyxDQUFDLEVBQUUsTUFBTSxFQUFDLFFBQVEsRUFBQyxHQUFHLEVBQUMscUJBQXFCLEVBQzdELEtBQUssRUFBRSxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsNEJBQWlCLEVBQ3pDLENBQUMsQ0FBQyxRQUFRLElBQUksQ0FBQyxDQUFDLFVBQVUsR0FBRyxDQUFDLElBQUksQ0FDakMsNkVBQVEsU0FBUyxFQUFDLDBCQUEwQixFQUFDLEtBQUssRUFBRSxHQUFHLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsYUFDdEYsTUFBTSxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsT0FBRyxDQUFDLENBQUMsVUFBVSxnQkFDM0IsQ0FDVixFQUNBLEVBQUUsSUFBSSxDQUNMLDBFQUFNLEtBQUssRUFBRSxFQUFFLEtBQUssRUFBRSxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsRUFBRSxFQUFFLFVBQVUsRUFBRSxRQUFRLEVBQUUsRUFDbEYsS0FBSyxFQUFFLEVBQUUsQ0FBQyxTQUFTO2dEQUNqQixDQUFDLENBQUMsa0JBQWtCLEVBQUUsQ0FBQyxJQUFJLHNCQUFzQixTQUFHLENBQUMsWUFBWSxtQ0FBSSxHQUFHLEdBQUc7Z0RBQzNFLENBQUMsQ0FBQyxvREFBb0QsUUFBUSxPQUFPLFlBQ3RFLEVBQUUsQ0FBQyxJQUFJLEtBQUssVUFBVTtnREFDckIsQ0FBQyxDQUFDLFVBQVU7Z0RBQ1osQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLFNBQVMsTUFBTSxDQUFDLEVBQUUsQ0FBQyxPQUFPLENBQUMsTUFBTSxRQUFRLE9BQU8sRUFBRSxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsR0FDcEcsQ0FDUixJQUNHLEVBQ0wsTUFBTSxJQUFJLENBQ1QsMEVBQUssS0FBSyxFQUFFLEVBQUUsTUFBTSxFQUFFLGdCQUFnQixFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxHQUFHLEVBQUUsYUFDbkUsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxJQUFJLCtHQUE4QixFQUNyRCxlQUFRLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQywwQ0FBRSxNQUFNLE1BQUssQ0FBQyxJQUFJLHNIQUEwQyxFQUM5RSxjQUFRLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQywwQ0FBRSxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUU7NENBQ2hDLE1BQU0sRUFBRSxHQUFHLENBQUMsQ0FBQyxNQUFNLEdBQUcsR0FBRyxHQUFHLENBQUMsQ0FBQyxHQUFHOzRDQUNqQyxPQUFPLENBQ0wsZ0dBQ0ssQ0FBQyxDQUFDLElBQUksSUFBSSxDQUFDLENBQUMsTUFBTSxFQUNyQiwyRUFBTSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsR0FBRyxDQUFDLEtBQUssRUFBRSxhQUM5QixDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxJQUFJLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLElBQUksRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQ3pELENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLE1BQU0sQ0FBQyxjQUFjLEVBQUUsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFLElBQ2hELEVBQ04sVUFBVSxJQUFJLENBQ2IsNEVBQVEsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsRUFDakMsUUFBUSxFQUFFLFNBQVMsQ0FBQyxFQUFFLENBQUMsS0FBSyxTQUFTLElBQUksU0FBUyxDQUFDLEVBQUUsQ0FBQyxLQUFLLE9BQU8sSUFBSSxTQUFTLENBQUMsRUFBRSxDQUFDLEtBQUssV0FBVyxFQUNuRyxLQUFLLEVBQUMsd0RBQXdELEVBQzlELEtBQUssRUFBRSxFQUFFLFVBQVUsRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUUsV0FBVyxFQUFFLE1BQU0sRUFBRSxTQUFTLEVBQUUsSUFBSSxFQUFFLFNBQVMsRUFBRSxRQUFRLEVBQUUsRUFBRTs0REFDakgsS0FBSyxFQUFFLFNBQVMsQ0FBQyxFQUFFLENBQUMsS0FBSyxPQUFPLElBQUksU0FBUyxDQUFDLEVBQUUsQ0FBQyxLQUFLLFdBQVcsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLE1BQU0sRUFBRSxZQUMxRixTQUFTLENBQUMsRUFBRSxDQUFDLEdBQ1AsQ0FDVixLQWRPLENBQUMsQ0FlTCxDQUNQO3dDQUNILENBQUMsQ0FBQyxJQUNFLENBQ1AsS0FsRk8sR0FBRyxDQW1GUCxDQUNQO29CQUNILENBQUMsQ0FBQyxFQUVELElBQUksQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDLE1BQU0sSUFBSSxDQUM3Qiw2RUFBUSxPQUFPLEVBQUUsR0FBRyxFQUFFLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxFQUNyQyxLQUFLLEVBQUUsRUFBRSxVQUFVLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsR0FBRyxDQUFDLE1BQU0sRUFBRSxNQUFNLEVBQUUsU0FBUyxFQUFFLElBQUksRUFBRSxTQUFTLEVBQUUsa0JBQ3BILElBQUksQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDLE1BQU0sYUFDckIsQ0FDVixJQUNBLENBQ0osRUFFQSxJQUFJLElBQUksSUFBSSxDQUFDLE1BQU0sS0FBSyxDQUFDLElBQUksQ0FBQyxJQUFJLElBQUksQ0FDckMsMEVBQUssS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxHQUFHLEVBQUUsd0NBQ0osUUFBUSxpREFDNUIsQ0FDUCxFQUVBLENBQUMsU0FBUSxhQUFSLFFBQVEsdUJBQVIsUUFBUSxDQUFFLEdBQUcsS0FBSSxDQUNqQix5RUFBSyxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsR0FBRyxDQUFDLFFBQVEsRUFBRSxVQUFVLEVBQUUsR0FBRyxDQUFDLE1BQU0sRUFBRSxNQUFNLEVBQUUsYUFBYSxHQUFHLENBQUMsVUFBVSxFQUFFLEVBQUUsT0FBTyxFQUFFLENBQUMsRUFBRSxZQUFZLEVBQUUsQ0FBQyxFQUFFLGdHQUV6SCxDQUNQLElBQ0csQ0FDUDtBQUNILENBQUM7QUFFRCxpRUFBZSxNQUFNO0FBRWIsU0FBUywyQkFBMkIsQ0FBQyxHQUFHLElBQUkscUJBQXVCLEdBQUcsR0FBRyxFQUFDLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvR3JhcGhpY1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiZXNyaS9nZW9tZXRyeS9Qb2ludFwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiZXNyaS9nZW9tZXRyeS9nZW9tZXRyeUVuZ2luZVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiZXNyaS9sYXllcnMvRmVhdHVyZUxheWVyXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2xheWVycy9HcmFwaGljc0xheWVyXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL3Jlc3Qvcm91dGVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvcmVzdC9zdXBwb3J0L0ZlYXR1cmVTZXRcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvcmVzdC9zdXBwb3J0L1JvdXRlUGFyYW1ldGVyc1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmUvZW1vdGlvblwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwid2lkZ2V0cy9zaGFyZWQtY29kZS9tYXAtdmlld1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwid2lkZ2V0cy9zaGFyZWQtY29kZS9wYW5lbC10aGVtZVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwid2lkZ2V0cy9zaGFyZWQtY29kZS93cmktd3JpdGViYWNrXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy93cmktcmVzb3VyY2Utc2VhcmNoL3NyYy9ydW50aW1lL3dpZGdldC50c3giXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfR3JhcGhpY19fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2dlb21ldHJ5X1BvaW50X187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfZ2VvbWV0cnlfZ2VvbWV0cnlFbmdpbmVfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9sYXllcnNfRmVhdHVyZUxheWVyX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfbGF5ZXJzX0dyYXBoaWNzTGF5ZXJfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9yZXN0X3JvdXRlX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfcmVzdF9zdXBwb3J0X0ZlYXR1cmVTZXRfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9yZXN0X3N1cHBvcnRfUm91dGVQYXJhbWV0ZXJzX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9fZW1vdGlvbl9yZWFjdF9qc3hfcnVudGltZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV93aWRnZXRzX3NoYXJlZF9jb2RlX21hcF92aWV3X187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX3dpZGdldHNfc2hhcmVkX2NvZGVfcGFuZWxfdGhlbWVfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfd2lkZ2V0c19zaGFyZWRfY29kZV93cmlfd3JpdGViYWNrX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDaGVjayBpZiBtb2R1bGUgZXhpc3RzIChkZXZlbG9wbWVudCBvbmx5KVxuXHRpZiAoX193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0gPT09IHVuZGVmaW5lZCkge1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIG1vZHVsZUlkICsgXCInXCIpO1xuXHRcdGUuY29kZSA9ICdNT0RVTEVfTk9UX0ZPVU5EJztcblx0XHR0aHJvdyBlO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCIvKipcclxuICogUmVzb3VyY2UgU2VhcmNoIHdpZGdldCDigJQgcnVudGltZS5cclxuICpcclxuICogQW5zd2VycyB0aGUgbW9iaWxpemF0aW9uIHF1ZXN0aW9uIHRoZSBvbGQgQXNzZXQgU2VhcmNoIGNvdWxkbid0OiBcIndobyBoYXNcclxuICogMSw1MDAgZnQgb2YgYm9vbSB3aXRoaW4gMTAwIG1pbGVzIG9mIGhlcmUsIGFuZCBob3cgbG9uZyB1bnRpbCBpdCBhcnJpdmVzP1wiXHJcbiAqXHJcbiAqIFNldCBhbiBvcmlnaW4gYnkgY2xpY2tpbmcgdGhlIG1hcCwgc2V0IGEgcmFkaXVzIChkcmF3biBhcyBhIGdlb2Rlc2ljIGNpcmNsZSksXHJcbiAqIHRoZW4gbmFycm93IGJ5IHJlc291cmNlIGtpbmQsIHR5cGUgY29kZSwgd2hvbGUgdHJhaWxlcnMsIG9yIGZyZWUgdGV4dC4gVGhlXHJcbiAqIHJhZGl1cyBmaWx0ZXIgcnVucyBzZXJ2ZXItc2lkZSBpbiBBR09MIOKAlCB0aGUgV1JSTCBsYXllciBob2xkcyB+MTEuOGsgcG9pbnRzLFxyXG4gKiBzbyBwdWxsaW5nIHRoZW0gdG8gdGhlIGJyb3dzZXIgaXMgbm90IGFuIG9wdGlvbi5cclxuICpcclxuICogUGlja2luZyBhIHJlc3VsdCBzb2x2ZXMgYSByZWFsIHJvYWQgcm91dGUgYW5kIHJlcG9ydHMgdGhlIGRyaXZlIGF0IGEgZml4ZWRcclxuICogdG93aW5nIHNwZWVkICgzNSBtcGggYnkgZGVmYXVsdCkgcmF0aGVyIHRoYW4gdGhlIHJvdXRpbmcgc2VydmljZSdzIG93blxyXG4gKiBmcmVlLWZsb3cgZXN0aW1hdGUg4oCUIHJlc3BvbmRlcnMgYXJlIHRvd2luZyB0cmFpbGVycywgbm90IGRyaXZpbmcgY2Fycy5cclxuICogRXZlcnl0aGluZyBpcyBlcGhlbWVyYWw6IENsZWFyIChvciB1bm1vdW50KSByZW1vdmVzIGFsbCBncmFwaGljcy5cclxuICovXHJcbmltcG9ydCB7IFJlYWN0LCBXaWRnZXRTdGF0ZSwgdHlwZSBBbGxXaWRnZXRQcm9wcyB9IGZyb20gJ2ppbXUtY29yZSdcclxuaW1wb3J0IHsgdXNlTWFwVmlldyB9IGZyb20gJ3dpZGdldHMvc2hhcmVkLWNvZGUvbWFwLXZpZXcnXHJcbmltcG9ydCB7IGFwcGx5UGFuZWxIZWFkZXJUaGVtZSB9IGZyb20gJ3dpZGdldHMvc2hhcmVkLWNvZGUvcGFuZWwtdGhlbWUnXHJcbmltcG9ydCB7IGFkZFJlc291cmNlcywgaW5jaWRlbnRDb250ZXh0LCBzdW1tYXJpemUgfSBmcm9tICd3aWRnZXRzL3NoYXJlZC1jb2RlL3dyaS13cml0ZWJhY2snXHJcbmltcG9ydCBHcmFwaGljc0xheWVyIGZyb20gJ2VzcmkvbGF5ZXJzL0dyYXBoaWNzTGF5ZXInXHJcbmltcG9ydCBGZWF0dXJlTGF5ZXIgZnJvbSAnZXNyaS9sYXllcnMvRmVhdHVyZUxheWVyJ1xyXG5pbXBvcnQgR3JhcGhpYyBmcm9tICdlc3JpL0dyYXBoaWMnXHJcbmltcG9ydCBQb2ludCBmcm9tICdlc3JpL2dlb21ldHJ5L1BvaW50J1xyXG5pbXBvcnQgeyBnZW9kZXNpY0J1ZmZlciB9IGZyb20gJ2VzcmkvZ2VvbWV0cnkvZ2VvbWV0cnlFbmdpbmUnXHJcbmltcG9ydCAqIGFzIHJvdXRlIGZyb20gJ2VzcmkvcmVzdC9yb3V0ZSdcclxuaW1wb3J0IFJvdXRlUGFyYW1ldGVycyBmcm9tICdlc3JpL3Jlc3Qvc3VwcG9ydC9Sb3V0ZVBhcmFtZXRlcnMnXHJcbmltcG9ydCBGZWF0dXJlU2V0IGZyb20gJ2VzcmkvcmVzdC9zdXBwb3J0L0ZlYXR1cmVTZXQnXHJcbmltcG9ydCB0eXBlIHsgSU1Db25maWcsIFJlc291cmNlTGF5ZXJDb25maWcgfSBmcm9tICcuLi9jb25maWcnXHJcblxyXG5jb25zdCB7IHVzZVN0YXRlLCB1c2VSZWYsIHVzZUNhbGxiYWNrLCB1c2VFZmZlY3QgfSA9IFJlYWN0XHJcblxyXG5jb25zdCBERUZBVUxUX1JPVVRFX1VSTCA9XHJcbiAgJ2h0dHBzOi8vcm91dGUtYXBpLmFyY2dpcy5jb20vYXJjZ2lzL3Jlc3Qvc2VydmljZXMvV29ybGQvUm91dGUvTkFTZXJ2ZXIvUm91dGVfV29ybGQnXHJcblxyXG4vLyBXUkkgMjAyNSBicmFuZCAoc2VlIC5jbGF1ZGUvc2tpbGxzL3dyaS1zdGFjay9yZWZlcmVuY2VzL2JyYW5kLXN0eWxlLm1kKS5cclxuLy8gUmFwaWRzIEdyYXkgcGFuZWwsIE1heWRheSBDcmltc29uIGFjY2VudCwgbm8gYmx1ZS4gYGRpbWAgaXMgdGhlIG11dGVkIGZsb29yXHJcbi8vIHRoYXQgc3RpbGwgcGFzc2VzIEFBIG9uIFJhcGlkcyBHcmF5IOKAlCAjNzc3LyM4ODggZG8gbm90LlxyXG5jb25zdCBXUkkgPSB7XHJcbiAgc3VyZmFjZTogJyMzQTNDM0MnLFxyXG4gIHN1cmZhY2VBbHQ6ICcjMmUzMDMwJyxcclxuICBpbnB1dDogJyMyNDI2MjYnLFxyXG4gIGFjY2VudDogJyNFQzIzMjknLFxyXG4gIHRleHQ6ICcjZTllYWVhJyxcclxuICBkaW06ICcjYjhiY2JjJyxcclxuICBmYWludDogJyM5ZmEzYTMnLFxyXG4gIGJvcmRlcjogJyM1NTU5NWEnLFxyXG4gIHJ1bGU6ICcjNGE0ZDRkJyxcclxuICB3YXJuQmc6ICcjNGEzYTEyJyxcclxuICB3YXJuQm9yZGVyOiAnI0I4NzkxQicsXHJcbiAgd2FyblRleHQ6ICcjZjBlMmMwJyxcclxuICBvazogJyM3YmQ4OGYnLFxyXG59XHJcblxyXG5jb25zdCBGSUVMRF9ERUZBVUxUUzogeyBbazogc3RyaW5nXTogc3RyaW5nIH0gPSB7XHJcbiAgb3JnRmllbGQ6ICdvcmdfY29kZScsXHJcbiAgaWRGaWVsZDogJ3dycmxfaWQnLFxyXG4gIGdyb3VwRmllbGQ6ICd3cnJsX2dyb3VwX2lkJyxcclxuICBpc1BhcmVudEZpZWxkOiAnaXNfcGFyZW50JyxcclxuICBjaGlsZENvdW50RmllbGQ6ICdjaGlsZF9jb3VudCcsXHJcbiAga2luZEZpZWxkOiAncmVzb3VyY2Vfa2luZCcsXHJcbiAga2luZFR5cGVGaWVsZDogJ3Jlc291cmNlX2tpbmR0eXBlJyxcclxuICBuYW1lRmllbGQ6ICdpZGVudGlmaWNhdGlvbicsXHJcbiAgc3BlY0ZpZWxkOiAnc3BlY2lmaWNhdGlvbicsXHJcbiAgYm9vbUZ0RmllbGQ6ICdib29tX2Z0JyxcclxuICBzdG9yYWdlQmJsRmllbGQ6ICdzdG9yYWdlX2JibCcsXHJcbiAgcmVjb3ZlcnlCYmxGaWVsZDogJ3JlY292ZXJ5X2JibCcsXHJcbiAgcGVvcGxlRmllbGQ6ICdwZW9wbGUnLFxyXG4gIGNpdHlGaWVsZDogJ2NpdHknLFxyXG4gIHN0YXRlRmllbGQ6ICdzdGF0ZScsXHJcbiAgYWRkcmVzc0ZpZWxkOiAnYWRkcmVzcycsXHJcbiAgY29udGFjdE5hbWVGaWVsZDogJ2NvbnRhY3RfbmFtZScsXHJcbiAgY29udGFjdFBob25lRmllbGQ6ICdjb250YWN0X3Bob25lJyxcclxuICBsb2NTb3VyY2VGaWVsZDogJ2xvY19zb3VyY2UnLFxyXG59XHJcblxyXG5jb25zdCBmbGQgPSAoY2ZnOiBSZXNvdXJjZUxheWVyQ29uZmlnLCBrZXk6IHN0cmluZykgPT5cclxuICAoY2ZnIGFzIGFueSk/LltrZXldIHx8IEZJRUxEX0RFRkFVTFRTW2tleV1cclxuXHJcbmludGVyZmFjZSBSb3cge1xyXG4gIG9pZDogbnVtYmVyXHJcbiAgb3JnOiBzdHJpbmdcclxuICB3cnJsSWQ6IHN0cmluZ1xyXG4gIGdyb3VwSWQ6IHN0cmluZ1xyXG4gIGlzUGFyZW50OiBib29sZWFuXHJcbiAgY2hpbGRDb3VudDogbnVtYmVyXHJcbiAga2luZDogc3RyaW5nXHJcbiAga2luZFR5cGU6IHN0cmluZ1xyXG4gIG5hbWU6IHN0cmluZ1xyXG4gIHNwZWM6IHN0cmluZ1xyXG4gIGJvb21GdDogbnVtYmVyXHJcbiAgc3RvcmFnZUJibDogbnVtYmVyXHJcbiAgcmVjb3ZlcnlCYmw6IG51bWJlclxyXG4gIHBlb3BsZTogbnVtYmVyXHJcbiAgY2l0eTogc3RyaW5nXHJcbiAgc3RhdGU6IHN0cmluZ1xyXG4gIGFkZHJlc3M6IHN0cmluZ1xyXG4gIGNvbnRhY3ROYW1lOiBzdHJpbmdcclxuICBjb250YWN0UGhvbmU6IHN0cmluZ1xyXG4gIGxvY1NvdXJjZTogc3RyaW5nXHJcbiAgbGF0OiBudW1iZXJcclxuICBsb246IG51bWJlclxyXG4gIGRpc3RNaTogbnVtYmVyXHJcbn1cclxuXHJcbmludGVyZmFjZSBSb3V0ZVJlc3VsdCB7XHJcbiAgcm9hZE1pOiBudW1iZXJcclxuICBtaW51dGVzOiBudW1iZXJcclxuICBlc3RpbWF0ZWQ6IGJvb2xlYW4gICAgICAgICAgLy8gdHJ1ZSA9IHN0cmFpZ2h0LWxpbmUgZmFsbGJhY2ssIG5vIHJvYWQgc29sdmVcclxuICBub3RlPzogc3RyaW5nXHJcbn1cclxuXHJcbmNvbnN0IFJfRUFSVEhfTUkgPSAzOTU4LjggICAvLyBtYXRjaGVzIGJuc2YtYXNzZXQtcmVhZGluZXNzL3dlYmFwcCBkaXN0TWkoKVxyXG5cclxuZnVuY3Rpb24gaGF2ZXJzaW5lTWkoYUxhdDogbnVtYmVyLCBhTG9uOiBudW1iZXIsIGJMYXQ6IG51bWJlciwgYkxvbjogbnVtYmVyKTogbnVtYmVyIHtcclxuICBjb25zdCByYWQgPSBNYXRoLlBJIC8gMTgwXHJcbiAgY29uc3QgZExhdCA9IChiTGF0IC0gYUxhdCkgKiByYWRcclxuICBjb25zdCBkTG9uID0gKGJMb24gLSBhTG9uKSAqIHJhZFxyXG4gIGNvbnN0IHMgPSBNYXRoLnNpbihkTGF0IC8gMikgKiogMiArXHJcbiAgICBNYXRoLmNvcyhhTGF0ICogcmFkKSAqIE1hdGguY29zKGJMYXQgKiByYWQpICogTWF0aC5zaW4oZExvbiAvIDIpICoqIDJcclxuICByZXR1cm4gMiAqIFJfRUFSVEhfTUkgKiBNYXRoLmFzaW4oTWF0aC5zcXJ0KHMpKVxyXG59XHJcblxyXG5jb25zdCBmbXRIcnMgPSAobWluOiBudW1iZXIpOiBzdHJpbmcgPT4ge1xyXG4gIGlmICghaXNGaW5pdGUobWluKSkgcmV0dXJuICfigJQnXHJcbiAgY29uc3QgaCA9IE1hdGguZmxvb3IobWluIC8gNjApXHJcbiAgY29uc3QgbSA9IE1hdGgucm91bmQobWluICUgNjApXHJcbiAgcmV0dXJuIGggPyBgJHtofSBoICR7bX0gbWAgOiBgJHttfSBtYFxyXG59XHJcblxyXG4vKiogU1FMIHN0cmluZyBsaXRlcmFsIOKAlCBXUlJMIGZyZWUgdGV4dCBpcyBmdWxsIG9mIGFwb3N0cm9waGVzIChPJ0JyaWVuIEJvb20pLiAqL1xyXG5jb25zdCBxID0gKHM6IHN0cmluZykgPT4gYCcke1N0cmluZyhzKS5yZXBsYWNlKC8nL2csIFwiJydcIil9J2BcclxuXHJcbmNvbnN0IFdpZGdldCA9IChwcm9wczogQWxsV2lkZ2V0UHJvcHM8SU1Db25maWc+KSA9PiB7XHJcbiAgY29uc3QgY2ZnID0gcHJvcHMuY29uZmlnXHJcbiAgLy8gTVVTVCBiZSBtZW1vaXplZC4gYGFzTXV0YWJsZSh7ZGVlcDp0cnVlfSlgIG1pbnRzIGEgTkVXIG9iamVjdCBldmVyeSByZW5kZXI7XHJcbiAgLy8gd2hlbiB0aGF0IG9iamVjdCB3YXMgYSBkZXBlbmRlbmN5IG9mIHRoZSBmYWNldCBlZmZlY3QgYmVsb3csIHRoZSBlZmZlY3RcclxuICAvLyByZS1yYW4gb24gZXZlcnkgcmVuZGVyLCBhbmQgaXRzIHNldEZhY2V0cygpIGNhdXNlZCB0aGUgbmV4dCByZW5kZXIg4oCUIGFuXHJcbiAgLy8gaW5maW5pdGUgcmVuZGVyLT5mZXRjaC0+cmVuZGVyIGxvb3AgdGhhdCBmaXJlZCB+MjQgQUdPTCBxdWVyaWVzIGEgc2Vjb25kXHJcbiAgLy8gYW5kIGxlYWtlZCBhIEZlYXR1cmVMYXllciBwZXIgcGFzcy4gTWVhc3VyZWQgbGl2ZTogMSw0NDcgcmVxdWVzdHMgaW4gNjBzXHJcbiAgLy8gd2hpbGUgY29tcGxldGVseSBpZGxlLiBLZXkgZXZlcnl0aGluZyBvZmYgdGhlIGNvbmZpZydzIG93biBpZGVudGl0eS5cclxuICBjb25zdCBsYXllckNmZyA9IFJlYWN0LnVzZU1lbW8oXHJcbiAgICAoKSA9PiAoY2ZnLnJlc291cmNlTGF5ZXI/LmFzTXV0YWJsZT8uKHsgZGVlcDogdHJ1ZSB9KSA/PyBjZmcucmVzb3VyY2VMYXllcikgYXMgUmVzb3VyY2VMYXllckNvbmZpZyxcclxuICAgIFtjZmcucmVzb3VyY2VMYXllcl0sXHJcbiAgKVxyXG4gIGNvbnN0IHNwZWVkTXBoID0gY2ZnLnNwZWVkTXBoID8/IDM1XHJcbiAgY29uc3QgcHJlc2V0cyA9IFJlYWN0LnVzZU1lbW8oXHJcbiAgICAoKSA9PiAoY2ZnLnJhZGl1c1ByZXNldHM/LmFzTXV0YWJsZT8uKCkgPz8gY2ZnLnJhZGl1c1ByZXNldHMgPz8gWzI1LCA1MCwgMTAwLCAyNTBdKSBhcyBudW1iZXJbXSxcclxuICAgIFtjZmcucmFkaXVzUHJlc2V0c10sXHJcbiAgKVxyXG5cclxuICAvLyBzaGFyZWQgbWFwIGJpbmRpbmc7IGEgdmlldyBjaGFuZ2UgZGV0YWNoZXMgYW55IGFybWVkIG9yaWdpbiBjbGlja1xyXG4gIGNvbnN0IHsgam12LCBiaW5kaW5nOiBtYXBCaW5kaW5nLCB3YXJuaW5nOiBtYXBXYXJuaW5nIH0gPSB1c2VNYXBWaWV3KHByb3BzLCB7XHJcbiAgICBvbkNoYW5nZTogKCkgPT4gZGlzYXJtKCdNYXAgY2hhbmdlZCDigJQgc2V0IHRoZSBzZWFyY2ggb3JpZ2luIGFnYWluLicpLFxyXG4gIH0pXHJcbiAgY29uc3QgW2FybWluZywgc2V0QXJtaW5nXSA9IHVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtidXN5LCBzZXRCdXN5XSA9IHVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtvcmlnaW4sIHNldE9yaWdpbl0gPSB1c2VTdGF0ZTx7IGxhdDogbnVtYmVyLCBsb246IG51bWJlciB9PihudWxsKVxyXG4gIGNvbnN0IFtyYWRpdXNNaSwgc2V0UmFkaXVzTWldID0gdXNlU3RhdGU8bnVtYmVyPihjZmcuZGVmYXVsdFJhZGl1c01pID8/IDEwMClcclxuICBjb25zdCBbdGV4dCwgc2V0VGV4dF0gPSB1c2VTdGF0ZSgnJylcclxuICBjb25zdCBba2luZCwgc2V0S2luZF0gPSB1c2VTdGF0ZSgnJylcclxuICBjb25zdCBba2luZFR5cGUsIHNldEtpbmRUeXBlXSA9IHVzZVN0YXRlKCcnKVxyXG4gIGNvbnN0IFt0cmFpbGVyc09ubHksIHNldFRyYWlsZXJzT25seV0gPSB1c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbcm93cywgc2V0Um93c10gPSB1c2VTdGF0ZTxSb3dbXT4obnVsbClcclxuICBjb25zdCBbc3RhdHVzLCBzZXRTdGF0dXNdID0gdXNlU3RhdGUoJ1NldCBhIHNlYXJjaCBvcmlnaW4sIHRoZW4gc2VhcmNoLicpXHJcbiAgY29uc3QgW2ZhY2V0cywgc2V0RmFjZXRzXSA9IHVzZVN0YXRlPHsga2luZHM6IHN0cmluZ1tdLCBraW5kVHlwZXM6IHN0cmluZ1tdIH0+KHsga2luZHM6IFtdLCBraW5kVHlwZXM6IFtdIH0pXHJcbiAgY29uc3QgW2V4cGFuZGVkLCBzZXRFeHBhbmRlZF0gPSB1c2VTdGF0ZTxzdHJpbmc+KG51bGwpXHJcbiAgY29uc3QgW2NoaWxkcmVuLCBzZXRDaGlsZHJlbl0gPSB1c2VTdGF0ZTx7IFtrOiBzdHJpbmddOiBSb3dbXSB9Pih7fSlcclxuICBjb25zdCBbcm91dGVzLCBzZXRSb3V0ZXNdID0gdXNlU3RhdGU8eyBbazogc3RyaW5nXTogUm91dGVSZXN1bHQgfT4oe30pXHJcbiAgY29uc3QgW3Nob3dBbGwsIHNldFNob3dBbGxdID0gdXNlU3RhdGUoZmFsc2UpXHJcbiAgLy8gQ09QIOKGkiBSTSB3cml0ZS1iYWNrIChvbmx5IHdoZW4gdGhpcyBhcHAgc2V0cyBybUVuZHBvaW50KVxyXG4gIGNvbnN0IHJtRW5kcG9pbnQgPSBTdHJpbmcoY2ZnLnJtRW5kcG9pbnQgfHwgJycpLnRyaW0oKVxyXG4gIGNvbnN0IFtsaXN0U3RhdGUsIHNldExpc3RTdGF0ZV0gPSB1c2VTdGF0ZTx7IFtrOiBzdHJpbmddOiAnc2VuZGluZycgfCAnYWRkZWQnIHwgJ2R1cGxpY2F0ZScgfCAnZXJyb3InIH0+KHt9KVxyXG4gIGNvbnN0IFtsaXN0VGFyZ2V0LCBzZXRMaXN0VGFyZ2V0XSA9IHVzZVN0YXRlPHN0cmluZz4oJycpXHJcblxyXG4gIGNvbnN0IGxheWVyUmVmID0gdXNlUmVmPF9fZXNyaS5HcmFwaGljc0xheWVyPihudWxsKVxyXG4gIGNvbnN0IGNsaWNrSGFuZGxlUmVmID0gdXNlUmVmPF9fZXNyaS5IYW5kbGU+KG51bGwpXHJcbiAgY29uc3QgYXJtaW5nUmVmID0gdXNlUmVmKGZhbHNlKSAgIC8vIG1pcnJvcnMgYGFybWluZ2AgZm9yIGNvZGUgdGhhdCBydW5zIG91dHNpZGUgUmVhY3QgKGNsb3NlLCB1bm1vdW50KVxyXG4gIGNvbnN0IHJ1blJlZiA9IHVzZVJlZigwKSAgIC8vIGd1YXJkcyBhZ2FpbnN0IGEgc3RhbGUgc2VhcmNoIHBhaW50aW5nIG92ZXIgYSBuZXdlciBvbmVcclxuXHJcbiAgY29uc3QgZ2Z4ID0gKHZpZXc6IF9fZXNyaS5NYXBWaWV3KSA9PiB7XHJcbiAgICBpZiAoIWxheWVyUmVmLmN1cnJlbnQpIHtcclxuICAgICAgbGF5ZXJSZWYuY3VycmVudCA9IG5ldyBHcmFwaGljc0xheWVyKHsgdGl0bGU6ICdSZXNvdXJjZSBzZWFyY2ggKGVwaGVtZXJhbCknLCBsaXN0TW9kZTogJ2hpZGUnIH0pXHJcbiAgICAgIHZpZXcubWFwLmFkZChsYXllclJlZi5jdXJyZW50KVxyXG4gICAgfVxyXG4gICAgcmV0dXJuIGxheWVyUmVmLmN1cnJlbnRcclxuICB9XHJcblxyXG4gIC8vIE9uZSBGZWF0dXJlTGF5ZXIgcGVyIFVSTCBmb3IgdGhlIHdpZGdldCdzIGxpZmV0aW1lLiBJdCB1c2VkIHRvIGJlIGEgZnJlc2hcclxuICAvLyBgbmV3IEZlYXR1cmVMYXllciguLi4pYCBvbiBldmVyeSBjYWxsIOKAlCBlYWNoIG9uZSBsb2FkaW5nIGFuZCByZXRhaW5pbmdcclxuICAvLyBzZXJ2aWNlIG1ldGFkYXRhIGZvciBhbiAxMS44ay1wb2ludCBsYXllciwgbm9uZSBvZiB0aGVtIGRlc3Ryb3llZC5cclxuICBjb25zdCBmbFJlZiA9IHVzZVJlZjx7IHVybDogc3RyaW5nLCBsYXllcjogX19lc3JpLkZlYXR1cmVMYXllciB9PihudWxsKVxyXG4gIGNvbnN0IHVybCA9IGxheWVyQ2ZnPy51cmxcclxuICBjb25zdCBmZWF0dXJlTGF5ZXIgPSB1c2VDYWxsYmFjaygoKSA9PiB7XHJcbiAgICBpZiAoIXVybCkgcmV0dXJuIG51bGxcclxuICAgIGlmIChmbFJlZi5jdXJyZW50Py51cmwgIT09IHVybCkge1xyXG4gICAgICB0cnkgeyBmbFJlZi5jdXJyZW50Py5sYXllcj8uZGVzdHJveSgpIH0gY2F0Y2ggKGUpIHt9XHJcbiAgICAgIGZsUmVmLmN1cnJlbnQgPSB7IHVybCwgbGF5ZXI6IG5ldyBGZWF0dXJlTGF5ZXIoeyB1cmwgfSkgfVxyXG4gICAgfVxyXG4gICAgcmV0dXJuIGZsUmVmLmN1cnJlbnQubGF5ZXJcclxuICB9LCBbdXJsXSlcclxuXHJcbiAgLy8gLS0tLSBmYWNldHM6IGRpc3RpbmN0IGtpbmRzIC8gdHlwZSBjb2RlcywgZmV0Y2hlZCBPTkNFIHBlciBsYXllciB1cmwgLS0tLVxyXG4gIGNvbnN0IHdoZXJlQ2ZnID0gbGF5ZXJDZmc/LndoZXJlIHx8ICcxPTEnXHJcbiAgY29uc3Qga2luZEYgPSBmbGQobGF5ZXJDZmcsICdraW5kRmllbGQnKVxyXG4gIGNvbnN0IGtpbmRUeXBlRiA9IGZsZChsYXllckNmZywgJ2tpbmRUeXBlRmllbGQnKVxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBjb25zdCBmbCA9IGZlYXR1cmVMYXllcigpXHJcbiAgICBpZiAoIWZsKSByZXR1cm5cclxuICAgIGxldCBkZWFkID0gZmFsc2VcclxuICAgIGNvbnN0IGRpc3RpbmN0ID0gYXN5bmMgKGZpZWxkOiBzdHJpbmcpID0+IHtcclxuICAgICAgY29uc3QgcXkgPSBmbC5jcmVhdGVRdWVyeSgpXHJcbiAgICAgIHF5LndoZXJlID0gd2hlcmVDZmdcclxuICAgICAgcXkub3V0RmllbGRzID0gW2ZpZWxkXVxyXG4gICAgICBxeS5yZXR1cm5EaXN0aW5jdFZhbHVlcyA9IHRydWVcclxuICAgICAgcXkucmV0dXJuR2VvbWV0cnkgPSBmYWxzZVxyXG4gICAgICBxeS5vcmRlckJ5RmllbGRzID0gW2ZpZWxkXVxyXG4gICAgICBjb25zdCBmcyA9IGF3YWl0IGZsLnF1ZXJ5RmVhdHVyZXMocXkpXHJcbiAgICAgIHJldHVybiBmcy5mZWF0dXJlcy5tYXAoKGYpID0+IGYuYXR0cmlidXRlc1tmaWVsZF0pLmZpbHRlcigodikgPT4gdiAhPSBudWxsICYmIFN0cmluZyh2KS50cmltKCkpXHJcbiAgICB9XHJcbiAgICBQcm9taXNlLmFsbChbZGlzdGluY3Qoa2luZEYpLCBkaXN0aW5jdChraW5kVHlwZUYpXSlcclxuICAgICAgLnRoZW4oKFtraW5kcywga2luZFR5cGVzXSkgPT4ge1xyXG4gICAgICAgIGlmIChkZWFkKSByZXR1cm5cclxuICAgICAgICAvLyBvbmx5IHNldCBzdGF0ZSB3aGVuIHRoZSB2YWx1ZXMgYWN0dWFsbHkgY2hhbmdlZCwgc28gYSBzdHJheSByZS1yZW5kZXJcclxuICAgICAgICAvLyBjYW4gbmV2ZXIgcmVzdGFydCB0aGUgY3ljbGVcclxuICAgICAgICBzZXRGYWNldHMoKHByZXYpID0+XHJcbiAgICAgICAgICAocHJldi5raW5kcy5qb2luKCdcdTAwMDEnKSA9PT0ga2luZHMuam9pbignXHUwMDAxJykgJiZcclxuICAgICAgICAgICBwcmV2LmtpbmRUeXBlcy5qb2luKCdcdTAwMDEnKSA9PT0ga2luZFR5cGVzLmpvaW4oJ1x1MDAwMScpKVxyXG4gICAgICAgICAgICA/IHByZXZcclxuICAgICAgICAgICAgOiB7IGtpbmRzLCBraW5kVHlwZXMgfSlcclxuICAgICAgfSlcclxuICAgICAgLmNhdGNoKCgpID0+IHsgLyogZmFjZXQgZHJvcGRvd25zIGp1c3Qgc3RheSBlbXB0eTsgZnJlZSB0ZXh0IHN0aWxsIHdvcmtzICovIH0pXHJcbiAgICByZXR1cm4gKCkgPT4geyBkZWFkID0gdHJ1ZSB9XHJcbiAgICAvLyBrZXllZCBvbiBwcmltaXRpdmVzIG9ubHkg4oCUIG5ldmVyIG9uIGFuIG9iamVjdCBpZGVudGl0eVxyXG4gIH0sIFtmZWF0dXJlTGF5ZXIsIHdoZXJlQ2ZnLCBraW5kRiwga2luZFR5cGVGXSlcclxuXHJcbiAgLy8gLS0tLSBkcmF3aW5nIC0tLS1cclxuICAvKiogUmVtb3ZlIGV2ZXJ5IGdyYXBoaWMgY2FycnlpbmcgdGhlIGdpdmVuIGF0dHJpYnV0ZSB0YWcgKGlzT3JpZ2luIC8gaXNSZXN1bHQgLyBpc1JvdXRlKS4gKi9cclxuICBjb25zdCBkcm9wVGFnZ2VkID0gKGc6IF9fZXNyaS5HcmFwaGljc0xheWVyLCB0YWc6IHN0cmluZykgPT4ge1xyXG4gICAgZy5yZW1vdmVNYW55KGcuZ3JhcGhpY3MuZmlsdGVyKCh4OiBhbnkpID0+ICEheC5hdHRyaWJ1dGVzPy5bdGFnXSkudG9BcnJheSgpKVxyXG4gIH1cclxuXHJcbiAgLy8gRWFjaCBraW5kIG9mIGdyYXBoaWMgaXMgdGFnZ2VkIGFuZCByZXBsYWNlZCBpbmRlcGVuZGVudGx5LCBzbyBhIHJhZGl1c1xyXG4gIC8vIGNoYW5nZSByZWRyYXdzIHRoZSBjaXJjbGUgd2l0aG91dCB3aXBpbmcgdGhlIHJlc3VsdHMgb3IgYSBzb2x2ZWQgcm91dGUsXHJcbiAgLy8gYW5kIGEgbmV3IHNlYXJjaCByZXBsYWNlcyB0aGUgbWFya2VycyB3aXRob3V0IHRvdWNoaW5nIHRoZSBvcmlnaW4uXHJcbiAgY29uc3QgZHJhd09yaWdpbiA9ICh2aWV3OiBfX2VzcmkuTWFwVmlldywgbGF0OiBudW1iZXIsIGxvbjogbnVtYmVyLCBtaTogbnVtYmVyKSA9PiB7XHJcbiAgICBjb25zdCBnID0gZ2Z4KHZpZXcpXHJcbiAgICBkcm9wVGFnZ2VkKGcsICdpc09yaWdpbicpXHJcbiAgICBjb25zdCBwdCA9IG5ldyBQb2ludCh7IGxhdGl0dWRlOiBsYXQsIGxvbmdpdHVkZTogbG9uIH0pXHJcbiAgICAvLyB0aGUgcmFkaXVzIHRoZSB1c2VyIGlzIGFjdHVhbGx5IHNlYXJjaGluZywgZHJhd24gc28gaXQgY2FuIGJlIGFyZ3VlZCB3aXRoXHJcbiAgICBjb25zdCBjaXJjbGUgPSBnZW9kZXNpY0J1ZmZlcihwdCwgbWksICdtaWxlcycpIGFzIF9fZXNyaS5Qb2x5Z29uXHJcbiAgICBsZXQgYXQgPSAwXHJcbiAgICBpZiAoY2lyY2xlKSB7XHJcbiAgICAgIC8vIGluc2VydGVkIGF0IHRoZSBib3R0b20gc28gbWFya2VycyBhbmQgdGhlIHJvdXRlIHN0YXkgb24gdG9wIG9mIHRoZSBmaWxsXHJcbiAgICAgIGcuZ3JhcGhpY3MuYWRkKG5ldyBHcmFwaGljKHtcclxuICAgICAgICBnZW9tZXRyeTogY2lyY2xlLFxyXG4gICAgICAgIHN5bWJvbDoge1xyXG4gICAgICAgICAgdHlwZTogJ3NpbXBsZS1maWxsJyxcclxuICAgICAgICAgIGNvbG9yOiBbMjM2LCAzNSwgNDEsIDAuMDddLFxyXG4gICAgICAgICAgb3V0bGluZTogeyBjb2xvcjogWzIzNiwgMzUsIDQxLCAwLjg1XSwgd2lkdGg6IDEuNSwgc3R5bGU6ICdkYXNoJyB9LFxyXG4gICAgICAgIH0gYXMgYW55LFxyXG4gICAgICAgIGF0dHJpYnV0ZXM6IHsgaXNPcmlnaW46IHRydWUgfSxcclxuICAgICAgfSksIGF0KyspXHJcbiAgICB9XHJcbiAgICBnLmdyYXBoaWNzLmFkZChuZXcgR3JhcGhpYyh7XHJcbiAgICAgIGdlb21ldHJ5OiBwdCxcclxuICAgICAgc3ltYm9sOiB7XHJcbiAgICAgICAgdHlwZTogJ3NpbXBsZS1tYXJrZXInLCBzdHlsZTogJ3gnLCBzaXplOiAxNCxcclxuICAgICAgICBvdXRsaW5lOiB7IGNvbG9yOiBbMjM2LCAzNSwgNDFdLCB3aWR0aDogMi41IH0sXHJcbiAgICAgIH0gYXMgYW55LFxyXG4gICAgICBhdHRyaWJ1dGVzOiB7IGlzT3JpZ2luOiB0cnVlLCB0aXRsZTogJ1NlYXJjaCBvcmlnaW4nIH0sXHJcbiAgICAgIHBvcHVwVGVtcGxhdGU6IHsgdGl0bGU6ICdTZWFyY2ggb3JpZ2luJywgY29udGVudDogYCR7bGF0LnRvRml4ZWQoNSl9LCAke2xvbi50b0ZpeGVkKDUpfSDCtyAke21pfSBtaSByYWRpdXNgIH0gYXMgYW55LFxyXG4gICAgfSksIGF0KVxyXG4gIH1cclxuXHJcbiAgY29uc3QgZHJhd1Jlc3VsdHMgPSAodmlldzogX19lc3JpLk1hcFZpZXcsIGxpc3Q6IFJvd1tdKSA9PiB7XHJcbiAgICBjb25zdCBnID0gZ2Z4KHZpZXcpXHJcbiAgICBkcm9wVGFnZ2VkKGcsICdpc1Jlc3VsdCcpXHJcbiAgICBsaXN0LmZvckVhY2goKHIpID0+IHtcclxuICAgICAgZy5hZGQobmV3IEdyYXBoaWMoe1xyXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgUG9pbnQoeyBsYXRpdHVkZTogci5sYXQsIGxvbmdpdHVkZTogci5sb24gfSksXHJcbiAgICAgICAgc3ltYm9sOiB7XHJcbiAgICAgICAgICB0eXBlOiAnc2ltcGxlLW1hcmtlcicsIHN0eWxlOiAnY2lyY2xlJywgc2l6ZTogOCxcclxuICAgICAgICAgIGNvbG9yOiByLmlzUGFyZW50ID8gWzU4LCA2MCwgNjAsIDIzMF0gOiBbMCwgMTIxLCAxOTMsIDIwMF0sXHJcbiAgICAgICAgICBvdXRsaW5lOiB7IGNvbG9yOiBbMjU1LCAyNTUsIDI1NV0sIHdpZHRoOiAxIH0sXHJcbiAgICAgICAgfSBhcyBhbnksXHJcbiAgICAgICAgYXR0cmlidXRlczogeyBpc1Jlc3VsdDogdHJ1ZSB9LFxyXG4gICAgICAgIHBvcHVwVGVtcGxhdGU6IHtcclxuICAgICAgICAgIHRpdGxlOiByLm5hbWUgfHwgci53cnJsSWQsXHJcbiAgICAgICAgICBjb250ZW50OlxyXG4gICAgICAgICAgICBgPGI+JHtyLm9yZ308L2I+IMK3ICR7ci5raW5kfSR7ci5raW5kVHlwZSA/IGAgKCR7ci5raW5kVHlwZX0pYCA6ICcnfTxicj5gICtcclxuICAgICAgICAgICAgKHIuc3BlYyA/IGAke3Iuc3BlY308YnI+YCA6ICcnKSArXHJcbiAgICAgICAgICAgIGAke3IuZGlzdE1pLnRvRml4ZWQoMSl9IG1pIHN0cmFpZ2h0LWxpbmU8YnI+YCArXHJcbiAgICAgICAgICAgIGAke1tyLmFkZHJlc3MsIHIuY2l0eSwgci5zdGF0ZV0uZmlsdGVyKEJvb2xlYW4pLmpvaW4oJywgJyl9PGJyPmAgK1xyXG4gICAgICAgICAgICAoci5jb250YWN0TmFtZSA/IGBDb250YWN0OiAke3IuY29udGFjdE5hbWV9ICR7ci5jb250YWN0UGhvbmUgfHwgJyd9YCA6ICcnKSxcclxuICAgICAgICB9IGFzIGFueSxcclxuICAgICAgfSkpXHJcbiAgICB9KVxyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogRGV0YWNoIHRoZSBvcmlnaW4tY2xpY2sgaGFuZGxlci4gYHdoeWAgaXMgc2hvd24gYXMgdGhlIHN0YXR1cyBvbmx5IGlmIHdlXHJcbiAgICogd2VyZSBhY3R1YWxseSBhcm1lZCwgc28gY2FsbGluZyB0aGlzIGRlZmVuc2l2ZWx5IGlzIGZyZWUuIFdvcmtzIGVudGlyZWx5XHJcbiAgICogdGhyb3VnaCByZWZzIHNvIHRoZSBwYW5lbC1jbG9zZSBhbmQgdW5tb3VudCBwYXRocyBjYW4gdXNlIGl0IHRvby5cclxuICAgKi9cclxuICBjb25zdCBkaXNhcm0gPSB1c2VDYWxsYmFjaygod2h5Pzogc3RyaW5nKSA9PiB7XHJcbiAgICBpZiAoY2xpY2tIYW5kbGVSZWYuY3VycmVudCkgeyBjbGlja0hhbmRsZVJlZi5jdXJyZW50LnJlbW92ZSgpOyBjbGlja0hhbmRsZVJlZi5jdXJyZW50ID0gbnVsbCB9XHJcbiAgICBpZiAoYXJtaW5nUmVmLmN1cnJlbnQpIHtcclxuICAgICAgYXJtaW5nUmVmLmN1cnJlbnQgPSBmYWxzZVxyXG4gICAgICBzZXRBcm1pbmcoZmFsc2UpXHJcbiAgICAgIGlmICh3aHkpIHNldFN0YXR1cyh3aHkpXHJcbiAgICB9XHJcbiAgfSwgW10pXHJcblxyXG4gIGNvbnN0IGNsZWFyQWxsID0gKCkgPT4ge1xyXG4gICAgZGlzYXJtKClcclxuICAgIGlmIChsYXllclJlZi5jdXJyZW50KSBsYXllclJlZi5jdXJyZW50LnJlbW92ZUFsbCgpXHJcbiAgICBzZXRPcmlnaW4obnVsbCk7IHNldFJvd3MobnVsbCk7IHNldFJvdXRlcyh7fSk7IHNldENoaWxkcmVuKHt9KTsgc2V0RXhwYW5kZWQobnVsbCk7IHNldExpc3RTdGF0ZSh7fSlcclxuICAgIHNldFN0YXR1cygnQ2xlYXJlZC4gU2V0IGEgc2VhcmNoIG9yaWdpbiB0byBzdGFydCBhZ2Fpbi4nKVxyXG4gIH1cclxuXHJcbiAgdXNlRWZmZWN0KCgpID0+IHsgYXBwbHlQYW5lbEhlYWRlclRoZW1lKCkgfSwgW10pXHJcblxyXG4gIHVzZUVmZmVjdCgoKSA9PiAoKSA9PiB7XHJcbiAgICBkaXNhcm0oKVxyXG4gICAgLy8gTGF5ZXIuZGVzdHJveSgpIGFsc28gcmVtb3ZlcyBpdCBmcm9tIGl0cyBwYXJlbnQgbWFwXHJcbiAgICBpZiAobGF5ZXJSZWYuY3VycmVudCkgeyB0cnkgeyBsYXllclJlZi5jdXJyZW50LmRlc3Ryb3koKSB9IGNhdGNoIChlKSB7fSB9XHJcbiAgICBsYXllclJlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgdHJ5IHsgZmxSZWYuY3VycmVudD8ubGF5ZXI/LmRlc3Ryb3koKSB9IGNhdGNoIChlKSB7fVxyXG4gICAgZmxSZWYuY3VycmVudCA9IG51bGxcclxuICB9LCBbZGlzYXJtXSlcclxuXHJcbiAgLy8gQ2xvc2luZyB0aGUgcGFuZWwgZG9lcyBOT1QgdW5tb3VudCB0aGlzIHdpZGdldDogdGhlIFdpZGdldCBDb250cm9sbGVyXHJcbiAgLy8gcmVuZGVycyBob3N0ZWQgd2lkZ2V0cyB3aXRoIGtlZXBNb3VudDp0cnVlLCBzbyBhIGNsb3NlIG9ubHkgZmxpcHNcclxuICAvLyBwcm9wcy5zdGF0ZSB0byBDTE9TRUQgKHRoZSBwcmVzZW50YXRpb24tbW9kZSB3aWRnZXQgbGVhcm5lZCB0aGlzIHRoZSBoYXJkXHJcbiAgLy8gd2F5KS4gTGVmdCBhbG9uZSwgYW4gYXJtZWQgb3JpZ2luIGNsaWNrIHdvdWxkIHN1cnZpdmUgdGhlIGNsb3NlIGFuZCBlYXRcclxuICAvLyB0aGUgdXNlcidzIG5leHQgbWFwIGNsaWNrLiBwcm9wcy5zdGF0ZSBpcyB1bmRlZmluZWQgb3V0c2lkZSBhIGNvbnRyb2xsZXJcclxuICAvLyDigJQgdHJlYXQgdGhhdCBhcyBvcGVuLlxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBjb25zdCBzdCA9IHByb3BzLnN0YXRlXHJcbiAgICBpZiAoc3QgIT09IFdpZGdldFN0YXRlLkNsb3NlZCAmJiBzdCAhPT0gV2lkZ2V0U3RhdGUuSGlkZGVuKSByZXR1cm5cclxuICAgIGRpc2FybShvcmlnaW5cclxuICAgICAgPyBgT3JpZ2luICR7b3JpZ2luLmxhdC50b0ZpeGVkKDQpfSwgJHtvcmlnaW4ubG9uLnRvRml4ZWQoNCl9IMK3ICR7cmFkaXVzTWl9IG1pLiBTZWFyY2ggd2hlbiByZWFkeS5gXHJcbiAgICAgIDogJ1NldCBhIHNlYXJjaCBvcmlnaW4sIHRoZW4gc2VhcmNoLicpXHJcbiAgfSwgW3Byb3BzLnN0YXRlLCBkaXNhcm0sIG9yaWdpbiwgcmFkaXVzTWldKVxyXG5cclxuICAvLyAtLS0tIG9yaWdpbiAtLS0tXHJcbiAgY29uc3QgYXJtQ2xpY2sgPSB1c2VDYWxsYmFjaygoKSA9PiB7XHJcbiAgICBpZiAoIWptdiB8fCBhcm1pbmcpIHJldHVyblxyXG4gICAgYXJtaW5nUmVmLmN1cnJlbnQgPSB0cnVlXHJcbiAgICBzZXRBcm1pbmcodHJ1ZSlcclxuICAgIHNldFN0YXR1cygnQ2xpY2sgdGhlIHNlYXJjaCBvcmlnaW4gb24gdGhlIG1hcOKApicpXHJcbiAgICBjbGlja0hhbmRsZVJlZi5jdXJyZW50ID0gam12LnZpZXcub24oJ2NsaWNrJywgKGV2dCkgPT4ge1xyXG4gICAgICBjbGlja0hhbmRsZVJlZi5jdXJyZW50Py5yZW1vdmUoKVxyXG4gICAgICBjbGlja0hhbmRsZVJlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgICBhcm1pbmdSZWYuY3VycmVudCA9IGZhbHNlXHJcbiAgICAgIHNldEFybWluZyhmYWxzZSlcclxuICAgICAgY29uc3QgbGF0ID0gZXZ0Lm1hcFBvaW50LmxhdGl0dWRlLCBsb24gPSBldnQubWFwUG9pbnQubG9uZ2l0dWRlXHJcbiAgICAgIGNvbnN0IHZpZXcgPSBqbXYudmlldyBhcyBfX2VzcmkuTWFwVmlld1xyXG4gICAgICBzZXRPcmlnaW4oeyBsYXQsIGxvbiB9KVxyXG4gICAgICBzZXRSb3dzKG51bGwpOyBzZXRSb3V0ZXMoe30pOyBzZXRDaGlsZHJlbih7fSk7IHNldEV4cGFuZGVkKG51bGwpXHJcbiAgICAgIGdmeCh2aWV3KS5yZW1vdmVBbGwoKSAgICAgICAgLy8gYSBuZXcgb3JpZ2luIGludmFsaWRhdGVzIG9sZCBtYXJrZXJzIGFuZCByb3V0ZXNcclxuICAgICAgZHJhd09yaWdpbih2aWV3LCBsYXQsIGxvbiwgcmFkaXVzTWkpXHJcbiAgICAgIHNldFN0YXR1cyhgT3JpZ2luICR7bGF0LnRvRml4ZWQoNCl9LCAke2xvbi50b0ZpeGVkKDQpfSDCtyAke3JhZGl1c01pfSBtaS4gU2VhcmNoIHdoZW4gcmVhZHkuYClcclxuICAgIH0pXHJcbiAgfSwgW2ptdiwgYXJtaW5nLCByYWRpdXNNaV0pXHJcblxyXG4gIC8vIHJlZHJhdyB0aGUgY2lyY2xlIHdoZW5ldmVyIHRoZSByYWRpdXMgY2hhbmdlcyBzbyBpdCBhbHdheXMgbWF0Y2hlcyB0aGUgbnVtYmVyXHJcbiAgdXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGlmIChvcmlnaW4gJiYgam12KSB7XHJcbiAgICAgIGRyYXdPcmlnaW4oam12LnZpZXcgYXMgX19lc3JpLk1hcFZpZXcsIG9yaWdpbi5sYXQsIG9yaWdpbi5sb24sIHJhZGl1c01pKVxyXG4gICAgICBpZiAocm93cykgZHJhd1Jlc3VsdHMoam12LnZpZXcgYXMgX19lc3JpLk1hcFZpZXcsIHJvd3MpXHJcbiAgICB9XHJcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaG9va3MvZXhoYXVzdGl2ZS1kZXBzXHJcbiAgfSwgW3JhZGl1c01pXSlcclxuXHJcbiAgLy8gLS0tLSBzZWFyY2ggLS0tLVxyXG4gIGNvbnN0IGJ1aWxkV2hlcmUgPSAoKTogc3RyaW5nID0+IHtcclxuICAgIGNvbnN0IHBhcnRzOiBzdHJpbmdbXSA9IFtsYXllckNmZy53aGVyZSB8fCAnMT0xJ11cclxuICAgIGlmIChraW5kKSBwYXJ0cy5wdXNoKGAke2ZsZChsYXllckNmZywgJ2tpbmRGaWVsZCcpfSA9ICR7cShraW5kKX1gKVxyXG4gICAgaWYgKGtpbmRUeXBlKSBwYXJ0cy5wdXNoKGAke2ZsZChsYXllckNmZywgJ2tpbmRUeXBlRmllbGQnKX0gPSAke3Eoa2luZFR5cGUpfWApXHJcbiAgICBpZiAodHJhaWxlcnNPbmx5KSB7XHJcbiAgICAgIHBhcnRzLnB1c2goYCR7ZmxkKGxheWVyQ2ZnLCAnaXNQYXJlbnRGaWVsZCcpfSA9IDFgKVxyXG4gICAgICBwYXJ0cy5wdXNoKGAke2ZsZChsYXllckNmZywgJ2tpbmRGaWVsZCcpfSA9ICR7cShsYXllckNmZy50cmFpbGVyS2luZCB8fCAnVHJhaWxlcicpfWApXHJcbiAgICB9XHJcbiAgICBjb25zdCB0ID0gdGV4dC50cmltKClcclxuICAgIGlmICh0KSB7XHJcbiAgICAgIGNvbnN0IGxpa2UgPSBxKGAlJHt0fSVgKVxyXG4gICAgICBwYXJ0cy5wdXNoKCcoJyArIFtcclxuICAgICAgICBmbGQobGF5ZXJDZmcsICduYW1lRmllbGQnKSwgZmxkKGxheWVyQ2ZnLCAnc3BlY0ZpZWxkJyksXHJcbiAgICAgICAgZmxkKGxheWVyQ2ZnLCAna2luZEZpZWxkJyksIGZsZChsYXllckNmZywgJ2tpbmRUeXBlRmllbGQnKSxcclxuICAgICAgICBmbGQobGF5ZXJDZmcsICdvcmdGaWVsZCcpLCBmbGQobGF5ZXJDZmcsICdpZEZpZWxkJyksXHJcbiAgICAgIF0ubWFwKChmKSA9PiBgVVBQRVIoJHtmfSkgTElLRSBVUFBFUigke2xpa2V9KWApLmpvaW4oJyBPUiAnKSArICcpJylcclxuICAgIH1cclxuICAgIHJldHVybiBwYXJ0cy5qb2luKCcgQU5EICcpXHJcbiAgfVxyXG5cclxuICBjb25zdCB0b1JvdyA9IChmOiBhbnksIG86IHsgbGF0OiBudW1iZXIsIGxvbjogbnVtYmVyIH0pOiBSb3cgPT4ge1xyXG4gICAgY29uc3QgYSA9IGYuYXR0cmlidXRlc1xyXG4gICAgY29uc3QgZyA9IGYuZ2VvbWV0cnlcclxuICAgIGNvbnN0IGxhdCA9IGc/LmxhdGl0dWRlID8/IDAsIGxvbiA9IGc/LmxvbmdpdHVkZSA/PyAwXHJcbiAgICByZXR1cm4ge1xyXG4gICAgICAvLyBvYmplY3RJZEZpZWxkIGlzIG5vdCBpbiBvdXRGaWVsZHM7IGdldE9iamVjdElkKCkgcmVhZHMgaXQgb2ZmIHRoZVxyXG4gICAgICAvLyByZXR1cm5lZCBmZWF0dXJlJ3MgbGF5ZXIsIHRoZSBhdHRyaWJ1dGUgc2NhbiBpcyB0aGUgZmFsbGJhY2tcclxuICAgICAgb2lkOiBmLmdldE9iamVjdElkPy4oKSA/PyBhW09iamVjdC5rZXlzKGEpLmZpbmQoKGspID0+IGsudG9Mb3dlckNhc2UoKSA9PT0gJ29iamVjdGlkJykgfHwgJ29iamVjdGlkJ10sXHJcbiAgICAgIG9yZzogYVtmbGQobGF5ZXJDZmcsICdvcmdGaWVsZCcpXSB8fCAnJyxcclxuICAgICAgd3JybElkOiBTdHJpbmcoYVtmbGQobGF5ZXJDZmcsICdpZEZpZWxkJyldID8/ICcnKSxcclxuICAgICAgZ3JvdXBJZDogU3RyaW5nKGFbZmxkKGxheWVyQ2ZnLCAnZ3JvdXBGaWVsZCcpXSA/PyAnJyksXHJcbiAgICAgIGlzUGFyZW50OiAhIWFbZmxkKGxheWVyQ2ZnLCAnaXNQYXJlbnRGaWVsZCcpXSxcclxuICAgICAgY2hpbGRDb3VudDogYVtmbGQobGF5ZXJDZmcsICdjaGlsZENvdW50RmllbGQnKV0gfHwgMCxcclxuICAgICAga2luZDogYVtmbGQobGF5ZXJDZmcsICdraW5kRmllbGQnKV0gfHwgJycsXHJcbiAgICAgIGtpbmRUeXBlOiBhW2ZsZChsYXllckNmZywgJ2tpbmRUeXBlRmllbGQnKV0gfHwgJycsXHJcbiAgICAgIG5hbWU6IGFbZmxkKGxheWVyQ2ZnLCAnbmFtZUZpZWxkJyldIHx8ICcnLFxyXG4gICAgICBzcGVjOiBhW2ZsZChsYXllckNmZywgJ3NwZWNGaWVsZCcpXSB8fCAnJyxcclxuICAgICAgYm9vbUZ0OiBhW2ZsZChsYXllckNmZywgJ2Jvb21GdEZpZWxkJyldIHx8IDAsXHJcbiAgICAgIHN0b3JhZ2VCYmw6IGFbZmxkKGxheWVyQ2ZnLCAnc3RvcmFnZUJibEZpZWxkJyldIHx8IDAsXHJcbiAgICAgIHJlY292ZXJ5QmJsOiBhW2ZsZChsYXllckNmZywgJ3JlY292ZXJ5QmJsRmllbGQnKV0gfHwgMCxcclxuICAgICAgcGVvcGxlOiBhW2ZsZChsYXllckNmZywgJ3Blb3BsZUZpZWxkJyldIHx8IDAsXHJcbiAgICAgIGNpdHk6IGFbZmxkKGxheWVyQ2ZnLCAnY2l0eUZpZWxkJyldIHx8ICcnLFxyXG4gICAgICBzdGF0ZTogYVtmbGQobGF5ZXJDZmcsICdzdGF0ZUZpZWxkJyldIHx8ICcnLFxyXG4gICAgICBhZGRyZXNzOiBhW2ZsZChsYXllckNmZywgJ2FkZHJlc3NGaWVsZCcpXSB8fCAnJyxcclxuICAgICAgY29udGFjdE5hbWU6IGFbZmxkKGxheWVyQ2ZnLCAnY29udGFjdE5hbWVGaWVsZCcpXSB8fCAnJyxcclxuICAgICAgY29udGFjdFBob25lOiBhW2ZsZChsYXllckNmZywgJ2NvbnRhY3RQaG9uZUZpZWxkJyldIHx8ICcnLFxyXG4gICAgICBsb2NTb3VyY2U6IGFbZmxkKGxheWVyQ2ZnLCAnbG9jU291cmNlRmllbGQnKV0gfHwgJycsXHJcbiAgICAgIGxhdCwgbG9uLFxyXG4gICAgICBkaXN0TWk6IGhhdmVyc2luZU1pKG8ubGF0LCBvLmxvbiwgbGF0LCBsb24pLFxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgY29uc3Qgb3V0RmllbGRzID0gKCkgPT4gQXJyYXkuZnJvbShuZXcgU2V0KE9iamVjdC5rZXlzKEZJRUxEX0RFRkFVTFRTKVxyXG4gICAgLm1hcCgoaykgPT4gZmxkKGxheWVyQ2ZnLCBrKSkuZmlsdGVyKEJvb2xlYW4pKSlcclxuXHJcbiAgY29uc3Qgc2VhcmNoID0gYXN5bmMgKCkgPT4ge1xyXG4gICAgaWYgKCFvcmlnaW4gfHwgIWptdikgcmV0dXJuXHJcbiAgICBjb25zdCBmbCA9IGZlYXR1cmVMYXllcigpXHJcbiAgICBpZiAoIWZsKSB7IHNldFN0YXR1cygnTm8gcmVzb3VyY2UgbGF5ZXIgY29uZmlndXJlZCDigJQgc2V0IGl0IGluIHRoZSB3aWRnZXQgc2V0dGluZ3MuJyk7IHJldHVybiB9XHJcbiAgICBjb25zdCBydW4gPSArK3J1blJlZi5jdXJyZW50XHJcbiAgICBzZXRCdXN5KHRydWUpOyBzZXRTdGF0dXMoJ1NlYXJjaGluZ+KApicpOyBzZXRFeHBhbmRlZChudWxsKTsgc2V0Q2hpbGRyZW4oe30pOyBzZXRSb3V0ZXMoe30pOyBzZXRTaG93QWxsKGZhbHNlKVxyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgcXkgPSBmbC5jcmVhdGVRdWVyeSgpXHJcbiAgICAgIHF5LndoZXJlID0gYnVpbGRXaGVyZSgpXHJcbiAgICAgIHF5Lm91dEZpZWxkcyA9IG91dEZpZWxkcygpXHJcbiAgICAgIHF5LnJldHVybkdlb21ldHJ5ID0gdHJ1ZVxyXG4gICAgICBxeS5vdXRTcGF0aWFsUmVmZXJlbmNlID0geyB3a2lkOiA0MzI2IH0gYXMgYW55XHJcbiAgICAgIHF5Lmdlb21ldHJ5ID0gbmV3IFBvaW50KHsgbGF0aXR1ZGU6IG9yaWdpbi5sYXQsIGxvbmdpdHVkZTogb3JpZ2luLmxvbiB9KVxyXG4gICAgICBxeS5kaXN0YW5jZSA9IHJhZGl1c01pXHJcbiAgICAgIHF5LnVuaXRzID0gJ21pbGVzJ1xyXG4gICAgICBxeS5zcGF0aWFsUmVsYXRpb25zaGlwID0gJ2ludGVyc2VjdHMnXHJcbiAgICAgIHF5Lm51bSA9IGNmZy5tYXhSZXN1bHRzID8/IDIwMFxyXG4gICAgICBjb25zdCBmcyA9IGF3YWl0IGZsLnF1ZXJ5RmVhdHVyZXMocXkpXHJcbiAgICAgIGlmIChydW4gIT09IHJ1blJlZi5jdXJyZW50KSByZXR1cm4gICAgICAgICAgLy8gYSBuZXdlciBzZWFyY2ggYWxyZWFkeSByYW5cclxuICAgICAgY29uc3QgbGlzdCA9IGZzLmZlYXR1cmVzXHJcbiAgICAgICAgLmZpbHRlcigoZikgPT4gZi5nZW9tZXRyeSlcclxuICAgICAgICAubWFwKChmKSA9PiB0b1JvdyhmLCBvcmlnaW4pKVxyXG4gICAgICAgIC5zb3J0KChhLCBiKSA9PiBhLmRpc3RNaSAtIGIuZGlzdE1pKVxyXG4gICAgICBzZXRSb3dzKGxpc3QpXHJcbiAgICAgIC8vIHJvdXRlcyBzdGF0ZSB3YXMgcmVzZXQgYWJvdmU7IHRoZSBkcmF3biBsaW5lIGZyb20gdGhlIGxhc3Qgc2VhcmNoIGhhcyB0byBnbyB0b29cclxuICAgICAgZHJvcFRhZ2dlZChnZngoam12LnZpZXcgYXMgX19lc3JpLk1hcFZpZXcpLCAnaXNSb3V0ZScpXHJcbiAgICAgIGRyYXdSZXN1bHRzKGptdi52aWV3IGFzIF9fZXNyaS5NYXBWaWV3LCBsaXN0KVxyXG4gICAgICBjb25zdCBjYXBwZWQgPSBsaXN0Lmxlbmd0aCA+PSAoY2ZnLm1heFJlc3VsdHMgPz8gMjAwKVxyXG4gICAgICBzZXRTdGF0dXMoYCR7bGlzdC5sZW5ndGh9JHtjYXBwZWQgPyAnKycgOiAnJ30gcmVzb3VyY2Uocykgd2l0aGluICR7cmFkaXVzTWl9IG1pYClcclxuICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgaWYgKHJ1biAhPT0gcnVuUmVmLmN1cnJlbnQpIHJldHVyblxyXG4gICAgICBzZXRSb3dzKFtdKVxyXG4gICAgICBzZXRTdGF0dXMoYFNlYXJjaCBmYWlsZWQ6ICR7U3RyaW5nKGUpLnNsaWNlKDAsIDEyMCl9YClcclxuICAgIH0gZmluYWxseSB7XHJcbiAgICAgIGlmIChydW4gPT09IHJ1blJlZi5jdXJyZW50KSBzZXRCdXN5KGZhbHNlKVxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLy8gLS0tLSB0cmFpbGVyIGNvbnRlbnRzIC0tLS1cclxuICBjb25zdCB0b2dnbGVDaGlsZHJlbiA9IGFzeW5jIChyOiBSb3cpID0+IHtcclxuICAgIGNvbnN0IGtleSA9IHIud3JybElkXHJcbiAgICBpZiAoZXhwYW5kZWQgPT09IGtleSkgeyBzZXRFeHBhbmRlZChudWxsKTsgcmV0dXJuIH1cclxuICAgIHNldEV4cGFuZGVkKGtleSlcclxuICAgIGlmIChjaGlsZHJlbltrZXldKSByZXR1cm5cclxuICAgIGNvbnN0IGZsID0gZmVhdHVyZUxheWVyKClcclxuICAgIGlmICghZmwpIHJldHVyblxyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgcXkgPSBmbC5jcmVhdGVRdWVyeSgpXHJcbiAgICAgIHF5LndoZXJlID0gYCR7ZmxkKGxheWVyQ2ZnLCAnZ3JvdXBGaWVsZCcpfSA9ICR7cShyLndycmxJZCl9IEFORCAke2ZsZChsYXllckNmZywgJ2lkRmllbGQnKX0gPD4gJHtxKHIud3JybElkKX1gXHJcbiAgICAgIHF5Lm91dEZpZWxkcyA9IG91dEZpZWxkcygpXHJcbiAgICAgIHF5LnJldHVybkdlb21ldHJ5ID0gdHJ1ZVxyXG4gICAgICBxeS5vdXRTcGF0aWFsUmVmZXJlbmNlID0geyB3a2lkOiA0MzI2IH0gYXMgYW55XHJcbiAgICAgIHF5Lm51bSA9IDUwMFxyXG4gICAgICBjb25zdCBmcyA9IGF3YWl0IGZsLnF1ZXJ5RmVhdHVyZXMocXkpXHJcbiAgICAgIHNldENoaWxkcmVuKChjKSA9PiAoeyAuLi5jLCBba2V5XTogZnMuZmVhdHVyZXMubWFwKChmKSA9PiB0b1JvdyhmLCBvcmlnaW4pKSB9KSlcclxuICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgc2V0Q2hpbGRyZW4oKGMpID0+ICh7IC4uLmMsIFtrZXldOiBbXSB9KSlcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8vIC0tLS0gQ09QIOKGkiBSZXNvdXJjZSBNYW5hZ2VyIC0tLS1cclxuICAvLyBTaG93IHdoaWNoIGluY2lkZW50IGFuIGFkZCB3aWxsIGxhbmQgb24sIG9uY2UgdGhlcmUgYXJlIHJlc3VsdHMgdG8gYWRkLlxyXG4gIGNvbnN0IGhhc1Jvd3MgPSAhIXJvd3M/Lmxlbmd0aFxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBpZiAoIXJtRW5kcG9pbnQgfHwgIWhhc1Jvd3MpIHJldHVyblxyXG4gICAgbGV0IGxpdmUgPSB0cnVlXHJcbiAgICBpbmNpZGVudENvbnRleHQocm1FbmRwb2ludCkudGhlbigocikgPT4ge1xyXG4gICAgICBpZiAoIWxpdmUpIHJldHVyblxyXG4gICAgICBzZXRMaXN0VGFyZ2V0KCFyLm9rID8gJycgOiAoci5pbmNpZGVudE5hbWUgfHwgci5pbmNpZGVudElkIHx8ICdOTyBBQ1RJVkUgSU5DSURFTlQnKSlcclxuICAgIH0pXHJcbiAgICByZXR1cm4gKCkgPT4geyBsaXZlID0gZmFsc2UgfVxyXG4gIH0sIFtybUVuZHBvaW50LCBoYXNSb3dzXSlcclxuXHJcbiAgY29uc3QgYWRkVG9MaXN0ID0gYXN5bmMgKHI6IFJvdykgPT4ge1xyXG4gICAgY29uc3Qga2V5ID0gci53cnJsSWQgKyAnOicgKyByLm9pZFxyXG4gICAgaWYgKCFybUVuZHBvaW50IHx8IGxpc3RTdGF0ZVtrZXldID09PSAnc2VuZGluZycgfHwgbGlzdFN0YXRlW2tleV0gPT09ICdhZGRlZCcpIHJldHVyblxyXG4gICAgc2V0TGlzdFN0YXRlKChtKSA9PiAoeyAuLi5tLCBba2V5XTogJ3NlbmRpbmcnIH0pKVxyXG4gICAgY29uc3QgcmVzID0gYXdhaXQgYWRkUmVzb3VyY2VzKHJtRW5kcG9pbnQsIFt7XHJcbiAgICAgIGtleSwgd3JybElkOiByLndycmxJZCwgaWRlbnQ6IHIubmFtZSwgb3JnOiByLm9yZywga2luZDogci5raW5kLCBraW5kVHlwZTogci5raW5kVHlwZSxcclxuICAgICAgc3BlYzogci5zcGVjLCBib29tRnQ6IHIuYm9vbUZ0LCBzdG9yYWdlQmJsOiByLnN0b3JhZ2VCYmwsIHJlY292ZXJ5QmJsOiByLnJlY292ZXJ5QmJsLFxyXG4gICAgICBwZW9wbGU6IHIucGVvcGxlLCBsYXQ6IHIubGF0LCBsb246IHIubG9uLCBkaXN0TWk6IHIuZGlzdE1pLCBvcmlnaW46ICdjb3Atc2VhcmNoJyxcclxuICAgIH1dKVxyXG4gICAgY29uc3Qgb25lID0gcmVzLm9rID8gKHJlcy5yZXN1bHRzIHx8IFtdKS5maW5kKCh4KSA9PiB4LmtleSA9PT0ga2V5KSA6IG51bGxcclxuICAgIHNldExpc3RTdGF0ZSgobSkgPT4gKHsgLi4ubSwgW2tleV06IG9uZT8uc3RhdHVzIHx8ICdlcnJvcicgfSkpXHJcbiAgICBpZiAocmVzLm9rICYmIHJlcy5pbmNpZGVudE5hbWUpIHNldExpc3RUYXJnZXQocmVzLmluY2lkZW50TmFtZSlcclxuICAgIHNldFN0YXR1cyhgJHtyLm5hbWUgfHwgJ1dSUkwgJyArIHIud3JybElkfTogJHtvbmU/LnN0YXR1cyA9PT0gJ2Vycm9yJyA/ICfinJcgJyArIG9uZS5tZXNzYWdlIDogc3VtbWFyaXplKHJlcywgJ3Jlc291cmNlJyl9YClcclxuICB9XHJcblxyXG4gIGNvbnN0IGxpc3RMYWJlbCA9IChrOiBzdHJpbmcpID0+ICh7XHJcbiAgICBzZW5kaW5nOiAnQWRkaW5n4oCmJyxcclxuICAgIGFkZGVkOiAn4pyTIE9uIGxpc3QgKHBlbmRpbmcgcmV2aWV3KScsXHJcbiAgICBkdXBsaWNhdGU6ICfinJMgQWxyZWFkeSBvbiBsaXN0JyxcclxuICAgIGVycm9yOiAn4pyXIFJldHJ5IGFkZCcsXHJcbiAgfSBhcyBhbnkpW2xpc3RTdGF0ZVtrXV0gfHwgJysgUmVzb3VyY2UgbGlzdCdcclxuXHJcbiAgLy8gLS0tLSByb3V0aW5nIC0tLS1cclxuICBjb25zdCByb3V0ZVRvID0gYXN5bmMgKHI6IFJvdykgPT4ge1xyXG4gICAgaWYgKCFvcmlnaW4gfHwgIWptdikgcmV0dXJuXHJcbiAgICBjb25zdCBrZXkgPSByLndycmxJZCArICc6JyArIHIub2lkXHJcbiAgICBzZXRSb3V0ZXMoKHMpID0+ICh7IC4uLnMsIFtrZXldOiB7IHJvYWRNaTogMCwgbWludXRlczogMCwgZXN0aW1hdGVkOiBmYWxzZSwgbm90ZTogJ3NvbHZpbmfigKYnIH0gfSkpXHJcbiAgICBjb25zdCBzdHJhaWdodCA9IGhhdmVyc2luZU1pKG9yaWdpbi5sYXQsIG9yaWdpbi5sb24sIHIubGF0LCByLmxvbilcclxuICAgIGNvbnN0IGZhbGxiYWNrID0gKHdoeTogc3RyaW5nKSA9PiB7XHJcbiAgICAgIGNvbnN0IG1pID0gc3RyYWlnaHQgKiAoY2ZnLmRldG91ckZhY3RvciA/PyAxLjMpXHJcbiAgICAgIHNldFJvdXRlcygocykgPT4gKHtcclxuICAgICAgICAuLi5zLFxyXG4gICAgICAgIFtrZXldOiB7IHJvYWRNaTogbWksIG1pbnV0ZXM6IChtaSAvIHNwZWVkTXBoKSAqIDYwLCBlc3RpbWF0ZWQ6IHRydWUsIG5vdGU6IHdoeSB9LFxyXG4gICAgICB9KSlcclxuICAgIH1cclxuICAgIHRyeSB7XHJcbiAgICAgIGNvbnN0IHN0b3BzID0gbmV3IEZlYXR1cmVTZXQoe1xyXG4gICAgICAgIGZlYXR1cmVzOiBbXHJcbiAgICAgICAgICBuZXcgR3JhcGhpYyh7IGdlb21ldHJ5OiBuZXcgUG9pbnQoeyBsYXRpdHVkZTogb3JpZ2luLmxhdCwgbG9uZ2l0dWRlOiBvcmlnaW4ubG9uIH0pIH0pLFxyXG4gICAgICAgICAgbmV3IEdyYXBoaWMoeyBnZW9tZXRyeTogbmV3IFBvaW50KHsgbGF0aXR1ZGU6IHIubGF0LCBsb25naXR1ZGU6IHIubG9uIH0pIH0pLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0pXHJcbiAgICAgIGNvbnN0IHBhcmFtcyA9IG5ldyBSb3V0ZVBhcmFtZXRlcnMoe1xyXG4gICAgICAgIHN0b3BzLFxyXG4gICAgICAgIG91dFNwYXRpYWxSZWZlcmVuY2U6IHsgd2tpZDogNDMyNiB9IGFzIGFueSxcclxuICAgICAgICByZXR1cm5EaXJlY3Rpb25zOiBmYWxzZSxcclxuICAgICAgICByZXR1cm5Sb3V0ZXM6IHRydWUsXHJcbiAgICAgIH0pXHJcbiAgICAgIGNvbnN0IHJlczogYW55ID0gYXdhaXQgcm91dGUuc29sdmUoY2ZnLnJvdXRlVXJsIHx8IERFRkFVTFRfUk9VVEVfVVJMLCBwYXJhbXMpXHJcbiAgICAgIGNvbnN0IHJyID0gcmVzPy5yb3V0ZVJlc3VsdHM/LlswXT8ucm91dGVcclxuICAgICAgaWYgKCFycikgeyBmYWxsYmFjaygnbm8gcm91dGUgcmV0dXJuZWQnKTsgcmV0dXJuIH1cclxuICAgICAgLy8gRXNyaSByZXBvcnRzIGl0cyBvd24gZnJlZS1mbG93IGRyaXZlIHRpbWU7IHdlIGRlbGliZXJhdGVseSBpZ25vcmUgaXQgYW5kXHJcbiAgICAgIC8vIHJlLXRpbWUgdGhlIFJPQUQgZGlzdGFuY2UgYXQgdGhlIHRvd2luZyBzcGVlZCB0aGUgY29uZmlnIGFza3MgZm9yLlxyXG4gICAgICBjb25zdCBtZXRlcnMgPSByci5hdHRyaWJ1dGVzPy5Ub3RhbF9NZXRlcnMgPz8gcnIuYXR0cmlidXRlcz8uVG90YWxfTGVuZ3RoXHJcbiAgICAgIGNvbnN0IGttID0gcnIuYXR0cmlidXRlcz8uVG90YWxfS2lsb21ldGVyc1xyXG4gICAgICBjb25zdCByb2FkTWkgPSBtZXRlcnMgIT0gbnVsbCA/IG1ldGVycyAvIDE2MDkuMzQ0XHJcbiAgICAgICAgOiBrbSAhPSBudWxsID8ga20gKiAwLjYyMTM3MVxyXG4gICAgICAgIDogc3RyYWlnaHQgKiAoY2ZnLmRldG91ckZhY3RvciA/PyAxLjMpXHJcbiAgICAgIHNldFJvdXRlcygocykgPT4gKHsgLi4ucywgW2tleV06IHsgcm9hZE1pLCBtaW51dGVzOiAocm9hZE1pIC8gc3BlZWRNcGgpICogNjAsIGVzdGltYXRlZDogZmFsc2UgfSB9KSlcclxuICAgICAgaWYgKHJyLmdlb21ldHJ5KSB7XHJcbiAgICAgICAgY29uc3QgZyA9IGdmeChqbXYudmlldyBhcyBfX2VzcmkuTWFwVmlldylcclxuICAgICAgICBkcm9wVGFnZ2VkKGcsICdpc1JvdXRlJylcclxuICAgICAgICBnLmFkZChuZXcgR3JhcGhpYyh7XHJcbiAgICAgICAgICBnZW9tZXRyeTogcnIuZ2VvbWV0cnksXHJcbiAgICAgICAgICBhdHRyaWJ1dGVzOiB7IGlzUm91dGU6IHRydWUgfSxcclxuICAgICAgICAgIHN5bWJvbDogeyB0eXBlOiAnc2ltcGxlLWxpbmUnLCBjb2xvcjogWzAsIDEyMSwgMTkzLCAwLjldLCB3aWR0aDogNCB9IGFzIGFueSxcclxuICAgICAgICB9KSlcclxuICAgICAgfVxyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAvLyBtb3N0IGxpa2VseSB0aGUgc2lnbmVkLWluIGFjY291bnQgaGFzIG5vIE5ldHdvcmsgQW5hbHlzaXMgcHJpdmlsZWdlXHJcbiAgICAgIGZhbGxiYWNrKCdyb2FkIHJvdXRlIHVuYXZhaWxhYmxlJylcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGNvbnN0IGdtYXBzVXJsID0gKHI6IFJvdykgPT5cclxuICAgIGBodHRwczovL3d3dy5nb29nbGUuY29tL21hcHMvZGlyLz9hcGk9MSZvcmlnaW49JHtvcmlnaW4ubGF0LnRvRml4ZWQoNil9LCR7b3JpZ2luLmxvbi50b0ZpeGVkKDYpfWAgK1xyXG4gICAgYCZkZXN0aW5hdGlvbj0ke3IubGF0LnRvRml4ZWQoNil9LCR7ci5sb24udG9GaXhlZCg2KX0mdHJhdmVsbW9kZT1kcml2aW5nYFxyXG5cclxuICAvLyAtLS0tIHJlbmRlciAtLS0tXHJcbiAgY29uc3Qgc2hvd24gPSByb3dzID8gKHNob3dBbGwgPyByb3dzIDogcm93cy5zbGljZSgwLCAyNSkpIDogW11cclxuICBjb25zdCB0b3RhbHMgPSByb3dzID8ge1xyXG4gICAgYm9vbTogcm93cy5yZWR1Y2UoKHQsIHIpID0+IHQgKyAoci5ib29tRnQgfHwgMCksIDApLFxyXG4gICAgc3RvcmFnZTogcm93cy5yZWR1Y2UoKHQsIHIpID0+IHQgKyAoci5zdG9yYWdlQmJsIHx8IDApLCAwKSxcclxuICAgIHJlY292ZXJ5OiByb3dzLnJlZHVjZSgodCwgcikgPT4gdCArIChyLnJlY292ZXJ5QmJsIHx8IDApLCAwKSxcclxuICAgIHBlb3BsZTogcm93cy5yZWR1Y2UoKHQsIHIpID0+IHQgKyAoci5wZW9wbGUgfHwgMCksIDApLFxyXG4gIH0gOiBudWxsXHJcblxyXG4gIC8vIEV4QidzIC5idG4gY2xhc3NlcyBhcmUgcGFpbnRlZCBieSB0aGUgaG9zdCBhcHAncyBMSUdIVCB0aGVtZSBhbmQgcmVuZGVyXHJcbiAgLy8gYXMgbmVhci13aGl0ZSBzbGFicyBvbiBSYXBpZHMgR3JheSwgc28gc3RhdGUgdGhlIGNvbG91cnMgZXhwbGljaXRseS5cclxuICBjb25zdCBidG46IGFueSA9IHtcclxuICAgIGZvbnRTaXplOiAxMiwgcGFkZGluZzogJzJweCA4cHgnLFxyXG4gICAgYmFja2dyb3VuZDogJ3RyYW5zcGFyZW50JywgY29sb3I6IFdSSS50ZXh0LCBib3JkZXI6IGAxcHggc29saWQgJHtXUkkuYm9yZGVyfWAsXHJcbiAgfVxyXG4gIGNvbnN0IGJ0bkdvOiBhbnkgPSB7IC4uLmJ0biwgYmFja2dyb3VuZDogV1JJLmFjY2VudCwgY29sb3I6ICcjZmZmJywgYm9yZGVyOiBgMXB4IHNvbGlkICR7V1JJLmFjY2VudH1gIH1cclxuICAvLyBpbnB1dHMgYW5kIHNlbGVjdHMgYXJlIHVuc3R5bGVkIGJ5IGRlZmF1bHQsIGkuZS4gd2hpdGUgYm94ZXMgb24gdGhlIGdyYXlcclxuICBjb25zdCBmaWVsZDogYW55ID0ge1xyXG4gICAgYmFja2dyb3VuZDogV1JJLmlucHV0LCBjb2xvcjogV1JJLnRleHQsXHJcbiAgICBib3JkZXI6IGAxcHggc29saWQgJHtXUkkuYm9yZGVyfWAsIGJvcmRlclJhZGl1czogMywgcGFkZGluZzogJzNweCA2cHgnLFxyXG4gIH1cclxuXHJcbiAgcmV0dXJuIChcclxuICAgIDxkaXYgY2xhc3NOYW1lPVwiamltdS13aWRnZXRcIiBzdHlsZT17e1xyXG4gICAgICBwYWRkaW5nOiAxMCwgb3ZlcmZsb3c6ICdhdXRvJywgZm9udFNpemU6IDEzLFxyXG4gICAgICBjb2xvcjogV1JJLnRleHQsIGJhY2tncm91bmQ6IFdSSS5zdXJmYWNlLCBoZWlnaHQ6ICcxMDAlJyxcclxuICAgIH19PlxyXG4gICAgICB7bWFwQmluZGluZ31cclxuICAgICAge21hcFdhcm5pbmd9XHJcblxyXG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA2LCBtYXJnaW5Cb3R0b206IDgsIGZsZXhXcmFwOiAnd3JhcCcgfX0+XHJcbiAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJidG4gYnRuLXByaW1hcnkgYnRuLXNtXCIgc3R5bGU9e2J0bkdvfSBkaXNhYmxlZD17IWptdiB8fCBhcm1pbmd9IG9uQ2xpY2s9e2FybUNsaWNrfVxyXG4gICAgICAgICAgdGl0bGU9e2ptdiA/IHVuZGVmaW5lZCA6ICdObyBtYXAgdmlldyDigJQgY2hlY2sgdGhpcyB3aWRnZXRcXCdzIHVzZU1hcFdpZGdldElkcyd9PlxyXG4gICAgICAgICAge2FybWluZyA/ICdDbGljayB0aGUgbWFw4oCmJyA6IG9yaWdpbiA/ICdNb3ZlIG9yaWdpbicgOiAnU2V0IHNlYXJjaCBvcmlnaW4nfVxyXG4gICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiYnRuIGJ0bi1wcmltYXJ5IGJ0bi1zbVwiIHN0eWxlPXtidG5Hb30gZGlzYWJsZWQ9eyFvcmlnaW4gfHwgYnVzeX0gb25DbGljaz17c2VhcmNofT5cclxuICAgICAgICAgIHtidXN5ID8gJ1NlYXJjaGluZ+KApicgOiAnU2VhcmNoJ31cclxuICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImJ0biBidG4tc2Vjb25kYXJ5IGJ0bi1zbVwiIHN0eWxlPXtidG59IG9uQ2xpY2s9e2NsZWFyQWxsfT5DbGVhcjwvYnV0dG9uPlxyXG4gICAgICA8L2Rpdj5cclxuXHJcbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiA2LCBtYXJnaW5Cb3R0b206IDYsIGZsZXhXcmFwOiAnd3JhcCcgfX0+XHJcbiAgICAgICAgPHNwYW4gc3R5bGU9e3sgY29sb3I6IFdSSS5kaW0gfX0+UmFkaXVzPC9zcGFuPlxyXG4gICAgICAgIHtwcmVzZXRzLm1hcCgocCkgPT4gKFxyXG4gICAgICAgICAgPGJ1dHRvbiBrZXk9e3B9IGNsYXNzTmFtZT17YGJ0biBidG4tc20gJHtyYWRpdXNNaSA9PT0gcCA/ICdidG4tcHJpbWFyeScgOiAnYnRuLXNlY29uZGFyeSd9YH1cclxuICAgICAgICAgICAgc3R5bGU9e3JhZGl1c01pID09PSBwID8gYnRuR28gOiBidG59IG9uQ2xpY2s9eygpID0+IHNldFJhZGl1c01pKHApfT57cH08L2J1dHRvbj5cclxuICAgICAgICApKX1cclxuICAgICAgICA8aW5wdXQgdHlwZT1cIm51bWJlclwiIG1pbj17MX0gbWF4PXszMDAwfSB2YWx1ZT17cmFkaXVzTWl9XHJcbiAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldFJhZGl1c01pKE1hdGgubWF4KDEsIE51bWJlcihlLnRhcmdldC52YWx1ZSkgfHwgMSkpfVxyXG4gICAgICAgICAgc3R5bGU9e3sgLi4uZmllbGQsIHdpZHRoOiA2NCB9fSBhcmlhLWxhYmVsPVwiUmFkaXVzIGluIG1pbGVzXCIgLz5cclxuICAgICAgICA8c3BhbiBzdHlsZT17eyBjb2xvcjogV1JJLmRpbSB9fT5taTwvc3Bhbj5cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICA8aW5wdXQgdHlwZT1cInRleHRcIiB2YWx1ZT17dGV4dH0gcGxhY2Vob2xkZXI9XCJTZWFyY2ggbmFtZSwgc3BlYywgb3JnIG9yIFdSUkwgSUTigKZcIlxyXG4gICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0VGV4dChlLnRhcmdldC52YWx1ZSl9XHJcbiAgICAgICAgb25LZXlEb3duPXsoZSkgPT4geyBpZiAoZS5rZXkgPT09ICdFbnRlcicpIHNlYXJjaCgpIH19XHJcbiAgICAgICAgc3R5bGU9e3sgLi4uZmllbGQsIHdpZHRoOiAnMTAwJScsIG1hcmdpbkJvdHRvbTogNiB9fSAvPlxyXG5cclxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNiwgbWFyZ2luQm90dG9tOiA2IH19PlxyXG4gICAgICAgIDxzZWxlY3QgdmFsdWU9e2tpbmR9IG9uQ2hhbmdlPXsoZSkgPT4gc2V0S2luZChlLnRhcmdldC52YWx1ZSl9IHN0eWxlPXt7IC4uLmZpZWxkLCBmbGV4OiAxLCBtaW5XaWR0aDogMCB9fT5cclxuICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJcIj5Bbnkga2luZDwvb3B0aW9uPlxyXG4gICAgICAgICAge2ZhY2V0cy5raW5kcy5tYXAoKGspID0+IDxvcHRpb24ga2V5PXtrfSB2YWx1ZT17a30+e2t9PC9vcHRpb24+KX1cclxuICAgICAgICA8L3NlbGVjdD5cclxuICAgICAgICA8c2VsZWN0IHZhbHVlPXtraW5kVHlwZX0gb25DaGFuZ2U9eyhlKSA9PiBzZXRLaW5kVHlwZShlLnRhcmdldC52YWx1ZSl9IHN0eWxlPXt7IC4uLmZpZWxkLCBmbGV4OiAxLCBtaW5XaWR0aDogMCB9fT5cclxuICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJcIj5BbnkgdHlwZSBjb2RlPC9vcHRpb24+XHJcbiAgICAgICAgICB7ZmFjZXRzLmtpbmRUeXBlcy5tYXAoKGspID0+IDxvcHRpb24ga2V5PXtrfSB2YWx1ZT17a30+e2t9PC9vcHRpb24+KX1cclxuICAgICAgICA8L3NlbGVjdD5cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICA8bGFiZWwgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiA2LCBtYXJnaW5Cb3R0b206IDggfX1cclxuICAgICAgICB0aXRsZT1cIk9ubHkgZ3JvdXAgcGFyZW50cyB0aGF0IGFyZSB0cmFpbGVycyDigJQgZXhwYW5kIG9uZSB0byBzZWUgd2hhdCdzIG9uIGl0XCI+XHJcbiAgICAgICAgPGlucHV0IHR5cGU9XCJjaGVja2JveFwiIGNoZWNrZWQ9e3RyYWlsZXJzT25seX0gb25DaGFuZ2U9eyhlKSA9PiBzZXRUcmFpbGVyc09ubHkoZS50YXJnZXQuY2hlY2tlZCl9IC8+XHJcbiAgICAgICAgV2hvbGUgdHJhaWxlcnMgb25seVxyXG4gICAgICA8L2xhYmVsPlxyXG5cclxuICAgICAgPGRpdiBzdHlsZT17eyBtYXJnaW5Cb3R0b206IDgsIG1pbkhlaWdodDogMTgsIGNvbG9yOiBXUkkudGV4dCB9fT57c3RhdHVzfTwvZGl2PlxyXG5cclxuICAgICAge3Jvd3MgJiYgcm93cy5sZW5ndGggPiAwICYmIChcclxuICAgICAgICA8PlxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBjb2xvcjogV1JJLmRpbSwgbWFyZ2luQm90dG9tOiA2IH19PlxyXG4gICAgICAgICAgICBUb3RhbHMgaW4gcmFkaXVzOiB7dG90YWxzLmJvb20udG9Mb2NhbGVTdHJpbmcoKX0gZnQgYm9vbSDCt3snICd9XHJcbiAgICAgICAgICAgIHtNYXRoLnJvdW5kKHRvdGFscy5zdG9yYWdlKS50b0xvY2FsZVN0cmluZygpfSBiYmwgc3RvcmFnZSDCt3snICd9XHJcbiAgICAgICAgICAgIHtNYXRoLnJvdW5kKHRvdGFscy5yZWNvdmVyeSkudG9Mb2NhbGVTdHJpbmcoKX0gYmJsL2RheSByZWNvdmVyeVxyXG4gICAgICAgICAgICB7dG90YWxzLnBlb3BsZSA/IGAgwrcgJHt0b3RhbHMucGVvcGxlfSBwZW9wbGVgIDogJyd9XHJcbiAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICB7cm1FbmRwb2ludCAmJiAoXHJcbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgY29sb3I6IFdSSS5mYWludCwgZm9udFNpemU6IDExLCBtYXJnaW5Cb3R0b206IDQgfX0+XHJcbiAgICAgICAgICAgICAgXCIrIFJlc291cmNlIGxpc3RcIiBzZW5kcyB0byB0aGUgUk0gcmV2aWV3IHF1ZXVle2xpc3RUYXJnZXQgPyBgIOKAlCAke2xpc3RUYXJnZXR9YCA6ICcnfVxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICl9XHJcblxyXG4gICAgICAgICAge3Nob3duLm1hcCgocikgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCBrZXkgPSByLndycmxJZCArICc6JyArIHIub2lkXHJcbiAgICAgICAgICAgIGNvbnN0IHJ0ID0gcm91dGVzW2tleV1cclxuICAgICAgICAgICAgY29uc3QgaXNPcGVuID0gZXhwYW5kZWQgPT09IHIud3JybElkXHJcbiAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgPGRpdiBrZXk9e2tleX0gc3R5bGU9e3sgYm9yZGVyVG9wOiBgMXB4IHNvbGlkICR7V1JJLnJ1bGV9YCwgcGFkZGluZzogJzVweCAwJyB9fT5cclxuICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBnYXA6IDYsIGFsaWduSXRlbXM6ICdiYXNlbGluZScgfX0+XHJcbiAgICAgICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRXZWlnaHQ6IDYwMCwgZmxleDogMSB9fT57ci5uYW1lIHx8IGBXUlJMICR7ci53cnJsSWR9YH08L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGNvbG9yOiBXUkkuZGltLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT57ci5kaXN0TWkudG9GaXhlZCgxKX0gbWk8L3NwYW4+XHJcbiAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgY29sb3I6IFdSSS5kaW0gfX0+XHJcbiAgICAgICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7XHJcbiAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogV1JJLnN1cmZhY2VBbHQsIGJvcmRlclJhZGl1czogMywgcGFkZGluZzogJzAgNHB4JywgbWFyZ2luUmlnaHQ6IDQsIGZvbnRTaXplOiAxMSxcclxuICAgICAgICAgICAgICAgICAgfX0+e3Iub3JnfTwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAge3Iua2luZH17ci5raW5kVHlwZSA/IGAgwrcgJHtyLmtpbmRUeXBlfWAgOiAnJ31cclxuICAgICAgICAgICAgICAgICAge3IuYm9vbUZ0ID8gYCDCtyAke3IuYm9vbUZ0LnRvTG9jYWxlU3RyaW5nKCl9IGZ0IGJvb21gIDogJyd9XHJcbiAgICAgICAgICAgICAgICAgIHtyLnN0b3JhZ2VCYmwgPyBgIMK3ICR7TWF0aC5yb3VuZChyLnN0b3JhZ2VCYmwpfSBiYmxgIDogJyd9XHJcbiAgICAgICAgICAgICAgICAgIHtyLnJlY292ZXJ5QmJsID8gYCDCtyAke01hdGgucm91bmQoci5yZWNvdmVyeUJibCl9IGJibC9kYXlgIDogJyd9XHJcbiAgICAgICAgICAgICAgICAgIHtyLnBlb3BsZSA/IGAgwrcgJHtyLnBlb3BsZX0gcGVvcGxlYCA6ICcnfVxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBXUkkuZmFpbnQsIGZvbnRTaXplOiAxMSB9fT5cclxuICAgICAgICAgICAgICAgICAge1tyLmNpdHksIHIuc3RhdGVdLmZpbHRlcihCb29sZWFuKS5qb2luKCcsICcpfVxyXG4gICAgICAgICAgICAgICAgICB7ci5sb2NTb3VyY2UgPT09ICdnZW9jb2RlZF9jaXR5JyAmJiAoXHJcbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gdGl0bGU9XCJQbGFjZWQgb24gdGhlIHRvd24gY2VudHJvaWQg4oCUIHRoZSBleHBvcnQgaGFkIG5vIGNvb3JkaW5hdGVzIGZvciB0aGlzIHJvd1wiPlxyXG4gICAgICAgICAgICAgICAgICAgICAgeycgJ33CtyBhcHByb3ggbG9jYXRpb25cclxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICl9XHJcbiAgICAgICAgICAgICAgICAgIHtyLmNvbnRhY3ROYW1lID8gYCDCtyAke3IuY29udGFjdE5hbWV9YCA6ICcnfVxyXG4gICAgICAgICAgICAgICAgICB7ci5jb250YWN0UGhvbmUgPyBgICR7ci5jb250YWN0UGhvbmV9YCA6ICcnfVxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA4LCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgbWFyZ2luVG9wOiAzLCBmbGV4V3JhcDogJ3dyYXAnIH19PlxyXG4gICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImJ0biBidG4tc2Vjb25kYXJ5IGJ0bi1zbVwiIHN0eWxlPXtidG59IG9uQ2xpY2s9eygpID0+IHJvdXRlVG8ocil9PlxyXG4gICAgICAgICAgICAgICAgICAgIFJvdXRlXHJcbiAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgICAgICAgICAgICB7cm1FbmRwb2ludCAmJiAoXHJcbiAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJidG4gYnRuLXNlY29uZGFyeSBidG4tc21cIlxyXG4gICAgICAgICAgICAgICAgICAgICAgc3R5bGU9e2xpc3RTdGF0ZVtrZXldID09PSAnYWRkZWQnIHx8IGxpc3RTdGF0ZVtrZXldID09PSAnZHVwbGljYXRlJyA/IHsgLi4uYnRuLCBjb2xvcjogV1JJLm9rIH0gOiBidG59XHJcbiAgICAgICAgICAgICAgICAgICAgICBkaXNhYmxlZD17bGlzdFN0YXRlW2tleV0gPT09ICdzZW5kaW5nJyB8fCBsaXN0U3RhdGVba2V5XSA9PT0gJ2FkZGVkJyB8fCBsaXN0U3RhdGVba2V5XSA9PT0gJ2R1cGxpY2F0ZSd9XHJcbiAgICAgICAgICAgICAgICAgICAgICB0aXRsZT1cIkFkZCB0byB0aGUgUmVzb3VyY2UgTWFuYWdlcidzIFJldmlld2VkIFJlc291cmNlcyAocGVuZGluZyByZXZpZXcpIGZvciB0aGUgYWN0aXZlIGluY2lkZW50XCJcclxuICAgICAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IGFkZFRvTGlzdChyKX0+XHJcbiAgICAgICAgICAgICAgICAgICAgICB7bGlzdExhYmVsKGtleSl9XHJcbiAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgICAgICAgICAgICl9XHJcbiAgICAgICAgICAgICAgICAgIDxhIGhyZWY9e2dtYXBzVXJsKHIpfSB0YXJnZXQ9XCJfYmxhbmtcIiByZWw9XCJub29wZW5lciBub3JlZmVycmVyXCJcclxuICAgICAgICAgICAgICAgICAgICBzdHlsZT17eyBmb250U2l6ZTogMTIgfX0+R29vZ2xlIE1hcHM8L2E+XHJcbiAgICAgICAgICAgICAgICAgIHtyLmlzUGFyZW50ICYmIHIuY2hpbGRDb3VudCA+IDAgJiYgKFxyXG4gICAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiYnRuIGJ0bi1zZWNvbmRhcnkgYnRuLXNtXCIgc3R5bGU9e2J0bn0gb25DbGljaz17KCkgPT4gdG9nZ2xlQ2hpbGRyZW4ocil9PlxyXG4gICAgICAgICAgICAgICAgICAgICAge2lzT3BlbiA/ICfilr4nIDogJ+KWuCd9IHtyLmNoaWxkQ291bnR9IGl0ZW0ocylcclxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICAgICAgICAgICAgKX1cclxuICAgICAgICAgICAgICAgICAge3J0ICYmIChcclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBjb2xvcjogcnQuZXN0aW1hdGVkID8gV1JJLndhcm5Cb3JkZXIgOiBXUkkub2ssIHdoaXRlU3BhY2U6ICdub3dyYXAnIH19XHJcbiAgICAgICAgICAgICAgICAgICAgICB0aXRsZT17cnQuZXN0aW1hdGVkXHJcbiAgICAgICAgICAgICAgICAgICAgICAgID8gYE5vIHJvYWQgcm91dGUgKCR7cnQubm90ZX0pLiBTdHJhaWdodC1saW5lIMOXICR7Y2ZnLmRldG91ckZhY3RvciA/PyAxLjN9LmBcclxuICAgICAgICAgICAgICAgICAgICAgICAgOiBgUm9hZCBkaXN0YW5jZSBmcm9tIHRoZSByb3V0aW5nIHNlcnZpY2UsIHRpbWVkIGF0ICR7c3BlZWRNcGh9IG1waC5gfT5cclxuICAgICAgICAgICAgICAgICAgICAgIHtydC5ub3RlID09PSAnc29sdmluZ+KApidcclxuICAgICAgICAgICAgICAgICAgICAgICAgPyAnc29sdmluZ+KApidcclxuICAgICAgICAgICAgICAgICAgICAgICAgOiBgJHtydC5yb2FkTWkudG9GaXhlZCgwKX0gbWkgwrcgJHtmbXRIcnMocnQubWludXRlcyl9IEAgJHtzcGVlZE1waH0gbXBoJHtydC5lc3RpbWF0ZWQgPyAnIChlc3QpJyA6ICcnfWB9XHJcbiAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgICApfVxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICB7aXNPcGVuICYmIChcclxuICAgICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBtYXJnaW46ICc0cHggMCAycHggMTJweCcsIGZvbnRTaXplOiAxMiwgY29sb3I6IFdSSS5kaW0gfX0+XHJcbiAgICAgICAgICAgICAgICAgICAgeyFjaGlsZHJlbltyLndycmxJZF0gJiYgPHNwYW4+bG9hZGluZyBjb250ZW50c+KApjwvc3Bhbj59XHJcbiAgICAgICAgICAgICAgICAgICAge2NoaWxkcmVuW3Iud3JybElkXT8ubGVuZ3RoID09PSAwICYmIDxzcGFuPk5vIGl0ZW1pemVkIGNvbnRlbnRzIGluIFdSUkwuPC9zcGFuPn1cclxuICAgICAgICAgICAgICAgICAgICB7Y2hpbGRyZW5bci53cnJsSWRdPy5tYXAoKGMsIGkpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGNrID0gYy53cnJsSWQgKyAnOicgKyBjLm9pZFxyXG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIChcclxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBrZXk9e2l9PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgIMK3IHtjLm5hbWUgfHwgYy53cnJsSWR9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gc3R5bGU9e3sgY29sb3I6IFdSSS5mYWludCB9fT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtjLmtpbmQgPyBgIOKAlCAke2Mua2luZH1gIDogJyd9e2Muc3BlYyA/IGAsICR7Yy5zcGVjfWAgOiAnJ31cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtjLmJvb21GdCA/IGAgKCR7Yy5ib29tRnQudG9Mb2NhbGVTdHJpbmcoKX0gZnQpYCA6ICcnfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICB7cm1FbmRwb2ludCAmJiAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIG9uQ2xpY2s9eygpID0+IGFkZFRvTGlzdChjKX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e2xpc3RTdGF0ZVtja10gPT09ICdzZW5kaW5nJyB8fCBsaXN0U3RhdGVbY2tdID09PSAnYWRkZWQnIHx8IGxpc3RTdGF0ZVtja10gPT09ICdkdXBsaWNhdGUnfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aXRsZT1cIkFkZCB0aGlzIGl0ZW0gdG8gdGhlIFJlc291cmNlIE1hbmFnZXIgKHBlbmRpbmcgcmV2aWV3KVwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0eWxlPXt7IGJhY2tncm91bmQ6ICdub25lJywgYm9yZGVyOiAnbm9uZScsIHBhZGRpbmc6ICcwIDAgMCA2cHgnLCBjdXJzb3I6ICdwb2ludGVyJywgZm9udDogJ2luaGVyaXQnLCBmb250U2l6ZTogMTEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I6IGxpc3RTdGF0ZVtja10gPT09ICdhZGRlZCcgfHwgbGlzdFN0YXRlW2NrXSA9PT0gJ2R1cGxpY2F0ZScgPyBXUkkub2sgOiBXUkkuYWNjZW50IH19PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7bGlzdExhYmVsKGNrKX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgICAgKVxyXG4gICAgICAgICAgICAgICAgICAgIH0pfVxyXG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgICl9XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIClcclxuICAgICAgICAgIH0pfVxyXG5cclxuICAgICAgICAgIHtyb3dzLmxlbmd0aCA+IHNob3duLmxlbmd0aCAmJiAoXHJcbiAgICAgICAgICAgIDxidXR0b24gb25DbGljaz17KCkgPT4gc2V0U2hvd0FsbCh0cnVlKX1cclxuICAgICAgICAgICAgICBzdHlsZT17eyBiYWNrZ3JvdW5kOiAnbm9uZScsIGJvcmRlcjogJ25vbmUnLCBwYWRkaW5nOiAnNHB4IDAnLCBjb2xvcjogV1JJLmFjY2VudCwgY3Vyc29yOiAncG9pbnRlcicsIGZvbnQ6ICdpbmhlcml0JyB9fT5cclxuICAgICAgICAgICAgICAre3Jvd3MubGVuZ3RoIC0gc2hvd24ubGVuZ3RofSBtb3JlXHJcbiAgICAgICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgICAgKX1cclxuICAgICAgICA8Lz5cclxuICAgICAgKX1cclxuXHJcbiAgICAgIHtyb3dzICYmIHJvd3MubGVuZ3RoID09PSAwICYmICFidXN5ICYmIChcclxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBXUkkuZGltIH19PlxyXG4gICAgICAgICAgTm90aGluZyBtYXRjaGVkIGluc2lkZSB7cmFkaXVzTWl9IG1pLiBUcnkgYSB3aWRlciByYWRpdXMgb3IgZHJvcCBhIGZpbHRlci5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgKX1cclxuXHJcbiAgICAgIHshbGF5ZXJDZmc/LnVybCAmJiAoXHJcbiAgICAgICAgPGRpdiBzdHlsZT17eyBjb2xvcjogV1JJLndhcm5UZXh0LCBiYWNrZ3JvdW5kOiBXUkkud2FybkJnLCBib3JkZXI6IGAxcHggc29saWQgJHtXUkkud2FybkJvcmRlcn1gLCBwYWRkaW5nOiA2LCBib3JkZXJSYWRpdXM6IDQgfX0+XHJcbiAgICAgICAgICBObyByZXNvdXJjZSBsYXllciBjb25maWd1cmVkLiBTZXQgdGhlIFdSUkwgbGF5ZXIgVVJMIGluIHRoaXMgd2lkZ2V0J3Mgc2V0dGluZ3MuXHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICl9XHJcbiAgICA8L2Rpdj5cclxuICApXHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IFdpZGdldFxyXG5cbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9