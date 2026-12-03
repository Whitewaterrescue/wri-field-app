System.register([], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {


	return {

		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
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
/*!***************************************************************!*\
  !*** ./your-extensions/widgets/shared-code/incident-trace.ts ***!
  \***************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   findIncidentTraceLayer: () => (/* binding */ findIncidentTraceLayer),
/* harmony export */   fmtRunTime: () => (/* binding */ fmtRunTime),
/* harmony export */   incidentResult: () => (/* binding */ incidentResult),
/* harmony export */   incidentRunCache: () => (/* binding */ incidentRunCache),
/* harmony export */   latestIncidentRun: () => (/* binding */ latestIncidentRun),
/* harmony export */   loadIncidentRows: () => (/* binding */ loadIncidentRows),
/* harmony export */   receptorWarnings: () => (/* binding */ receptorWarnings),
/* harmony export */   runIsJobson: () => (/* binding */ runIsJobson),
/* harmony export */   sitesAlongTrace: () => (/* binding */ sitesAlongTrace)
/* harmony export */ });
/**
 * Incident trace — read the incident admin's automated trajectory back off the map.
 *
 * When an incident is opened in the WRI incident admin, the wri-spill-callout worker
 * runs the SAME engine as the spill-trace widget (same config: Jobson, SF 1.5 —
 * worker/trace-config.json) and publishes it to Incident_Downstream_Trace_Continuous
 * / _Hourly / _Lines, filtered per map by Project. This module finds that layer in
 * the map, loads the newest run, and rebuilds the engine-shaped trace rows so the
 * widget can list the impacted strategy sites and nearest resources for it without
 * re-running the model (which would pull a newer gauge reading and drift).
 *
 * Type-only imports: nothing here needs the ArcGIS runtime, so it can be tested in
 * Node against trace-engine.js (see incident-trace parity check in the PR).
 */
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __rest = (undefined && undefined.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
/** Fields that identify the Continuous trace layer (source or any client view).
 *  time_stamp + segment_time are Continuous-only: the Hourly layer ALSO has
 *  incident_id/Project/cum_time/cum_dist/lat/lon (but run_time), and matching it
 *  failed the first deploy with "'time_stamp DESC' parameter is invalid". */
const REQUIRED_FIELDS = ['incident_id', 'project', 'cum_time', 'cum_dist', 'lat', 'lon', 'time_stamp', 'segment_time'];
const lc = (s) => String(s || '').toLowerCase();
const sqlQ = (s) => `'${String(s).replace(/'/g, "''")}'`;
/** The Continuous trace layer in this map, if any. Matches on schema, not URL or title,
 *  so the source and every client view (BNSF / MTWY / UP) are found the same way.
 *  `urls` (widget config incidentTraceUrls) narrows the search when a map holds several. */
function findIncidentTraceLayer(view, urls) {
    return __awaiter(this, void 0, void 0, function* () {
        var _c, _d, _e;
        const want = (urls || []).map((u) => lc(u).replace(/\/+$/, ''));
        const layers = (((_e = (_d = (_c = view === null || view === void 0 ? void 0 : view.map) === null || _c === void 0 ? void 0 : _c.allLayers) === null || _d === void 0 ? void 0 : _d.toArray) === null || _e === void 0 ? void 0 : _e.call(_d)) || []).filter((l) => l.type === 'feature');
        for (const l of layers) {
            try {
                if (want.length) {
                    const u = lc(`${l.url}/${l.layerId}`);
                    if (!want.some((w) => u === w || lc(l.url) === w))
                        continue;
                }
                yield l.load();
                const names = new Set((l.fields || []).map((f) => lc(f.name)));
                if (REQUIRED_FIELDS.every((f) => names.has(f)))
                    return l;
            }
            catch (e) { /* a layer that will not load is not ours */ }
        }
        return null;
    });
}
/** Newest run visible through the layer's own map filter (definitionExpression). */
function latestIncidentRun(layer) {
    return __awaiter(this, void 0, void 0, function* () {
        var _c, _d, _e, _f, _g;
        const names = new Set((layer.fields || []).map((f) => f.name));
        const q = layer.createQuery();
        q.outFields = ['incident_id', 'Project', 'Client', 'time_stamp', ...(names.has('run_meta') ? ['run_meta'] : [])]
            .filter((f) => names.has(f));
        q.returnGeometry = false;
        q.orderByFields = ['time_stamp DESC'];
        q.num = 1;
        const fs = yield layer.queryFeatures(q);
        const a = (_c = fs.features[0]) === null || _c === void 0 ? void 0 : _c.attributes;
        if (!a)
            return null;
        let meta = {};
        try {
            meta = a.run_meta ? JSON.parse(a.run_meta) : {};
        }
        catch (e) {
            meta = {};
        }
        const incidentId = String((_d = a.incident_id) !== null && _d !== void 0 ? _d : '');
        const project = String((_e = a.Project) !== null && _e !== void 0 ? _e : '');
        const runTime = String((_f = a.time_stamp) !== null && _f !== void 0 ? _f : '');
        return {
            layer, incidentId, project, client: String((_g = a.Client) !== null && _g !== void 0 ? _g : ''), runTime, meta,
            key: `${layer.url}/${layer.layerId}|${incidentId}|${project}|${runTime}`,
        };
    });
}
/** All Continuous rows of one run, ordered downstream, as engine trace rows. */
function loadIncidentRows(run) {
    return __awaiter(this, void 0, void 0, function* () {
        const { layer } = run;
        const names = new Set((layer.fields || []).map((f) => f.name));
        const base = layer.createQuery();
        const scope = `incident_id = ${sqlQ(run.incidentId)} AND Project = ${sqlQ(run.project)}` +
            (run.runTime ? ` AND time_stamp = ${sqlQ(run.runTime)}` : '');
        const where = base.where && base.where !== '1=1' ? `(${base.where}) AND ${scope}` : scope;
        const fields = ['lat', 'lon', 'cum_dist', 'cum_time', 'velocity', 'Q',
            't_lead', 't_peak', 't_lead_min', 't_clear', 'width_m', 'depth_m', 'stream_name'].filter((f) => names.has(f));
        const page = layer.maxRecordCount || 1000;
        const out = [];
        for (let start = 0;; start += page) {
            const q = layer.createQuery();
            q.where = where;
            q.outFields = fields;
            q.returnGeometry = false;
            q.orderByFields = ['cum_dist ASC'];
            q.start = start;
            q.num = page;
            const fs = yield layer.queryFeatures(q);
            for (const f of fs.features)
                out.push(f.attributes);
            if (fs.features.length < page && !fs.exceededTransferLimit)
                break;
        }
        const num = (v) => (v === null || v === undefined || v === '' ? null : Number(v));
        return out.map((a) => ({
            lat: num(a.lat), lon: num(a.lon), cum_dist: num(a.cum_dist), cum_time: num(a.cum_time),
            velocity: num(a.velocity), Q_m3s: num(a.Q),
            t_lead: num(a.t_lead), t_peak: num(a.t_peak), t_lead_min: num(a.t_lead_min), t_clear: num(a.t_clear),
            width_final: num(a.width_m), depth: num(a.depth_m), stream_name: a.stream_name,
        })).filter((r) => r.lat !== null && r.lon !== null);
    });
}
// ---------------------------------------------------------------------------
// Site proximity — a line-for-line mirror of computeTrace()'s proximity() in
// trace-engine.js (v1.12.2, "7. site ETAs + receptor warnings"). Kept here rather
// than exported from the engine so the five hand-synced engine copies and 15
// deployed apps do not churn for one consumer; the PR's parity check runs both
// on the same rows and asserts identical output. Change one, change the other.
// ---------------------------------------------------------------------------
const R_EARTH = 6371008.8; // engine's constant
function haversineM(lat1, lon1, lat2, lon2) {
    const p1 = (lat1 * Math.PI) / 180;
    const p2 = (lat2 * Math.PI) / 180;
    const dp = p2 - p1;
    const dl = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.pow(Math.sin(dp / 2), 2) + Math.cos(p1) * Math.cos(p2) * Math.pow(Math.sin(dl / 2), 2);
    return 2 * R_EARTH * Math.asin(Math.sqrt(a));
}
function proximity(df, set, jobson) {
    var _c;
    const timeOf = (r) => (jobson ? r.t_lead : r.cum_time);
    const buf = (_c = set.buffer_m) !== null && _c !== void 0 ? _c : 400;
    const out = [];
    for (const f of set.feats || []) {
        if (f.lat === undefined || f.lon === undefined)
            continue;
        let bestD = Infinity, i = 0;
        for (let k = 0; k < df.length; k++) {
            const d = haversineM(df[k].lat, df[k].lon, f.lat, f.lon);
            if (d < bestD) {
                bestD = d;
                i = k;
            }
        }
        if (bestD <= buf) {
            const { lat: _a, lon: _b } = f, rest = __rest(f, ["lat", "lon"]);
            const row = Object.assign(Object.assign({}, rest), { eta_hr: Math.round(timeOf(df[i]) * 100) / 100, dist_km: Math.round((df[i].cum_dist / 1000) * 10) / 10, offset_m: Math.round(bestD), river_width_m: Math.round(df[i].width_final * 10) / 10, velocity_ms: Math.round(df[i].velocity * 1000) / 1000, depth_m: Math.round(df[i].depth * 100) / 100 });
            if (jobson) {
                row.eta_early_hr = Math.round(df[i].t_lead_min * 100) / 100;
                row.eta_peak_hr = Math.round(df[i].t_peak * 100) / 100;
                row.clear_hr = df[i].t_clear !== null ? Math.round(df[i].t_clear * 100) / 100 : null;
            }
            out.push(row);
        }
    }
    out.sort((a, b) => a.eta_hr - b.eta_hr);
    return out;
}
/** Jobson only when the rows actually carry it (pre-2026-10-20 runs are hydraulic). */
const runIsJobson = (rows, meta) => ((meta === null || meta === void 0 ? void 0 : meta.timing) ? meta.timing === 'jobson' : true) && rows.length > 0 && rows.every((r) => r.t_lead !== null && r.t_lead_min !== null);
/** Strategy sites in reach, sorted by ETA — what computeTrace() returns as `sites`. */
function sitesAlongTrace(rows, siteSets, jobson) {
    const sites = [];
    for (const s of siteSets || [])
        sites.push(...proximity(rows, s, jobson));
    sites.sort((a, b) => a.eta_hr - b.eta_hr);
    return sites;
}
/** Receptor warnings, same text as the engine's. */
function receptorWarnings(rows, receptorSets, jobson) {
    const out = [];
    for (const s of receptorSets || []) {
        for (const r of proximity(rows, s, jobson)) {
            out.push(`Receptor '${r.name}' ~${r.offset_m} m off trace at hr ${r.eta_hr} (${r.dist_km} km downstream)`);
        }
    }
    return out;
}
/** An engine-shaped river result for the widget panel, built from a hosted run. */
function incidentResult(run, rows, sites, warnings) {
    var _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
    const m = run.meta || {};
    const jobson = runIsJobson(rows, m);
    const last = rows[rows.length - 1];
    return {
        mode: 'river',
        river_name: ((_c = rows.find((r) => r.stream_name)) === null || _c === void 0 ? void 0 : _c.stream_name) || 'Trace',
        as_of: m.as_of || 'live',
        safety_factor: (_d = m.sf) !== null && _d !== void 0 ? _d : 1.5,
        timing_model: jobson ? 'jobson' : 'hydraulic',
        q_confidence: m.flow || undefined,
        q_method: undefined,
        gauges_used: [],
        distance_km_24h: last ? last.cum_dist / 1000 : 0,
        trace: rows,
        hourly: [],
        sites,
        warnings,
        runRecord: {
            source: 'incident trajectory layer',
            incident_id: run.incidentId, project: run.project, client: run.client,
            engine_version: m.engine || null, timing_model: jobson ? 'jobson' : 'hydraulic', safety_factor: (_e = m.sf) !== null && _e !== void 0 ? _e : null,
            generated_at: run.runTime, data_fetched_at: m.fetched || null, as_of: m.as_of || 'live',
            q_confidence: m.flow || null, spill_point: { lat: (_f = m.spill_lat) !== null && _f !== void 0 ? _f : (_g = rows[0]) === null || _g === void 0 ? void 0 : _g.lat, lon: (_h = m.spill_lon) !== null && _h !== void 0 ? _h : (_j = rows[0]) === null || _j === void 0 ? void 0 : _j.lon },
            snap: { comid: (_k = m.comid) !== null && _k !== void 0 ? _k : null },
        },
        incident: {
            id: run.incidentId, project: run.project, client: run.client, runTime: run.runTime,
            spill: { lat: (_l = m.spill_lat) !== null && _l !== void 0 ? _l : (_m = rows[0]) === null || _m === void 0 ? void 0 : _m.lat, lon: (_o = m.spill_lon) !== null && _o !== void 0 ? _o : (_p = rows[0]) === null || _p === void 0 ? void 0 : _p.lon },
            jobson,
        },
    };
}
/** "2:35 PM MDT" (or the raw string if it does not parse). Naive pre-'Z' stamps were UTC too. */
function fmtRunTime(iso) {
    if (!iso)
        return '';
    const d = new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(iso) ? iso : `${iso}Z`);
    if (isNaN(d.getTime()))
        return iso;
    return d.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
}
/** Module-level: survives the widget closing/reopening (a controller unmounts it). */
const incidentRunCache = { key: '', value: null };

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9zaGFyZWQtY29kZS9pbmNpZGVudC10cmFjZS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7OztVQUFBO1VBQ0E7Ozs7O1dDREE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQSxFOzs7OztXQ1BBLHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7OztXQ05BLDJCOzs7Ozs7Ozs7O0FDQUE7OztLQUdLO0FBQ0wscUJBQXVCLEdBQUcsTUFBTSxDQUFDLFVBQVUsQ0FBQyxPQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDSm5EOzs7Ozs7Ozs7Ozs7O0dBYUc7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUVIOzs7NkVBRzZFO0FBQzdFLE1BQU0sZUFBZSxHQUFHLENBQUMsYUFBYSxFQUFFLFNBQVMsRUFBRSxVQUFVLEVBQUUsVUFBVSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsWUFBWSxFQUFFLGNBQWMsQ0FBQztBQWN0SCxNQUFNLEVBQUUsR0FBRyxDQUFDLENBQVMsRUFBRSxFQUFFLENBQUMsTUFBTSxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQyxXQUFXLEVBQUU7QUFDdkQsTUFBTSxJQUFJLEdBQUcsQ0FBQyxDQUFTLEVBQUUsRUFBRSxDQUFDLElBQUksTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDLEdBQUc7QUFFaEU7OzRGQUU0RjtBQUNyRixTQUFlLHNCQUFzQixDQUFFLElBQW9CLEVBQUUsSUFBZTs7O1FBQ2pGLE1BQU0sSUFBSSxHQUFHLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxNQUFNLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDL0Qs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Q0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxHQUFHLEdBQUcsRUFDN0MsT0FBTyxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxHQUFHLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFDdEQsUUFBUSxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsS0FBSyxDQUFDLEVBQzNCLGFBQWEsRUFBRSxJQUFJLENBQUMsS0FBSyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxXQUFXLEdBQUcsRUFBRSxDQUFDLEdBQUcsRUFBRSxFQUN0RCxXQUFXLEVBQUUsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxHQUFHLElBQUksRUFDckQsT0FBTyxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUMsR0FBRyxHQUFHLEdBQzdDO1lBQ0QsSUFBSSxNQUFNLEVBQUUsQ0FBQztnQkFDWCxHQUFHLENBQUMsWUFBWSxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLFVBQVUsR0FBRyxHQUFHLENBQUMsR0FBRyxHQUFHO2dCQUMzRCxHQUFHLENBQUMsV0FBVyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLE1BQU0sR0FBRyxHQUFHLENBQUMsR0FBRyxHQUFHO2dCQUN0RCxHQUFHLENBQUMsUUFBUSxHQUFHLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxPQUFPLEtBQUssSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxPQUFPLEdBQUcsR0FBRyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxJQUFJO1lBQ3RGLENBQUM7WUFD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Q0FBQyxPQUFPO1lBQ2xGLEtBQUssRUFBRSxFQUFFLEdBQUcsRUFBRSxPQUFDLENBQUMsU0FBUyxtQ0FBSSxVQUFJLENBQUMsQ0FBQyxDQUFDLDBDQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsT0FBQyxDQUFDLFNBQVMsbUNBQUksVUFBSSxDQUFDLENBQUMsQ0FBQywwQ0FBRSxHQUFHLEVBQUU7WUFDN0UsTUFBTTtTQUNQO0tBQ0Y7QUFDSCxDQUFDO0FBRUQsaUdBQWlHO0FBQzFGLFNBQVMsVUFBVSxDQUFFLEdBQVc7SUFDckMsSUFBSSxDQUFDLEdBQUc7UUFBRSxPQUFPLEVBQUU7SUFDbkIsTUFBTSxDQUFDLEdBQUcsSUFBSSxJQUFJLENBQUMsc0JBQXNCLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxHQUFHLENBQUM7SUFDdEUsSUFBSSxLQUFLLENBQUMsQ0FBQyxDQUFDLE9BQU8sRUFBRSxDQUFDO1FBQUUsT0FBTyxHQUFHO0lBQ2xDLE9BQU8sQ0FBQyxDQUFDLGNBQWMsQ0FBQyxTQUFTLEVBQUUsRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxTQUFTLEVBQUUsSUFBSSxFQUFFLFNBQVMsRUFBRSxNQUFNLEVBQUUsU0FBUyxFQUFFLFlBQVksRUFBRSxPQUFPLEVBQUUsQ0FBQztBQUNuSSxDQUFDO0FBRUQsc0ZBQXNGO0FBQy9FLE1BQU0sZ0JBQWdCLEdBQWdDLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9zaGFyZWQtY29kZS9pbmNpZGVudC10cmFjZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBUaGUgcmVxdWlyZSBzY29wZVxudmFyIF9fd2VicGFja19yZXF1aXJlX18gPSB7fTtcblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCIvKipcclxuICogSW5jaWRlbnQgdHJhY2Ug4oCUIHJlYWQgdGhlIGluY2lkZW50IGFkbWluJ3MgYXV0b21hdGVkIHRyYWplY3RvcnkgYmFjayBvZmYgdGhlIG1hcC5cclxuICpcclxuICogV2hlbiBhbiBpbmNpZGVudCBpcyBvcGVuZWQgaW4gdGhlIFdSSSBpbmNpZGVudCBhZG1pbiwgdGhlIHdyaS1zcGlsbC1jYWxsb3V0IHdvcmtlclxyXG4gKiBydW5zIHRoZSBTQU1FIGVuZ2luZSBhcyB0aGUgc3BpbGwtdHJhY2Ugd2lkZ2V0IChzYW1lIGNvbmZpZzogSm9ic29uLCBTRiAxLjUg4oCUXHJcbiAqIHdvcmtlci90cmFjZS1jb25maWcuanNvbikgYW5kIHB1Ymxpc2hlcyBpdCB0byBJbmNpZGVudF9Eb3duc3RyZWFtX1RyYWNlX0NvbnRpbnVvdXNcclxuICogLyBfSG91cmx5IC8gX0xpbmVzLCBmaWx0ZXJlZCBwZXIgbWFwIGJ5IFByb2plY3QuIFRoaXMgbW9kdWxlIGZpbmRzIHRoYXQgbGF5ZXIgaW5cclxuICogdGhlIG1hcCwgbG9hZHMgdGhlIG5ld2VzdCBydW4sIGFuZCByZWJ1aWxkcyB0aGUgZW5naW5lLXNoYXBlZCB0cmFjZSByb3dzIHNvIHRoZVxyXG4gKiB3aWRnZXQgY2FuIGxpc3QgdGhlIGltcGFjdGVkIHN0cmF0ZWd5IHNpdGVzIGFuZCBuZWFyZXN0IHJlc291cmNlcyBmb3IgaXQgd2l0aG91dFxyXG4gKiByZS1ydW5uaW5nIHRoZSBtb2RlbCAod2hpY2ggd291bGQgcHVsbCBhIG5ld2VyIGdhdWdlIHJlYWRpbmcgYW5kIGRyaWZ0KS5cclxuICpcclxuICogVHlwZS1vbmx5IGltcG9ydHM6IG5vdGhpbmcgaGVyZSBuZWVkcyB0aGUgQXJjR0lTIHJ1bnRpbWUsIHNvIGl0IGNhbiBiZSB0ZXN0ZWQgaW5cclxuICogTm9kZSBhZ2FpbnN0IHRyYWNlLWVuZ2luZS5qcyAoc2VlIGluY2lkZW50LXRyYWNlIHBhcml0eSBjaGVjayBpbiB0aGUgUFIpLlxyXG4gKi9cclxuXHJcbi8qKiBGaWVsZHMgdGhhdCBpZGVudGlmeSB0aGUgQ29udGludW91cyB0cmFjZSBsYXllciAoc291cmNlIG9yIGFueSBjbGllbnQgdmlldykuXHJcbiAqICB0aW1lX3N0YW1wICsgc2VnbWVudF90aW1lIGFyZSBDb250aW51b3VzLW9ubHk6IHRoZSBIb3VybHkgbGF5ZXIgQUxTTyBoYXNcclxuICogIGluY2lkZW50X2lkL1Byb2plY3QvY3VtX3RpbWUvY3VtX2Rpc3QvbGF0L2xvbiAoYnV0IHJ1bl90aW1lKSwgYW5kIG1hdGNoaW5nIGl0XHJcbiAqICBmYWlsZWQgdGhlIGZpcnN0IGRlcGxveSB3aXRoIFwiJ3RpbWVfc3RhbXAgREVTQycgcGFyYW1ldGVyIGlzIGludmFsaWRcIi4gKi9cclxuY29uc3QgUkVRVUlSRURfRklFTERTID0gWydpbmNpZGVudF9pZCcsICdwcm9qZWN0JywgJ2N1bV90aW1lJywgJ2N1bV9kaXN0JywgJ2xhdCcsICdsb24nLCAndGltZV9zdGFtcCcsICdzZWdtZW50X3RpbWUnXVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBJbmNpZGVudFJ1biB7XHJcbiAgbGF5ZXI6IF9fZXNyaS5GZWF0dXJlTGF5ZXJcclxuICBpbmNpZGVudElkOiBzdHJpbmdcclxuICBwcm9qZWN0OiBzdHJpbmdcclxuICBjbGllbnQ6IHN0cmluZ1xyXG4gIC8qKiB3b3JrZXIgcHVibGlzaCB0aW1lIChJU087ICdaJyBzaW5jZSAyMDI2LTEwLTIwLCBuYWl2ZSBiZWZvcmUpIOKAlCBhbHNvIHRoZSBjYWNoZSBrZXkgKi9cclxuICBydW5UaW1lOiBzdHJpbmdcclxuICAvKiogcnVuX21ldGEgSlNPTiAoZW5naW5lLCB0aW1pbmcsIHNmLCBmZXRjaGVkLCBhc19vZiwgZmxvdywgc3BpbGxfbGF0L2xvbiwgY29taWQpIOKAlCB7fSBvbiBwcmUtMjAyNi0xMC0yMCByb3dzICovXHJcbiAgbWV0YTogYW55XHJcbiAga2V5OiBzdHJpbmdcclxufVxyXG5cclxuY29uc3QgbGMgPSAoczogc3RyaW5nKSA9PiBTdHJpbmcocyB8fCAnJykudG9Mb3dlckNhc2UoKVxyXG5jb25zdCBzcWxRID0gKHM6IHN0cmluZykgPT4gYCcke1N0cmluZyhzKS5yZXBsYWNlKC8nL2csIFwiJydcIil9J2BcclxuXHJcbi8qKiBUaGUgQ29udGludW91cyB0cmFjZSBsYXllciBpbiB0aGlzIG1hcCwgaWYgYW55LiBNYXRjaGVzIG9uIHNjaGVtYSwgbm90IFVSTCBvciB0aXRsZSxcclxuICogIHNvIHRoZSBzb3VyY2UgYW5kIGV2ZXJ5IGNsaWVudCB2aWV3IChCTlNGIC8gTVRXWSAvIFVQKSBhcmUgZm91bmQgdGhlIHNhbWUgd2F5LlxyXG4gKiAgYHVybHNgICh3aWRnZXQgY29uZmlnIGluY2lkZW50VHJhY2VVcmxzKSBuYXJyb3dzIHRoZSBzZWFyY2ggd2hlbiBhIG1hcCBob2xkcyBzZXZlcmFsLiAqL1xyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmluZEluY2lkZW50VHJhY2VMYXllciAodmlldzogX19lc3JpLk1hcFZpZXcsIHVybHM/OiBzdHJpbmdbXSk6IFByb21pc2U8X19lc3JpLkZlYXR1cmVMYXllciB8IG51bGw+IHtcclxuICBjb25zdCB3YW50ID0gKHVybHMgfHwgW10pLm1hcCgodSkgPT4gbGModSkucmVwbGFjZSgvXFwvKyQvLCAnJykpXHJcbiAgY29uc3QgbGF5ZXJzID0gKHZpZXc/Lm1hcD8uYWxsTGF5ZXJzPy50b0FycmF5Py4oKSB8fCBbXSkuZmlsdGVyKChsOiBhbnkpID0+IGwudHlwZSA9PT0gJ2ZlYXR1cmUnKSBhcyBfX2VzcmkuRmVhdHVyZUxheWVyW11cclxuICBmb3IgKGNvbnN0IGwgb2YgbGF5ZXJzKSB7XHJcbiAgICB0cnkge1xyXG4gICAgICBpZiAod2FudC5sZW5ndGgpIHtcclxuICAgICAgICBjb25zdCB1ID0gbGMoYCR7bC51cmx9LyR7bC5sYXllcklkfWApXHJcbiAgICAgICAgaWYgKCF3YW50LnNvbWUoKHcpID0+IHUgPT09IHcgfHwgbGMobC51cmwpID09PSB3KSkgY29udGludWVcclxuICAgICAgfVxyXG4gICAgICBhd2FpdCBsLmxvYWQoKVxyXG4gICAgICBjb25zdCBuYW1lcyA9IG5ldyBTZXQoKGwuZmllbGRzIHx8IFtdKS5tYXAoKGYpID0+IGxjKGYubmFtZSkpKVxyXG4gICAgICBpZiAoUkVRVUlSRURfRklFTERTLmV2ZXJ5KChmKSA9PiBuYW1lcy5oYXMoZikpKSByZXR1cm4gbFxyXG4gICAgfSBjYXRjaCAoZSkgeyAvKiBhIGxheWVyIHRoYXQgd2lsbCBub3QgbG9hZCBpcyBub3Qgb3VycyAqLyB9XHJcbiAgfVxyXG4gIHJldHVybiBudWxsXHJcbn1cclxuXHJcbi8qKiBOZXdlc3QgcnVuIHZpc2libGUgdGhyb3VnaCB0aGUgbGF5ZXIncyBvd24gbWFwIGZpbHRlciAoZGVmaW5pdGlvbkV4cHJlc3Npb24pLiAqL1xyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbGF0ZXN0SW5jaWRlbnRSdW4gKGxheWVyOiBfX2VzcmkuRmVhdHVyZUxheWVyKTogUHJvbWlzZTxJbmNpZGVudFJ1biB8IG51bGw+IHtcclxuICBjb25zdCBuYW1lcyA9IG5ldyBTZXQoKGxheWVyLmZpZWxkcyB8fCBbXSkubWFwKChmKSA9PiBmLm5hbWUpKVxyXG4gIGNvbnN0IHEgPSBsYXllci5jcmVhdGVRdWVyeSgpXHJcbiAgcS5vdXRGaWVsZHMgPSBbJ2luY2lkZW50X2lkJywgJ1Byb2plY3QnLCAnQ2xpZW50JywgJ3RpbWVfc3RhbXAnLCAuLi4obmFtZXMuaGFzKCdydW5fbWV0YScpID8gWydydW5fbWV0YSddIDogW10pXVxyXG4gICAgLmZpbHRlcigoZikgPT4gbmFtZXMuaGFzKGYpKVxyXG4gIHEucmV0dXJuR2VvbWV0cnkgPSBmYWxzZVxyXG4gIHEub3JkZXJCeUZpZWxkcyA9IFsndGltZV9zdGFtcCBERVNDJ11cclxuICBxLm51bSA9IDFcclxuICBjb25zdCBmcyA9IGF3YWl0IGxheWVyLnF1ZXJ5RmVhdHVyZXMocSlcclxuICBjb25zdCBhID0gZnMuZmVhdHVyZXNbMF0/LmF0dHJpYnV0ZXNcclxuICBpZiAoIWEpIHJldHVybiBudWxsXHJcbiAgbGV0IG1ldGE6IGFueSA9IHt9XHJcbiAgdHJ5IHsgbWV0YSA9IGEucnVuX21ldGEgPyBKU09OLnBhcnNlKGEucnVuX21ldGEpIDoge30gfSBjYXRjaCAoZSkgeyBtZXRhID0ge30gfVxyXG4gIGNvbnN0IGluY2lkZW50SWQgPSBTdHJpbmcoYS5pbmNpZGVudF9pZCA/PyAnJylcclxuICBjb25zdCBwcm9qZWN0ID0gU3RyaW5nKGEuUHJvamVjdCA/PyAnJylcclxuICBjb25zdCBydW5UaW1lID0gU3RyaW5nKGEudGltZV9zdGFtcCA/PyAnJylcclxuICByZXR1cm4ge1xyXG4gICAgbGF5ZXIsIGluY2lkZW50SWQsIHByb2plY3QsIGNsaWVudDogU3RyaW5nKGEuQ2xpZW50ID8/ICcnKSwgcnVuVGltZSwgbWV0YSxcclxuICAgIGtleTogYCR7bGF5ZXIudXJsfS8ke2xheWVyLmxheWVySWR9fCR7aW5jaWRlbnRJZH18JHtwcm9qZWN0fXwke3J1blRpbWV9YCxcclxuICB9XHJcbn1cclxuXHJcbi8qKiBBbGwgQ29udGludW91cyByb3dzIG9mIG9uZSBydW4sIG9yZGVyZWQgZG93bnN0cmVhbSwgYXMgZW5naW5lIHRyYWNlIHJvd3MuICovXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkSW5jaWRlbnRSb3dzIChydW46IEluY2lkZW50UnVuKTogUHJvbWlzZTxhbnlbXT4ge1xyXG4gIGNvbnN0IHsgbGF5ZXIgfSA9IHJ1blxyXG4gIGNvbnN0IG5hbWVzID0gbmV3IFNldCgobGF5ZXIuZmllbGRzIHx8IFtdKS5tYXAoKGYpID0+IGYubmFtZSkpXHJcbiAgY29uc3QgYmFzZSA9IGxheWVyLmNyZWF0ZVF1ZXJ5KClcclxuICBjb25zdCBzY29wZSA9IGBpbmNpZGVudF9pZCA9ICR7c3FsUShydW4uaW5jaWRlbnRJZCl9IEFORCBQcm9qZWN0ID0gJHtzcWxRKHJ1bi5wcm9qZWN0KX1gICtcclxuICAgIChydW4ucnVuVGltZSA/IGAgQU5EIHRpbWVfc3RhbXAgPSAke3NxbFEocnVuLnJ1blRpbWUpfWAgOiAnJylcclxuICBjb25zdCB3aGVyZSA9IGJhc2Uud2hlcmUgJiYgYmFzZS53aGVyZSAhPT0gJzE9MScgPyBgKCR7YmFzZS53aGVyZX0pIEFORCAke3Njb3BlfWAgOiBzY29wZVxyXG4gIGNvbnN0IGZpZWxkcyA9IFsnbGF0JywgJ2xvbicsICdjdW1fZGlzdCcsICdjdW1fdGltZScsICd2ZWxvY2l0eScsICdRJyxcclxuICAgICd0X2xlYWQnLCAndF9wZWFrJywgJ3RfbGVhZF9taW4nLCAndF9jbGVhcicsICd3aWR0aF9tJywgJ2RlcHRoX20nLCAnc3RyZWFtX25hbWUnXS5maWx0ZXIoKGYpID0+IG5hbWVzLmhhcyhmKSlcclxuICBjb25zdCBwYWdlID0gKGxheWVyIGFzIGFueSkubWF4UmVjb3JkQ291bnQgfHwgMTAwMFxyXG4gIGNvbnN0IG91dDogYW55W10gPSBbXVxyXG4gIGZvciAobGV0IHN0YXJ0ID0gMDsgOyBzdGFydCArPSBwYWdlKSB7XHJcbiAgICBjb25zdCBxID0gbGF5ZXIuY3JlYXRlUXVlcnkoKVxyXG4gICAgcS53aGVyZSA9IHdoZXJlXHJcbiAgICBxLm91dEZpZWxkcyA9IGZpZWxkc1xyXG4gICAgcS5yZXR1cm5HZW9tZXRyeSA9IGZhbHNlXHJcbiAgICBxLm9yZGVyQnlGaWVsZHMgPSBbJ2N1bV9kaXN0IEFTQyddXHJcbiAgICBxLnN0YXJ0ID0gc3RhcnRcclxuICAgIHEubnVtID0gcGFnZVxyXG4gICAgY29uc3QgZnMgPSBhd2FpdCBsYXllci5xdWVyeUZlYXR1cmVzKHEpXHJcbiAgICBmb3IgKGNvbnN0IGYgb2YgZnMuZmVhdHVyZXMpIG91dC5wdXNoKGYuYXR0cmlidXRlcylcclxuICAgIGlmIChmcy5mZWF0dXJlcy5sZW5ndGggPCBwYWdlICYmICFmcy5leGNlZWRlZFRyYW5zZmVyTGltaXQpIGJyZWFrXHJcbiAgfVxyXG4gIGNvbnN0IG51bSA9ICh2OiBhbnkpID0+ICh2ID09PSBudWxsIHx8IHYgPT09IHVuZGVmaW5lZCB8fCB2ID09PSAnJyA/IG51bGwgOiBOdW1iZXIodikpXHJcbiAgcmV0dXJuIG91dC5tYXAoKGEpID0+ICh7XHJcbiAgICBsYXQ6IG51bShhLmxhdCksIGxvbjogbnVtKGEubG9uKSwgY3VtX2Rpc3Q6IG51bShhLmN1bV9kaXN0KSwgY3VtX3RpbWU6IG51bShhLmN1bV90aW1lKSxcclxuICAgIHZlbG9jaXR5OiBudW0oYS52ZWxvY2l0eSksIFFfbTNzOiBudW0oYS5RKSxcclxuICAgIHRfbGVhZDogbnVtKGEudF9sZWFkKSwgdF9wZWFrOiBudW0oYS50X3BlYWspLCB0X2xlYWRfbWluOiBudW0oYS50X2xlYWRfbWluKSwgdF9jbGVhcjogbnVtKGEudF9jbGVhciksXHJcbiAgICB3aWR0aF9maW5hbDogbnVtKGEud2lkdGhfbSksIGRlcHRoOiBudW0oYS5kZXB0aF9tKSwgc3RyZWFtX25hbWU6IGEuc3RyZWFtX25hbWUsXHJcbiAgfSkpLmZpbHRlcigocikgPT4gci5sYXQgIT09IG51bGwgJiYgci5sb24gIT09IG51bGwpXHJcbn1cclxuXHJcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4vLyBTaXRlIHByb3hpbWl0eSDigJQgYSBsaW5lLWZvci1saW5lIG1pcnJvciBvZiBjb21wdXRlVHJhY2UoKSdzIHByb3hpbWl0eSgpIGluXHJcbi8vIHRyYWNlLWVuZ2luZS5qcyAodjEuMTIuMiwgXCI3LiBzaXRlIEVUQXMgKyByZWNlcHRvciB3YXJuaW5nc1wiKS4gS2VwdCBoZXJlIHJhdGhlclxyXG4vLyB0aGFuIGV4cG9ydGVkIGZyb20gdGhlIGVuZ2luZSBzbyB0aGUgZml2ZSBoYW5kLXN5bmNlZCBlbmdpbmUgY29waWVzIGFuZCAxNVxyXG4vLyBkZXBsb3llZCBhcHBzIGRvIG5vdCBjaHVybiBmb3Igb25lIGNvbnN1bWVyOyB0aGUgUFIncyBwYXJpdHkgY2hlY2sgcnVucyBib3RoXHJcbi8vIG9uIHRoZSBzYW1lIHJvd3MgYW5kIGFzc2VydHMgaWRlbnRpY2FsIG91dHB1dC4gQ2hhbmdlIG9uZSwgY2hhbmdlIHRoZSBvdGhlci5cclxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbmNvbnN0IFJfRUFSVEggPSA2MzcxMDA4LjggLy8gZW5naW5lJ3MgY29uc3RhbnRcclxuZnVuY3Rpb24gaGF2ZXJzaW5lTSAobGF0MTogbnVtYmVyLCBsb24xOiBudW1iZXIsIGxhdDI6IG51bWJlciwgbG9uMjogbnVtYmVyKTogbnVtYmVyIHtcclxuICBjb25zdCBwMSA9IChsYXQxICogTWF0aC5QSSkgLyAxODBcclxuICBjb25zdCBwMiA9IChsYXQyICogTWF0aC5QSSkgLyAxODBcclxuICBjb25zdCBkcCA9IHAyIC0gcDFcclxuICBjb25zdCBkbCA9ICgobG9uMiAtIGxvbjEpICogTWF0aC5QSSkgLyAxODBcclxuICBjb25zdCBhID0gTWF0aC5zaW4oZHAgLyAyKSAqKiAyICsgTWF0aC5jb3MocDEpICogTWF0aC5jb3MocDIpICogTWF0aC5zaW4oZGwgLyAyKSAqKiAyXHJcbiAgcmV0dXJuIDIgKiBSX0VBUlRIICogTWF0aC5hc2luKE1hdGguc3FydChhKSlcclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBTaXRlU2V0IHsgZmVhdHM6IGFueVtdLCBidWZmZXJfbT86IG51bWJlciB9XHJcblxyXG5mdW5jdGlvbiBwcm94aW1pdHkgKGRmOiBhbnlbXSwgc2V0OiBTaXRlU2V0LCBqb2Jzb246IGJvb2xlYW4pOiBhbnlbXSB7XHJcbiAgY29uc3QgdGltZU9mID0gKHI6IGFueSkgPT4gKGpvYnNvbiA/IHIudF9sZWFkIDogci5jdW1fdGltZSlcclxuICBjb25zdCBidWYgPSBzZXQuYnVmZmVyX20gPz8gNDAwXHJcbiAgY29uc3Qgb3V0OiBhbnlbXSA9IFtdXHJcbiAgZm9yIChjb25zdCBmIG9mIHNldC5mZWF0cyB8fCBbXSkge1xyXG4gICAgaWYgKGYubGF0ID09PSB1bmRlZmluZWQgfHwgZi5sb24gPT09IHVuZGVmaW5lZCkgY29udGludWVcclxuICAgIGxldCBiZXN0RCA9IEluZmluaXR5LCBpID0gMFxyXG4gICAgZm9yIChsZXQgayA9IDA7IGsgPCBkZi5sZW5ndGg7IGsrKykge1xyXG4gICAgICBjb25zdCBkID0gaGF2ZXJzaW5lTShkZltrXS5sYXQsIGRmW2tdLmxvbiwgZi5sYXQsIGYubG9uKVxyXG4gICAgICBpZiAoZCA8IGJlc3REKSB7IGJlc3REID0gZDsgaSA9IGsgfVxyXG4gICAgfVxyXG4gICAgaWYgKGJlc3REIDw9IGJ1Zikge1xyXG4gICAgICBjb25zdCB7IGxhdDogX2EsIGxvbjogX2IsIC4uLnJlc3QgfSA9IGZcclxuICAgICAgY29uc3Qgcm93OiBhbnkgPSB7XHJcbiAgICAgICAgLi4ucmVzdCxcclxuICAgICAgICBldGFfaHI6IE1hdGgucm91bmQodGltZU9mKGRmW2ldKSAqIDEwMCkgLyAxMDAsXHJcbiAgICAgICAgZGlzdF9rbTogTWF0aC5yb3VuZCgoZGZbaV0uY3VtX2Rpc3QgLyAxMDAwKSAqIDEwKSAvIDEwLFxyXG4gICAgICAgIG9mZnNldF9tOiBNYXRoLnJvdW5kKGJlc3REKSxcclxuICAgICAgICByaXZlcl93aWR0aF9tOiBNYXRoLnJvdW5kKGRmW2ldLndpZHRoX2ZpbmFsICogMTApIC8gMTAsXHJcbiAgICAgICAgdmVsb2NpdHlfbXM6IE1hdGgucm91bmQoZGZbaV0udmVsb2NpdHkgKiAxMDAwKSAvIDEwMDAsXHJcbiAgICAgICAgZGVwdGhfbTogTWF0aC5yb3VuZChkZltpXS5kZXB0aCAqIDEwMCkgLyAxMDAsXHJcbiAgICAgIH1cclxuICAgICAgaWYgKGpvYnNvbikge1xyXG4gICAgICAgIHJvdy5ldGFfZWFybHlfaHIgPSBNYXRoLnJvdW5kKGRmW2ldLnRfbGVhZF9taW4gKiAxMDApIC8gMTAwXHJcbiAgICAgICAgcm93LmV0YV9wZWFrX2hyID0gTWF0aC5yb3VuZChkZltpXS50X3BlYWsgKiAxMDApIC8gMTAwXHJcbiAgICAgICAgcm93LmNsZWFyX2hyID0gZGZbaV0udF9jbGVhciAhPT0gbnVsbCA/IE1hdGgucm91bmQoZGZbaV0udF9jbGVhciAqIDEwMCkgLyAxMDAgOiBudWxsXHJcbiAgICAgIH1cclxuICAgICAgb3V0LnB1c2gocm93KVxyXG4gICAgfVxyXG4gIH1cclxuICBvdXQuc29ydCgoYSwgYikgPT4gYS5ldGFfaHIgLSBiLmV0YV9ocilcclxuICByZXR1cm4gb3V0XHJcbn1cclxuXHJcbi8qKiBKb2Jzb24gb25seSB3aGVuIHRoZSByb3dzIGFjdHVhbGx5IGNhcnJ5IGl0IChwcmUtMjAyNi0xMC0yMCBydW5zIGFyZSBoeWRyYXVsaWMpLiAqL1xyXG5leHBvcnQgY29uc3QgcnVuSXNKb2Jzb24gPSAocm93czogYW55W10sIG1ldGE6IGFueSk6IGJvb2xlYW4gPT5cclxuICAobWV0YT8udGltaW5nID8gbWV0YS50aW1pbmcgPT09ICdqb2Jzb24nIDogdHJ1ZSkgJiYgcm93cy5sZW5ndGggPiAwICYmIHJvd3MuZXZlcnkoKHIpID0+IHIudF9sZWFkICE9PSBudWxsICYmIHIudF9sZWFkX21pbiAhPT0gbnVsbClcclxuXHJcbi8qKiBTdHJhdGVneSBzaXRlcyBpbiByZWFjaCwgc29ydGVkIGJ5IEVUQSDigJQgd2hhdCBjb21wdXRlVHJhY2UoKSByZXR1cm5zIGFzIGBzaXRlc2AuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBzaXRlc0Fsb25nVHJhY2UgKHJvd3M6IGFueVtdLCBzaXRlU2V0czogU2l0ZVNldFtdLCBqb2Jzb246IGJvb2xlYW4pOiBhbnlbXSB7XHJcbiAgY29uc3Qgc2l0ZXM6IGFueVtdID0gW11cclxuICBmb3IgKGNvbnN0IHMgb2Ygc2l0ZVNldHMgfHwgW10pIHNpdGVzLnB1c2goLi4ucHJveGltaXR5KHJvd3MsIHMsIGpvYnNvbikpXHJcbiAgc2l0ZXMuc29ydCgoYSwgYikgPT4gYS5ldGFfaHIgLSBiLmV0YV9ocilcclxuICByZXR1cm4gc2l0ZXNcclxufVxyXG5cclxuLyoqIFJlY2VwdG9yIHdhcm5pbmdzLCBzYW1lIHRleHQgYXMgdGhlIGVuZ2luZSdzLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gcmVjZXB0b3JXYXJuaW5ncyAocm93czogYW55W10sIHJlY2VwdG9yU2V0czogU2l0ZVNldFtdLCBqb2Jzb246IGJvb2xlYW4pOiBzdHJpbmdbXSB7XHJcbiAgY29uc3Qgb3V0OiBzdHJpbmdbXSA9IFtdXHJcbiAgZm9yIChjb25zdCBzIG9mIHJlY2VwdG9yU2V0cyB8fCBbXSkge1xyXG4gICAgZm9yIChjb25zdCByIG9mIHByb3hpbWl0eShyb3dzLCBzLCBqb2Jzb24pKSB7XHJcbiAgICAgIG91dC5wdXNoKGBSZWNlcHRvciAnJHtyLm5hbWV9JyB+JHtyLm9mZnNldF9tfSBtIG9mZiB0cmFjZSBhdCBociAke3IuZXRhX2hyfSAoJHtyLmRpc3Rfa219IGttIGRvd25zdHJlYW0pYClcclxuICAgIH1cclxuICB9XHJcbiAgcmV0dXJuIG91dFxyXG59XHJcblxyXG4vKiogQW4gZW5naW5lLXNoYXBlZCByaXZlciByZXN1bHQgZm9yIHRoZSB3aWRnZXQgcGFuZWwsIGJ1aWx0IGZyb20gYSBob3N0ZWQgcnVuLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gaW5jaWRlbnRSZXN1bHQgKHJ1bjogSW5jaWRlbnRSdW4sIHJvd3M6IGFueVtdLCBzaXRlczogYW55W10sIHdhcm5pbmdzOiBzdHJpbmdbXSk6IGFueSB7XHJcbiAgY29uc3QgbSA9IHJ1bi5tZXRhIHx8IHt9XHJcbiAgY29uc3Qgam9ic29uID0gcnVuSXNKb2Jzb24ocm93cywgbSlcclxuICBjb25zdCBsYXN0ID0gcm93c1tyb3dzLmxlbmd0aCAtIDFdXHJcbiAgcmV0dXJuIHtcclxuICAgIG1vZGU6ICdyaXZlcicsXHJcbiAgICByaXZlcl9uYW1lOiByb3dzLmZpbmQoKHIpID0+IHIuc3RyZWFtX25hbWUpPy5zdHJlYW1fbmFtZSB8fCAnVHJhY2UnLFxyXG4gICAgYXNfb2Y6IG0uYXNfb2YgfHwgJ2xpdmUnLFxyXG4gICAgc2FmZXR5X2ZhY3RvcjogbS5zZiA/PyAxLjUsXHJcbiAgICB0aW1pbmdfbW9kZWw6IGpvYnNvbiA/ICdqb2Jzb24nIDogJ2h5ZHJhdWxpYycsXHJcbiAgICBxX2NvbmZpZGVuY2U6IG0uZmxvdyB8fCB1bmRlZmluZWQsXHJcbiAgICBxX21ldGhvZDogdW5kZWZpbmVkLFxyXG4gICAgZ2F1Z2VzX3VzZWQ6IFtdLFxyXG4gICAgZGlzdGFuY2Vfa21fMjRoOiBsYXN0ID8gbGFzdC5jdW1fZGlzdCAvIDEwMDAgOiAwLFxyXG4gICAgdHJhY2U6IHJvd3MsXHJcbiAgICBob3VybHk6IFtdLFxyXG4gICAgc2l0ZXMsXHJcbiAgICB3YXJuaW5ncyxcclxuICAgIHJ1blJlY29yZDoge1xyXG4gICAgICBzb3VyY2U6ICdpbmNpZGVudCB0cmFqZWN0b3J5IGxheWVyJyxcclxuICAgICAgaW5jaWRlbnRfaWQ6IHJ1bi5pbmNpZGVudElkLCBwcm9qZWN0OiBydW4ucHJvamVjdCwgY2xpZW50OiBydW4uY2xpZW50LFxyXG4gICAgICBlbmdpbmVfdmVyc2lvbjogbS5lbmdpbmUgfHwgbnVsbCwgdGltaW5nX21vZGVsOiBqb2Jzb24gPyAnam9ic29uJyA6ICdoeWRyYXVsaWMnLCBzYWZldHlfZmFjdG9yOiBtLnNmID8/IG51bGwsXHJcbiAgICAgIGdlbmVyYXRlZF9hdDogcnVuLnJ1blRpbWUsIGRhdGFfZmV0Y2hlZF9hdDogbS5mZXRjaGVkIHx8IG51bGwsIGFzX29mOiBtLmFzX29mIHx8ICdsaXZlJyxcclxuICAgICAgcV9jb25maWRlbmNlOiBtLmZsb3cgfHwgbnVsbCwgc3BpbGxfcG9pbnQ6IHsgbGF0OiBtLnNwaWxsX2xhdCA/PyByb3dzWzBdPy5sYXQsIGxvbjogbS5zcGlsbF9sb24gPz8gcm93c1swXT8ubG9uIH0sXHJcbiAgICAgIHNuYXA6IHsgY29taWQ6IG0uY29taWQgPz8gbnVsbCB9LFxyXG4gICAgfSxcclxuICAgIGluY2lkZW50OiB7XHJcbiAgICAgIGlkOiBydW4uaW5jaWRlbnRJZCwgcHJvamVjdDogcnVuLnByb2plY3QsIGNsaWVudDogcnVuLmNsaWVudCwgcnVuVGltZTogcnVuLnJ1blRpbWUsXHJcbiAgICAgIHNwaWxsOiB7IGxhdDogbS5zcGlsbF9sYXQgPz8gcm93c1swXT8ubGF0LCBsb246IG0uc3BpbGxfbG9uID8/IHJvd3NbMF0/LmxvbiB9LFxyXG4gICAgICBqb2Jzb24sXHJcbiAgICB9LFxyXG4gIH1cclxufVxyXG5cclxuLyoqIFwiMjozNSBQTSBNRFRcIiAob3IgdGhlIHJhdyBzdHJpbmcgaWYgaXQgZG9lcyBub3QgcGFyc2UpLiBOYWl2ZSBwcmUtJ1onIHN0YW1wcyB3ZXJlIFVUQyB0b28uICovXHJcbmV4cG9ydCBmdW5jdGlvbiBmbXRSdW5UaW1lIChpc286IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgaWYgKCFpc28pIHJldHVybiAnJ1xyXG4gIGNvbnN0IGQgPSBuZXcgRGF0ZSgvW3paXXxbKy1dXFxkXFxkOj9cXGRcXGQkLy50ZXN0KGlzbykgPyBpc28gOiBgJHtpc299WmApXHJcbiAgaWYgKGlzTmFOKGQuZ2V0VGltZSgpKSkgcmV0dXJuIGlzb1xyXG4gIHJldHVybiBkLnRvTG9jYWxlU3RyaW5nKHVuZGVmaW5lZCwgeyBtb250aDogJ3Nob3J0JywgZGF5OiAnbnVtZXJpYycsIGhvdXI6ICdudW1lcmljJywgbWludXRlOiAnMi1kaWdpdCcsIHRpbWVab25lTmFtZTogJ3Nob3J0JyB9KVxyXG59XHJcblxyXG4vKiogTW9kdWxlLWxldmVsOiBzdXJ2aXZlcyB0aGUgd2lkZ2V0IGNsb3NpbmcvcmVvcGVuaW5nIChhIGNvbnRyb2xsZXIgdW5tb3VudHMgaXQpLiAqL1xyXG5leHBvcnQgY29uc3QgaW5jaWRlbnRSdW5DYWNoZTogeyBrZXk6IHN0cmluZywgdmFsdWU6IGFueSB9ID0geyBrZXk6ICcnLCB2YWx1ZTogbnVsbCB9XHJcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==