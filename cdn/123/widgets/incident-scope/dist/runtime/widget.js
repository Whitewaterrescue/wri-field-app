System.register(["jimu-core/emotion","jimu-core","jimu-arcgis","esri/request","esri/WebMap","esri/layers/GroupLayer","esri/core/reactiveUtils","esri/layers/ImageryLayer","esri/layers/ImageryTileLayer","esri/geometry/Point","esri/geometry/support/webMercatorUtils","esri/geometry/Extent","esri/Graphic","esri/geometry/operators/projectOperator"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_request__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_WebMap__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_GroupLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryTileLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_support_webMercatorUtils__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Extent__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_Graphic__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_operators_projectOperator__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_request__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_WebMap__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_GroupLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryTileLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_support_webMercatorUtils__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Extent__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_Graphic__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_operators_projectOperator__, "__esModule", { value: true });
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
				__WEBPACK_EXTERNAL_MODULE_esri_request__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_request__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_WebMap__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_WebMap__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_GroupLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_GroupLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryTileLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_ImageryTileLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_support_webMercatorUtils__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_support_webMercatorUtils__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Extent__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Extent__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_Graphic__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_Graphic__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_operators_projectOperator__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_operators_projectOperator__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./your-extensions/widgets/incident-scope/src/runtime/filters.ts"
/*!***********************************************************************!*\
  !*** ./your-extensions/widgets/incident-scope/src/runtime/filters.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PROJECT_FILTER_RE: () => (/* binding */ PROJECT_FILTER_RE),
/* harmony export */   applyDataSources: () => (/* binding */ applyDataSources),
/* harmony export */   hasProjectFilter: () => (/* binding */ hasProjectFilter),
/* harmony export */   rewriteFilter: () => (/* binding */ rewriteFilter)
/* harmony export */ });
/** Project-filter helpers of the Incident Picker (pure: no jimu / esri imports, unit-tested). */
const TAG = '[incident-scope]';
// Same project-style filter fields the activation runner rewrites
// (refresh_incident_map.py PROJECT_FIELDS / FILTER_RE) and wri-map-guard reads.
const PROJECT_FILTER_RE = /\b(ProjectName|project_name|incident_id|IncidentID|project|Project)(\s*(?:=|LIKE)\s*)'([^']*)'/gi;
/** Every project-style value in the expression set to `value` (runner semantics). */
function rewriteFilter(de, value) {
    const v = String(value).replace(/'/g, "''");
    return de.replace(PROJECT_FILTER_RE, (_m, field, op) => `${field}${op}'${v}'`);
}
function hasProjectFilter(de) {
    if (typeof de !== 'string' || !de)
        return false;
    PROJECT_FILTER_RE.lastIndex = 0;
    const hit = PROJECT_FILTER_RE.test(de);
    PROJECT_FILTER_RE.lastIndex = 0;
    return hit;
}
/**
 * The same rewrite on the app's DATA SOURCES (2026-12-02, 2612train): ExB widgets
 * that read a layer through its data source (Table, List, charts...) don't see
 * a layer's definitionExpression -- each data source keeps the web map's filter
 * it loaded with (schema.filter) and queries with that, so the Table's Work
 * Assignments tab kept showing the web map's own incident. ExB also writes that
 * filter back onto the map layer (why the "hold the pick" watcher exists).
 *
 * For every data source under this map's web map whose filter is project-style:
 * the filter is rewritten (views and selections read their main source's), and
 * set again as this widget's query on it -- the same rows, but a widget-query
 * change is what makes the Table / List re-read the filter and query again.
 * Data sources created later (a Table first opened after the pick) are caught by
 * the store watcher in the widget. Returns how many filters changed.
 */
function applyDataSources(all, rootId, value, widgetId) {
    if (!rootId || !value || !all)
        return 0;
    let n = 0;
    Object.keys(all).forEach(id => {
        const ds = all[id];
        try {
            if (!ds || ds.isDataView || ds.isLocal)
                return;
            if (typeof ds.getSchema !== 'function' || typeof ds.setSchema !== 'function')
                return;
            const root = typeof ds.getRootDataSource === 'function' ? ds.getRootDataSource() : null;
            if (!root || root.id !== rootId)
                return;
            const schema = ds.getSchema();
            const f = schema === null || schema === void 0 ? void 0 : schema.filter;
            if (!hasProjectFilter(f))
                return;
            const nf = rewriteFilter(f, value);
            if (nf !== f) {
                ds.setSchema(schema.set ? schema.set('filter', nf) : Object.assign(Object.assign({}, schema), { filter: nf }));
                n++;
            }
            // an equal query is a no-op inside ExB, so this only fires on a real change
            if (typeof ds.updateQueryParams === 'function')
                ds.updateQueryParams({ where: nf }, widgetId);
        }
        catch (e) {
            console.warn(TAG, 'data source', id, (e === null || e === void 0 ? void 0 : e.message) || e);
        }
    });
    return n;
}


/***/ },

/***/ "./your-extensions/widgets/incident-scope/src/runtime/gas-links.ts"
/*!*************************************************************************!*\
  !*** ./your-extensions/widgets/incident-scope/src/runtime/gas-links.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GAS_RE: () => (/* binding */ GAS_RE),
/* harmony export */   gasUrlFor: () => (/* binding */ gasUrlFor)
/* harmony export */ });
/**
 * Links and embeds that point at a WRI Google Apps Script web app.
 *
 *  - every one of them takes ?incident=<project key> (Ops, Resource Manager, Logistics, Safety,
 *    Finance, Sit Stat, the Gateway QR card), so they follow the incident shown;
 *  - the Gateway QR card (Mission Hub ?api=gatewayqr) also takes &token=<the signed-in viewer's
 *    ArcGIS token>. Mission Hub is open to anyone, so without proof of who is asking it can only
 *    show the QR; with a token that can open this incident's web map it shows the access code
 *    (2026-11-15 records audit: the card handed the code to anyone who had the URL).
 *
 * Pure, so it can be tested without a page.
 */
const GAS_RE = /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/;
/** The URL to use instead of `u`, or `u` itself when nothing has to change. */
function gasUrlFor(u, incident, token) {
    try {
        const x = new URL(u);
        if (!GAS_RE.test(x.origin + x.pathname))
            return u;
        let changed = false;
        if (incident && x.searchParams.get('incident') !== incident) {
            x.searchParams.set('incident', incident);
            changed = true;
        }
        if (x.searchParams.get('api') === 'gatewayqr' && token && x.searchParams.get('token') !== token) {
            x.searchParams.set('token', token);
            changed = true;
        }
        return changed ? x.toString() : u;
    }
    catch (e) {
        return u;
    }
}


/***/ },

/***/ "./your-extensions/widgets/incident-scope/src/runtime/key-places.tsx"
/*!***************************************************************************!*\
  !*** ./your-extensions/widgets/incident-scope/src/runtime/key-places.tsx ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KEY_PLACES_CSS: () => (/* binding */ KEY_PLACES_CSS),
/* harmony export */   KeyPlaces: () => (/* binding */ KeyPlaces),
/* harmony export */   mergeSame: () => (/* binding */ mergeSame)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var esri_geometry_Point__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! esri/geometry/Point */ "esri/geometry/Point");
/* harmony import */ var esri_geometry_support_webMercatorUtils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! esri/geometry/support/webMercatorUtils */ "esri/geometry/support/webMercatorUtils");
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
 * Key places (2026-11-04, batch 7; Sam run 2: "never found the staging area"; search returned businesses in
 * India). A "Key places" button beside the incident chip opens a list a crew member can tap to fly to:
 * the incident location, its command post, staging areas, boat ramps, decon, landing zones and aid stations (from
 * the incident's Recon points, 2026-11-04), the HASP site and the
 * nearest hospitals, each with its distance from the incident. Read from the layers already in the map
 * (their incident filter applies), so nothing new is published. Field App only: config.keyPlaces.
 */



// Cody 2026-11-04: key places come from the incident's Recon points (not public layers like PAD-US access points).
// recon: observation_type -> what the row says under the name. match: other map layers by title (near = miles, 0 = their own filter)
const GROUPS = [
    { key: 'icp', label: 'Command post', recon: { icp: 'Incident Command Post' }, near: 0, max: 2 },
    { key: 'staging', label: 'Staging', recon: { staging_area: 'Staging area', planned_staging_area: 'Planned staging area' }, near: 0, max: 4, empty: 'No staging area mapped for this incident yet: ask your supervisor.' },
    { key: 'ramp', label: 'Boat ramps', recon: { boat_ramp: 'Boat ramp' }, near: 0, max: 6 },
    { key: 'decon', label: 'Decon', recon: { decon: 'Decon' }, near: 0, max: 3 },
    { key: 'lz', label: 'Landing zones', recon: { landing_zone: 'Landing zone' }, near: 0, max: 3 },
    { key: 'aid', label: 'Aid stations', recon: { aid_station: 'Aid station' }, near: 0, max: 3 },
    { key: 'site', label: 'Site plan (HASP)', match: /HASP/i, near: 0, max: 2 },
    { key: 'hospital', label: 'Hospitals', recon: { hospital: 'Hospital (recon point)' }, match: /hospital/i, near: 60, max: 3 }
];
const RECON_TYPES = {};
GROUPS.forEach(g => Object.keys(g.recon || {}).forEach(t => { RECON_TYPES[t] = g.key; }));
const RECON_NEAR = 25; // miles, only when a recon layer in the map has no incident filter of its own
const isRecon = (l) => /recon/i.test(l.title || '') || /\/(WRI_Recon[^/]*\/FeatureServer\/0|WRI_Incident_Ops\/FeatureServer\/2)$/i.test(String(l.url || '') + (l.layerId != null ? '/' + l.layerId : ''));
const NAME_FIELDS = /^(name|site_?name|facility|facility_?name|title|label|project_?name|location_?name|loc_?name|staging_?name|sitename)$/i;
const LAYER_MS = 12000; // one slow or locked layer (an ArcGIS sign-in prompt waits forever) never stalls the list
const within = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timed out')), ms))]);
const SAME_PLACE_MI = 200 / 1609.344; // 2026-11-12: one place mapped twice (a recon "hospital" point + the hospital layer) within 200 m = one row
const toGeo = (g) => (g && g.spatialReference && g.spatialReference.isWebMercator) ? esri_geometry_support_webMercatorUtils__WEBPACK_IMPORTED_MODULE_3__.webMercatorToGeographic(g) : g;
/** great-circle miles between two lon/lat points */
const miles = (lon1, lat1, lon2, lat2) => {
    const r = Math.PI / 180, a = Math.pow(Math.sin((lat2 - lat1) * r / 2), 2) + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.pow(Math.sin((lon2 - lon1) * r / 2), 2);
    return 3958.8 * 2 * Math.asin(Math.min(1, Math.sqrt(a)));
};
const centerOf = (g) => { var _a; return g ? (g.type === 'point' ? g : (g.centroid || ((_a = g.extent) === null || _a === void 0 ? void 0 : _a.center) || null)) : null; };
function nameOf(layer, attrs) {
    const a = attrs || {};
    if (layer.displayField && a[layer.displayField])
        return String(a[layer.displayField]);
    const k = Object.keys(a).find(f => NAME_FIELDS.test(f) && a[f]);
    return k ? String(a[k]) : (layer.title || 'Place');
}
/**
 * Places in one group within ~200 m of each other are the same place (walkthrough 2026-11-12: Providence St. Patrick
 * Hospital listed twice, as a recon "hospital" point and from the hospital layer). Keep the recon point (it's the
 * incident's own pick) unless its name is only the generic type ("Hospital (recon point)"): then keep the one with a
 * real name; with neither recon, the longer (more descriptive) name.
 */
function mergeSame(rows) {
    const score = (p) => (p.generic ? 0 : 2) + (p.recon ? 1 : 0);
    const kept = [];
    rows.forEach(p => {
        const i = kept.findIndex(k => isFinite(k.lat) && isFinite(p.lat) && miles(k.lon, k.lat, p.lon, p.lat) <= SAME_PLACE_MI);
        if (i < 0) {
            kept.push(p);
            return;
        }
        const k = kept[i];
        const better = score(p) > score(k) || (score(p) === score(k) && !p.recon && !k.recon && p.label.length > k.label.length);
        if (better)
            kept[i] = p;
    });
    return kept;
}
function findPlaces(view, inc) {
    return __awaiter(this, void 0, void 0, function* () {
        const out = {};
        let reconFailed = false; // slow signal / sign-in: say so instead of "none mapped", and try again on the next open
        GROUPS.forEach(g => { out[g.key] = []; });
        const here = new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_2__["default"]({ x: inc.lon, y: inc.lat, spatialReference: { wkid: 4326 } });
        const layers = view.map.allLayers.toArray().filter((l) => l.type === 'feature' && typeof l.createQuery === 'function');
        const seen = new Set();
        const add = (key, l, f, label, sub) => {
            var _a;
            const c = toGeo(centerOf(f.geometry));
            const mi = (c && inc.lat != null) ? miles(inc.lon, inc.lat, c.x, c.y) : NaN;
            const id = `${key}:${label}:${c ? c.x.toFixed(5) + ',' + c.y.toFixed(5) : (_a = f.attributes) === null || _a === void 0 ? void 0 : _a[l.objectIdField]}`;
            if (seen.has(id))
                return; // the same point in two recon layers (legacy + Incident Ops)
            seen.add(id);
            f.layer = f.layer || l;
            const generic = label === sub || /^(HASP site)$/.test(label) || GROUPS.some(g => g.label === label);
            out[key].push({ id, label, sub, miles: mi, graphic: f, layer: l, lon: c ? c.x : NaN, lat: c ? c.y : NaN, recon: isRecon(l), generic });
        };
        const run = (l, setup, take) => __awaiter(this, void 0, void 0, function* () {
            try {
                yield within(l.load(), LAYER_MS);
                const q = l.createQuery(); // carries the layer's incident filter (definitionExpression)
                q.outFields = ['*'];
                q.returnGeometry = true;
                q.num = 100;
                if (setup(q) === false)
                    return;
                const r = yield within(l.queryFeatures(q), LAYER_MS);
                (r.features || []).forEach(take);
            }
            catch (e) {
                if (isRecon(l))
                    reconFailed = true;
                console.warn('[incident-scope] key places', l.title, (e === null || e === void 0 ? void 0 : e.message) || e);
            }
        });
        const types = Object.keys(RECON_TYPES);
        yield Promise.all([
            // one query per recon layer for every key-place type
            ...layers.filter(isRecon).map(l => run(l, q => {
                var _a;
                if (!((_a = l.fields) === null || _a === void 0 ? void 0 : _a.some((f) => f.name === 'observation_type')))
                    return false;
                const w = `observation_type IN (${types.map(t => `'${t}'`).join(',')})`;
                const own = q.where && q.where !== '1=1';
                q.where = own ? `(${q.where}) AND ${w}` : w;
                if (!own && inc.lat != null) {
                    q.geometry = here;
                    q.distance = RECON_NEAR;
                    q.units = 'miles';
                    q.spatialRelationship = 'intersects';
                }
            }, f => {
                var _a, _b;
                const t = (_a = f.attributes) === null || _a === void 0 ? void 0 : _a.observation_type;
                const g = GROUPS.find(x => x.key === RECON_TYPES[t]);
                if (!g)
                    return;
                add(g.key, l, f, String(((_b = f.attributes) === null || _b === void 0 ? void 0 : _b.description) || '').trim() || g.recon[t], g.recon[t]);
            })),
            // other layers by title (the incident's HASP site, hospitals)
            ...GROUPS.filter(g => g.match).flatMap(g => layers.filter(l => !isRecon(l) && g.match.test(l.title || '')).map(l => run(l, q => {
                if (g.near && inc.lat != null) {
                    q.geometry = here;
                    q.distance = g.near;
                    q.units = 'miles';
                    q.spatialRelationship = 'intersects';
                }
            }, f => {
                let label = nameOf(l, f.attributes);
                if (label.toLowerCase() === String(inc.project_key || '').toLowerCase())
                    label = l.title;
                // a bare number (the HASP layer's display field is its object id) or a raw layer name says nothing to a crew
                // member (Alex 2026-11-05: "73 / WRI_HASP_V5 – HASP"): use the group's own words for those
                if (/^\d+$/.test(label.trim()) || /_/.test(label))
                    label = g.key === 'site' ? 'HASP site' : g.label;
                add(g.key, l, f, label, g.key === 'site' ? 'Site plan (HASP)' : String(l.title || '').replace(/_/g, ' '));
            })))
        ]);
        GROUPS.forEach(g => {
            out[g.key] = mergeSame(out[g.key]);
            out[g.key].sort((a, b) => (isFinite(a.miles) ? a.miles : 1e9) - (isFinite(b.miles) ? b.miles : 1e9));
            out[g.key] = out[g.key].slice(0, g.max);
        });
        return { groups: out, reconFailed };
    });
}
const KEY_PLACES_CSS = `
.wri-kp-btn{display:flex;align-items:center;gap:6px;color:#f1f5f9;font:inherit;background:#1f2933;border:1px solid #3e4c59;border-radius:999px;padding:7px 12px;margin-top:6px;box-shadow:0 2px 10px rgba(0,0,0,.45);cursor:pointer;min-height:36px}
.wri-kp{position:fixed;inset:0;z-index:10055;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}
.wri-kp-card{background:#1f2933;color:#f1f5f9;border-radius:16px 16px 0 0;width:100%;max-width:480px;max-height:75vh;overflow:auto;padding:14px 14px calc(14px + env(safe-area-inset-bottom,0px));font:15px/1.35 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif}
.wri-kp-top{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.wri-kp-top b{flex:1;font-size:17px}
.wri-kp-x{background:#323f4b;color:#fff;border:0;border-radius:18px;padding:9px 16px;font:700 14px inherit;cursor:pointer}
.wri-kp-hd{font-size:12px;letter-spacing:.04em;text-transform:uppercase;opacity:.65;margin:12px 2px 4px}
.wri-kp-it{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;text-align:left;background:#26323d;border:0;border-radius:10px;color:#f1f5f9;font:inherit;padding:10px 12px;margin:4px 0;cursor:pointer}
.wri-kp-it span{flex:1;min-width:0}
.wri-kp-it small{display:block;opacity:.65;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wri-kp-mi{flex:none;font-weight:700;opacity:.85}
.wri-kp-none{opacity:.7;font-size:13px;padding:6px 2px}
.wri-kp-spin{display:inline-block;width:16px;height:16px;border:3px solid #3e4c59;border-top-color:#EC2329;border-radius:50%;animation:wri-kp-s .8s linear infinite;vertical-align:-3px;margin-right:8px}
@keyframes wri-kp-s{to{transform:rotate(360deg)}}
`;
const KeyPlaces = (props) => {
    const { view, incident } = props;
    const [open, setOpen] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [busy, setBusy] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [places, setPlaces] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(null);
    const forRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef('');
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => { setPlaces(null); forRef.current = ''; }, [incident === null || incident === void 0 ? void 0 : incident.incident_id]);
    if (!view || !incident)
        return null;
    const onOpen = () => __awaiter(void 0, void 0, void 0, function* () {
        setOpen(true);
        if (places && forRef.current === incident.incident_id)
            return;
        setBusy(true);
        try {
            const p = yield findPlaces(view, incident);
            forRef.current = p.reconFailed ? '' : incident.incident_id;
            setPlaces(p);
        }
        finally {
            setBusy(false);
        }
    });
    const go = (target, graphic) => __awaiter(void 0, void 0, void 0, function* () {
        setOpen(false);
        try {
            yield view.goTo({ target, scale: 6000 });
            if (graphic)
                view.openPopup ? view.openPopup({ features: [graphic], location: centerOf(graphic.geometry) }) : view.popup.open({ features: [graphic] });
        }
        catch (e) { }
    });
    const fmt = (m) => !isFinite(m) ? '' : m < 0.1 ? 'at the incident' : `${m < 10 ? m.toFixed(1) : Math.round(m)} mi`;
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "wri-kp-btn", onClick: onOpen, "aria-haspopup": "dialog", children: "\uD83D\uDCCD Key places" }), open
                ? jimu_core__WEBPACK_IMPORTED_MODULE_1__.ReactDOM.createPortal((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-kp", onClick: e => { if (e.target === e.currentTarget)
                        setOpen(false); }, children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-kp-card", role: "dialog", "aria-label": "Key places", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-kp-top", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("b", { children: ["Key places \u00B7 ", incident.project_key] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "wri-kp-x", onClick: () => setOpen(false), children: "Close" })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-kp-none", style: { padding: '0 2px 4px' }, children: "Distances are straight-line from the incident location, not driving distance." }), incident.lat != null
                                ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "wri-kp-it", onClick: () => go(new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_2__["default"]({ x: incident.lon, y: incident.lat, spatialReference: { wkid: 4326 } })), children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { children: ["Incident location", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("small", { children: incident.incident_name || incident.project_key })] }) })
                                : null, busy ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-kp-none", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-kp-spin" }), "Finding places near the incident\u2026"] }) : null, !busy && places
                                ? GROUPS.map(g => {
                                    const rows = places.groups[g.key] || [];
                                    if (!rows.length && !g.empty)
                                        return null;
                                    const empty = places.reconFailed && g.recon ? `Couldn't reach the Recon points (slow signal?). Close and tap Key places again.` : g.empty;
                                    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-kp-hd", children: g.label }), rows.length
                                                ? rows.map(p => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", { className: "wri-kp-it", onClick: () => go(p.graphic.geometry, p.graphic), children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { children: [p.label, (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("small", { children: p.sub })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", { className: "wri-kp-mi", children: fmt(p.miles) })] }, p.id)))
                                                : (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-kp-none", children: empty })] }, g.key));
                                })
                                : null] }) }), document.body)
                : null] }));
};


/***/ },

/***/ "./your-extensions/widgets/incident-scope/src/runtime/resource-bar.tsx"
/*!*****************************************************************************!*\
  !*** ./your-extensions/widgets/incident-scope/src/runtime/resource-bar.tsx ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RESOURCE_BAR_CSS: () => (/* binding */ RESOURCE_BAR_CSS),
/* harmony export */   ResourceBar: () => (/* binding */ ResourceBar)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var esri_request__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! esri/request */ "esri/request");
/* harmony import */ var _key_places__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./key-places */ "./your-extensions/widgets/incident-scope/src/runtime/key-places.tsx");
/* harmony import */ var _resource_totals__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./resource-totals */ "./your-extensions/widgets/incident-scope/src/runtime/resource-totals.ts");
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
 * Resource bar (2026-11-14, Cody): a strip across the top of the map, like the RM dashboard's totals strip, with
 * what is on site for the incident. Tap a tile for its units; tap a unit and the map flies to where it is.
 * Response viewers: config.resourceBar.
 *
 * Nothing new is published. It reads layers already in the viewer's map, found by title (no URLs here, the
 * sublayer ids differ between the field view and the client board views):
 *   - "Incident Resources": RM's Reviewed Resources, mirrored every 3 min by the Ops COP publisher.
 *   - where a unit is, first hit wins (the mirrored rows mostly carry no point of their own):
 *       1. the unit's own point (RM gave it a Location Reference);
 *       2. the Recon point RM placed it on ("Recon Resources" table -> its parent Recon point);
 *       3. its task force's work assignment ("Work Assignments", same tf_unit_id);
 *       4. none: the row is listed but says it isn't placed on the map yet.
 *   - "Pers. In": headcount_total from the Incident_Status table beside the resources layer (a number only; the
 *     roster with names and phones stays in RM). The tile is left out when the view has no such table.
 */




const TAG = '[incident-scope] resource bar';
const REFRESH_MS = 180000; // the COP publisher rebuilds the layer every 3 minutes
const LAYER_MS = 15000;
const BAR_H = 46;
const within = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timed out')), ms))]);
const sq = (s) => String(s == null ? '' : s).replace(/'/g, "''");
const gid = (v) => String(v || '').replace(/[{}]/g, '').toLowerCase();
const hasPoint = (g) => !!g && (g.type !== 'point' || (isFinite(g.x) && isFinite(g.y)));
const centerOf = (g) => { var _a; return g ? (g.type === 'point' ? g : (g.centroid || ((_a = g.extent) === null || _a === void 0 ? void 0 : _a.center) || null)) : null; };
const allFeatureLayers = (view) => {
    var _a, _b;
    const m = view.map;
    const ls = (((_a = m.allLayers) === null || _a === void 0 ? void 0 : _a.toArray()) || []).concat(((_b = m.allTables) === null || _b === void 0 ? void 0 : _b.toArray()) || []);
    return ls.filter((l) => l && l.type === 'feature' && typeof l.createQuery === 'function');
};
const byTitle = (view, re) => allFeatureLayers(view).filter(l => re.test(l.title || ''));
const hasField = (l, name) => { var _a; return !!((_a = l.fields) === null || _a === void 0 ? void 0 : _a.some((f) => f.name === name)); };
/** every row of a layer for a where clause (pages past the service's record limit) */
function rows(l, where, geometry) {
    return __awaiter(this, void 0, void 0, function* () {
        yield within(l.load(), LAYER_MS);
        const out = [];
        for (let start = 0; out.length < 5000;) {
            const q = l.createQuery();
            q.where = where;
            q.outFields = ['*'];
            q.returnGeometry = geometry;
            q.orderByFields = [l.objectIdField];
            q.start = start;
            q.num = 1000;
            const r = yield within(l.queryFeatures(q), LAYER_MS);
            const fs = r.features || [];
            fs.forEach((f) => { f.layer = f.layer || l; });
            out.push(...fs);
            if (!r.exceededTransferLimit || !fs.length)
                break;
            start += fs.length;
        }
        return out;
    });
}
/** the incident's rows: by its key where the layer has project_name (never a stale filter from the last incident) */
const incidentWhere = (l, inc, extra = '') => {
    const own = hasField(l, 'project_name') ? `project_name = '${sq(inc.project_key)}'` : (l.definitionExpression || '1=1');
    return extra ? `(${own}) AND ${extra}` : own;
};
/** headcount_total from the newest Incident_Status row, or null when the view doesn't carry that table */
function headcount(resLayer, inc) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c;
        try {
            const root = String(resLayer.url || '').replace(/\/\d+\/?$/, '');
            if (!root)
                return null;
            const svc = (yield within((0,esri_request__WEBPACK_IMPORTED_MODULE_2__["default"])(root, { query: { f: 'json' }, responseType: 'json' }), LAYER_MS)).data;
            const t = (svc.tables || []).concat(svc.layers || []).find((x) => /^incident_status$/i.test(x.name || ''));
            if (!t)
                return null;
            const r = (yield within((0,esri_request__WEBPACK_IMPORTED_MODULE_2__["default"])(`${root}/${t.id}/query`, {
                query: { f: 'json', where: `project_name = '${sq(inc.project_key)}'`, outFields: 'headcount_total,as_of', orderByFields: 'as_of DESC', resultRecordCount: 1, returnGeometry: false },
                responseType: 'json'
            }), LAYER_MS)).data;
            const n = (_c = (_b = (_a = r.features) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.attributes) === null || _c === void 0 ? void 0 : _c.headcount_total;
            return n == null ? null : Number(n);
        }
        catch (e) {
            console.warn(TAG, 'headcount', (e === null || e === void 0 ? void 0 : e.message) || e);
            return null;
        }
    });
}
function load(view, inc, resLayer) {
    return __awaiter(this, void 0, void 0, function* () {
        const feats = yield rows(resLayer, incidentWhere(resLayer, inc, "(review_status IS NULL OR review_status <> 'Pending')"), true);
        const units = [];
        const own = {};
        feats.forEach((f) => {
            var _a;
            const key = String((_a = f.attributes) === null || _a === void 0 ? void 0 : _a[resLayer.objectIdField]);
            const u = (0,_resource_totals__WEBPACK_IMPORTED_MODULE_4__.toUnit)(f.attributes, key);
            if (!u)
                return;
            units.push(u);
            own[key] = f;
        });
        const where = {};
        units.forEach(u => {
            const f = own[u.key];
            if (hasPoint(f.geometry))
                where[u.key] = { label: 'on the map', target: f.geometry, graphic: f };
        });
        const need = () => units.filter(u => !where[u.key]);
        // the three lookups never fail the bar: a unit they can't place just says so
        const [hc] = yield Promise.all([
            headcount(resLayer, inc),
            (() => __awaiter(this, void 0, void 0, function* () {
                var _a, _b;
                // 2. the Recon point RM placed it on: the publisher's pointer from RM's Location text, else the
                //    Recon Resources link row (a map may hold no such table; the pointer still works)
                try {
                    if (!need().length)
                        return;
                    const tables = byTitle(view, /recon[ _]resources/i);
                    const recons = allFeatureLayers(view).filter(l => !l.isTable && /recon/i.test(l.title || ''));
                    if (!recons.length)
                        return;
                    const parentOf = {};
                    for (const t of tables) {
                        yield within(t.load(), LAYER_MS);
                        if (!hasField(t, 'resource_id') || !hasField(t, 'parentglobalid'))
                            continue;
                        const w = hasField(t, 'incident_id') ? `incident_id IN ('${sq(inc.incident_id)}','${sq(inc.project_key)}')` : '1=1';
                        (yield rows(t, w, false)).forEach((r) => {
                            var _a;
                            if ((_a = r.attributes) === null || _a === void 0 ? void 0 : _a.resource_id)
                                parentOf[String(r.attributes.resource_id)] = gid(r.attributes.parentglobalid);
                        });
                    }
                    const parent = (u) => u.reconGid || parentOf[u.resourceId];
                    const wanted = new Set(need().map(parent).filter(Boolean));
                    if (!wanted.size)
                        return;
                    const points = {};
                    for (const l of recons) {
                        yield within(l.load(), LAYER_MS);
                        if (!hasField(l, 'observation_type'))
                            continue;
                        const gf = l.globalIdField || ((_b = (_a = l.fields) === null || _a === void 0 ? void 0 : _a.find((f) => f.type === 'global-id')) === null || _b === void 0 ? void 0 : _b.name);
                        if (!gf)
                            continue;
                        (yield rows(l, incidentWhere(l, inc), true)).forEach((p) => { var _a; if (hasPoint(p.geometry))
                            points[gid((_a = p.attributes) === null || _a === void 0 ? void 0 : _a[gf])] = p; });
                    }
                    need().forEach(u => {
                        const p = points[parent(u)];
                        if (!p)
                            return;
                        const a = p.attributes || {};
                        const name = String(a.description || '').split('\n')[0].trim() || String(a.observation_type || 'recon point').replace(/_/g, ' ');
                        where[u.key] = { label: `at ${name}`, target: p.geometry, graphic: p };
                    });
                }
                catch (e) {
                    console.warn(TAG, 'recon placement', (e === null || e === void 0 ? void 0 : e.message) || e);
                }
            }))()
        ]);
        // 3. its task force's work assignment (in progress before planned before done)
        try {
            const left = need().filter(u => u.tf);
            const was = left.length ? byTitle(view, /work[ _]assignments/i).filter(l => !/recon/i.test(l.title || '')) : [];
            const rank = (s) => { var _a; return ((_a = { in_progress: 0, planned: 1 }[String(s || '').toLowerCase()]) !== null && _a !== void 0 ? _a : 2); };
            const best = {};
            for (const l of was) {
                yield within(l.load(), LAYER_MS);
                if (!hasField(l, 'tf_unit_id'))
                    continue;
                (yield rows(l, incidentWhere(l, inc), true)).forEach((w) => {
                    var _a;
                    const tf = String(((_a = w.attributes) === null || _a === void 0 ? void 0 : _a.tf_unit_id) || '');
                    if (!tf || !hasPoint(w.geometry))
                        return;
                    if (!best[tf] || rank(w.attributes.wa_status) < rank(best[tf].attributes.wa_status))
                        best[tf] = w;
                });
            }
            left.forEach(u => {
                const w = best[u.tf];
                if (!w)
                    return;
                const a = w.attributes || {};
                where[u.key] = { label: `with ${u.division || u.branch || 'its task force'}: ${a.location_name || a.title || 'work assignment'}`, target: w.geometry, graphic: w };
            });
        }
        catch (e) {
            console.warn(TAG, 'work assignments', (e === null || e === void 0 ? void 0 : e.message) || e);
        }
        return { units, where, headcount: hc, at: Date.now() };
    });
}
const RESOURCE_BAR_CSS = `
.wri-rb-on>.wri-rb-under{margin-top:${BAR_H}px!important;height:calc(100% - ${BAR_H}px)!important}
.wri-rb{position:absolute;top:0;left:0;right:0;z-index:2;height:${BAR_H}px;box-sizing:border-box;display:flex;align-items:stretch;gap:4px;padding:4px 6px;background:#1f2933;border-bottom:1px solid #3e4c59;box-shadow:0 2px 8px rgba(0,0,0,.35);overflow-x:auto;overflow-y:hidden;scrollbar-width:none;font:600 13px/1.1 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif;color:#f1f5f9}
.wri-rb::-webkit-scrollbar{display:none}
.wri-rb-t{flex:1 0 auto;min-width:74px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:#26323d;border:1px solid #3e4c59;border-radius:8px;color:#f1f5f9;font:inherit;padding:2px 10px;cursor:pointer}
.wri-rb-t:hover:not(:disabled),.wri-rb-t:focus-visible{background:#323f4b;border-color:#EC2329;outline:0}
.wri-rb-t:disabled{cursor:default;opacity:.55}
.wri-rb-t.s{cursor:default}
.wri-rb-v{font-size:16px;font-weight:700;color:#fff;white-space:nowrap}
.wri-rb-v i{font-style:normal;font-size:10px;font-weight:600;opacity:.7;margin-left:2px}
.wri-rb-l{font-size:9px;letter-spacing:.05em;text-transform:uppercase;opacity:.7;white-space:nowrap}
.wri-rb-msg{flex:1;display:flex;align-items:center;gap:8px;padding:0 8px;font-weight:500;font-size:13px;white-space:nowrap}
.wri-rb-msg button{background:#323f4b;color:#fff;border:0;border-radius:14px;padding:6px 12px;font:700 12px inherit;cursor:pointer}
.wri-rb-spin{display:inline-block;width:14px;height:14px;border:3px solid #3e4c59;border-top-color:#EC2329;border-radius:50%;animation:wri-rb-s .8s linear infinite;flex:none}
@keyframes wri-rb-s{to{transform:rotate(360deg)}}
.wri-rb-old{flex:none;align-self:center;font-size:11px;font-weight:500;opacity:.75;padding:0 4px;white-space:nowrap}
.wri-rb-st{flex:none;font-size:11px;font-weight:700;padding:3px 7px;border-radius:999px;background:#3e4c59;white-space:nowrap}
.wri-rb-st.deployed{background:#14532d}.wri-rb-st.assigned{background:#1e3a8a}.wri-rb-st.staged{background:#713f12}.wri-rb-st.available{background:#3e4c59}.wri-rb-st.in{background:#581c87}
.wri-kp-it.off{opacity:.6;cursor:default}
.wri-kp-it.busy{opacity:.7}
`;
const ResourceBar = (props) => {
    const { view, incident } = props;
    const [data, setData] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(null);
    const [busy, setBusy] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [failed, setFailed] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [hasLayer, setHasLayer] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [tile, setTile] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(null);
    const [going, setGoing] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState('');
    const [host, setHost] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(null);
    const seq = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(0);
    const titleRe = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useMemo(() => {
        try {
            return new RegExp(props.layerTitle || 'incident[ _]resources', 'i');
        }
        catch (e) {
            return /incident[ _]resources/i;
        }
    }, [props.layerTitle]);
    const key = (incident === null || incident === void 0 ? void 0 : incident.incident_id) || '';
    const refresh = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useCallback((quiet) => __awaiter(void 0, void 0, void 0, function* () {
        if (!view || !incident)
            return;
        const layer = byTitle(view, titleRe).find(l => !l.isTable) || null;
        setHasLayer(!!layer);
        if (!layer)
            return;
        const mine = ++seq.current;
        if (!quiet)
            setBusy(true);
        try {
            const d = yield load(view, incident, layer);
            if (mine !== seq.current)
                return;
            setData(d);
            setFailed(false);
        }
        catch (e) {
            console.warn(TAG, (e === null || e === void 0 ? void 0 : e.message) || e);
            if (mine === seq.current)
                setFailed(true);
        }
        finally {
            if (mine === seq.current)
                setBusy(false);
        }
    }), [view, key, titleRe]);
    // load for the incident, again every 3 min while the tab shows, and when the map's layers arrive
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        setData(null);
        setFailed(false);
        setTile(null);
        if (!view || !incident)
            return;
        refresh();
        const t = setInterval(() => { if (document.visibilityState !== 'hidden')
            refresh(true); }, REFRESH_MS);
        const onVis = () => { if (document.visibilityState === 'visible')
            refresh(true); };
        document.addEventListener('visibilitychange', onVis);
        // the map's layers (and a client layer pack) can arrive after the view does
        let h = null;
        let deb = null;
        let had = byTitle(view, titleRe).length;
        try {
            h = view.map.allLayers.on('change', () => {
                clearTimeout(deb);
                deb = setTimeout(() => { const n = byTitle(view, titleRe).length; if (n !== had) {
                    had = n;
                    refresh(true);
                } }, 1500);
            });
        }
        catch (e) { }
        return () => { seq.current++; clearInterval(t); clearTimeout(deb); document.removeEventListener('visibilitychange', onVis); try {
            h === null || h === void 0 ? void 0 : h.remove();
        }
        catch (e) { } };
    }, [view, key, refresh]);
    // no strip for an incident with nothing in RM yet (a standing project on a client viewer would show a row of
    // zeros for ever); it appears with the first on-site or inbound unit, or to say the read failed
    const show = !!view && !!incident && hasLayer && (data ? data.units.length > 0 : failed);
    // The strip takes the top 46 px of the Map widget's own box and the widget's content (the map AND ExB's map
    // tools: search, coordinates, full screen, the tool bar) moves down under it, so nothing is covered and the
    // map just gets 46 px shorter. Outside ExB's widget wrapper (never seen) it falls back to an overlay.
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        var _a, _b;
        if (!show || !view.container)
            return;
        const el = document.createElement('div');
        el.className = 'wri-rb-host';
        const box = ((_b = (_a = view.container).closest) === null || _b === void 0 ? void 0 : _b.call(_a, '[data-widgetid]')) || null;
        const inner = box && Array.from(box.children).find((c) => c.contains(view.container));
        let undo = () => { };
        if (box && inner) {
            box.classList.add('wri-rb-on');
            inner.classList.add('wri-rb-under');
            box.appendChild(el);
            undo = () => { box.classList.remove('wri-rb-on'); inner.classList.remove('wri-rb-under'); };
        }
        else {
            try {
                if (getComputedStyle(view.container).position === 'static')
                    view.container.style.position = 'relative';
            }
            catch (e) { }
            view.container.appendChild(el);
            const before = view.padding || {};
            try {
                view.padding = Object.assign(Object.assign({}, before), { top: (Number(before.top) || 0) + BAR_H });
            }
            catch (e) { }
            undo = () => { var _a; try {
                if (!view.destroyed)
                    view.padding = Object.assign(Object.assign({}, (view.padding || {})), { top: Math.max(0, (Number((_a = view.padding) === null || _a === void 0 ? void 0 : _a.top) || 0) - BAR_H) });
            }
            catch (e) { } };
        }
        setHost(el);
        return () => { setHost(null); try {
            el.remove();
        }
        catch (e) { } ; undo(); };
    }, [show, view]);
    if (!show || !host)
        return null;
    const go = (u) => __awaiter(void 0, void 0, void 0, function* () {
        var _a;
        const w = data === null || data === void 0 ? void 0 : data.where[u.key];
        if (!w || going)
            return;
        setGoing(u.key);
        try {
            const l = (_a = w.graphic) === null || _a === void 0 ? void 0 : _a.layer;
            if (l && l.visible === false)
                l.visible = true;
            yield view.goTo({ target: w.target, scale: 6000 });
            setTile(null);
            if (view.openPopup)
                view.openPopup({ features: [w.graphic], location: centerOf(w.target) });
            else
                view.popup.open({ features: [w.graphic] });
        }
        catch (e) {
            setTile(null);
        }
        finally {
            setGoing('');
        }
    });
    const row = (u) => {
        const w = data.where[u.key];
        const sub = [u.spec, u.org, [u.branch, u.division].filter(Boolean).join(' / ')].filter(Boolean).join(' · ');
        return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", { className: 'wri-kp-it' + (w ? '' : ' off') + (going === u.key ? ' busy' : ''), disabled: !w || !!going, title: w ? 'Zoom the map to this unit' : 'RM has not placed this unit on a map location yet', onClick: () => go(u), children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { children: [u.name, (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("small", { children: sub }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("small", { children: [going === u.key ? 'Zooming…' : w ? `📍 ${w.label}` : 'Not placed on the map yet', u.group === 'inbound' && u.eta ? ` · ETA ${u.eta}` : ''] })] }), going === u.key ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-rb-spin", style: { flex: 'none' } }) : (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", { className: 'wri-rb-st ' + (u.group === 'inbound' ? 'in' : u.status.toLowerCase()), children: u.status })] }, u.key));
    };
    const sheet = () => {
        const { onsite, inbound } = (0,_resource_totals__WEBPACK_IMPORTED_MODULE_4__.tileUnits)(tile, data.units);
        const placed = onsite.concat(inbound).filter(u => data.where[u.key]).length;
        return jimu_core__WEBPACK_IMPORTED_MODULE_1__.ReactDOM.createPortal((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-kp", onClick: e => { if (e.target === e.currentTarget)
                setTile(null); }, children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-kp-card", role: "dialog", "aria-label": `${tile.label} on site`, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-kp-top", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("b", { children: [tile.label, " \u00B7 ", incident.project_key] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "wri-kp-x", onClick: () => setTile(null), children: "Close" })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-kp-none", style: { padding: '0 2px 4px' }, children: placed ? 'Tap a unit to zoom the map to where Resource Management placed it.' : 'None of these are placed on a map location in Resource Management yet.' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-kp-hd", children: ["On site (", onsite.length, tile.sum ? `, ${(0,_resource_totals__WEBPACK_IMPORTED_MODULE_4__.fmtNum)((0,_resource_totals__WEBPACK_IMPORTED_MODULE_4__.tileValue)(tile, data.units))}${tile.unit ? ' ' + tile.unit : ''}` : '', ")"] }), onsite.length ? onsite.map(row) : (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-kp-none", children: "None on site." }), inbound.length ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-kp-hd", children: ["Inbound (", inbound.length, ")"] }) : null, inbound.map(row)] }) }), document.body);
    };
    const mins = data ? Math.round((Date.now() - data.at) / 60000) : 0;
    return jimu_core__WEBPACK_IMPORTED_MODULE_1__.ReactDOM.createPortal((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("style", { children: _key_places__WEBPACK_IMPORTED_MODULE_3__.KEY_PLACES_CSS + RESOURCE_BAR_CSS }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-rb", role: "toolbar", "aria-label": "Resources on site", children: !data
                    ? ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-rb-msg", children: busy || !failed
                            ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-rb-spin" }), "Loading resources on site\u2026"] })
                            : (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: ["Couldn't load the resources (slow signal or sign-in). ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { disabled: busy, onClick: () => refresh(), children: "Try again" })] }) }))
                    : ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: [_resource_totals__WEBPACK_IMPORTED_MODULE_4__.TILES.map(t => {
                                const { onsite, inbound } = (0,_resource_totals__WEBPACK_IMPORTED_MODULE_4__.tileUnits)(t, data.units);
                                const none = !onsite.length && !inbound.length;
                                return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", { className: "wri-rb-t", disabled: none, title: none ? `${t.title}: none` : `${t.title}. Tap for the list.`, onClick: () => setTile(t), children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { className: "wri-rb-v", children: [(0,_resource_totals__WEBPACK_IMPORTED_MODULE_4__.fmtNum)((0,_resource_totals__WEBPACK_IMPORTED_MODULE_4__.tileValue)(t, data.units)), t.unit ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", { children: t.unit }) : null] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-rb-l", children: t.label })] }, t.key));
                            }), data.headcount != null
                                ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-rb-t s", title: "People checked in on this incident (count only)", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-rb-v", children: (0,_resource_totals__WEBPACK_IMPORTED_MODULE_4__.fmtNum)(data.headcount) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-rb-l", children: "Pers. In" })] })
                                : null, failed ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { className: "wri-rb-old", title: "The last refresh failed; these numbers are from the last good read.", children: ["as of ", mins, " min ago"] }) : null] })) }), tile && data ? sheet() : null] }), host);
};


/***/ },

/***/ "./your-extensions/widgets/incident-scope/src/runtime/resource-totals.ts"
/*!*******************************************************************************!*\
  !*** ./your-extensions/widgets/incident-scope/src/runtime/resource-totals.ts ***!
  \*******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TILES: () => (/* binding */ TILES),
/* harmony export */   fmtNum: () => (/* binding */ fmtNum),
/* harmony export */   groupOf: () => (/* binding */ groupOf),
/* harmony export */   inTile: () => (/* binding */ inTile),
/* harmony export */   kindWord: () => (/* binding */ kindWord),
/* harmony export */   parseNum: () => (/* binding */ parseNum),
/* harmony export */   reconPointer: () => (/* binding */ reconPointer),
/* harmony export */   tileUnits: () => (/* binding */ tileUnits),
/* harmony export */   tileValue: () => (/* binding */ tileValue),
/* harmony export */   toUnit: () => (/* binding */ toUnit)
/* harmony export */ });
/**
 * Resource bar totals (2026-11-14, Cody: "a bar across the top ... similar to the resource bar in the RM dashboard").
 * Pure functions, no map or jimu imports, so they can be unit-tested.
 *
 * Same tiles and the same counting as the RM dashboard's totals strip (wri-resource-manager Desktop.html,
 * updateResourceStats / parseNum): sums of boom feet, recovery and storage, and a count by the first word of the
 * resource kind. Cody's picks: the numbers count only units ON SITE (Staged, Deployed, Assigned, Available);
 * Ordered / En Route units are INBOUND (listed with their ETA, never counted); everything else is left out.
 * An "Other" tile holds every kind the RM strip has no tile for, so each on-site unit can be reached.
 */
const TILES = [
    { key: 'boom', label: 'Boom', unit: 'ft', sum: 'boom', title: 'Feet of boom on site' },
    { key: 'recovery', label: 'Recovery', sum: 'recovery', title: 'Recovery capacity on site (sum of the Recovery field)' },
    { key: 'storage', label: 'Storage', unit: 'gal', sum: 'storage', title: 'Liquid storage on site, gallons' },
    { key: 'vessels', label: 'Vessels', word: 'vessel', title: 'Vessels on site' },
    { key: 'trucks', label: 'Trucks', word: 'vehicle', title: 'Vehicles on site' },
    { key: 'trailers', label: 'Trailers', word: 'trailer', title: 'Trailers on site' },
    { key: 'skimmers', label: 'Skimmers', word: 'skimmer', title: 'Skimmers on site' },
    { key: 'other', label: 'Other', title: 'Everything else on site (comms, aircraft, equipment, supplies)' }
];
const ON_SITE = ['staged', 'deployed', 'assigned', 'available'];
const INBOUND = ['ordered', 'en route', 'enroute', 'en_route'];
const OWN_TILE = ['vessel', 'vehicle', 'trailer', 'skimmer', 'boom'];
/** first number in a value ("1,500 ft" -> 1500), 0 when there is none: RM's parseNum */
function parseNum(v) {
    if (typeof v === 'number')
        return isFinite(v) ? v : 0;
    const m = String(v == null ? '' : v).replace(/,/g, '').match(/-?\d+(\.\d+)?/);
    return m ? Number(m[0]) : 0;
}
const kindWord = (kind) => String(kind || '').trim().toLowerCase().split(/[\s,\-(/]/)[0];
function groupOf(status) {
    const s = String(status || '').trim().toLowerCase();
    if (ON_SITE.includes(s))
        return 'onsite';
    if (INBOUND.includes(s))
        return 'inbound';
    return null;
}
/**
 * 'RECON:<GlobalID>' in location_id -> the bare lower-case GlobalID, else ''. The Ops publisher writes it when
 * RM's Location text names a recon point on the incident (2026-11-15), so a unit can be found without a map
 * point of its own. Any other value is a Location Reference id and is left alone.
 */
function reconPointer(v) {
    const m = String(v == null ? '' : v).trim().match(/^RECON:\s*\{?([0-9a-f-]{32,36})\}?$/i);
    return m ? m[1].toLowerCase() : '';
}
function etaText(v) {
    if (v == null || v === '')
        return '';
    if (typeof v === 'number' && v > 1e11) {
        const d = new Date(v);
        return d.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    }
    return String(v);
}
/** One layer row -> a unit, or null when its status is neither on site nor inbound (released, demobilized, ...). */
function toUnit(attrs, key) {
    const a = attrs || {};
    const group = groupOf(a.status);
    if (!group)
        return null;
    const s = (v) => String(v == null ? '' : v).trim();
    const kind = s(a.resource_kind);
    return {
        key,
        name: s(a.identification) || s(a.resource_type) || kind || 'Resource',
        spec: s(a.specification),
        kind,
        word: kindWord(kind),
        status: s(a.status),
        group,
        org: s(a.organization_code),
        branch: s(a.branch),
        division: /^\(no group\)$/i.test(s(a.division)) ? '' : s(a.division),
        tf: s(a.tf_unit_id),
        resourceId: s(a.resource_id),
        reconGid: reconPointer(a.location_id),
        eta: etaText(a.eta),
        boom: parseNum(a.boom_ft),
        recovery: parseNum(a.recovery_edrc),
        storage: parseNum(a.liquid_storage),
        attrs: a
    };
}
/** Does this unit belong in a tile's list? (a skimmer with a recovery figure is under Skimmers and Recovery) */
function inTile(t, u) {
    if (t.sum === 'boom')
        return u.word === 'boom' || u.boom > 0;
    if (t.sum)
        return u[t.sum] > 0;
    if (t.word)
        return u.word === t.word;
    return !OWN_TILE.includes(u.word);
}
/** The tile's number: on-site units only. */
function tileValue(t, units) {
    const on = units.filter(u => u.group === 'onsite' && inTile(t, u));
    return t.sum ? on.reduce((n, u) => n + u[t.sum], 0) : on.length;
}
function tileUnits(t, units) {
    const mine = units.filter(u => inTile(t, u)).sort((a, b) => a.name.localeCompare(b.name) || a.key.localeCompare(b.key));
    return { onsite: mine.filter(u => u.group === 'onsite'), inbound: mine.filter(u => u.group === 'inbound') };
}
const fmtNum = (n) => Math.round(n).toLocaleString('en-US');


/***/ },

/***/ "./your-extensions/widgets/incident-scope/src/runtime/show-on-map.ts"
/*!***************************************************************************!*\
  !*** ./your-extensions/widgets/incident-scope/src/runtime/show-on-map.ts ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   runShowOnMap: () => (/* binding */ runShowOnMap)
/* harmony export */ });
/* harmony import */ var esri_geometry_Point__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! esri/geometry/Point */ "esri/geometry/Point");
/* harmony import */ var esri_geometry_Extent__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! esri/geometry/Extent */ "esri/geometry/Extent");
/* harmony import */ var esri_Graphic__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! esri/Graphic */ "esri/Graphic");
/* harmony import */ var esri_layers_GroupLayer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! esri/layers/GroupLayer */ "esri/layers/GroupLayer");
/* harmony import */ var esri_layers_ImageryLayer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! esri/layers/ImageryLayer */ "esri/layers/ImageryLayer");
/* harmony import */ var esri_layers_ImageryTileLayer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! esri/layers/ImageryTileLayer */ "esri/layers/ImageryTileLayer");
/* harmony import */ var esri_request__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! esri/request */ "esri/request");
/* harmony import */ var esri_geometry_operators_projectOperator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! esri/geometry/operators/projectOperator */ "esri/geometry/operators/projectOperator");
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
 * "Show on map" (2026-11-04, batch 8; Casey: an ortho took ~8 taps into the Layers list, and 360s had no map
 * link). The Drone Orthos and 360 pages post {type:'wri-show-on-map', kind:'ortho'|'point', ...} to the shell;
 * the LOG 214 widget (always mounted) parks it on window.__wriShowOnMap and switches to the Incident Map page,
 * then this runs it on the incident map once its view is ready:
 *   kind 'ortho': {url, title, extent?}  -> that image layer on (added to Overflights if the map lacks it), zoom
 *   kind 'point': {point, label}         -> zoom there and drop a labelled marker (cleared on the next request)
 */








const MAX_AGE_MS = 60000;
const OVERFLIGHTS = 'Overflights';
let marks = [];
const norm = (u) => String(u || '').replace(/\/+$/, '').replace(/^https?:/, '').toLowerCase();
function showOrtho(view, r) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b;
        const map = view.map;
        let lyr = map.allLayers.find((l) => l.url && norm(l.url) === norm(r.url));
        if (!lyr) {
            let group = map.layers.find((l) => l.type === 'group' && l.title === OVERFLIGHTS);
            if (!group) {
                group = new esri_layers_GroupLayer__WEBPACK_IMPORTED_MODULE_3__["default"]({ id: 'wri_overflights', title: OVERFLIGHTS, visibilityMode: 'independent' });
                map.add(group);
            }
            let tiled = true;
            try {
                const info = yield (0,esri_request__WEBPACK_IMPORTED_MODULE_6__["default"])(r.url, { query: { f: 'json' }, responseType: 'json' });
                tiled = !!(((_a = info === null || info === void 0 ? void 0 : info.data) === null || _a === void 0 ? void 0 : _a.singleFusedMapCache) || ((_b = info === null || info === void 0 ? void 0 : info.data) === null || _b === void 0 ? void 0 : _b.tileInfo));
            }
            catch (e) { }
            lyr = tiled ? new esri_layers_ImageryTileLayer__WEBPACK_IMPORTED_MODULE_5__["default"]({ url: r.url, title: r.title }) : new esri_layers_ImageryLayer__WEBPACK_IMPORTED_MODULE_4__["default"]({ url: r.url, title: r.title, format: 'jpgpng' });
            lyr.__wriScopeAdded = true;
            group.add(lyr, 0);
        }
        lyr.minScale = 0; // phones add orthos with a min scale; a deliberate "show" means show
        lyr.visible = true;
        for (let p = lyr.parent; p && p !== map; p = p.parent) {
            if ('visible' in p)
                p.visible = true;
        }
        let target = r.extent ? new esri_geometry_Extent__WEBPACK_IMPORTED_MODULE_1__["default"](r.extent) : null;
        if (!target) {
            try {
                yield lyr.load();
                target = lyr.fullExtent;
            }
            catch (e) { }
        }
        if (!target)
            return;
        // orthos are often in UTM: put the extent in the map's coordinate system before zooming
        const sr = target.spatialReference;
        if (sr && !sr.equals(view.spatialReference) && !(sr.isWGS84 || sr.isWebMercator)) {
            try {
                if (!esri_geometry_operators_projectOperator__WEBPACK_IMPORTED_MODULE_7__.isLoaded())
                    yield esri_geometry_operators_projectOperator__WEBPACK_IMPORTED_MODULE_7__.load();
                target = esri_geometry_operators_projectOperator__WEBPACK_IMPORTED_MODULE_7__.execute(target, view.spatialReference);
            }
            catch (e) {
                target = null;
            }
        }
        if (target)
            yield view.goTo(target.expand ? target.expand(1.1) : target);
    });
}
function showPoint(view, r) {
    return __awaiter(this, void 0, void 0, function* () {
        const pt = new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_0__["default"](r.point);
        marks.forEach(g => view.graphics.remove(g));
        marks = [
            new esri_Graphic__WEBPACK_IMPORTED_MODULE_2__["default"]({ geometry: pt, symbol: { type: 'simple-marker', style: 'circle', size: 18, color: [236, 35, 41, 0.9], outline: { color: [255, 255, 255], width: 2 } } }),
            new esri_Graphic__WEBPACK_IMPORTED_MODULE_2__["default"]({ geometry: pt, symbol: { type: 'text', text: String(r.label || ''), color: 'white', haloColor: [0, 0, 0, 0.85], haloSize: 2, yoffset: 18, font: { size: 13, weight: 'bold' } } })
        ];
        marks.forEach(g => view.graphics.add(g));
        yield view.goTo({ target: pt, scale: 2500 });
    });
}
/** Run a parked request on this view (no-op when there is none, it's stale, or another map took it). */
function runShowOnMap(view) {
    return __awaiter(this, void 0, void 0, function* () {
        const w = window;
        const r = w.__wriShowOnMap;
        if (!view || !r || Date.now() - (r.at || 0) > MAX_AGE_MS)
            return;
        w.__wriShowOnMap = null;
        try {
            yield view.when();
            if (r.kind === 'ortho' && r.url)
                yield showOrtho(view, r);
            else if (r.kind === 'point' && r.point)
                yield showPoint(view, r);
        }
        catch (e) {
            console.warn('[incident-scope] show on map', (e === null || e === void 0 ? void 0 : e.message) || e);
        }
    });
}


/***/ },

/***/ "esri/Graphic"
/*!*******************************!*\
  !*** external "esri/Graphic" ***!
  \*******************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_Graphic__;

/***/ },

/***/ "esri/WebMap"
/*!******************************!*\
  !*** external "esri/WebMap" ***!
  \******************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_WebMap__;

/***/ },

/***/ "esri/core/reactiveUtils"
/*!******************************************!*\
  !*** external "esri/core/reactiveUtils" ***!
  \******************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__;

/***/ },

/***/ "esri/geometry/Extent"
/*!***************************************!*\
  !*** external "esri/geometry/Extent" ***!
  \***************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_Extent__;

/***/ },

/***/ "esri/geometry/Point"
/*!**************************************!*\
  !*** external "esri/geometry/Point" ***!
  \**************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__;

/***/ },

/***/ "esri/geometry/operators/projectOperator"
/*!**********************************************************!*\
  !*** external "esri/geometry/operators/projectOperator" ***!
  \**********************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_operators_projectOperator__;

/***/ },

/***/ "esri/geometry/support/webMercatorUtils"
/*!*********************************************************!*\
  !*** external "esri/geometry/support/webMercatorUtils" ***!
  \*********************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_support_webMercatorUtils__;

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
/*!***********************************************************************!*\
  !*** ./your-extensions/widgets/incident-scope/src/runtime/widget.tsx ***!
  \***********************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   rewriteFilter: () => (/* reexport safe */ _filters__WEBPACK_IMPORTED_MODULE_14__.rewriteFilter)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-arcgis */ "jimu-arcgis");
/* harmony import */ var esri_request__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! esri/request */ "esri/request");
/* harmony import */ var esri_WebMap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! esri/WebMap */ "esri/WebMap");
/* harmony import */ var esri_layers_GroupLayer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! esri/layers/GroupLayer */ "esri/layers/GroupLayer");
/* harmony import */ var esri_core_reactiveUtils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! esri/core/reactiveUtils */ "esri/core/reactiveUtils");
/* harmony import */ var esri_layers_ImageryLayer__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! esri/layers/ImageryLayer */ "esri/layers/ImageryLayer");
/* harmony import */ var esri_layers_ImageryTileLayer__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! esri/layers/ImageryTileLayer */ "esri/layers/ImageryTileLayer");
/* harmony import */ var esri_geometry_Point__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! esri/geometry/Point */ "esri/geometry/Point");
/* harmony import */ var _key_places__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./key-places */ "./your-extensions/widgets/incident-scope/src/runtime/key-places.tsx");
/* harmony import */ var _show_on_map__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./show-on-map */ "./your-extensions/widgets/incident-scope/src/runtime/show-on-map.ts");
/* harmony import */ var _resource_bar__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./resource-bar */ "./your-extensions/widgets/incident-scope/src/runtime/resource-bar.tsx");
/* harmony import */ var _gas_links__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./gas-links */ "./your-extensions/widgets/incident-scope/src/runtime/gas-links.ts");
/* harmony import */ var _filters__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./filters */ "./your-extensions/widgets/incident-scope/src/runtime/filters.ts");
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
 * Incident Picker (incident-scope) — runtime. Phase 3 of the winter overhaul:
 * several incidents open at once, one app build.
 *
 * One invisible instance per incident map, bound to the map widget (same 1px
 * slot pattern as wri-map-guard). It puts a chip on the map ("2610open ▾") and:
 *
 * 1. Lists the OPEN incidents from the WRI incident registry
 *    (WRI_Incident_Ops_field_view/0: activating | active | standby), optionally
 *    limited to one client (config.clientFilter — the client viewers).
 * 2. Decides the incident this map shows: ?incident=<id|project key> in the URL,
 *    else this device's last pick (localStorage, if still open), else the
 *    primary incident (is_primary = 'yes'), else whatever the web map was
 *    filtered to by the activation runner (no change at all).
 * 3. Applies it to the LIVE map: every layer whose definitionExpression holds
 *    a project-style filter gets that value rewritten to the incident's
 *    project_key — the same fields and the same rewrite as the activation
 *    runner (wri-incident-setup/refresh_incident_map.py PROJECT_FIELDS), so a
 *    pick looks exactly like an activation, without touching the web map.
 * 4. Client layer packs (config.packs = { client: webMapItemId }): when the
 *    incident's client has a pack, that client's map is read and the layers the
 *    base map does not already carry (TFR, river closures, hazmat zones, client
 *    assets ...) are added in a "<CLIENT> layers" group, filtered like the rest.
 *    Switching to another client's incident swaps the group.
 * 5. Tells everyone else: window.__wriIncident, a 'wri-incident-change' window
 *    event, and a {type:'wri-incident'} postMessage to same-origin panels
 *    (Incident Board, Drone Orthos, 360 Panoramas). wri-map-guard reads it to
 *    keep its "incident switched — reload" banner for real activations only.
 *
 * 3b. The same rewrite on the app's data sources under that web map, so the
 *    Table / List widgets follow the pick too (applyDataSources).
 *
 * Nothing is written anywhere: a pick only changes this browser's view.
 * Limitations (documented, Phase 3): drone orthos stay those of the web map's
 * incident; layers with NO project filter on the base map (as today) show
 * every incident; the spill-trace auto-load re-reads on its next open.
 */















const TAG = '[incident-scope]';
const DEFAULT_URL = 'https://services6.arcgis.com/Ji79lWGR5B33LhY7/arcgis/rest/services/WRI_Incident_Ops_field_view/FeatureServer/0';
const PICK_KEY = 'wri_incident_scope';
const PACK_PREFIX = 'wri_pack_';
const DEFAULT_POLL_MS = 120000;
const ORG_ID = 'Ji79lWGR5B33LhY7';
const ORTHO_PREFIX = 'ortho_';
const OVERFLIGHTS = 'Overflights';
// same phone rule as wri-map-guard / ortho-trim: legacy tiled (LERC) orthos stay off and scale-gated
const PHONE_ORTHO_MIN_SCALE = 5000;
const isPhone = () => {
    try {
        return window.matchMedia('(pointer: coarse)').matches && Math.min(window.screen.width, window.screen.height) <= 820;
    }
    catch (e) {
        return false;
    }
};
/** Most common project-style value on the live map (what the runner last set). */
function liveValue(view) {
    const n = {};
    try {
        view.map.allLayers.toArray().forEach((l) => {
            const de = l === null || l === void 0 ? void 0 : l.definitionExpression;
            if (!de)
                return;
            _filters__WEBPACK_IMPORTED_MODULE_14__.PROJECT_FILTER_RE.lastIndex = 0;
            let m;
            while ((m = _filters__WEBPACK_IMPORTED_MODULE_14__.PROJECT_FILTER_RE.exec(de))) {
                if (m[3])
                    n[m[3]] = (n[m[3]] || 0) + 1;
            }
        });
    }
    catch (e) { }
    let best = '', bestN = 0;
    Object.keys(n).forEach(v => { if (n[v] > bestN) {
        best = v;
        bestN = n[v];
    } });
    return best;
}
function applyFilter(layers, value) {
    let n = 0;
    layers.forEach(l => {
        const de = l === null || l === void 0 ? void 0 : l.definitionExpression;
        if (!(0,_filters__WEBPACK_IMPORTED_MODULE_14__.hasProjectFilter)(de))
            return;
        const nd = (0,_filters__WEBPACK_IMPORTED_MODULE_14__.rewriteFilter)(de, value);
        if (nd !== de) {
            try {
                l.definitionExpression = nd;
                n++;
            }
            catch (e) { }
        }
    });
    return n;
}
const norm = (v) => String(v == null ? '' : v).trim().toLowerCase();
function allDataSources() {
    try {
        return jimu_core__WEBPACK_IMPORTED_MODULE_1__.DataSourceManager.getInstance().getDataSources() || {};
    }
    catch (e) {
        return {};
    }
}
/** Service root ("…/rest/services/Name/FeatureServer") of a layer url, as written. */
function serviceRootRaw(url) {
    const m = /^(.*\/rest\/services\/(?:[^/]+\/)?[^/]+\/(?:Feature|Map|Image|VectorTile)Server)/i.exec(String(url || ''));
    return m ? m[1] : '';
}
/** Same, lower-cased: for comparing (the org path is case-sensitive, so never request it). */
const serviceRoot = (url) => serviceRootRaw(url).toLowerCase();
function serviceName(url) {
    const m = /\/services\/(?:[^/]+\/)?([^/]+)\/(?:Feature|Map|Image|VectorTile)Server/i.exec(String(url || ''));
    return m ? m[1].toLowerCase() : '';
}
function fetchIncidents(url, clientFilter) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        let where = "incident_status IN ('activating','active','standby')";
        if (clientFilter)
            where += ` AND client = '${clientFilter.replace(/'/g, '')}'`;
        const res = yield (0,esri_request__WEBPACK_IMPORTED_MODULE_3__["default"])(`${url.replace(/\/+$/, '')}/query`, {
            query: {
                f: 'json', where, outFields: 'incident_id,incident_name,project_key,client,incident_status,is_primary,webmap_id,date_opened',
                returnGeometry: true, outSR: 4326, orderByFields: 'date_opened DESC', _wri: Date.now()
            },
            responseType: 'json'
        });
        return (((_a = res === null || res === void 0 ? void 0 : res.data) === null || _a === void 0 ? void 0 : _a.features) || [])
            .map((f) => {
            const a = f.attributes || {};
            const g = f.geometry || {};
            return {
                incident_id: String(a.incident_id || ''),
                incident_name: String(a.incident_name || ''),
                project_key: String(a.project_key || a.incident_name || ''),
                client: norm(a.client),
                status: String(a.incident_status || ''),
                is_primary: a.is_primary === 'yes',
                webmap_id: String(a.webmap_id || ''),
                lat: Number.isFinite(g.y) ? g.y : null,
                lon: Number.isFinite(g.x) ? g.x : null
            };
        })
            // DEV's permanent drill fixtures are test rigs, not incidents crews pick
            .filter((r) => r.incident_id && r.project_key && r.incident_id.indexOf('DRILL-DEV-') !== 0);
    });
}
// The phone's incident choice, shared by every WRI app on this origin (incident-gate.js):
// { id, key, name, client, at, expires, how }. Valid until it expires (3 am).
const CHOICE_KEY = 'wri_incident_choice';
function readChoice() {
    try {
        const c = JSON.parse(localStorage.getItem(CHOICE_KEY) || 'null');
        return c && c.id && c.expires > Date.now() ? c : null;
    }
    catch (e) {
        return null;
    }
}
function readPick() {
    try {
        const m = /[?&]incident=([^&#]+)/.exec(location.search);
        if (m)
            return decodeURIComponent(m[1].replace(/\+/g, ' ')).trim();
    }
    catch (e) { }
    const c = readChoice();
    if (c)
        return c.id;
    try {
        return (JSON.parse(localStorage.getItem(PICK_KEY) || 'null') || {}).id || '';
    }
    catch (e) {
        return '';
    }
}
const urlPinned = () => { try {
    return /[?&]incident=[^&#]+/.test(location.search);
}
catch (e) {
    return false;
} };
function savePick(inc) {
    try {
        if (inc)
            localStorage.setItem(PICK_KEY, JSON.stringify({ id: inc.incident_id, key: inc.project_key, at: Date.now() }));
        else
            localStorage.removeItem(PICK_KEY);
    }
    catch (e) { }
    // a pick on the map is the phone's choice too (check-in, board, uploads follow it)
    if (inc) {
        const g = window.wriIncidentChoice;
        if (g && g.set) {
            try {
                g.set(inc, 'map');
            }
            catch (e) { }
        }
        else {
            try {
                const d = new Date();
                d.setHours(3, 0, 0, 0);
                if (d.getTime() <= Date.now())
                    d.setDate(d.getDate() + 1);
                localStorage.setItem(CHOICE_KEY, JSON.stringify({ id: inc.incident_id, key: inc.project_key, name: inc.incident_name,
                    client: inc.client, at: Date.now(), expires: d.getTime(), how: 'map' }));
            }
            catch (e) { }
        }
    }
}
function matches(inc, want) {
    const w = norm(want);
    return !!w && (norm(inc.incident_id) === w || norm(inc.project_key) === w || norm(inc.incident_name) === w);
}
/**
 * The GAS dashboards (Ops, Resource Manager, Logistics, Safety, Finance, Sit Stat) take
 * ?incident=. Point every dashboard link / embed on the page at the incident shown, and
 * keep doing it for buttons and embeds that render later (ExB mounts pages lazily).
 */
let gasValue = '';
let gasObserver = null;
/** The signed-in viewer's ArcGIS token ('' when nobody is signed in). Only the Gateway QR card gets it. */
const arcgisToken = () => { try {
    const x = jimu_core__WEBPACK_IMPORTED_MODULE_1__.SessionManager.getInstance().getMainSession();
    return (x && x.token) || '';
}
catch (e) {
    return '';
} };
function withIncident(u) {
    // the token is looked up only for the QR card, so a dashboard link never costs a session read
    return (0,_gas_links__WEBPACK_IMPORTED_MODULE_13__.gasUrlFor)(u, gasValue, /[?&]api=gatewayqr(&|$)/.test(u) ? arcgisToken() : '');
}
function patchGas() {
    document.querySelectorAll('a[href*="script.google.com/macros/s/"]').forEach((a) => { const n = withIncident(a.href); if (n !== a.href)
        a.href = n; });
    document.querySelectorAll('iframe[src*="script.google.com/macros/s/"]').forEach((f) => { const n = withIncident(f.src); if (n !== f.src)
        f.src = n; });
}
function pointDashboards(value) {
    gasValue = value;
    patchGas();
    if (!gasObserver && typeof MutationObserver !== 'undefined') {
        let t = null;
        gasObserver = new MutationObserver(() => { if (t)
            return; t = setTimeout(() => { t = null; patchGas(); }, 250); });
        gasObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'src'] });
    }
}
function broadcast(inc, picked, ownsOrthos) {
    if (inc)
        pointDashboards(inc.project_key);
    const w = window;
    // ownsOrthos: this widget, not the web map, decides which drone orthos show (wri-map-guard
    // leaves its ortho sync alone while it is true)
    w.__wriIncident = inc ? Object.assign({}, inc, { picked, ownsOrthos }) : null;
    try {
        window.dispatchEvent(new CustomEvent('wri-incident-change', { detail: w.__wriIncident }));
    }
    catch (e) { }
    // same-origin panels are iframes; a panel that loads later reads window.top.__wriIncident
    document.querySelectorAll('iframe').forEach((f) => {
        var _a;
        try {
            (_a = f.contentWindow) === null || _a === void 0 ? void 0 : _a.postMessage({ type: 'wri-incident', incident: w.__wriIncident }, location.origin);
        }
        catch (e) { }
    });
}
const CSS = `
.wri-is{position:relative;font:600 13px/1.2 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif;color:#f1f5f9}
.wri-is-chip{display:flex;align-items:center;gap:6px;color:#f1f5f9;font:inherit;background:#1f2933;border:1px solid #3e4c59;border-radius:999px;padding:7px 12px;box-shadow:0 2px 10px rgba(0,0,0,.45);cursor:pointer;max-width:240px}
.wri-is-chip:disabled{cursor:default}
.wri-is-dot{width:8px;height:8px;border-radius:50%;background:#EC2329;flex:none}
.wri-is-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wri-is-cl{opacity:.65;font-weight:500}
.wri-is-menu{position:absolute;right:0;top:calc(100% + 6px);min-width:240px;max-width:300px;background:#1f2933;border:1px solid #3e4c59;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.55);padding:6px;z-index:5}
.wri-is-hd{padding:6px 8px 4px;font-size:11px;letter-spacing:.04em;text-transform:uppercase;opacity:.6}
.wri-is-it{display:flex;align-items:center;gap:8px;width:100%;text-align:left;background:none;border:0;color:#f1f5f9;font:inherit;padding:9px 8px;border-radius:8px;cursor:pointer}
.wri-is-it:hover,.wri-is-it.on{background:#323f4b}
.wri-is-tag{margin-left:auto;font-size:11px;font-weight:600;padding:2px 6px;border-radius:999px;background:#3e4c59}
.wri-is-tag.p{background:#7f1d1d}
.wri-is-note{padding:6px 8px;font-size:12px;font-weight:500;opacity:.75}
.wri-is-busy .wri-is-dot{animation:wri-is-p 1s infinite}
@keyframes wri-is-p{50%{opacity:.25}}
.wri-is-l .wri-is-menu{right:auto;left:0}
.wri-is-b .wri-is-menu{top:auto;bottom:calc(100% + 6px)}
`;
const Widget = (props) => {
    var _a;
    const cfg = props.config || {};
    const url = cfg.incidentsUrl || DEFAULT_URL;
    const clientFilter = norm(cfg.clientFilter);
    const packs = cfg.packs || {};
    const packSkip = cfg.packSkip || {};
    const pollMs = Number(cfg.pollMs) > 0 ? Number(cfg.pollMs) : DEFAULT_POLL_MS;
    const mapWidgetId = (_a = props.useMapWidgetIds) === null || _a === void 0 ? void 0 : _a[0];
    const [view, setView] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(null);
    const [mapDsId, setMapDsId] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(''); // the map's web-map data source
    const [list, setList] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(null);
    const [current, setCurrent] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(null);
    const [open, setOpen] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [busy, setBusy] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState(false);
    const [note, setNote] = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useState('');
    const hostRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(null);
    const appliedRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(''); // incident_id applied to the live map
    const packRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(''); // client whose pack is on the map
    const pickedRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(false);
    const baseRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(''); // the web map's own incident (runner filter)
    const keyRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(''); // project_key applied to the live map
    if (!hostRef.current && typeof document !== 'undefined') {
        const d = document.createElement('div');
        d.className = 'wri-is';
        hostRef.current = d;
    }
    const onActiveViewChange = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useCallback((jmv) => {
        appliedRef.current = '';
        packRef.current = '';
        baseRef.current = '';
        keyRef.current = '';
        setMapDsId((jmv === null || jmv === void 0 ? void 0 : jmv.dataSourceId) || '');
        setView((jmv === null || jmv === void 0 ? void 0 : jmv.view) || null);
    }, []);
    // Hold the pick (Cody 2026-10-30, 2611spokane): ExB puts a layer's web-map filter back when its data source
    // updates -- closing a popup clears the selection and Recon went back to the closed incident's filter (no
    // points: "the layer disappears"). Any filter that drifts off the applied incident is rewritten again;
    // applyFilter only touches expressions that differ, so the second pass is a no-op.
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        if (!view)
            return;
        const h = (0,esri_core_reactiveUtils__WEBPACK_IMPORTED_MODULE_6__.watch)(() => { var _a, _b; return (_b = (_a = view.map) === null || _a === void 0 ? void 0 : _a.allLayers) === null || _b === void 0 ? void 0 : _b.toArray().map((l) => (l === null || l === void 0 ? void 0 : l.definitionExpression) || '').join('\u0001'); }, () => {
            if (!keyRef.current || view.destroyed)
                return;
            const n = applyFilter(view.map.allLayers.toArray(), keyRef.current);
            if (n)
                console.log(`${TAG} ${mapWidgetId}: ${n} layer filter(s) put back to ${keyRef.current}`);
        });
        return () => { try {
            h.remove();
        }
        catch (e) { } };
    }, [view]);
    // Data sources created after a pick (a Table opened later, a lazy child source) still carry the
    // web map's incident: re-run the data-source pass when the app store changes (cheap; equal = no-op).
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        if (!mapDsId)
            return;
        let t = null;
        const unsub = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)().subscribe(() => {
            if (t || !keyRef.current)
                return;
            t = setTimeout(() => {
                t = null;
                if (!keyRef.current)
                    return;
                const n = (0,_filters__WEBPACK_IMPORTED_MODULE_14__.applyDataSources)(allDataSources(), mapDsId, keyRef.current, props.id);
                if (n)
                    console.log(`${TAG} ${mapWidgetId}: ${n} data source filter(s) set to ${keyRef.current}`);
            }, 400);
        });
        return () => { try {
            unsub();
        }
        catch (e) { } if (t)
            clearTimeout(t); };
    }, [mapDsId]);
    // "Show on map" from the Drone Orthos / 360 pages (batch 8): parked by the LOG 214 widget on window
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        if (!view || !cfg.keyPlaces)
            return;
        const run = () => { (0,_show_on_map__WEBPACK_IMPORTED_MODULE_11__.runShowOnMap)(view); };
        run();
        window.addEventListener('wri-show-on-map', run);
        return () => window.removeEventListener('wri-show-on-map', run);
    }, [view]);
    // chip into the map's UI corner
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        if (!view || !hostRef.current)
            return;
        const el = hostRef.current;
        const pos = (cfg.phonePosition && (view.width || window.innerWidth) < 600) ? cfg.phonePosition : (cfg.position || 'top-right');
        el.style.marginTop = /top/.test(pos) && Number(cfg.offsetTop) > 0 ? `${Number(cfg.offsetTop)}px` : '';
        el.classList.toggle('wri-is-l', /left/.test(pos));
        el.classList.toggle('wri-is-b', /bottom/.test(pos));
        try {
            view.ui.add(el, pos);
        }
        catch (e) {
            console.warn(TAG, 'ui.add', e);
        }
        return () => { try {
            view.ui.remove(el);
        }
        catch (e) { } };
    }, [view, cfg.position, cfg.offsetTop, cfg.phonePosition]);
    // registry list (+ poll)
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        let alive = true;
        const load = () => __awaiter(void 0, void 0, void 0, function* () {
            if (document.visibilityState === 'hidden')
                return;
            try {
                const rows = yield fetchIncidents(url, clientFilter);
                if (alive)
                    setList(rows);
            }
            catch (e) {
                console.warn(TAG, 'incident list unavailable', (e === null || e === void 0 ? void 0 : e.message) || e);
                if (alive)
                    setList(prev => prev || []);
            }
        });
        load();
        const t = setInterval(load, pollMs);
        return () => { alive = false; clearInterval(t); };
    }, [url, clientFilter, pollMs]);
    // effective incident: URL / remembered pick (still open) -> primary -> the map's own
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        if (!list || !view)
            return;
        if (!baseRef.current)
            baseRef.current = liveValue(view); // before any rewrite
        const want = readPick();
        let inc = null;
        let picked = false;
        if (want) {
            inc = list.find(r => matches(r, want)) || null;
            picked = !!inc;
            if (!inc && clientFilter) {
                // a client viewer: the phone's choice may be another client's incident -- not ours, not closed
            }
            else if (!inc && !urlPinned()) {
                savePick(null);
                if (appliedRef.current)
                    setNote(`${want} is closed — showing the primary incident`);
            }
            else if (!inc) {
                setNote(`${want} is not open`);
            }
        }
        if (!inc) {
            const live = baseRef.current;
            inc = list.find(r => r.is_primary) || list.find(r => matches(r, live)) || (list.length === 1 ? list[0] : null);
        }
        pickedRef.current = picked;
        // zoom on open too when the incident is not the one the web map was set up for (its
        // initial extent is that incident's) -- e.g. a client viewer whose only open incident
        // was activated alongside another client's primary
        if (inc && inc.incident_id !== appliedRef.current) {
            applyIncident(inc, !!baseRef.current && norm(inc.project_key) !== norm(baseRef.current) && !appliedRef.current);
        }
        else if (!inc)
            setCurrent(null);
    }, [list, view]);
    const applyIncident = (inc, zoom) => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b, _c;
        if (!view || view.destroyed)
            return;
        setBusy(true);
        try {
            appliedRef.current = inc.incident_id;
            keyRef.current = inc.project_key;
            setCurrent(inc);
            const map = view.map;
            const n = applyFilter(map.allLayers.toArray(), inc.project_key);
            const nds = (0,_filters__WEBPACK_IMPORTED_MODULE_14__.applyDataSources)(allDataSources(), mapDsId, inc.project_key, props.id);
            // client layer pack
            const packId = packs[inc.client];
            if (packRef.current !== (packId ? inc.client : '')) {
                map.layers.filter((l) => typeof l.id === 'string' && l.id.indexOf(PACK_PREFIX) === 0).toArray()
                    .forEach((g) => { try {
                    map.remove(g);
                    g.destroy();
                }
                catch (e) { } });
                packRef.current = '';
                if (packId) {
                    const g = yield loadPack(map, inc.client, packId, packSkip[inc.client] || []);
                    if (appliedRef.current !== inc.incident_id) {
                        try {
                            g === null || g === void 0 ? void 0 : g.destroy();
                        }
                        catch (e) { }
                        return;
                    } // picked again meanwhile
                    if (g) {
                        applyFilter(g.allLayers.toArray(), inc.project_key);
                        map.add(g);
                        packRef.current = inc.client;
                    }
                }
            }
            else if (packId) {
                const g = map.layers.find((l) => l.id === PACK_PREFIX + inc.client);
                if (g)
                    applyFilter(g.allLayers.toArray(), inc.project_key);
            }
            // drone orthos: the web map carries its own incident's; another incident's are found by tag
            const owns = !!baseRef.current && norm(inc.project_key) !== norm(baseRef.current);
            const portal = String(((_c = (_b = (_a = view.map) === null || _a === void 0 ? void 0 : _a.portalItem) === null || _b === void 0 ? void 0 : _b.portal) === null || _c === void 0 ? void 0 : _c.url) || 'https://www.arcgis.com').replace(/\/+$/, '');
            try {
                yield applyOrthos(map, owns ? yield fetchOrthos(portal, inc.project_key) : null);
            }
            catch (e) {
                console.warn(TAG, 'orthos', (e === null || e === void 0 ? void 0 : e.message) || e);
            }
            if (appliedRef.current !== inc.incident_id)
                return;
            broadcast(inc, pickedRef.current, owns);
            console.log(`${TAG} ${mapWidgetId}: showing ${inc.project_key} (#${inc.incident_id}); ${n} layer filter(s) + ${nds} data source(s) rewritten${packRef.current ? `, ${packRef.current} pack on` : ''}`);
            if (zoom && inc.lat != null && inc.lon != null) {
                try {
                    yield view.goTo({ target: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_9__["default"]({ x: inc.lon, y: inc.lat, spatialReference: { wkid: 4326 } }), scale: Number(cfg.zoomScale) || 72000 });
                }
                catch (e) { }
            }
        }
        catch (e) {
            console.warn(TAG, 'apply failed', e);
        }
        finally {
            setBusy(false);
        }
    });
    const pick = (inc) => {
        setOpen(false);
        setNote('');
        if (!inc) { // follow the primary again (the primary becomes the phone's choice)
            const p = (list || []).find(r => r.is_primary) || null;
            savePick(p);
            pickedRef.current = false;
            if (p)
                applyIncident(p, true);
            return;
        }
        savePick(inc);
        pickedRef.current = true;
        applyIncident(inc, true);
    };
    // the incident gate (or another app on this phone) set the choice -> the map follows
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const onChoice = (e) => {
            var _a;
            const id = String(((_a = e === null || e === void 0 ? void 0 : e.detail) === null || _a === void 0 ? void 0 : _a.id) || '');
            const inc = (list || []).find(r => r.incident_id === id);
            if (inc && inc.incident_id !== appliedRef.current && !urlPinned()) {
                pickedRef.current = true;
                applyIncident(inc, true);
            }
        };
        window.addEventListener('wri-incident-choice', onChoice);
        return () => window.removeEventListener('wri-incident-choice', onChoice);
    });
    // a same-origin panel (Incident Board) picked an incident -> the map follows
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        const onMsg = (e) => {
            if (e.origin !== location.origin)
                return;
            const d = e.data;
            if (!d || d.type !== 'wri-incident-pick' || urlPinned())
                return;
            const inc = (list || []).find(r => r.incident_id === String(d.incident_id || ''));
            if (inc && inc.incident_id !== appliedRef.current)
                pick(inc);
        };
        window.addEventListener('message', onMsg);
        return () => window.removeEventListener('message', onMsg);
    });
    // test hook
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        try {
            if (localStorage.getItem('wri_debug') === '1') {
                window.__wriIncidentScope = { pick: (id) => pick((list || []).find(r => matches(r, id)) || null), list, current };
            }
        }
        catch (e) { }
    });
    // close the menu on an outside tap
    jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useEffect(() => {
        if (!open)
            return;
        const onDoc = (e) => { if (hostRef.current && !hostRef.current.contains(e.target))
            setOpen(false); };
        document.addEventListener('pointerdown', onDoc, true);
        return () => document.removeEventListener('pointerdown', onDoc, true);
    }, [open]);
    const many = (list || []).length > 1 || (!!current && pickedRef.current && (list || []).length > 0);
    const chip = (list && list.length) || current
        ? ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("style", { children: CSS + (cfg.keyPlaces ? _key_places__WEBPACK_IMPORTED_MODULE_10__.KEY_PLACES_CSS : '') }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", { className: 'wri-is-chip' + (busy ? ' wri-is-busy' : ''), disabled: !many && !note, "aria-haspopup": "listbox", "aria-expanded": open, title: "Incident shown on this map", onClick: () => setOpen(o => !o), children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-is-dot" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-is-name", children: current ? current.project_key : 'Pick an incident' }), current && current.client && !clientFilter ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-is-cl", children: current.client.toUpperCase() }) : null, many ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { "aria-hidden": "true", children: "\u25BE" }) : null] }), cfg.keyPlaces && !open ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_key_places__WEBPACK_IMPORTED_MODULE_10__.KeyPlaces, { view: view, incident: current }) : null, open
                    ? ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "wri-is-menu", role: "listbox", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-is-hd", children: "Open incidents" }), note ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "wri-is-note", children: note }) : null, (list || []).map(r => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", { role: "option", "aria-selected": (current === null || current === void 0 ? void 0 : current.incident_id) === r.incident_id, className: 'wri-is-it' + ((current === null || current === void 0 ? void 0 : current.incident_id) === r.incident_id ? ' on' : ''), onClick: () => pick(r), children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-is-name", children: r.project_key }), !clientFilter && r.client ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-is-cl", children: r.client.toUpperCase() }) : null, r.is_primary ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-is-tag p", children: "primary" }) : r.status !== 'active' ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-is-tag", children: r.status }) : null] }, r.incident_id))), pickedRef.current
                                ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "wri-is-it", onClick: () => pick(null), children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "wri-is-name", children: "Follow the primary incident" }) })
                                : null] }))
                    : null] }))
        : null;
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.Fragment, { children: [mapWidgetId ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.JimuMapViewComponent, { useMapWidgetId: mapWidgetId, onActiveViewChange: onActiveViewChange }) : null, view && hostRef.current && chip ? jimu_core__WEBPACK_IMPORTED_MODULE_1__.ReactDOM.createPortal(chip, hostRef.current) : null, cfg.resourceBar && view ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_resource_bar__WEBPACK_IMPORTED_MODULE_12__.ResourceBar, { view: view, incident: current, layerTitle: cfg.resourceLayerTitle }) : null] }));
};
/** The incident's published orthos (wri_project:<key> tag), newest first, superseded ones skipped. */
function fetchOrthos(portal, project) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        const res = yield (0,esri_request__WEBPACK_IMPORTED_MODULE_3__["default"])(`${portal}/sharing/rest/search`, {
            query: { f: 'json', q: `tags:"wri_ortho" AND tags:"wri_project:${project}" type:"Image Service" orgid:${ORG_ID}`,
                num: 100, sortField: 'created', sortOrder: 'desc' },
            responseType: 'json'
        });
        const seen = new Set();
        return (((_a = res === null || res === void 0 ? void 0 : res.data) === null || _a === void 0 ? void 0 : _a.results) || []).map((r) => {
            const tags = r.tags || [];
            if (!tags.some(t => t.toLowerCase() === `wri_project:${project}`.toLowerCase()))
                return null; // search is fuzzy
            const src = (tags.find(t => t.indexOf('wri_source_kml:') === 0) || '').split(':')[1];
            // newest first: a republished ortho (same title, new source) replaces the older copy
            const key = String(r.title || '').replace(/\s*\(\d{4}-\d{2}-\d{2}\)\s*$/, '').trim().toLowerCase();
            if (!src || !r.url || /superseded/i.test(r.title || '') || seen.has(src) || seen.has(key))
                return null;
            seen.add(src);
            seen.add(key);
            const dynamic = (r.typeKeywords || []).indexOf('Dynamic Imagery Layer') >= 0 || tags.indexOf('wri_ortho_dynamic') >= 0;
            return { id: ORTHO_PREFIX + src, url: r.url, title: r.title || src, dynamic };
        }).filter(Boolean);
    });
}
/**
 * desired = null: give the web map's orthos back (drop what this widget added, re-show what it
 * hid). Otherwise show exactly `desired`: the web map's other orthos are hidden (not removed),
 * missing ones are added to the Overflights group.
 */
function applyOrthos(map, desired) {
    return __awaiter(this, void 0, void 0, function* () {
        const orthos = map.allLayers.filter((l) => typeof l.id === 'string' && l.id.indexOf(ORTHO_PREFIX) === 0).toArray();
        if (!desired) {
            orthos.forEach(l => {
                if (l.__wriScopeAdded) {
                    try {
                        (l.parent || map).remove(l);
                        l.destroy();
                    }
                    catch (e) { }
                    return;
                }
                if (l.__wriScopeHid) {
                    l.visible = true;
                    delete l.__wriScopeHid;
                }
            });
            return;
        }
        const want = new Map(desired.map(d => [d.id, d]));
        orthos.forEach(l => {
            if (want.has(l.id)) {
                if (l.__wriScopeHid) {
                    l.visible = true;
                    delete l.__wriScopeHid;
                }
                return;
            }
            if (l.__wriScopeAdded) {
                try {
                    (l.parent || map).remove(l);
                    l.destroy();
                }
                catch (e) { }
                return;
            }
            if (l.visible) {
                l.visible = false;
                l.__wriScopeHid = true;
            }
        });
        const have = new Set(map.allLayers.toArray().map((l) => l.id));
        const missing = desired.filter(d => !have.has(d.id));
        if (!missing.length)
            return;
        let group = map.layers.find((l) => l.type === 'group' && l.title === OVERFLIGHTS);
        if (!group) {
            group = new esri_layers_GroupLayer__WEBPACK_IMPORTED_MODULE_5__["default"]({ id: 'wri_overflights', title: OVERFLIGHTS, visibilityMode: 'independent', visible: true });
            map.add(group);
        }
        group.visible = true;
        const phone = isPhone();
        missing.forEach(d => {
            try {
                const props = { id: d.id, url: d.url, title: d.title, visible: true };
                let lyr;
                if (d.dynamic) {
                    props.format = 'jpgpng';
                    lyr = new esri_layers_ImageryLayer__WEBPACK_IMPORTED_MODULE_7__["default"](props);
                }
                else {
                    if (phone) {
                        props.visible = false;
                        props.minScale = PHONE_ORTHO_MIN_SCALE;
                    }
                    lyr = new esri_layers_ImageryTileLayer__WEBPACK_IMPORTED_MODULE_8__["default"](props);
                }
                lyr.__wriScopeAdded = true;
                group.add(lyr, 0);
            }
            catch (e) {
                console.warn(TAG, 'could not add ortho', d.id, e);
            }
        });
        console.log(`${TAG} orthos: +${missing.length} for the picked incident`);
    });
}
/**
 * The client's map, minus everything the base map already has: layers on a
 * service the base map uses, client VIEWS of a base service (e.g.
 * WRI_Recon_v3_BNSF_view next to WRI_Recon_v3 — the base layer already shows
 * those rows), drone orthos and the 360 layer (per-incident, handled
 * elsewhere). What is left is the client's own layers.
 */
/** A hosted view's source service roots (lower-cased); [] when it has none or can't be read. */
function viewSources(root) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        try {
            const res = yield (0,esri_request__WEBPACK_IMPORTED_MODULE_3__["default"])(`${root}/sources`, { query: { f: 'json' }, responseType: 'json' });
            return (((_a = res === null || res === void 0 ? void 0 : res.data) === null || _a === void 0 ? void 0 : _a.services) || []).map(s => serviceRoot(s === null || s === void 0 ? void 0 : s.url)).filter(Boolean);
        }
        catch (e) {
            console.warn(TAG, 'view sources', root, (e === null || e === void 0 ? void 0 : e.message) || e);
            return [];
        }
    });
}
function loadPack(map_1, client_1, itemId_1) {
    return __awaiter(this, arguments, void 0, function* (map, client, itemId, skip = []) {
        try {
            const base = map.allLayers.toArray().filter((l) => !(typeof l.id === 'string' && l.id.indexOf(PACK_PREFIX) === 0));
            const roots = new Set(base.map((l) => serviceRoot(l.url)).filter(Boolean));
            const names = Array.from(new Set(base.map((l) => serviceName(l.url)).filter(Boolean)));
            const skipNames = new Set(skip.map(s => String(s).toLowerCase()));
            // The base map's VIEWS count as their sources too (Cody 2026-10-31: the base map shows WRI_Incident_Ops
            // through the field view and the BNSF map through the BNSF board view, so Air Monitoring, the drone layers
            // and the Incident Board came in twice).
            const baseViews = Array.from(new Set(base.map((l) => serviceRootRaw(l.url)).filter(r => /view/i.test(serviceName(r + '/0')))));
            const wm = new esri_WebMap__WEBPACK_IMPORTED_MODULE_4__["default"]({ portalItem: { id: itemId } });
            yield Promise.all([wm.load(), ...baseViews.map((r) => __awaiter(this, void 0, void 0, function* () {
                    ;
                    (yield viewSources(r)).forEach(s => roots.add(s));
                }))]);
            const leaves = wm.allLayers.toArray().filter((l) => l.type !== 'group');
            let keep = leaves.filter((l) => {
                const root = serviceRoot(l.url);
                if (!root || roots.has(root))
                    return false;
                const nm = serviceName(l.url);
                if (skipNames.has(nm))
                    return false;
                if (/_view$/.test(nm) && names.some(b => nm.indexOf(b) === 0))
                    return false;
                if (typeof l.id === 'string' && (l.id.indexOf('ortho_') === 0 || l.id === 'wri_incident_panos'))
                    return false;
                return true;
            });
            // A hosted VIEW whose source is a service the base map already shows (e.g.
            // "Chemical Survey BNSF view" over the WRI chemical survey) holds the same rows:
            // ask each view for its sources and drop it if one is on the base map.
            const viewRoots = Array.from(new Set(keep.map((l) => serviceRootRaw(l.url)).filter(r => /view/i.test(serviceName(r + '/0')))));
            const dupes = new Set();
            yield Promise.all(viewRoots.map((r) => __awaiter(this, void 0, void 0, function* () {
                if ((yield viewSources(r)).some(s => roots.has(s)))
                    dupes.add(r.toLowerCase());
            })));
            console.log(`${TAG} ${client} pack: ${viewRoots.length} view(s) checked, ${dupes.size} duplicate(s) of base layers dropped`);
            if (dupes.size)
                keep = keep.filter((l) => !dupes.has(serviceRoot(l.url)));
            if (!keep.length)
                return null;
            const group = new esri_layers_GroupLayer__WEBPACK_IMPORTED_MODULE_5__["default"]({ id: PACK_PREFIX + client, title: `${client.toUpperCase()} layers`, visibilityMode: 'independent', visible: true });
            keep.forEach((l) => {
                try {
                    (l.parent || wm).remove(l);
                }
                catch (e) { }
                group.add(l);
            });
            console.log(`${TAG} ${client} pack: ${keep.length} layer(s) from ${itemId}`);
            return group;
        }
        catch (e) {
            console.warn(TAG, `${client} pack failed`, (e === null || e === void 0 ? void 0 : e.message) || e);
            return null;
        }
    });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Widget);
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9pbmNpZGVudC1zY29wZS9kaXN0L3J1bnRpbWUvd2lkZ2V0LmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGlHQUFpRztBQUVqRyxNQUFNLEdBQUcsR0FBRyxrQkFBa0I7QUFFOUIsa0VBQWtFO0FBQ2xFLGdGQUFnRjtBQUN6RSxNQUFNLGlCQUFpQixHQUFHLGtHQUFrRztBQUVuSSxxRkFBcUY7QUFDOUUsU0FBUyxhQUFhLENBQUUsRUFBVSxFQUFFLEtBQWE7SUFDdEQsTUFBTSxDQUFDLEdBQUcsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDLE9BQU8sQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDO0lBQzNDLE9BQU8sRUFBRSxDQUFDLE9BQU8sQ0FBQyxpQkFBaUIsRUFBRSxDQUFDLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsQ0FBQyxHQUFHLEtBQUssR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLENBQUM7QUFDaEYsQ0FBQztBQUVNLFNBQVMsZ0JBQWdCLENBQUUsRUFBTztJQUN2QyxJQUFJLE9BQU8sRUFBRSxLQUFLLFFBQVEsSUFBSSxDQUFDLEVBQUU7UUFBRSxPQUFPLEtBQUs7SUFDL0MsaUJBQWlCLENBQUMsU0FBUyxHQUFHLENBQUM7SUFDL0IsTUFBTSxHQUFHLEdBQUcsaUJBQWlCLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQztJQUN0QyxpQkFBaUIsQ0FBQyxTQUFTLEdBQUcsQ0FBQztJQUMvQixPQUFPLEdBQUc7QUFDWixDQUFDO0FBRUQ7Ozs7Ozs7Ozs7Ozs7O0dBY0c7QUFDSSxTQUFTLGdCQUFnQixDQUFFLEdBQTBCLEVBQUUsTUFBYyxFQUFFLEtBQWEsRUFBRSxRQUFnQjtJQUMzRyxJQUFJLENBQUMsTUFBTSxJQUFJLENBQUMsS0FBSyxJQUFJLENBQUMsR0FBRztRQUFFLE9BQU8sQ0FBQztJQUN2QyxJQUFJLENBQUMsR0FBRyxDQUFDO0lBQ1QsTUFBTSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUU7UUFDNUIsTUFBTSxFQUFFLEdBQUcsR0FBRyxDQUFDLEVBQUUsQ0FBQztRQUNsQixJQUFJLENBQUM7WUFDSCxJQUFJLENBQUMsRUFBRSxJQUFJLEVBQUUsQ0FBQyxVQUFVLElBQUksRUFBRSxDQUFDLE9BQU87Z0JBQUUsT0FBTTtZQUM5QyxJQUFJLE9BQU8sRUFBRSxDQUFDLFNBQVMsS0FBSyxVQUFVLElBQUksT0FBTyxFQUFFLENBQUMsU0FBUyxLQUFLLFVBQVU7Z0JBQUUsT0FBTTtZQUNwRixNQUFNLElBQUksR0FBRyxPQUFPLEVBQUUsQ0FBQyxpQkFBaUIsS0FBSyxVQUFVLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxpQkFBaUIsRUFBRSxDQUFDLENBQUMsQ0FBQyxJQUFJO1lBQ3ZGLElBQUksQ0FBQyxJQUFJLElBQUksSUFBSSxDQUFDLEVBQUUsS0FBSyxNQUFNO2dCQUFFLE9BQU07WUFDdkMsTUFBTSxNQUFNLEdBQUcsRUFBRSxDQUFDLFNBQVMsRUFBRTtZQUM3QixNQUFNLENBQUMsR0FBRyxNQUFNLGFBQU4sTUFBTSx1QkFBTixNQUFNLENBQUUsTUFBTTtZQUN4QixJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQyxDQUFDO2dCQUFFLE9BQU07WUFDaEMsTUFBTSxFQUFFLEdBQUcsYUFBYSxDQUFDLENBQUMsRUFBRSxLQUFLLENBQUM7WUFDbEMsSUFBSSxFQUFFLEtBQUssQ0FBQyxFQUFFLENBQUM7Z0JBQUMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxNQUFNLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsR0FBRyxDQUFDLFFBQVEsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLGlDQUFNLE1BQU0sS0FBRSxNQUFNLEVBQUUsRUFBRSxHQUFFLENBQUMsQ0FBQztnQkFBQyxDQUFDLEVBQUU7WUFBQyxDQUFDO1lBQ3RHLDRFQUE0RTtZQUM1RSxJQUFJLE9BQU8sRUFBRSxDQUFDLGlCQUFpQixLQUFLLFVBQVU7Z0JBQUUsRUFBRSxDQUFDLGlCQUFpQixDQUFDLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLFFBQVEsQ0FBQztRQUMvRixDQUFDO1FBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQztZQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsR0FBRyxFQUFFLGFBQWEsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFTLGFBQVQsQ0FBQyx1QkFBRCxDQUFDLENBQVUsT0FBTyxLQUFJLENBQUMsQ0FBQztRQUFDLENBQUM7SUFDaEYsQ0FBQyxDQUFDO0lBQ0YsT0FBTyxDQUFDO0FBQ1YsQ0FBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUN6REQ7Ozs7Ozs7Ozs7O0dBV0c7QUFDSSxNQUFNLE1BQU0sR0FBRyx5REFBeUQ7QUFFL0UsK0VBQStFO0FBQ3hFLFNBQVMsU0FBUyxDQUFFLENBQVMsRUFBRSxRQUFnQixFQUFFLEtBQWE7SUFDbkUsSUFBSSxDQUFDO1FBQ0gsTUFBTSxDQUFDLEdBQUcsSUFBSSxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQ3BCLElBQUksQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLFFBQVEsQ0FBQztZQUFFLE9BQU8sQ0FBQztRQUNqRCxJQUFJLE9BQU8sR0FBRyxLQUFLO1FBQ25CLElBQUksUUFBUSxJQUFJLENBQUMsQ0FBQyxZQUFZLENBQUMsR0FBRyxDQUFDLFVBQVUsQ0FBQyxLQUFLLFFBQVEsRUFBRSxDQUFDO1lBQzVELENBQUMsQ0FBQyxZQUFZLENBQUMsR0FBRyxDQUFDLFVBQVUsRUFBRSxRQUFRLENBQUM7WUFDeEMsT0FBTyxHQUFHLElBQUk7UUFDaEIsQ0FBQztRQUNELElBQUksQ0FBQyxDQUFDLFlBQVksQ0FBQyxHQUFHLENBQUMsS0FBSyxDQUFDLEtBQUssV0FBVyxJQUFJLEtBQUssSUFBSSxDQUFDLENBQUMsWUFBWSxDQUFDLEdBQUcsQ0FBQyxPQUFPLENBQUMsS0FBSyxLQUFLLEVBQUUsQ0FBQztZQUNoRyxDQUFDLENBQUMsWUFBWSxDQUFDLEdBQUcsQ0FBQyxPQUFPLEVBQUUsS0FBSyxDQUFDO1lBQ2xDLE9BQU8sR0FBRyxJQUFJO1FBQ2hCLENBQUM7UUFDRCxPQUFPLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLFFBQVEsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQ25DLENBQUM7SUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDO1FBQUMsT0FBTyxDQUFDO0lBQUMsQ0FBQztBQUMxQixDQUFDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQzlCRDs7Ozs7OztHQU9HO0FBQ3dDO0FBQ0o7QUFDbUM7QUFJMUUsbUhBQW1IO0FBQ25ILHFJQUFxSTtBQUNySSxNQUFNLE1BQU0sR0FBWTtJQUN0QixFQUFFLEdBQUcsRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLGNBQWMsRUFBRSxLQUFLLEVBQUUsRUFBRSxHQUFHLEVBQUUsdUJBQXVCLEVBQUUsRUFBRSxJQUFJLEVBQUUsQ0FBQyxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUU7SUFDL0YsRUFBRSxHQUFHLEVBQUUsU0FBUyxFQUFFLEtBQUssRUFBRSxTQUFTLEVBQUUsS0FBSyxFQUFFLEVBQUUsWUFBWSxFQUFFLGNBQWMsRUFBRSxvQkFBb0IsRUFBRSxzQkFBc0IsRUFBRSxFQUFFLElBQUksRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRSxLQUFLLEVBQUUsb0VBQW9FLEVBQUU7SUFDek4sRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEtBQUssRUFBRSxZQUFZLEVBQUUsS0FBSyxFQUFFLEVBQUUsU0FBUyxFQUFFLFdBQVcsRUFBRSxFQUFFLElBQUksRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRTtJQUN4RixFQUFFLEdBQUcsRUFBRSxPQUFPLEVBQUUsS0FBSyxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEVBQUUsSUFBSSxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsQ0FBQyxFQUFFO0lBQzVFLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRSxLQUFLLEVBQUUsZUFBZSxFQUFFLEtBQUssRUFBRSxFQUFFLFlBQVksRUFBRSxjQUFjLEVBQUUsRUFBRSxJQUFJLEVBQUUsQ0FBQyxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUU7SUFDL0YsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxjQUFjLEVBQUUsS0FBSyxFQUFFLEVBQUUsV0FBVyxFQUFFLGFBQWEsRUFBRSxFQUFFLElBQUksRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRTtJQUM3RixFQUFFLEdBQUcsRUFBRSxNQUFNLEVBQUUsS0FBSyxFQUFFLGtCQUFrQixFQUFFLEtBQUssRUFBRSxPQUFPLEVBQUUsSUFBSSxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsQ0FBQyxFQUFFO0lBQzNFLEVBQUUsR0FBRyxFQUFFLFVBQVUsRUFBRSxLQUFLLEVBQUUsV0FBVyxFQUFFLEtBQUssRUFBRSxFQUFFLFFBQVEsRUFBRSx3QkFBd0IsRUFBRSxFQUFFLEtBQUssRUFBRSxXQUFXLEVBQUUsSUFBSSxFQUFFLEVBQUUsRUFBRSxHQUFHLEVBQUUsQ0FBQyxFQUFFO0NBQzdIO0FBQ0QsTUFBTSxXQUFXLEdBQTRCLEVBQUU7QUFDL0MsTUFBTSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEtBQUssSUFBSSxFQUFFLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLEVBQUUsR0FBRyxXQUFXLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsRUFBQyxDQUFDLENBQUMsQ0FBQztBQUN4RixNQUFNLFVBQVUsR0FBRyxFQUFFLEVBQUcsOEVBQThFO0FBQ3RHLE1BQU0sT0FBTyxHQUFHLENBQUMsQ0FBTSxFQUFFLEVBQUUsQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxLQUFLLElBQUksRUFBRSxDQUFDLElBQUksMkVBQTJFLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLE9BQU8sSUFBSSxJQUFJLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQztBQUM5TSxNQUFNLFdBQVcsR0FBRyx3SEFBd0g7QUFFNUksTUFBTSxRQUFRLEdBQUcsS0FBSyxFQUFHLDBGQUEwRjtBQUNuSCxNQUFNLE1BQU0sR0FBRyxDQUFLLENBQWEsRUFBRSxFQUFVLEVBQWMsRUFBRSxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsSUFBSSxPQUFPLENBQUksQ0FBQyxDQUFDLEVBQUUsR0FBRyxFQUFFLEVBQUUsQ0FBQyxVQUFVLENBQUMsR0FBRyxFQUFFLENBQUMsR0FBRyxDQUFDLElBQUksS0FBSyxDQUFDLFdBQVcsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDO0FBRzlKLE1BQU0sYUFBYSxHQUFHLEdBQUcsR0FBRyxRQUFRLEVBQUcsNEdBQTRHO0FBRW5KLE1BQU0sS0FBSyxHQUFHLENBQUMsQ0FBTSxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsZ0JBQWdCLElBQUksQ0FBQyxDQUFDLGdCQUFnQixDQUFDLGFBQWEsQ0FBQyxDQUFDLENBQUMsQ0FBQywyRkFBd0MsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztBQUN6SSxvREFBb0Q7QUFDcEQsTUFBTSxLQUFLLEdBQUcsQ0FBQyxJQUFZLEVBQUUsSUFBWSxFQUFFLElBQVksRUFBRSxJQUFZLEVBQVUsRUFBRTtJQUMvRSxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsRUFBRSxHQUFHLEdBQUcsRUFBRSxDQUFDLEdBQUcsYUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUksQ0FBQyxJQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxHQUFHLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxHQUFHLENBQUMsQ0FBQyxHQUFHLGFBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFJLENBQUM7SUFDbEosT0FBTyxNQUFNLEdBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO0FBQzFELENBQUM7QUFDRCxNQUFNLFFBQVEsR0FBRyxDQUFDLENBQU0sRUFBRSxFQUFFLFdBQUMsUUFBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJLEtBQUssT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLFFBQVEsS0FBSSxPQUFDLENBQUMsTUFBTSwwQ0FBRSxNQUFNLEtBQUksSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSTtBQUUzRyxTQUFTLE1BQU0sQ0FBRSxLQUFVLEVBQUUsS0FBVTtJQUNyQyxNQUFNLENBQUMsR0FBRyxLQUFLLElBQUksRUFBRTtJQUNyQixJQUFJLEtBQUssQ0FBQyxZQUFZLElBQUksQ0FBQyxDQUFDLEtBQUssQ0FBQyxZQUFZLENBQUM7UUFBRSxPQUFPLE1BQU0sQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLFlBQVksQ0FBQyxDQUFDO0lBQ3JGLE1BQU0sQ0FBQyxHQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsV0FBVyxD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LENBQUMsR0FBRyxFQUFFLENBQUMsR0FBRyxDQUFDLElBQUksS0FBSyxDQUFDLFdBQVcsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDO0FBQzlKLE1BQU0sRUFBRSxHQUFHLENBQUMsQ0FBTSxFQUFFLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQyxJQUFJLElBQUksQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsSUFBSSxFQUFFLElBQUksQ0FBQztBQUNyRSxNQUFNLEdBQUcsR0FBRyxDQUFDLENBQU0sRUFBRSxFQUFFLENBQUMsTUFBTSxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQyxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUUsQ0FBQyxDQUFDLFdBQVcsRUFBRTtBQUMxRSxNQUFNLFFBQVEsR0FBRyxDQUFDLENBQU0sRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLEtBQUssT0FBTyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7QUFDNUYsTUFBTSxRQUFRLEdBQUcsQ0FBQyxDQUFNLEVBQUUsRUFBRSxXQUFDLFFBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxLQUFLLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxRQUFRLEtBQUksT0FBQyxDQUFDLE1BQU0sMENBQUUsTUFBTSxLQUFJLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUk7QUFLM0csTUFBTSxnQkFBZ0IsR0FBRyxDQUFDLElBQVMsRUFBUyxFQUFFOztJQUM1QyxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsR0FBRztJQUNsQixNQUFNLEVBQUUsR0FBRyxDQUFDLFFBQUMsQ0FBQyxTQUFTLDBDQUFFLE9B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QUMsV0FBVyxFQUFFLFNBQVMsRUFBRSxjQUFjLEVBQUUsYUFBYSxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQVMsQ0FBQztZQUN4SixJQUFJLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBTSxFQUFFLEVBQUU7Z0JBQ3RCLElBQUksQ0FBQztvQkFBQyxDQUFDLENBQUMsQ0FBQyxNQUFNLElBQUksRUFBRSxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQztnQkFBQyxDQUFDO2dCQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBQztnQkFDL0MsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUM7WUFDZCxDQUFDLENBQUM7WUFDRixPQUFPLENBQUMsR0FBRyxDQUFDLEdBQUcsR0FBRyxJQUFJLE1BQU0sVUFBVSxJQUFJLENBQUMsTUFBTSxrQkFBa0IsTUFBTSxFQUFFLENBQUM7WUFDNUUsT0FBTyxLQUFLO1FBQ2QsQ0FBQztRQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7WUFDWCxPQUFPLENBQUMsSUFBSSxDQUFDLEdBQUcsRUFBRSxHQUFHLE1BQU0sY0FBYyxFQUFFLENBQUMsQ0FBUyxhQUFULENBQUMsdUJBQUQsQ0FBQyxDQUFVLE9BQU8sS0FBSSxDQUFDLENBQUM7WUFDcEUsT0FBTyxJQUFJO1FBQ2IsQ0FBQztJQUNILENBQUM7Q0FBQTtBQUVELGlFQUFlLE1BQU07QUFFYixTQUFTLDJCQUEyQixDQUFDLEdBQUcsSUFBSSxxQkFBdUIsR0FBRyxHQUFHLEVBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9pbmNpZGVudC1zY29wZS9zcmMvcnVudGltZS9maWx0ZXJzLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9pbmNpZGVudC1zY29wZS9zcmMvcnVudGltZS9nYXMtbGlua3MudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2luY2lkZW50LXNjb3BlL3NyYy9ydW50aW1lL2tleS1wbGFjZXMudHN4Iiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9pbmNpZGVudC1zY29wZS9zcmMvcnVudGltZS9yZXNvdXJjZS1iYXIudHN4Iiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9pbmNpZGVudC1zY29wZS9zcmMvcnVudGltZS9yZXNvdXJjZS10b3RhbHMudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2luY2lkZW50LXNjb3BlL3NyYy9ydW50aW1lL3Nob3ctb24tbWFwLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiZXNyaS9HcmFwaGljXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL1dlYk1hcFwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiZXNyaS9jb3JlL3JlYWN0aXZlVXRpbHNcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvZ2VvbWV0cnkvRXh0ZW50XCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2dlb21ldHJ5L1BvaW50XCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2dlb21ldHJ5L29wZXJhdG9ycy9wcm9qZWN0T3BlcmF0b3JcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvZ2VvbWV0cnkvc3VwcG9ydC93ZWJNZXJjYXRvclV0aWxzXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2xheWVycy9Hcm91cExheWVyXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2xheWVycy9JbWFnZXJ5TGF5ZXJcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvbGF5ZXJzL0ltYWdlcnlUaWxlTGF5ZXJcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvcmVxdWVzdFwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1hcmNnaXNcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlL2Vtb3Rpb25cIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2luY2lkZW50LXNjb3BlL3NyYy9ydW50aW1lL3dpZGdldC50c3giXSwic291cmNlc0NvbnRlbnQiOlsiLyoqIFByb2plY3QtZmlsdGVyIGhlbHBlcnMgb2YgdGhlIEluY2lkZW50IFBpY2tlciAocHVyZTogbm8gamltdSAvIGVzcmkgaW1wb3J0cywgdW5pdC10ZXN0ZWQpLiAqL1xuXG5jb25zdCBUQUcgPSAnW2luY2lkZW50LXNjb3BlXSdcblxuLy8gU2FtZSBwcm9qZWN0LXN0eWxlIGZpbHRlciBmaWVsZHMgdGhlIGFjdGl2YXRpb24gcnVubmVyIHJld3JpdGVzXG4vLyAocmVmcmVzaF9pbmNpZGVudF9tYXAucHkgUFJPSkVDVF9GSUVMRFMgLyBGSUxURVJfUkUpIGFuZCB3cmktbWFwLWd1YXJkIHJlYWRzLlxuZXhwb3J0IGNvbnN0IFBST0pFQ1RfRklMVEVSX1JFID0gL1xcYihQcm9qZWN0TmFtZXxwcm9qZWN0X25hbWV8aW5jaWRlbnRfaWR8SW5jaWRlbnRJRHxwcm9qZWN0fFByb2plY3QpKFxccyooPzo9fExJS0UpXFxzKiknKFteJ10qKScvZ2lcblxuLyoqIEV2ZXJ5IHByb2plY3Qtc3R5bGUgdmFsdWUgaW4gdGhlIGV4cHJlc3Npb24gc2V0IHRvIGB2YWx1ZWAgKHJ1bm5lciBzZW1hbnRpY3MpLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJld3JpdGVGaWx0ZXIgKGRlOiBzdHJpbmcsIHZhbHVlOiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCB2ID0gU3RyaW5nKHZhbHVlKS5yZXBsYWNlKC8nL2csIFwiJydcIilcbiAgcmV0dXJuIGRlLnJlcGxhY2UoUFJPSkVDVF9GSUxURVJfUkUsIChfbSwgZmllbGQsIG9wKSA9PiBgJHtmaWVsZH0ke29wfScke3Z9J2ApXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoYXNQcm9qZWN0RmlsdGVyIChkZTogYW55KTogYm9vbGVhbiB7XG4gIGlmICh0eXBlb2YgZGUgIT09ICdzdHJpbmcnIHx8ICFkZSkgcmV0dXJuIGZhbHNlXG4gIFBST0pFQ1RfRklMVEVSX1JFLmxhc3RJbmRleCA9IDBcbiAgY29uc3QgaGl0ID0gUFJPSkVDVF9GSUxURVJfUkUudGVzdChkZSlcbiAgUFJPSkVDVF9GSUxURVJfUkUubGFzdEluZGV4ID0gMFxuICByZXR1cm4gaGl0XG59XG5cbi8qKlxuICogVGhlIHNhbWUgcmV3cml0ZSBvbiB0aGUgYXBwJ3MgREFUQSBTT1VSQ0VTICgyMDI2LTEyLTAyLCAyNjEydHJhaW4pOiBFeEIgd2lkZ2V0c1xuICogdGhhdCByZWFkIGEgbGF5ZXIgdGhyb3VnaCBpdHMgZGF0YSBzb3VyY2UgKFRhYmxlLCBMaXN0LCBjaGFydHMuLi4pIGRvbid0IHNlZVxuICogYSBsYXllcidzIGRlZmluaXRpb25FeHByZXNzaW9uIC0tIGVhY2ggZGF0YSBzb3VyY2Uga2VlcHMgdGhlIHdlYiBtYXAncyBmaWx0ZXJcbiAqIGl0IGxvYWRlZCB3aXRoIChzY2hlbWEuZmlsdGVyKSBhbmQgcXVlcmllcyB3aXRoIHRoYXQsIHNvIHRoZSBUYWJsZSdzIFdvcmtcbiAqIEFzc2lnbm1lbnRzIHRhYiBrZXB0IHNob3dpbmcgdGhlIHdlYiBtYXAncyBvd24gaW5jaWRlbnQuIEV4QiBhbHNvIHdyaXRlcyB0aGF0XG4gKiBmaWx0ZXIgYmFjayBvbnRvIHRoZSBtYXAgbGF5ZXIgKHdoeSB0aGUgXCJob2xkIHRoZSBwaWNrXCIgd2F0Y2hlciBleGlzdHMpLlxuICpcbiAqIEZvciBldmVyeSBkYXRhIHNvdXJjZSB1bmRlciB0aGlzIG1hcCdzIHdlYiBtYXAgd2hvc2UgZmlsdGVyIGlzIHByb2plY3Qtc3R5bGU6XG4gKiB0aGUgZmlsdGVyIGlzIHJld3JpdHRlbiAodmlld3MgYW5kIHNlbGVjdGlvbnMgcmVhZCB0aGVpciBtYWluIHNvdXJjZSdzKSwgYW5kXG4gKiBzZXQgYWdhaW4gYXMgdGhpcyB3aWRnZXQncyBxdWVyeSBvbiBpdCAtLSB0aGUgc2FtZSByb3dzLCBidXQgYSB3aWRnZXQtcXVlcnlcbiAqIGNoYW5nZSBpcyB3aGF0IG1ha2VzIHRoZSBUYWJsZSAvIExpc3QgcmUtcmVhZCB0aGUgZmlsdGVyIGFuZCBxdWVyeSBhZ2Fpbi5cbiAqIERhdGEgc291cmNlcyBjcmVhdGVkIGxhdGVyIChhIFRhYmxlIGZpcnN0IG9wZW5lZCBhZnRlciB0aGUgcGljaykgYXJlIGNhdWdodCBieVxuICogdGhlIHN0b3JlIHdhdGNoZXIgaW4gdGhlIHdpZGdldC4gUmV0dXJucyBob3cgbWFueSBmaWx0ZXJzIGNoYW5nZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBhcHBseURhdGFTb3VyY2VzIChhbGw6IHsgW2lkOiBzdHJpbmddOiBhbnkgfSwgcm9vdElkOiBzdHJpbmcsIHZhbHVlOiBzdHJpbmcsIHdpZGdldElkOiBzdHJpbmcpOiBudW1iZXIge1xuICBpZiAoIXJvb3RJZCB8fCAhdmFsdWUgfHwgIWFsbCkgcmV0dXJuIDBcbiAgbGV0IG4gPSAwXG4gIE9iamVjdC5rZXlzKGFsbCkuZm9yRWFjaChpZCA9PiB7XG4gICAgY29uc3QgZHMgPSBhbGxbaWRdXG4gICAgdHJ5IHtcbiAgICAgIGlmICghZHMgfHwgZHMuaXNEYXRhVmlldyB8fCBkcy5pc0xvY2FsKSByZXR1cm5cbiAgICAgIGlmICh0eXBlb2YgZHMuZ2V0U2NoZW1hICE9PSAnZnVuY3Rpb24nIHx8IHR5cGVvZiBkcy5zZXRTY2hlbWEgIT09ICdmdW5jdGlvbicpIHJldHVyblxuICAgICAgY29uc3Qgcm9vdCA9IHR5cGVvZiBkcy5nZXRSb290RGF0YVNvdXJjZSA9PT0gJ2Z1bmN0aW9uJyA/IGRzLmdldFJvb3REYXRhU291cmNlKCkgOiBudWxsXG4gICAgICBpZiAoIXJvb3QgfHwgcm9vdC5pZCAhPT0gcm9vdElkKSByZXR1cm5cbiAgICAgIGNvbnN0IHNjaGVtYSA9IGRzLmdldFNjaGVtYSgpXG4gICAgICBjb25zdCBmID0gc2NoZW1hPy5maWx0ZXJcbiAgICAgIGlmICghaGFzUHJvamVjdEZpbHRlcihmKSkgcmV0dXJuXG4gICAgICBjb25zdCBuZiA9IHJld3JpdGVGaWx0ZXIoZiwgdmFsdWUpXG4gICAgICBpZiAobmYgIT09IGYpIHsgZHMuc2V0U2NoZW1hKHNjaGVtYS5zZXQgPyBzY2hlbWEuc2V0KCdmaWx0ZXInLCBuZikgOiB7IC4uLnNjaGVtYSwgZmlsdGVyOiBuZiB9KTsgbisrIH1cbiAgICAgIC8vIGFuIGVxdWFsIHF1ZXJ5IGlzIGEgbm8tb3AgaW5zaWRlIEV4Qiwgc28gdGhpcyBvbmx5IGZpcmVzIG9uIGEgcmVhbCBjaGFuZ2VcbiAgICAgIGlmICh0eXBlb2YgZHMudXBkYXRlUXVlcnlQYXJhbXMgPT09ICdmdW5jdGlvbicpIGRzLnVwZGF0ZVF1ZXJ5UGFyYW1zKHsgd2hlcmU6IG5mIH0sIHdpZGdldElkKVxuICAgIH0gY2F0Y2ggKGUpIHsgY29uc29sZS53YXJuKFRBRywgJ2RhdGEgc291cmNlJywgaWQsIChlIGFzIGFueSk/Lm1lc3NhZ2UgfHwgZSkgfVxuICB9KVxuICByZXR1cm4gblxufVxuIiwiLyoqXHJcbiAqIExpbmtzIGFuZCBlbWJlZHMgdGhhdCBwb2ludCBhdCBhIFdSSSBHb29nbGUgQXBwcyBTY3JpcHQgd2ViIGFwcC5cclxuICpcclxuICogIC0gZXZlcnkgb25lIG9mIHRoZW0gdGFrZXMgP2luY2lkZW50PTxwcm9qZWN0IGtleT4gKE9wcywgUmVzb3VyY2UgTWFuYWdlciwgTG9naXN0aWNzLCBTYWZldHksXHJcbiAqICAgIEZpbmFuY2UsIFNpdCBTdGF0LCB0aGUgR2F0ZXdheSBRUiBjYXJkKSwgc28gdGhleSBmb2xsb3cgdGhlIGluY2lkZW50IHNob3duO1xyXG4gKiAgLSB0aGUgR2F0ZXdheSBRUiBjYXJkIChNaXNzaW9uIEh1YiA/YXBpPWdhdGV3YXlxcikgYWxzbyB0YWtlcyAmdG9rZW49PHRoZSBzaWduZWQtaW4gdmlld2VyJ3NcclxuICogICAgQXJjR0lTIHRva2VuPi4gTWlzc2lvbiBIdWIgaXMgb3BlbiB0byBhbnlvbmUsIHNvIHdpdGhvdXQgcHJvb2Ygb2Ygd2hvIGlzIGFza2luZyBpdCBjYW4gb25seVxyXG4gKiAgICBzaG93IHRoZSBRUjsgd2l0aCBhIHRva2VuIHRoYXQgY2FuIG9wZW4gdGhpcyBpbmNpZGVudCdzIHdlYiBtYXAgaXQgc2hvd3MgdGhlIGFjY2VzcyBjb2RlXHJcbiAqICAgICgyMDI2LTExLTE1IHJlY29yZHMgYXVkaXQ6IHRoZSBjYXJkIGhhbmRlZCB0aGUgY29kZSB0byBhbnlvbmUgd2hvIGhhZCB0aGUgVVJMKS5cclxuICpcclxuICogUHVyZSwgc28gaXQgY2FuIGJlIHRlc3RlZCB3aXRob3V0IGEgcGFnZS5cclxuICovXHJcbmV4cG9ydCBjb25zdCBHQVNfUkUgPSAvXmh0dHBzOlxcL1xcL3NjcmlwdFxcLmdvb2dsZVxcLmNvbVxcL21hY3Jvc1xcL3NcXC9bXi9dK1xcL2V4ZWMkL1xyXG5cclxuLyoqIFRoZSBVUkwgdG8gdXNlIGluc3RlYWQgb2YgYHVgLCBvciBgdWAgaXRzZWxmIHdoZW4gbm90aGluZyBoYXMgdG8gY2hhbmdlLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gZ2FzVXJsRm9yICh1OiBzdHJpbmcsIGluY2lkZW50OiBzdHJpbmcsIHRva2VuOiBzdHJpbmcpOiBzdHJpbmcge1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCB4ID0gbmV3IFVSTCh1KVxyXG4gICAgaWYgKCFHQVNfUkUudGVzdCh4Lm9yaWdpbiArIHgucGF0aG5hbWUpKSByZXR1cm4gdVxyXG4gICAgbGV0IGNoYW5nZWQgPSBmYWxzZVxyXG4gICAgaWYgKGluY2lkZW50ICYmIHguc2VhcmNoUGFyYW1zLmdldCgnaW5jaWRlbnQnKSAhPT0gaW5jaWRlbnQpIHtcclxuICAgICAgeC5zZWFyY2hQYXJhbXMuc2V0KCdpbmNpZGVudCcsIGluY2lkZW50KVxyXG4gICAgICBjaGFuZ2VkID0gdHJ1ZVxyXG4gICAgfVxyXG4gICAgaWYgKHguc2VhcmNoUGFyYW1zLmdldCgnYXBpJykgPT09ICdnYXRld2F5cXInICYmIHRva2VuICYmIHguc2VhcmNoUGFyYW1zLmdldCgndG9rZW4nKSAhPT0gdG9rZW4pIHtcclxuICAgICAgeC5zZWFyY2hQYXJhbXMuc2V0KCd0b2tlbicsIHRva2VuKVxyXG4gICAgICBjaGFuZ2VkID0gdHJ1ZVxyXG4gICAgfVxyXG4gICAgcmV0dXJuIGNoYW5nZWQgPyB4LnRvU3RyaW5nKCkgOiB1XHJcbiAgfSBjYXRjaCAoZSkgeyByZXR1cm4gdSB9XHJcbn1cclxuIiwiLyoqXHJcbiAqIEtleSBwbGFjZXMgKDIwMjYtMTEtMDQsIGJhdGNoIDc7IFNhbSBydW4gMjogXCJuZXZlciBmb3VuZCB0aGUgc3RhZ2luZyBhcmVhXCI7IHNlYXJjaCByZXR1cm5lZCBidXNpbmVzc2VzIGluXHJcbiAqIEluZGlhKS4gQSBcIktleSBwbGFjZXNcIiBidXR0b24gYmVzaWRlIHRoZSBpbmNpZGVudCBjaGlwIG9wZW5zIGEgbGlzdCBhIGNyZXcgbWVtYmVyIGNhbiB0YXAgdG8gZmx5IHRvOlxyXG4gKiB0aGUgaW5jaWRlbnQgbG9jYXRpb24sIGl0cyBjb21tYW5kIHBvc3QsIHN0YWdpbmcgYXJlYXMsIGJvYXQgcmFtcHMsIGRlY29uLCBsYW5kaW5nIHpvbmVzIGFuZCBhaWQgc3RhdGlvbnMgKGZyb21cclxuICogdGhlIGluY2lkZW50J3MgUmVjb24gcG9pbnRzLCAyMDI2LTExLTA0KSwgdGhlIEhBU1Agc2l0ZSBhbmQgdGhlXHJcbiAqIG5lYXJlc3QgaG9zcGl0YWxzLCBlYWNoIHdpdGggaXRzIGRpc3RhbmNlIGZyb20gdGhlIGluY2lkZW50LiBSZWFkIGZyb20gdGhlIGxheWVycyBhbHJlYWR5IGluIHRoZSBtYXBcclxuICogKHRoZWlyIGluY2lkZW50IGZpbHRlciBhcHBsaWVzKSwgc28gbm90aGluZyBuZXcgaXMgcHVibGlzaGVkLiBGaWVsZCBBcHAgb25seTogY29uZmlnLmtleVBsYWNlcy5cclxuICovXHJcbmltcG9ydCB7IFJlYWN0LCBSZWFjdERPTSB9IGZyb20gJ2ppbXUtY29yZSdcclxuaW1wb3J0IFBvaW50IGZyb20gJ2VzcmkvZ2VvbWV0cnkvUG9pbnQnXHJcbmltcG9ydCAqIGFzIHdlYk1lcmNhdG9yVXRpbHMgZnJvbSAnZXNyaS9nZW9tZXRyeS9zdXBwb3J0L3dlYk1lcmNhdG9yVXRpbHMnXHJcbmltcG9ydCB0eXBlIHsgSW5jaWRlbnQgfSBmcm9tICcuL3dpZGdldCdcclxuXHJcbmludGVyZmFjZSBHcm91cCB7IGtleTogc3RyaW5nLCBsYWJlbDogc3RyaW5nLCByZWNvbj86IHsgW3R5cGU6IHN0cmluZ106IHN0cmluZyB9LCBtYXRjaD86IFJlZ0V4cCwgbmVhcjogbnVtYmVyLCBtYXg6IG51bWJlciwgZW1wdHk/OiBzdHJpbmcgfVxyXG4vLyBDb2R5IDIwMjYtMTEtMDQ6IGtleSBwbGFjZXMgY29tZSBmcm9tIHRoZSBpbmNpZGVudCdzIFJlY29uIHBvaW50cyAobm90IHB1YmxpYyBsYXllcnMgbGlrZSBQQUQtVVMgYWNjZXNzIHBvaW50cykuXHJcbi8vIHJlY29uOiBvYnNlcnZhdGlvbl90eXBlIC0+IHdoYXQgdGhlIHJvdyBzYXlzIHVuZGVyIHRoZSBuYW1lLiBtYXRjaDogb3RoZXIgbWFwIGxheWVycyBieSB0aXRsZSAobmVhciA9IG1pbGVzLCAwID0gdGhlaXIgb3duIGZpbHRlcilcclxuY29uc3QgR1JPVVBTOiBHcm91cFtdID0gW1xyXG4gIHsga2V5OiAnaWNwJywgbGFiZWw6ICdDb21tYW5kIHBvc3QnLCByZWNvbjogeyBpY3A6ICdJbmNpZGVudCBDb21tYW5kIFBvc3QnIH0sIG5lYXI6IDAsIG1heDogMiB9LFxyXG4gIHsga2V5OiAnc3RhZ2luZycsIGxhYmVsOiAnU3RhZ2luZycsIHJlY29uOiB7IHN0YWdpbmdfYXJlYTogJ1N0YWdpbmcgYXJlYScsIHBsYW5uZWRfc3RhZ2luZ19hcmVhOiAnUGxhbm5lZCBzdGFnaW5nIGFyZWEnIH0sIG5lYXI6IDAsIG1heDogNCwgZW1wdHk6ICdObyBzdGFnaW5nIGFyZWEgbWFwcGVkIGZvciB0aGlzIGluY2lkZW50IHlldDogYXNrIHlvdXIgc3VwZXJ2aXNvci4nIH0sXHJcbiAgeyBrZXk6ICdyYW1wJywgbGFiZWw6ICdCb2F0IHJhbXBzJywgcmVjb246IHsgYm9hdF9yYW1wOiAnQm9hdCByYW1wJyB9LCBuZWFyOiAwLCBtYXg6IDYgfSxcclxuICB7IGtleTogJ2RlY29uJywgbGFiZWw6ICdEZWNvbicsIHJlY29uOiB7IGRlY29uOiAnRGVjb24nIH0sIG5lYXI6IDAsIG1heDogMyB9LFxyXG4gIHsga2V5OiAnbHonLCBsYWJlbDogJ0xhbmRpbmcgem9uZXMnLCByZWNvbjogeyBsYW5kaW5nX3pvbmU6ICdMYW5kaW5nIHpvbmUnIH0sIG5lYXI6IDAsIG1heDogMyB9LFxyXG4gIHsga2V5OiAnYWlkJywgbGFiZWw6ICdBaWQgc3RhdGlvbnMnLCByZWNvbjogeyBhaWRfc3RhdGlvbjogJ0FpZCBzdGF0aW9uJyB9LCBuZWFyOiAwLCBtYXg6IDMgfSxcclxuICB7IGtleTogJ3NpdGUnLCBsYWJlbDogJ1NpdGUgcGxhbiAoSEFTUCknLCBtYXRjaDogL0hBU1AvaSwgbmVhcjogMCwgbWF4OiAyIH0sXHJcbiAgeyBrZXk6ICdob3NwaXRhbCcsIGxhYmVsOiAnSG9zcGl0YWxzJywgcmVjb246IHsgaG9zcGl0YWw6ICdIb3NwaXRhbCAocmVjb24gcG9pbnQpJyB9LCBtYXRjaDogL2hvc3BpdGFsL2ksIG5lYXI6IDYwLCBtYXg6IDMgfVxyXG5dXHJcbmNvbnN0IFJFQ09OX1RZUEVTOiB7IFt0OiBzdHJpbmddOiBzdHJpbmcgfSA9IHt9XHJcbkdST1VQUy5mb3JFYWNoKGcgPT4gT2JqZWN0LmtleXMoZy5yZWNvbiB8fCB7fSkuZm9yRWFjaCh0ID0+IHsgUkVDT05fVFlQRVNbdF0gPSBnLmtleSB9KSlcclxuY29uc3QgUkVDT05fTkVBUiA9IDI1ICAgLy8gbWlsZXMsIG9ubHkgd2hlbiBhIHJlY29uIGxheWVyIGluIHRoZSBtYXAgaGFzIG5vIGluY2lkZW50IGZpbHRlciBvZiBpdHMgb3duXHJcbmNvbnN0IGlzUmVjb24gPSAobDogYW55KSA9PiAvcmVjb24vaS50ZXN0KGwudGl0bGUgfHwgJycpIHx8IC9cXC8oV1JJX1JlY29uW14vXSpcXC9GZWF0dXJlU2VydmVyXFwvMHxXUklfSW5jaWRlbnRfT3BzXFwvRmVhdHVyZVNlcnZlclxcLzIpJC9pLnRlc3QoU3RyaW5nKGwudXJsIHx8ICcnKSArIChsLmxheWVySWQgIT0gbnVsbCA/ICcvJyArIGwubGF5ZXJJZCA6ICcnKSlcclxuY29uc3QgTkFNRV9GSUVMRFMgPSAvXihuYW1lfHNpdGVfP25hbWV8ZmFjaWxpdHl8ZmFjaWxpdHlfP25hbWV8dGl0bGV8bGFiZWx8cHJvamVjdF8/bmFtZXxsb2NhdGlvbl8/bmFtZXxsb2NfP25hbWV8c3RhZ2luZ18/bmFtZXxzaXRlbmFtZSkkL2lcclxuXHJcbmNvbnN0IExBWUVSX01TID0gMTIwMDAgICAvLyBvbmUgc2xvdyBvciBsb2NrZWQgbGF5ZXIgKGFuIEFyY0dJUyBzaWduLWluIHByb21wdCB3YWl0cyBmb3JldmVyKSBuZXZlciBzdGFsbHMgdGhlIGxpc3RcclxuY29uc3Qgd2l0aGluID0gPFQsPihwOiBQcm9taXNlPFQ+LCBtczogbnVtYmVyKTogUHJvbWlzZTxUPiA9PiBQcm9taXNlLnJhY2UoW3AsIG5ldyBQcm9taXNlPFQ+KChfLCByZWopID0+IHNldFRpbWVvdXQoKCkgPT4gcmVqKG5ldyBFcnJvcigndGltZWQgb3V0JykpLCBtcykpXSlcclxuXHJcbmludGVyZmFjZSBQbGFjZSB7IGlkOiBzdHJpbmcsIGxhYmVsOiBzdHJpbmcsIHN1Yjogc3RyaW5nLCBtaWxlczogbnVtYmVyLCBncmFwaGljOiBhbnksIGxheWVyOiBhbnksIGxvbjogbnVtYmVyLCBsYXQ6IG51bWJlciwgcmVjb246IGJvb2xlYW4sIGdlbmVyaWM6IGJvb2xlYW4gfVxyXG5jb25zdCBTQU1FX1BMQUNFX01JID0gMjAwIC8gMTYwOS4zNDQgICAvLyAyMDI2LTExLTEyOiBvbmUgcGxhY2UgbWFwcGVkIHR3aWNlIChhIHJlY29uIFwiaG9zcGl0YWxcIiBwb2ludCArIHRoZSBob3NwaXRhbCBsYXllcikgd2l0aGluIDIwMCBtID0gb25lIHJvd1xyXG5cclxuY29uc3QgdG9HZW8gPSAoZzogYW55KSA9PiAoZyAmJiBnLnNwYXRpYWxSZWZlcmVuY2UgJiYgZy5zcGF0aWFsUmVmZXJlbmNlLmlzV2ViTWVyY2F0b3IpID8gd2ViTWVyY2F0b3JVdGlscy53ZWJNZXJjYXRvclRvR2VvZ3JhcGhpYyhnKSA6IGdcclxuLyoqIGdyZWF0LWNpcmNsZSBtaWxlcyBiZXR3ZWVuIHR3byBsb24vbGF0IHBvaW50cyAqL1xyXG5jb25zdCBtaWxlcyA9IChsb24xOiBudW1iZXIsIGxhdDE6IG51bWJlciwgbG9uMjogbnVtYmVyLCBsYXQyOiBudW1iZXIpOiBudW1iZXIgPT4ge1xyXG4gIGNvbnN0IHIgPSBNYXRoLlBJIC8gMTgwLCBhID0gTWF0aC5zaW4oKGxhdDIgLSBsYXQxKSAqIHIgLyAyKSAqKiAyICsgTWF0aC5jb3MobGF0MSAqIHIpICogTWF0aC5jb3MobGF0MiAqIHIpICogTWF0aC5zaW4oKGxvbjIgLSBsb24xKSAqIHIgLyAyKSAqKiAyXHJcbiAgcmV0dXJuIDM5NTguOCAqIDIgKiBNYXRoLmFzaW4oTWF0aC5taW4oMSwgTWF0aC5zcXJ0KGEpKSlcclxufVxyXG5jb25zdCBjZW50ZXJPZiA9IChnOiBhbnkpID0+IGcgPyAoZy50eXBlID09PSAncG9pbnQnID8gZyA6IChnLmNlbnRyb2lkIHx8IGcuZXh0ZW50Py5jZW50ZXIgfHwgbnVsbCkpIDogbnVsbFxyXG5cclxuZnVuY3Rpb24gbmFtZU9mIChsYXllcjogYW55LCBhdHRyczogYW55KTogc3RyaW5nIHtcclxuICBjb25zdCBhID0gYXR0cnMgfHwge31cclxuICBpZiAobGF5ZXIuZGlzcGxheUZpZWxkICYmIGFbbGF5ZXIuZGlzcGxheUZpZWxkXSkgcmV0dXJuIFN0cmluZyhhW2xheWVyLmRpc3BsYXlGaWVsZF0pXHJcbiAgY29uc3QgayA9IE9iamVjdC5rZXlzKGEpLmZpbmQoZiA9PiBOQU1FX0ZJRUxEUy50ZXN0KGYpICYmIGFbZl0pXHJcbiAgcmV0dXJuIGsgPyBTdHJpbmcoYVtrXSkgOiAobGF5ZXIudGl0bGUgfHwgJ1BsYWNlJylcclxufVxyXG5cclxuLyoqXHJcbiAqIFBsYWNlcyBpbiBvbmUgZ3JvdXAgd2l0aGluIH4yMDAgbSBvZiBlYWNoIG90aGVyIGFyZSB0aGUgc2FtZSBwbGFjZSAod2Fsa3Rocm91Z2ggMjAyNi0xMS0xMjogUHJvdmlkZW5jZSBTdC4gUGF0cmlja1xyXG4gKiBIb3NwaXRhbCBsaXN0ZWQgdHdpY2UsIGFzIGEgcmVjb24gXCJob3NwaXRhbFwiIHBvaW50IGFuZCBmcm9tIHRoZSBob3NwaXRhbCBsYXllcikuIEtlZXAgdGhlIHJlY29uIHBvaW50IChpdCdzIHRoZVxyXG4gKiBpbmNpZGVudCdzIG93biBwaWNrKSB1bmxlc3MgaXRzIG5hbWUgaXMgb25seSB0aGUgZ2VuZXJpYyB0eXBlIChcIkhvc3BpdGFsIChyZWNvbiBwb2ludClcIik6IHRoZW4ga2VlcCB0aGUgb25lIHdpdGggYVxyXG4gKiByZWFsIG5hbWU7IHdpdGggbmVpdGhlciByZWNvbiwgdGhlIGxvbmdlciAobW9yZSBkZXNjcmlwdGl2ZSkgbmFtZS5cclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBtZXJnZVNhbWU8VCBleHRlbmRzIHsgbGFiZWw6IHN0cmluZywgbG9uOiBudW1iZXIsIGxhdDogbnVtYmVyLCByZWNvbjogYm9vbGVhbiwgZ2VuZXJpYzogYm9vbGVhbiB9PiAocm93czogVFtdKTogVFtdIHtcclxuICBjb25zdCBzY29yZSA9IChwOiBUKSA9PiAocC5nZW5lcmljID8gMCA6IDIpICsgKHAucmVjb24gPyAxIDogMClcclxuICBjb25zdCBrZXB0OiBUW10gPSBbXVxyXG4gIHJvd3MuZm9yRWFjaChwID0+IHtcclxuICAgIGNvbnN0IGkgPSBrZXB0LmZpbmRJbmRleChrID0+IGlzRmluaXRlKGsubGF0KSAmJiBpc0Zpbml0ZShwLmxhdCkgJiYgbWlsZXMoay5sb24sIGsubGF0LCBwLmxvbiwgcC5sYXQpIDw9IFNBTUVfUExBQ0VfTUkpXHJcbiAgICBpZiAoaSA8IDApIHsga2VwdC5wdXNoKHApOyByZXR1cm4gfVxyXG4gICAgY29uc3QgayA9IGtlcHRbaV1cclxuICAgIGNvbnN0IGJldHRlciA9IHNjb3JlKHApID4gc2NvcmUoaykgfHwgKHNjb3JlKHApID09PSBzY29yZShrKSAmJiAhcC5yZWNvbiAmJiAhay5yZWNvbiAmJiBwLmxhYmVsLmxlbmd0aCA+IGsubGFiZWwubGVuZ3RoKVxyXG4gICAgaWYgKGJldHRlcikga2VwdFtpXSA9IHBcclxuICB9KVxyXG4gIHJldHVybiBrZXB0XHJcbn1cclxuXHJcbmludGVyZmFjZSBGb3VuZCB7IGdyb3VwczogeyBbazogc3RyaW5nXTogUGxhY2VbXSB9LCByZWNvbkZhaWxlZDogYm9vbGVhbiB9XHJcbmFzeW5jIGZ1bmN0aW9uIGZpbmRQbGFjZXMgKHZpZXc6IGFueSwgaW5jOiBJbmNpZGVudCk6IFByb21pc2U8Rm91bmQ+IHtcclxuICBjb25zdCBvdXQ6IHsgW2s6IHN0cmluZ106IFBsYWNlW10gfSA9IHt9XHJcbiAgbGV0IHJlY29uRmFpbGVkID0gZmFsc2UgICAvLyBzbG93IHNpZ25hbCAvIHNpZ24taW46IHNheSBzbyBpbnN0ZWFkIG9mIFwibm9uZSBtYXBwZWRcIiwgYW5kIHRyeSBhZ2FpbiBvbiB0aGUgbmV4dCBvcGVuXHJcbiAgR1JPVVBTLmZvckVhY2goZyA9PiB7IG91dFtnLmtleV0gPSBbXSB9KVxyXG4gIGNvbnN0IGhlcmUgPSBuZXcgUG9pbnQoeyB4OiBpbmMubG9uLCB5OiBpbmMubGF0LCBzcGF0aWFsUmVmZXJlbmNlOiB7IHdraWQ6IDQzMjYgfSB9KVxyXG4gIGNvbnN0IGxheWVyczogYW55W10gPSB2aWV3Lm1hcC5hbGxMYXllcnMudG9BcnJheSgpLmZpbHRlcigobDogYW55KSA9PiBsLnR5cGUgPT09ICdmZWF0dXJlJyAmJiB0eXBlb2YgbC5jcmVhdGVRdWVyeSA9PT0gJ2Z1bmN0aW9uJylcclxuICBjb25zdCBzZWVuID0gbmV3IFNldDxzdHJpbmc+KClcclxuICBjb25zdCBhZGQgPSAoa2V5OiBzdHJpbmcsIGw6IGFueSwgZjogYW55LCBsYWJlbDogc3RyaW5nLCBzdWI6IHN0cmluZykgPT4ge1xyXG4gICAgY29uc3QgYyA9IHRvR2VvKGNlbnRlck9mKGYuZ2VvbWV0cnkpKVxyXG4gICAgY29uc3QgbWkgPSAoYyAmJiBpbmMubGF0ICE9IG51bGwpID8gbWlsZXMoaW5jLmxvbiwgaW5jLmxhdCwgYy54LCBjLnkpIDogTmFOXHJcbiAgICBjb25zdCBpZCA9IGAke2tleX06JHtsYWJlbH06JHtjID8gYy54LnRvRml4ZWQoNSkgKyAnLCcgKyBjLnkudG9GaXhlZCg1KSA6IGYuYXR0cmlidXRlcz8uW2wub2JqZWN0SWRGaWVsZF19YFxyXG4gICAgaWYgKHNlZW4uaGFzKGlkKSkgcmV0dXJuICAgLy8gdGhlIHNhbWUgcG9pbnQgaW4gdHdvIHJlY29uIGxheWVycyAobGVnYWN5ICsgSW5jaWRlbnQgT3BzKVxyXG4gICAgc2Vlbi5hZGQoaWQpXHJcbiAgICBmLmxheWVyID0gZi5sYXllciB8fCBsXHJcbiAgICBjb25zdCBnZW5lcmljID0gbGFiZWwgPT09IHN1YiB8fCAvXihIQVNQIHNpdGUpJC8udGVzdChsYWJlbCkgfHwgR1JPVVBTLnNvbWUoZyA9PiBnLmxhYmVsID09PSBsYWJlbClcclxuICAgIG91dFtrZXldLnB1c2goeyBpZCwgbGFiZWwsIHN1YiwgbWlsZXM6IG1pLCBncmFwaGljOiBmLCBsYXllcjogbCwgbG9uOiBjID8gYy54IDogTmFOLCBsYXQ6IGMgPyBjLnkgOiBOYU4sIHJlY29uOiBpc1JlY29uKGwpLCBnZW5lcmljIH0pXHJcbiAgfVxyXG4gIGNvbnN0IHJ1biA9IGFzeW5jIChsOiBhbnksIHNldHVwOiAocTogYW55KSA9PiBib29sZWFuIHwgdm9pZCwgdGFrZTogKGY6IGFueSkgPT4gdm9pZCkgPT4ge1xyXG4gICAgdHJ5IHtcclxuICAgICAgYXdhaXQgd2l0aGluKGwubG9hZCgpLCBMQVlFUl9NUylcclxuICAgICAgY29uc3QgcSA9IGwuY3JlYXRlUXVlcnkoKSAgIC8vIGNhcnJpZXMgdGhlIGxheWVyJ3MgaW5jaWRlbnQgZmlsdGVyIChkZWZpbml0aW9uRXhwcmVzc2lvbilcclxuICAgICAgcS5vdXRGaWVsZHMgPSBbJyonXTsgcS5yZXR1cm5HZW9tZXRyeSA9IHRydWU7IHEubnVtID0gMTAwXHJcbiAgICAgIGlmIChzZXR1cChxKSA9PT0gZmFsc2UpIHJldHVyblxyXG4gICAgICBjb25zdCByOiBhbnkgPSBhd2FpdCB3aXRoaW4obC5xdWVyeUZlYXR1cmVzKHEpLCBMQVlFUl9NUylcclxuICAgICAgOyhyLmZlYXR1cmVzIHx8IFtdKS5mb3JFYWNoKHRha2UpXHJcbiAgICB9IGNhdGNoIChlKSB7IGlmIChpc1JlY29uKGwpKSByZWNvbkZhaWxlZCA9IHRydWU7IGNvbnNvbGUud2FybignW2luY2lkZW50LXNjb3BlXSBrZXkgcGxhY2VzJywgbC50aXRsZSwgKGUgYXMgYW55KT8ubWVzc2FnZSB8fCBlKSB9XHJcbiAgfVxyXG4gIGNvbnN0IHR5cGVzID0gT2JqZWN0LmtleXMoUkVDT05fVFlQRVMpXHJcbiAgYXdhaXQgUHJvbWlzZS5hbGwoW1xyXG4gICAgLy8gb25lIHF1ZXJ5IHBlciByZWNvbiBsYXllciBmb3IgZXZlcnkga2V5LXBsYWNlIHR5cGVcclxuICAgIC4uLmxheWVycy5maWx0ZXIoaXNSZWNvbikubWFwKGwgPT4gcnVuKGwsIHEgPT4ge1xyXG4gICAgICBpZiAoIWwuZmllbGRzPy5zb21lKChmOiBhbnkpID0+IGYubmFtZSA9PT0gJ29ic2VydmF0aW9uX3R5cGUnKSkgcmV0dXJuIGZhbHNlXHJcbiAgICAgIGNvbnN0IHcgPSBgb2JzZXJ2YXRpb25fdHlwZSBJTiAoJHt0eXBlcy5tYXAodCA9PiBgJyR7dH0nYCkuam9pbignLCcpfSlgXHJcbiAgICAgIGNvbnN0IG93biA9IHEud2hlcmUgJiYgcS53aGVyZSAhPT0gJzE9MSdcclxuICAgICAgcS53aGVyZSA9IG93biA/IGAoJHtxLndoZXJlfSkgQU5EICR7d31gIDogd1xyXG4gICAgICBpZiAoIW93biAmJiBpbmMubGF0ICE9IG51bGwpIHsgcS5nZW9tZXRyeSA9IGhlcmU7IHEuZGlzdGFuY2UgPSBSRUNPTl9ORUFSOyBxLnVuaXRzID0gJ21pbGVzJzsgcS5zcGF0aWFsUmVsYXRpb25zaGlwID0gJ2ludGVyc2VjdHMnIH1cclxuICAgIH0sIGYgPT4ge1xyXG4gICAgICBjb25zdCB0ID0gZi5hdHRyaWJ1dGVzPy5vYnNlcnZhdGlvbl90eXBlXHJcbiAgICAgIGNvbnN0IGcgPSBHUk9VUFMuZmluZCh4ID0+IHgua2V5ID09PSBSRUNPTl9UWVBFU1t0XSlcclxuICAgICAgaWYgKCFnKSByZXR1cm5cclxuICAgICAgYWRkKGcua2V5LCBsLCBmLCBTdHJpbmcoZi5hdHRyaWJ1dGVzPy5kZXNjcmlwdGlvbiB8fCAnJykudHJpbSgpIHx8IGcucmVjb25bdF0sIGcucmVjb25bdF0pXHJcbiAgICB9KSksXHJcbiAgICAvLyBvdGhlciBsYXllcnMgYnkgdGl0bGUgKHRoZSBpbmNpZGVudCdzIEhBU1Agc2l0ZSwgaG9zcGl0YWxzKVxyXG4gICAgLi4uR1JPVVBTLmZpbHRlcihnID0+IGcubWF0Y2gpLmZsYXRNYXAoZyA9PiBsYXllcnMuZmlsdGVyKGwgPT4gIWlzUmVjb24obCkgJiYgZy5tYXRjaC50ZXN0KGwudGl0bGUgfHwgJycpKS5tYXAobCA9PiBydW4obCwgcSA9PiB7XHJcbiAgICAgIGlmIChnLm5lYXIgJiYgaW5jLmxhdCAhPSBudWxsKSB7IHEuZ2VvbWV0cnkgPSBoZXJlOyBxLmRpc3RhbmNlID0gZy5uZWFyOyBxLnVuaXRzID0gJ21pbGVzJzsgcS5zcGF0aWFsUmVsYXRpb25zaGlwID0gJ2ludGVyc2VjdHMnIH1cclxuICAgIH0sIGYgPT4ge1xyXG4gICAgICBsZXQgbGFiZWwgPSBuYW1lT2YobCwgZi5hdHRyaWJ1dGVzKVxyXG4gICAgICBpZiAobGFiZWwudG9Mb3dlckNhc2UoKSA9PT0gU3RyaW5nKGluYy5wcm9qZWN0X2tleSB8fCAnJykudG9Mb3dlckNhc2UoKSkgbGFiZWwgPSBsLnRpdGxlXHJcbiAgICAgIC8vIGEgYmFyZSBudW1iZXIgKHRoZSBIQVNQIGxheWVyJ3MgZGlzcGxheSBmaWVsZCBpcyBpdHMgb2JqZWN0IGlkKSBvciBhIHJhdyBsYXllciBuYW1lIHNheXMgbm90aGluZyB0byBhIGNyZXdcclxuICAgICAgLy8gbWVtYmVyIChBbGV4IDIwMjYtMTEtMDU6IFwiNzMgLyBXUklfSEFTUF9WNSDigJMgSEFTUFwiKTogdXNlIHRoZSBncm91cCdzIG93biB3b3JkcyBmb3IgdGhvc2VcclxuICAgICAgaWYgKC9eXFxkKyQvLnRlc3QobGFiZWwudHJpbSgpKSB8fCAvXy8udGVzdChsYWJlbCkpIGxhYmVsID0gZy5rZXkgPT09ICdzaXRlJyA/ICdIQVNQIHNpdGUnIDogZy5sYWJlbFxyXG4gICAgICBhZGQoZy5rZXksIGwsIGYsIGxhYmVsLCBnLmtleSA9PT0gJ3NpdGUnID8gJ1NpdGUgcGxhbiAoSEFTUCknIDogU3RyaW5nKGwudGl0bGUgfHwgJycpLnJlcGxhY2UoL18vZywgJyAnKSlcclxuICAgIH0pKSlcclxuICBdKVxyXG4gIEdST1VQUy5mb3JFYWNoKGcgPT4ge1xyXG4gICAgb3V0W2cua2V5XSA9IG1lcmdlU2FtZShvdXRbZy5rZXldKVxyXG4gICAgb3V0W2cua2V5XS5zb3J0KChhLCBiKSA9PiAoaXNGaW5pdGUoYS5taWxlcykgPyBhLm1pbGVzIDogMWU5KSAtIChpc0Zpbml0ZShiLm1pbGVzKSA/IGIubWlsZXMgOiAxZTkpKVxyXG4gICAgb3V0W2cua2V5XSA9IG91dFtnLmtleV0uc2xpY2UoMCwgZy5tYXgpXHJcbiAgfSlcclxuICByZXR1cm4geyBncm91cHM6IG91dCwgcmVjb25GYWlsZWQgfVxyXG59XHJcblxyXG5leHBvcnQgY29uc3QgS0VZX1BMQUNFU19DU1MgPSBgXHJcbi53cmkta3AtYnRue2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjZweDtjb2xvcjojZjFmNWY5O2ZvbnQ6aW5oZXJpdDtiYWNrZ3JvdW5kOiMxZjI5MzM7Ym9yZGVyOjFweCBzb2xpZCAjM2U0YzU5O2JvcmRlci1yYWRpdXM6OTk5cHg7cGFkZGluZzo3cHggMTJweDttYXJnaW4tdG9wOjZweDtib3gtc2hhZG93OjAgMnB4IDEwcHggcmdiYSgwLDAsMCwuNDUpO2N1cnNvcjpwb2ludGVyO21pbi1oZWlnaHQ6MzZweH1cclxuLndyaS1rcHtwb3NpdGlvbjpmaXhlZDtpbnNldDowO3otaW5kZXg6MTAwNTU7YmFja2dyb3VuZDpyZ2JhKDAsMCwwLC41KTtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6ZmxleC1lbmQ7anVzdGlmeS1jb250ZW50OmNlbnRlcn1cclxuLndyaS1rcC1jYXJke2JhY2tncm91bmQ6IzFmMjkzMztjb2xvcjojZjFmNWY5O2JvcmRlci1yYWRpdXM6MTZweCAxNnB4IDAgMDt3aWR0aDoxMDAlO21heC13aWR0aDo0ODBweDttYXgtaGVpZ2h0Ojc1dmg7b3ZlcmZsb3c6YXV0bztwYWRkaW5nOjE0cHggMTRweCBjYWxjKDE0cHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSwwcHgpKTtmb250OjE1cHgvMS4zNSAtYXBwbGUtc3lzdGVtLHN5c3RlbS11aSxcIlNlZ29lIFVJXCIsUm9ib3RvLHNhbnMtc2VyaWZ9XHJcbi53cmkta3AtdG9we2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjEwcHg7bWFyZ2luLWJvdHRvbTo2cHh9XHJcbi53cmkta3AtdG9wIGJ7ZmxleDoxO2ZvbnQtc2l6ZToxN3B4fVxyXG4ud3JpLWtwLXh7YmFja2dyb3VuZDojMzIzZjRiO2NvbG9yOiNmZmY7Ym9yZGVyOjA7Ym9yZGVyLXJhZGl1czoxOHB4O3BhZGRpbmc6OXB4IDE2cHg7Zm9udDo3MDAgMTRweCBpbmhlcml0O2N1cnNvcjpwb2ludGVyfVxyXG4ud3JpLWtwLWhke2ZvbnQtc2l6ZToxMnB4O2xldHRlci1zcGFjaW5nOi4wNGVtO3RleHQtdHJhbnNmb3JtOnVwcGVyY2FzZTtvcGFjaXR5Oi42NTttYXJnaW46MTJweCAycHggNHB4fVxyXG4ud3JpLWtwLWl0e2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjEwcHg7d2lkdGg6MTAwJTttaW4taGVpZ2h0OjUycHg7dGV4dC1hbGlnbjpsZWZ0O2JhY2tncm91bmQ6IzI2MzIzZDtib3JkZXI6MDtib3JkZXItcmFkaXVzOjEwcHg7Y29sb3I6I2YxZjVmOTtmb250OmluaGVyaXQ7cGFkZGluZzoxMHB4IDEycHg7bWFyZ2luOjRweCAwO2N1cnNvcjpwb2ludGVyfVxyXG4ud3JpLWtwLWl0IHNwYW57ZmxleDoxO21pbi13aWR0aDowfVxyXG4ud3JpLWtwLWl0IHNtYWxse2Rpc3BsYXk6YmxvY2s7b3BhY2l0eTouNjU7Zm9udC1zaXplOjEycHg7d2hpdGUtc3BhY2U6bm93cmFwO292ZXJmbG93OmhpZGRlbjt0ZXh0LW92ZXJmbG93OmVsbGlwc2lzfVxyXG4ud3JpLWtwLW1pe2ZsZXg6bm9uZTtmb250LXdlaWdodDo3MDA7b3BhY2l0eTouODV9XHJcbi53cmkta3Atbm9uZXtvcGFjaXR5Oi43O2ZvbnQtc2l6ZToxM3B4O3BhZGRpbmc6NnB4IDJweH1cclxuLndyaS1rcC1zcGlue2Rpc3BsYXk6aW5saW5lLWJsb2NrO3dpZHRoOjE2cHg7aGVpZ2h0OjE2cHg7Ym9yZGVyOjNweCBzb2xpZCAjM2U0YzU5O2JvcmRlci10b3AtY29sb3I6I0VDMjMyOTtib3JkZXItcmFkaXVzOjUwJTthbmltYXRpb246d3JpLWtwLXMgLjhzIGxpbmVhciBpbmZpbml0ZTt2ZXJ0aWNhbC1hbGlnbjotM3B4O21hcmdpbi1yaWdodDo4cHh9XHJcbkBrZXlmcmFtZXMgd3JpLWtwLXN7dG97dHJhbnNmb3JtOnJvdGF0ZSgzNjBkZWcpfX1cclxuYFxyXG5cclxuZXhwb3J0IGNvbnN0IEtleVBsYWNlcyA9IChwcm9wczogeyB2aWV3OiBhbnksIGluY2lkZW50OiBJbmNpZGVudCB8IG51bGwgfSkgPT4ge1xyXG4gIGNvbnN0IHsgdmlldywgaW5jaWRlbnQgfSA9IHByb3BzXHJcbiAgY29uc3QgW29wZW4sIHNldE9wZW5dID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXHJcbiAgY29uc3QgW2J1c3ksIHNldEJ1c3ldID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXHJcbiAgY29uc3QgW3BsYWNlcywgc2V0UGxhY2VzXSA9IFJlYWN0LnVzZVN0YXRlPEZvdW5kIHwgbnVsbD4obnVsbClcclxuICBjb25zdCBmb3JSZWYgPSBSZWFjdC51c2VSZWYoJycpXHJcblxyXG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7IHNldFBsYWNlcyhudWxsKTsgZm9yUmVmLmN1cnJlbnQgPSAnJyB9LCBbaW5jaWRlbnQ/LmluY2lkZW50X2lkXSlcclxuXHJcbiAgaWYgKCF2aWV3IHx8ICFpbmNpZGVudCkgcmV0dXJuIG51bGxcclxuXHJcbiAgY29uc3Qgb25PcGVuID0gYXN5bmMgKCkgPT4ge1xyXG4gICAgc2V0T3Blbih0cnVlKVxyXG4gICAgaWYgKHBsYWNlcyAmJiBmb3JSZWYuY3VycmVudCA9PT0gaW5jaWRlbnQuaW5jaWRlbnRfaWQpIHJldHVyblxyXG4gICAgc2V0QnVzeSh0cnVlKVxyXG4gICAgdHJ5IHsgY29uc3QgcCA9IGF3YWl0IGZpbmRQbGFjZXModmlldywgaW5jaWRlbnQpOyBmb3JSZWYuY3VycmVudCA9IHAucmVjb25GYWlsZWQgPyAnJyA6IGluY2lkZW50LmluY2lkZW50X2lkOyBzZXRQbGFjZXMocCkgfSBmaW5hbGx5IHsgc2V0QnVzeShmYWxzZSkgfVxyXG4gIH1cclxuICBjb25zdCBnbyA9IGFzeW5jICh0YXJnZXQ6IGFueSwgZ3JhcGhpYz86IGFueSkgPT4ge1xyXG4gICAgc2V0T3BlbihmYWxzZSlcclxuICAgIHRyeSB7XHJcbiAgICAgIGF3YWl0IHZpZXcuZ29Ubyh7IHRhcmdldCwgc2NhbGU6IDYwMDAgfSlcclxuICAgICAgaWYgKGdyYXBoaWMpIHZpZXcub3BlblBvcHVwID8gdmlldy5vcGVuUG9wdXAoeyBmZWF0dXJlczogW2dyYXBoaWNdLCBsb2NhdGlvbjogY2VudGVyT2YoZ3JhcGhpYy5nZW9tZXRyeSkgfSkgOiB2aWV3LnBvcHVwLm9wZW4oeyBmZWF0dXJlczogW2dyYXBoaWNdIH0pXHJcbiAgICB9IGNhdGNoIChlKSB7fVxyXG4gIH1cclxuICBjb25zdCBmbXQgPSAobTogbnVtYmVyKSA9PiAhaXNGaW5pdGUobSkgPyAnJyA6IG0gPCAwLjEgPyAnYXQgdGhlIGluY2lkZW50JyA6IGAke20gPCAxMCA/IG0udG9GaXhlZCgxKSA6IE1hdGgucm91bmQobSl9IG1pYFxyXG5cclxuICByZXR1cm4gKFxyXG4gICAgPFJlYWN0LkZyYWdtZW50PlxyXG4gICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cIndyaS1rcC1idG5cIiBvbkNsaWNrPXtvbk9wZW59IGFyaWEtaGFzcG9wdXA9XCJkaWFsb2dcIj7wn5ONIEtleSBwbGFjZXM8L2J1dHRvbj5cclxuICAgICAge29wZW5cclxuICAgICAgICA/IFJlYWN0RE9NLmNyZWF0ZVBvcnRhbChcclxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLWtwXCIgb25DbGljaz17ZSA9PiB7IGlmIChlLnRhcmdldCA9PT0gZS5jdXJyZW50VGFyZ2V0KSBzZXRPcGVuKGZhbHNlKSB9fT5cclxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3cmkta3AtY2FyZFwiIHJvbGU9XCJkaWFsb2dcIiBhcmlhLWxhYmVsPVwiS2V5IHBsYWNlc1wiPlxyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLWtwLXRvcFwiPjxiPktleSBwbGFjZXMgwrcge2luY2lkZW50LnByb2plY3Rfa2V5fTwvYj48YnV0dG9uIGNsYXNzTmFtZT1cIndyaS1rcC14XCIgb25DbGljaz17KCkgPT4gc2V0T3BlbihmYWxzZSl9PkNsb3NlPC9idXR0b24+PC9kaXY+XHJcbiAgICAgICAgICAgICAgey8qIEFsZXggMjAyNi0xMS0wNTogXCJ0aGUgbGlzdCBkb2Vzbid0IHNheSB3aGF0IHRoYXQncyBtZWFzdXJlZCBmcm9tXCI7IGEgaG9zcGl0YWwncyBIQVNQIGZpZ3VyZSBpcyBieSByb2FkICovfVxyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLWtwLW5vbmVcIiBzdHlsZT17eyBwYWRkaW5nOiAnMCAycHggNHB4JyB9fT5EaXN0YW5jZXMgYXJlIHN0cmFpZ2h0LWxpbmUgZnJvbSB0aGUgaW5jaWRlbnQgbG9jYXRpb24sIG5vdCBkcml2aW5nIGRpc3RhbmNlLjwvZGl2PlxyXG4gICAgICAgICAgICAgIHtpbmNpZGVudC5sYXQgIT0gbnVsbFxyXG4gICAgICAgICAgICAgICAgPyA8YnV0dG9uIGNsYXNzTmFtZT1cIndyaS1rcC1pdFwiIG9uQ2xpY2s9eygpID0+IGdvKG5ldyBQb2ludCh7IHg6IGluY2lkZW50LmxvbiwgeTogaW5jaWRlbnQubGF0LCBzcGF0aWFsUmVmZXJlbmNlOiB7IHdraWQ6IDQzMjYgfSB9KSl9PlxyXG4gICAgICAgICAgICAgICAgICAgIDxzcGFuPkluY2lkZW50IGxvY2F0aW9uPHNtYWxsPntpbmNpZGVudC5pbmNpZGVudF9uYW1lIHx8IGluY2lkZW50LnByb2plY3Rfa2V5fTwvc21hbGw+PC9zcGFuPjwvYnV0dG9uPlxyXG4gICAgICAgICAgICAgICAgOiBudWxsfVxyXG4gICAgICAgICAgICAgIHtidXN5ID8gPGRpdiBjbGFzc05hbWU9XCJ3cmkta3Atbm9uZVwiPjxzcGFuIGNsYXNzTmFtZT1cIndyaS1rcC1zcGluXCIgLz5GaW5kaW5nIHBsYWNlcyBuZWFyIHRoZSBpbmNpZGVudOKApjwvZGl2PiA6IG51bGx9XHJcbiAgICAgICAgICAgICAgeyFidXN5ICYmIHBsYWNlc1xyXG4gICAgICAgICAgICAgICAgPyBHUk9VUFMubWFwKGcgPT4ge1xyXG4gICAgICAgICAgICAgICAgICBjb25zdCByb3dzID0gcGxhY2VzLmdyb3Vwc1tnLmtleV0gfHwgW11cclxuICAgICAgICAgICAgICAgICAgaWYgKCFyb3dzLmxlbmd0aCAmJiAhZy5lbXB0eSkgcmV0dXJuIG51bGxcclxuICAgICAgICAgICAgICAgICAgY29uc3QgZW1wdHkgPSBwbGFjZXMucmVjb25GYWlsZWQgJiYgZy5yZWNvbiA/IGBDb3VsZG4ndCByZWFjaCB0aGUgUmVjb24gcG9pbnRzIChzbG93IHNpZ25hbD8pLiBDbG9zZSBhbmQgdGFwIEtleSBwbGFjZXMgYWdhaW4uYCA6IGcuZW1wdHlcclxuICAgICAgICAgICAgICAgICAgcmV0dXJuIChcclxuICAgICAgICAgICAgICAgICAgICA8UmVhY3QuRnJhZ21lbnQga2V5PXtnLmtleX0+XHJcbiAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIndyaS1rcC1oZFwiPntnLmxhYmVsfTwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgICAge3Jvd3MubGVuZ3RoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgID8gcm93cy5tYXAocCA9PiAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBrZXk9e3AuaWR9IGNsYXNzTmFtZT1cIndyaS1rcC1pdFwiIG9uQ2xpY2s9eygpID0+IGdvKHAuZ3JhcGhpYy5nZW9tZXRyeSwgcC5ncmFwaGljKX0+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3Bhbj57cC5sYWJlbH08c21hbGw+e3Auc3VifTwvc21hbGw+PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGIgY2xhc3NOYW1lPVwid3JpLWtwLW1pXCI+e2ZtdChwLm1pbGVzKX08L2I+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+KSlcclxuICAgICAgICAgICAgICAgICAgICAgICAgOiA8ZGl2IGNsYXNzTmFtZT1cIndyaS1rcC1ub25lXCI+e2VtcHR5fTwvZGl2Pn1cclxuICAgICAgICAgICAgICAgICAgICA8L1JlYWN0LkZyYWdtZW50PilcclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgICAgICA6IG51bGx9XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgPC9kaXY+LCBkb2N1bWVudC5ib2R5KVxyXG4gICAgICAgIDogbnVsbH1cclxuICAgIDwvUmVhY3QuRnJhZ21lbnQ+XHJcbiAgKVxyXG59XHJcbiIsIi8qKlxyXG4gKiBSZXNvdXJjZSBiYXIgKDIwMjYtMTEtMTQsIENvZHkpOiBhIHN0cmlwIGFjcm9zcyB0aGUgdG9wIG9mIHRoZSBtYXAsIGxpa2UgdGhlIFJNIGRhc2hib2FyZCdzIHRvdGFscyBzdHJpcCwgd2l0aFxyXG4gKiB3aGF0IGlzIG9uIHNpdGUgZm9yIHRoZSBpbmNpZGVudC4gVGFwIGEgdGlsZSBmb3IgaXRzIHVuaXRzOyB0YXAgYSB1bml0IGFuZCB0aGUgbWFwIGZsaWVzIHRvIHdoZXJlIGl0IGlzLlxyXG4gKiBSZXNwb25zZSB2aWV3ZXJzOiBjb25maWcucmVzb3VyY2VCYXIuXHJcbiAqXHJcbiAqIE5vdGhpbmcgbmV3IGlzIHB1Ymxpc2hlZC4gSXQgcmVhZHMgbGF5ZXJzIGFscmVhZHkgaW4gdGhlIHZpZXdlcidzIG1hcCwgZm91bmQgYnkgdGl0bGUgKG5vIFVSTHMgaGVyZSwgdGhlXHJcbiAqIHN1YmxheWVyIGlkcyBkaWZmZXIgYmV0d2VlbiB0aGUgZmllbGQgdmlldyBhbmQgdGhlIGNsaWVudCBib2FyZCB2aWV3cyk6XHJcbiAqICAgLSBcIkluY2lkZW50IFJlc291cmNlc1wiOiBSTSdzIFJldmlld2VkIFJlc291cmNlcywgbWlycm9yZWQgZXZlcnkgMyBtaW4gYnkgdGhlIE9wcyBDT1AgcHVibGlzaGVyLlxyXG4gKiAgIC0gd2hlcmUgYSB1bml0IGlzLCBmaXJzdCBoaXQgd2lucyAodGhlIG1pcnJvcmVkIHJvd3MgbW9zdGx5IGNhcnJ5IG5vIHBvaW50IG9mIHRoZWlyIG93bik6XHJcbiAqICAgICAgIDEuIHRoZSB1bml0J3Mgb3duIHBvaW50IChSTSBnYXZlIGl0IGEgTG9jYXRpb24gUmVmZXJlbmNlKTtcclxuICogICAgICAgMi4gdGhlIFJlY29uIHBvaW50IFJNIHBsYWNlZCBpdCBvbiAoXCJSZWNvbiBSZXNvdXJjZXNcIiB0YWJsZSAtPiBpdHMgcGFyZW50IFJlY29uIHBvaW50KTtcclxuICogICAgICAgMy4gaXRzIHRhc2sgZm9yY2UncyB3b3JrIGFzc2lnbm1lbnQgKFwiV29yayBBc3NpZ25tZW50c1wiLCBzYW1lIHRmX3VuaXRfaWQpO1xyXG4gKiAgICAgICA0LiBub25lOiB0aGUgcm93IGlzIGxpc3RlZCBidXQgc2F5cyBpdCBpc24ndCBwbGFjZWQgb24gdGhlIG1hcCB5ZXQuXHJcbiAqICAgLSBcIlBlcnMuIEluXCI6IGhlYWRjb3VudF90b3RhbCBmcm9tIHRoZSBJbmNpZGVudF9TdGF0dXMgdGFibGUgYmVzaWRlIHRoZSByZXNvdXJjZXMgbGF5ZXIgKGEgbnVtYmVyIG9ubHk7IHRoZVxyXG4gKiAgICAgcm9zdGVyIHdpdGggbmFtZXMgYW5kIHBob25lcyBzdGF5cyBpbiBSTSkuIFRoZSB0aWxlIGlzIGxlZnQgb3V0IHdoZW4gdGhlIHZpZXcgaGFzIG5vIHN1Y2ggdGFibGUuXHJcbiAqL1xyXG5pbXBvcnQgeyBSZWFjdCwgUmVhY3RET00gfSBmcm9tICdqaW11LWNvcmUnXHJcbmltcG9ydCBlc3JpUmVxdWVzdCBmcm9tICdlc3JpL3JlcXVlc3QnXHJcbmltcG9ydCB0eXBlIHsgSW5jaWRlbnQgfSBmcm9tICcuL3dpZGdldCdcclxuaW1wb3J0IHsgS0VZX1BMQUNFU19DU1MgfSBmcm9tICcuL2tleS1wbGFjZXMnXHJcbmltcG9ydCB7IFRJTEVTLCB0b1VuaXQsIHRpbGVWYWx1ZSwgdGlsZVVuaXRzLCBmbXROdW0sIHR5cGUgVGlsZSwgdHlwZSBVbml0IH0gZnJvbSAnLi9yZXNvdXJjZS10b3RhbHMnXHJcblxyXG5jb25zdCBUQUcgPSAnW2luY2lkZW50LXNjb3BlXSByZXNvdXJjZSBiYXInXHJcbmNvbnN0IFJFRlJFU0hfTVMgPSAxODAwMDAgICAvLyB0aGUgQ09QIHB1Ymxpc2hlciByZWJ1aWxkcyB0aGUgbGF5ZXIgZXZlcnkgMyBtaW51dGVzXHJcbmNvbnN0IExBWUVSX01TID0gMTUwMDBcclxuY29uc3QgQkFSX0ggPSA0NlxyXG5jb25zdCB3aXRoaW4gPSA8VCw+KHA6IFByb21pc2U8VD4sIG1zOiBudW1iZXIpOiBQcm9taXNlPFQ+ID0+IFByb21pc2UucmFjZShbcCwgbmV3IFByb21pc2U8VD4oKF8sIHJlaikgPT4gc2V0VGltZW91dCgoKSA9PiByZWoobmV3IEVycm9yKCd0aW1lZCBvdXQnKSksIG1zKSldKVxyXG5jb25zdCBzcSA9IChzOiBhbnkpID0+IFN0cmluZyhzID09IG51bGwgPyAnJyA6IHMpLnJlcGxhY2UoLycvZywgXCInJ1wiKVxyXG5jb25zdCBnaWQgPSAodjogYW55KSA9PiBTdHJpbmcodiB8fCAnJykucmVwbGFjZSgvW3t9XS9nLCAnJykudG9Mb3dlckNhc2UoKVxyXG5jb25zdCBoYXNQb2ludCA9IChnOiBhbnkpID0+ICEhZyAmJiAoZy50eXBlICE9PSAncG9pbnQnIHx8IChpc0Zpbml0ZShnLngpICYmIGlzRmluaXRlKGcueSkpKVxyXG5jb25zdCBjZW50ZXJPZiA9IChnOiBhbnkpID0+IGcgPyAoZy50eXBlID09PSAncG9pbnQnID8gZyA6IChnLmNlbnRyb2lkIHx8IGcuZXh0ZW50Py5jZW50ZXIgfHwgbnVsbCkpIDogbnVsbFxyXG5cclxuaW50ZXJmYWNlIFdoZXJlIHsgbGFiZWw6IHN0cmluZywgdGFyZ2V0OiBhbnksIGdyYXBoaWM6IGFueSB9XHJcbmludGVyZmFjZSBMb2FkZWQgeyB1bml0czogVW5pdFtdLCB3aGVyZTogeyBbdW5pdEtleTogc3RyaW5nXTogV2hlcmUgfSwgaGVhZGNvdW50OiBudW1iZXIgfCBudWxsLCBhdDogbnVtYmVyIH1cclxuXHJcbmNvbnN0IGFsbEZlYXR1cmVMYXllcnMgPSAodmlldzogYW55KTogYW55W10gPT4ge1xyXG4gIGNvbnN0IG0gPSB2aWV3Lm1hcFxyXG4gIGNvbnN0IGxzID0gKG0uYWxsTGF5ZXJzPy50b0FycmF5KCkgfHwgW10pLmNvbmNhdChtLmFsbFRhYmxlcz8udG9BcnJheSgpIHx8IFtdKVxyXG4gIHJldHVybiBscy5maWx0ZXIoKGw6IGFueSkgPT4gbCAmJiBsLnR5cGUgPT09ICdmZWF0dXJlJyAmJiB0eXBlb2YgbC5jcmVhdGVRdWVyeSA9PT0gJ2Z1bmN0aW9uJylcclxufVxyXG5jb25zdCBieVRpdGxlID0gKHZpZXc6IGFueSwgcmU6IFJlZ0V4cCk6IGFueVtdID0+IGFsbEZlYXR1cmVMYXllcnModmlldykuZmlsdGVyKGwgPT4gcmUudGVzdChsLnRpdGxlIHx8ICcnKSlcclxuY29uc3QgaGFzRmllbGQgPSAobDogYW55LCBuYW1lOiBzdHJpbmcpID0+ICEhbC5maWVsZHM/LnNvbWUoKGY6IGFueSkgPT4gZi5uYW1lID09PSBuYW1lKVxyXG5cclxuLyoqIGV2ZXJ5IHJvdyBvZiBhIGxheWVyIGZvciBhIHdoZXJlIGNsYXVzZSAocGFnZXMgcGFzdCB0aGUgc2VydmljZSdzIHJlY29yZCBsaW1pdCkgKi9cclxuYXN5bmMgZnVuY3Rpb24gcm93cyAobDogYW55LCB3aGVyZTogc3RyaW5nLCBnZW9tZXRyeTogYm9vbGVhbik6IFByb21pc2U8YW55W10+IHtcclxuICBhd2FpdCB3aXRoaW4obC5sb2FkKCksIExBWUVSX01TKVxyXG4gIGNvbnN0IG91dDogYW55W10gPSBbXVxyXG4gIGZvciAobGV0IHN0YXJ0ID0gMDsgb3V0Lmxlbmd0aCA8IDUwMDA7KSB7XHJcbiAgICBjb25zdCBxID0gbC5jcmVhdGVRdWVyeSgpXHJcbiAgICBxLndoZXJlID0gd2hlcmU7IHEub3V0RmllbGRzID0gWycqJ107IHEucmV0dXJuR2VvbWV0cnkgPSBnZW9tZXRyeVxyXG4gICAgcS5vcmRlckJ5RmllbGRzID0gW2wub2JqZWN0SWRGaWVsZF07IHEuc3RhcnQgPSBzdGFydDsgcS5udW0gPSAxMDAwXHJcbiAgICBjb25zdCByOiBhbnkgPSBhd2FpdCB3aXRoaW4obC5xdWVyeUZlYXR1cmVzKHEpLCBMQVlFUl9NUylcclxuICAgIGNvbnN0IGZzID0gci5mZWF0dXJlcyB8fCBbXVxyXG4gICAgZnMuZm9yRWFjaCgoZjogYW55KSA9PiB7IGYubGF5ZXIgPSBmLmxheWVyIHx8IGwgfSlcclxuICAgIG91dC5wdXNoKC4uLmZzKVxyXG4gICAgaWYgKCFyLmV4Y2VlZGVkVHJhbnNmZXJMaW1pdCB8fCAhZnMubGVuZ3RoKSBicmVha1xyXG4gICAgc3RhcnQgKz0gZnMubGVuZ3RoXHJcbiAgfVxyXG4gIHJldHVybiBvdXRcclxufVxyXG5cclxuLyoqIHRoZSBpbmNpZGVudCdzIHJvd3M6IGJ5IGl0cyBrZXkgd2hlcmUgdGhlIGxheWVyIGhhcyBwcm9qZWN0X25hbWUgKG5ldmVyIGEgc3RhbGUgZmlsdGVyIGZyb20gdGhlIGxhc3QgaW5jaWRlbnQpICovXHJcbmNvbnN0IGluY2lkZW50V2hlcmUgPSAobDogYW55LCBpbmM6IEluY2lkZW50LCBleHRyYSA9ICcnKTogc3RyaW5nID0+IHtcclxuICBjb25zdCBvd24gPSBoYXNGaWVsZChsLCAncHJvamVjdF9uYW1lJykgPyBgcHJvamVjdF9uYW1lID0gJyR7c3EoaW5jLnByb2plY3Rfa2V5KX0nYCA6IChsLmRlZmluaXRpb25FeHByZXNzaW9uIHx8ICcxPTEnKVxyXG4gIHJldHVybiBleHRyYSA/IGAoJHtvd259KSBBTkQgJHtleHRyYX1gIDogb3duXHJcbn1cclxuXHJcbi8qKiBoZWFkY291bnRfdG90YWwgZnJvbSB0aGUgbmV3ZXN0IEluY2lkZW50X1N0YXR1cyByb3csIG9yIG51bGwgd2hlbiB0aGUgdmlldyBkb2Vzbid0IGNhcnJ5IHRoYXQgdGFibGUgKi9cclxuYXN5bmMgZnVuY3Rpb24gaGVhZGNvdW50IChyZXNMYXllcjogYW55LCBpbmM6IEluY2lkZW50KTogUHJvbWlzZTxudW1iZXIgfCBudWxsPiB7XHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IHJvb3QgPSBTdHJpbmcocmVzTGF5ZXIudXJsIHx8ICcnKS5yZXBsYWNlKC9cXC9cXGQrXFwvPyQvLCAnJylcclxuICAgIGlmICghcm9vdCkgcmV0dXJuIG51bGxcclxuICAgIGNvbnN0IHN2YzogYW55ID0gKGF3YWl0IHdpdGhpbihlc3JpUmVxdWVzdChyb290LCB7IHF1ZXJ5OiB7IGY6ICdqc29uJyB9LCByZXNwb25zZVR5cGU6ICdqc29uJyB9KSwgTEFZRVJfTVMpKS5kYXRhXHJcbiAgICBjb25zdCB0ID0gKHN2Yy50YWJsZXMgfHwgW10pLmNvbmNhdChzdmMubGF5ZXJzIHx8IFtdKS5maW5kKCh4OiBhbnkpID0+IC9eaW5jaWRlbnRfc3RhdHVzJC9pLnRlc3QoeC5uYW1lIHx8ICcnKSlcclxuICAgIGlmICghdCkgcmV0dXJuIG51bGxcclxuICAgIGNvbnN0IHI6IGFueSA9IChhd2FpdCB3aXRoaW4oZXNyaVJlcXVlc3QoYCR7cm9vdH0vJHt0LmlkfS9xdWVyeWAsIHtcclxuICAgICAgcXVlcnk6IHsgZjogJ2pzb24nLCB3aGVyZTogYHByb2plY3RfbmFtZSA9ICcke3NxKGluYy5wcm9qZWN0X2tleSl9J2AsIG91dEZpZWxkczogJ2hlYWRjb3VudF90b3RhbCxhc19vZicsIG9yZGVyQnlGaWVsZHM6ICdhc19vZiBERVNDJywgcmVzdWx0UmVjb3JkQ291bnQ6IDEsIHJldHVybkdlb21ldHJ5OiBmYWxzZSB9LFxyXG4gICAgICByZXNwb25zZVR5cGU6ICdqc29uJ1xyXG4gICAgfSksIExBWUVSX01TKSkuZGF0YVxyXG4gICAgY29uc3QgbiA9IHIuZmVhdHVyZXM/LlswXT8uYXR0cmlidXRlcz8uaGVhZGNvdW50X3RvdGFsXHJcbiAgICByZXR1cm4gbiA9PSBudWxsID8gbnVsbCA6IE51bWJlcihuKVxyXG4gIH0gY2F0Y2ggKGUpIHsgY29uc29sZS53YXJuKFRBRywgJ2hlYWRjb3VudCcsIChlIGFzIGFueSk/Lm1lc3NhZ2UgfHwgZSk7IHJldHVybiBudWxsIH1cclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gbG9hZCAodmlldzogYW55LCBpbmM6IEluY2lkZW50LCByZXNMYXllcjogYW55KTogUHJvbWlzZTxMb2FkZWQ+IHtcclxuICBjb25zdCBmZWF0cyA9IGF3YWl0IHJvd3MocmVzTGF5ZXIsIGluY2lkZW50V2hlcmUocmVzTGF5ZXIsIGluYywgXCIocmV2aWV3X3N0YXR1cyBJUyBOVUxMIE9SIHJldmlld19zdGF0dXMgPD4gJ1BlbmRpbmcnKVwiKSwgdHJ1ZSlcclxuICBjb25zdCB1bml0czogVW5pdFtdID0gW11cclxuICBjb25zdCBvd246IHsgW2s6IHN0cmluZ106IGFueSB9ID0ge31cclxuICBmZWF0cy5mb3JFYWNoKChmOiBhbnkpID0+IHtcclxuICAgIGNvbnN0IGtleSA9IFN0cmluZyhmLmF0dHJpYnV0ZXM/LltyZXNMYXllci5vYmplY3RJZEZpZWxkXSlcclxuICAgIGNvbnN0IHUgPSB0b1VuaXQoZi5hdHRyaWJ1dGVzLCBrZXkpXHJcbiAgICBpZiAoIXUpIHJldHVyblxyXG4gICAgdW5pdHMucHVzaCh1KVxyXG4gICAgb3duW2tleV0gPSBmXHJcbiAgfSlcclxuICBjb25zdCB3aGVyZTogeyBbazogc3RyaW5nXTogV2hlcmUgfSA9IHt9XHJcbiAgdW5pdHMuZm9yRWFjaCh1ID0+IHtcclxuICAgIGNvbnN0IGYgPSBvd25bdS5rZXldXHJcbiAgICBpZiAoaGFzUG9pbnQoZi5nZW9tZXRyeSkpIHdoZXJlW3Uua2V5XSA9IHsgbGFiZWw6ICdvbiB0aGUgbWFwJywgdGFyZ2V0OiBmLmdlb21ldHJ5LCBncmFwaGljOiBmIH1cclxuICB9KVxyXG4gIGNvbnN0IG5lZWQgPSAoKSA9PiB1bml0cy5maWx0ZXIodSA9PiAhd2hlcmVbdS5rZXldKVxyXG4gIC8vIHRoZSB0aHJlZSBsb29rdXBzIG5ldmVyIGZhaWwgdGhlIGJhcjogYSB1bml0IHRoZXkgY2FuJ3QgcGxhY2UganVzdCBzYXlzIHNvXHJcbiAgY29uc3QgW2hjXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIGhlYWRjb3VudChyZXNMYXllciwgaW5jKSxcclxuICAgIChhc3luYyAoKSA9PiB7XHJcbiAgICAgIC8vIDIuIHRoZSBSZWNvbiBwb2ludCBSTSBwbGFjZWQgaXQgb246IHRoZSBwdWJsaXNoZXIncyBwb2ludGVyIGZyb20gUk0ncyBMb2NhdGlvbiB0ZXh0LCBlbHNlIHRoZVxyXG4gICAgICAvLyAgICBSZWNvbiBSZXNvdXJjZXMgbGluayByb3cgKGEgbWFwIG1heSBob2xkIG5vIHN1Y2ggdGFibGU7IHRoZSBwb2ludGVyIHN0aWxsIHdvcmtzKVxyXG4gICAgICB0cnkge1xyXG4gICAgICAgIGlmICghbmVlZCgpLmxlbmd0aCkgcmV0dXJuXHJcbiAgICAgICAgY29uc3QgdGFibGVzID0gYnlUaXRsZSh2aWV3LCAvcmVjb25bIF9dcmVzb3VyY2VzL2kpXHJcbiAgICAgICAgY29uc3QgcmVjb25zID0gYWxsRmVhdHVyZUxheWVycyh2aWV3KS5maWx0ZXIobCA9PiAhbC5pc1RhYmxlICYmIC9yZWNvbi9pLnRlc3QobC50aXRsZSB8fCAnJykpXHJcbiAgICAgICAgaWYgKCFyZWNvbnMubGVuZ3RoKSByZXR1cm5cclxuICAgICAgICBjb25zdCBwYXJlbnRPZjogeyBbcmVzb3VyY2VJZDogc3RyaW5nXTogc3RyaW5nIH0gPSB7fVxyXG4gICAgICAgIGZvciAoY29uc3QgdCBvZiB0YWJsZXMpIHtcclxuICAgICAgICAgIGF3YWl0IHdpdGhpbih0LmxvYWQoKSwgTEFZRVJfTVMpXHJcbiAgICAgICAgICBpZiAoIWhhc0ZpZWxkKHQsICdyZXNvdXJjZV9pZCcpIHx8ICFoYXNGaWVsZCh0LCAncGFyZW50Z2xvYmFsaWQnKSkgY29udGludWVcclxuICAgICAgICAgIGNvbnN0IHcgPSBoYXNGaWVsZCh0LCAnaW5jaWRlbnRfaWQnKSA/IGBpbmNpZGVudF9pZCBJTiAoJyR7c3EoaW5jLmluY2lkZW50X2lkKX0nLCcke3NxKGluYy5wcm9qZWN0X2tleSl9JylgIDogJzE9MSdcclxuICAgICAgICAgIDsoYXdhaXQgcm93cyh0LCB3LCBmYWxzZSkpLmZvckVhY2goKHI6IGFueSkgPT4geyAgIC8vIG9sZGVzdCBmaXJzdDogdGhlIG5ld2VzdCBwbGFjZW1lbnQgd2luc1xyXG4gICAgICAgICAgICBpZiAoci5hdHRyaWJ1dGVzPy5yZXNvdXJjZV9pZCkgcGFyZW50T2ZbU3RyaW5nKHIuYXR0cmlidXRlcy5yZXNvdXJjZV9pZCldID0gZ2lkKHIuYXR0cmlidXRlcy5wYXJlbnRnbG9iYWxpZClcclxuICAgICAgICAgIH0pXHJcbiAgICAgICAgfVxyXG4gICAgICAgIGNvbnN0IHBhcmVudCA9ICh1OiBVbml0KSA9PiB1LnJlY29uR2lkIHx8IHBhcmVudE9mW3UucmVzb3VyY2VJZF1cclxuICAgICAgICBjb25zdCB3YW50ZWQgPSBuZXcgU2V0KG5lZWQoKS5tYXAocGFyZW50KS5maWx0ZXIoQm9vbGVhbikpXHJcbiAgICAgICAgaWYgKCF3YW50ZWQuc2l6ZSkgcmV0dXJuXHJcbiAgICAgICAgY29uc3QgcG9pbnRzOiB7IFtnOiBzdHJpbmddOiBhbnkgfSA9IHt9XHJcbiAgICAgICAgZm9yIChjb25zdCBsIG9mIHJlY29ucykge1xyXG4gICAgICAgICAgYXdhaXQgd2l0aGluKGwubG9hZCgpLCBMQVlFUl9NUylcclxuICAgICAgICAgIGlmICghaGFzRmllbGQobCwgJ29ic2VydmF0aW9uX3R5cGUnKSkgY29udGludWVcclxuICAgICAgICAgIGNvbnN0IGdmID0gbC5nbG9iYWxJZEZpZWxkIHx8IGwuZmllbGRzPy5maW5kKChmOiBhbnkpID0+IGYudHlwZSA9PT0gJ2dsb2JhbC1pZCcpPy5uYW1lXHJcbiAgICAgICAgICBpZiAoIWdmKSBjb250aW51ZVxyXG4gICAgICAgICAgOyhhd2FpdCByb3dzKGwsIGluY2lkZW50V2hlcmUobCwgaW5jKSwgdHJ1ZSkpLmZvckVhY2goKHA6IGFueSkgPT4geyBpZiAoaGFzUG9pbnQocC5nZW9tZXRyeSkpIHBvaW50c1tnaWQocC5hdHRyaWJ1dGVzPy5bZ2ZdKV0gPSBwIH0pXHJcbiAgICAgICAgfVxyXG4gICAgICAgIG5lZWQoKS5mb3JFYWNoKHUgPT4ge1xyXG4gICAgICAgICAgY29uc3QgcCA9IHBvaW50c1twYXJlbnQodSldXHJcbiAgICAgICAgICBpZiAoIXApIHJldHVyblxyXG4gICAgICAgICAgY29uc3QgYSA9IHAuYXR0cmlidXRlcyB8fCB7fVxyXG4gICAgICAgICAgY29uc3QgbmFtZSA9IFN0cmluZyhhLmRlc2NyaXB0aW9uIHx8ICcnKS5zcGxpdCgnXFxuJylbMF0udHJpbSgpIHx8IFN0cmluZyhhLm9ic2VydmF0aW9uX3R5cGUgfHwgJ3JlY29uIHBvaW50JykucmVwbGFjZSgvXy9nLCAnICcpXHJcbiAgICAgICAgICB3aGVyZVt1LmtleV0gPSB7IGxhYmVsOiBgYXQgJHtuYW1lfWAsIHRhcmdldDogcC5nZW9tZXRyeSwgZ3JhcGhpYzogcCB9XHJcbiAgICAgICAgfSlcclxuICAgICAgfSBjYXRjaCAoZSkgeyBjb25zb2xlLndhcm4oVEFHLCAncmVjb24gcGxhY2VtZW50JywgKGUgYXMgYW55KT8ubWVzc2FnZSB8fCBlKSB9XHJcbiAgICB9KSgpXHJcbiAgXSlcclxuICAvLyAzLiBpdHMgdGFzayBmb3JjZSdzIHdvcmsgYXNzaWdubWVudCAoaW4gcHJvZ3Jlc3MgYmVmb3JlIHBsYW5uZWQgYmVmb3JlIGRvbmUpXHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IGxlZnQgPSBuZWVkKCkuZmlsdGVyKHUgPT4gdS50ZilcclxuICAgIGNvbnN0IHdhcyA9IGxlZnQubGVuZ3RoID8gYnlUaXRsZSh2aWV3LCAvd29ya1sgX11hc3NpZ25tZW50cy9pKS5maWx0ZXIobCA9PiAhL3JlY29uL2kudGVzdChsLnRpdGxlIHx8ICcnKSkgOiBbXVxyXG4gICAgY29uc3QgcmFuayA9IChzOiBhbnkpID0+ICh7IGluX3Byb2dyZXNzOiAwLCBwbGFubmVkOiAxIH0gYXMgYW55KVtTdHJpbmcocyB8fCAnJykudG9Mb3dlckNhc2UoKV0gPz8gMlxyXG4gICAgY29uc3QgYmVzdDogeyBbdGY6IHN0cmluZ106IGFueSB9ID0ge31cclxuICAgIGZvciAoY29uc3QgbCBvZiB3YXMpIHtcclxuICAgICAgYXdhaXQgd2l0aGluKGwubG9hZCgpLCBMQVlFUl9NUylcclxuICAgICAgaWYgKCFoYXNGaWVsZChsLCAndGZfdW5pdF9pZCcpKSBjb250aW51ZVxyXG4gICAgICA7KGF3YWl0IHJvd3MobCwgaW5jaWRlbnRXaGVyZShsLCBpbmMpLCB0cnVlKSkuZm9yRWFjaCgodzogYW55KSA9PiB7XHJcbiAgICAgICAgY29uc3QgdGYgPSBTdHJpbmcody5hdHRyaWJ1dGVzPy50Zl91bml0X2lkIHx8ICcnKVxyXG4gICAgICAgIGlmICghdGYgfHwgIWhhc1BvaW50KHcuZ2VvbWV0cnkpKSByZXR1cm5cclxuICAgICAgICBpZiAoIWJlc3RbdGZdIHx8IHJhbmsody5hdHRyaWJ1dGVzLndhX3N0YXR1cykgPCByYW5rKGJlc3RbdGZdLmF0dHJpYnV0ZXMud2Ffc3RhdHVzKSkgYmVzdFt0Zl0gPSB3XHJcbiAgICAgIH0pXHJcbiAgICB9XHJcbiAgICBsZWZ0LmZvckVhY2godSA9PiB7XHJcbiAgICAgIGNvbnN0IHcgPSBiZXN0W3UudGZdXHJcbiAgICAgIGlmICghdykgcmV0dXJuXHJcbiAgICAgIGNvbnN0IGEgPSB3LmF0dHJpYnV0ZXMgfHwge31cclxuICAgICAgd2hlcmVbdS5rZXldID0geyBsYWJlbDogYHdpdGggJHt1LmRpdmlzaW9uIHx8IHUuYnJhbmNoIHx8ICdpdHMgdGFzayBmb3JjZSd9OiAke2EubG9jYXRpb25fbmFtZSB8fCBhLnRpdGxlIHx8ICd3b3JrIGFzc2lnbm1lbnQnfWAsIHRhcmdldDogdy5nZW9tZXRyeSwgZ3JhcGhpYzogdyB9XHJcbiAgICB9KVxyXG4gIH0gY2F0Y2ggKGUpIHsgY29uc29sZS53YXJuKFRBRywgJ3dvcmsgYXNzaWdubWVudHMnLCAoZSBhcyBhbnkpPy5tZXNzYWdlIHx8IGUpIH1cclxuICByZXR1cm4geyB1bml0cywgd2hlcmUsIGhlYWRjb3VudDogaGMsIGF0OiBEYXRlLm5vdygpIH1cclxufVxyXG5cclxuZXhwb3J0IGNvbnN0IFJFU09VUkNFX0JBUl9DU1MgPSBgXHJcbi53cmktcmItb24+LndyaS1yYi11bmRlcnttYXJnaW4tdG9wOiR7QkFSX0h9cHghaW1wb3J0YW50O2hlaWdodDpjYWxjKDEwMCUgLSAke0JBUl9IfXB4KSFpbXBvcnRhbnR9XHJcbi53cmktcmJ7cG9zaXRpb246YWJzb2x1dGU7dG9wOjA7bGVmdDowO3JpZ2h0OjA7ei1pbmRleDoyO2hlaWdodDoke0JBUl9IfXB4O2JveC1zaXppbmc6Ym9yZGVyLWJveDtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6c3RyZXRjaDtnYXA6NHB4O3BhZGRpbmc6NHB4IDZweDtiYWNrZ3JvdW5kOiMxZjI5MzM7Ym9yZGVyLWJvdHRvbToxcHggc29saWQgIzNlNGM1OTtib3gtc2hhZG93OjAgMnB4IDhweCByZ2JhKDAsMCwwLC4zNSk7b3ZlcmZsb3cteDphdXRvO292ZXJmbG93LXk6aGlkZGVuO3Njcm9sbGJhci13aWR0aDpub25lO2ZvbnQ6NjAwIDEzcHgvMS4xIC1hcHBsZS1zeXN0ZW0sc3lzdGVtLXVpLFwiU2Vnb2UgVUlcIixSb2JvdG8sc2Fucy1zZXJpZjtjb2xvcjojZjFmNWY5fVxyXG4ud3JpLXJiOjotd2Via2l0LXNjcm9sbGJhcntkaXNwbGF5Om5vbmV9XHJcbi53cmktcmItdHtmbGV4OjEgMCBhdXRvO21pbi13aWR0aDo3NHB4O2Rpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpjZW50ZXI7Z2FwOjJweDtiYWNrZ3JvdW5kOiMyNjMyM2Q7Ym9yZGVyOjFweCBzb2xpZCAjM2U0YzU5O2JvcmRlci1yYWRpdXM6OHB4O2NvbG9yOiNmMWY1Zjk7Zm9udDppbmhlcml0O3BhZGRpbmc6MnB4IDEwcHg7Y3Vyc29yOnBvaW50ZXJ9XHJcbi53cmktcmItdDpob3Zlcjpub3QoOmRpc2FibGVkKSwud3JpLXJiLXQ6Zm9jdXMtdmlzaWJsZXtiYWNrZ3JvdW5kOiMzMjNmNGI7Ym9yZGVyLWNvbG9yOiNFQzIzMjk7b3V0bGluZTowfVxyXG4ud3JpLXJiLXQ6ZGlzYWJsZWR7Y3Vyc29yOmRlZmF1bHQ7b3BhY2l0eTouNTV9XHJcbi53cmktcmItdC5ze2N1cnNvcjpkZWZhdWx0fVxyXG4ud3JpLXJiLXZ7Zm9udC1zaXplOjE2cHg7Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiNmZmY7d2hpdGUtc3BhY2U6bm93cmFwfVxyXG4ud3JpLXJiLXYgaXtmb250LXN0eWxlOm5vcm1hbDtmb250LXNpemU6MTBweDtmb250LXdlaWdodDo2MDA7b3BhY2l0eTouNzttYXJnaW4tbGVmdDoycHh9XHJcbi53cmktcmItbHtmb250LXNpemU6OXB4O2xldHRlci1zcGFjaW5nOi4wNWVtO3RleHQtdHJhbnNmb3JtOnVwcGVyY2FzZTtvcGFjaXR5Oi43O3doaXRlLXNwYWNlOm5vd3JhcH1cclxuLndyaS1yYi1tc2d7ZmxleDoxO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjhweDtwYWRkaW5nOjAgOHB4O2ZvbnQtd2VpZ2h0OjUwMDtmb250LXNpemU6MTNweDt3aGl0ZS1zcGFjZTpub3dyYXB9XHJcbi53cmktcmItbXNnIGJ1dHRvbntiYWNrZ3JvdW5kOiMzMjNmNGI7Y29sb3I6I2ZmZjtib3JkZXI6MDtib3JkZXItcmFkaXVzOjE0cHg7cGFkZGluZzo2cHggMTJweDtmb250OjcwMCAxMnB4IGluaGVyaXQ7Y3Vyc29yOnBvaW50ZXJ9XHJcbi53cmktcmItc3BpbntkaXNwbGF5OmlubGluZS1ibG9jazt3aWR0aDoxNHB4O2hlaWdodDoxNHB4O2JvcmRlcjozcHggc29saWQgIzNlNGM1OTtib3JkZXItdG9wLWNvbG9yOiNFQzIzMjk7Ym9yZGVyLXJhZGl1czo1MCU7YW5pbWF0aW9uOndyaS1yYi1zIC44cyBsaW5lYXIgaW5maW5pdGU7ZmxleDpub25lfVxyXG5Aa2V5ZnJhbWVzIHdyaS1yYi1ze3Rve3RyYW5zZm9ybTpyb3RhdGUoMzYwZGVnKX19XHJcbi53cmktcmItb2xke2ZsZXg6bm9uZTthbGlnbi1zZWxmOmNlbnRlcjtmb250LXNpemU6MTFweDtmb250LXdlaWdodDo1MDA7b3BhY2l0eTouNzU7cGFkZGluZzowIDRweDt3aGl0ZS1zcGFjZTpub3dyYXB9XHJcbi53cmktcmItc3R7ZmxleDpub25lO2ZvbnQtc2l6ZToxMXB4O2ZvbnQtd2VpZ2h0OjcwMDtwYWRkaW5nOjNweCA3cHg7Ym9yZGVyLXJhZGl1czo5OTlweDtiYWNrZ3JvdW5kOiMzZTRjNTk7d2hpdGUtc3BhY2U6bm93cmFwfVxyXG4ud3JpLXJiLXN0LmRlcGxveWVke2JhY2tncm91bmQ6IzE0NTMyZH0ud3JpLXJiLXN0LmFzc2lnbmVke2JhY2tncm91bmQ6IzFlM2E4YX0ud3JpLXJiLXN0LnN0YWdlZHtiYWNrZ3JvdW5kOiM3MTNmMTJ9LndyaS1yYi1zdC5hdmFpbGFibGV7YmFja2dyb3VuZDojM2U0YzU5fS53cmktcmItc3QuaW57YmFja2dyb3VuZDojNTgxYzg3fVxyXG4ud3JpLWtwLWl0Lm9mZntvcGFjaXR5Oi42O2N1cnNvcjpkZWZhdWx0fVxyXG4ud3JpLWtwLWl0LmJ1c3l7b3BhY2l0eTouN31cclxuYFxyXG5cclxuZXhwb3J0IGNvbnN0IFJlc291cmNlQmFyID0gKHByb3BzOiB7IHZpZXc6IGFueSwgaW5jaWRlbnQ6IEluY2lkZW50IHwgbnVsbCwgbGF5ZXJUaXRsZT86IHN0cmluZyB9KSA9PiB7XHJcbiAgY29uc3QgeyB2aWV3LCBpbmNpZGVudCB9ID0gcHJvcHNcclxuICBjb25zdCBbZGF0YSwgc2V0RGF0YV0gPSBSZWFjdC51c2VTdGF0ZTxMb2FkZWQgfCBudWxsPihudWxsKVxyXG4gIGNvbnN0IFtidXN5LCBzZXRCdXN5XSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtmYWlsZWQsIHNldEZhaWxlZF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbaGFzTGF5ZXIsIHNldEhhc0xheWVyXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFt0aWxlLCBzZXRUaWxlXSA9IFJlYWN0LnVzZVN0YXRlPFRpbGUgfCBudWxsPihudWxsKVxyXG4gIGNvbnN0IFtnb2luZywgc2V0R29pbmddID0gUmVhY3QudXNlU3RhdGUoJycpXHJcbiAgY29uc3QgW2hvc3QsIHNldEhvc3RdID0gUmVhY3QudXNlU3RhdGU8SFRNTERpdkVsZW1lbnQgfCBudWxsPihudWxsKVxyXG4gIGNvbnN0IHNlcSA9IFJlYWN0LnVzZVJlZigwKVxyXG4gIGNvbnN0IHRpdGxlUmUgPSBSZWFjdC51c2VNZW1vKCgpID0+IHtcclxuICAgIHRyeSB7IHJldHVybiBuZXcgUmVnRXhwKHByb3BzLmxheWVyVGl0bGUgfHwgJ2luY2lkZW50WyBfXXJlc291cmNlcycsICdpJykgfSBjYXRjaCAoZSkgeyByZXR1cm4gL2luY2lkZW50WyBfXXJlc291cmNlcy9pIH1cclxuICB9LCBbcHJvcHMubGF5ZXJUaXRsZV0pXHJcbiAgY29uc3Qga2V5ID0gaW5jaWRlbnQ/LmluY2lkZW50X2lkIHx8ICcnXHJcblxyXG4gIGNvbnN0IHJlZnJlc2ggPSBSZWFjdC51c2VDYWxsYmFjayhhc3luYyAocXVpZXQ/OiBib29sZWFuKSA9PiB7XHJcbiAgICBpZiAoIXZpZXcgfHwgIWluY2lkZW50KSByZXR1cm5cclxuICAgIGNvbnN0IGxheWVyID0gYnlUaXRsZSh2aWV3LCB0aXRsZVJlKS5maW5kKGwgPT4gIWwuaXNUYWJsZSkgfHwgbnVsbFxyXG4gICAgc2V0SGFzTGF5ZXIoISFsYXllcilcclxuICAgIGlmICghbGF5ZXIpIHJldHVyblxyXG4gICAgY29uc3QgbWluZSA9ICsrc2VxLmN1cnJlbnRcclxuICAgIGlmICghcXVpZXQpIHNldEJ1c3kodHJ1ZSlcclxuICAgIHRyeSB7XHJcbiAgICAgIGNvbnN0IGQgPSBhd2FpdCBsb2FkKHZpZXcsIGluY2lkZW50LCBsYXllcilcclxuICAgICAgaWYgKG1pbmUgIT09IHNlcS5jdXJyZW50KSByZXR1cm5cclxuICAgICAgc2V0RGF0YShkKTsgc2V0RmFpbGVkKGZhbHNlKVxyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICBjb25zb2xlLndhcm4oVEFHLCAoZSBhcyBhbnkpPy5tZXNzYWdlIHx8IGUpXHJcbiAgICAgIGlmIChtaW5lID09PSBzZXEuY3VycmVudCkgc2V0RmFpbGVkKHRydWUpXHJcbiAgICB9IGZpbmFsbHkgeyBpZiAobWluZSA9PT0gc2VxLmN1cnJlbnQpIHNldEJ1c3koZmFsc2UpIH1cclxuICB9LCBbdmlldywga2V5LCB0aXRsZVJlXSlcclxuXHJcbiAgLy8gbG9hZCBmb3IgdGhlIGluY2lkZW50LCBhZ2FpbiBldmVyeSAzIG1pbiB3aGlsZSB0aGUgdGFiIHNob3dzLCBhbmQgd2hlbiB0aGUgbWFwJ3MgbGF5ZXJzIGFycml2ZVxyXG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBzZXREYXRhKG51bGwpOyBzZXRGYWlsZWQoZmFsc2UpOyBzZXRUaWxlKG51bGwpXHJcbiAgICBpZiAoIXZpZXcgfHwgIWluY2lkZW50KSByZXR1cm5cclxuICAgIHJlZnJlc2goKVxyXG4gICAgY29uc3QgdCA9IHNldEludGVydmFsKCgpID0+IHsgaWYgKGRvY3VtZW50LnZpc2liaWxpdHlTdGF0ZSAhPT0gJ2hpZGRlbicpIHJlZnJlc2godHJ1ZSkgfSwgUkVGUkVTSF9NUylcclxuICAgIGNvbnN0IG9uVmlzID0gKCkgPT4geyBpZiAoZG9jdW1lbnQudmlzaWJpbGl0eVN0YXRlID09PSAndmlzaWJsZScpIHJlZnJlc2godHJ1ZSkgfVxyXG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndmlzaWJpbGl0eWNoYW5nZScsIG9uVmlzKVxyXG4gICAgLy8gdGhlIG1hcCdzIGxheWVycyAoYW5kIGEgY2xpZW50IGxheWVyIHBhY2spIGNhbiBhcnJpdmUgYWZ0ZXIgdGhlIHZpZXcgZG9lc1xyXG4gICAgbGV0IGg6IGFueSA9IG51bGxcclxuICAgIGxldCBkZWI6IGFueSA9IG51bGxcclxuICAgIGxldCBoYWQgPSBieVRpdGxlKHZpZXcsIHRpdGxlUmUpLmxlbmd0aFxyXG4gICAgdHJ5IHtcclxuICAgICAgaCA9IHZpZXcubWFwLmFsbExheWVycy5vbignY2hhbmdlJywgKCkgPT4ge1xyXG4gICAgICAgIGNsZWFyVGltZW91dChkZWIpXHJcbiAgICAgICAgZGViID0gc2V0VGltZW91dCgoKSA9PiB7IGNvbnN0IG4gPSBieVRpdGxlKHZpZXcsIHRpdGxlUmUpLmxlbmd0aDsgaWYgKG4gIT09IGhhZCkgeyBoYWQgPSBuOyByZWZyZXNoKHRydWUpIH0gfSwgMTUwMClcclxuICAgICAgfSlcclxuICAgIH0gY2F0Y2ggKGUpIHt9XHJcbiAgICByZXR1cm4gKCkgPT4geyBzZXEuY3VycmVudCsrOyBjbGVhckludGVydmFsKHQpOyBjbGVhclRpbWVvdXQoZGViKTsgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndmlzaWJpbGl0eWNoYW5nZScsIG9uVmlzKTsgdHJ5IHsgaD8ucmVtb3ZlKCkgfSBjYXRjaCAoZSkge30gfVxyXG4gIH0sIFt2aWV3LCBrZXksIHJlZnJlc2hdKVxyXG5cclxuICAvLyBubyBzdHJpcCBmb3IgYW4gaW5jaWRlbnQgd2l0aCBub3RoaW5nIGluIFJNIHlldCAoYSBzdGFuZGluZyBwcm9qZWN0IG9uIGEgY2xpZW50IHZpZXdlciB3b3VsZCBzaG93IGEgcm93IG9mXHJcbiAgLy8gemVyb3MgZm9yIGV2ZXIpOyBpdCBhcHBlYXJzIHdpdGggdGhlIGZpcnN0IG9uLXNpdGUgb3IgaW5ib3VuZCB1bml0LCBvciB0byBzYXkgdGhlIHJlYWQgZmFpbGVkXHJcbiAgY29uc3Qgc2hvdyA9ICEhdmlldyAmJiAhIWluY2lkZW50ICYmIGhhc0xheWVyICYmIChkYXRhID8gZGF0YS51bml0cy5sZW5ndGggPiAwIDogZmFpbGVkKVxyXG5cclxuICAvLyBUaGUgc3RyaXAgdGFrZXMgdGhlIHRvcCA0NiBweCBvZiB0aGUgTWFwIHdpZGdldCdzIG93biBib3ggYW5kIHRoZSB3aWRnZXQncyBjb250ZW50ICh0aGUgbWFwIEFORCBFeEIncyBtYXBcclxuICAvLyB0b29sczogc2VhcmNoLCBjb29yZGluYXRlcywgZnVsbCBzY3JlZW4sIHRoZSB0b29sIGJhcikgbW92ZXMgZG93biB1bmRlciBpdCwgc28gbm90aGluZyBpcyBjb3ZlcmVkIGFuZCB0aGVcclxuICAvLyBtYXAganVzdCBnZXRzIDQ2IHB4IHNob3J0ZXIuIE91dHNpZGUgRXhCJ3Mgd2lkZ2V0IHdyYXBwZXIgKG5ldmVyIHNlZW4pIGl0IGZhbGxzIGJhY2sgdG8gYW4gb3ZlcmxheS5cclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKCFzaG93IHx8ICF2aWV3LmNvbnRhaW5lcikgcmV0dXJuXHJcbiAgICBjb25zdCBlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpXHJcbiAgICBlbC5jbGFzc05hbWUgPSAnd3JpLXJiLWhvc3QnXHJcbiAgICBjb25zdCBib3g6IEhUTUxFbGVtZW50IHwgbnVsbCA9IHZpZXcuY29udGFpbmVyLmNsb3Nlc3Q/LignW2RhdGEtd2lkZ2V0aWRdJykgfHwgbnVsbFxyXG4gICAgY29uc3QgaW5uZXIgPSBib3ggJiYgQXJyYXkuZnJvbShib3guY2hpbGRyZW4pLmZpbmQoKGM6IGFueSkgPT4gYy5jb250YWlucyh2aWV3LmNvbnRhaW5lcikpIGFzIEhUTUxFbGVtZW50XHJcbiAgICBsZXQgdW5kbyA9ICgpID0+IHt9XHJcbiAgICBpZiAoYm94ICYmIGlubmVyKSB7XHJcbiAgICAgIGJveC5jbGFzc0xpc3QuYWRkKCd3cmktcmItb24nKVxyXG4gICAgICBpbm5lci5jbGFzc0xpc3QuYWRkKCd3cmktcmItdW5kZXInKVxyXG4gICAgICBib3guYXBwZW5kQ2hpbGQoZWwpXHJcbiAgICAgIHVuZG8gPSAoKSA9PiB7IGJveC5jbGFzc0xpc3QucmVtb3ZlKCd3cmktcmItb24nKTsgaW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnd3JpLXJiLXVuZGVyJykgfVxyXG4gICAgfSBlbHNlIHtcclxuICAgICAgdHJ5IHsgaWYgKGdldENvbXB1dGVkU3R5bGUodmlldy5jb250YWluZXIpLnBvc2l0aW9uID09PSAnc3RhdGljJykgdmlldy5jb250YWluZXIuc3R5bGUucG9zaXRpb24gPSAncmVsYXRpdmUnIH0gY2F0Y2ggKGUpIHt9XHJcbiAgICAgIHZpZXcuY29udGFpbmVyLmFwcGVuZENoaWxkKGVsKVxyXG4gICAgICBjb25zdCBiZWZvcmUgPSB2aWV3LnBhZGRpbmcgfHwge31cclxuICAgICAgdHJ5IHsgdmlldy5wYWRkaW5nID0geyAuLi5iZWZvcmUsIHRvcDogKE51bWJlcihiZWZvcmUudG9wKSB8fCAwKSArIEJBUl9IIH0gfSBjYXRjaCAoZSkge31cclxuICAgICAgdW5kbyA9ICgpID0+IHsgdHJ5IHsgaWYgKCF2aWV3LmRlc3Ryb3llZCkgdmlldy5wYWRkaW5nID0geyAuLi4odmlldy5wYWRkaW5nIHx8IHt9KSwgdG9wOiBNYXRoLm1heCgwLCAoTnVtYmVyKHZpZXcucGFkZGluZz8udG9wKSB8fCAwKSAtIEJBUl9IKSB9IH0gY2F0Y2ggKGUpIHt9IH1cclxuICAgIH1cclxuICAgIHNldEhvc3QoZWwpXHJcbiAgICByZXR1cm4gKCkgPT4geyBzZXRIb3N0KG51bGwpOyB0cnkgeyBlbC5yZW1vdmUoKSB9IGNhdGNoIChlKSB7fTsgdW5kbygpIH1cclxuICB9LCBbc2hvdywgdmlld10pXHJcblxyXG4gIGlmICghc2hvdyB8fCAhaG9zdCkgcmV0dXJuIG51bGxcclxuXHJcbiAgY29uc3QgZ28gPSBhc3luYyAodTogVW5pdCkgPT4ge1xyXG4gICAgY29uc3QgdyA9IGRhdGE/LndoZXJlW3Uua2V5XVxyXG4gICAgaWYgKCF3IHx8IGdvaW5nKSByZXR1cm5cclxuICAgIHNldEdvaW5nKHUua2V5KVxyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgbCA9IHcuZ3JhcGhpYz8ubGF5ZXJcclxuICAgICAgaWYgKGwgJiYgbC52aXNpYmxlID09PSBmYWxzZSkgbC52aXNpYmxlID0gdHJ1ZVxyXG4gICAgICBhd2FpdCB2aWV3LmdvVG8oeyB0YXJnZXQ6IHcudGFyZ2V0LCBzY2FsZTogNjAwMCB9KVxyXG4gICAgICBzZXRUaWxlKG51bGwpXHJcbiAgICAgIGlmICh2aWV3Lm9wZW5Qb3B1cCkgdmlldy5vcGVuUG9wdXAoeyBmZWF0dXJlczogW3cuZ3JhcGhpY10sIGxvY2F0aW9uOiBjZW50ZXJPZih3LnRhcmdldCkgfSlcclxuICAgICAgZWxzZSB2aWV3LnBvcHVwLm9wZW4oeyBmZWF0dXJlczogW3cuZ3JhcGhpY10gfSlcclxuICAgIH0gY2F0Y2ggKGUpIHsgc2V0VGlsZShudWxsKSB9IGZpbmFsbHkgeyBzZXRHb2luZygnJykgfVxyXG4gIH1cclxuXHJcbiAgY29uc3Qgcm93ID0gKHU6IFVuaXQpID0+IHtcclxuICAgIGNvbnN0IHcgPSBkYXRhLndoZXJlW3Uua2V5XVxyXG4gICAgY29uc3Qgc3ViID0gW3Uuc3BlYywgdS5vcmcsIFt1LmJyYW5jaCwgdS5kaXZpc2lvbl0uZmlsdGVyKEJvb2xlYW4pLmpvaW4oJyAvICcpXS5maWx0ZXIoQm9vbGVhbikuam9pbignIMK3ICcpXHJcbiAgICByZXR1cm4gKFxyXG4gICAgICA8YnV0dG9uIGtleT17dS5rZXl9IGNsYXNzTmFtZT17J3dyaS1rcC1pdCcgKyAodyA/ICcnIDogJyBvZmYnKSArIChnb2luZyA9PT0gdS5rZXkgPyAnIGJ1c3knIDogJycpfSBkaXNhYmxlZD17IXcgfHwgISFnb2luZ31cclxuICAgICAgICB0aXRsZT17dyA/ICdab29tIHRoZSBtYXAgdG8gdGhpcyB1bml0JyA6ICdSTSBoYXMgbm90IHBsYWNlZCB0aGlzIHVuaXQgb24gYSBtYXAgbG9jYXRpb24geWV0J30gb25DbGljaz17KCkgPT4gZ28odSl9PlxyXG4gICAgICAgIDxzcGFuPnt1Lm5hbWV9XHJcbiAgICAgICAgICA8c21hbGw+e3N1Yn08L3NtYWxsPlxyXG4gICAgICAgICAgPHNtYWxsPntnb2luZyA9PT0gdS5rZXkgPyAnWm9vbWluZ+KApicgOiB3ID8gYPCfk40gJHt3LmxhYmVsfWAgOiAnTm90IHBsYWNlZCBvbiB0aGUgbWFwIHlldCd9e3UuZ3JvdXAgPT09ICdpbmJvdW5kJyAmJiB1LmV0YSA/IGAgwrcgRVRBICR7dS5ldGF9YCA6ICcnfTwvc21hbGw+XHJcbiAgICAgICAgPC9zcGFuPlxyXG4gICAgICAgIHtnb2luZyA9PT0gdS5rZXkgPyA8c3BhbiBjbGFzc05hbWU9XCJ3cmktcmItc3BpblwiIHN0eWxlPXt7IGZsZXg6ICdub25lJyB9fSAvPiA6IDxiIGNsYXNzTmFtZT17J3dyaS1yYi1zdCAnICsgKHUuZ3JvdXAgPT09ICdpbmJvdW5kJyA/ICdpbicgOiB1LnN0YXR1cy50b0xvd2VyQ2FzZSgpKX0+e3Uuc3RhdHVzfTwvYj59XHJcbiAgICAgIDwvYnV0dG9uPilcclxuICB9XHJcblxyXG4gIGNvbnN0IHNoZWV0ID0gKCkgPT4ge1xyXG4gICAgY29uc3QgeyBvbnNpdGUsIGluYm91bmQgfSA9IHRpbGVVbml0cyh0aWxlLCBkYXRhLnVuaXRzKVxyXG4gICAgY29uc3QgcGxhY2VkID0gb25zaXRlLmNvbmNhdChpbmJvdW5kKS5maWx0ZXIodSA9PiBkYXRhLndoZXJlW3Uua2V5XSkubGVuZ3RoXHJcbiAgICByZXR1cm4gUmVhY3RET00uY3JlYXRlUG9ydGFsKFxyXG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cIndyaS1rcFwiIG9uQ2xpY2s9e2UgPT4geyBpZiAoZS50YXJnZXQgPT09IGUuY3VycmVudFRhcmdldCkgc2V0VGlsZShudWxsKSB9fT5cclxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIndyaS1rcC1jYXJkXCIgcm9sZT1cImRpYWxvZ1wiIGFyaWEtbGFiZWw9e2Ake3RpbGUubGFiZWx9IG9uIHNpdGVgfT5cclxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLWtwLXRvcFwiPjxiPnt0aWxlLmxhYmVsfSDCtyB7aW5jaWRlbnQucHJvamVjdF9rZXl9PC9iPjxidXR0b24gY2xhc3NOYW1lPVwid3JpLWtwLXhcIiBvbkNsaWNrPXsoKSA9PiBzZXRUaWxlKG51bGwpfT5DbG9zZTwvYnV0dG9uPjwvZGl2PlxyXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3cmkta3Atbm9uZVwiIHN0eWxlPXt7IHBhZGRpbmc6ICcwIDJweCA0cHgnIH19PlxyXG4gICAgICAgICAgICB7cGxhY2VkID8gJ1RhcCBhIHVuaXQgdG8gem9vbSB0aGUgbWFwIHRvIHdoZXJlIFJlc291cmNlIE1hbmFnZW1lbnQgcGxhY2VkIGl0LicgOiAnTm9uZSBvZiB0aGVzZSBhcmUgcGxhY2VkIG9uIGEgbWFwIGxvY2F0aW9uIGluIFJlc291cmNlIE1hbmFnZW1lbnQgeWV0Lid9XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLWtwLWhkXCI+T24gc2l0ZSAoe29uc2l0ZS5sZW5ndGh9e3RpbGUuc3VtID8gYCwgJHtmbXROdW0odGlsZVZhbHVlKHRpbGUsIGRhdGEudW5pdHMpKX0ke3RpbGUudW5pdCA/ICcgJyArIHRpbGUudW5pdCA6ICcnfWAgOiAnJ30pPC9kaXY+XHJcbiAgICAgICAgICB7b25zaXRlLmxlbmd0aCA/IG9uc2l0ZS5tYXAocm93KSA6IDxkaXYgY2xhc3NOYW1lPVwid3JpLWtwLW5vbmVcIj5Ob25lIG9uIHNpdGUuPC9kaXY+fVxyXG4gICAgICAgICAge2luYm91bmQubGVuZ3RoID8gPGRpdiBjbGFzc05hbWU9XCJ3cmkta3AtaGRcIj5JbmJvdW5kICh7aW5ib3VuZC5sZW5ndGh9KTwvZGl2PiA6IG51bGx9XHJcbiAgICAgICAgICB7aW5ib3VuZC5tYXAocm93KX1cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgPC9kaXY+LCBkb2N1bWVudC5ib2R5KVxyXG4gIH1cclxuXHJcbiAgY29uc3QgbWlucyA9IGRhdGEgPyBNYXRoLnJvdW5kKChEYXRlLm5vdygpIC0gZGF0YS5hdCkgLyA2MDAwMCkgOiAwXHJcbiAgcmV0dXJuIFJlYWN0RE9NLmNyZWF0ZVBvcnRhbChcclxuICAgIDxSZWFjdC5GcmFnbWVudD5cclxuICAgICAgPHN0eWxlPntLRVlfUExBQ0VTX0NTUyArIFJFU09VUkNFX0JBUl9DU1N9PC9zdHlsZT5cclxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3cmktcmJcIiByb2xlPVwidG9vbGJhclwiIGFyaWEtbGFiZWw9XCJSZXNvdXJjZXMgb24gc2l0ZVwiPlxyXG4gICAgICAgIHshZGF0YVxyXG4gICAgICAgICAgPyAoXHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLXJiLW1zZ1wiPlxyXG4gICAgICAgICAgICAgIHtidXN5IHx8ICFmYWlsZWRcclxuICAgICAgICAgICAgICAgID8gPFJlYWN0LkZyYWdtZW50PjxzcGFuIGNsYXNzTmFtZT1cIndyaS1yYi1zcGluXCIgLz5Mb2FkaW5nIHJlc291cmNlcyBvbiBzaXRl4oCmPC9SZWFjdC5GcmFnbWVudD5cclxuICAgICAgICAgICAgICAgIDogPFJlYWN0LkZyYWdtZW50PkNvdWxkbid0IGxvYWQgdGhlIHJlc291cmNlcyAoc2xvdyBzaWduYWwgb3Igc2lnbi1pbikuIDxidXR0b24gZGlzYWJsZWQ9e2J1c3l9IG9uQ2xpY2s9eygpID0+IHJlZnJlc2goKX0+VHJ5IGFnYWluPC9idXR0b24+PC9SZWFjdC5GcmFnbWVudD59XHJcbiAgICAgICAgICAgIDwvZGl2PilcclxuICAgICAgICAgIDogKFxyXG4gICAgICAgICAgICA8UmVhY3QuRnJhZ21lbnQ+XHJcbiAgICAgICAgICAgICAge1RJTEVTLm1hcCh0ID0+IHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHsgb25zaXRlLCBpbmJvdW5kIH0gPSB0aWxlVW5pdHModCwgZGF0YS51bml0cylcclxuICAgICAgICAgICAgICAgIGNvbnN0IG5vbmUgPSAhb25zaXRlLmxlbmd0aCAmJiAhaW5ib3VuZC5sZW5ndGhcclxuICAgICAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgICAgIDxidXR0b24ga2V5PXt0LmtleX0gY2xhc3NOYW1lPVwid3JpLXJiLXRcIiBkaXNhYmxlZD17bm9uZX0gdGl0bGU9e25vbmUgPyBgJHt0LnRpdGxlfTogbm9uZWAgOiBgJHt0LnRpdGxlfS4gVGFwIGZvciB0aGUgbGlzdC5gfSBvbkNsaWNrPXsoKSA9PiBzZXRUaWxlKHQpfT5cclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJ3cmktcmItdlwiPntmbXROdW0odGlsZVZhbHVlKHQsIGRhdGEudW5pdHMpKX17dC51bml0ID8gPGk+e3QudW5pdH08L2k+IDogbnVsbH08L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwid3JpLXJiLWxcIj57dC5sYWJlbH08L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPilcclxuICAgICAgICAgICAgICB9KX1cclxuICAgICAgICAgICAgICB7ZGF0YS5oZWFkY291bnQgIT0gbnVsbFxyXG4gICAgICAgICAgICAgICAgPyA8ZGl2IGNsYXNzTmFtZT1cIndyaS1yYi10IHNcIiB0aXRsZT1cIlBlb3BsZSBjaGVja2VkIGluIG9uIHRoaXMgaW5jaWRlbnQgKGNvdW50IG9ubHkpXCI+PHNwYW4gY2xhc3NOYW1lPVwid3JpLXJiLXZcIj57Zm10TnVtKGRhdGEuaGVhZGNvdW50KX08L3NwYW4+PHNwYW4gY2xhc3NOYW1lPVwid3JpLXJiLWxcIj5QZXJzLiBJbjwvc3Bhbj48L2Rpdj5cclxuICAgICAgICAgICAgICAgIDogbnVsbH1cclxuICAgICAgICAgICAgICB7ZmFpbGVkID8gPHNwYW4gY2xhc3NOYW1lPVwid3JpLXJiLW9sZFwiIHRpdGxlPVwiVGhlIGxhc3QgcmVmcmVzaCBmYWlsZWQ7IHRoZXNlIG51bWJlcnMgYXJlIGZyb20gdGhlIGxhc3QgZ29vZCByZWFkLlwiPmFzIG9mIHttaW5zfSBtaW4gYWdvPC9zcGFuPiA6IG51bGx9XHJcbiAgICAgICAgICAgIDwvUmVhY3QuRnJhZ21lbnQ+KX1cclxuICAgICAgPC9kaXY+XHJcbiAgICAgIHt0aWxlICYmIGRhdGEgPyBzaGVldCgpIDogbnVsbH1cclxuICAgIDwvUmVhY3QuRnJhZ21lbnQ+LCBob3N0KVxyXG59XHJcbiIsIi8qKlxyXG4gKiBSZXNvdXJjZSBiYXIgdG90YWxzICgyMDI2LTExLTE0LCBDb2R5OiBcImEgYmFyIGFjcm9zcyB0aGUgdG9wIC4uLiBzaW1pbGFyIHRvIHRoZSByZXNvdXJjZSBiYXIgaW4gdGhlIFJNIGRhc2hib2FyZFwiKS5cclxuICogUHVyZSBmdW5jdGlvbnMsIG5vIG1hcCBvciBqaW11IGltcG9ydHMsIHNvIHRoZXkgY2FuIGJlIHVuaXQtdGVzdGVkLlxyXG4gKlxyXG4gKiBTYW1lIHRpbGVzIGFuZCB0aGUgc2FtZSBjb3VudGluZyBhcyB0aGUgUk0gZGFzaGJvYXJkJ3MgdG90YWxzIHN0cmlwICh3cmktcmVzb3VyY2UtbWFuYWdlciBEZXNrdG9wLmh0bWwsXHJcbiAqIHVwZGF0ZVJlc291cmNlU3RhdHMgLyBwYXJzZU51bSk6IHN1bXMgb2YgYm9vbSBmZWV0LCByZWNvdmVyeSBhbmQgc3RvcmFnZSwgYW5kIGEgY291bnQgYnkgdGhlIGZpcnN0IHdvcmQgb2YgdGhlXHJcbiAqIHJlc291cmNlIGtpbmQuIENvZHkncyBwaWNrczogdGhlIG51bWJlcnMgY291bnQgb25seSB1bml0cyBPTiBTSVRFIChTdGFnZWQsIERlcGxveWVkLCBBc3NpZ25lZCwgQXZhaWxhYmxlKTtcclxuICogT3JkZXJlZCAvIEVuIFJvdXRlIHVuaXRzIGFyZSBJTkJPVU5EIChsaXN0ZWQgd2l0aCB0aGVpciBFVEEsIG5ldmVyIGNvdW50ZWQpOyBldmVyeXRoaW5nIGVsc2UgaXMgbGVmdCBvdXQuXHJcbiAqIEFuIFwiT3RoZXJcIiB0aWxlIGhvbGRzIGV2ZXJ5IGtpbmQgdGhlIFJNIHN0cmlwIGhhcyBubyB0aWxlIGZvciwgc28gZWFjaCBvbi1zaXRlIHVuaXQgY2FuIGJlIHJlYWNoZWQuXHJcbiAqL1xyXG5cclxuZXhwb3J0IHR5cGUgR3JvdXAgPSAnb25zaXRlJyB8ICdpbmJvdW5kJ1xyXG5cclxuZXhwb3J0IGludGVyZmFjZSBVbml0IHtcclxuICBrZXk6IHN0cmluZ1xyXG4gIG5hbWU6IHN0cmluZ1xyXG4gIHNwZWM6IHN0cmluZ1xyXG4gIGtpbmQ6IHN0cmluZyAgICAgICAgLy8gYXMgd3JpdHRlbiBpbiBSTSAoZnJlZSB0ZXh0KVxyXG4gIHdvcmQ6IHN0cmluZyAgICAgICAgLy8gZmlyc3Qgd29yZCBvZiB0aGUga2luZCwgbG93ZXIgY2FzZTogd2hhdCB0aGUgdGlsZXMgY291bnQgb25cclxuICBzdGF0dXM6IHN0cmluZ1xyXG4gIGdyb3VwOiBHcm91cFxyXG4gIG9yZzogc3RyaW5nXHJcbiAgYnJhbmNoOiBzdHJpbmdcclxuICBkaXZpc2lvbjogc3RyaW5nXHJcbiAgdGY6IHN0cmluZyAgICAgICAgICAvLyB0Zl91bml0X2lkXHJcbiAgcmVzb3VyY2VJZDogc3RyaW5nXHJcbiAgcmVjb25HaWQ6IHN0cmluZyAgICAvLyByZWNvbiBwb2ludCB0aGUgcHVibGlzaGVyIG1hdGNoZWQgUk0ncyBMb2NhdGlvbiB0ZXh0IHRvICgnJyB3aGVuIG5vbmUpXHJcbiAgZXRhOiBzdHJpbmdcclxuICBib29tOiBudW1iZXJcclxuICByZWNvdmVyeTogbnVtYmVyXHJcbiAgc3RvcmFnZTogbnVtYmVyXHJcbiAgYXR0cnM6IGFueVxyXG59XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIFRpbGUgeyBrZXk6IHN0cmluZywgbGFiZWw6IHN0cmluZywgdW5pdD86IHN0cmluZywgc3VtPzogJ2Jvb20nIHwgJ3JlY292ZXJ5JyB8ICdzdG9yYWdlJywgd29yZD86IHN0cmluZywgdGl0bGU6IHN0cmluZyB9XHJcblxyXG5leHBvcnQgY29uc3QgVElMRVM6IFRpbGVbXSA9IFtcclxuICB7IGtleTogJ2Jvb20nLCBsYWJlbDogJ0Jvb20nLCB1bml0OiAnZnQnLCBzdW06ICdib29tJywgdGl0bGU6ICdGZWV0IG9mIGJvb20gb24gc2l0ZScgfSxcclxuICB7IGtleTogJ3JlY292ZXJ5JywgbGFiZWw6ICdSZWNvdmVyeScsIHN1bTogJ3JlY292ZXJ5JywgdGl0bGU6ICdSZWNvdmVyeSBjYXBhY2l0eSBvbiBzaXRlIChzdW0gb2YgdGhlIFJlY292ZXJ5IGZpZWxkKScgfSxcclxuICB7IGtleTogJ3N0b3JhZ2UnLCBsYWJlbDogJ1N0b3JhZ2UnLCB1bml0OiAnZ2FsJywgc3VtOiAnc3RvcmFnZScsIHRpdGxlOiAnTGlxdWlkIHN0b3JhZ2Ugb24gc2l0ZSwgZ2FsbG9ucycgfSxcclxuICB7IGtleTogJ3Zlc3NlbHMnLCBsYWJlbDogJ1Zlc3NlbHMnLCB3b3JkOiAndmVzc2VsJywgdGl0bGU6ICdWZXNzZWxzIG9uIHNpdGUnIH0sXHJcbiAgeyBrZXk6ICd0cnVja3MnLCBsYWJlbDogJ1RydWNrcycsIHdvcmQ6ICd2ZWhpY2xlJywgdGl0bGU6ICdWZWhpY2xlcyBvbiBzaXRlJyB9LFxyXG4gIHsga2V5OiAndHJhaWxlcnMnLCBsYWJlbDogJ1RyYWlsZXJzJywgd29yZDogJ3RyYWlsZXInLCB0aXRsZTogJ1RyYWlsZXJzIG9uIHNpdGUnIH0sXHJcbiAgeyBrZXk6ICdza2ltbWVycycsIGxhYmVsOiAnU2tpbW1lcnMnLCB3b3JkOiAnc2tpbW1lcicsIHRpdGxlOiAnU2tpbW1lcnMgb24gc2l0ZScgfSxcclxuICB7IGtleTogJ290aGVyJywgbGFiZWw6ICdPdGhlcicsIHRpdGxlOiAnRXZlcnl0aGluZyBlbHNlIG9uIHNpdGUgKGNvbW1zLCBhaXJjcmFmdCwgZXF1aXBtZW50LCBzdXBwbGllcyknIH1cclxuXVxyXG5cclxuY29uc3QgT05fU0lURSA9IFsnc3RhZ2VkJywgJ2RlcGxveWVkJywgJ2Fzc2lnbmVkJywgJ2F2YWlsYWJsZSddXHJcbmNvbnN0IElOQk9VTkQgPSBbJ29yZGVyZWQnLCAnZW4gcm91dGUnLCAnZW5yb3V0ZScsICdlbl9yb3V0ZSddXHJcbmNvbnN0IE9XTl9USUxFID0gWyd2ZXNzZWwnLCAndmVoaWNsZScsICd0cmFpbGVyJywgJ3NraW1tZXInLCAnYm9vbSddXHJcblxyXG4vKiogZmlyc3QgbnVtYmVyIGluIGEgdmFsdWUgKFwiMSw1MDAgZnRcIiAtPiAxNTAwKSwgMCB3aGVuIHRoZXJlIGlzIG5vbmU6IFJNJ3MgcGFyc2VOdW0gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlTnVtICh2OiBhbnkpOiBudW1iZXIge1xyXG4gIGlmICh0eXBlb2YgdiA9PT0gJ251bWJlcicpIHJldHVybiBpc0Zpbml0ZSh2KSA/IHYgOiAwXHJcbiAgY29uc3QgbSA9IFN0cmluZyh2ID09IG51bGwgPyAnJyA6IHYpLnJlcGxhY2UoLywvZywgJycpLm1hdGNoKC8tP1xcZCsoXFwuXFxkKyk/LylcclxuICByZXR1cm4gbSA/IE51bWJlcihtWzBdKSA6IDBcclxufVxyXG5cclxuZXhwb3J0IGNvbnN0IGtpbmRXb3JkID0gKGtpbmQ6IGFueSk6IHN0cmluZyA9PiBTdHJpbmcoa2luZCB8fCAnJykudHJpbSgpLnRvTG93ZXJDYXNlKCkuc3BsaXQoL1tcXHMsXFwtKC9dLylbMF1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBncm91cE9mIChzdGF0dXM6IGFueSk6IEdyb3VwIHwgbnVsbCB7XHJcbiAgY29uc3QgcyA9IFN0cmluZyhzdGF0dXMgfHwgJycpLnRyaW0oKS50b0xvd2VyQ2FzZSgpXHJcbiAgaWYgKE9OX1NJVEUuaW5jbHVkZXMocykpIHJldHVybiAnb25zaXRlJ1xyXG4gIGlmIChJTkJPVU5ELmluY2x1ZGVzKHMpKSByZXR1cm4gJ2luYm91bmQnXHJcbiAgcmV0dXJuIG51bGxcclxufVxyXG5cclxuLyoqXHJcbiAqICdSRUNPTjo8R2xvYmFsSUQ+JyBpbiBsb2NhdGlvbl9pZCAtPiB0aGUgYmFyZSBsb3dlci1jYXNlIEdsb2JhbElELCBlbHNlICcnLiBUaGUgT3BzIHB1Ymxpc2hlciB3cml0ZXMgaXQgd2hlblxyXG4gKiBSTSdzIExvY2F0aW9uIHRleHQgbmFtZXMgYSByZWNvbiBwb2ludCBvbiB0aGUgaW5jaWRlbnQgKDIwMjYtMTEtMTUpLCBzbyBhIHVuaXQgY2FuIGJlIGZvdW5kIHdpdGhvdXQgYSBtYXBcclxuICogcG9pbnQgb2YgaXRzIG93bi4gQW55IG90aGVyIHZhbHVlIGlzIGEgTG9jYXRpb24gUmVmZXJlbmNlIGlkIGFuZCBpcyBsZWZ0IGFsb25lLlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHJlY29uUG9pbnRlciAodjogYW55KTogc3RyaW5nIHtcclxuICBjb25zdCBtID0gU3RyaW5nKHYgPT0gbnVsbCA/ICcnIDogdikudHJpbSgpLm1hdGNoKC9eUkVDT046XFxzKlxcez8oWzAtOWEtZi1dezMyLDM2fSlcXH0/JC9pKVxyXG4gIHJldHVybiBtID8gbVsxXS50b0xvd2VyQ2FzZSgpIDogJydcclxufVxyXG5cclxuZnVuY3Rpb24gZXRhVGV4dCAodjogYW55KTogc3RyaW5nIHtcclxuICBpZiAodiA9PSBudWxsIHx8IHYgPT09ICcnKSByZXR1cm4gJydcclxuICBpZiAodHlwZW9mIHYgPT09ICdudW1iZXInICYmIHYgPiAxZTExKSB7XHJcbiAgICBjb25zdCBkID0gbmV3IERhdGUodilcclxuICAgIHJldHVybiBkLnRvTG9jYWxlU3RyaW5nKFtdLCB7IG1vbnRoOiAnc2hvcnQnLCBkYXk6ICdudW1lcmljJywgaG91cjogJ251bWVyaWMnLCBtaW51dGU6ICcyLWRpZ2l0JyB9KVxyXG4gIH1cclxuICByZXR1cm4gU3RyaW5nKHYpXHJcbn1cclxuXHJcbi8qKiBPbmUgbGF5ZXIgcm93IC0+IGEgdW5pdCwgb3IgbnVsbCB3aGVuIGl0cyBzdGF0dXMgaXMgbmVpdGhlciBvbiBzaXRlIG5vciBpbmJvdW5kIChyZWxlYXNlZCwgZGVtb2JpbGl6ZWQsIC4uLikuICovXHJcbmV4cG9ydCBmdW5jdGlvbiB0b1VuaXQgKGF0dHJzOiBhbnksIGtleTogc3RyaW5nKTogVW5pdCB8IG51bGwge1xyXG4gIGNvbnN0IGEgPSBhdHRycyB8fCB7fVxyXG4gIGNvbnN0IGdyb3VwID0gZ3JvdXBPZihhLnN0YXR1cylcclxuICBpZiAoIWdyb3VwKSByZXR1cm4gbnVsbFxyXG4gIGNvbnN0IHMgPSAodjogYW55KSA9PiBTdHJpbmcodiA9PSBudWxsID8gJycgOiB2KS50cmltKClcclxuICBjb25zdCBraW5kID0gcyhhLnJlc291cmNlX2tpbmQpXHJcbiAgcmV0dXJuIHtcclxuICAgIGtleSxcclxuICAgIG5hbWU6IHMoYS5pZGVudGlmaWNhdGlvbikgfHwgcyhhLnJlc291cmNlX3R5cGUpIHx8IGtpbmQgfHwgJ1Jlc291cmNlJyxcclxuICAgIHNwZWM6IHMoYS5zcGVjaWZpY2F0aW9uKSxcclxuICAgIGtpbmQsXHJcbiAgICB3b3JkOiBraW5kV29yZChraW5kKSxcclxuICAgIHN0YXR1czogcyhhLnN0YXR1cyksXHJcbiAgICBncm91cCxcclxuICAgIG9yZzogcyhhLm9yZ2FuaXphdGlvbl9jb2RlKSxcclxuICAgIGJyYW5jaDogcyhhLmJyYW5jaCksXHJcbiAgICBkaXZpc2lvbjogL15cXChubyBncm91cFxcKSQvaS50ZXN0KHMoYS5kaXZpc2lvbikpID8gJycgOiBzKGEuZGl2aXNpb24pLFxyXG4gICAgdGY6IHMoYS50Zl91bml0X2lkKSxcclxuICAgIHJlc291cmNlSWQ6IHMoYS5yZXNvdXJjZV9pZCksXHJcbiAgICByZWNvbkdpZDogcmVjb25Qb2ludGVyKGEubG9jYXRpb25faWQpLFxyXG4gICAgZXRhOiBldGFUZXh0KGEuZXRhKSxcclxuICAgIGJvb206IHBhcnNlTnVtKGEuYm9vbV9mdCksXHJcbiAgICByZWNvdmVyeTogcGFyc2VOdW0oYS5yZWNvdmVyeV9lZHJjKSxcclxuICAgIHN0b3JhZ2U6IHBhcnNlTnVtKGEubGlxdWlkX3N0b3JhZ2UpLFxyXG4gICAgYXR0cnM6IGFcclxuICB9XHJcbn1cclxuXHJcbi8qKiBEb2VzIHRoaXMgdW5pdCBiZWxvbmcgaW4gYSB0aWxlJ3MgbGlzdD8gKGEgc2tpbW1lciB3aXRoIGEgcmVjb3ZlcnkgZmlndXJlIGlzIHVuZGVyIFNraW1tZXJzIGFuZCBSZWNvdmVyeSkgKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGluVGlsZSAodDogVGlsZSwgdTogVW5pdCk6IGJvb2xlYW4ge1xyXG4gIGlmICh0LnN1bSA9PT0gJ2Jvb20nKSByZXR1cm4gdS53b3JkID09PSAnYm9vbScgfHwgdS5ib29tID4gMFxyXG4gIGlmICh0LnN1bSkgcmV0dXJuIHVbdC5zdW1dID4gMFxyXG4gIGlmICh0LndvcmQpIHJldHVybiB1LndvcmQgPT09IHQud29yZFxyXG4gIHJldHVybiAhT1dOX1RJTEUuaW5jbHVkZXModS53b3JkKVxyXG59XHJcblxyXG4vKiogVGhlIHRpbGUncyBudW1iZXI6IG9uLXNpdGUgdW5pdHMgb25seS4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHRpbGVWYWx1ZSAodDogVGlsZSwgdW5pdHM6IFVuaXRbXSk6IG51bWJlciB7XHJcbiAgY29uc3Qgb24gPSB1bml0cy5maWx0ZXIodSA9PiB1Lmdyb3VwID09PSAnb25zaXRlJyAmJiBpblRpbGUodCwgdSkpXHJcbiAgcmV0dXJuIHQuc3VtID8gb24ucmVkdWNlKChuLCB1KSA9PiBuICsgdVt0LnN1bV0sIDApIDogb24ubGVuZ3RoXHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiB0aWxlVW5pdHMgKHQ6IFRpbGUsIHVuaXRzOiBVbml0W10pOiB7IG9uc2l0ZTogVW5pdFtdLCBpbmJvdW5kOiBVbml0W10gfSB7XHJcbiAgY29uc3QgbWluZSA9IHVuaXRzLmZpbHRlcih1ID0+IGluVGlsZSh0LCB1KSkuc29ydCgoYSwgYikgPT4gYS5uYW1lLmxvY2FsZUNvbXBhcmUoYi5uYW1lKSB8fCBhLmtleS5sb2NhbGVDb21wYXJlKGIua2V5KSlcclxuICByZXR1cm4geyBvbnNpdGU6IG1pbmUuZmlsdGVyKHUgPT4gdS5ncm91cCA9PT0gJ29uc2l0ZScpLCBpbmJvdW5kOiBtaW5lLmZpbHRlcih1ID0+IHUuZ3JvdXAgPT09ICdpbmJvdW5kJykgfVxyXG59XHJcblxyXG5leHBvcnQgY29uc3QgZm10TnVtID0gKG46IG51bWJlcik6IHN0cmluZyA9PiBNYXRoLnJvdW5kKG4pLnRvTG9jYWxlU3RyaW5nKCdlbi1VUycpXHJcbiIsIi8qKlxyXG4gKiBcIlNob3cgb24gbWFwXCIgKDIwMjYtMTEtMDQsIGJhdGNoIDg7IENhc2V5OiBhbiBvcnRobyB0b29rIH44IHRhcHMgaW50byB0aGUgTGF5ZXJzIGxpc3QsIGFuZCAzNjBzIGhhZCBubyBtYXBcclxuICogbGluaykuIFRoZSBEcm9uZSBPcnRob3MgYW5kIDM2MCBwYWdlcyBwb3N0IHt0eXBlOid3cmktc2hvdy1vbi1tYXAnLCBraW5kOidvcnRobyd8J3BvaW50JywgLi4ufSB0byB0aGUgc2hlbGw7XHJcbiAqIHRoZSBMT0cgMjE0IHdpZGdldCAoYWx3YXlzIG1vdW50ZWQpIHBhcmtzIGl0IG9uIHdpbmRvdy5fX3dyaVNob3dPbk1hcCBhbmQgc3dpdGNoZXMgdG8gdGhlIEluY2lkZW50IE1hcCBwYWdlLFxyXG4gKiB0aGVuIHRoaXMgcnVucyBpdCBvbiB0aGUgaW5jaWRlbnQgbWFwIG9uY2UgaXRzIHZpZXcgaXMgcmVhZHk6XHJcbiAqICAga2luZCAnb3J0aG8nOiB7dXJsLCB0aXRsZSwgZXh0ZW50P30gIC0+IHRoYXQgaW1hZ2UgbGF5ZXIgb24gKGFkZGVkIHRvIE92ZXJmbGlnaHRzIGlmIHRoZSBtYXAgbGFja3MgaXQpLCB6b29tXHJcbiAqICAga2luZCAncG9pbnQnOiB7cG9pbnQsIGxhYmVsfSAgICAgICAgIC0+IHpvb20gdGhlcmUgYW5kIGRyb3AgYSBsYWJlbGxlZCBtYXJrZXIgKGNsZWFyZWQgb24gdGhlIG5leHQgcmVxdWVzdClcclxuICovXHJcbmltcG9ydCBQb2ludCBmcm9tICdlc3JpL2dlb21ldHJ5L1BvaW50J1xyXG5pbXBvcnQgRXh0ZW50IGZyb20gJ2VzcmkvZ2VvbWV0cnkvRXh0ZW50J1xyXG5pbXBvcnQgR3JhcGhpYyBmcm9tICdlc3JpL0dyYXBoaWMnXHJcbmltcG9ydCBHcm91cExheWVyIGZyb20gJ2VzcmkvbGF5ZXJzL0dyb3VwTGF5ZXInXHJcbmltcG9ydCBJbWFnZXJ5TGF5ZXIgZnJvbSAnZXNyaS9sYXllcnMvSW1hZ2VyeUxheWVyJ1xyXG5pbXBvcnQgSW1hZ2VyeVRpbGVMYXllciBmcm9tICdlc3JpL2xheWVycy9JbWFnZXJ5VGlsZUxheWVyJ1xyXG5pbXBvcnQgZXNyaVJlcXVlc3QgZnJvbSAnZXNyaS9yZXF1ZXN0J1xyXG5pbXBvcnQgKiBhcyBwcm9qZWN0T3BlcmF0b3IgZnJvbSAnZXNyaS9nZW9tZXRyeS9vcGVyYXRvcnMvcHJvamVjdE9wZXJhdG9yJ1xyXG5cclxuY29uc3QgTUFYX0FHRV9NUyA9IDYwMDAwXHJcbmNvbnN0IE9WRVJGTElHSFRTID0gJ092ZXJmbGlnaHRzJ1xyXG5sZXQgbWFya3M6IGFueVtdID0gW11cclxuXHJcbmNvbnN0IG5vcm0gPSAodTogYW55KSA9PiBTdHJpbmcodSB8fCAnJykucmVwbGFjZSgvXFwvKyQvLCAnJykucmVwbGFjZSgvXmh0dHBzPzovLCAnJykudG9Mb3dlckNhc2UoKVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gc2hvd09ydGhvICh2aWV3OiBhbnksIHI6IGFueSkge1xyXG4gIGNvbnN0IG1hcCA9IHZpZXcubWFwXHJcbiAgbGV0IGx5cjogYW55ID0gbWFwLmFsbExheWVycy5maW5kKChsOiBhbnkpID0+IGwudXJsICYmIG5vcm0obC51cmwpID09PSBub3JtKHIudXJsKSlcclxuICBpZiAoIWx5cikge1xyXG4gICAgbGV0IGdyb3VwOiBhbnkgPSBtYXAubGF5ZXJzLmZpbmQoKGw6IGFueSkgPT4gbC50eXBlID09PSAnZ3JvdXAnICYmIGwudGl0bGUgPT09IE9WRVJGTElHSFRTKVxyXG4gICAgaWYgKCFncm91cCkgeyBncm91cCA9IG5ldyBHcm91cExheWVyKHsgaWQ6ICd3cmlfb3ZlcmZsaWdodHMnLCB0aXRsZTogT1ZFUkZMSUdIVFMsIHZpc2liaWxpdHlNb2RlOiAnaW5kZXBlbmRlbnQnIH0gYXMgYW55KTsgbWFwLmFkZChncm91cCkgfVxyXG4gICAgbGV0IHRpbGVkID0gdHJ1ZVxyXG4gICAgdHJ5IHsgY29uc3QgaW5mbzogYW55ID0gYXdhaXQgZXNyaVJlcXVlc3Qoci51cmwsIHsgcXVlcnk6IHsgZjogJ2pzb24nIH0sIHJlc3BvbnNlVHlwZTogJ2pzb24nIH0pOyB0aWxlZCA9ICEhKGluZm8/LmRhdGE/LnNpbmdsZUZ1c2VkTWFwQ2FjaGUgfHwgaW5mbz8uZGF0YT8udGlsZUluZm8pIH0gY2F0Y2ggKGUpIHt9XHJcbiAgICBseXIgPSB0aWxlZCA/IG5ldyBJbWFnZXJ5VGlsZUxheWVyKHsgdXJsOiByLnVybCwgdGl0bGU6IHIudGl0bGUgfSBhcyBhbnkpIDogbmV3IEltYWdlcnlMYXllcih7IHVybDogci51cmwsIHRpdGxlOiByLnRpdGxlLCBmb3JtYXQ6ICdqcGdwbmcnIH0gYXMgYW55KVxyXG4gICAgbHlyLl9fd3JpU2NvcGVBZGRlZCA9IHRydWVcclxuICAgIGdyb3VwLmFkZChseXIsIDApXHJcbiAgfVxyXG4gIGx5ci5taW5TY2FsZSA9IDAgICAvLyBwaG9uZXMgYWRkIG9ydGhvcyB3aXRoIGEgbWluIHNjYWxlOyBhIGRlbGliZXJhdGUgXCJzaG93XCIgbWVhbnMgc2hvd1xyXG4gIGx5ci52aXNpYmxlID0gdHJ1ZVxyXG4gIGZvciAobGV0IHAgPSBseXIucGFyZW50OyBwICYmIHAgIT09IG1hcDsgcCA9IHAucGFyZW50KSB7IGlmICgndmlzaWJsZScgaW4gcCkgcC52aXNpYmxlID0gdHJ1ZSB9XHJcbiAgbGV0IHRhcmdldDogYW55ID0gci5leHRlbnQgPyBuZXcgRXh0ZW50KHIuZXh0ZW50KSA6IG51bGxcclxuICBpZiAoIXRhcmdldCkgeyB0cnkgeyBhd2FpdCBseXIubG9hZCgpOyB0YXJnZXQgPSBseXIuZnVsbEV4dGVudCB9IGNhdGNoIChlKSB7fSB9XHJcbiAgaWYgKCF0YXJnZXQpIHJldHVyblxyXG4gIC8vIG9ydGhvcyBhcmUgb2Z0ZW4gaW4gVVRNOiBwdXQgdGhlIGV4dGVudCBpbiB0aGUgbWFwJ3MgY29vcmRpbmF0ZSBzeXN0ZW0gYmVmb3JlIHpvb21pbmdcclxuICBjb25zdCBzciA9IHRhcmdldC5zcGF0aWFsUmVmZXJlbmNlXHJcbiAgaWYgKHNyICYmICFzci5lcXVhbHModmlldy5zcGF0aWFsUmVmZXJlbmNlKSAmJiAhKHNyLmlzV0dTODQgfHwgc3IuaXNXZWJNZXJjYXRvcikpIHtcclxuICAgIHRyeSB7IGlmICghcHJvamVjdE9wZXJhdG9yLmlzTG9hZGVkKCkpIGF3YWl0IHByb2plY3RPcGVyYXRvci5sb2FkKCk7IHRhcmdldCA9IHByb2plY3RPcGVyYXRvci5leGVjdXRlKHRhcmdldCwgdmlldy5zcGF0aWFsUmVmZXJlbmNlKSB9IGNhdGNoIChlKSB7IHRhcmdldCA9IG51bGwgfVxyXG4gIH1cclxuICBpZiAodGFyZ2V0KSBhd2FpdCB2aWV3LmdvVG8odGFyZ2V0LmV4cGFuZCA/IHRhcmdldC5leHBhbmQoMS4xKSA6IHRhcmdldClcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gc2hvd1BvaW50ICh2aWV3OiBhbnksIHI6IGFueSkge1xyXG4gIGNvbnN0IHB0ID0gbmV3IFBvaW50KHIucG9pbnQpXHJcbiAgbWFya3MuZm9yRWFjaChnID0+IHZpZXcuZ3JhcGhpY3MucmVtb3ZlKGcpKVxyXG4gIG1hcmtzID0gW1xyXG4gICAgbmV3IEdyYXBoaWMoeyBnZW9tZXRyeTogcHQsIHN5bWJvbDogeyB0eXBlOiAnc2ltcGxlLW1hcmtlcicsIHN0eWxlOiAnY2lyY2xlJywgc2l6ZTogMTgsIGNvbG9yOiBbMjM2LCAzNSwgNDEsIDAuOV0sIG91dGxpbmU6IHsgY29sb3I6IFsyNTUsIDI1NSwgMjU1XSwgd2lkdGg6IDIgfSB9IGFzIGFueSB9KSxcclxuICAgIG5ldyBHcmFwaGljKHsgZ2VvbWV0cnk6IHB0LCBzeW1ib2w6IHsgdHlwZTogJ3RleHQnLCB0ZXh0OiBTdHJpbmcoci5sYWJlbCB8fCAnJyksIGNvbG9yOiAnd2hpdGUnLCBoYWxvQ29sb3I6IFswLCAwLCAwLCAwLjg1XSwgaGFsb1NpemU6IDIsIHlvZmZzZXQ6IDE4LCBmb250OiB7IHNpemU6IDEzLCB3ZWlnaHQ6ICdib2xkJyB9IH0gYXMgYW55IH0pXHJcbiAgXVxyXG4gIG1hcmtzLmZvckVhY2goZyA9PiB2aWV3LmdyYXBoaWNzLmFkZChnKSlcclxuICBhd2FpdCB2aWV3LmdvVG8oeyB0YXJnZXQ6IHB0LCBzY2FsZTogMjUwMCB9KVxyXG59XHJcblxyXG4vKiogUnVuIGEgcGFya2VkIHJlcXVlc3Qgb24gdGhpcyB2aWV3IChuby1vcCB3aGVuIHRoZXJlIGlzIG5vbmUsIGl0J3Mgc3RhbGUsIG9yIGFub3RoZXIgbWFwIHRvb2sgaXQpLiAqL1xyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcnVuU2hvd09uTWFwICh2aWV3OiBhbnkpOiBQcm9taXNlPHZvaWQ+IHtcclxuICBjb25zdCB3ID0gd2luZG93IGFzIGFueVxyXG4gIGNvbnN0IHIgPSB3Ll9fd3JpU2hvd09uTWFwXHJcbiAgaWYgKCF2aWV3IHx8ICFyIHx8IERhdGUubm93KCkgLSAoci5hdCB8fCAwKSA+IE1BWF9BR0VfTVMpIHJldHVyblxyXG4gIHcuX193cmlTaG93T25NYXAgPSBudWxsXHJcbiAgdHJ5IHtcclxuICAgIGF3YWl0IHZpZXcud2hlbigpXHJcbiAgICBpZiAoci5raW5kID09PSAnb3J0aG8nICYmIHIudXJsKSBhd2FpdCBzaG93T3J0aG8odmlldywgcilcclxuICAgIGVsc2UgaWYgKHIua2luZCA9PT0gJ3BvaW50JyAmJiByLnBvaW50KSBhd2FpdCBzaG93UG9pbnQodmlldywgcilcclxuICB9IGNhdGNoIChlKSB7IGNvbnNvbGUud2FybignW2luY2lkZW50LXNjb3BlXSBzaG93IG9uIG1hcCcsIChlIGFzIGFueSk/Lm1lc3NhZ2UgfHwgZSkgfVxyXG59XHJcbiIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX0dyYXBoaWNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9XZWJNYXBfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9jb3JlX3JlYWN0aXZlVXRpbHNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9nZW9tZXRyeV9FeHRlbnRfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9nZW9tZXRyeV9Qb2ludF9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2dlb21ldHJ5X29wZXJhdG9yc19wcm9qZWN0T3BlcmF0b3JfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9nZW9tZXRyeV9zdXBwb3J0X3dlYk1lcmNhdG9yVXRpbHNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9sYXllcnNfR3JvdXBMYXllcl9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2xheWVyc19JbWFnZXJ5TGF5ZXJfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9sYXllcnNfSW1hZ2VyeVRpbGVMYXllcl9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX3JlcXVlc3RfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9hcmNnaXNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9jb3JlX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX19lbW90aW9uX3JlYWN0X2pzeF9ydW50aW1lX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDaGVjayBpZiBtb2R1bGUgZXhpc3RzIChkZXZlbG9wbWVudCBvbmx5KVxuXHRpZiAoX193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0gPT09IHVuZGVmaW5lZCkge1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIG1vZHVsZUlkICsgXCInXCIpO1xuXHRcdGUuY29kZSA9ICdNT0RVTEVfTk9UX0ZPVU5EJztcblx0XHR0aHJvdyBlO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCIvKipcclxuICogSW5jaWRlbnQgUGlja2VyIChpbmNpZGVudC1zY29wZSkg4oCUIHJ1bnRpbWUuIFBoYXNlIDMgb2YgdGhlIHdpbnRlciBvdmVyaGF1bDpcclxuICogc2V2ZXJhbCBpbmNpZGVudHMgb3BlbiBhdCBvbmNlLCBvbmUgYXBwIGJ1aWxkLlxyXG4gKlxyXG4gKiBPbmUgaW52aXNpYmxlIGluc3RhbmNlIHBlciBpbmNpZGVudCBtYXAsIGJvdW5kIHRvIHRoZSBtYXAgd2lkZ2V0IChzYW1lIDFweFxyXG4gKiBzbG90IHBhdHRlcm4gYXMgd3JpLW1hcC1ndWFyZCkuIEl0IHB1dHMgYSBjaGlwIG9uIHRoZSBtYXAgKFwiMjYxMG9wZW4g4pa+XCIpIGFuZDpcclxuICpcclxuICogMS4gTGlzdHMgdGhlIE9QRU4gaW5jaWRlbnRzIGZyb20gdGhlIFdSSSBpbmNpZGVudCByZWdpc3RyeVxyXG4gKiAgICAoV1JJX0luY2lkZW50X09wc19maWVsZF92aWV3LzA6IGFjdGl2YXRpbmcgfCBhY3RpdmUgfCBzdGFuZGJ5KSwgb3B0aW9uYWxseVxyXG4gKiAgICBsaW1pdGVkIHRvIG9uZSBjbGllbnQgKGNvbmZpZy5jbGllbnRGaWx0ZXIg4oCUIHRoZSBjbGllbnQgdmlld2VycykuXHJcbiAqIDIuIERlY2lkZXMgdGhlIGluY2lkZW50IHRoaXMgbWFwIHNob3dzOiA/aW5jaWRlbnQ9PGlkfHByb2plY3Qga2V5PiBpbiB0aGUgVVJMLFxyXG4gKiAgICBlbHNlIHRoaXMgZGV2aWNlJ3MgbGFzdCBwaWNrIChsb2NhbFN0b3JhZ2UsIGlmIHN0aWxsIG9wZW4pLCBlbHNlIHRoZVxyXG4gKiAgICBwcmltYXJ5IGluY2lkZW50IChpc19wcmltYXJ5ID0gJ3llcycpLCBlbHNlIHdoYXRldmVyIHRoZSB3ZWIgbWFwIHdhc1xyXG4gKiAgICBmaWx0ZXJlZCB0byBieSB0aGUgYWN0aXZhdGlvbiBydW5uZXIgKG5vIGNoYW5nZSBhdCBhbGwpLlxyXG4gKiAzLiBBcHBsaWVzIGl0IHRvIHRoZSBMSVZFIG1hcDogZXZlcnkgbGF5ZXIgd2hvc2UgZGVmaW5pdGlvbkV4cHJlc3Npb24gaG9sZHNcclxuICogICAgYSBwcm9qZWN0LXN0eWxlIGZpbHRlciBnZXRzIHRoYXQgdmFsdWUgcmV3cml0dGVuIHRvIHRoZSBpbmNpZGVudCdzXHJcbiAqICAgIHByb2plY3Rfa2V5IOKAlCB0aGUgc2FtZSBmaWVsZHMgYW5kIHRoZSBzYW1lIHJld3JpdGUgYXMgdGhlIGFjdGl2YXRpb25cclxuICogICAgcnVubmVyICh3cmktaW5jaWRlbnQtc2V0dXAvcmVmcmVzaF9pbmNpZGVudF9tYXAucHkgUFJPSkVDVF9GSUVMRFMpLCBzbyBhXHJcbiAqICAgIHBpY2sgbG9va3MgZXhhY3RseSBsaWtlIGFuIGFjdGl2YXRpb24sIHdpdGhvdXQgdG91Y2hpbmcgdGhlIHdlYiBtYXAuXHJcbiAqIDQuIENsaWVudCBsYXllciBwYWNrcyAoY29uZmlnLnBhY2tzID0geyBjbGllbnQ6IHdlYk1hcEl0ZW1JZCB9KTogd2hlbiB0aGVcclxuICogICAgaW5jaWRlbnQncyBjbGllbnQgaGFzIGEgcGFjaywgdGhhdCBjbGllbnQncyBtYXAgaXMgcmVhZCBhbmQgdGhlIGxheWVycyB0aGVcclxuICogICAgYmFzZSBtYXAgZG9lcyBub3QgYWxyZWFkeSBjYXJyeSAoVEZSLCByaXZlciBjbG9zdXJlcywgaGF6bWF0IHpvbmVzLCBjbGllbnRcclxuICogICAgYXNzZXRzIC4uLikgYXJlIGFkZGVkIGluIGEgXCI8Q0xJRU5UPiBsYXllcnNcIiBncm91cCwgZmlsdGVyZWQgbGlrZSB0aGUgcmVzdC5cclxuICogICAgU3dpdGNoaW5nIHRvIGFub3RoZXIgY2xpZW50J3MgaW5jaWRlbnQgc3dhcHMgdGhlIGdyb3VwLlxyXG4gKiA1LiBUZWxscyBldmVyeW9uZSBlbHNlOiB3aW5kb3cuX193cmlJbmNpZGVudCwgYSAnd3JpLWluY2lkZW50LWNoYW5nZScgd2luZG93XHJcbiAqICAgIGV2ZW50LCBhbmQgYSB7dHlwZTond3JpLWluY2lkZW50J30gcG9zdE1lc3NhZ2UgdG8gc2FtZS1vcmlnaW4gcGFuZWxzXHJcbiAqICAgIChJbmNpZGVudCBCb2FyZCwgRHJvbmUgT3J0aG9zLCAzNjAgUGFub3JhbWFzKS4gd3JpLW1hcC1ndWFyZCByZWFkcyBpdCB0b1xyXG4gKiAgICBrZWVwIGl0cyBcImluY2lkZW50IHN3aXRjaGVkIOKAlCByZWxvYWRcIiBiYW5uZXIgZm9yIHJlYWwgYWN0aXZhdGlvbnMgb25seS5cclxuICpcclxuICogM2IuIFRoZSBzYW1lIHJld3JpdGUgb24gdGhlIGFwcCdzIGRhdGEgc291cmNlcyB1bmRlciB0aGF0IHdlYiBtYXAsIHNvIHRoZVxyXG4gKiAgICBUYWJsZSAvIExpc3Qgd2lkZ2V0cyBmb2xsb3cgdGhlIHBpY2sgdG9vIChhcHBseURhdGFTb3VyY2VzKS5cclxuICpcclxuICogTm90aGluZyBpcyB3cml0dGVuIGFueXdoZXJlOiBhIHBpY2sgb25seSBjaGFuZ2VzIHRoaXMgYnJvd3NlcidzIHZpZXcuXHJcbiAqIExpbWl0YXRpb25zIChkb2N1bWVudGVkLCBQaGFzZSAzKTogZHJvbmUgb3J0aG9zIHN0YXkgdGhvc2Ugb2YgdGhlIHdlYiBtYXAnc1xyXG4gKiBpbmNpZGVudDsgbGF5ZXJzIHdpdGggTk8gcHJvamVjdCBmaWx0ZXIgb24gdGhlIGJhc2UgbWFwIChhcyB0b2RheSkgc2hvd1xyXG4gKiBldmVyeSBpbmNpZGVudDsgdGhlIHNwaWxsLXRyYWNlIGF1dG8tbG9hZCByZS1yZWFkcyBvbiBpdHMgbmV4dCBvcGVuLlxyXG4gKi9cclxuaW1wb3J0IHsgUmVhY3QsIFJlYWN0RE9NLCBTZXNzaW9uTWFuYWdlciwgRGF0YVNvdXJjZU1hbmFnZXIsIGdldEFwcFN0b3JlLCB0eXBlIEFsbFdpZGdldFByb3BzIH0gZnJvbSAnamltdS1jb3JlJ1xyXG5pbXBvcnQgeyBKaW11TWFwVmlld0NvbXBvbmVudCwgdHlwZSBKaW11TWFwVmlldyB9IGZyb20gJ2ppbXUtYXJjZ2lzJ1xyXG5pbXBvcnQgZXNyaVJlcXVlc3QgZnJvbSAnZXNyaS9yZXF1ZXN0J1xyXG5pbXBvcnQgV2ViTWFwIGZyb20gJ2VzcmkvV2ViTWFwJ1xyXG5pbXBvcnQgR3JvdXBMYXllciBmcm9tICdlc3JpL2xheWVycy9Hcm91cExheWVyJ1xyXG5pbXBvcnQgeyB3YXRjaCB9IGZyb20gJ2VzcmkvY29yZS9yZWFjdGl2ZVV0aWxzJ1xyXG5pbXBvcnQgSW1hZ2VyeUxheWVyIGZyb20gJ2VzcmkvbGF5ZXJzL0ltYWdlcnlMYXllcidcclxuaW1wb3J0IEltYWdlcnlUaWxlTGF5ZXIgZnJvbSAnZXNyaS9sYXllcnMvSW1hZ2VyeVRpbGVMYXllcidcclxuaW1wb3J0IFBvaW50IGZyb20gJ2VzcmkvZ2VvbWV0cnkvUG9pbnQnXHJcbmltcG9ydCB7IEtleVBsYWNlcywgS0VZX1BMQUNFU19DU1MgfSBmcm9tICcuL2tleS1wbGFjZXMnXHJcbmltcG9ydCB7IHJ1blNob3dPbk1hcCB9IGZyb20gJy4vc2hvdy1vbi1tYXAnXHJcbmltcG9ydCB7IFJlc291cmNlQmFyIH0gZnJvbSAnLi9yZXNvdXJjZS1iYXInXHJcbmltcG9ydCB7IGdhc1VybEZvciB9IGZyb20gJy4vZ2FzLWxpbmtzJ1xyXG5pbXBvcnQgeyBQUk9KRUNUX0ZJTFRFUl9SRSwgcmV3cml0ZUZpbHRlciwgaGFzUHJvamVjdEZpbHRlciwgYXBwbHlEYXRhU291cmNlcyB9IGZyb20gJy4vZmlsdGVycydcclxuZXhwb3J0IHsgcmV3cml0ZUZpbHRlciB9XHJcblxyXG5pbnRlcmZhY2UgQ29uZmlnIHtcclxuICBpbmNpZGVudHNVcmw/OiBzdHJpbmdcclxuICBjbGllbnRGaWx0ZXI/OiBzdHJpbmcgICAgICAgICAgICAgICAgIC8vICdibnNmJyB8ICd1cCcgfCAnbXR3eScgfCAnd3JpJyDigJQgY2xpZW50IHZpZXdlcnNcclxuICBwYWNrcz86IHsgW2NsaWVudDogc3RyaW5nXTogc3RyaW5nIH0gIC8vIGNsaWVudCBjb2RlIC0+IHdlYiBtYXAgaXRlbSBpZFxyXG4gIHBhY2tTa2lwPzogeyBbY2xpZW50OiBzdHJpbmddOiBzdHJpbmdbXSB9ICAvLyBjbGllbnQgY29kZSAtPiBzZXJ2aWNlIG5hbWVzIG5ldmVyIGFkZGVkIChzYW1lIGNvbnRlbnQgYXMgYSBiYXNlIGxheWVyIHVuZGVyIGFub3RoZXIgc2VydmljZSlcclxuICBwb3NpdGlvbj86IHN0cmluZyAgICAgICAgICAgICAgICAgICAgIC8vIHZpZXcudWkgcG9zaXRpb24gZm9yIHRoZSBjaGlwXHJcbiAgb2Zmc2V0VG9wPzogbnVtYmVyICAgICAgICAgICAgICAgICAgICAvLyBweCB0byBjbGVhciBhbiBvdmVybGF5IGFib3ZlIHRoZSBtYXAgKEZpZWxkIEFwcCBzZWFyY2ggYmFyKVxyXG4gIHBob25lUG9zaXRpb24/OiBzdHJpbmcgICAgICAgICAgICAgICAgLy8gcG9zaXRpb24gd2hlbiB0aGUgbWFwIGlzIG5hcnJvd2VyIHRoYW4gNjAwIHB4ICh2aWV3ZXJzOiB0aGVpciB0b29sIGNvbHVtbiBzaXRzIHRvcC1yaWdodClcclxuICB6b29tU2NhbGU/OiBudW1iZXJcclxuICBwb2xsTXM/OiBudW1iZXJcclxuICBrZXlQbGFjZXM/OiBib29sZWFuICAgICAgICAgICAgICAgICAgIC8vIEZpZWxkIEFwcDogYSBcIktleSBwbGFjZXNcIiBsaXN0IHVuZGVyIHRoZSBjaGlwIChiYXRjaCA3KVxyXG4gIHJlc291cmNlQmFyPzogYm9vbGVhbiAgICAgICAgICAgICAgICAgLy8gcmVzcG9uc2Ugdmlld2VyczogdGhlIG9uLXNpdGUgcmVzb3VyY2VzIHN0cmlwIGFjcm9zcyB0aGUgdG9wIG9mIHRoZSBtYXAgKDIwMjYtMTEtMTQpXHJcbiAgcmVzb3VyY2VMYXllclRpdGxlPzogc3RyaW5nICAgICAgICAgICAvLyByZWdleCBmb3IgdGhhdCBsYXllcidzIHRpdGxlIGluIHRoZSBtYXAgKGRlZmF1bHQgXCJpbmNpZGVudCByZXNvdXJjZXNcIilcclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBJbmNpZGVudCB7XHJcbiAgaW5jaWRlbnRfaWQ6IHN0cmluZ1xyXG4gIGluY2lkZW50X25hbWU6IHN0cmluZ1xyXG4gIHByb2plY3Rfa2V5OiBzdHJpbmdcclxuICBjbGllbnQ6IHN0cmluZ1xyXG4gIHN0YXR1czogc3RyaW5nXHJcbiAgaXNfcHJpbWFyeTogYm9vbGVhblxyXG4gIHdlYm1hcF9pZDogc3RyaW5nXHJcbiAgbGF0OiBudW1iZXIgfCBudWxsXHJcbiAgbG9uOiBudW1iZXIgfCBudWxsXHJcbn1cclxuXHJcbmNvbnN0IFRBRyA9ICdbaW5jaWRlbnQtc2NvcGVdJ1xyXG5jb25zdCBERUZBVUxUX1VSTCA9ICdodHRwczovL3NlcnZpY2VzNi5hcmNnaXMuY29tL0ppNzlsV0dSNUIzM0xoWTcvYXJjZ2lzL3Jlc3Qvc2VydmljZXMvV1JJX0luY2lkZW50X09wc19maWVsZF92aWV3L0ZlYXR1cmVTZXJ2ZXIvMCdcclxuY29uc3QgUElDS19LRVkgPSAnd3JpX2luY2lkZW50X3Njb3BlJ1xyXG5jb25zdCBQQUNLX1BSRUZJWCA9ICd3cmlfcGFja18nXHJcbmNvbnN0IERFRkFVTFRfUE9MTF9NUyA9IDEyMDAwMFxyXG5jb25zdCBPUkdfSUQgPSAnSmk3OWxXR1I1QjMzTGhZNydcclxuY29uc3QgT1JUSE9fUFJFRklYID0gJ29ydGhvXydcclxuY29uc3QgT1ZFUkZMSUdIVFMgPSAnT3ZlcmZsaWdodHMnXHJcbi8vIHNhbWUgcGhvbmUgcnVsZSBhcyB3cmktbWFwLWd1YXJkIC8gb3J0aG8tdHJpbTogbGVnYWN5IHRpbGVkIChMRVJDKSBvcnRob3Mgc3RheSBvZmYgYW5kIHNjYWxlLWdhdGVkXHJcbmNvbnN0IFBIT05FX09SVEhPX01JTl9TQ0FMRSA9IDUwMDBcclxuY29uc3QgaXNQaG9uZSA9ICgpOiBib29sZWFuID0+IHtcclxuICB0cnkgeyByZXR1cm4gd2luZG93Lm1hdGNoTWVkaWEoJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcyAmJiBNYXRoLm1pbih3aW5kb3cuc2NyZWVuLndpZHRoLCB3aW5kb3cuc2NyZWVuLmhlaWdodCkgPD0gODIwIH0gY2F0Y2ggKGUpIHsgcmV0dXJuIGZhbHNlIH1cclxufVxyXG5cclxuLyoqIE1vc3QgY29tbW9uIHByb2plY3Qtc3R5bGUgdmFsdWUgb24gdGhlIGxpdmUgbWFwICh3aGF0IHRoZSBydW5uZXIgbGFzdCBzZXQpLiAqL1xyXG5mdW5jdGlvbiBsaXZlVmFsdWUgKHZpZXc6IGFueSk6IHN0cmluZyB7XHJcbiAgY29uc3QgbjogeyBbdjogc3RyaW5nXTogbnVtYmVyIH0gPSB7fVxyXG4gIHRyeSB7XHJcbiAgICB2aWV3Lm1hcC5hbGxMYXllcnMudG9BcnJheSgpLmZvckVhY2goKGw6IGFueSkgPT4ge1xyXG4gICAgICBjb25zdCBkZSA9IGw/LmRlZmluaXRpb25FeHByZXNzaW9uXHJcbiAgICAgIGlmICghZGUpIHJldHVyblxyXG4gICAgICBQUk9KRUNUX0ZJTFRFUl9SRS5sYXN0SW5kZXggPSAwXHJcbiAgICAgIGxldCBtOiBSZWdFeHBFeGVjQXJyYXkgfCBudWxsXHJcbiAgICAgIHdoaWxlICgobSA9IFBST0pFQ1RfRklMVEVSX1JFLmV4ZWMoZGUpKSkgeyBpZiAobVszXSkgblttWzNdXSA9IChuW21bM11dIHx8IDApICsgMSB9XHJcbiAgICB9KVxyXG4gIH0gY2F0Y2ggKGUpIHt9XHJcbiAgbGV0IGJlc3QgPSAnJywgYmVzdE4gPSAwXHJcbiAgT2JqZWN0LmtleXMobikuZm9yRWFjaCh2ID0+IHsgaWYgKG5bdl0gPiBiZXN0TikgeyBiZXN0ID0gdjsgYmVzdE4gPSBuW3ZdIH0gfSlcclxuICByZXR1cm4gYmVzdFxyXG59XHJcblxyXG5mdW5jdGlvbiBhcHBseUZpbHRlciAobGF5ZXJzOiBhbnlbXSwgdmFsdWU6IHN0cmluZyk6IG51bWJlciB7XHJcbiAgbGV0IG4gPSAwXHJcbiAgbGF5ZXJzLmZvckVhY2gobCA9PiB7XHJcbiAgICBjb25zdCBkZSA9IGw/LmRlZmluaXRpb25FeHByZXNzaW9uXHJcbiAgICBpZiAoIWhhc1Byb2plY3RGaWx0ZXIoZGUpKSByZXR1cm5cclxuICAgIGNvbnN0IG5kID0gcmV3cml0ZUZpbHRlcihkZSwgdmFsdWUpXHJcbiAgICBpZiAobmQgIT09IGRlKSB7IHRyeSB7IGwuZGVmaW5pdGlvbkV4cHJlc3Npb24gPSBuZDsgbisrIH0gY2F0Y2ggKGUpIHt9IH1cclxuICB9KVxyXG4gIHJldHVybiBuXHJcbn1cclxuXHJcbmNvbnN0IG5vcm0gPSAodjogYW55KSA9PiBTdHJpbmcodiA9PSBudWxsID8gJycgOiB2KS50cmltKCkudG9Mb3dlckNhc2UoKVxyXG5cclxuZnVuY3Rpb24gYWxsRGF0YVNvdXJjZXMgKCk6IHsgW2lkOiBzdHJpbmddOiBhbnkgfSB7XHJcbiAgdHJ5IHsgcmV0dXJuIChEYXRhU291cmNlTWFuYWdlci5nZXRJbnN0YW5jZSgpLmdldERhdGFTb3VyY2VzKCkgYXMgYW55KSB8fCB7fSB9IGNhdGNoIChlKSB7IHJldHVybiB7fSB9XHJcbn1cclxuXHJcbi8qKiBTZXJ2aWNlIHJvb3QgKFwi4oCmL3Jlc3Qvc2VydmljZXMvTmFtZS9GZWF0dXJlU2VydmVyXCIpIG9mIGEgbGF5ZXIgdXJsLCBhcyB3cml0dGVuLiAqL1xyXG5mdW5jdGlvbiBzZXJ2aWNlUm9vdFJhdyAodXJsOiBhbnkpOiBzdHJpbmcge1xyXG4gIGNvbnN0IG0gPSAvXiguKlxcL3Jlc3RcXC9zZXJ2aWNlc1xcLyg/OlteL10rXFwvKT9bXi9dK1xcLyg/OkZlYXR1cmV8TWFwfEltYWdlfFZlY3RvclRpbGUpU2VydmVyKS9pLmV4ZWMoU3RyaW5nKHVybCB8fCAnJykpXHJcbiAgcmV0dXJuIG0gPyBtWzFdIDogJydcclxufVxyXG4vKiogU2FtZSwgbG93ZXItY2FzZWQ6IGZvciBjb21wYXJpbmcgKHRoZSBvcmcgcGF0aCBpcyBjYXNlLXNlbnNpdGl2ZSwgc28gbmV2ZXIgcmVxdWVzdCBpdCkuICovXHJcbmNvbnN0IHNlcnZpY2VSb290ID0gKHVybDogYW55KTogc3RyaW5nID0+IHNlcnZpY2VSb290UmF3KHVybCkudG9Mb3dlckNhc2UoKVxyXG5mdW5jdGlvbiBzZXJ2aWNlTmFtZSAodXJsOiBhbnkpOiBzdHJpbmcge1xyXG4gIGNvbnN0IG0gPSAvXFwvc2VydmljZXNcXC8oPzpbXi9dK1xcLyk/KFteL10rKVxcLyg/OkZlYXR1cmV8TWFwfEltYWdlfFZlY3RvclRpbGUpU2VydmVyL2kuZXhlYyhTdHJpbmcodXJsIHx8ICcnKSlcclxuICByZXR1cm4gbSA/IG1bMV0udG9Mb3dlckNhc2UoKSA6ICcnXHJcbn1cclxuXHJcbmFzeW5jIGZ1bmN0aW9uIGZldGNoSW5jaWRlbnRzICh1cmw6IHN0cmluZywgY2xpZW50RmlsdGVyOiBzdHJpbmcpOiBQcm9taXNlPEluY2lkZW50W10+IHtcclxuICBsZXQgd2hlcmUgPSBcImluY2lkZW50X3N0YXR1cyBJTiAoJ2FjdGl2YXRpbmcnLCdhY3RpdmUnLCdzdGFuZGJ5JylcIlxyXG4gIGlmIChjbGllbnRGaWx0ZXIpIHdoZXJlICs9IGAgQU5EIGNsaWVudCA9ICcke2NsaWVudEZpbHRlci5yZXBsYWNlKC8nL2csICcnKX0nYFxyXG4gIGNvbnN0IHJlczogYW55ID0gYXdhaXQgZXNyaVJlcXVlc3QoYCR7dXJsLnJlcGxhY2UoL1xcLyskLywgJycpfS9xdWVyeWAsIHtcclxuICAgIHF1ZXJ5OiB7XHJcbiAgICAgIGY6ICdqc29uJywgd2hlcmUsIG91dEZpZWxkczogJ2luY2lkZW50X2lkLGluY2lkZW50X25hbWUscHJvamVjdF9rZXksY2xpZW50LGluY2lkZW50X3N0YXR1cyxpc19wcmltYXJ5LHdlYm1hcF9pZCxkYXRlX29wZW5lZCcsXHJcbiAgICAgIHJldHVybkdlb21ldHJ5OiB0cnVlLCBvdXRTUjogNDMyNiwgb3JkZXJCeUZpZWxkczogJ2RhdGVfb3BlbmVkIERFU0MnLCBfd3JpOiBEYXRlLm5vdygpXHJcbiAgICB9LFxyXG4gICAgcmVzcG9uc2VUeXBlOiAnanNvbidcclxuICB9KVxyXG4gIHJldHVybiAoKHJlcz8uZGF0YT8uZmVhdHVyZXMpIHx8IFtdKVxyXG4gICAgLm1hcCgoZjogYW55KSA9PiB7XHJcbiAgICAgIGNvbnN0IGEgPSBmLmF0dHJpYnV0ZXMgfHwge31cclxuICAgICAgY29uc3QgZyA9IGYuZ2VvbWV0cnkgfHwge31cclxuICAgICAgcmV0dXJuIHtcclxuICAgICAgICBpbmNpZGVudF9pZDogU3RyaW5nKGEuaW5jaWRlbnRfaWQgfHwgJycpLFxyXG4gICAgICAgIGluY2lkZW50X25hbWU6IFN0cmluZyhhLmluY2lkZW50X25hbWUgfHwgJycpLFxyXG4gICAgICAgIHByb2plY3Rfa2V5OiBTdHJpbmcoYS5wcm9qZWN0X2tleSB8fCBhLmluY2lkZW50X25hbWUgfHwgJycpLFxyXG4gICAgICAgIGNsaWVudDogbm9ybShhLmNsaWVudCksXHJcbiAgICAgICAgc3RhdHVzOiBTdHJpbmcoYS5pbmNpZGVudF9zdGF0dXMgfHwgJycpLFxyXG4gICAgICAgIGlzX3ByaW1hcnk6IGEuaXNfcHJpbWFyeSA9PT0gJ3llcycsXHJcbiAgICAgICAgd2VibWFwX2lkOiBTdHJpbmcoYS53ZWJtYXBfaWQgfHwgJycpLFxyXG4gICAgICAgIGxhdDogTnVtYmVyLmlzRmluaXRlKGcueSkgPyBnLnkgOiBudWxsLFxyXG4gICAgICAgIGxvbjogTnVtYmVyLmlzRmluaXRlKGcueCkgPyBnLnggOiBudWxsXHJcbiAgICAgIH0gYXMgSW5jaWRlbnRcclxuICAgIH0pXHJcbiAgICAvLyBERVYncyBwZXJtYW5lbnQgZHJpbGwgZml4dHVyZXMgYXJlIHRlc3Qgcmlncywgbm90IGluY2lkZW50cyBjcmV3cyBwaWNrXHJcbiAgICAuZmlsdGVyKChyOiBJbmNpZGVudCkgPT4gci5pbmNpZGVudF9pZCAmJiByLnByb2plY3Rfa2V5ICYmIHIuaW5jaWRlbnRfaWQuaW5kZXhPZignRFJJTEwtREVWLScpICE9PSAwKVxyXG59XHJcblxyXG4vLyBUaGUgcGhvbmUncyBpbmNpZGVudCBjaG9pY2UsIHNoYXJlZCBieSBldmVyeSBXUkkgYXBwIG9uIHRoaXMgb3JpZ2luIChpbmNpZGVudC1nYXRlLmpzKTpcclxuLy8geyBpZCwga2V5LCBuYW1lLCBjbGllbnQsIGF0LCBleHBpcmVzLCBob3cgfS4gVmFsaWQgdW50aWwgaXQgZXhwaXJlcyAoMyBhbSkuXHJcbmNvbnN0IENIT0lDRV9LRVkgPSAnd3JpX2luY2lkZW50X2Nob2ljZSdcclxuZnVuY3Rpb24gcmVhZENob2ljZSAoKTogYW55IHtcclxuICB0cnkgeyBjb25zdCBjID0gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbShDSE9JQ0VfS0VZKSB8fCAnbnVsbCcpOyByZXR1cm4gYyAmJiBjLmlkICYmIGMuZXhwaXJlcyA+IERhdGUubm93KCkgPyBjIDogbnVsbCB9IGNhdGNoIChlKSB7IHJldHVybiBudWxsIH1cclxufVxyXG5mdW5jdGlvbiByZWFkUGljayAoKTogc3RyaW5nIHtcclxuICB0cnkge1xyXG4gICAgY29uc3QgbSA9IC9bPyZdaW5jaWRlbnQ9KFteJiNdKykvLmV4ZWMobG9jYXRpb24uc2VhcmNoKVxyXG4gICAgaWYgKG0pIHJldHVybiBkZWNvZGVVUklDb21wb25lbnQobVsxXS5yZXBsYWNlKC9cXCsvZywgJyAnKSkudHJpbSgpXHJcbiAgfSBjYXRjaCAoZSkge31cclxuICBjb25zdCBjID0gcmVhZENob2ljZSgpXHJcbiAgaWYgKGMpIHJldHVybiBjLmlkXHJcbiAgdHJ5IHsgcmV0dXJuIChKU09OLnBhcnNlKGxvY2FsU3RvcmFnZS5nZXRJdGVtKFBJQ0tfS0VZKSB8fCAnbnVsbCcpIHx8IHt9KS5pZCB8fCAnJyB9IGNhdGNoIChlKSB7IHJldHVybiAnJyB9XHJcbn1cclxuY29uc3QgdXJsUGlubmVkID0gKCk6IGJvb2xlYW4gPT4geyB0cnkgeyByZXR1cm4gL1s/Jl1pbmNpZGVudD1bXiYjXSsvLnRlc3QobG9jYXRpb24uc2VhcmNoKSB9IGNhdGNoIChlKSB7IHJldHVybiBmYWxzZSB9IH1cclxuZnVuY3Rpb24gc2F2ZVBpY2sgKGluYzogSW5jaWRlbnQgfCBudWxsKSB7XHJcbiAgdHJ5IHtcclxuICAgIGlmIChpbmMpIGxvY2FsU3RvcmFnZS5zZXRJdGVtKFBJQ0tfS0VZLCBKU09OLnN0cmluZ2lmeSh7IGlkOiBpbmMuaW5jaWRlbnRfaWQsIGtleTogaW5jLnByb2plY3Rfa2V5LCBhdDogRGF0ZS5ub3coKSB9KSlcclxuICAgIGVsc2UgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oUElDS19LRVkpXHJcbiAgfSBjYXRjaCAoZSkge31cclxuICAvLyBhIHBpY2sgb24gdGhlIG1hcCBpcyB0aGUgcGhvbmUncyBjaG9pY2UgdG9vIChjaGVjay1pbiwgYm9hcmQsIHVwbG9hZHMgZm9sbG93IGl0KVxyXG4gIGlmIChpbmMpIHtcclxuICAgIGNvbnN0IGc6IGFueSA9ICh3aW5kb3cgYXMgYW55KS53cmlJbmNpZGVudENob2ljZVxyXG4gICAgaWYgKGcgJiYgZy5zZXQpIHsgdHJ5IHsgZy5zZXQoaW5jLCAnbWFwJykgfSBjYXRjaCAoZSkge30gfSBlbHNlIHtcclxuICAgICAgdHJ5IHtcclxuICAgICAgICBjb25zdCBkID0gbmV3IERhdGUoKTsgZC5zZXRIb3VycygzLCAwLCAwLCAwKTsgaWYgKGQuZ2V0VGltZSgpIDw9IERhdGUubm93KCkpIGQuc2V0RGF0ZShkLmdldERhdGUoKSArIDEpXHJcbiAgICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oQ0hPSUNFX0tFWSwgSlNPTi5zdHJpbmdpZnkoeyBpZDogaW5jLmluY2lkZW50X2lkLCBrZXk6IGluYy5wcm9qZWN0X2tleSwgbmFtZTogaW5jLmluY2lkZW50X25hbWUsXHJcbiAgICAgICAgICBjbGllbnQ6IGluYy5jbGllbnQsIGF0OiBEYXRlLm5vdygpLCBleHBpcmVzOiBkLmdldFRpbWUoKSwgaG93OiAnbWFwJyB9KSlcclxuICAgICAgfSBjYXRjaCAoZSkge31cclxuICAgIH1cclxuICB9XHJcbn1cclxuZnVuY3Rpb24gbWF0Y2hlcyAoaW5jOiBJbmNpZGVudCwgd2FudDogc3RyaW5nKTogYm9vbGVhbiB7XHJcbiAgY29uc3QgdyA9IG5vcm0od2FudClcclxuICByZXR1cm4gISF3ICYmIChub3JtKGluYy5pbmNpZGVudF9pZCkgPT09IHcgfHwgbm9ybShpbmMucHJvamVjdF9rZXkpID09PSB3IHx8IG5vcm0oaW5jLmluY2lkZW50X25hbWUpID09PSB3KVxyXG59XHJcblxyXG4vKipcclxuICogVGhlIEdBUyBkYXNoYm9hcmRzIChPcHMsIFJlc291cmNlIE1hbmFnZXIsIExvZ2lzdGljcywgU2FmZXR5LCBGaW5hbmNlLCBTaXQgU3RhdCkgdGFrZVxyXG4gKiA/aW5jaWRlbnQ9LiBQb2ludCBldmVyeSBkYXNoYm9hcmQgbGluayAvIGVtYmVkIG9uIHRoZSBwYWdlIGF0IHRoZSBpbmNpZGVudCBzaG93biwgYW5kXHJcbiAqIGtlZXAgZG9pbmcgaXQgZm9yIGJ1dHRvbnMgYW5kIGVtYmVkcyB0aGF0IHJlbmRlciBsYXRlciAoRXhCIG1vdW50cyBwYWdlcyBsYXppbHkpLlxyXG4gKi9cclxubGV0IGdhc1ZhbHVlID0gJydcclxubGV0IGdhc09ic2VydmVyOiBNdXRhdGlvbk9ic2VydmVyIHwgbnVsbCA9IG51bGxcclxuLyoqIFRoZSBzaWduZWQtaW4gdmlld2VyJ3MgQXJjR0lTIHRva2VuICgnJyB3aGVuIG5vYm9keSBpcyBzaWduZWQgaW4pLiBPbmx5IHRoZSBHYXRld2F5IFFSIGNhcmQgZ2V0cyBpdC4gKi9cclxuY29uc3QgYXJjZ2lzVG9rZW4gPSAoKTogc3RyaW5nID0+IHsgdHJ5IHsgY29uc3QgeDogYW55ID0gU2Vzc2lvbk1hbmFnZXIuZ2V0SW5zdGFuY2UoKS5nZXRNYWluU2Vzc2lvbigpOyByZXR1cm4gKHggJiYgeC50b2tlbikgfHwgJycgfSBjYXRjaCAoZSkgeyByZXR1cm4gJycgfSB9XHJcbmZ1bmN0aW9uIHdpdGhJbmNpZGVudCAodTogc3RyaW5nKTogc3RyaW5nIHtcclxuICAvLyB0aGUgdG9rZW4gaXMgbG9va2VkIHVwIG9ubHkgZm9yIHRoZSBRUiBjYXJkLCBzbyBhIGRhc2hib2FyZCBsaW5rIG5ldmVyIGNvc3RzIGEgc2Vzc2lvbiByZWFkXHJcbiAgcmV0dXJuIGdhc1VybEZvcih1LCBnYXNWYWx1ZSwgL1s/Jl1hcGk9Z2F0ZXdheXFyKCZ8JCkvLnRlc3QodSkgPyBhcmNnaXNUb2tlbigpIDogJycpXHJcbn1cclxuZnVuY3Rpb24gcGF0Y2hHYXMgKCkge1xyXG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJ2FbaHJlZio9XCJzY3JpcHQuZ29vZ2xlLmNvbS9tYWNyb3Mvcy9cIl0nKS5mb3JFYWNoKChhOiBhbnkpID0+IHsgY29uc3QgbiA9IHdpdGhJbmNpZGVudChhLmhyZWYpOyBpZiAobiAhPT0gYS5ocmVmKSBhLmhyZWYgPSBuIH0pXHJcbiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnaWZyYW1lW3NyYyo9XCJzY3JpcHQuZ29vZ2xlLmNvbS9tYWNyb3Mvcy9cIl0nKS5mb3JFYWNoKChmOiBhbnkpID0+IHsgY29uc3QgbiA9IHdpdGhJbmNpZGVudChmLnNyYyk7IGlmIChuICE9PSBmLnNyYykgZi5zcmMgPSBuIH0pXHJcbn1cclxuZnVuY3Rpb24gcG9pbnREYXNoYm9hcmRzICh2YWx1ZTogc3RyaW5nKSB7XHJcbiAgZ2FzVmFsdWUgPSB2YWx1ZVxyXG4gIHBhdGNoR2FzKClcclxuICBpZiAoIWdhc09ic2VydmVyICYmIHR5cGVvZiBNdXRhdGlvbk9ic2VydmVyICE9PSAndW5kZWZpbmVkJykge1xyXG4gICAgbGV0IHQ6IGFueSA9IG51bGxcclxuICAgIGdhc09ic2VydmVyID0gbmV3IE11dGF0aW9uT2JzZXJ2ZXIoKCkgPT4geyBpZiAodCkgcmV0dXJuOyB0ID0gc2V0VGltZW91dCgoKSA9PiB7IHQgPSBudWxsOyBwYXRjaEdhcygpIH0sIDI1MCkgfSlcclxuICAgIGdhc09ic2VydmVyLm9ic2VydmUoZG9jdW1lbnQuYm9keSwgeyBjaGlsZExpc3Q6IHRydWUsIHN1YnRyZWU6IHRydWUsIGF0dHJpYnV0ZXM6IHRydWUsIGF0dHJpYnV0ZUZpbHRlcjogWydocmVmJywgJ3NyYyddIH0pXHJcbiAgfVxyXG59XHJcblxyXG5mdW5jdGlvbiBicm9hZGNhc3QgKGluYzogSW5jaWRlbnQgfCBudWxsLCBwaWNrZWQ6IGJvb2xlYW4sIG93bnNPcnRob3M6IGJvb2xlYW4pIHtcclxuICBpZiAoaW5jKSBwb2ludERhc2hib2FyZHMoaW5jLnByb2plY3Rfa2V5KVxyXG4gIGNvbnN0IHc6IGFueSA9IHdpbmRvdyBhcyBhbnlcclxuICAvLyBvd25zT3J0aG9zOiB0aGlzIHdpZGdldCwgbm90IHRoZSB3ZWIgbWFwLCBkZWNpZGVzIHdoaWNoIGRyb25lIG9ydGhvcyBzaG93ICh3cmktbWFwLWd1YXJkXHJcbiAgLy8gbGVhdmVzIGl0cyBvcnRobyBzeW5jIGFsb25lIHdoaWxlIGl0IGlzIHRydWUpXHJcbiAgdy5fX3dyaUluY2lkZW50ID0gaW5jID8gT2JqZWN0LmFzc2lnbih7fSwgaW5jLCB7IHBpY2tlZCwgb3duc09ydGhvcyB9KSA6IG51bGxcclxuICB0cnkgeyB3aW5kb3cuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQoJ3dyaS1pbmNpZGVudC1jaGFuZ2UnLCB7IGRldGFpbDogdy5fX3dyaUluY2lkZW50IH0pKSB9IGNhdGNoIChlKSB7fVxyXG4gIC8vIHNhbWUtb3JpZ2luIHBhbmVscyBhcmUgaWZyYW1lczsgYSBwYW5lbCB0aGF0IGxvYWRzIGxhdGVyIHJlYWRzIHdpbmRvdy50b3AuX193cmlJbmNpZGVudFxyXG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJ2lmcmFtZScpLmZvckVhY2goKGY6IGFueSkgPT4ge1xyXG4gICAgdHJ5IHsgZi5jb250ZW50V2luZG93Py5wb3N0TWVzc2FnZSh7IHR5cGU6ICd3cmktaW5jaWRlbnQnLCBpbmNpZGVudDogdy5fX3dyaUluY2lkZW50IH0sIGxvY2F0aW9uLm9yaWdpbikgfSBjYXRjaCAoZSkge31cclxuICB9KVxyXG59XHJcblxyXG5jb25zdCBDU1MgPSBgXHJcbi53cmktaXN7cG9zaXRpb246cmVsYXRpdmU7Zm9udDo2MDAgMTNweC8xLjIgLWFwcGxlLXN5c3RlbSxzeXN0ZW0tdWksXCJTZWdvZSBVSVwiLFJvYm90byxzYW5zLXNlcmlmO2NvbG9yOiNmMWY1Zjl9XHJcbi53cmktaXMtY2hpcHtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDo2cHg7Y29sb3I6I2YxZjVmOTtmb250OmluaGVyaXQ7YmFja2dyb3VuZDojMWYyOTMzO2JvcmRlcjoxcHggc29saWQgIzNlNGM1OTtib3JkZXItcmFkaXVzOjk5OXB4O3BhZGRpbmc6N3B4IDEycHg7Ym94LXNoYWRvdzowIDJweCAxMHB4IHJnYmEoMCwwLDAsLjQ1KTtjdXJzb3I6cG9pbnRlcjttYXgtd2lkdGg6MjQwcHh9XHJcbi53cmktaXMtY2hpcDpkaXNhYmxlZHtjdXJzb3I6ZGVmYXVsdH1cclxuLndyaS1pcy1kb3R7d2lkdGg6OHB4O2hlaWdodDo4cHg7Ym9yZGVyLXJhZGl1czo1MCU7YmFja2dyb3VuZDojRUMyMzI5O2ZsZXg6bm9uZX1cclxuLndyaS1pcy1uYW1le3doaXRlLXNwYWNlOm5vd3JhcDtvdmVyZmxvdzpoaWRkZW47dGV4dC1vdmVyZmxvdzplbGxpcHNpc31cclxuLndyaS1pcy1jbHtvcGFjaXR5Oi42NTtmb250LXdlaWdodDo1MDB9XHJcbi53cmktaXMtbWVudXtwb3NpdGlvbjphYnNvbHV0ZTtyaWdodDowO3RvcDpjYWxjKDEwMCUgKyA2cHgpO21pbi13aWR0aDoyNDBweDttYXgtd2lkdGg6MzAwcHg7YmFja2dyb3VuZDojMWYyOTMzO2JvcmRlcjoxcHggc29saWQgIzNlNGM1OTtib3JkZXItcmFkaXVzOjEwcHg7Ym94LXNoYWRvdzowIDhweCAyNHB4IHJnYmEoMCwwLDAsLjU1KTtwYWRkaW5nOjZweDt6LWluZGV4OjV9XHJcbi53cmktaXMtaGR7cGFkZGluZzo2cHggOHB4IDRweDtmb250LXNpemU6MTFweDtsZXR0ZXItc3BhY2luZzouMDRlbTt0ZXh0LXRyYW5zZm9ybTp1cHBlcmNhc2U7b3BhY2l0eTouNn1cclxuLndyaS1pcy1pdHtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDo4cHg7d2lkdGg6MTAwJTt0ZXh0LWFsaWduOmxlZnQ7YmFja2dyb3VuZDpub25lO2JvcmRlcjowO2NvbG9yOiNmMWY1Zjk7Zm9udDppbmhlcml0O3BhZGRpbmc6OXB4IDhweDtib3JkZXItcmFkaXVzOjhweDtjdXJzb3I6cG9pbnRlcn1cclxuLndyaS1pcy1pdDpob3Zlciwud3JpLWlzLWl0Lm9ue2JhY2tncm91bmQ6IzMyM2Y0Yn1cclxuLndyaS1pcy10YWd7bWFyZ2luLWxlZnQ6YXV0bztmb250LXNpemU6MTFweDtmb250LXdlaWdodDo2MDA7cGFkZGluZzoycHggNnB4O2JvcmRlci1yYWRpdXM6OTk5cHg7YmFja2dyb3VuZDojM2U0YzU5fVxyXG4ud3JpLWlzLXRhZy5we2JhY2tncm91bmQ6IzdmMWQxZH1cclxuLndyaS1pcy1ub3Rle3BhZGRpbmc6NnB4IDhweDtmb250LXNpemU6MTJweDtmb250LXdlaWdodDo1MDA7b3BhY2l0eTouNzV9XHJcbi53cmktaXMtYnVzeSAud3JpLWlzLWRvdHthbmltYXRpb246d3JpLWlzLXAgMXMgaW5maW5pdGV9XHJcbkBrZXlmcmFtZXMgd3JpLWlzLXB7NTAle29wYWNpdHk6LjI1fX1cclxuLndyaS1pcy1sIC53cmktaXMtbWVudXtyaWdodDphdXRvO2xlZnQ6MH1cclxuLndyaS1pcy1iIC53cmktaXMtbWVudXt0b3A6YXV0bztib3R0b206Y2FsYygxMDAlICsgNnB4KX1cclxuYFxyXG5cclxuY29uc3QgV2lkZ2V0ID0gKHByb3BzOiBBbGxXaWRnZXRQcm9wczxDb25maWc+KSA9PiB7XHJcbiAgY29uc3QgY2ZnOiBDb25maWcgPSAocHJvcHMuY29uZmlnIGFzIGFueSkgfHwge31cclxuICBjb25zdCB1cmwgPSBjZmcuaW5jaWRlbnRzVXJsIHx8IERFRkFVTFRfVVJMXHJcbiAgY29uc3QgY2xpZW50RmlsdGVyID0gbm9ybShjZmcuY2xpZW50RmlsdGVyKVxyXG4gIGNvbnN0IHBhY2tzOiB7IFtjOiBzdHJpbmddOiBzdHJpbmcgfSA9IChjZmcucGFja3MgYXMgYW55KSB8fCB7fVxyXG4gIGNvbnN0IHBhY2tTa2lwOiB7IFtjOiBzdHJpbmddOiBzdHJpbmdbXSB9ID0gKGNmZy5wYWNrU2tpcCBhcyBhbnkpIHx8IHt9XHJcbiAgY29uc3QgcG9sbE1zID0gTnVtYmVyKGNmZy5wb2xsTXMpID4gMCA/IE51bWJlcihjZmcucG9sbE1zKSA6IERFRkFVTFRfUE9MTF9NU1xyXG4gIGNvbnN0IG1hcFdpZGdldElkID0gcHJvcHMudXNlTWFwV2lkZ2V0SWRzPy5bMF1cclxuXHJcbiAgY29uc3QgW3ZpZXcsIHNldFZpZXddID0gUmVhY3QudXNlU3RhdGU8YW55PihudWxsKVxyXG4gIGNvbnN0IFttYXBEc0lkLCBzZXRNYXBEc0lkXSA9IFJlYWN0LnVzZVN0YXRlPHN0cmluZz4oJycpICAgLy8gdGhlIG1hcCdzIHdlYi1tYXAgZGF0YSBzb3VyY2VcclxuICBjb25zdCBbbGlzdCwgc2V0TGlzdF0gPSBSZWFjdC51c2VTdGF0ZTxJbmNpZGVudFtdIHwgbnVsbD4obnVsbClcclxuICBjb25zdCBbY3VycmVudCwgc2V0Q3VycmVudF0gPSBSZWFjdC51c2VTdGF0ZTxJbmNpZGVudCB8IG51bGw+KG51bGwpXHJcbiAgY29uc3QgW29wZW4sIHNldE9wZW5dID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXHJcbiAgY29uc3QgW2J1c3ksIHNldEJ1c3ldID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpXHJcbiAgY29uc3QgW25vdGUsIHNldE5vdGVdID0gUmVhY3QudXNlU3RhdGUoJycpXHJcbiAgY29uc3QgaG9zdFJlZiA9IFJlYWN0LnVzZVJlZjxIVE1MRGl2RWxlbWVudD4obnVsbClcclxuICBjb25zdCBhcHBsaWVkUmVmID0gUmVhY3QudXNlUmVmPHN0cmluZz4oJycpICAgICAgIC8vIGluY2lkZW50X2lkIGFwcGxpZWQgdG8gdGhlIGxpdmUgbWFwXHJcbiAgY29uc3QgcGFja1JlZiA9IFJlYWN0LnVzZVJlZjxzdHJpbmc+KCcnKSAgICAgICAgICAvLyBjbGllbnQgd2hvc2UgcGFjayBpcyBvbiB0aGUgbWFwXHJcbiAgY29uc3QgcGlja2VkUmVmID0gUmVhY3QudXNlUmVmPGJvb2xlYW4+KGZhbHNlKVxyXG4gIGNvbnN0IGJhc2VSZWYgPSBSZWFjdC51c2VSZWY8c3RyaW5nPignJykgICAgICAgICAgLy8gdGhlIHdlYiBtYXAncyBvd24gaW5jaWRlbnQgKHJ1bm5lciBmaWx0ZXIpXHJcbiAgY29uc3Qga2V5UmVmID0gUmVhY3QudXNlUmVmPHN0cmluZz4oJycpICAgICAgICAgICAvLyBwcm9qZWN0X2tleSBhcHBsaWVkIHRvIHRoZSBsaXZlIG1hcFxyXG5cclxuICBpZiAoIWhvc3RSZWYuY3VycmVudCAmJiB0eXBlb2YgZG9jdW1lbnQgIT09ICd1bmRlZmluZWQnKSB7XHJcbiAgICBjb25zdCBkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JylcclxuICAgIGQuY2xhc3NOYW1lID0gJ3dyaS1pcydcclxuICAgIGhvc3RSZWYuY3VycmVudCA9IGRcclxuICB9XHJcblxyXG4gIGNvbnN0IG9uQWN0aXZlVmlld0NoYW5nZSA9IFJlYWN0LnVzZUNhbGxiYWNrKChqbXY6IEppbXVNYXBWaWV3KSA9PiB7XHJcbiAgICBhcHBsaWVkUmVmLmN1cnJlbnQgPSAnJ1xyXG4gICAgcGFja1JlZi5jdXJyZW50ID0gJydcclxuICAgIGJhc2VSZWYuY3VycmVudCA9ICcnXHJcbiAgICBrZXlSZWYuY3VycmVudCA9ICcnXHJcbiAgICBzZXRNYXBEc0lkKGptdj8uZGF0YVNvdXJjZUlkIHx8ICcnKVxyXG4gICAgc2V0VmlldyhqbXY/LnZpZXcgfHwgbnVsbClcclxuICB9LCBbXSlcclxuXHJcbiAgLy8gSG9sZCB0aGUgcGljayAoQ29keSAyMDI2LTEwLTMwLCAyNjExc3Bva2FuZSk6IEV4QiBwdXRzIGEgbGF5ZXIncyB3ZWItbWFwIGZpbHRlciBiYWNrIHdoZW4gaXRzIGRhdGEgc291cmNlXHJcbiAgLy8gdXBkYXRlcyAtLSBjbG9zaW5nIGEgcG9wdXAgY2xlYXJzIHRoZSBzZWxlY3Rpb24gYW5kIFJlY29uIHdlbnQgYmFjayB0byB0aGUgY2xvc2VkIGluY2lkZW50J3MgZmlsdGVyIChub1xyXG4gIC8vIHBvaW50czogXCJ0aGUgbGF5ZXIgZGlzYXBwZWFyc1wiKS4gQW55IGZpbHRlciB0aGF0IGRyaWZ0cyBvZmYgdGhlIGFwcGxpZWQgaW5jaWRlbnQgaXMgcmV3cml0dGVuIGFnYWluO1xyXG4gIC8vIGFwcGx5RmlsdGVyIG9ubHkgdG91Y2hlcyBleHByZXNzaW9ucyB0aGF0IGRpZmZlciwgc28gdGhlIHNlY29uZCBwYXNzIGlzIGEgbm8tb3AuXHJcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGlmICghdmlldykgcmV0dXJuXHJcbiAgICBjb25zdCBoID0gd2F0Y2goXHJcbiAgICAgICgpID0+IHZpZXcubWFwPy5hbGxMYXllcnM/LnRvQXJyYXkoKS5tYXAoKGw6IGFueSkgPT4gbD8uZGVmaW5pdGlvbkV4cHJlc3Npb24gfHwgJycpLmpvaW4oJ1xcdTAwMDEnKSxcclxuICAgICAgKCkgPT4ge1xyXG4gICAgICAgIGlmICgha2V5UmVmLmN1cnJlbnQgfHwgdmlldy5kZXN0cm95ZWQpIHJldHVyblxyXG4gICAgICAgIGNvbnN0IG4gPSBhcHBseUZpbHRlcih2aWV3Lm1hcC5hbGxMYXllcnMudG9BcnJheSgpLCBrZXlSZWYuY3VycmVudClcclxuICAgICAgICBpZiAobikgY29uc29sZS5sb2coYCR7VEFHfSAke21hcFdpZGdldElkfTogJHtufSBsYXllciBmaWx0ZXIocykgcHV0IGJhY2sgdG8gJHtrZXlSZWYuY3VycmVudH1gKVxyXG4gICAgICB9KVxyXG4gICAgcmV0dXJuICgpID0+IHsgdHJ5IHsgaC5yZW1vdmUoKSB9IGNhdGNoIChlKSB7fSB9XHJcbiAgfSwgW3ZpZXddKVxyXG5cclxuICAvLyBEYXRhIHNvdXJjZXMgY3JlYXRlZCBhZnRlciBhIHBpY2sgKGEgVGFibGUgb3BlbmVkIGxhdGVyLCBhIGxhenkgY2hpbGQgc291cmNlKSBzdGlsbCBjYXJyeSB0aGVcclxuICAvLyB3ZWIgbWFwJ3MgaW5jaWRlbnQ6IHJlLXJ1biB0aGUgZGF0YS1zb3VyY2UgcGFzcyB3aGVuIHRoZSBhcHAgc3RvcmUgY2hhbmdlcyAoY2hlYXA7IGVxdWFsID0gbm8tb3ApLlxyXG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBpZiAoIW1hcERzSWQpIHJldHVyblxyXG4gICAgbGV0IHQ6IGFueSA9IG51bGxcclxuICAgIGNvbnN0IHVuc3ViID0gZ2V0QXBwU3RvcmUoKS5zdWJzY3JpYmUoKCkgPT4ge1xyXG4gICAgICBpZiAodCB8fCAha2V5UmVmLmN1cnJlbnQpIHJldHVyblxyXG4gICAgICB0ID0gc2V0VGltZW91dCgoKSA9PiB7XHJcbiAgICAgICAgdCA9IG51bGxcclxuICAgICAgICBpZiAoIWtleVJlZi5jdXJyZW50KSByZXR1cm5cclxuICAgICAgICBjb25zdCBuID0gYXBwbHlEYXRhU291cmNlcyhhbGxEYXRhU291cmNlcygpLCBtYXBEc0lkLCBrZXlSZWYuY3VycmVudCwgcHJvcHMuaWQpXHJcbiAgICAgICAgaWYgKG4pIGNvbnNvbGUubG9nKGAke1RBR30gJHttYXBXaWRnZXRJZH06ICR7bn0gZGF0YSBzb3VyY2UgZmlsdGVyKHMpIHNldCB0byAke2tleVJlZi5jdXJyZW50fWApXHJcbiAgICAgIH0sIDQwMClcclxuICAgIH0pXHJcbiAgICByZXR1cm4gKCkgPT4geyB0cnkgeyB1bnN1YigpIH0gY2F0Y2ggKGUpIHt9IGlmICh0KSBjbGVhclRpbWVvdXQodCkgfVxyXG4gIH0sIFttYXBEc0lkXSlcclxuXHJcbiAgLy8gXCJTaG93IG9uIG1hcFwiIGZyb20gdGhlIERyb25lIE9ydGhvcyAvIDM2MCBwYWdlcyAoYmF0Y2ggOCk6IHBhcmtlZCBieSB0aGUgTE9HIDIxNCB3aWRnZXQgb24gd2luZG93XHJcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGlmICghdmlldyB8fCAhY2ZnLmtleVBsYWNlcykgcmV0dXJuXHJcbiAgICBjb25zdCBydW4gPSAoKSA9PiB7IHJ1blNob3dPbk1hcCh2aWV3KSB9XHJcbiAgICBydW4oKVxyXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3dyaS1zaG93LW9uLW1hcCcsIHJ1bilcclxuICAgIHJldHVybiAoKSA9PiB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignd3JpLXNob3ctb24tbWFwJywgcnVuKVxyXG4gIH0sIFt2aWV3XSlcclxuXHJcbiAgLy8gY2hpcCBpbnRvIHRoZSBtYXAncyBVSSBjb3JuZXJcclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKCF2aWV3IHx8ICFob3N0UmVmLmN1cnJlbnQpIHJldHVyblxyXG4gICAgY29uc3QgZWwgPSBob3N0UmVmLmN1cnJlbnRcclxuICAgIGNvbnN0IHBvcyA9IChjZmcucGhvbmVQb3NpdGlvbiAmJiAodmlldy53aWR0aCB8fCB3aW5kb3cuaW5uZXJXaWR0aCkgPCA2MDApID8gY2ZnLnBob25lUG9zaXRpb24gOiAoY2ZnLnBvc2l0aW9uIHx8ICd0b3AtcmlnaHQnKVxyXG4gICAgZWwuc3R5bGUubWFyZ2luVG9wID0gL3RvcC8udGVzdChwb3MpICYmIE51bWJlcihjZmcub2Zmc2V0VG9wKSA+IDAgPyBgJHtOdW1iZXIoY2ZnLm9mZnNldFRvcCl9cHhgIDogJydcclxuICAgIGVsLmNsYXNzTGlzdC50b2dnbGUoJ3dyaS1pcy1sJywgL2xlZnQvLnRlc3QocG9zKSlcclxuICAgIGVsLmNsYXNzTGlzdC50b2dnbGUoJ3dyaS1pcy1iJywgL2JvdHRvbS8udGVzdChwb3MpKVxyXG4gICAgdHJ5IHsgdmlldy51aS5hZGQoZWwsIHBvcykgfSBjYXRjaCAoZSkgeyBjb25zb2xlLndhcm4oVEFHLCAndWkuYWRkJywgZSkgfVxyXG4gICAgcmV0dXJuICgpID0+IHsgdHJ5IHsgdmlldy51aS5yZW1vdmUoZWwpIH0gY2F0Y2ggKGUpIHt9IH1cclxuICB9LCBbdmlldywgY2ZnLnBvc2l0aW9uLCBjZmcub2Zmc2V0VG9wLCBjZmcucGhvbmVQb3NpdGlvbl0pXHJcblxyXG4gIC8vIHJlZ2lzdHJ5IGxpc3QgKCsgcG9sbClcclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgbGV0IGFsaXZlID0gdHJ1ZVxyXG4gICAgY29uc3QgbG9hZCA9IGFzeW5jICgpID0+IHtcclxuICAgICAgaWYgKGRvY3VtZW50LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHJldHVyblxyXG4gICAgICB0cnkge1xyXG4gICAgICAgIGNvbnN0IHJvd3MgPSBhd2FpdCBmZXRjaEluY2lkZW50cyh1cmwsIGNsaWVudEZpbHRlcilcclxuICAgICAgICBpZiAoYWxpdmUpIHNldExpc3Qocm93cylcclxuICAgICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAgIGNvbnNvbGUud2FybihUQUcsICdpbmNpZGVudCBsaXN0IHVuYXZhaWxhYmxlJywgKGUgYXMgYW55KT8ubWVzc2FnZSB8fCBlKVxyXG4gICAgICAgIGlmIChhbGl2ZSkgc2V0TGlzdChwcmV2ID0+IHByZXYgfHwgW10pXHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIGxvYWQoKVxyXG4gICAgY29uc3QgdCA9IHNldEludGVydmFsKGxvYWQsIHBvbGxNcylcclxuICAgIHJldHVybiAoKSA9PiB7IGFsaXZlID0gZmFsc2U7IGNsZWFySW50ZXJ2YWwodCkgfVxyXG4gIH0sIFt1cmwsIGNsaWVudEZpbHRlciwgcG9sbE1zXSlcclxuXHJcbiAgLy8gZWZmZWN0aXZlIGluY2lkZW50OiBVUkwgLyByZW1lbWJlcmVkIHBpY2sgKHN0aWxsIG9wZW4pIC0+IHByaW1hcnkgLT4gdGhlIG1hcCdzIG93blxyXG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBpZiAoIWxpc3QgfHwgIXZpZXcpIHJldHVyblxyXG4gICAgaWYgKCFiYXNlUmVmLmN1cnJlbnQpIGJhc2VSZWYuY3VycmVudCA9IGxpdmVWYWx1ZSh2aWV3KSAgIC8vIGJlZm9yZSBhbnkgcmV3cml0ZVxyXG4gICAgY29uc3Qgd2FudCA9IHJlYWRQaWNrKClcclxuICAgIGxldCBpbmM6IEluY2lkZW50IHwgbnVsbCA9IG51bGxcclxuICAgIGxldCBwaWNrZWQgPSBmYWxzZVxyXG4gICAgaWYgKHdhbnQpIHtcclxuICAgICAgaW5jID0gbGlzdC5maW5kKHIgPT4gbWF0Y2hlcyhyLCB3YW50KSkgfHwgbnVsbFxyXG4gICAgICBwaWNrZWQgPSAhIWluY1xyXG4gICAgICBpZiAoIWluYyAmJiBjbGllbnRGaWx0ZXIpIHtcclxuICAgICAgICAvLyBhIGNsaWVudCB2aWV3ZXI6IHRoZSBwaG9uZSdzIGNob2ljZSBtYXkgYmUgYW5vdGhlciBjbGllbnQncyBpbmNpZGVudCAtLSBub3Qgb3Vycywgbm90IGNsb3NlZFxyXG4gICAgICB9IGVsc2UgaWYgKCFpbmMgJiYgIXVybFBpbm5lZCgpKSB7XHJcbiAgICAgICAgc2F2ZVBpY2sobnVsbClcclxuICAgICAgICBpZiAoYXBwbGllZFJlZi5jdXJyZW50KSBzZXROb3RlKGAke3dhbnR9IGlzIGNsb3NlZCDigJQgc2hvd2luZyB0aGUgcHJpbWFyeSBpbmNpZGVudGApXHJcbiAgICAgIH0gZWxzZSBpZiAoIWluYykge1xyXG4gICAgICAgIHNldE5vdGUoYCR7d2FudH0gaXMgbm90IG9wZW5gKVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgICBpZiAoIWluYykge1xyXG4gICAgICBjb25zdCBsaXZlID0gYmFzZVJlZi5jdXJyZW50XHJcbiAgICAgIGluYyA9IGxpc3QuZmluZChyID0+IHIuaXNfcHJpbWFyeSkgfHwgbGlzdC5maW5kKHIgPT4gbWF0Y2hlcyhyLCBsaXZlKSkgfHwgKGxpc3QubGVuZ3RoID09PSAxID8gbGlzdFswXSA6IG51bGwpXHJcbiAgICB9XHJcbiAgICBwaWNrZWRSZWYuY3VycmVudCA9IHBpY2tlZFxyXG4gICAgLy8gem9vbSBvbiBvcGVuIHRvbyB3aGVuIHRoZSBpbmNpZGVudCBpcyBub3QgdGhlIG9uZSB0aGUgd2ViIG1hcCB3YXMgc2V0IHVwIGZvciAoaXRzXHJcbiAgICAvLyBpbml0aWFsIGV4dGVudCBpcyB0aGF0IGluY2lkZW50J3MpIC0tIGUuZy4gYSBjbGllbnQgdmlld2VyIHdob3NlIG9ubHkgb3BlbiBpbmNpZGVudFxyXG4gICAgLy8gd2FzIGFjdGl2YXRlZCBhbG9uZ3NpZGUgYW5vdGhlciBjbGllbnQncyBwcmltYXJ5XHJcbiAgICBpZiAoaW5jICYmIGluYy5pbmNpZGVudF9pZCAhPT0gYXBwbGllZFJlZi5jdXJyZW50KSB7XHJcbiAgICAgIGFwcGx5SW5jaWRlbnQoaW5jLCAhIWJhc2VSZWYuY3VycmVudCAmJiBub3JtKGluYy5wcm9qZWN0X2tleSkgIT09IG5vcm0oYmFzZVJlZi5jdXJyZW50KSAmJiAhYXBwbGllZFJlZi5jdXJyZW50KVxyXG4gICAgfVxyXG4gICAgZWxzZSBpZiAoIWluYykgc2V0Q3VycmVudChudWxsKVxyXG4gIH0sIFtsaXN0LCB2aWV3XSlcclxuXHJcbiAgY29uc3QgYXBwbHlJbmNpZGVudCA9IGFzeW5jIChpbmM6IEluY2lkZW50LCB6b29tOiBib29sZWFuKSA9PiB7XHJcbiAgICBpZiAoIXZpZXcgfHwgdmlldy5kZXN0cm95ZWQpIHJldHVyblxyXG4gICAgc2V0QnVzeSh0cnVlKVxyXG4gICAgdHJ5IHtcclxuICAgICAgYXBwbGllZFJlZi5jdXJyZW50ID0gaW5jLmluY2lkZW50X2lkXHJcbiAgICAgIGtleVJlZi5jdXJyZW50ID0gaW5jLnByb2plY3Rfa2V5XHJcbiAgICAgIHNldEN1cnJlbnQoaW5jKVxyXG4gICAgICBjb25zdCBtYXAgPSB2aWV3Lm1hcFxyXG4gICAgICBjb25zdCBuID0gYXBwbHlGaWx0ZXIobWFwLmFsbExheWVycy50b0FycmF5KCksIGluYy5wcm9qZWN0X2tleSlcclxuICAgICAgY29uc3QgbmRzID0gYXBwbHlEYXRhU291cmNlcyhhbGxEYXRhU291cmNlcygpLCBtYXBEc0lkLCBpbmMucHJvamVjdF9rZXksIHByb3BzLmlkKVxyXG4gICAgICAvLyBjbGllbnQgbGF5ZXIgcGFja1xyXG4gICAgICBjb25zdCBwYWNrSWQgPSBwYWNrc1tpbmMuY2xpZW50XVxyXG4gICAgICBpZiAocGFja1JlZi5jdXJyZW50ICE9PSAocGFja0lkID8gaW5jLmNsaWVudCA6ICcnKSkge1xyXG4gICAgICAgIG1hcC5sYXllcnMuZmlsdGVyKChsOiBhbnkpID0+IHR5cGVvZiBsLmlkID09PSAnc3RyaW5nJyAmJiBsLmlkLmluZGV4T2YoUEFDS19QUkVGSVgpID09PSAwKS50b0FycmF5KClcclxuICAgICAgICAgIC5mb3JFYWNoKChnOiBhbnkpID0+IHsgdHJ5IHsgbWFwLnJlbW92ZShnKTsgZy5kZXN0cm95KCkgfSBjYXRjaCAoZSkge30gfSlcclxuICAgICAgICBwYWNrUmVmLmN1cnJlbnQgPSAnJ1xyXG4gICAgICAgIGlmIChwYWNrSWQpIHtcclxuICAgICAgICAgIGNvbnN0IGcgPSBhd2FpdCBsb2FkUGFjayhtYXAsIGluYy5jbGllbnQsIHBhY2tJZCwgcGFja1NraXBbaW5jLmNsaWVudF0gfHwgW10pXHJcbiAgICAgICAgICBpZiAoYXBwbGllZFJlZi5jdXJyZW50ICE9PSBpbmMuaW5jaWRlbnRfaWQpIHsgdHJ5IHsgZz8uZGVzdHJveSgpIH0gY2F0Y2ggKGUpIHt9IHJldHVybiB9ICAgLy8gcGlja2VkIGFnYWluIG1lYW53aGlsZVxyXG4gICAgICAgICAgaWYgKGcpIHtcclxuICAgICAgICAgICAgYXBwbHlGaWx0ZXIoZy5hbGxMYXllcnMudG9BcnJheSgpLCBpbmMucHJvamVjdF9rZXkpXHJcbiAgICAgICAgICAgIG1hcC5hZGQoZylcclxuICAgICAgICAgICAgcGFja1JlZi5jdXJyZW50ID0gaW5jLmNsaWVudFxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgfSBlbHNlIGlmIChwYWNrSWQpIHtcclxuICAgICAgICBjb25zdCBnID0gbWFwLmxheWVycy5maW5kKChsOiBhbnkpID0+IGwuaWQgPT09IFBBQ0tfUFJFRklYICsgaW5jLmNsaWVudClcclxuICAgICAgICBpZiAoZykgYXBwbHlGaWx0ZXIoZy5hbGxMYXllcnMudG9BcnJheSgpLCBpbmMucHJvamVjdF9rZXkpXHJcbiAgICAgIH1cclxuICAgICAgLy8gZHJvbmUgb3J0aG9zOiB0aGUgd2ViIG1hcCBjYXJyaWVzIGl0cyBvd24gaW5jaWRlbnQnczsgYW5vdGhlciBpbmNpZGVudCdzIGFyZSBmb3VuZCBieSB0YWdcclxuICAgICAgY29uc3Qgb3ducyA9ICEhYmFzZVJlZi5jdXJyZW50ICYmIG5vcm0oaW5jLnByb2plY3Rfa2V5KSAhPT0gbm9ybShiYXNlUmVmLmN1cnJlbnQpXHJcbiAgICAgIGNvbnN0IHBvcnRhbCA9IFN0cmluZyh2aWV3Lm1hcD8ucG9ydGFsSXRlbT8ucG9ydGFsPy51cmwgfHwgJ2h0dHBzOi8vd3d3LmFyY2dpcy5jb20nKS5yZXBsYWNlKC9cXC8rJC8sICcnKVxyXG4gICAgICB0cnkgeyBhd2FpdCBhcHBseU9ydGhvcyhtYXAsIG93bnMgPyBhd2FpdCBmZXRjaE9ydGhvcyhwb3J0YWwsIGluYy5wcm9qZWN0X2tleSkgOiBudWxsKSB9IGNhdGNoIChlKSB7IGNvbnNvbGUud2FybihUQUcsICdvcnRob3MnLCAoZSBhcyBhbnkpPy5tZXNzYWdlIHx8IGUpIH1cclxuICAgICAgaWYgKGFwcGxpZWRSZWYuY3VycmVudCAhPT0gaW5jLmluY2lkZW50X2lkKSByZXR1cm5cclxuICAgICAgYnJvYWRjYXN0KGluYywgcGlja2VkUmVmLmN1cnJlbnQsIG93bnMpXHJcbiAgICAgIGNvbnNvbGUubG9nKGAke1RBR30gJHttYXBXaWRnZXRJZH06IHNob3dpbmcgJHtpbmMucHJvamVjdF9rZXl9ICgjJHtpbmMuaW5jaWRlbnRfaWR9KTsgJHtufSBsYXllciBmaWx0ZXIocykgKyAke25kc30gZGF0YSBzb3VyY2UocykgcmV3cml0dGVuJHtwYWNrUmVmLmN1cnJlbnQgPyBgLCAke3BhY2tSZWYuY3VycmVudH0gcGFjayBvbmAgOiAnJ31gKVxyXG4gICAgICBpZiAoem9vbSAmJiBpbmMubGF0ICE9IG51bGwgJiYgaW5jLmxvbiAhPSBudWxsKSB7XHJcbiAgICAgICAgdHJ5IHsgYXdhaXQgdmlldy5nb1RvKHsgdGFyZ2V0OiBuZXcgUG9pbnQoeyB4OiBpbmMubG9uLCB5OiBpbmMubGF0LCBzcGF0aWFsUmVmZXJlbmNlOiB7IHdraWQ6IDQzMjYgfSB9KSwgc2NhbGU6IE51bWJlcihjZmcuem9vbVNjYWxlKSB8fCA3MjAwMCB9KSB9IGNhdGNoIChlKSB7fVxyXG4gICAgICB9XHJcbiAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgIGNvbnNvbGUud2FybihUQUcsICdhcHBseSBmYWlsZWQnLCBlKVxyXG4gICAgfSBmaW5hbGx5IHsgc2V0QnVzeShmYWxzZSkgfVxyXG4gIH1cclxuXHJcbiAgY29uc3QgcGljayA9IChpbmM6IEluY2lkZW50IHwgbnVsbCkgPT4ge1xyXG4gICAgc2V0T3BlbihmYWxzZSlcclxuICAgIHNldE5vdGUoJycpXHJcbiAgICBpZiAoIWluYykgeyAgIC8vIGZvbGxvdyB0aGUgcHJpbWFyeSBhZ2FpbiAodGhlIHByaW1hcnkgYmVjb21lcyB0aGUgcGhvbmUncyBjaG9pY2UpXHJcbiAgICAgIGNvbnN0IHAgPSAobGlzdCB8fCBbXSkuZmluZChyID0+IHIuaXNfcHJpbWFyeSkgfHwgbnVsbFxyXG4gICAgICBzYXZlUGljayhwKVxyXG4gICAgICBwaWNrZWRSZWYuY3VycmVudCA9IGZhbHNlXHJcbiAgICAgIGlmIChwKSBhcHBseUluY2lkZW50KHAsIHRydWUpXHJcbiAgICAgIHJldHVyblxyXG4gICAgfVxyXG4gICAgc2F2ZVBpY2soaW5jKVxyXG4gICAgcGlja2VkUmVmLmN1cnJlbnQgPSB0cnVlXHJcbiAgICBhcHBseUluY2lkZW50KGluYywgdHJ1ZSlcclxuICB9XHJcblxyXG4gIC8vIHRoZSBpbmNpZGVudCBnYXRlIChvciBhbm90aGVyIGFwcCBvbiB0aGlzIHBob25lKSBzZXQgdGhlIGNob2ljZSAtPiB0aGUgbWFwIGZvbGxvd3NcclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgY29uc3Qgb25DaG9pY2UgPSAoZTogYW55KSA9PiB7XHJcbiAgICAgIGNvbnN0IGlkID0gU3RyaW5nKGU/LmRldGFpbD8uaWQgfHwgJycpXHJcbiAgICAgIGNvbnN0IGluYyA9IChsaXN0IHx8IFtdKS5maW5kKHIgPT4gci5pbmNpZGVudF9pZCA9PT0gaWQpXHJcbiAgICAgIGlmIChpbmMgJiYgaW5jLmluY2lkZW50X2lkICE9PSBhcHBsaWVkUmVmLmN1cnJlbnQgJiYgIXVybFBpbm5lZCgpKSB7IHBpY2tlZFJlZi5jdXJyZW50ID0gdHJ1ZTsgYXBwbHlJbmNpZGVudChpbmMsIHRydWUpIH1cclxuICAgIH1cclxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCd3cmktaW5jaWRlbnQtY2hvaWNlJywgb25DaG9pY2UpXHJcbiAgICByZXR1cm4gKCkgPT4gd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3dyaS1pbmNpZGVudC1jaG9pY2UnLCBvbkNob2ljZSlcclxuICB9KVxyXG5cclxuICAvLyBhIHNhbWUtb3JpZ2luIHBhbmVsIChJbmNpZGVudCBCb2FyZCkgcGlja2VkIGFuIGluY2lkZW50IC0+IHRoZSBtYXAgZm9sbG93c1xyXG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBjb25zdCBvbk1zZyA9IChlOiBNZXNzYWdlRXZlbnQpID0+IHtcclxuICAgICAgaWYgKGUub3JpZ2luICE9PSBsb2NhdGlvbi5vcmlnaW4pIHJldHVyblxyXG4gICAgICBjb25zdCBkOiBhbnkgPSBlLmRhdGFcclxuICAgICAgaWYgKCFkIHx8IGQudHlwZSAhPT0gJ3dyaS1pbmNpZGVudC1waWNrJyB8fCB1cmxQaW5uZWQoKSkgcmV0dXJuXHJcbiAgICAgIGNvbnN0IGluYyA9IChsaXN0IHx8IFtdKS5maW5kKHIgPT4gci5pbmNpZGVudF9pZCA9PT0gU3RyaW5nKGQuaW5jaWRlbnRfaWQgfHwgJycpKVxyXG4gICAgICBpZiAoaW5jICYmIGluYy5pbmNpZGVudF9pZCAhPT0gYXBwbGllZFJlZi5jdXJyZW50KSBwaWNrKGluYylcclxuICAgIH1cclxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdtZXNzYWdlJywgb25Nc2cpXHJcbiAgICByZXR1cm4gKCkgPT4gd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBvbk1zZylcclxuICB9KVxyXG5cclxuICAvLyB0ZXN0IGhvb2tcclxuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgdHJ5IHtcclxuICAgICAgaWYgKGxvY2FsU3RvcmFnZS5nZXRJdGVtKCd3cmlfZGVidWcnKSA9PT0gJzEnKSB7XHJcbiAgICAgICAgKHdpbmRvdyBhcyBhbnkpLl9fd3JpSW5jaWRlbnRTY29wZSA9IHsgcGljazogKGlkOiBzdHJpbmcpID0+IHBpY2soKGxpc3QgfHwgW10pLmZpbmQociA9PiBtYXRjaGVzKHIsIGlkKSkgfHwgbnVsbCksIGxpc3QsIGN1cnJlbnQgfVxyXG4gICAgICB9XHJcbiAgICB9IGNhdGNoIChlKSB7fVxyXG4gIH0pXHJcblxyXG4gIC8vIGNsb3NlIHRoZSBtZW51IG9uIGFuIG91dHNpZGUgdGFwXHJcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGlmICghb3BlbikgcmV0dXJuXHJcbiAgICBjb25zdCBvbkRvYyA9IChlOiBFdmVudCkgPT4geyBpZiAoaG9zdFJlZi5jdXJyZW50ICYmICFob3N0UmVmLmN1cnJlbnQuY29udGFpbnMoZS50YXJnZXQgYXMgTm9kZSkpIHNldE9wZW4oZmFsc2UpIH1cclxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25Eb2MsIHRydWUpXHJcbiAgICByZXR1cm4gKCkgPT4gZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkRvYywgdHJ1ZSlcclxuICB9LCBbb3Blbl0pXHJcblxyXG4gIGNvbnN0IG1hbnkgPSAobGlzdCB8fCBbXSkubGVuZ3RoID4gMSB8fCAoISFjdXJyZW50ICYmIHBpY2tlZFJlZi5jdXJyZW50ICYmIChsaXN0IHx8IFtdKS5sZW5ndGggPiAwKVxyXG4gIGNvbnN0IGNoaXAgPSAobGlzdCAmJiBsaXN0Lmxlbmd0aCkgfHwgY3VycmVudFxyXG4gICAgPyAoXHJcbiAgICAgIDxSZWFjdC5GcmFnbWVudD5cclxuICAgICAgICA8c3R5bGU+e0NTUyArIChjZmcua2V5UGxhY2VzID8gS0VZX1BMQUNFU19DU1MgOiAnJyl9PC9zdHlsZT5cclxuICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT17J3dyaS1pcy1jaGlwJyArIChidXN5ID8gJyB3cmktaXMtYnVzeScgOiAnJyl9IGRpc2FibGVkPXshbWFueSAmJiAhbm90ZX1cclxuICAgICAgICAgIGFyaWEtaGFzcG9wdXA9XCJsaXN0Ym94XCIgYXJpYS1leHBhbmRlZD17b3Blbn0gdGl0bGU9XCJJbmNpZGVudCBzaG93biBvbiB0aGlzIG1hcFwiXHJcbiAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBzZXRPcGVuKG8gPT4gIW8pfT5cclxuICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cIndyaS1pcy1kb3RcIiAvPlxyXG4gICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwid3JpLWlzLW5hbWVcIj57Y3VycmVudCA/IGN1cnJlbnQucHJvamVjdF9rZXkgOiAnUGljayBhbiBpbmNpZGVudCd9PC9zcGFuPlxyXG4gICAgICAgICAge2N1cnJlbnQgJiYgY3VycmVudC5jbGllbnQgJiYgIWNsaWVudEZpbHRlciA/IDxzcGFuIGNsYXNzTmFtZT1cIndyaS1pcy1jbFwiPntjdXJyZW50LmNsaWVudC50b1VwcGVyQ2FzZSgpfTwvc3Bhbj4gOiBudWxsfVxyXG4gICAgICAgICAge21hbnkgPyA8c3BhbiBhcmlhLWhpZGRlbj1cInRydWVcIj7ilr48L3NwYW4+IDogbnVsbH1cclxuICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICB7Y2ZnLmtleVBsYWNlcyAmJiAhb3BlbiA/IDxLZXlQbGFjZXMgdmlldz17dmlld30gaW5jaWRlbnQ9e2N1cnJlbnR9IC8+IDogbnVsbH1cclxuICAgICAgICB7b3BlblxyXG4gICAgICAgICAgPyAoXHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLWlzLW1lbnVcIiByb2xlPVwibGlzdGJveFwiPlxyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwid3JpLWlzLWhkXCI+T3BlbiBpbmNpZGVudHM8L2Rpdj5cclxuICAgICAgICAgICAgICB7bm90ZSA/IDxkaXYgY2xhc3NOYW1lPVwid3JpLWlzLW5vdGVcIj57bm90ZX08L2Rpdj4gOiBudWxsfVxyXG4gICAgICAgICAgICAgIHsobGlzdCB8fCBbXSkubWFwKHIgPT4gKFxyXG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBrZXk9e3IuaW5jaWRlbnRfaWR9IHJvbGU9XCJvcHRpb25cIiBhcmlhLXNlbGVjdGVkPXtjdXJyZW50Py5pbmNpZGVudF9pZCA9PT0gci5pbmNpZGVudF9pZH1cclxuICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXsnd3JpLWlzLWl0JyArIChjdXJyZW50Py5pbmNpZGVudF9pZCA9PT0gci5pbmNpZGVudF9pZCA/ICcgb24nIDogJycpfVxyXG4gICAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBwaWNrKHIpfT5cclxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwid3JpLWlzLW5hbWVcIj57ci5wcm9qZWN0X2tleX08L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgIHshY2xpZW50RmlsdGVyICYmIHIuY2xpZW50ID8gPHNwYW4gY2xhc3NOYW1lPVwid3JpLWlzLWNsXCI+e3IuY2xpZW50LnRvVXBwZXJDYXNlKCl9PC9zcGFuPiA6IG51bGx9XHJcbiAgICAgICAgICAgICAgICAgIHtyLmlzX3ByaW1hcnkgPyA8c3BhbiBjbGFzc05hbWU9XCJ3cmktaXMtdGFnIHBcIj5wcmltYXJ5PC9zcGFuPiA6IHIuc3RhdHVzICE9PSAnYWN0aXZlJyA/IDxzcGFuIGNsYXNzTmFtZT1cIndyaS1pcy10YWdcIj57ci5zdGF0dXN9PC9zcGFuPiA6IG51bGx9XHJcbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICAgICAgICApKX1cclxuICAgICAgICAgICAgICB7cGlja2VkUmVmLmN1cnJlbnRcclxuICAgICAgICAgICAgICAgID8gPGJ1dHRvbiBjbGFzc05hbWU9XCJ3cmktaXMtaXRcIiBvbkNsaWNrPXsoKSA9PiBwaWNrKG51bGwpfT48c3BhbiBjbGFzc05hbWU9XCJ3cmktaXMtbmFtZVwiPkZvbGxvdyB0aGUgcHJpbWFyeSBpbmNpZGVudDwvc3Bhbj48L2J1dHRvbj5cclxuICAgICAgICAgICAgICAgIDogbnVsbH1cclxuICAgICAgICAgICAgPC9kaXY+KVxyXG4gICAgICAgICAgOiBudWxsfVxyXG4gICAgICA8L1JlYWN0LkZyYWdtZW50PilcclxuICAgIDogbnVsbFxyXG5cclxuICByZXR1cm4gKFxyXG4gICAgPFJlYWN0LkZyYWdtZW50PlxyXG4gICAgICB7bWFwV2lkZ2V0SWQgPyA8SmltdU1hcFZpZXdDb21wb25lbnQgdXNlTWFwV2lkZ2V0SWQ9e21hcFdpZGdldElkfSBvbkFjdGl2ZVZpZXdDaGFuZ2U9e29uQWN0aXZlVmlld0NoYW5nZX0gLz4gOiBudWxsfVxyXG4gICAgICB7dmlldyAmJiBob3N0UmVmLmN1cnJlbnQgJiYgY2hpcCA/IFJlYWN0RE9NLmNyZWF0ZVBvcnRhbChjaGlwLCBob3N0UmVmLmN1cnJlbnQpIDogbnVsbH1cclxuICAgICAge2NmZy5yZXNvdXJjZUJhciAmJiB2aWV3ID8gPFJlc291cmNlQmFyIHZpZXc9e3ZpZXd9IGluY2lkZW50PXtjdXJyZW50fSBsYXllclRpdGxlPXtjZmcucmVzb3VyY2VMYXllclRpdGxlfSAvPiA6IG51bGx9XHJcbiAgICA8L1JlYWN0LkZyYWdtZW50PlxyXG4gIClcclxufVxyXG5cclxuaW50ZXJmYWNlIE9ydGhvIHsgaWQ6IHN0cmluZywgdXJsOiBzdHJpbmcsIHRpdGxlOiBzdHJpbmcsIGR5bmFtaWM6IGJvb2xlYW4gfVxyXG5cclxuLyoqIFRoZSBpbmNpZGVudCdzIHB1Ymxpc2hlZCBvcnRob3MgKHdyaV9wcm9qZWN0OjxrZXk+IHRhZyksIG5ld2VzdCBmaXJzdCwgc3VwZXJzZWRlZCBvbmVzIHNraXBwZWQuICovXHJcbmFzeW5jIGZ1bmN0aW9uIGZldGNoT3J0aG9zIChwb3J0YWw6IHN0cmluZywgcHJvamVjdDogc3RyaW5nKTogUHJvbWlzZTxPcnRob1tdPiB7XHJcbiAgY29uc3QgcmVzOiBhbnkgPSBhd2FpdCBlc3JpUmVxdWVzdChgJHtwb3J0YWx9L3NoYXJpbmcvcmVzdC9zZWFyY2hgLCB7XHJcbiAgICBxdWVyeTogeyBmOiAnanNvbicsIHE6IGB0YWdzOlwid3JpX29ydGhvXCIgQU5EIHRhZ3M6XCJ3cmlfcHJvamVjdDoke3Byb2plY3R9XCIgdHlwZTpcIkltYWdlIFNlcnZpY2VcIiBvcmdpZDoke09SR19JRH1gLFxyXG4gICAgICBudW06IDEwMCwgc29ydEZpZWxkOiAnY3JlYXRlZCcsIHNvcnRPcmRlcjogJ2Rlc2MnIH0sXHJcbiAgICByZXNwb25zZVR5cGU6ICdqc29uJ1xyXG4gIH0pXHJcbiAgY29uc3Qgc2VlbiA9IG5ldyBTZXQ8c3RyaW5nPigpXHJcbiAgcmV0dXJuICgocmVzPy5kYXRhPy5yZXN1bHRzKSB8fCBbXSkubWFwKChyOiBhbnkpID0+IHtcclxuICAgIGNvbnN0IHRhZ3M6IHN0cmluZ1tdID0gci50YWdzIHx8IFtdXHJcbiAgICBpZiAoIXRhZ3Muc29tZSh0ID0+IHQudG9Mb3dlckNhc2UoKSA9PT0gYHdyaV9wcm9qZWN0OiR7cHJvamVjdH1gLnRvTG93ZXJDYXNlKCkpKSByZXR1cm4gbnVsbCAgIC8vIHNlYXJjaCBpcyBmdXp6eVxyXG4gICAgY29uc3Qgc3JjID0gKHRhZ3MuZmluZCh0ID0+IHQuaW5kZXhPZignd3JpX3NvdXJjZV9rbWw6JykgPT09IDApIHx8ICcnKS5zcGxpdCgnOicpWzFdXHJcbiAgICAvLyBuZXdlc3QgZmlyc3Q6IGEgcmVwdWJsaXNoZWQgb3J0aG8gKHNhbWUgdGl0bGUsIG5ldyBzb3VyY2UpIHJlcGxhY2VzIHRoZSBvbGRlciBjb3B5XHJcbiAgICBjb25zdCBrZXkgPSBTdHJpbmcoci50aXRsZSB8fCAnJykucmVwbGFjZSgvXFxzKlxcKFxcZHs0fS1cXGR7Mn0tXFxkezJ9XFwpXFxzKiQvLCAnJykudHJpbSgpLnRvTG93ZXJDYXNlKClcclxuICAgIGlmICghc3JjIHx8ICFyLnVybCB8fCAvc3VwZXJzZWRlZC9pLnRlc3Qoci50aXRsZSB8fCAnJykgfHwgc2Vlbi5oYXMoc3JjKSB8fCBzZWVuLmhhcyhrZXkpKSByZXR1cm4gbnVsbFxyXG4gICAgc2Vlbi5hZGQoc3JjKTsgc2Vlbi5hZGQoa2V5KVxyXG4gICAgY29uc3QgZHluYW1pYyA9IChyLnR5cGVLZXl3b3JkcyB8fCBbXSkuaW5kZXhPZignRHluYW1pYyBJbWFnZXJ5IExheWVyJykgPj0gMCB8fCB0YWdzLmluZGV4T2YoJ3dyaV9vcnRob19keW5hbWljJykgPj0gMFxyXG4gICAgcmV0dXJuIHsgaWQ6IE9SVEhPX1BSRUZJWCArIHNyYywgdXJsOiByLnVybCwgdGl0bGU6IHIudGl0bGUgfHwgc3JjLCBkeW5hbWljIH1cclxuICB9KS5maWx0ZXIoQm9vbGVhbilcclxufVxyXG5cclxuLyoqXHJcbiAqIGRlc2lyZWQgPSBudWxsOiBnaXZlIHRoZSB3ZWIgbWFwJ3Mgb3J0aG9zIGJhY2sgKGRyb3Agd2hhdCB0aGlzIHdpZGdldCBhZGRlZCwgcmUtc2hvdyB3aGF0IGl0XHJcbiAqIGhpZCkuIE90aGVyd2lzZSBzaG93IGV4YWN0bHkgYGRlc2lyZWRgOiB0aGUgd2ViIG1hcCdzIG90aGVyIG9ydGhvcyBhcmUgaGlkZGVuIChub3QgcmVtb3ZlZCksXHJcbiAqIG1pc3Npbmcgb25lcyBhcmUgYWRkZWQgdG8gdGhlIE92ZXJmbGlnaHRzIGdyb3VwLlxyXG4gKi9cclxuYXN5bmMgZnVuY3Rpb24gYXBwbHlPcnRob3MgKG1hcDogYW55LCBkZXNpcmVkOiBPcnRob1tdIHwgbnVsbCkge1xyXG4gIGNvbnN0IG9ydGhvczogYW55W10gPSBtYXAuYWxsTGF5ZXJzLmZpbHRlcigobDogYW55KSA9PiB0eXBlb2YgbC5pZCA9PT0gJ3N0cmluZycgJiYgbC5pZC5pbmRleE9mKE9SVEhPX1BSRUZJWCkgPT09IDApLnRvQXJyYXkoKVxyXG4gIGlmICghZGVzaXJlZCkge1xyXG4gICAgb3J0aG9zLmZvckVhY2gobCA9PiB7XHJcbiAgICAgIGlmIChsLl9fd3JpU2NvcGVBZGRlZCkgeyB0cnkgeyAobC5wYXJlbnQgfHwgbWFwKS5yZW1vdmUobCk7IGwuZGVzdHJveSgpIH0gY2F0Y2ggKGUpIHt9IHJldHVybiB9XHJcbiAgICAgIGlmIChsLl9fd3JpU2NvcGVIaWQpIHsgbC52aXNpYmxlID0gdHJ1ZTsgZGVsZXRlIGwuX193cmlTY29wZUhpZCB9XHJcbiAgICB9KVxyXG4gICAgcmV0dXJuXHJcbiAgfVxyXG4gIGNvbnN0IHdhbnQgPSBuZXcgTWFwKGRlc2lyZWQubWFwKGQgPT4gW2QuaWQsIGRdKSlcclxuICBvcnRob3MuZm9yRWFjaChsID0+IHtcclxuICAgIGlmICh3YW50LmhhcyhsLmlkKSkgeyBpZiAobC5fX3dyaVNjb3BlSGlkKSB7IGwudmlzaWJsZSA9IHRydWU7IGRlbGV0ZSBsLl9fd3JpU2NvcGVIaWQgfSByZXR1cm4gfVxyXG4gICAgaWYgKGwuX193cmlTY29wZUFkZGVkKSB7IHRyeSB7IChsLnBhcmVudCB8fCBtYXApLnJlbW92ZShsKTsgbC5kZXN0cm95KCkgfSBjYXRjaCAoZSkge30gcmV0dXJuIH1cclxuICAgIGlmIChsLnZpc2libGUpIHsgbC52aXNpYmxlID0gZmFsc2U7IGwuX193cmlTY29wZUhpZCA9IHRydWUgfVxyXG4gIH0pXHJcbiAgY29uc3QgaGF2ZSA9IG5ldyBTZXQobWFwLmFsbExheWVycy50b0FycmF5KCkubWFwKChsOiBhbnkpID0+IGwuaWQpKVxyXG4gIGNvbnN0IG1pc3NpbmcgPSBkZXNpcmVkLmZpbHRlcihkID0+ICFoYXZlLmhhcyhkLmlkKSlcclxuICBpZiAoIW1pc3NpbmcubGVuZ3RoKSByZXR1cm5cclxuICBsZXQgZ3JvdXA6IGFueSA9IG1hcC5sYXllcnMuZmluZCgobDogYW55KSA9PiBsLnR5cGUgPT09ICdncm91cCcgJiYgbC50aXRsZSA9PT0gT1ZFUkZMSUdIVFMpXHJcbiAgaWYgKCFncm91cCkge1xyXG4gICAgZ3JvdXAgPSBuZXcgR3JvdXBMYXllcih7IGlkOiAnd3JpX292ZXJmbGlnaHRzJywgdGl0bGU6IE9WRVJGTElHSFRTLCB2aXNpYmlsaXR5TW9kZTogJ2luZGVwZW5kZW50JywgdmlzaWJsZTogdHJ1ZSB9IGFzIGFueSlcclxuICAgIG1hcC5hZGQoZ3JvdXApXHJcbiAgfVxyXG4gIGdyb3VwLnZpc2libGUgPSB0cnVlXHJcbiAgY29uc3QgcGhvbmUgPSBpc1Bob25lKClcclxuICBtaXNzaW5nLmZvckVhY2goZCA9PiB7XHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCBwcm9wczogYW55ID0geyBpZDogZC5pZCwgdXJsOiBkLnVybCwgdGl0bGU6IGQudGl0bGUsIHZpc2libGU6IHRydWUgfVxyXG4gICAgICBsZXQgbHlyOiBhbnlcclxuICAgICAgaWYgKGQuZHluYW1pYykgeyBwcm9wcy5mb3JtYXQgPSAnanBncG5nJzsgbHlyID0gbmV3IEltYWdlcnlMYXllcihwcm9wcykgfVxyXG4gICAgICBlbHNlIHsgaWYgKHBob25lKSB7IHByb3BzLnZpc2libGUgPSBmYWxzZTsgcHJvcHMubWluU2NhbGUgPSBQSE9ORV9PUlRIT19NSU5fU0NBTEUgfSBseXIgPSBuZXcgSW1hZ2VyeVRpbGVMYXllcihwcm9wcykgfVxyXG4gICAgICBseXIuX193cmlTY29wZUFkZGVkID0gdHJ1ZVxyXG4gICAgICBncm91cC5hZGQobHlyLCAwKVxyXG4gICAgfSBjYXRjaCAoZSkgeyBjb25zb2xlLndhcm4oVEFHLCAnY291bGQgbm90IGFkZCBvcnRobycsIGQuaWQsIGUpIH1cclxuICB9KVxyXG4gIGNvbnNvbGUubG9nKGAke1RBR30gb3J0aG9zOiArJHttaXNzaW5nLmxlbmd0aH0gZm9yIHRoZSBwaWNrZWQgaW5jaWRlbnRgKVxyXG59XHJcblxyXG4vKipcclxuICogVGhlIGNsaWVudCdzIG1hcCwgbWludXMgZXZlcnl0aGluZyB0aGUgYmFzZSBtYXAgYWxyZWFkeSBoYXM6IGxheWVycyBvbiBhXHJcbiAqIHNlcnZpY2UgdGhlIGJhc2UgbWFwIHVzZXMsIGNsaWVudCBWSUVXUyBvZiBhIGJhc2Ugc2VydmljZSAoZS5nLlxyXG4gKiBXUklfUmVjb25fdjNfQk5TRl92aWV3IG5leHQgdG8gV1JJX1JlY29uX3YzIOKAlCB0aGUgYmFzZSBsYXllciBhbHJlYWR5IHNob3dzXHJcbiAqIHRob3NlIHJvd3MpLCBkcm9uZSBvcnRob3MgYW5kIHRoZSAzNjAgbGF5ZXIgKHBlci1pbmNpZGVudCwgaGFuZGxlZFxyXG4gKiBlbHNld2hlcmUpLiBXaGF0IGlzIGxlZnQgaXMgdGhlIGNsaWVudCdzIG93biBsYXllcnMuXHJcbiAqL1xyXG4vKiogQSBob3N0ZWQgdmlldydzIHNvdXJjZSBzZXJ2aWNlIHJvb3RzIChsb3dlci1jYXNlZCk7IFtdIHdoZW4gaXQgaGFzIG5vbmUgb3IgY2FuJ3QgYmUgcmVhZC4gKi9cclxuYXN5bmMgZnVuY3Rpb24gdmlld1NvdXJjZXMgKHJvb3Q6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nW10+IHtcclxuICB0cnkge1xyXG4gICAgY29uc3QgcmVzOiBhbnkgPSBhd2FpdCBlc3JpUmVxdWVzdChgJHtyb290fS9zb3VyY2VzYCwgeyBxdWVyeTogeyBmOiAnanNvbicgfSwgcmVzcG9uc2VUeXBlOiAnanNvbicgfSlcclxuICAgIHJldHVybiAoKHJlcz8uZGF0YT8uc2VydmljZXMgfHwgW10pIGFzIGFueVtdKS5tYXAocyA9PiBzZXJ2aWNlUm9vdChzPy51cmwpKS5maWx0ZXIoQm9vbGVhbilcclxuICB9IGNhdGNoIChlKSB7XHJcbiAgICBjb25zb2xlLndhcm4oVEFHLCAndmlldyBzb3VyY2VzJywgcm9vdCwgKGUgYXMgYW55KT8ubWVzc2FnZSB8fCBlKVxyXG4gICAgcmV0dXJuIFtdXHJcbiAgfVxyXG59XHJcblxyXG5hc3luYyBmdW5jdGlvbiBsb2FkUGFjayAobWFwOiBhbnksIGNsaWVudDogc3RyaW5nLCBpdGVtSWQ6IHN0cmluZywgc2tpcDogc3RyaW5nW10gPSBbXSk6IFByb21pc2U8YW55PiB7XHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IGJhc2UgPSBtYXAuYWxsTGF5ZXJzLnRvQXJyYXkoKS5maWx0ZXIoKGw6IGFueSkgPT4gISh0eXBlb2YgbC5pZCA9PT0gJ3N0cmluZycgJiYgbC5pZC5pbmRleE9mKFBBQ0tfUFJFRklYKSA9PT0gMCkpXHJcbiAgICBjb25zdCByb290cyA9IG5ldyBTZXQ8c3RyaW5nPihiYXNlLm1hcCgobDogYW55KSA9PiBzZXJ2aWNlUm9vdChsLnVybCkpLmZpbHRlcihCb29sZWFuKSlcclxuICAgIGNvbnN0IG5hbWVzID0gQXJyYXkuZnJvbShuZXcgU2V0PHN0cmluZz4oYmFzZS5tYXAoKGw6IGFueSkgPT4gc2VydmljZU5hbWUobC51cmwpKS5maWx0ZXIoQm9vbGVhbikpKVxyXG4gICAgY29uc3Qgc2tpcE5hbWVzID0gbmV3IFNldDxzdHJpbmc+KHNraXAubWFwKHMgPT4gU3RyaW5nKHMpLnRvTG93ZXJDYXNlKCkpKVxyXG4gICAgLy8gVGhlIGJhc2UgbWFwJ3MgVklFV1MgY291bnQgYXMgdGhlaXIgc291cmNlcyB0b28gKENvZHkgMjAyNi0xMC0zMTogdGhlIGJhc2UgbWFwIHNob3dzIFdSSV9JbmNpZGVudF9PcHNcclxuICAgIC8vIHRocm91Z2ggdGhlIGZpZWxkIHZpZXcgYW5kIHRoZSBCTlNGIG1hcCB0aHJvdWdoIHRoZSBCTlNGIGJvYXJkIHZpZXcsIHNvIEFpciBNb25pdG9yaW5nLCB0aGUgZHJvbmUgbGF5ZXJzXHJcbiAgICAvLyBhbmQgdGhlIEluY2lkZW50IEJvYXJkIGNhbWUgaW4gdHdpY2UpLlxyXG4gICAgY29uc3QgYmFzZVZpZXdzID0gQXJyYXkuZnJvbShuZXcgU2V0PHN0cmluZz4oYmFzZS5tYXAoKGw6IGFueSkgPT4gc2VydmljZVJvb3RSYXcobC51cmwpKS5maWx0ZXIociA9PiAvdmlldy9pLnRlc3Qoc2VydmljZU5hbWUociArICcvMCcpKSkpKVxyXG4gICAgY29uc3Qgd20gPSBuZXcgV2ViTWFwKHsgcG9ydGFsSXRlbTogeyBpZDogaXRlbUlkIH0gfSBhcyBhbnkpXHJcbiAgICBhd2FpdCBQcm9taXNlLmFsbChbd20ubG9hZCgpLCAuLi5iYXNlVmlld3MubWFwKGFzeW5jIChyKSA9PiB7XHJcbiAgICAgIDsoYXdhaXQgdmlld1NvdXJjZXMocikpLmZvckVhY2gocyA9PiByb290cy5hZGQocykpXHJcbiAgICB9KV0pXHJcbiAgICBjb25zdCBsZWF2ZXM6IGFueVtdID0gd20uYWxsTGF5ZXJzLnRvQXJyYXkoKS5maWx0ZXIoKGw6IGFueSkgPT4gbC50eXBlICE9PSAnZ3JvdXAnKVxyXG4gICAgbGV0IGtlZXAgPSBsZWF2ZXMuZmlsdGVyKChsOiBhbnkpID0+IHtcclxuICAgICAgY29uc3Qgcm9vdCA9IHNlcnZpY2VSb290KGwudXJsKVxyXG4gICAgICBpZiAoIXJvb3QgfHwgcm9vdHMuaGFzKHJvb3QpKSByZXR1cm4gZmFsc2VcclxuICAgICAgY29uc3Qgbm0gPSBzZXJ2aWNlTmFtZShsLnVybClcclxuICAgICAgaWYgKHNraXBOYW1lcy5oYXMobm0pKSByZXR1cm4gZmFsc2VcclxuICAgICAgaWYgKC9fdmlldyQvLnRlc3Qobm0pICYmIG5hbWVzLnNvbWUoYiA9PiBubS5pbmRleE9mKGIpID09PSAwKSkgcmV0dXJuIGZhbHNlXHJcbiAgICAgIGlmICh0eXBlb2YgbC5pZCA9PT0gJ3N0cmluZycgJiYgKGwuaWQuaW5kZXhPZignb3J0aG9fJykgPT09IDAgfHwgbC5pZCA9PT0gJ3dyaV9pbmNpZGVudF9wYW5vcycpKSByZXR1cm4gZmFsc2VcclxuICAgICAgcmV0dXJuIHRydWVcclxuICAgIH0pXHJcbiAgICAvLyBBIGhvc3RlZCBWSUVXIHdob3NlIHNvdXJjZSBpcyBhIHNlcnZpY2UgdGhlIGJhc2UgbWFwIGFscmVhZHkgc2hvd3MgKGUuZy5cclxuICAgIC8vIFwiQ2hlbWljYWwgU3VydmV5IEJOU0Ygdmlld1wiIG92ZXIgdGhlIFdSSSBjaGVtaWNhbCBzdXJ2ZXkpIGhvbGRzIHRoZSBzYW1lIHJvd3M6XHJcbiAgICAvLyBhc2sgZWFjaCB2aWV3IGZvciBpdHMgc291cmNlcyBhbmQgZHJvcCBpdCBpZiBvbmUgaXMgb24gdGhlIGJhc2UgbWFwLlxyXG4gICAgY29uc3Qgdmlld1Jvb3RzID0gQXJyYXkuZnJvbShuZXcgU2V0PHN0cmluZz4oa2VlcC5tYXAoKGw6IGFueSkgPT4gc2VydmljZVJvb3RSYXcobC51cmwpKS5maWx0ZXIociA9PiAvdmlldy9pLnRlc3Qoc2VydmljZU5hbWUociArICcvMCcpKSkpKVxyXG4gICAgY29uc3QgZHVwZXMgPSBuZXcgU2V0PHN0cmluZz4oKVxyXG4gICAgYXdhaXQgUHJvbWlzZS5hbGwodmlld1Jvb3RzLm1hcChhc3luYyAocikgPT4ge1xyXG4gICAgICBpZiAoKGF3YWl0IHZpZXdTb3VyY2VzKHIpKS5zb21lKHMgPT4gcm9vdHMuaGFzKHMpKSkgZHVwZXMuYWRkKHIudG9Mb3dlckNhc2UoKSlcclxuICAgIH0pKVxyXG4gICAgY29uc29sZS5sb2coYCR7VEFHfSAke2NsaWVudH0gcGFjazogJHt2aWV3Um9vdHMubGVuZ3RofSB2aWV3KHMpIGNoZWNrZWQsICR7ZHVwZXMuc2l6ZX0gZHVwbGljYXRlKHMpIG9mIGJhc2UgbGF5ZXJzIGRyb3BwZWRgKVxyXG4gICAgaWYgKGR1cGVzLnNpemUpIGtlZXAgPSBrZWVwLmZpbHRlcigobDogYW55KSA9PiAhZHVwZXMuaGFzKHNlcnZpY2VSb290KGwudXJsKSkpXHJcbiAgICBpZiAoIWtlZXAubGVuZ3RoKSByZXR1cm4gbnVsbFxyXG4gICAgY29uc3QgZ3JvdXAgPSBuZXcgR3JvdXBMYXllcih7IGlkOiBQQUNLX1BSRUZJWCArIGNsaWVudCwgdGl0bGU6IGAke2NsaWVudC50b1VwcGVyQ2FzZSgpfSBsYXllcnNgLCB2aXNpYmlsaXR5TW9kZTogJ2luZGVwZW5kZW50JywgdmlzaWJsZTogdHJ1ZSB9IGFzIGFueSlcclxuICAgIGtlZXAuZm9yRWFjaCgobDogYW55KSA9PiB7XHJcbiAgICAgIHRyeSB7IChsLnBhcmVudCB8fCB3bSkucmVtb3ZlKGwpIH0gY2F0Y2ggKGUpIHt9XHJcbiAgICAgIGdyb3VwLmFkZChsKVxyXG4gICAgfSlcclxuICAgIGNvbnNvbGUubG9nKGAke1RBR30gJHtjbGllbnR9IHBhY2s6ICR7a2VlcC5sZW5ndGh9IGxheWVyKHMpIGZyb20gJHtpdGVtSWR9YClcclxuICAgIHJldHVybiBncm91cFxyXG4gIH0gY2F0Y2ggKGUpIHtcclxuICAgIGNvbnNvbGUud2FybihUQUcsIGAke2NsaWVudH0gcGFjayBmYWlsZWRgLCAoZSBhcyBhbnkpPy5tZXNzYWdlIHx8IGUpXHJcbiAgICByZXR1cm4gbnVsbFxyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgV2lkZ2V0XHJcblxuIGV4cG9ydCBmdW5jdGlvbiBfX3NldF93ZWJwYWNrX3B1YmxpY19wYXRoX18odXJsKSB7IF9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gdXJsIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=