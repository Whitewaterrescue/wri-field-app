System.register(["jimu-core/emotion","jimu-core","jimu-arcgis","esri/layers/GraphicsLayer","esri/layers/FeatureLayer","esri/Graphic","esri/geometry/Polygon","esri/geometry/Point"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_Graphic__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Polygon__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_Graphic__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Polygon__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__, "__esModule", { value: true });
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
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Polygon__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Polygon__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./your-extensions/widgets/fire-cone/src/fire-cone.ts"
/*!************************************************************!*\
  !*** ./your-extensions/widgets/fire-cone/src/fire-cone.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BANDS: () => (/* binding */ BANDS),
/* harmony export */   CALIBRATION: () => (/* binding */ CALIBRATION),
/* harmony export */   CONE_VERSION: () => (/* binding */ CONE_VERSION),
/* harmony export */   DEFAULT_CONE_CONFIG: () => (/* binding */ DEFAULT_CONE_CONFIG),
/* harmony export */   computeCone: () => (/* binding */ computeCone),
/* harmony export */   fetchFireData: () => (/* binding */ fetchFireData),
/* harmony export */   fetchHotspots: () => (/* binding */ fetchHotspots),
/* harmony export */   fetchPerimeterData: () => (/* binding */ fetchPerimeterData),
/* harmony export */   perimeterSeedRays: () => (/* binding */ perimeterSeedRays),
/* harmony export */   runCone: () => (/* binding */ runCone),
/* harmony export */   runPerimeterCone: () => (/* binding */ runPerimeterCone),
/* harmony export */   scaleIsochrones: () => (/* binding */ scaleIsochrones),
/* harmony export */   toGeoJson: () => (/* binding */ toGeoJson)
/* harmony export */ });
/* harmony import */ var _fire_engine__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./fire-engine */ "./your-extensions/widgets/fire-cone/src/fire-engine.ts");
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
// @ts-nocheck
/**
 * fire-cone.js — Fire threat cone: ray-marched isochrones + asset ETAs
 * =====================================================================
 *
 * Same architecture as the WRI spill-trajectory engine:
 *   fetchFireData(lat, lon, opts)  — ALL network I/O: LANDFIRE fuels/slope/aspect
 *                                    sampled along every ray (batched multipoint
 *                                    getSamples), NWS wind at the origin.
 *   computeCone(data, opts)        — pure math: Rothermel directional spread per
 *                                    step (fire-engine.js, golden-tested vs
 *                                    pyretechnics), cumulative time per ray,
 *                                    isochrone rings, asset ETAs, provenance.
 *
 * PLANNING-LEVEL: surface spread only — no spotting, no crowning, no suppression.
 * Nonburnable fuels (NB 91-99) stop rays (roads/water/urban act as barriers,
 * which real fires sometimes jump). Outputs are bands for deployment decisions.
 */

const CONE_VERSION = "0.4.0";
/**
 * Calibration presets from accumulated validation scores
 * (VALIDATION.md cases 1–3 + wildfire-watcher/validation-scores.jsonl):
 *  - likely:  barrier-respecting, sustained wind. 0.92× on an uncontained
 *    ordinary grass fire (Travin), 1.36× on a day-1-suppressed one
 *    (High Lonesome) — over-prediction on suppressed fires is by design.
 *  - max:     envelope mode + gusts. 0.69× on Smokehouse Creek.
 *  - extreme: max × spreadAdjustment 1.5 — covers the plume/spotting
 *    residual (≈1.0× on Smokehouse, the megafire regime).
 *  - suppressedClosureMph: observed closure toward assets among fires that
 *    DID advance, 2026-07-08 watcher snapshot scored 2026-08-08 (n=55 rate
 *    pairs; envelopes over-predicted suppressed fires median 32×, min 5.4×).
 *    UI context / expected band — never used to shrink the alerting envelope.
 */
/**
 * EXCEEDANCE BANDS, fitted 2026-09-09 from measured actual/predicted over 42
 * clean grower fire-days (replay.mjs --fit-bands, calibration/bands.json).
 *
 * These are multipliers on the LIKELY predicted DISTANCE, which is the quantity
 * that was measured — not on spreadAdjustment, whose effect on final distance is
 * non-linear (it scales ROS, which changes time-to-cross and interacts with the
 * sector and activity gates). Bands used to be asserted rather than measured:
 * `extreme` was a hand-set 1.5x, while the real p99 of actual/predicted is 9.2x.
 *
 * likely is the p50 BEST ESTIMATE, not a safety band — it is exceeded about
 * half the time by design. Use `max` or `extreme` for anything that has to
 * bracket the outcome.
 */
const BANDS = {
    fitted: "2026-09-09", n_grower_days: 42,
    likely: 1.0, // p50 best estimate — measured coverage 57%
    max: 3.53, // p90 — measured coverage 88%
    extreme: 9.21, // p99 — measured coverage 98%
    coverage_pct: { likely: 57, max: 88, extreme: 98 },
};
const CALIBRATION = {
    likely: { ignoreBarriers: false, useGusts: false, spreadAdjustment: 1.0 },
    max: { ignoreBarriers: true, useGusts: true, spreadAdjustment: 1.0 },
    extreme: { ignoreBarriers: true, useGusts: true, spreadAdjustment: 1.5 },
    suppressedClosureMph: { median: 0.026, p95: 0.08, max: 0.086, n: 55, scored: "2026-08-08" },
};
const LANDFIRE = {
    fuel: "https://lfps.usgs.gov/arcgis/rest/services/Landfire_LF2024/LF2024_FBFM40_CONUS/ImageServer/getSamples",
    slopeDeg: "https://lfps.usgs.gov/arcgis/rest/services/Landfire_Topo/LF2020_SlpD_CONUS/ImageServer/getSamples",
    aspect: "https://lfps.usgs.gov/arcgis/rest/services/Landfire_Topo/LF2020_Asp_CONUS/ImageServer/getSamples",
};
const NWS_UA = { "User-Agent": "WRI-Fire-Cone/0.1 (cody@whitewaterrescue.com)" };
// VIIRS thermal hotspots — the observed "is this fire actually burning, and
// where" signal. Public, no token. Retains ~181 h, so it can only ever answer
// about the recent past, which is exactly what a +24 h prediction needs.
const VIIRS_QUERY = "https://services9.arcgis.com/RHVPKKiFTONKtxq3/arcgis/rest/services/" +
    "Satellite_VIIRS_Thermal_Hotspots_and_Fire_Activity/FeatureServer/0/query";
const DEFAULT_CONE_CONFIG = {
    bearings: 24, // rays every 15 degrees
    stepM: 500, // sample spacing along each ray
    maxRadiusKm: 30, // sampling extent (surface fires rarely average > 1.25 km/h)
    maxHours: 24,
    isochroneHours: [1, 3, 6, 12, 24],
    // fixed dry-season moisture scenario (dead 6/7/8%, live herb 60%, woody 90%)
    moisture: [0.06, 0.07, 0.08, 0.0, 0.60, 0.90],
    minRosMmin: 0.05, // below ~3 m/h treat as stalled (barrier)
    // 0.3.0: integrate the march in TIME, not distance. Distance-stepping with a
    // varying wind is wrong — a ray backing at hour 0 takes one enormous step and
    // never sees the afternoon shift. Time-stepping samples every hour the fire
    // actually burns through.
    timeStepMin: 15,
    useWindSeries: true, // use wind.series hour by hour; false = pre-0.3.0 single vector
    // A sector only counts as making a run when its rate is a real fraction of
    // the head rate. Backing ROS is ~1/15 of head, but 1/15 of a fast head rate
    // is still 1-2 km/day, which is why the 61-day audit found the cone lighting
    // ~80% of the perimeter when only ~19% actually ran (sector precision 0.22).
    // Sub-threshold slices advance nothing but do NOT kill the ray — if the wind
    // swings that sector to the head later in the day it still gets its run.
    // CALIBRATED 2026-09-09 by replay.mjs 2D sweep over 44 clean fire-days
    // (31 growers). 0.6 puts the LIKELY band at ratio median 0.95 — essentially
    // unbiased — with median abs error 1.11 km. 0.75 lowers error further (0.96)
    // but swings the median to 0.74, i.e. a 26% under-bias, which is the wrong
    // direction for anything feeding asset warnings.
    minRosFraction: 0.6,
    // DIURNAL BURNING PERIOD (0.3.0). Dead fine-fuel moisture swings hard over a
    // day — a few percent in the afternoon, recovering overnight as RH climbs —
    // and Rothermel is very sensitive to it, shutting spread off entirely above
    // the moisture of extinction. Marching all 24 h at the afternoon scenario
    // therefore over-predicts distance AND lets every sector creep, which is why
    // the perimeter lit up ~86% under a rotating wind.
    // `moisture` is treated as the AFTERNOON (driest) scenario; dead classes are
    // multiplied by a curve peaking at 04:00 local solar time and bottoming at
    // 16:00 (the middle of the 13-17 burning period). Needs utcHour on the wind
    // series to know local time — without it the weighting is skipped, not guessed.
    // Factor CALIBRATED 2026-09-09 alongside minRosFraction: 4.0 gave ratio
    // median 0.95 and cut median abs error 2.10 -> 1.11 km.
    diurnalMoisture: true,
    diurnalMoistureFactor: 4.0, // overnight dead-fuel moisture multiplier (1-h fuels really do run ~4% -> ~20%)
    diurnalMoistureCap: 0.60, // never drive dead moisture past this
    // ACTIVITY GATE (0.4.0) — the observed answer to "is this fire burning, and
    // where". The audit's largest single error source was predicting kilometres of
    // spread on fires that never moved: 64% of all fire-days had zero growth and
    // the cone still drew a median 3.5 km on them. Containment discounting only
    // scaled that; it never gated it.
    // Evidence (2026-09-09, the 12 corpus fires inside the VIIRS retention
    // window): all 4 fires with recent hotspots showed mapped change, all 8 with
    // zero hotspots showed none — 12/12 at the FIRE level. Per-SEED weighting is
    // not yet validated (the live layer retains only ~181 h, so the corpus cannot
    // backtest it), so a cold seed is damped while a cold FIRE is gated outright.
    useActivity: true,
    // 48 h, not 24: VIIRS gives ~4 overpasses a day but cloud cover can hide an
    // active fire for a full day, and the false-negative here (predicting no
    // spread on a spreading fire) is the dangerous direction.
    activityHours: 48,
    activityRadiusKm: 3, // heat this close to a seed counts as that sector burning
    activityColdSeedFactor: 0.25, // ROS multiplier for a seed with no nearby heat
    activityRequireHeat: true, // a fire with no heat anywhere predicts no advance
    // ...but ONLY for fires that also look managed. The gate exists to kill
    // phantom cones on contained, dead fires; it must never silence a young
    // uncontained fire that satellites simply have not imaged yet — a new start
    // at 10:00 with no overpass is exactly the fire the BNSF product exists for,
    // and that false negative is the dangerous direction. Unknown containment is
    // treated as uncontained, so a fresh incident is never gated.
    activityGateMinContainment: 70,
    containedPct: null, // caller supplies; drives the rule above
    activityAsOf: null, // epoch ms: ask what heat was visible then (backtests)
    windOverride: null, // {mph, fromDeg, gustMph?, series?} — deterministic tests / what-ifs
    assets: [], // [{name, lat, lon, ...}] each gets a dedicated ray
    // Rothermel's effective-wind limit (0.9 I_R) demonstrably under-predicts
    // extreme wind-driven grass runs (Smokehouse Creek validation: 40 and 49 mph
    // produced identical spread with the limit on). Off by default for planning.
    useWindLimit: false,
    // envelope mode: barriers/stalls are crossed at the last good spread rate
    // ("fire finds a way" — spotting). Used for the outer credible-max rings.
    ignoreBarriers: false,
    spreadAdjustment: 1.0, // optional calibration multiplier (surfaceFireMin hook)
    // drive spread with 24 h max gusts instead of sustained wind (the MAX /
    // EXTREME band convention — sustained wind under-drives extreme events,
    // Smokehouse validation). windOverride may carry its own gustMph.
    useGusts: false,
    verbose: true,
};
const R_M = 6371008.8;
const DEG = Math.PI / 180;
const MPH_TO_M_MIN = 26.8224;
function destination(lat, lon, bearingDeg, distM) {
    const br = bearingDeg * DEG, d = distM / R_M;
    const p1 = lat * DEG, l1 = lon * DEG;
    const p2 = Math.asin(Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(br));
    const l2 = l1 + Math.atan2(Math.sin(br) * Math.sin(d) * Math.cos(p1), Math.cos(d) - Math.sin(p1) * Math.sin(p2));
    return [p2 / DEG, l2 / DEG];
}
function haversineM(lat1, lon1, lat2, lon2) {
    const p1 = lat1 * DEG, p2 = lat2 * DEG;
    const dp = p2 - p1, dl = (lon2 - lon1) * DEG;
    const a = Math.pow(Math.sin(dp / 2), 2) + Math.cos(p1) * Math.cos(p2) * Math.pow(Math.sin(dl / 2), 2);
    return 2 * R_M * Math.asin(Math.sqrt(a));
}
function bearingDeg(lat1, lon1, lat2, lon2) {
    const p1 = lat1 * DEG, p2 = lat2 * DEG, dl = (lon2 - lon1) * DEG;
    const y = Math.sin(dl) * Math.cos(p2);
    const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return (Math.atan2(y, x) / DEG + 360) % 360;
}
function getJson(url_1, params_1) {
    return __awaiter(this, arguments, void 0, function* (url, params, tries = 3) {
        let last;
        for (let i = 0; i < tries; i++) {
            try {
                const body = new URLSearchParams(params).toString();
                const r = yield fetch(url, {
                    method: "POST", body,
                    headers: Object.assign({ "Content-Type": "application/x-www-form-urlencoded" }, NWS_UA),
                });
                if (!r.ok)
                    throw new Error(`HTTP ${r.status}`);
                return yield r.json();
            }
            catch (e) {
                last = e;
                yield new Promise((res) => setTimeout(res, 1200 * (i + 1)));
            }
        }
        throw new Error(`${url}: ${last}`);
    });
}
/** Batched multipoint getSamples; returns float values aligned to points order. */
function sampleService(url, points) {
    return __awaiter(this, void 0, void 0, function* () {
        const CHUNK = 200;
        const out = new Array(points.length).fill(null);
        for (let i0 = 0; i0 < points.length; i0 += CHUNK) {
            const chunk = points.slice(i0, i0 + CHUNK);
            const j = yield getJson(url, {
                geometry: JSON.stringify({ points: chunk.map((p) => [p[1], p[0]]), spatialReference: { wkid: 4326 } }),
                geometryType: "esriGeometryMultipoint",
                returnFirstValueOnly: "true",
                f: "json",
            });
            for (const s of j.samples || []) {
                const v = parseFloat(s.value);
                if (Number.isFinite(v) && s.locationId !== undefined)
                    out[i0 + s.locationId] = v;
            }
        }
        return out;
    });
}
const COMPASS_DEG = { N: 0, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5,
    S: 180, SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5 };
/* --------------------------------------------------------------- activity */
/**
 * Recent VIIRS hotspots in a bbox. Returns [] on any failure — activity is an
 * enrichment, and a satellite feed outage must never take the cone down (same
 * convention as the containment join in the validation scorer).
 *
 * GOTCHA: esritimeutc is a real date field. Comparing it to epoch milliseconds
 * fails with a bare "Invalid query parameters"; it needs a TIMESTAMP literal.
 */
function fetchHotspots(bbox_1) {
    return __awaiter(this, arguments, void 0, function* (bbox, hours = 24, asOfMs = null) {
        const [w, s, e, n] = bbox;
        const lit = (ms) => new Date(ms).toISOString().slice(0, 19).replace("T", " ");
        // asOfMs lets a caller ask "what heat was visible at time T" instead of now.
        // NOTE for backtests: the live layer only retains ~181 h, so any asOf older
        // than that returns nothing — which would gate every historical fire as cold
        // and make a replay meaningless. Historical work needs the FIRMS archive.
        const end = asOfMs !== null && asOfMs !== void 0 ? asOfMs : Date.now();
        const since = end - hours * 3600e3;
        try {
            const p = new URLSearchParams({
                where: `esritimeutc >= TIMESTAMP '${lit(since)}'` +
                    (asOfMs ? ` AND esritimeutc < TIMESTAMP '${lit(end)}'` : ""),
                geometry: JSON.stringify({ xmin: w, ymin: s, xmax: e, ymax: n, spatialReference: { wkid: 4326 } }),
                geometryType: "esriGeometryEnvelope", spatialRel: "esriSpatialRelIntersects",
                outFields: "frp,confidence", returnGeometry: "true", outSR: "4326",
                resultRecordCount: "4000", f: "json",
            });
            const j = yield (yield fetch(`${VIIRS_QUERY}?${p}`, { headers: NWS_UA })).json();
            if (j.error)
                return { ok: false, hotspots: [] };
            return {
                ok: true,
                hotspots: (j.features || [])
                    .filter((f) => f.geometry && f.attributes.confidence !== "low")
                    .map((f) => { var _a; return ({ lon: f.geometry.x, lat: f.geometry.y, frp: (_a = f.attributes.frp) !== null && _a !== void 0 ? _a : 0 }); }),
            };
        }
        catch (_a) {
            // CRITICAL: a failed query is NOT "no heat". Returning an empty list for
            // both would let a satellite-feed outage gate every fire to zero spread and
            // the product would silently report no fire anywhere.
            return { ok: false, hotspots: [] };
        }
    });
}
/** Per-seed hotspot count and summed FRP within `radiusKm`. */
function seedActivity(seeds, hotspots, radiusKm) {
    const R = radiusKm * 1000;
    return seeds.map((v) => {
        let count = 0, frp = 0;
        for (const h of hotspots) {
            if (haversineM(v[1], v[0], h.lat, h.lon) <= R) {
                count++;
                frp += h.frp;
            }
        }
        return { count, frp };
    });
}
/* ------------------------------------------------------- perimeter geometry */
/** How far along a candidate normal to probe when deciding which way is out. */
const PROBE_M = 20;
/** Even-odd point-in-ring test (single ring, planar approximation is fine at
 * these distances). */
function pointInRing(lon, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i], [xj, yj] = ring[j];
        if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)
            inside = !inside;
    }
    return inside;
}
/** Signed area of a ring in a local planar frame (m^2). Esri: outer rings are
 * clockwise (negative here), interior holes counter-clockwise. */
function ringSignedAreaM2(ring, latRef) {
    const kx = Math.cos(latRef * DEG) * R_M * DEG, ky = R_M * DEG;
    let a = 0;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        a += (ring[j][0] * kx) * (ring[i][1] * ky) - (ring[i][0] * kx) * (ring[j][1] * ky);
    }
    return a / 2;
}
/**
 * Seed a perimeter for the outward march.
 *
 * Returns { seeds:[[lon,lat]], bearings:[deg], centroid:[lon,lat] }.
 *  - Interior holes (counter-clockwise under the Esri convention) are dropped:
 *    a hole's edge faces the burned interior and cannot start a new run.
 *  - Seeds are spaced by arc length, and each outer ring gets a share of the
 *    budget proportional to its perimeter, so a 60,000-acre main body is not
 *    out-voted by a cluster of one-acre spot fires.
 *  - Each bearing is the local outward normal: rotate the along-edge tangent by
 *    -90 deg for a clockwise (outer) ring, then verify against the ring's own
 *    area centroid and flip if the test disagrees, which covers rings whose
 *    winding does not follow the convention.
 */
function perimeterSeedRays(rings, targetSeeds = 48) {
    var _a, _b, _c;
    const latRef = (_c = (_b = (_a = rings[0]) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b[1]) !== null && _c !== void 0 ? _c : 0;
    const kx = Math.cos(latRef * DEG) * R_M * DEG, ky = R_M * DEG;
    // Classify holes by CONTAINMENT, not winding. Esri's convention (outer rings
    // clockwise, holes counter-clockwise) does hold in the WFIGS perimeters we
    // consume, but keying off it alone is a silent total-failure mode: a polygon
    // wound the other way would classify every ring as a hole and predict nothing
    // at all. Nesting depth is winding-independent — odd depth is a hole.
    const valid = rings.filter((r) => r && r.length >= 3 && ringSignedAreaM2(r, latRef) !== 0);
    const isHole = valid.map((r, i) => {
        let depth = 0;
        for (let j = 0; j < valid.length; j++) {
            if (j === i)
                continue;
            if (pointInRing(r[0][0], r[0][1], valid[j]))
                depth++;
        }
        return depth % 2 === 1;
    });
    const parts = [];
    let cx = 0, cy = 0, wsum = 0;
    for (let ri = 0; ri < valid.length; ri++) {
        const ring = valid[ri];
        if (isHole[ri])
            continue; // interior hole — never seed outward from it
        const area = ringSignedAreaM2(ring, latRef);
        let per = 0;
        const segs = [];
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
            const dx = (ring[i][0] - ring[j][0]) * kx, dy = (ring[i][1] - ring[j][1]) * ky;
            const L = Math.hypot(dx, dy);
            if (L > 0) {
                segs.push({ a: ring[j], b: ring[i], L, at: per });
                per += L;
            }
        }
        if (!segs.length)
            continue;
        let rx = 0, ry = 0;
        for (const v of ring) {
            rx += v[0];
            ry += v[1];
        }
        parts.push({ ring, segs, per, centroid: [rx / ring.length, ry / ring.length] });
        const w = Math.abs(area);
        cx += (rx / ring.length) * w;
        cy += (ry / ring.length) * w;
        wsum += w;
    }
    if (!parts.length)
        return { seeds: [], bearings: [], centroid: [0, 0] };
    // Allocate the seed budget across parts by perimeter share, largest-remainder,
    // to a HARD total of targetSeeds. Never force a seed onto every ring: a
    // "max(1, ...)" floor turned Crosswhite's 194-ring perimeter into 194+ seeds
    // and ~9,700 LANDFIRE sample points, which the service refused outright.
    // Sub-share rings (fractions of an acre) simply get no ray at daily scale.
    const totalPer = parts.reduce((s, p) => s + p.per, 0);
    const alloc = parts.map((p) => {
        const exact = targetSeeds * (p.per / totalPer);
        return { part: p, n: Math.floor(exact), frac: exact - Math.floor(exact) };
    });
    let remaining = targetSeeds - alloc.reduce((s, a) => s + a.n, 0);
    alloc.sort((a, b) => b.frac - a.frac);
    for (let i = 0; i < alloc.length && remaining > 0; i++, remaining--)
        alloc[i].n++;
    const seeds = [], bearings = [];
    for (const { part, n } of alloc) {
        if (n < 1)
            continue;
        const spacing = part.per / n;
        for (let i = 0; i < n; i++) {
            const target = (i + 0.5) * spacing;
            let seg = part.segs[part.segs.length - 1];
            for (const s of part.segs)
                if (target >= s.at && target < s.at + s.L) {
                    seg = s;
                    break;
                }
            const f = seg.L > 0 ? (target - seg.at) / seg.L : 0;
            const lon = seg.a[0] + f * (seg.b[0] - seg.a[0]);
            const lat = seg.a[1] + f * (seg.b[1] - seg.a[1]);
            // tangent along the edge, then rotate -90 deg to face outward
            const tx = (seg.b[0] - seg.a[0]) * kx, ty = (seg.b[1] - seg.a[1]) * ky;
            const tl = Math.hypot(tx, ty) || 1;
            let nx = ty / tl, ny = -tx / tl;
            // Verify against the polygon itself, not a centroid: on a concave ring
            // (a horseshoe burn) the vertex-mean centroid sits OUTSIDE the polygon, so
            // a "points away from the centre" test flips exactly the mouth seeds that
            // matter. Probe a few metres along the candidate normal and flip only if
            // the probe landed inside the burn.
            if (pointInRing(lon + (nx * PROBE_M) / kx, lat + (ny * PROBE_M) / ky, part.ring)) {
                nx = -nx;
                ny = -ny;
            }
            seeds.push([lon, lat]);
            bearings.push((Math.atan2(nx, ny) / DEG + 360) % 360);
        }
    }
    return {
        seeds, bearings,
        centroid: wsum ? [cx / wsum, cy / wsum] : parts[0].centroid,
    };
}
/**
 * Normalize a windOverride into the same shape windAtOrigin returns.
 * Accepts either a single vector {mph, fromDeg, gustMph?} or a full
 * {series: [{mph, fromDeg, gustMph?}, ...]} — the series form is how replays
 * and deterministic tests drive an hour-by-hour march.
 */
function overrideWind(o) {
    var _a, _b, _c;
    if (Array.isArray(o.series) && o.series.length) {
        const series = o.series.map((s, i) => {
            var _a, _b, _c, _d, _e;
            return ({
                hour: (_a = s.hour) !== null && _a !== void 0 ? _a : i,
                mph: (_b = s.mph) !== null && _b !== void 0 ? _b : 0,
                gustMph: (_c = s.gustMph) !== null && _c !== void 0 ? _c : ((_d = s.mph) !== null && _d !== void 0 ? _d : 0) * 1.6,
                fromDeg: (_e = s.fromDeg) !== null && _e !== void 0 ? _e : 0,
            });
        });
        let peak = series[0];
        for (const s of series)
            if (s.mph > peak.mph)
                peak = s;
        return {
            mph: (_a = o.mph) !== null && _a !== void 0 ? _a : peak.mph,
            gustMph: (_b = o.gustMph) !== null && _b !== void 0 ? _b : Math.max(...series.map((s) => s.gustMph)),
            fromDeg: (_c = o.fromDeg) !== null && _c !== void 0 ? _c : peak.fromDeg,
            series,
            meanMph: series.reduce((a, s) => a + s.mph, 0) / series.length,
        };
    }
    return {
        mph: o.mph, gustMph: o.gustMph, fromDeg: o.fromDeg,
        series: null, meanMph: o.mph,
    };
}
function windAtOrigin(lat, lon) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c;
        const pt = yield (yield fetch(`https://api.weather.gov/points/${lat.toFixed(4)},${lon.toFixed(4)}`, { headers: NWS_UA })).json();
        const rel = ((_b = (_a = pt.properties) === null || _a === void 0 ? void 0 : _a.relativeLocation) === null || _b === void 0 ? void 0 : _b.properties) || {};
        const hourly = yield (yield fetch(pt.properties.forecastHourly, { headers: NWS_UA })).json();
        const periods = hourly.properties.periods.slice(0, 24);
        // HOURLY SERIES (0.3.0): the march integrates this hour by hour. Collapsing
        // 24 h to one vector was the single largest error source in the 61-day audit
        // on two counts, both measured against ERA5:
        //   - direction: real wind rotates. A live NWS gridpoint swept 140->290->350
        //     ->40->90->140 deg in 24 h. Scoring actual growth against the hourly
        //     speed^2-weighted transport instead of the single peak-hour vector cut
        //     median directional error 70.7 -> 47.4 deg and doubled within-45 skill
        //     (32 -> 50%) on the 28 largest clean runs.
        //   - speed: ERA5 peak/mean 24 h wind ratio is 2.18x, so driving all 24 h at
        //     the peak hour over-predicted spread ~2.2x — almost exactly the 2.29x
        //     over-bias that appeared after the 2026-08-08 "burning period" change.
        const series = periods.map((p, i) => {
            var _a, _b;
            const mph = parseFloat(String(p.windSpeed || "0")) || 0;
            const g = parseFloat(String((_a = p.windGust) !== null && _a !== void 0 ? _a : ""));
            // utcHour drives the diurnal burning-period curve; NWS gives an absolute
            // startTime per period, so local solar time is derivable from longitude
            const t = p.startTime ? new Date(p.startTime) : null;
            return {
                hour: i,
                mph,
                gustMph: Number.isFinite(g) ? g : mph * 1.6,
                fromDeg: (_b = COMPASS_DEG[p.windDirection]) !== null && _b !== void 0 ? _b : 0,
                utcHour: t && !isNaN(t) ? t.getUTCHours() : null,
            };
        });
        // Scalars retained for provenance, the widget legend, and the pre-0.3.0
        // single-vector path (useWindSeries: false). `mph` stays the burning-period
        // PEAK: month-1 validation showed hour-0 wind caused every catastrophic
        // under-prediction (0.09-0.3x) because the loop runs early morning.
        let best = periods[0] || {};
        for (const p of periods) {
            if (parseFloat(String(p.windSpeed || "0")) > parseFloat(String(best.windSpeed || "0")))
                best = p;
        }
        const mph = parseFloat(String(best.windSpeed || "10 mph"));
        const comp = best.windDirection || "N";
        const deg = (_c = COMPASS_DEG[comp]) !== null && _c !== void 0 ? _c : 0;
        let gustMph = 0;
        for (const s of series)
            if (s.gustMph > gustMph)
                gustMph = s.gustMph;
        if (!gustMph)
            gustMph = mph * 1.6;
        return {
            mph, gustMph, fromDeg: deg, compass: comp, series,
            meanMph: series.length ? series.reduce((a, s) => a + s.mph, 0) / series.length : mph,
            place: rel.city ? `${rel.city}, ${rel.state}` : null,
        };
    });
}
// ---------------------------------------------------------------- fetch
function fetchFireData(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}) {
        var _a, _b;
        const cfg = Object.assign(Object.assign({}, DEFAULT_CONE_CONFIG), config);
        const log = cfg.verbose ? (...a) => console.log(...a) : () => { };
        // ray set: evenly spaced bearings + one dedicated ray per asset in range
        const rays = [];
        for (let i = 0; i < cfg.bearings; i++)
            rays.push({ bearing: (360 / cfg.bearings) * i, kind: "ring" });
        const assetsInRange = [];
        for (const a of cfg.assets || []) {
            const d = haversineM(lat, lon, a.lat, a.lon);
            if (d <= cfg.maxRadiusKm * 1000) {
                assetsInRange.push(Object.assign(Object.assign({}, a), { distM: d, bearing: bearingDeg(lat, lon, a.lat, a.lon) }));
                rays.push({ bearing: bearingDeg(lat, lon, a.lat, a.lon), kind: "asset", asset: a.name });
            }
        }
        const nSteps = Math.ceil((cfg.maxRadiusKm * 1000) / cfg.stepM);
        const points = [];
        for (const ray of rays) {
            ray.i0 = points.length;
            const oLat = (_a = ray.olat) !== null && _a !== void 0 ? _a : lat, oLon = (_b = ray.olon) !== null && _b !== void 0 ? _b : lon; // perimeter seeds carry own origins
            for (let s = 1; s <= nSteps; s++) {
                points.push(destination(oLat, oLon, ray.bearing, s * cfg.stepM));
            }
            ray.n = nSteps;
        }
        log(`rays: ${rays.length} (${assetsInRange.length} asset rays) x ${nSteps} steps = ${points.length} sample points`);
        const [fuel, slopeDeg, aspect] = yield Promise.all([
            sampleService(LANDFIRE.fuel, points),
            sampleService(LANDFIRE.slopeDeg, points),
            sampleService(LANDFIRE.aspect, points),
        ]);
        const sampled = fuel.filter((v) => v !== null).length;
        log(`LANDFIRE sampled: fuels ${sampled}/${points.length}`);
        const wind = cfg.windOverride
            ? Object.assign(Object.assign({}, overrideWind(cfg.windOverride)), { compass: "override", place: null }) : yield windAtOrigin(lat, lon);
        log(`wind: ${wind.mph} mph from ${wind.compass} (${wind.fromDeg} deg)${wind.place ? " near " + wind.place : ""}`);
        return {
            origin: { lat, lon }, rays, nSteps, stepM: cfg.stepM,
            fuel, slopeDeg, aspect, wind, assetsInRange,
            fetchedAt: new Date().toISOString(),
        };
    });
}
// ---------------------------------------------------------------- compute
function computeCone(data, config = {}) {
    var _a, _b, _c, _d, _e;
    const cfg = Object.assign(Object.assign({}, DEFAULT_CONE_CONFIG), config);
    const { origin, rays, nSteps, stepM, fuel, slopeDeg, aspect, wind, activity, activityTotal, activityOk } = data;
    const driveMph = cfg.useGusts ? (wind.gustMph || wind.mph * 1.6) : wind.mph;
    const wind20mMin = driveMph * MPH_TO_M_MIN;
    // Wind at an accumulated march time (hours). With a series this varies hour
    // by hour; without one — or with useWindSeries:false — it is the constant
    // pre-0.3.0 vector, so old behaviour stays reachable for A/B backtests.
    const series = cfg.useWindSeries && ((_a = wind.series) === null || _a === void 0 ? void 0 : _a.length) ? wind.series : null;
    const windAtHour = (h) => {
        var _a;
        if (!series)
            return { mmin: wind20mMin, fromDeg: wind.fromDeg, utcHour: null };
        const s = series[Math.min(series.length - 1, Math.max(0, Math.floor(h)))];
        const mph = cfg.useGusts ? (s.gustMph || s.mph * 1.6) : s.mph;
        return { mmin: mph * MPH_TO_M_MIN, fromDeg: s.fromDeg, utcHour: (_a = s.utcHour) !== null && _a !== void 0 ? _a : null };
    };
    // Local solar hour from longitude — good enough for a burning-period curve and
    // avoids dragging in a timezone database.
    const solarHour = (utcHour) => ((utcHour + origin.lon / 15) % 24 + 24) % 24;
    /** Dead fuel-moisture multiplier: 1.0 at 16:00 local solar (the afternoon
     * minimum the `moisture` scenario describes), peaking overnight at 04:00. */
    const moistureScale = (utcHour) => {
        if (!cfg.diurnalMoisture || utcHour == null)
            return 1;
        const h = solarHour(utcHour);
        const A = cfg.diurnalMoistureFactor;
        return 1 + (A - 1) * (1 + Math.cos((2 * Math.PI * (h - 4)) / 24)) / 2;
    };
    const sfminCache = new Map(); // "fuel#|mScale" -> {sfmin, waf} or null
    const behaviorFor = (fm, mScale) => {
        const key = `${fm}|${mScale.toFixed(2)}`;
        if (!sfminCache.has(key)) {
            if (!fm || !(0,_fire_engine__WEBPACK_IMPORTED_MODULE_0__.isBurnable)(fm))
                sfminCache.set(key, null);
            else {
                // scale the DEAD classes only (1h/10h/100h + cured herb); live herb and
                // woody moisture does not swing on a diurnal cycle
                const mo = mScale === 1 ? cfg.moisture : cfg.moisture.map((v, i) => i <= 3 ? Math.min(cfg.diurnalMoistureCap, v * mScale) : v);
                const m = (0,_fire_engine__WEBPACK_IMPORTED_MODULE_0__.moisturize)(fm, mo);
                sfminCache.set(key, m ? { sfmin: (0,_fire_engine__WEBPACK_IMPORTED_MODULE_0__.surfaceFireMin)(m, cfg.spreadAdjustment), waf: (0,_fire_engine__WEBPACK_IMPORTED_MODULE_0__.windAdjustmentFactor)(m.delta) } : null);
            }
        }
        return sfminCache.get(key);
    };
    let blockedSteps = 0, unknownSteps = 0, gatedSlices = 0;
    const dtMin = Math.max(1, cfg.timeStepMin);
    const nT = Math.ceil((cfg.maxHours * 60) / dtMin);
    // A fire with no detected heat anywhere is not spreading — gate it outright.
    // A seed with no heat near it is damped, not zeroed: per-seed weighting is not
    // yet validated (the live VIIRS layer retains only ~181 h, so the corpus
    // cannot backtest it), whereas the fire-level signal is 12/12.
    const useAct = cfg.useActivity && Array.isArray(activity) && activity.length === rays.filter((r) => r.kind === "ring").length;
    // Gate only when: the query SUCCEEDED (see fetchHotspots), there is genuinely
    // no heat, AND the fire is contained enough that "no heat" means "it is out"
    // rather than "we have not seen it yet".
    const containedEnough = cfg.containedPct != null &&
        cfg.containedPct >= cfg.activityGateMinContainment;
    const fireIsCold = cfg.useActivity && cfg.activityRequireHeat &&
        activityOk === true && activity != null && activityTotal === 0 && containedEnough;
    const activityFactor = (ray) => {
        if (fireIsCold)
            return 0;
        if (!useAct || ray.seedIndex == null)
            return 1;
        const a = activity[ray.seedIndex];
        return a && a.count > 0 ? 1 : cfg.activityColdSeedFactor;
    };
    const rayResults = rays.map((ray) => {
        var _a, _b;
        const actF = activityFactor(ray);
        // trace[k] = distance advanced (m) at time k*dtMin. Recording the whole
        // trace makes both isochrones and asset ETAs plain interpolation instead of
        // the old cumulative-hours inversion.
        const trace = new Float64Array(nT + 1);
        const maxDist = ray.n * stepM;
        if (actF === 0)
            return Object.assign(Object.assign({}, ray), { trace, distM: 0, stopped: "no-heat" });
        let dist = 0, stopped = null, lastRos = null;
        let k = 0;
        for (; k < nT; k++) {
            const tHr = (k * dtMin) / 60;
            const sIdx = Math.floor(dist / stepM);
            if (sIdx >= ray.n) {
                stopped = "radius";
                break;
            }
            const idx = ray.i0 + sIdx;
            const fm = fuel[idx];
            let ros = null, headRos = null;
            if (fm === null) {
                unknownSteps++;
                if (!cfg.ignoreBarriers) {
                    stopped = "no-data";
                    break;
                }
            }
            else {
                const w = windAtHour(tHr);
                const beh = behaviorFor(Math.round(fm), moistureScale(w.utcHour));
                if (!beh) {
                    blockedSteps++;
                    if (!cfg.ignoreBarriers) {
                        stopped = "nonburnable";
                        break;
                    }
                }
                else {
                    const slopeTan = Math.tan(((_a = slopeDeg[idx]) !== null && _a !== void 0 ? _a : 0) * DEG);
                    const asp = (_b = aspect[idx]) !== null && _b !== void 0 ? _b : 0;
                    const fbmax = (0,_fire_engine__WEBPACK_IMPORTED_MODULE_0__.surfaceFireBehaviorMax)(beh.sfmin, w.mmin * beh.waf, w.fromDeg, slopeTan, asp, cfg.useWindLimit, "behave");
                    headRos = fbmax.maxSpreadRate;
                    ros = (0,_fire_engine__WEBPACK_IMPORTED_MODULE_0__.spreadRateInDirection)(fbmax, ray.bearing, slopeTan, asp); // m/min
                }
            }
            if (ros !== null && ros >= cfg.minRosMmin)
                lastRos = ros;
            // envelope mode crosses barriers at the last good rate; otherwise a
            // barrier the ray is standing on means it can never move again
            const rawRos = ros !== null ? ros : (cfg.ignoreBarriers ? lastRos : null);
            if (rawRos === null) {
                stopped = stopped || "stalled";
                break;
            }
            // gates: absolute floor, then rate relative to this cell's head rate
            const belowFloor = rawRos < cfg.minRosMmin;
            const belowShare = headRos != null && cfg.minRosFraction > 0 && rawRos < cfg.minRosFraction * headRos;
            const useRos = (belowFloor || belowShare) ? 0 : rawRos * actF;
            if (useRos === 0)
                gatedSlices++;
            dist += useRos * dtMin; // m
            // never advance past the sampled extent — the fuel/slope/aspect arrays
            // only cover ray.n steps, so anything beyond is unsupported extrapolation
            if (dist >= maxDist) {
                dist = maxDist;
                trace[k + 1] = dist;
                stopped = "radius";
                k++;
                break;
            }
            trace[k + 1] = dist;
        }
        // freeze the remaining trace at the farthest point reached
        for (let j = k + 1; j <= nT; j++)
            trace[j] = dist;
        if (!stopped && dist === 0)
            stopped = "no-advance";
        return Object.assign(Object.assign({}, ray), { trace, distM: dist, stopped });
    });
    // isochrone rings: interpolate the distance trace at hour h
    const posAt = (ray, h) => {
        const x = (h * 60) / dtMin;
        if (x <= 0)
            return 0;
        if (x >= nT)
            return ray.trace[nT];
        const lo = Math.floor(x), f = x - lo;
        return ray.trace[lo] + f * (ray.trace[lo + 1] - ray.trace[lo]);
    };
    /** First time (hours) the ray reached `targetM`, or null within the window. */
    const timeToDist = (ray, targetM) => {
        if (ray.trace[nT] < targetM)
            return null;
        for (let j = 1; j <= nT; j++) {
            if (ray.trace[j] >= targetM) {
                const d0 = ray.trace[j - 1], d1 = ray.trace[j];
                const f = d1 > d0 ? (targetM - d0) / (d1 - d0) : 0;
                return ((j - 1 + f) * dtMin) / 60;
            }
        }
        return null;
    };
    const isochrones = cfg.isochroneHours.filter((h) => h <= cfg.maxHours).map((h) => ({
        hour: h,
        ring: rayResults.filter((r) => r.kind === "ring").map((r) => {
            var _a, _b;
            const d = posAt(r, h);
            const olat = (_a = r.olat) !== null && _a !== void 0 ? _a : origin.lat, olon = (_b = r.olon) !== null && _b !== void 0 ? _b : origin.lon;
            const [la, lo] = destination(olat, olon, r.bearing, d);
            // carry the ray origin so a band can be rescaled from the ring alone
            // (perimeter mode marches every seed from its own origin, so a single
            // fire-level origin is not enough to re-project a scaled distance)
            return { bearing: r.bearing, dist_km: d / 1000, lat: la, lon: lo, olat, olon };
        }),
    }));
    // asset ETAs along their dedicated rays
    const assets = (data.assetsInRange || []).map((a) => {
        const ray = rayResults.find((r) => r.kind === "asset" && r.asset === a.name);
        const eta = ray ? timeToDist(ray, a.distM) : null;
        return Object.assign(Object.assign({}, a), { dist_km: Math.round(a.distM / 100) / 10, eta_hr: eta !== null ? Math.round(eta * 10) / 10 : null, blocked: eta === null ? ((ray === null || ray === void 0 ? void 0 : ray.stopped) || "out-of-window") : null });
    }).sort((x, y) => { var _a, _b; return ((_a = x.eta_hr) !== null && _a !== void 0 ? _a : 1e9) - ((_b = y.eta_hr) !== null && _b !== void 0 ? _b : 1e9); });
    const ringRays = rayResults.filter((r) => r.kind === "ring");
    const advanced = ringRays.filter((r) => r.distM > 250).length;
    const runRecord = {
        cone_version: CONE_VERSION, engine_version: _fire_engine__WEBPACK_IMPORTED_MODULE_0__.ENGINE_VERSION,
        generated_at: new Date().toISOString(), data_fetched_at: data.fetchedAt,
        mode: data.perimeterSeeds ? "perimeter" : "point",
        origin,
        wind: {
            mph: wind.mph, drive_mph: driveMph, band: cfg.useGusts ? "gust" : "sustained",
            from_deg: wind.fromDeg, source: wind.compass === "override" ? "override" : "NWS hourly forecast",
            near: wind.place,
            // the hourly series is what actually drove the march — store it so a
            // stored prediction stays replayable offline
            series: series ? series.map((s) => ({ hour: s.hour, mph: s.mph, gustMph: s.gustMph, fromDeg: s.fromDeg })) : null,
            integration: series ? "hourly series" : "single vector",
            mean_mph: (_b = wind.meanMph) !== null && _b !== void 0 ? _b : null,
        },
        spread_adjustment: cfg.spreadAdjustment,
        moisture_scenario: cfg.moisture,
        fuels_source: "LANDFIRE LF2024 FBFM40 CONUS (30 m)", topo_source: "LANDFIRE LF2020 SlpD/Asp",
        rays: rays.length, step_m: stepM, max_radius_km: cfg.maxRadiusKm, max_hours: cfg.maxHours,
        time_step_min: dtMin,
        // observed activity, not a config knob — this is what decides whether the
        // fire is treated as burning at all
        activity: cfg.useActivity ? {
            query_ok: activityOk === true,
            hotspots: activityTotal !== null && activityTotal !== void 0 ? activityTotal : 0, hours: cfg.activityHours, radius_km: cfg.activityRadiusKm,
            seeds_with_heat: useAct ? activity.filter((a) => a.count > 0).length : null,
            cold_seed_factor: cfg.activityColdSeedFactor, fire_gated_cold: fireIsCold,
            contained_pct: (_c = cfg.containedPct) !== null && _c !== void 0 ? _c : null, gate_min_containment: cfg.activityGateMinContainment,
        } : false,
        config: {
            ignore_barriers: cfg.ignoreBarriers, use_gusts: cfg.useGusts, use_wind_limit: cfg.useWindLimit,
            use_wind_series: cfg.useWindSeries, min_ros_mmin: cfg.minRosMmin,
            min_ros_fraction: cfg.minRosFraction, isochrone_hours: cfg.isochroneHours,
            diurnal_moisture: cfg.diurnalMoisture && (series === null || series === void 0 ? void 0 : series.some((s) => s.utcHour != null))
                ? { factor: cfg.diurnalMoistureFactor, cap: cfg.diurnalMoistureCap } : false,
            perimeter_seeds: (_e = (_d = data.perimeterSeeds) === null || _d === void 0 ? void 0 : _d.length) !== null && _e !== void 0 ? _e : null,
        },
        nonburnable_ray_stops: rayResults.filter((r) => r.stopped === "nonburnable").length,
        stalled_ray_stops: rayResults.filter((r) => r.stopped === "stalled").length,
        no_data_stops: rayResults.filter((r) => r.stopped === "no-data").length,
        no_advance_rays: rayResults.filter((r) => r.stopped === "no-advance").length,
        radius_capped_rays: rayResults.filter((r) => r.stopped === "radius").length,
        nonburnable_steps: blockedSteps, no_data_steps: unknownSteps, gated_slices: gatedSlices,
        // what fraction of the perimeter the model says is running — the audit
        // measured ~19% actually active against ~80% predicted
        active_ring_rays: advanced, ring_rays: ringRays.length,
        active_fraction: ringRays.length ? Math.round((advanced / ringRays.length) * 1000) / 1000 : null,
        caveats: "Surface spread only (Rothermel/Albini via pyretechnics-verified engine). No spotting, crowning, or suppression. Planning bands, not fire behavior forecasting.",
    };
    // `trace` is a Float64Array per ray — useful internally, far too heavy to
    // ship in a JSON result or a widget payload
    const raysOut = rayResults.map((_a) => {
        var { trace } = _a, r = __rest(_a, ["trace"]);
        return (Object.assign(Object.assign({}, r), { dist_km: r.distM / 1000 }));
    });
    return { origin, wind, isochrones, assets, rays: raysOut, runRecord };
}
function runCone(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}) {
        const data = yield fetchFireData(lat, lon, config);
        return computeCone(data, config);
    });
}
/**
 * ACTIVE-fire mode: seed the march from the CURRENT perimeter instead of a
 * point. Seeds = simplified perimeter vertices (in order); each marches
 * OUTWARD (bearing from perimeter centroid through the seed). The hour-h
 * "isochrone" is then the PREDICTED PERIMETER at +h hours (burned interior
 * contributes nothing — rays start at the fire edge). Assets get a dedicated
 * ray from their nearest seed. This is also the daily self-validation loop:
 * predict tomorrow's perimeter from today's, score against tomorrow's actual.
 */
function fetchPerimeterData(rings_1) {
    return __awaiter(this, arguments, void 0, function* (rings, config = {}) {
        var _a, _b;
        const cfg = Object.assign(Object.assign({}, DEFAULT_CONE_CONFIG), config);
        const log = cfg.verbose ? (...a) => console.log(...a) : () => { };
        const targetSeeds = (_a = cfg.perimeterSeeds) !== null && _a !== void 0 ? _a : 48;
        // 0.3.0: seed per ring by ARC LENGTH along the OUTER rings only, and aim each
        // ray along the local outward NORMAL.
        //
        // The 0.2.0 version did `rings.flat()` and every-nth-vertex, then aimed each
        // ray from the mean of the surviving seeds through the seed. Three problems,
        // all of which the 61-day audit charged for:
        //   - flattening merges multipart fires AND interior holes, so holes marched
        //     outward into already-burned ground;
        //   - nth-vertex sampling put most seeds wherever the polygon happened to be
        //     vertex-dense, which also dragged that "centroid" off true;
        //   - a centroid-radial bearing is only outward on a convex blob. Crosswhite's
        //     perimeter is 194 rings with 14 holes; its worst days scored 177-179 deg
        //     of directional error.
        const { seeds, bearings: seedBearings, centroid } = perimeterSeedRays(rings, targetSeeds);
        const cLat = centroid[1], cLon = centroid[0];
        const rays = seeds.map((v, i) => ({
            kind: "ring", seedIndex: i, olat: v[1], olon: v[0],
            bearing: seedBearings[i], // local outward normal
        }));
        const assetsInRange = [];
        for (const a of cfg.assets || []) {
            // nearest seed = spread source toward this asset
            let best = null;
            for (let i = 0; i < seeds.length; i++) {
                const v = seeds[i];
                const d = haversineM(v[1], v[0], a.lat, a.lon);
                if (!best || d < best.d)
                    best = { v, d, i };
            }
            if (best && best.d <= cfg.maxRadiusKm * 1000) {
                assetsInRange.push(Object.assign(Object.assign({}, a), { distM: best.d, bearing: bearingDeg(best.v[1], best.v[0], a.lat, a.lon) }));
                // seedIndex so an asset ray inherits its source sector's activity damping
                rays.push({ kind: "asset", asset: a.name, olat: best.v[1], olon: best.v[0],
                    seedIndex: best.i,
                    bearing: bearingDeg(best.v[1], best.v[0], a.lat, a.lon) });
            }
        }
        // reuse fetchFireData's sampling by handing it prebuilt rays via a shim
        const nSteps = Math.ceil((cfg.maxRadiusKm * 1000) / cfg.stepM);
        const points = [];
        for (const ray of rays) {
            ray.i0 = points.length;
            for (let s = 1; s <= nSteps; s++)
                points.push(destination(ray.olat, ray.olon, ray.bearing, s * cfg.stepM));
            ray.n = nSteps;
        }
        if (cfg.verbose)
            console.log(`perimeter mode: ${seeds.length} seeds + ${assetsInRange.length} asset rays = ${points.length} sample points`);
        const [fuel, slopeDeg, aspect] = yield Promise.all([
            sampleService(LANDFIRE.fuel, points),
            sampleService(LANDFIRE.slopeDeg, points),
            sampleService(LANDFIRE.aspect, points),
        ]);
        const wind = cfg.windOverride
            ? Object.assign(Object.assign({}, overrideWind(cfg.windOverride)), { compass: "override", place: null }) : yield windAtOrigin(cLat, cLon);
        // observed activity: recent satellite heat around the perimeter
        let activity = null, activityTotal = 0, activityOk = false;
        if (cfg.useActivity) {
            let w = 180, so = 90, e = -180, no = -90;
            for (const v of seeds) {
                if (v[0] < w)
                    w = v[0];
                if (v[0] > e)
                    e = v[0];
                if (v[1] < so)
                    so = v[1];
                if (v[1] > no)
                    no = v[1];
            }
            const pad = cfg.activityRadiusKm / 111;
            const res = yield fetchHotspots([w - pad, so - pad, e + pad, no + pad], cfg.activityHours, (_b = cfg.activityAsOf) !== null && _b !== void 0 ? _b : null);
            activityOk = res.ok;
            activityTotal = res.hotspots.length;
            activity = res.ok ? seedActivity(seeds, res.hotspots, cfg.activityRadiusKm) : null;
            log(res.ok
                ? `activity: ${activityTotal} VIIRS hotspot(s) in the last ${cfg.activityHours} h; ` +
                    `${activity.filter((a) => a.count > 0).length}/${seeds.length} seeds have heat within ${cfg.activityRadiusKm} km`
                : "activity: VIIRS query FAILED — activity gating disabled for this run");
        }
        return {
            origin: { lat: cLat, lon: cLon }, rays, nSteps, stepM: cfg.stepM,
            fuel, slopeDeg, aspect, wind, assetsInRange,
            perimeterSeeds: seeds, activity, activityTotal, activityOk,
            fetchedAt: new Date().toISOString(),
        };
    });
}
function runPerimeterCone(rings_1) {
    return __awaiter(this, arguments, void 0, function* (rings, config = {}) {
        const data = yield fetchPerimeterData(rings, config);
        const res = computeCone(data, config);
        // 0.3.0: hand back the seed geometry. Without it a caller cannot tell which
        // predicted ring point came from which perimeter point, which is exactly what
        // per-sector scoring needs.
        return Object.assign(Object.assign({}, res), { perimeterSeeds: data.perimeterSeeds });
    });
}
/** Isochrone rings + origin as GeoJSON (for map display / validation overlays). */
/**
 * Rescale a result's isochrones by a distance multiplier — how the measured
 * exceedance bands (BANDS) are produced.
 *
 * Bands used to be a second and third full computeCone with gusts, barriers
 * crossed and a hand-set spreadAdjustment 1.5. That was asserted, not measured,
 * and it cost three cone runs. BANDS multipliers were fitted on actual/predicted
 * DISTANCE, so scaling the distance is what the numbers actually mean.
 */
function scaleIsochrones(result, factor) {
    return Object.assign(Object.assign({}, result), { isochrones: result.isochrones.map((iso) => ({
            hour: iso.hour,
            ring: iso.ring.map((p) => {
                const d = p.dist_km * factor * 1000;
                const [la, lo] = destination(p.olat, p.olon, p.bearing, d);
                return Object.assign(Object.assign({}, p), { dist_km: p.dist_km * factor, lat: la, lon: lo });
            }),
        })), assets: (result.assets || []).map((a) => (Object.assign(Object.assign({}, a), { 
            // a band reaches an asset sooner in proportion to how much faster it runs
            eta_hr: a.eta_hr != null ? Math.round((a.eta_hr / factor) * 10) / 10 : a.eta_hr }))), band_factor: factor });
}
function toGeoJson(result) {
    const fc = { type: "FeatureCollection", features: [
            { type: "Feature", properties: { kind: "origin" },
                geometry: { type: "Point", coordinates: [result.origin.lon, result.origin.lat] } },
        ] };
    for (const iso of result.isochrones) {
        const coords = iso.ring.map((p) => [p.lon, p.lat]);
        coords.push(coords[0]);
        fc.features.push({ type: "Feature", properties: { kind: "isochrone", hour: iso.hour },
            geometry: { type: "Polygon", coordinates: [coords] } });
    }
    return fc;
}


/***/ },

/***/ "./your-extensions/widgets/fire-cone/src/fire-engine.ts"
/*!**************************************************************!*\
  !*** ./your-extensions/widgets/fire-cone/src/fire-engine.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ENGINE_VERSION: () => (/* binding */ ENGINE_VERSION),
/* harmony export */   expandFuelModel: () => (/* binding */ expandFuelModel),
/* harmony export */   fireEccentricity: () => (/* binding */ fireEccentricity),
/* harmony export */   getPhiS: () => (/* binding */ getPhiS),
/* harmony export */   getPhiW: () => (/* binding */ getPhiW),
/* harmony export */   headSpreadRate: () => (/* binding */ headSpreadRate),
/* harmony export */   isBurnable: () => (/* binding */ isBurnable),
/* harmony export */   lengthToWidthRatio: () => (/* binding */ lengthToWidthRatio),
/* harmony export */   moisturize: () => (/* binding */ moisturize),
/* harmony export */   spreadRateInDirection: () => (/* binding */ spreadRateInDirection),
/* harmony export */   surfaceFireBehaviorMax: () => (/* binding */ surfaceFireBehaviorMax),
/* harmony export */   surfaceFireMin: () => (/* binding */ surfaceFireMin),
/* harmony export */   windAdjustmentFactor: () => (/* binding */ windAdjustmentFactor)
/* harmony export */ });
/* harmony import */ var _fuel_models__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./fuel-models */ "./your-extensions/widgets/fire-cone/src/fuel-models.ts");
// @ts-nocheck
/**
 * fire-engine.js — Rothermel surface fire spread (core for the BNSF fire threat cone)
 * ====================================================================================
 *
 * Independent re-implementation of the Rothermel (1972) / Albini (1976) surface
 * fire spread model, ported from and golden-tested against Pyregence's
 * pyretechnics (EPL-2.0, https://github.com/pyregence/pyretechnics) — the same
 * oracle discipline as the WRI spill-trajectory engine. Fuel data: Scott &
 * Burgan (2005) FBFM40 + Anderson 13, in fuel-models.js (generated verbatim).
 *
 * Units (matching pyretechnics conventions):
 *   fuel-model table: delta ft, w_o lb/ft^2, sigma ft^-1, h kBtu/lb, M_x_dead %
 *   moisture M_f: fractions, 6 classes (dead 1h, 10h, 100h, dead-herb, live herb, live woody)
 *   surfaceFireMin(): baseSpreadRate m/min, maxEffectiveWindSpeed m/min
 *   getPhiW(midflame m/min), getPhiS(slope tan)
 *   head ROS (m/min) = baseSpreadRate * (1 + phiW + phiS)
 *
 * Dependency-free ESM: runs in Node and the browser.
 */

const ENGINE_VERSION = "1.0.0";
const ALMOST_ZERO = 1e-6;
const M_TO_FT = 3.281; // pyretechnics conversion.py
const FT_TO_M = 0.30478512648582745; // = 1 / 3.281
// ---------------------------------------------------------------- fuel models
const firemodSizeClass = (s) => s >= 1200 ? 1 : s >= 192 ? 2 : s >= 96 ? 3 : s >= 48 ? 4 : s >= 16 ? 5 : 6;
const expASigma = (A, s) => (s > ALMOST_ZERO ? Math.exp(A / s) : 0);
const isBurnable = (n) => !(n >= 91 && n <= 99);
/** Expand a compact table entry into the working FuelModel object. */
function expandFuelModel(number) {
    const c = _fuel_models__WEBPACK_IMPORTED_MODULE_0__.FUEL_MODELS[number];
    if (!c)
        return null;
    const [w1, w10, w100, wHerb, wWoody] = c.w_o;
    const [s1, s10, s100, sHerb, sWoody] = c.sigma;
    const MxDead = c.M_x_dead_pct * 0.01;
    const h = c.h_kbtu * 1000;
    const dynamic = number > 100 && wHerb > ALMOST_ZERO;
    const sDeadHerb = dynamic ? sHerb : 0;
    return {
        number, name: c.name, delta: c.delta, dynamic, burnable: isBurnable(number),
        M_x: [MxDead, MxDead, MxDead, dynamic ? MxDead : 0, 0, 0],
        M_f: [0, 0, 0, 0, 0, 0],
        w_o: [w1, w10, w100, 0, wHerb, wWoody],
        sigma: [s1, s10, s100, sDeadHerb, sHerb, sWoody],
        h: [h, h, h, h, h, h],
        rho_p: [32, 32, 32, 32, 32, 32],
        S_T: [0.0555, 0.0555, 0.0555, 0.0555, 0.0555, 0.0555],
        S_e: [0.01, 0.01, 0.01, 0.01, 0.01, 0.01],
        exp_A_sigma: [expASigma(-138, s1), expASigma(-138, s10), expASigma(-138, s100),
            expASigma(-138, sDeadHerb), expASigma(-500, sHerb), expASigma(-500, sWoody)],
        firemod_size_classes: [s1, s10, s100, sDeadHerb, sHerb, sWoody].map(firemodSizeClass),
        f_ij: [0, 0, 0, 0, 0, 0], f_i: [0, 0], g_ij: [0, 0, 0, 0, 0, 0],
    };
}
function addDynamicFuelLoading(fm, M_f) {
    if (fm.dynamic) {
        const herbLoad = fm.w_o[4];
        const herbMoist = M_f[4];
        const green = Math.max(0, Math.min(1, herbMoist / 0.9 - 1 / 3));
        const cured = 1 - green;
        fm.M_f = [M_f[0], M_f[1], M_f[2], M_f[0], M_f[4], M_f[5]];
        fm.w_o = [fm.w_o[0], fm.w_o[1], fm.w_o[2], herbLoad * cured, herbLoad * green, fm.w_o[5]];
    }
    else {
        fm.M_f = M_f.slice();
    }
    return fm;
}
function addWeightingFactors(fm) {
    const A = fm.sigma.map((s, i) => (s * fm.w_o[i]) / fm.rho_p[i]);
    const A0 = A[0] + A[1] + A[2] + A[3], A1 = A[4] + A[5], AT = A0 + A1;
    const f = [0, 0, 0, 0, 0, 0];
    if (A0 > ALMOST_ZERO)
        for (let i = 0; i < 4; i++)
            f[i] = A[i] / A0;
    if (A1 > ALMOST_ZERO)
        for (let i = 4; i < 6; i++)
            f[i] = A[i] / A1;
    fm.f_ij = f;
    fm.f_i = AT > ALMOST_ZERO ? [A0 / AT, A1 / AT] : [0, 0];
    const cls = fm.firemod_size_classes;
    const gij = (k, isDead) => {
        let sum = 0;
        const [lo, hi] = isDead ? [0, 4] : [4, 6];
        for (let i = lo; i < hi; i++)
            if (cls[i] === cls[k])
                sum += f[i];
        return sum;
    };
    fm.g_ij = [gij(0, true), gij(1, true), gij(2, true), gij(3, true), gij(4, false), gij(5, false)];
    return fm;
}
function addLiveMoistureOfExtinction(fm) {
    const lf = fm.w_o.map((w, i) => w * fm.exp_A_sigma[i]);
    const deadMoistF = fm.M_f[0] * lf[0] + fm.M_f[1] * lf[1] + fm.M_f[2] * lf[2] + fm.M_f[3] * lf[3];
    const deadLoadF = lf[0] + lf[1] + lf[2] + lf[3];
    const liveLoadF = lf[4] + lf[5];
    const MxDead = fm.M_x[0];
    let MxLive = MxDead;
    if (deadLoadF > ALMOST_ZERO && liveLoadF > ALMOST_ZERO) {
        const deadMoist = deadMoistF / deadLoadF;
        const d2l = deadLoadF / liveLoadF;
        MxLive = Math.max(MxDead, 2.9 * d2l * (1 - deadMoist / MxDead) - 0.226);
    }
    fm.M_x = [fm.M_x[0], fm.M_x[1], fm.M_x[2], fm.M_x[3], MxLive, MxLive];
    return fm;
}
/** Fresh moisturized copy: dynamic herb curing + weighting + live M_x. */
function moisturize(number, M_f) {
    const fm = expandFuelModel(number);
    if (!fm)
        return null;
    return addLiveMoistureOfExtinction(addWeightingFactors(addDynamicFuelLoading(fm, M_f)));
}
// ---------------------------------------------------------------- Rothermel core
const dotCat = (x, y) => [
    x[0] * y[0] + x[1] * y[1] + x[2] * y[2] + x[3] * y[3],
    x[4] * y[4] + x[5] * y[5],
];
/**
 * No-wind-no-slope surface fire behavior + wind/slope factor coefficients.
 * Returns { baseSpreadRate m/min, maxEffectiveWindSpeed m/min, phiS_G,
 *           phiW_scalr, phiW_expnt } — use getPhiW/getPhiS then
 *           ROS = baseSpreadRate * (1 + phiW + phiS).
 */
function surfaceFireMin(fm, spreadRateAdjustment = 1.0) {
    const { delta, w_o, rho_p, sigma, M_f, f_ij, f_i } = fm;
    const sigmaPrimeCat = dotCat(f_ij, sigma);
    const sigmaPrime = f_i[0] * sigmaPrimeCat[0] + f_i[1] * sigmaPrimeCat[1];
    let beta = 0;
    if (delta > 0) {
        const b = dotCat(w_o, rho_p.map((r) => 1 / r));
        beta = (b[0] + b[1]) / delta;
    }
    const betaOp = sigmaPrime > 0 ? 3.348 * Math.pow(sigmaPrime, -0.8189) : 1.0;
    // reaction intensity
    const SeCat = dotCat(f_ij, fm.S_e);
    const etaS = SeCat.map((s) => (s > 0 ? 0.174 * Math.pow(s, -0.19) : 1.0));
    const MfCat = dotCat(f_ij, M_f);
    const MxCat = dotCat(f_ij, fm.M_x);
    const etaM = MfCat.map((mf, i) => {
        const mx = MxCat[i];
        if (mx <= 0)
            return 0;
        const r = Math.min(1, mf / mx);
        return 1 - 2.59 * r + 5.11 * r * r - 3.52 * r * r * r;
    });
    const hCat = dotCat(f_ij, fm.h);
    const Wn = [
        fm.g_ij[0] * w_o[0] * (1 - fm.S_T[0]) + fm.g_ij[1] * w_o[1] * (1 - fm.S_T[1]) +
            fm.g_ij[2] * w_o[2] * (1 - fm.S_T[2]) + fm.g_ij[3] * w_o[3] * (1 - fm.S_T[3]),
        fm.g_ij[4] * w_o[4] * (1 - fm.S_T[4]) + fm.g_ij[5] * w_o[5] * (1 - fm.S_T[5]),
    ];
    const btus = Wn[0] * hCat[0] * etaM[0] * etaS[0] + Wn[1] * hCat[1] * etaM[1] * etaS[1];
    const A = sigmaPrime > 0 ? 133 * Math.pow(sigmaPrime, -0.7913) : 0;
    const Bv = Math.pow(sigmaPrime, 1.5);
    const Cratio = beta / betaOp;
    const gammaMax = Bv / (495 + 0.0594 * Bv);
    const gamma = gammaMax * Math.pow(Cratio, A) * Math.exp(A * (1 - Cratio));
    const I_R = btus * gamma; // Btu/ft^2/min
    const xi = Math.exp((0.792 + 0.681 * Math.sqrt(sigmaPrime)) * (beta + 0.1)) /
        (192 + 0.2595 * sigmaPrime);
    const heatSource = I_R * xi;
    const rhoB = delta > 0 ? w_o.reduce((s, w) => s + w, 0) / delta : 0;
    const eps = sigma.map((s) => (s > 0 ? Math.exp(-138 / s) : 0));
    const Qig = M_f.map((m) => (m > 0 ? 250 + 1116 * m : 0));
    const heatPreCat = [
        f_ij[0] * eps[0] * Qig[0] + f_ij[1] * eps[1] * Qig[1] +
            f_ij[2] * eps[2] * Qig[2] + f_ij[3] * eps[3] * Qig[3],
        f_ij[4] * eps[4] * Qig[4] + f_ij[5] * eps[5] * Qig[5],
    ];
    const heatSink = rhoB * (f_i[0] * heatPreCat[0] + f_i[1] * heatPreCat[1]); // Btu/ft^3
    const R0 = heatSink > 0 ? heatSource / heatSink : 0; // ft/min
    // wind/slope coefficient pre-computation (Rothermel/Albini)
    const B = 0.02526 * Math.pow(sigmaPrime, 0.54);
    const C = 7.47 * Math.exp(-0.133 * Math.pow(sigmaPrime, 0.55));
    const E = 0.715 * Math.exp(-3.59 * (sigmaPrime * 1e-4));
    const F = Math.pow(beta / betaOp, E);
    const phiS_G = beta > 0 ? 5.275 * Math.pow(beta, -0.3) : 0;
    let phiW_scalr = 0, phiW_expnt = 0;
    if (F > 0) {
        phiW_scalr = (C / F) * Math.pow(M_TO_FT, B);
        phiW_expnt = B;
    }
    let ws_scalr = 0, ws_expnt = 0;
    if (B > 0) {
        ws_scalr = Math.pow(F / C, 1 / B) * FT_TO_M;
        ws_expnt = 1 / B;
    }
    return {
        baseSpreadRate: R0 * spreadRateAdjustment * FT_TO_M, // m/min
        maxEffectiveWindSpeed: 0.9 * I_R * FT_TO_M, // m/min
        reactionIntensity: I_R, // Btu/ft^2/min
        phiS_G, phiW_scalr, phiW_expnt, ws_scalr, ws_expnt,
    };
}
/** Wind factor. midflameWindSpeed in m/min. */
const getPhiW = (sfmin, midflameWindSpeed) => sfmin.phiW_scalr * Math.pow(midflameWindSpeed, sfmin.phiW_expnt);
/** Slope factor. slope = rise/run (tan of slope angle). */
const getPhiS = (sfmin, slope) => sfmin.phiS_G * slope * slope;
/** Convenience: head-fire ROS (m/min) for fuel model n at given conditions. */
function headSpreadRate(fuelModelNumber, M_f, midflameWindMmin, slopeTan) {
    if (!isBurnable(fuelModelNumber))
        return 0;
    const fm = moisturize(fuelModelNumber, M_f);
    if (!fm)
        return 0;
    const s = surfaceFireMin(fm, 1.0);
    return s.baseSpreadRate * (1 + getPhiW(s, midflameWindMmin) + getPhiS(s, slopeTan));
}
// ---------------------------------------------------------------- directional spread
// (ports of pyretechnics surface_fire.py: WAF, wind/slope vector combination,
//  elliptical L/W + eccentricity, behavior_max, behavior_in_direction)
const DEG = Math.PI / 180;
const M_MIN_TO_MPH = 0.0372840909091;
/** Andrews 2012 wind adjustment factor (20-ft wind -> midflame). */
function windAdjustmentFactor(fuelBedDepthFt, canopyHeightFt = 0, canopyCover = 0) {
    if (canopyCover > 0 && canopyHeightFt > 0) {
        const A = Math.sqrt((canopyCover / 3) * canopyHeightFt);
        const B = Math.log((20 + 0.36 * canopyHeightFt) / (0.13 * canopyHeightFt));
        return 0.555 / (A * B);
    }
    if (fuelBedDepthFt > 0) {
        return 1.83 / Math.log((20 + 0.36 * fuelBedDepthFt) / (0.13 * fuelBedDepthFt));
    }
    return 0;
}
const azToCart = (r, az) => [r * Math.sin(az * DEG), r * Math.cos(az * DEG)];
const dot2 = (a, b) => a[0] * b[0] + a[1] * b[1];
const toSlopePlane = (v2, grad2) => [v2[0], v2[1], dot2(v2, grad2)];
const mag3 = (v) => Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
const unit3 = (v) => { const m = mag3(v); return m === 0 ? v : [v[0] / m, v[1] / m, v[2] / m]; };
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function lengthToWidthRatio(effWindMmin, model = "behave") {
    const mph = effWindMmin * M_MIN_TO_MPH;
    if (model === "rothermel")
        return 1 + 0.25 * mph;
    return Math.min(8, 0.936 * Math.exp(0.1147 * mph) + 0.461 * Math.exp(-0.0692 * mph) - 0.397);
}
const fireEccentricity = (lw) => Math.sqrt(lw * lw - 1) / lw;
/**
 * Max (heading) surface fire behavior from wind + slope, faithful to
 * calc_surface_fire_behavior_max. Directions in degrees clockwise from N;
 * upwindDirection = direction wind comes FROM; aspect = downslope-facing.
 */
function surfaceFireBehaviorMax(sfmin, midflameWindMmin, upwindDirection, slopeTan, aspect, useWindLimit = true, lwModel = "behave") {
    const downwind = (upwindDirection + 180) % 360;
    const upslope = (aspect + 180) % 360;
    const slopeVec2 = azToCart(slopeTan, upslope);
    const windVec3 = toSlopePlane(azToCart(midflameWindMmin, downwind), slopeVec2);
    const slopeVec3 = toSlopePlane(slopeVec2, slopeVec2);
    const phiW = getPhiW(sfmin, mag3(windVec3));
    const phiS = getPhiS(sfmin, slopeTan);
    const wU = phiW > 0 ? unit3(windVec3) : windVec3;
    const sU = phiS > 0 ? unit3(slopeVec3) : slopeVec3;
    const phiE3 = [phiW * wU[0] + phiS * sU[0], phiW * wU[1] + phiS * sU[1], phiW * wU[2] + phiS * sU[2]];
    let phiE = mag3(phiE3);
    let maxDir;
    if (phiE > 0)
        maxDir = unit3(phiE3);
    else if (phiS > 0)
        maxDir = unit3(slopeVec3);
    else
        maxDir = [0, 1, 0];
    // wind-limit: effective wind speed implied by phi_E, capped at 0.9 I_R
    let effWind = sfmin.ws_scalr * Math.pow(phiE, sfmin.ws_expnt);
    if (useWindLimit && effWind > sfmin.maxEffectiveWindSpeed) {
        effWind = sfmin.maxEffectiveWindSpeed;
        phiE = getPhiW(sfmin, effWind);
    }
    const lw = lengthToWidthRatio(effWind, lwModel);
    return {
        maxSpreadRate: sfmin.baseSpreadRate * (1 + phiE), // m/min
        maxSpreadDirection: maxDir, // 3D unit vector, slope-tangential
        lengthToWidthRatio: lw,
        eccentricity: fireEccentricity(lw),
    };
}
/** ROS (m/min) toward a compass bearing, on the slope-tangential ellipse. */
function spreadRateInDirection(fbmax, bearingDeg, slopeTan, aspect) {
    const upslope = (aspect + 180) % 360;
    const slopeVec2 = azToCart(slopeTan, upslope);
    const ray3 = unit3(toSlopePlane(azToCart(1, bearingDeg), slopeVec2));
    const cosW = dot3(fbmax.maxSpreadDirection, ray3);
    const e = fbmax.eccentricity;
    return fbmax.maxSpreadRate * (1 - e) / (1 - e * cosW);
}


/***/ },

/***/ "./your-extensions/widgets/fire-cone/src/fuel-models.ts"
/*!**************************************************************!*\
  !*** ./your-extensions/widgets/fire-cone/src/fuel-models.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FUEL_MODELS: () => (/* binding */ FUEL_MODELS)
/* harmony export */ });
// @ts-nocheck
// GENERATED from fuel-models.json (exported verbatim from pyretechnics compact
// table; Anderson 13 + Scott & Burgan FBFM40 + nonburnable 91-99). Do not hand-edit.
// Columns: delta ft | M_x_dead % | h kBtu/lb | w_o[d1h,d10h,d100h,herb,woody] lb/ft2 | sigma[same 5] ft^-1
const FUEL_MODELS = { "1": { "name": "R01", "delta": 1.0, "M_x_dead_pct": 12.0, "h_kbtu": 8.0, "w_o": [0.034, 0.0, 0.0, 0.0, 0.0], "sigma": [3500.0, 0.0, 0.0, 0.0, 0.0] }, "2": { "name": "R02", "delta": 1.0, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.092, 0.046, 0.023, 0.023, 0.0], "sigma": [3000.0, 109.0, 30.0, 1500.0, 0.0] }, "3": { "name": "R03", "delta": 2.5, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.138, 0.0, 0.0, 0.0, 0.0], "sigma": [1500.0, 0.0, 0.0, 0.0, 0.0] }, "4": { "name": "R04", "delta": 6.0, "M_x_dead_pct": 20.0, "h_kbtu": 8.0, "w_o": [0.23, 0.184, 0.092, 0.23, 0.0], "sigma": [2000.0, 109.0, 30.0, 1500.0, 0.0] }, "5": { "name": "R05", "delta": 2.0, "M_x_dead_pct": 20.0, "h_kbtu": 8.0, "w_o": [0.046, 0.023, 0.0, 0.092, 0.0], "sigma": [2000.0, 109.0, 0.0, 1500.0, 0.0] }, "6": { "name": "R06", "delta": 2.5, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.069, 0.115, 0.092, 0.0, 0.0], "sigma": [1750.0, 109.0, 30.0, 0.0, 0.0] }, "7": { "name": "R07", "delta": 2.5, "M_x_dead_pct": 40.0, "h_kbtu": 8.0, "w_o": [0.052, 0.086, 0.069, 0.017, 0.0], "sigma": [1750.0, 109.0, 30.0, 1550.0, 0.0] }, "8": { "name": "R08", "delta": 0.2, "M_x_dead_pct": 30.0, "h_kbtu": 8.0, "w_o": [0.069, 0.046, 0.115, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] }, "9": { "name": "R09", "delta": 0.2, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.134, 0.019, 0.007, 0.0, 0.0], "sigma": [2500.0, 109.0, 30.0, 0.0, 0.0] }, "10": { "name": "R10", "delta": 1.0, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.138, 0.092, 0.23, 0.092, 0.0], "sigma": [2000.0, 109.0, 30.0, 1500.0, 0.0] }, "11": { "name": "R11", "delta": 1.0, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.069, 0.207, 0.253, 0.0, 0.0], "sigma": [1500.0, 109.0, 30.0, 0.0, 0.0] }, "12": { "name": "R12", "delta": 2.3, "M_x_dead_pct": 20.0, "h_kbtu": 8.0, "w_o": [0.184, 0.644, 0.759, 0.0, 0.0], "sigma": [1500.0, 109.0, 30.0, 0.0, 0.0] }, "13": { "name": "R13", "delta": 3.0, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.322, 1.058, 1.288, 0.0, 0.0], "sigma": [1500.0, 109.0, 30.0, 0.0, 0.0] }, "91": { "name": "NB1", "delta": 0.0, "M_x_dead_pct": 0.0, "h_kbtu": 0.0, "w_o": [0.0, 0.0, 0.0, 0.0, 0.0], "sigma": [0.0, 0.0, 0.0, 0.0, 0.0] }, "92": { "name": "NB2", "delta": 0.0, "M_x_dead_pct": 0.0, "h_kbtu": 0.0, "w_o": [0.0, 0.0, 0.0, 0.0, 0.0], "sigma": [0.0, 0.0, 0.0, 0.0, 0.0] }, "93": { "name": "NB3", "delta": 0.0, "M_x_dead_pct": 0.0, "h_kbtu": 0.0, "w_o": [0.0, 0.0, 0.0, 0.0, 0.0], "sigma": [0.0, 0.0, 0.0, 0.0, 0.0] }, "98": { "name": "NB4", "delta": 0.0, "M_x_dead_pct": 0.0, "h_kbtu": 0.0, "w_o": [0.0, 0.0, 0.0, 0.0, 0.0], "sigma": [0.0, 0.0, 0.0, 0.0, 0.0] }, "99": { "name": "NB5", "delta": 0.0, "M_x_dead_pct": 0.0, "h_kbtu": 0.0, "w_o": [0.0, 0.0, 0.0, 0.0, 0.0], "sigma": [0.0, 0.0, 0.0, 0.0, 0.0] }, "101": { "name": "GR1", "delta": 0.4, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.0046, 0.0, 0.0, 0.0138, 0.0], "sigma": [2200.0, 109.0, 30.0, 2000.0, 0.0] }, "102": { "name": "GR2", "delta": 1.0, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.0046, 0.0, 0.0, 0.0459, 0.0], "sigma": [2000.0, 109.0, 30.0, 1800.0, 0.0] }, "103": { "name": "GR3", "delta": 2.0, "M_x_dead_pct": 30.0, "h_kbtu": 8.0, "w_o": [0.0046, 0.0184, 0.0, 0.0689, 0.0], "sigma": [1500.0, 109.0, 30.0, 1300.0, 0.0] }, "104": { "name": "GR4", "delta": 2.0, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.0115, 0.0, 0.0, 0.0872, 0.0], "sigma": [2000.0, 109.0, 30.0, 1800.0, 0.0] }, "105": { "name": "GR5", "delta": 1.5, "M_x_dead_pct": 40.0, "h_kbtu": 8.0, "w_o": [0.0184, 0.0, 0.0, 0.1148, 0.0], "sigma": [1800.0, 109.0, 30.0, 1600.0, 0.0] }, "106": { "name": "GR6", "delta": 1.5, "M_x_dead_pct": 40.0, "h_kbtu": 9.0, "w_o": [0.0046, 0.0, 0.0, 0.1561, 0.0], "sigma": [2200.0, 109.0, 30.0, 2000.0, 0.0] }, "107": { "name": "GR7", "delta": 3.0, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.0459, 0.0, 0.0, 0.2479, 0.0], "sigma": [2000.0, 109.0, 30.0, 1800.0, 0.0] }, "108": { "name": "GR8", "delta": 4.0, "M_x_dead_pct": 30.0, "h_kbtu": 8.0, "w_o": [0.023, 0.0459, 0.0, 0.3352, 0.0], "sigma": [1500.0, 109.0, 30.0, 1300.0, 0.0] }, "109": { "name": "GR9", "delta": 5.0, "M_x_dead_pct": 40.0, "h_kbtu": 8.0, "w_o": [0.0459, 0.0459, 0.0, 0.4132, 0.0], "sigma": [1800.0, 109.0, 30.0, 1600.0, 0.0] }, "121": { "name": "GS1", "delta": 0.9, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.0092, 0.0, 0.0, 0.023, 0.0298], "sigma": [2000.0, 109.0, 30.0, 1800.0, 1800.0] }, "122": { "name": "GS2", "delta": 1.5, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.023, 0.023, 0.0, 0.0275, 0.0459], "sigma": [2000.0, 109.0, 30.0, 1800.0, 1800.0] }, "123": { "name": "GS3", "delta": 1.8, "M_x_dead_pct": 40.0, "h_kbtu": 8.0, "w_o": [0.0138, 0.0115, 0.0, 0.0666, 0.0574], "sigma": [1800.0, 109.0, 30.0, 1600.0, 1600.0] }, "124": { "name": "GS4", "delta": 2.1, "M_x_dead_pct": 40.0, "h_kbtu": 8.0, "w_o": [0.0872, 0.0138, 0.0046, 0.1561, 0.326], "sigma": [1800.0, 109.0, 30.0, 1600.0, 1600.0] }, "141": { "name": "SH1", "delta": 1.0, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.0115, 0.0115, 0.0, 0.0069, 0.0597], "sigma": [2000.0, 109.0, 30.0, 1800.0, 1600.0] }, "142": { "name": "SH2", "delta": 1.0, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.062, 0.1102, 0.0344, 0.0, 0.1768], "sigma": [2000.0, 109.0, 30.0, 0.0, 1600.0] }, "143": { "name": "SH3", "delta": 2.4, "M_x_dead_pct": 40.0, "h_kbtu": 8.0, "w_o": [0.0207, 0.1377, 0.0, 0.0, 0.2847], "sigma": [1600.0, 109.0, 30.0, 0.0, 1400.0] }, "144": { "name": "SH4", "delta": 3.0, "M_x_dead_pct": 30.0, "h_kbtu": 8.0, "w_o": [0.039, 0.0528, 0.0092, 0.0, 0.1171], "sigma": [2000.0, 109.0, 30.0, 1800.0, 1600.0] }, "145": { "name": "SH5", "delta": 6.0, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.1653, 0.0964, 0.0, 0.0, 0.1331], "sigma": [750.0, 109.0, 30.0, 0.0, 1600.0] }, "146": { "name": "SH6", "delta": 2.0, "M_x_dead_pct": 30.0, "h_kbtu": 8.0, "w_o": [0.1331, 0.0666, 0.0, 0.0, 0.0643], "sigma": [750.0, 109.0, 30.0, 0.0, 1600.0] }, "147": { "name": "SH7", "delta": 6.0, "M_x_dead_pct": 15.0, "h_kbtu": 8.0, "w_o": [0.1607, 0.2433, 0.101, 0.0, 0.1561], "sigma": [750.0, 109.0, 30.0, 0.0, 1600.0] }, "148": { "name": "SH8", "delta": 3.0, "M_x_dead_pct": 40.0, "h_kbtu": 8.0, "w_o": [0.0941, 0.1561, 0.039, 0.0, 0.1997], "sigma": [750.0, 109.0, 30.0, 0.0, 1600.0] }, "149": { "name": "SH9", "delta": 4.4, "M_x_dead_pct": 40.0, "h_kbtu": 8.0, "w_o": [0.2066, 0.1125, 0.0, 0.0712, 0.3214], "sigma": [750.0, 109.0, 30.0, 1800.0, 1500.0] }, "161": { "name": "TU1", "delta": 0.6, "M_x_dead_pct": 20.0, "h_kbtu": 8.0, "w_o": [0.0092, 0.0413, 0.0689, 0.0092, 0.0413], "sigma": [2000.0, 109.0, 30.0, 1800.0, 1600.0] }, "162": { "name": "TU2", "delta": 1.0, "M_x_dead_pct": 30.0, "h_kbtu": 8.0, "w_o": [0.0436, 0.0826, 0.0574, 0.0, 0.0092], "sigma": [2000.0, 109.0, 30.0, 0.0, 1600.0] }, "163": { "name": "TU3", "delta": 1.3, "M_x_dead_pct": 30.0, "h_kbtu": 8.0, "w_o": [0.0505, 0.0069, 0.0115, 0.0298, 0.0505], "sigma": [1800.0, 109.0, 30.0, 1600.0, 1400.0] }, "164": { "name": "TU4", "delta": 0.5, "M_x_dead_pct": 12.0, "h_kbtu": 8.0, "w_o": [0.2066, 0.0, 0.0, 0.0, 0.0918], "sigma": [2300.0, 109.0, 30.0, 0.0, 2000.0] }, "165": { "name": "TU5", "delta": 1.0, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.1837, 0.1837, 0.1377, 0.0, 0.1377], "sigma": [1500.0, 109.0, 30.0, 0.0, 750.0] }, "181": { "name": "TL1", "delta": 0.2, "M_x_dead_pct": 30.0, "h_kbtu": 8.0, "w_o": [0.0459, 0.101, 0.1653, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] }, "182": { "name": "TL2", "delta": 0.2, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.0643, 0.1056, 0.101, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] }, "183": { "name": "TL3", "delta": 0.3, "M_x_dead_pct": 20.0, "h_kbtu": 8.0, "w_o": [0.023, 0.101, 0.1286, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] }, "184": { "name": "TL4", "delta": 0.4, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.023, 0.0689, 0.1928, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] }, "185": { "name": "TL5", "delta": 0.6, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.0528, 0.1148, 0.202, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 1600.0] }, "186": { "name": "TL6", "delta": 0.3, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.1102, 0.0551, 0.0551, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] }, "187": { "name": "TL7", "delta": 0.4, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.0138, 0.0643, 0.3719, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] }, "188": { "name": "TL8", "delta": 0.3, "M_x_dead_pct": 35.0, "h_kbtu": 8.0, "w_o": [0.2663, 0.0643, 0.0505, 0.0, 0.0], "sigma": [1800.0, 109.0, 30.0, 0.0, 0.0] }, "189": { "name": "TL9", "delta": 0.6, "M_x_dead_pct": 35.0, "h_kbtu": 8.0, "w_o": [0.3053, 0.1515, 0.1905, 0.0, 0.0], "sigma": [1800.0, 109.0, 30.0, 0.0, 1600.0] }, "201": { "name": "SB1", "delta": 1.0, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.0689, 0.1377, 0.5051, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] }, "202": { "name": "SB2", "delta": 1.0, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.2066, 0.1951, 0.1837, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] }, "203": { "name": "SB3", "delta": 1.2, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.2525, 0.1263, 0.1377, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] }, "204": { "name": "SB4", "delta": 2.7, "M_x_dead_pct": 25.0, "h_kbtu": 8.0, "w_o": [0.241, 0.1607, 0.241, 0.0, 0.0], "sigma": [2000.0, 109.0, 30.0, 0.0, 0.0] } };


/***/ },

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

/***/ "esri/geometry/Polygon"
/*!****************************************!*\
  !*** external "esri/geometry/Polygon" ***!
  \****************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_Polygon__;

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
/*!******************************************************************!*\
  !*** ./your-extensions/widgets/fire-cone/src/runtime/widget.tsx ***!
  \******************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-arcgis */ "jimu-arcgis");
/* harmony import */ var esri_layers_GraphicsLayer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! esri/layers/GraphicsLayer */ "esri/layers/GraphicsLayer");
/* harmony import */ var esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! esri/layers/FeatureLayer */ "esri/layers/FeatureLayer");
/* harmony import */ var esri_Graphic__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! esri/Graphic */ "esri/Graphic");
/* harmony import */ var esri_geometry_Polygon__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! esri/geometry/Polygon */ "esri/geometry/Polygon");
/* harmony import */ var esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! esri/geometry/Point */ "esri/geometry/Point");
/* harmony import */ var _fire_cone__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../fire-cone */ "./your-extensions/widgets/fire-cone/src/fire-cone.ts");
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
 * Fire Threat Cone widget — click a fire origin, get ray-marched hourly
 * isochrones (Rothermel physics, LANDFIRE fuels/topo, NWS wind) plus ETAs to
 * BNSF wildfire-strategy assets within range. Planning-level; ephemeral.
 */








const WFIGS_CURRENT_PERIMS = 'https://services9.arcgis.com/RHVPKKiFTONKtxq3/arcgis/rest/services/USA_Wildfires_v1/FeatureServer/1';
const { useState, useRef, useEffect } = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React;
// One FeatureLayer per service URL for the life of the app. A fresh
// `new FeatureLayer(...)` per query loaded and retained that service's
// metadata on every run and nothing ever destroyed it (the wri-resource-search
// leak, fixed there 2026-09-09) - on a phone that is memory that never comes
// back. Query handles are stateless, so sharing one layer per URL is safe.
const FL_CACHE = new Map();
const featureLayerFor = (url) => {
    let fl = FL_CACHE.get(url);
    if (!fl || fl.destroyed) {
        fl = new esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_4__["default"]({ url });
        FL_CACHE.set(url, fl);
    }
    return fl;
};
// hour ring colors: warm near, cool far
const HOUR_COLORS = { 1: '#d7191c', 3: '#f07c4a', 6: '#fdae61', 12: '#e3c700', 24: '#2c7bb6' };
const ringColor = (h) => HOUR_COLORS[h] || '#2c7bb6';
const hexToRgb = (hex) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
const MOISTURE_PRESETS = {
    cured: { label: 'Fire season (cured grass)', m: [0.03, 0.04, 0.05, 0.0, 0.30, 0.60] },
    moderate: { label: 'Shoulder season', m: [0.06, 0.07, 0.08, 0.0, 0.60, 0.90] },
    green: { label: 'Green-up (spring)', m: [0.09, 0.10, 0.11, 0.0, 1.20, 1.20] },
};
const Widget = (props) => {
    var _a, _b, _c;
    const [jmv, setJmv] = useState(null);
    const [arming, setArming] = useState(false);
    const [running, setRunning] = useState(false);
    const [status, setStatus] = useState('Click "Set fire origin", then click the map.');
    const [result, setResult] = useState(null);
    const [moistKey, setMoistKey] = useState('cured');
    const [hidden, setHidden] = useState(false);
    const layerRef = useRef(null);
    const clickRef = useRef(null);
    const cacheRef = useRef(null);
    // Never reach through jmv.view here: when a hidden reference map is released
    // by wri-map-guard the view is already destroyed and jmv.view is null.
    // Layer.destroy() detaches the layer from whatever map still holds it.
    useEffect(() => () => {
        if (clickRef.current) {
            try {
                clickRef.current.remove();
            }
            catch (e) { }
        }
        clickRef.current = null;
        if (layerRef.current) {
            try {
                layerRef.current.destroy();
            }
            catch (e) { }
        }
        // null it, or ensureLayer() reuses a detached layer after a view change
        layerRef.current = null;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [jmv]);
    const ensureLayer = (view) => {
        if (!layerRef.current) {
            layerRef.current = new esri_layers_GraphicsLayer__WEBPACK_IMPORTED_MODULE_3__["default"]({ title: 'Fire threat cone (ephemeral)', listMode: 'hide' });
            view.map.add(layerRef.current);
        }
        return layerRef.current;
    };
    const coneCfg = () => {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        return ({
            maxHours: (_a = props.config.maxHours) !== null && _a !== void 0 ? _a : 24,
            isochroneHours: (_e = (_d = (_c = ((_b = props.config.isochroneHours) !== null && _b !== void 0 ? _b : [1, 3, 6, 12, 24])).asMutable) === null || _d === void 0 ? void 0 : _d.call(_c)) !== null && _e !== void 0 ? _e : props.config.isochroneHours,
            maxRadiusKm: (_f = props.config.maxRadiusKm) !== null && _f !== void 0 ? _f : 30,
            bearings: (_g = props.config.bearings) !== null && _g !== void 0 ? _g : 24,
            stepM: (_h = props.config.stepM) !== null && _h !== void 0 ? _h : 500,
            moisture: MOISTURE_PRESETS[moistKey].m,
            verbose: false,
        });
    };
    function loadAssets(lat, lon, radiusKm) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const out = [];
            for (const lc of ((_a = props.config.assetLayers) !== null && _a !== void 0 ? _a : [])) {
                try {
                    const fl = featureLayerFor(lc.url);
                    const q = fl.createQuery();
                    q.where = '1=1';
                    q.outFields = [lc.nameField, ...(lc.extraFields || [])];
                    q.returnGeometry = true;
                    q.outSpatialReference = { wkid: 4326 };
                    const fs = yield fl.queryFeatures(q);
                    for (const f of fs.features) {
                        const g = f.geometry;
                        if (!g || g.type !== 'point')
                            continue;
                        const dKm = 6371.0088 * 2 * Math.asin(Math.sqrt(Math.pow(Math.sin((g.y - lat) * Math.PI / 360), 2) +
                            Math.cos(lat * Math.PI / 180) * Math.cos(g.y * Math.PI / 180) * Math.pow(Math.sin((g.x - lon) * Math.PI / 360), 2)));
                        if (dKm <= radiusKm) {
                            const detail = (lc.extraFields || []).map((e) => f.attributes[e]).filter(Boolean).join(' · ');
                            out.push({ name: `${f.attributes[lc.nameField] || 'asset'}${detail ? ' (' + detail + ')' : ''}`, lat: g.y, lon: g.x });
                        }
                    }
                }
                catch ( /* per-layer failure tolerated */_b) { /* per-layer failure tolerated */ }
            }
            return out;
        });
    }
    const draw = (view, res) => {
        var _a;
        const layer = ensureLayer(view);
        layer.removeAll();
        // outer uncertainty bands first (24h rings only, faint): EXTREME dotted, MAX dashed
        for (const [band, style] of [['extreme', 'dot'], ['max', 'dash']]) {
            const bres = (_a = res.bands) === null || _a === void 0 ? void 0 : _a[band];
            if (!bres)
                continue;
            const iso = bres.isochrones[bres.isochrones.length - 1];
            if (!iso)
                continue;
            const coords = iso.ring.map((p) => [p.lon, p.lat]);
            coords.push(coords[0]);
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: new esri_geometry_Polygon__WEBPACK_IMPORTED_MODULE_6__["default"]({ rings: [coords], spatialReference: { wkid: 4326 } }),
                symbol: {
                    type: 'simple-fill', color: [215, 25, 28, band === 'extreme' ? 0.04 : 0.07],
                    outline: { color: band === 'extreme' ? '#8b0000' : '#d7191c', width: 1.5, style },
                },
                popupTemplate: {
                    title: band === 'extreme'
                        ? `${iso.hour}-hr p99 band (×${_fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.extreme}, covered ${_fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.coverage_pct.extreme}% of validation days)`
                        : `${iso.hour}-hr p90 band (×${_fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.max}, covered ${_fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.coverage_pct.max}% of validation days)`,
                    content: `Measured exceedance band, fitted ${_fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.fitted} over ${_fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.n_grower_days} scored fire-days. The solid rings are the p50 best estimate and are exceeded about ${100 - _fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.coverage_pct.likely}% of the time.`,
                },
            }));
        }
        // farthest rings first so near rings render on top
        const isos = [...res.isochrones].sort((a, b) => b.hour - a.hour);
        for (const iso of isos) {
            const coords = iso.ring.map((p) => [p.lon, p.lat]);
            coords.push(coords[0]);
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: new esri_geometry_Polygon__WEBPACK_IMPORTED_MODULE_6__["default"]({ rings: [coords], spatialReference: { wkid: 4326 } }),
                symbol: {
                    type: 'simple-fill', color: [...hexToRgb(ringColor(iso.hour)), 0.12],
                    outline: { color: ringColor(iso.hour), width: 2 },
                },
                popupTemplate: { title: `${iso.hour}-hour reach`, content: 'Planning-level surface spread envelope.' },
            }));
            // hour label at the ring's farthest point
            const far = iso.ring.reduce((m, p) => (p.dist_km > m.dist_km ? p : m), iso.ring[0]);
            if (far.dist_km > 0.05) {
                layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                    geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__["default"]({ latitude: far.lat, longitude: far.lon }),
                    symbol: { type: 'text', text: `${iso.hour} hr`, color: ringColor(iso.hour), haloColor: '#fff', haloSize: 1.5, font: { size: 10, weight: 'bold' } },
                }));
            }
        }
        if (res.mode === 'perimeter' && res.sourcePerimeter) {
            // current fire footprint (the prediction's starting edge)
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: new esri_geometry_Polygon__WEBPACK_IMPORTED_MODULE_6__["default"]({ rings: res.sourcePerimeter.rings, spatialReference: { wkid: 4326 } }),
                symbol: { type: 'simple-fill', color: [90, 20, 10, 0.35], outline: { color: '#5a140a', width: 2 } },
                popupTemplate: { title: `${res.sourcePerimeter.name} — current perimeter`, content: `${(res.sourcePerimeter.acres || 0).toFixed(0)} ac (WFIGS)` },
            }));
        }
        else {
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__["default"]({ latitude: res.origin.lat, longitude: res.origin.lon }),
                symbol: { type: 'simple-marker', style: 'diamond', size: 12, color: '#d7191c', outline: { color: '#fff', width: 1.5 } },
                popupTemplate: { title: 'Fire origin', content: `peak 24h wind ${res.wind.mph} mph from ${res.wind.compass}` },
            }));
        }
    };
    /** Perimeter mode: find the active WFIGS fire at/near the click. */
    function findActivePerimeter(lat, lon) {
        return __awaiter(this, void 0, void 0, function* () {
            const fl = featureLayerFor(WFIGS_CURRENT_PERIMS);
            const q = fl.createQuery();
            q.geometry = new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__["default"]({ latitude: lat, longitude: lon });
            q.distance = 3000;
            q.units = 'meters';
            q.spatialRelationship = 'intersects';
            q.outFields = ['IncidentName', 'GISAcres'];
            q.returnGeometry = true;
            q.outSpatialReference = { wkid: 4326 };
            const fs = yield fl.queryFeatures(q);
            const f = fs.features.sort((a, b) => (b.attributes.GISAcres || 0) - (a.attributes.GISAcres || 0))[0];
            if (!f)
                return null;
            return { name: f.attributes.IncidentName, acres: f.attributes.GISAcres, rings: f.geometry.rings };
        });
    }
    const runPerimAt = (lat, lon) => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b;
        setRunning(true);
        setResult(null);
        setStatus('Looking for an active fire perimeter at the click…');
        try {
            const fire = yield findActivePerimeter(lat, lon);
            if (!fire) {
                setStatus('No active WFIGS perimeter within 3 km of that click — use point mode for a hypothetical start.');
                return;
            }
            setStatus(`${fire.name} (${(_a = fire.acres) === null || _a === void 0 ? void 0 : _a.toFixed(0)} ac): sampling fuels around the perimeter…`);
            const cfg = coneCfg();
            cfg.perimeterSeeds = 40;
            cfg.assets = yield loadAssets(lat, lon, cfg.maxRadiusKm + 20);
            const data = yield (0,_fire_cone__WEBPACK_IMPORTED_MODULE_8__.fetchPerimeterData)(fire.rings, cfg);
            cacheRef.current = { lat, lon, data };
            const gust = data.wind.gustMph || data.wind.mph * 1.6;
            const likely = (0,_fire_cone__WEBPACK_IMPORTED_MODULE_8__.computeCone)(data, cfg);
            // Bands are MEASURED exceedance multipliers on the likely distance
            // (BANDS, fitted from actual/predicted over 42 clean grower fire-days),
            // not two more physics runs with a hand-set 1.5x. The old presets were
            // asserted rather than validated, and the real p99 is ~9x, not 1.5x.
            const max = (0,_fire_cone__WEBPACK_IMPORTED_MODULE_8__.scaleIsochrones)(likely, _fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.max);
            const extreme = (0,_fire_cone__WEBPACK_IMPORTED_MODULE_8__.scaleIsochrones)(likely, _fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.extreme);
            const res = likely;
            res.bands = { max, extreme, gustMph: gust };
            res.mode = 'perimeter';
            res.sourcePerimeter = { name: fire.name, acres: fire.acres, rings: fire.rings };
            draw(jmv.view, res);
            if (layerRef.current)
                layerRef.current.visible = true;
            setHidden(false);
            setResult(res);
            setStatus(`${fire.name}: predicted perimeters +${(cfg.isochroneHours || []).join('/')}h — wind marched hourly (24h peak ${res.wind.mph} mph, gusts ~${Math.round(gust)}, peak from ${res.wind.compass}); ${cfg.assets.length} assets checked from nearest fire edge.` + (((_b = res.runRecord) === null || _b === void 0 ? void 0 : _b.activity) ? ` | ${res.runRecord.activity.hotspots} VIIRS hotspot(s)/${res.runRecord.activity.hours}h` + (res.runRecord.activity.fire_gated_cold ? ' — NO RECENT HEAT, predicting no spread' : '') : ''));
        }
        catch (e) {
            setStatus(`Perimeter prediction failed: ${String(e).slice(0, 140)}`);
        }
        finally {
            setRunning(false);
        }
    });
    const runAt = (lat, lon) => __awaiter(void 0, void 0, void 0, function* () {
        setRunning(true);
        setResult(null);
        setStatus(`Sampling fuels/terrain and running cone from ${lat.toFixed(4)}, ${lon.toFixed(4)}…`);
        try {
            const cfg = coneCfg();
            cfg.assets = yield loadAssets(lat, lon, cfg.maxRadiusKm);
            const data = yield (0,_fire_cone__WEBPACK_IMPORTED_MODULE_8__.fetchFireData)(lat, lon, cfg);
            cacheRef.current = { lat, lon, data };
            const gust = data.wind.gustMph || data.wind.mph * 1.6;
            const likely = (0,_fire_cone__WEBPACK_IMPORTED_MODULE_8__.computeCone)(data, cfg);
            // Bands are MEASURED exceedance multipliers on the likely distance
            // (BANDS, fitted from actual/predicted over 42 clean grower fire-days),
            // not two more physics runs with a hand-set 1.5x. The old presets were
            // asserted rather than validated, and the real p99 is ~9x, not 1.5x.
            const max = (0,_fire_cone__WEBPACK_IMPORTED_MODULE_8__.scaleIsochrones)(likely, _fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.max);
            const extreme = (0,_fire_cone__WEBPACK_IMPORTED_MODULE_8__.scaleIsochrones)(likely, _fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.extreme);
            const res = likely;
            res.bands = { max, extreme, gustMph: gust };
            draw(jmv.view, res);
            if (layerRef.current)
                layerRef.current.visible = true;
            setHidden(false);
            setResult(res);
            setStatus(`Cone from ${res.wind.place || 'origin'} — wind marched hourly (24h peak ${res.wind.mph} mph, gusts ~${Math.round(gust)}, peak from ${res.wind.compass}); ${cfg.assets.length} assets in range.`);
        }
        catch (e) {
            setStatus(`Cone failed: ${String(e).slice(0, 140)}`);
        }
        finally {
            setRunning(false);
        }
    });
    const arm = (mode) => {
        if (!jmv || arming || running)
            return;
        setArming(true);
        setStatus(mode === 'perim' ? 'Click an ACTIVE FIRE perimeter on the map…' : 'Click the fire origin on the map…');
        clickRef.current = jmv.view.on('click', (evt) => {
            clickRef.current.remove();
            clickRef.current = null;
            setArming(false);
            const run = mode === 'perim' ? runPerimAt : runAt;
            run(evt.mapPoint.latitude, evt.mapPoint.longitude);
        });
    };
    const clearAll = () => {
        if (clickRef.current) {
            clickRef.current.remove();
            clickRef.current = null;
        }
        if (layerRef.current)
            layerRef.current.removeAll();
        cacheRef.current = null;
        setArming(false);
        setResult(null);
        setHidden(false);
        setStatus('Cleared. Click "Set fire origin" to run again.');
    };
    const assets = (result === null || result === void 0 ? void 0 : result.assets) || [];
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "jimu-widget", style: { padding: 10, overflow: 'auto', fontSize: 13 }, children: [((_a = props.useMapWidgetIds) === null || _a === void 0 ? void 0 : _a.length) > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.JimuMapViewComponent, { useMapWidgetId: props.useMapWidgetIds[0], onActiveViewChange: (v) => setJmv(v) })), !((_b = props.useMapWidgetIds) === null || _b === void 0 ? void 0 : _b.length) && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: '#b00' }, children: "Select a Map widget in this widget's settings." }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 6, marginBottom: 6, flexWrap: 'wrap' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-primary btn-sm", disabled: !jmv || arming || running, onClick: () => arm('point'), children: arming ? 'Click the map…' : running ? 'Running…' : '🔥 Point origin' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-primary btn-sm", disabled: !jmv || arming || running, onClick: () => arm('perim'), title: "Click an active WFIGS fire: predicts its perimeter at +6/12/24h from the current fire edge", children: "\u2B55 Active fire" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", disabled: running, onClick: clearAll, children: "Clear" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", disabled: !result, onClick: () => { if (layerRef.current) {
                            layerRef.current.visible = !layerRef.current.visible;
                            setHidden(!layerRef.current.visible);
                        } }, children: hidden ? '👁 Show' : '👁 Hide' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", disabled: !result, title: "Copy run provenance record (JSON)", onClick: () => { if (result === null || result === void 0 ? void 0 : result.runRecord)
                            navigator.clipboard.writeText(JSON.stringify(result.runRecord, null, 1)).then(() => setStatus('Run record copied.')); }, children: "\u2398 Record" })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { marginBottom: 8 }, children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", { children: ["Fuels: ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("select", { value: moistKey, disabled: running, onChange: (e) => setMoistKey(e.target.value), children: Object.entries(MOISTURE_PRESETS).map(([k, v]) => (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: k, children: v.label }, k)) })] }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { minHeight: 18, marginBottom: 8 }, children: [running && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "jimu-secondary-loading" }), " ", status] }), result && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { marginBottom: 8, border: '1px solid #e2e2e2', borderRadius: 4, padding: '6px 8px', background: '#fafafa' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { fontWeight: 600 }, children: "Reach by hour:" }), [1, 3, 6, 12, 24].map((h) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { display: 'flex', alignItems: 'center', gap: 3 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { width: 14, height: 14, borderRadius: 3, background: ringColor(h), opacity: 0.85, display: 'inline-block', border: `2px solid ${ringColor(h)}` } }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { children: [h, "h"] })] }, h)))] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { display: 'flex', alignItems: 'center', gap: 4 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { width: "34", height: "8", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("line", { x1: "0", y1: "4", x2: "34", y2: "4", stroke: "#d7191c", strokeWidth: "3" }) }), "p50 best estimate"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { display: 'flex', alignItems: 'center', gap: 4 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { width: "34", height: "8", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("line", { x1: "0", y1: "4", x2: "34", y2: "4", stroke: "#d7191c", strokeWidth: "2.5", strokeDasharray: "7,4" }) }), "p90 (\u00D7", _fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.max, ")"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { display: 'flex', alignItems: 'center', gap: 4 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { width: "34", height: "8", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("line", { x1: "0", y1: "4", x2: "34", y2: "4", stroke: "#8b0000", strokeWidth: "2.5", strokeDasharray: "2,4" }) }), "p99 (\u00D7", _fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.extreme, ")"] }), result.mode === 'perimeter' && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { display: 'flex', alignItems: 'center', gap: 4 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { width: 14, height: 14, background: 'rgba(90,20,10,0.5)', border: '2px solid #5a140a', display: 'inline-block' } }), "current fire"] }))] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: '#777', fontSize: 11, marginTop: 4 }, children: ["Solid rings are the p50 best estimate (exceeded ~", 100 - _fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.coverage_pct.likely, "% of the time); dashed/dotted are measured p90/p99 exceedance bands fitted over ", _fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.n_grower_days, " scored fire-days (", _fire_cone__WEBPACK_IMPORTED_MODULE_8__.BANDS.fitted, "). Surface spread only \u2014 no spotting, crowning or suppression. Fires with no recent satellite heat are reported as not spreading."] })] })), assets.length > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("table", { style: { width: '100%', borderCollapse: 'collapse' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("thead", { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { textAlign: 'left', borderBottom: '1px solid #ccc' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Likely" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Max" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Asset" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "km" })] }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("tbody", { children: assets.map((a, i) => {
                            var _a, _b, _c;
                            const mx = (_c = (_b = (_a = result === null || result === void 0 ? void 0 : result.bands) === null || _a === void 0 ? void 0 : _a.max) === null || _b === void 0 ? void 0 : _b.assets) === null || _c === void 0 ? void 0 : _c.find((m) => m.name === a.name);
                            return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { borderBottom: '1px solid #eee' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap' }, children: a.eta_hr !== null
                                            ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { display: 'inline-block', width: 10, height: 10, borderRadius: 5, background: ringColor(a.eta_hr <= 1 ? 1 : a.eta_hr <= 3 ? 3 : a.eta_hr <= 6 ? 6 : a.eta_hr <= 12 ? 12 : 24), marginRight: 4 } }), a.eta_hr, " hr"] })
                                            : (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { color: '#2a7' }, title: `barriers/slow fuel shield this asset in the window (${a.blocked})`, children: "shielded" }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap', color: '#a33' }, children: mx && mx.eta_hr !== null ? `${mx.eta_hr} hr` : '—' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px' }, children: a.name }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px' }, children: a.dist_km })] }, i));
                        }) })] })), result && assets.length === 0 && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: '#777' }, children: ["No configured assets within ", (_c = props.config.maxRadiusKm) !== null && _c !== void 0 ? _c : 30, " km."] })] }));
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9maXJlLWNvbmUvZGlzdC9ydW50aW1lL3dpZGdldC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxjQUFjO0FBQ2Q7Ozs7Ozs7Ozs7Ozs7Ozs7R0FnQkc7QUFJb0I7QUFFaEIsTUFBTSxZQUFZLEdBQUcsT0FBTyxDQUFDO0FBRXBDOzs7Ozs7Ozs7Ozs7O0dBYUc7QUFDSDs7Ozs7Ozs7Ozs7OztHQWFHO0FBQ0ksTUFBTSxLQUFLLEdBQUc7SUFDbkIsTUFBTSxFQUFFLFlBQVksRUFBRSxhQUFhLEVBQUUsRUFBRTtJQUN2QyxNQUFNLEVBQUUsR0FBRyxFQUFNLDRDQUE0QztJQUM3RCxHQUFHLEVBQUUsSUFBSSxFQUFRLDhCQUE4QjtJQUMvQyxPQUFPLEVBQUUsSUFBSSxFQUFJLDhCQUE4QjtJQUMvQyxZQUFZLEVBQUUsRUFBRSxNQUFNLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsT0FBTyxFQUFFLEVBQUUsRUFBRTtDQUNuRCxDQUFDO0FBRUssTUFBTSxXQUFXLEdBQUc7SUFDekIsTUFBTSxFQUFHLEVBQUUsY0FBYyxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsS0FBSyxFQUFFLGdCQUFnQixFQUFFLEdBQUcsRUFBRTtJQUMxRSxHQUFHLEVBQU0sRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFHLFFBQVEsRUFBRSxJQUFJLEVBQUcsZ0JBQWdCLEVBQUUsR0FBRyxFQUFFO0lBQzFFLE9BQU8sRUFBRSxFQUFFLGNBQWMsRUFBRSxJQUFJLEVBQUcsUUFBUSxFQUFFLElBQUksRUFBRyxnQkFBZ0IsRUFBRSxHQUFHLEVBQUU7SUFDMUUsb0JBQW9CLEVBQUUsRUFBRSxNQUFNLEVBQUUsS0FBSyxFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUUsR0FBRyxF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QUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUN0RSxPQUFPLENBQUMsRUFBRSxHQUFHLEdBQUcsRUFBRSxFQUFFLEdBQUcsR0FBRyxDQUFDLENBQUM7QUFDOUIsQ0FBQztBQUVELFNBQVMsVUFBVSxDQUFDLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUk7SUFDeEMsTUFBTSxFQUFFLEdBQUcsSUFBSSxHQUFHLEdBQUcsRUFBRSxFQUFFLEdBQUcsSUFBSSxHQUFHLEdBQUcsQ0FBQztJQUN2QyxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxDQUFDLElBQUksR0FBRyxJQUFJLENBQUMsR0FBRyxHQUFHLENBQUM7SUFDN0MsTUFBTSxDQUFDLEdBQUcsYUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxDQUFDLEVBQUksQ0FBQyxJQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxhQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUMsRUFBSSxDQUFDLEVBQUM7SUFDdEYsT0FBTyxDQUFDLEdBQUcsR0FBRyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO0FBQzNDLENBQUM7QUFFRCxTQUFTLFVBQVUsQ0FBQyxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJO0lBQ3hDLE1BQU0sRUFBRSxHQUFHLElBQUksR0FBRyxHQUFHLEVBQUUsRUFBRSxHQUFHLElBQUksR0FBRyxHQUFHLEVBQUUsRUFBRSxHQUFHLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQyxHQUFHLEdBQUcsQ0FBQztJQUNqRSxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLENBQUM7SUFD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RSxDQUFDLENBQUM7UUFDdkIsSUFBSSxNQUFNLENBQUMsRUFBRSxDQUFDO1lBQUUsU0FBUyxDQUFDLDZDQUE2QztRQUN2RSxNQUFNLElBQUksR0FBRyxnQkFBZ0IsQ0FBQyxJQUFJLEVBQUUsTUFBTSxDQUFDLENBQUM7UUFDNUMsSUFBSSxHQUFHLEdBQUcsQ0FBQyxDQUFDO1FBQ1osTUFBTSxJQUFJLEdBQUcsRUFBRSxDQUFDO1FBQ2hCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsTUFBTSxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDLEdBQUcsQ0FBQyxFQUFFLEVBQUUsQ0FBQztZQUM5RCxNQUFNLEVBQUUsR0FBRyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxFQUFFLEVBQUUsRUFBRSxHQUFHLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQztZQUMvRSxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsQ0FBQztZQUM3QixJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQztnQkFBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLENBQUMsQ0FBQztnQkFBQyxHQUFHLElBQUksQ0FBQyxDQUFDO1lBQUMsQ0FBQztRQUM3RSxDQUFDO1FBQ0QsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNO1lBQUUsU0FBUztRQUMzQixJQUFJLEVBQUUsR0FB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QUUsSUFBSSxFQUFFLENBQUMsQ0FBQyxJQUFJLEVBQUUsS0FBSyxFQUFFLENBQUMsQ0FBQyxLQUFLLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxVQUFVLENBQUMsTUFBTSxDQUFDO1FBQzNFLEdBQUcsRUFBRSxDQUFDLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE9BQU8sQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUN6RCxHQUFHLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUN2QixHQUFHLEVBQUUsQ0FBQyxFQUFFLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRSxDQUFDLEVBQUUsS0FBSyxFQUFFLE1BQU0sQ0FBQztRQUN0QyxLQUFLLEVBQUUsQ0FBQyxFQUFFLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRSxTQUFTLEVBQUUsS0FBSyxFQUFFLE1BQU0sQ0FBQztRQUNoRCxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUNyQixLQUFLLEVBQUUsQ0FBQyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsQ0FBQztRQUMvQixHQUFHLEVBQUUsQ0FBQyxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBQztRQUNyRCxHQUFHLEVBQUUsQ0FBQyxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksQ0FBQztRQUN6QyxXQUFXLEVBQUUsQ0FBQyxTQUFTLENBQUMsQ0FBQyxHQUFHLEVBQUUsRUFBRSxDQUFDLEVBQUUsU0FBUyxDQUFDLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUM7WUFDaEUsU0FBUyxDQUFDLENBQUMsR0FBRyxFQUFFLFNBQVMsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxLQUFLLENBQUMsRUFBRSxTQUFTLENBQUMsQ0FBQyxHQUFHLEVBQUUsTUFBTSxDQUFDLENBQUM7UUFDMUYsb0JBQW9CLEVBQUUsQ0FBQyxFQUFFLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRSxTQUFTLEVBQUUsS0FBSyxFQUFFLE1BQU0sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxnQkFBZ0IsQ0FBQztRQUNyRixJQUFJLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxJQUFJLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQztLQUNoRSxDQUFDO0FBQ0osQ0FBQztBQUVELFNBQVMscUJBQXFCLENBQUMsRUFBRSxFQUFFLEdBQUc7SUFDcEMsSUFBSSxFQUFFLENBQUMsT0FBTyxFQUFFLENBQUM7UUFDZixNQUFNLFFBQVEsR0FBRyxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQzNCLE1BQU0sU0FBUyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUN6QixNQUFNLEtBQUssR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxTQUFTLEdBQUcsR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ2hFLE1BQU0sS0FBSyxHQUFHLENBQUMsR0FBRyxLQUFLLENBQUM7UUFDeEIsRUFBRSxDQUFDLEdBQUcsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDMUQsRUFBRSxDQUFDLEdBQUcsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLFFBQVEsR0FBRyxLQUFLLEVBQUUsUUFBUSxHQUFHLEtBQUssRUFBRSxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDNUYsQ0FBQztTQUFNLENBQUM7UUFDTixFQUFFLENBQUMsR0FBRyxHQUFHLEdBQUcsQ0FBQyxLQUFLLEVBQUUsQ0FBQztJQUN2QixDQUFDO0lBQ0QsT0FBTyxFQUFFLENBQUM7QUFDWixDQUFDO0FBRUQsU0FBUyxtQkFBbUIsQ0FBQyxFQUFFO0lBQzdCLE1BQU0sQ0FBQyxHQUFHLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUNoRSxNQUFNLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUM7SUFDckUsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO0lBQzdCLElBQUksRUFBRSxHQUFHLFdBQVc7UUFBRSxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsRUFBRTtZQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDO0lBQ25FLElBQUksRUFBRSxHQUFHLFdBQVc7UUFBRSxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsRUFBRTtZQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDO0lBQ25FLEVBQUUsQ0FBQyxJQUFJLEdBQUcsQ0FBQyxDQUFDO0lBQ1osRUFBRSxDQUFDLEdBQUcsR0FBRyxFQUFFLEdBQUcsV0FBVyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxHQUFHLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUN4RCxNQUFNLEdBQUcsR0FBRyxFQUFFLENBQUMsb0JBQW9CLENBQUM7SUFDcEMsTUFBTSxHQUFHLEdBQUcsQ0FBQyxDQUFDLEVBQUUsTUFBTSxFQUFFLEVBQUU7UUFDeEIsSUFBSSxHQUFHLEdBQUcsQ0FBQyxDQUFDO1FBQ1osTUFBTSxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsR0FBRyxNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUMxQyxLQUFLLElBQUksQ0FBQyxHQUFHLEVBQUUsRUFBRSxDQUFDLEdBQUcsRUFBRSxFQUFFLENBQUMsRUFBRTtZQUFFLElBQUksR0FBRyxDQUFDLENBQUMsQ0FBQyxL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QUFHLElBQUksR0FBRyxDQUFDLEdBQUcsQ0FBQyxHQUFHLElBQUksR0FBRyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQztJQUN4RCxDQUFDLENBQUMsQ0FBQztJQUNILE1BQU0sSUFBSSxHQUFHLE1BQU0sQ0FBQyxJQUFJLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQ2hDLE1BQU0sRUFBRSxHQUFHO1FBQ1QsRUFBRSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDN0UsRUFBRSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDN0UsRUFBRSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7S0FDOUUsQ0FBQztJQUNGLE1BQU0sSUFBSSxHQUFHLEVBQUUsQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDdkYsTUFBTSxDQUFDLEdBQUcsVUFBVSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsVUFBVSxFQUFFLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUNuRSxNQUFNLEVBQUUsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLFVBQVUsRUFBRSxHQUFHLENBQUMsQ0FBQztJQUNyQyxNQUFNLE1BQU0sR0FBRyxJQUFJLEdBQUcsTUFBTSxDQUFDO0lBQzdCLE1BQU0sUUFBUSxHQUFHLEVBQUUsR0FBRyxDQUFDLEdBQUcsR0FBRyxNQUFNLEdBQUcsRUFBRSxDQUFDLENBQUM7SUFDMUMsTUFBTSxLQUFLLEdBQUcsUUFBUSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTSxFQUFFLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLE1BQU0sQ0FBQyxDQUFDLENBQUM7SUFDMUUsTUFBTSxHQUFHLEdBQUcsSUFBSSxHQUFHLEtBQUssQ0FBQyxDQUFDLGVBQWU7SUFFekMsTUFBTSxFQUFFLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEtBQUssR0FBRyxLQUFLLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxHQUFHLENBQUMsSUFBSSxHQUFHLEdBQUcsQ0FBQyxDQUFDO1FBQ2hFLENBQUMsR0FBRyxHQUFHLE1BQU0sR0FBRyxVQUFVLENBQUMsQ0FBQztJQUN2QyxNQUFNLFVBQVUsR0FBRyxHQUFHLEdBQUcsRUFBRSxDQUFDO0lBRTVCLE1BQU0sSUFBSSxHQUFHLEtBQUssR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsQ0FBQyxHQUFHLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQ3BFLE1BQU0sR0FBRyxHQUFHLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUMvRCxNQUFNLEdBQUcsR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxJQUFJLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQ3pELE1BQU0sVUFBVSxHQUFHO1FBQ2pCLElBQUksQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQztZQUNyRCxJQUFJLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDckQsSUFBSSxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDO0tBQ3RELENBQUM7SUFDRixNQUFNLFFBQVEsR0FBRyxJQUFJLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsVUFBVSxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsR0FBRyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLFdBQVc7SUFDdEYsTUFBTSxFQUFFLEdBQUcsUUFBUSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsVUFBVSxHQUFHLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsU0FBUztJQUU5RCw0REFBNEQ7SUFDNUQsTUFBTSxDQUFDLEdBQUcsT0FBTyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsVUFBVSxFQUFFLElBQUksQ0FBQyxDQUFDO0lBQy9DLE1BQU0sQ0FBQyxHQUFHLElBQUksR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsVUFBVSxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUM7SUFDL0QsTUFBTSxDQUFDLEdBQUcsS0FBSyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLEdBQUcsQ0FBQyxVQUFVLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQztJQUN4RCxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksR0FBRyxNQUFNLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFFckMsTUFBTSxNQUFNLEdBQUcsSUFBSSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUMzRCxJQUFJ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RUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEdBQUcsRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEdBQUcsRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsSUFBSSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEdBQUcsRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEdBQUcsRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEdBQUcsRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEdBQUcsRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEdBQUcsRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLElBQUksRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLElBQUksRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLElBQUksRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLElBQUksRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLElBQUksRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsR0FBRyxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLElBQUksRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsR0FBRyxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLElBQUksRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsR0FBRyxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLElBQUksRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsR0FBRyxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLElBQUksRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsR0FBRyxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLEtBQUssQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxLQUFLLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLENBQUMsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLE9BQU8sRUFBRSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxjQUFjLEVBQUUsSUFBSSxFQUFFLFFBQVEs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LENBQUMsSUFBSSxFQUFFLENBQUMsUUFBUSxFQUFFLENBQUM7d0JBQzVCLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxRQUF3Qjt3QkFDcEMsSUFBSSxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsSUFBSSxLQUFLLE9BQU87NEJBQUUsU0FBUTt3QkFDdEMsTUFBTSxHQUFHLEdBQUcsU0FBUyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQzdDLGFBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQyxFQUFFLEdBQUcsR0FBRyxDQUFDLEVBQUksQ0FBQzs0QkFDMUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLEdBQUcsSUFBSSxDQUFDLEVBQUUsR0FBRyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLEVBQUUsR0FBRyxHQUFHLENBQUMsR0FBRyxhQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsRUFBRSxHQUFHLEdBQUcsQ0FBQyxFQUFJLENBQUMsRUFBQyxDQUFDO3dCQUM5RyxJQUFJLEdBQUcsSUFBSSxRQUFRLEVBQUUsQ0FBQzs0QkFDcEIsTUFBTSxNQUFNLEdBQUcsQ0FBQyxFQUFFLENBQUMsV0FBVyxJQUFJLEVBQUUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQVMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDOzRCQUNyRyxHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsSUFBSSxFQUFFLEdBQUcsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxFQUFFLENBQUMsU0FBUyxDQUFDLElBQUksT0FBTyxHQUFHLE1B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MEVBQUssS0FBSyxFQUFFLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxVQUFVLEVBQUUsUUFBUSxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsUUFBUSxFQUFFLE1BQU0sRUFBRSxhQUM5RSwyRUFBTSxLQUFLLEVBQUUsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLFVBQVUsRUFBRSxRQUFRLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRSxhQUM1RCx5RUFBSyxLQUFLLEVBQUMsSUFBSSxFQUFDLE1BQU0sRUFBQyxHQUFHLFlBQUMsMEVBQU0sRUFBRSxFQUFDLEdBQUcsRUFBQyxFQUFFLEVBQUMsR0FBRyxFQUFDLEVBQUUsRUFBQyxJQUFJLEVBQUMsRUFBRSxFQUFDLEdBQUcsRUFBQyxNQUFNLEVBQUMsU0FBUyxFQUFDLFdBQVcsRUFBQyxHQUFHLEdBQUcsR0FBTSx5QkFFbEcsRUFDUCwyRUFBTSxLQUFLLEVBQUUsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLFVBQVUsRUFBRSxRQUFRLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRSxhQUM1RCx5RUFBSyxLQUFLLEVBQUMsSUFBSSxFQUFDLE1BQU0sRUFBQyxHQUFHLFlBQUMsMEVBQU0sRUFBRSxFQUFDLEdBQUcsRUFBQyxFQUFFLEVBQUMsR0FBRyxFQUFDLEVBQUUsRUFBQyxJQUFJLEVBQUMsRUFBRSxFQUFDLEdBQUcsRUFBQyxNQUFNLEVBQUMsU0FBUyxFQUFDLFdBQVcsRUFBQyxLQUFLLEVBQUMsZUFBZSxFQUFDLEtBQUssR0FBRyxHQUFNLGlCQUN4SCw2Q0FBSyxDQUFDLEdBQUcsU0FDWCxFQUNQLDJFQUFNLEtBQUssRUFBRSxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsVUFBVSxFQUFFLFFBQVEsRUFBRSxHQUFHLEVBQUUsQ0FBQyxFQUFFLGFBQzVELHlFQUFLLEtBQUssRUFBQyxJQUFJLEVBQUMsTUFBTSxFQUFDLEdBQUcsWUFBQywwRUFBTSxFQUFFLEVBQUMsR0FBRyxFQUFDLEVBQUUsRUFBQyxHQUFHLEVBQUMsRUFBRSxFQUFDLElBQUksRUFBQyxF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Q3JPLENBQUMsQ0FBQywwRUFBTSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLEVBQUUsS0FBSyxFQUFFLHVEQUF1RCxDQUFDLENBQUMsT0FBTyxHQUFHLHlCQUFpQixHQUM1SCxFQUNMLHdFQUFJLEtBQUssRUFBRSxFQUFFLE9BQU8sRUFBRSxTQUFTLEVBQUUsVUFBVSxFQUFFLFFBQVEsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLFlBQ25FLEVBQUUsSUFBSSxFQUFFLENBQUMsTUFBTSxLQUFLLElBQUksQ0FBQyxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUMsTUFBTSxLQUFLLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FDaEQsRUFDTCx3RUFBSSxLQUFLLEVBQUUsRUFBRSxPQUFPLEVBQUUsU0FBUyxFQUFFLFlBQUcsQ0FBQyxDQUFDLElBQUksR0FBTSxFQUNoRCx3RUFBSSxLQUFLLEVBQUUsRUFBRSxPQUFPLEVBQUUsU0FBUyxFQUFFLFlBQUcsQ0FBQyxDQUFDLE9BQU8sR0FBTSxLQVY1QyxDQUFDLENBV0wsQ0FDTjt3QkFDSCxDQUFDLENBQUMsR0FDSSxJQUNGLENBQ1QsRUFDQSxNQUFNLElBQUksTUFBTSxDQUFDLE1BQU0sS0FBSyxDQUFDLElBQUksMEVBQUssS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSw2Q0FBK0IsV0FBSyxDQUFDLE1BQU0sQ0FBQyxXQUFXLG1DQUFJLEVBQUUsWUFBVyxJQUNuSSxDQUNQO0FBQ0gsQ0FBQztBQUVELGlFQUFlLE1BQU07QUFFYixTQUFTLDJCQUEyQixDQUFDLEdBQUcsSUFBSSxxQkFBdUIsR0FBRyxHQUFHLEVBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9maXJlLWNvbmUvc3JjL2ZpcmUtY29uZS50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvZmlyZS1jb25lL3NyYy9maXJlLWVuZ2luZS50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvZmlyZS1jb25lL3NyYy9mdWVsLW1vZGVscy50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvR3JhcGhpY1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiZXNyaS9nZW9tZXRyeS9Qb2ludFwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiZXNyaS9nZW9tZXRyeS9Qb2x5Z29uXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2xheWVycy9GZWF0dXJlTGF5ZXJcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvbGF5ZXJzL0dyYXBoaWNzTGF5ZXJcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtYXJjZ2lzXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZS9lbW90aW9uXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9maXJlLWNvbmUvc3JjL3J1bnRpbWUvd2lkZ2V0LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAdHMtbm9jaGVja1xuLyoqXG4gKiBmaXJlLWNvbmUuanMg4oCUIEZpcmUgdGhyZWF0IGNvbmU6IHJheS1tYXJjaGVkIGlzb2Nocm9uZXMgKyBhc3NldCBFVEFzXG4gKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAqXG4gKiBTYW1lIGFyY2hpdGVjdHVyZSBhcyB0aGUgV1JJIHNwaWxsLXRyYWplY3RvcnkgZW5naW5lOlxuICogICBmZXRjaEZpcmVEYXRhKGxhdCwgbG9uLCBvcHRzKSAg4oCUIEFMTCBuZXR3b3JrIEkvTzogTEFOREZJUkUgZnVlbHMvc2xvcGUvYXNwZWN0XG4gKiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNhbXBsZWQgYWxvbmcgZXZlcnkgcmF5IChiYXRjaGVkIG11bHRpcG9pbnRcbiAqICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0U2FtcGxlcyksIE5XUyB3aW5kIGF0IHRoZSBvcmlnaW4uXG4gKiAgIGNvbXB1dGVDb25lKGRhdGEsIG9wdHMpICAgICAgICDigJQgcHVyZSBtYXRoOiBSb3RoZXJtZWwgZGlyZWN0aW9uYWwgc3ByZWFkIHBlclxuICogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGVwIChmaXJlLWVuZ2luZS5qcywgZ29sZGVuLXRlc3RlZCB2c1xuICogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBweXJldGVjaG5pY3MpLCBjdW11bGF0aXZlIHRpbWUgcGVyIHJheSxcbiAqICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNvY2hyb25lIHJpbmdzLCBhc3NldCBFVEFzLCBwcm92ZW5hbmNlLlxuICpcbiAqIFBMQU5OSU5HLUxFVkVMOiBzdXJmYWNlIHNwcmVhZCBvbmx5IOKAlCBubyBzcG90dGluZywgbm8gY3Jvd25pbmcsIG5vIHN1cHByZXNzaW9uLlxuICogTm9uYnVybmFibGUgZnVlbHMgKE5CIDkxLTk5KSBzdG9wIHJheXMgKHJvYWRzL3dhdGVyL3VyYmFuIGFjdCBhcyBiYXJyaWVycyxcbiAqIHdoaWNoIHJlYWwgZmlyZXMgc29tZXRpbWVzIGp1bXApLiBPdXRwdXRzIGFyZSBiYW5kcyBmb3IgZGVwbG95bWVudCBkZWNpc2lvbnMuXG4gKi9cbmltcG9ydCB7XG4gIG1vaXN0dXJpemUsIHN1cmZhY2VGaXJlTWluLCBzdXJmYWNlRmlyZUJlaGF2aW9yTWF4LCBzcHJlYWRSYXRlSW5EaXJlY3Rpb24sXG4gIHdpbmRBZGp1c3RtZW50RmFjdG9yLCBpc0J1cm5hYmxlLCBFTkdJTkVfVkVSU0lPTixcbn0gZnJvbSBcIi4vZmlyZS1lbmdpbmVcIjtcblxuZXhwb3J0IGNvbnN0IENPTkVfVkVSU0lPTiA9IFwiMC40LjBcIjtcblxuLyoqXG4gKiBDYWxpYnJhdGlvbiBwcmVzZXRzIGZyb20gYWNjdW11bGF0ZWQgdmFsaWRhdGlvbiBzY29yZXNcbiAqIChWQUxJREFUSU9OLm1kIGNhc2VzIDHigJMzICsgd2lsZGZpcmUtd2F0Y2hlci92YWxpZGF0aW9uLXNjb3Jlcy5qc29ubCk6XG4gKiAgLSBsaWtlbHk6ICBiYXJyaWVyLXJlc3BlY3RpbmcsIHN1c3RhaW5lZCB3aW5kLiAwLjkyw5cgb24gYW4gdW5jb250YWluZWRcbiAqICAgIG9yZGluYXJ5IGdyYXNzIGZpcmUgKFRyYXZpbiksIDEuMzbDlyBvbiBhIGRheS0xLXN1cHByZXNzZWQgb25lXG4gKiAgICAoSGlnaCBMb25lc29tZSkg4oCUIG92ZXItcHJlZGljdGlvbiBvbiBzdXBwcmVzc2VkIGZpcmVzIGlzIGJ5IGRlc2lnbi5cbiAqICAtIG1heDogICAgIGVudmVsb3BlIG1vZGUgKyBndXN0cy4gMC42OcOXIG9uIFNtb2tlaG91c2UgQ3JlZWsuXG4gKiAgLSBleHRyZW1lOiBtYXggw5cgc3ByZWFkQWRqdXN0bWVudCAxLjUg4oCUIGNvdmVycyB0aGUgcGx1bWUvc3BvdHRpbmdcbiAqICAgIHJlc2lkdWFsICjiiYgxLjDDlyBvbiBTbW9rZWhvdXNlLCB0aGUgbWVnYWZpcmUgcmVnaW1lKS5cbiAqICAtIHN1cHByZXNzZWRDbG9zdXJlTXBoOiBvYnNlcnZlZCBjbG9zdXJlIHRvd2FyZCBhc3NldHMgYW1vbmcgZmlyZXMgdGhhdFxuICogICAgRElEIGFkdmFuY2UsIDIwMjYtMDctMDggd2F0Y2hlciBzbmFwc2hvdCBzY29yZWQgMjAyNi0wOC0wOCAobj01NSByYXRlXG4gKiAgICBwYWlyczsgZW52ZWxvcGVzIG92ZXItcHJlZGljdGVkIHN1cHByZXNzZWQgZmlyZXMgbWVkaWFuIDMyw5csIG1pbiA1LjTDlykuXG4gKiAgICBVSSBjb250ZXh0IC8gZXhwZWN0ZWQgYmFuZCDigJQgbmV2ZXIgdXNlZCB0byBzaHJpbmsgdGhlIGFsZXJ0aW5nIGVudmVsb3BlLlxuICovXG4vKipcbiAqIEVYQ0VFREFOQ0UgQkFORFMsIGZpdHRlZCAyMDI2LTA5LTA5IGZyb20gbWVhc3VyZWQgYWN0dWFsL3ByZWRpY3RlZCBvdmVyIDQyXG4gKiBjbGVhbiBncm93ZXIgZmlyZS1kYXlzIChyZXBsYXkubWpzIC0tZml0LWJhbmRzLCBjYWxpYnJhdGlvbi9iYW5kcy5qc29uKS5cbiAqXG4gKiBUaGVzZSBhcmUgbXVsdGlwbGllcnMgb24gdGhlIExJS0VMWSBwcmVkaWN0ZWQgRElTVEFOQ0UsIHdoaWNoIGlzIHRoZSBxdWFudGl0eVxuICogdGhhdCB3YXMgbWVhc3VyZWQg4oCUIG5vdCBvbiBzcHJlYWRBZGp1c3RtZW50LCB3aG9zZSBlZmZlY3Qgb24gZmluYWwgZGlzdGFuY2UgaXNcbiAqIG5vbi1saW5lYXIgKGl0IHNjYWxlcyBST1MsIHdoaWNoIGNoYW5nZXMgdGltZS10by1jcm9zcyBhbmQgaW50ZXJhY3RzIHdpdGggdGhlXG4gKiBzZWN0b3IgYW5kIGFjdGl2aXR5IGdhdGVzKS4gQmFuZHMgdXNlZCB0byBiZSBhc3NlcnRlZCByYXRoZXIgdGhhbiBtZWFzdXJlZDpcbiAqIGBleHRyZW1lYCB3YXMgYSBoYW5kLXNldCAxLjV4LCB3aGlsZSB0aGUgcmVhbCBwOTkgb2YgYWN0dWFsL3ByZWRpY3RlZCBpcyA5LjJ4LlxuICpcbiAqIGxpa2VseSBpcyB0aGUgcDUwIEJFU1QgRVNUSU1BVEUsIG5vdCBhIHNhZmV0eSBiYW5kIOKAlCBpdCBpcyBleGNlZWRlZCBhYm91dFxuICogaGFsZiB0aGUgdGltZSBieSBkZXNpZ24uIFVzZSBgbWF4YCBvciBgZXh0cmVtZWAgZm9yIGFueXRoaW5nIHRoYXQgaGFzIHRvXG4gKiBicmFja2V0IHRoZSBvdXRjb21lLlxuICovXG5leHBvcnQgY29uc3QgQkFORFMgPSB7XG4gIGZpdHRlZDogXCIyMDI2LTA5LTA5XCIsIG5fZ3Jvd2VyX2RheXM6IDQyLFxuICBsaWtlbHk6IDEuMCwgICAgIC8vIHA1MCBiZXN0IGVzdGltYXRlIOKAlCBtZWFzdXJlZCBjb3ZlcmFnZSA1NyVcbiAgbWF4OiAzLjUzLCAgICAgICAvLyBwOTAg4oCUIG1lYXN1cmVkIGNvdmVyYWdlIDg4JVxuICBleHRyZW1lOiA5LjIxLCAgIC8vIHA5OSDigJQgbWVhc3VyZWQgY292ZXJhZ2UgOTglXG4gIGNvdmVyYWdlX3BjdDogeyBsaWtlbHk6IDU3LCBtYXg6IDg4LCBleHRyZW1lOiA5OCB9LFxufTtcblxuZXhwb3J0IGNvbnN0IENBTElCUkFUSU9OID0ge1xuICBsaWtlbHk6ICB7IGlnbm9yZUJhcnJpZXJzOiBmYWxzZSwgdXNlR3VzdHM6IGZhbHNlLCBzcHJlYWRBZGp1c3RtZW50OiAxLjAgfSxcbiAgbWF4OiAgICAgeyBpZ25vcmVCYXJyaWVyczogdHJ1ZSwgIHVzZUd1c3RzOiB0cnVlLCAgc3ByZWFkQWRqdXN0bWVudDogMS4wIH0sXG4gIGV4dHJlbWU6IHsgaWdub3JlQmFycmllcnM6IHRydWUsICB1c2VHdXN0czogdHJ1ZSwgIHNwcmVhZEFkanVzdG1lbnQ6IDEuNSB9LFxuICBzdXBwcmVzc2VkQ2xvc3VyZU1waDogeyBtZWRpYW46IDAuMDI2LCBwOTU6IDAuMDgsIG1heDogMC4wODYsIG46IDU1LCBzY29yZWQ6IFwiMjAyNi0wOC0wOFwiIH0sXG59O1xuXG5jb25zdCBMQU5ERklSRSA9IHtcbiAgZnVlbDogXCJodHRwczovL2xmcHMudXNncy5nb3YvYXJjZ2lzL3Jlc3Qvc2VydmljZXMvTGFuZGZpcmVfTEYyMDI0L0xGMjAyNF9GQkZNNDBfQ09OVVMvSW1hZ2VTZXJ2ZXIvZ2V0U2FtcGxlc1wiLFxuICBzbG9wZURlZzogXCJodHRwczovL2xmcHMudXNncy5nb3YvYXJjZ2lzL3Jlc3Qvc2VydmljZXMvTGFuZGZpcmVfVG9wby9MRjIwMjBfU2xwRF9DT05VUy9JbWFnZVNlcnZlci9nZXRTYW1wbGVzXCIsXG4gIGFzcGVjdDogXCJodHRwczovL2xmcHMudXNncy5nb3YvYXJjZ2lzL3Jlc3Qvc2VydmljZXMvTGFuZGZpcmVfVG9wby9MRjIwMjBfQXNwX0NPTlVTL0ltYWdlU2VydmVyL2dldFNhbXBsZXNcIixcbn07XG5jb25zdCBOV1NfVUEgPSB7IFwiVXNlci1BZ2VudFwiOiBcIldSSS1GaXJlLUNvbmUvMC4xIChjb2R5QHdoaXRld2F0ZXJyZXNjdWUuY29tKVwiIH07XG5cbi8vIFZJSVJTIHRoZXJtYWwgaG90c3BvdHMg4oCUIHRoZSBvYnNlcnZlZCBcImlzIHRoaXMgZmlyZSBhY3R1YWxseSBidXJuaW5nLCBhbmRcbi8vIHdoZXJlXCIgc2lnbmFsLiBQdWJsaWMsIG5vIHRva2VuLiBSZXRhaW5zIH4xODEgaCwgc28gaXQgY2FuIG9ubHkgZXZlciBhbnN3ZXJcbi8vIGFib3V0IHRoZSByZWNlbnQgcGFzdCwgd2hpY2ggaXMgZXhhY3RseSB3aGF0IGEgKzI0IGggcHJlZGljdGlvbiBuZWVkcy5cbmNvbnN0IFZJSVJTX1FVRVJZID0gXCJodHRwczovL3NlcnZpY2VzOS5hcmNnaXMuY29tL1JIVlBLS2lGVE9OS3R4cTMvYXJjZ2lzL3Jlc3Qvc2VydmljZXMvXCIgK1xuICBcIlNhdGVsbGl0ZV9WSUlSU19UaGVybWFsX0hvdHNwb3RzX2FuZF9GaXJlX0FjdGl2aXR5L0ZlYXR1cmVTZXJ2ZXIvMC9xdWVyeVwiO1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9DT05FX0NPTkZJRyA9IHtcbiAgYmVhcmluZ3M6IDI0LCAgICAgICAgICAgICAvLyByYXlzIGV2ZXJ5IDE1IGRlZ3JlZXNcbiAgc3RlcE06IDUwMCwgICAgICAgICAgICAgICAvLyBzYW1wbGUgc3BhY2luZyBhbG9uZyBlYWNoIHJheVxuICBtYXhSYWRpdXNLbTogMzAsICAgICAgICAgIC8vIHNhbXBsaW5nIGV4dGVudCAoc3VyZmFjZSBmaXJlcyByYXJlbHkgYXZlcmFnZSA+IDEuMjUga20vaClcbiAgbWF4SG91cnM6IDI0LFxuICBpc29jaHJvbmVIb3VyczogWzEsIDMsIDYsIDEyLCAyNF0sXG4gIC8vIGZpeGVkIGRyeS1zZWFzb24gbW9pc3R1cmUgc2NlbmFyaW8gKGRlYWQgNi83LzglLCBsaXZlIGhlcmIgNjAlLCB3b29keSA5MCUpXG4gIG1vaXN0dXJlOiBbMC4wNiwgMC4wNywgMC4wOCwgMC4wLCAwLjYwLCAwLjkwXSxcbiAgbWluUm9zTW1pbjogMC4wNSwgICAgICAgICAvLyBiZWxvdyB+MyBtL2ggdHJlYXQgYXMgc3RhbGxlZCAoYmFycmllcilcbiAgLy8gMC4zLjA6IGludGVncmF0ZSB0aGUgbWFyY2ggaW4gVElNRSwgbm90IGRpc3RhbmNlLiBEaXN0YW5jZS1zdGVwcGluZyB3aXRoIGFcbiAgLy8gdmFyeWluZyB3aW5kIGlzIHdyb25nIOKAlCBhIHJheSBiYWNraW5nIGF0IGhvdXIgMCB0YWtlcyBvbmUgZW5vcm1vdXMgc3RlcCBhbmRcbiAgLy8gbmV2ZXIgc2VlcyB0aGUgYWZ0ZXJub29uIHNoaWZ0LiBUaW1lLXN0ZXBwaW5nIHNhbXBsZXMgZXZlcnkgaG91ciB0aGUgZmlyZVxuICAvLyBhY3R1YWxseSBidXJucyB0aHJvdWdoLlxuICB0aW1lU3RlcE1pbjogMTUsXG4gIHVzZVdpbmRTZXJpZXM6IHRydWUsICAgICAgLy8gdXNlIHdpbmQuc2VyaWVzIGhvdXIgYnkgaG91cjsgZmFsc2UgPSBwcmUtMC4zLjAgc2luZ2xlIHZlY3RvclxuICAvLyBBIHNlY3RvciBvbmx5IGNvdW50cyBhcyBtYWtpbmcgYSBydW4gd2hlbiBpdHMgcmF0ZSBpcyBhIHJlYWwgZnJhY3Rpb24gb2ZcbiAgLy8gdGhlIGhlYWQgcmF0ZS4gQmFja2luZyBST1MgaXMgfjEvMTUgb2YgaGVhZCwgYnV0IDEvMTUgb2YgYSBmYXN0IGhlYWQgcmF0ZVxuICAvLyBpcyBzdGlsbCAxLTIga20vZGF5LCB3aGljaCBpcyB3aHkgdGhlIDYxLWRheSBhdWRpdCBmb3VuZCB0aGUgY29uZSBsaWdodGluZ1xuICAvLyB+ODAlIG9mIHRoZSBwZXJpbWV0ZXIgd2hlbiBvbmx5IH4xOSUgYWN0dWFsbHkgcmFuIChzZWN0b3IgcHJlY2lzaW9uIDAuMjIpLlxuICAvLyBTdWItdGhyZXNob2xkIHNsaWNlcyBhZHZhbmNlIG5vdGhpbmcgYnV0IGRvIE5PVCBraWxsIHRoZSByYXkg4oCUIGlmIHRoZSB3aW5kXG4gIC8vIHN3aW5ncyB0aGF0IHNlY3RvciB0byB0aGUgaGVhZCBsYXRlciBpbiB0aGUgZGF5IGl0IHN0aWxsIGdldHMgaXRzIHJ1bi5cbiAgLy8gQ0FMSUJSQVRFRCAyMDI2LTA5LTA5IGJ5IHJlcGxheS5tanMgMkQgc3dlZXAgb3ZlciA0NCBjbGVhbiBmaXJlLWRheXNcbiAgLy8gKDMxIGdyb3dlcnMpLiAwLjYgcHV0cyB0aGUgTElLRUxZIGJhbmQgYXQgcmF0aW8gbWVkaWFuIDAuOTUg4oCUIGVzc2VudGlhbGx5XG4gIC8vIHVuYmlhc2VkIOKAlCB3aXRoIG1lZGlhbiBhYnMgZXJyb3IgMS4xMSBrbS4gMC43NSBsb3dlcnMgZXJyb3IgZnVydGhlciAoMC45NilcbiAgLy8gYnV0IHN3aW5ncyB0aGUgbWVkaWFuIHRvIDAuNzQsIGkuZS4gYSAyNiUgdW5kZXItYmlhcywgd2hpY2ggaXMgdGhlIHdyb25nXG4gIC8vIGRpcmVjdGlvbiBmb3IgYW55dGhpbmcgZmVlZGluZyBhc3NldCB3YXJuaW5ncy5cbiAgbWluUm9zRnJhY3Rpb246IDAuNixcbiAgLy8gRElVUk5BTCBCVVJOSU5HIFBFUklPRCAoMC4zLjApLiBEZWFkIGZpbmUtZnVlbCBtb2lzdHVyZSBzd2luZ3MgaGFyZCBvdmVyIGFcbiAgLy8gZGF5IOKAlCBhIGZldyBwZXJjZW50IGluIHRoZSBhZnRlcm5vb24sIHJlY292ZXJpbmcgb3Zlcm5pZ2h0IGFzIFJIIGNsaW1icyDigJRcbiAgLy8gYW5kIFJvdGhlcm1lbCBpcyB2ZXJ5IHNlbnNpdGl2ZSB0byBpdCwgc2h1dHRpbmcgc3ByZWFkIG9mZiBlbnRpcmVseSBhYm92ZVxuICAvLyB0aGUgbW9pc3R1cmUgb2YgZXh0aW5jdGlvbi4gTWFyY2hpbmcgYWxsIDI0IGggYXQgdGhlIGFmdGVybm9vbiBzY2VuYXJpb1xuICAvLyB0aGVyZWZvcmUgb3Zlci1wcmVkaWN0cyBkaXN0YW5jZSBBTkQgbGV0cyBldmVyeSBzZWN0b3IgY3JlZXAsIHdoaWNoIGlzIHdoeVxuICAvLyB0aGUgcGVyaW1ldGVyIGxpdCB1cCB+ODYlIHVuZGVyIGEgcm90YXRpbmcgd2luZC5cbiAgLy8gYG1vaXN0dXJlYCBpcyB0cmVhdGVkIGFzIHRoZSBBRlRFUk5PT04gKGRyaWVzdCkgc2NlbmFyaW87IGRlYWQgY2xhc3NlcyBhcmVcbiAgLy8gbXVsdGlwbGllZCBieSBhIGN1cnZlIHBlYWtpbmcgYXQgMDQ6MDAgbG9jYWwgc29sYXIgdGltZSBhbmQgYm90dG9taW5nIGF0XG4gIC8vIDE2OjAwICh0aGUgbWlkZGxlIG9mIHRoZSAxMy0xNyBidXJuaW5nIHBlcmlvZCkuIE5lZWRzIHV0Y0hvdXIgb24gdGhlIHdpbmRcbiAgLy8gc2VyaWVzIHRvIGtub3cgbG9jYWwgdGltZSDigJQgd2l0aG91dCBpdCB0aGUgd2VpZ2h0aW5nIGlzIHNraXBwZWQsIG5vdCBndWVzc2VkLlxuICAvLyBGYWN0b3IgQ0FMSUJSQVRFRCAyMDI2LTA5LTA5IGFsb25nc2lkZSBtaW5Sb3NGcmFjdGlvbjogNC4wIGdhdmUgcmF0aW9cbiAgLy8gbWVkaWFuIDAuOTUgYW5kIGN1dCBtZWRpYW4gYWJzIGVycm9yIDIuMTAgLT4gMS4xMSBrbS5cbiAgZGl1cm5hbE1vaXN0dXJlOiB0cnVlLFxuICBkaXVybmFsTW9pc3R1cmVGYWN0b3I6IDQuMCwgLy8gb3Zlcm5pZ2h0IGRlYWQtZnVlbCBtb2lzdHVyZSBtdWx0aXBsaWVyICgxLWggZnVlbHMgcmVhbGx5IGRvIHJ1biB+NCUgLT4gfjIwJSlcbiAgZGl1cm5hbE1vaXN0dXJlQ2FwOiAwLjYwLCAgIC8vIG5ldmVyIGRyaXZlIGRlYWQgbW9pc3R1cmUgcGFzdCB0aGlzXG4gIC8vIEFDVElWSVRZIEdBVEUgKDAuNC4wKSDigJQgdGhlIG9ic2VydmVkIGFuc3dlciB0byBcImlzIHRoaXMgZmlyZSBidXJuaW5nLCBhbmRcbiAgLy8gd2hlcmVcIi4gVGhlIGF1ZGl0J3MgbGFyZ2VzdCBzaW5nbGUgZXJyb3Igc291cmNlIHdhcyBwcmVkaWN0aW5nIGtpbG9tZXRyZXMgb2ZcbiAgLy8gc3ByZWFkIG9uIGZpcmVzIHRoYXQgbmV2ZXIgbW92ZWQ6IDY0JSBvZiBhbGwgZmlyZS1kYXlzIGhhZCB6ZXJvIGdyb3d0aCBhbmRcbiAgLy8gdGhlIGNvbmUgc3RpbGwgZHJldyBhIG1lZGlhbiAzLjUga20gb24gdGhlbS4gQ29udGFpbm1lbnQgZGlzY291bnRpbmcgb25seVxuICAvLyBzY2FsZWQgdGhhdDsgaXQgbmV2ZXIgZ2F0ZWQgaXQuXG4gIC8vIEV2aWRlbmNlICgyMDI2LTA5LTA5LCB0aGUgMTIgY29ycHVzIGZpcmVzIGluc2lkZSB0aGUgVklJUlMgcmV0ZW50aW9uXG4gIC8vIHdpbmRvdyk6IGFsbCA0IGZpcmVzIHdpdGggcmVjZW50IGhvdHNwb3RzIHNob3dlZCBtYXBwZWQgY2hhbmdlLCBhbGwgOCB3aXRoXG4gIC8vIHplcm8gaG90c3BvdHMgc2hvd2VkIG5vbmUg4oCUIDEyLzEyIGF0IHRoZSBGSVJFIGxldmVsLiBQZXItU0VFRCB3ZWlnaHRpbmcgaXNcbiAgLy8gbm90IHlldCB2YWxpZGF0ZWQgKHRoZSBsaXZlIGxheWVyIHJldGFpbnMgb25seSB+MTgxIGgsIHNvIHRoZSBjb3JwdXMgY2Fubm90XG4gIC8vIGJhY2t0ZXN0IGl0KSwgc28gYSBjb2xkIHNlZWQgaXMgZGFtcGVkIHdoaWxlIGEgY29sZCBGSVJFIGlzIGdhdGVkIG91dHJpZ2h0LlxuICB1c2VBY3Rpdml0eTogdHJ1ZSxcbiAgLy8gNDggaCwgbm90IDI0OiBWSUlSUyBnaXZlcyB+NCBvdmVycGFzc2VzIGEgZGF5IGJ1dCBjbG91ZCBjb3ZlciBjYW4gaGlkZSBhblxuICAvLyBhY3RpdmUgZmlyZSBmb3IgYSBmdWxsIGRheSwgYW5kIHRoZSBmYWxzZS1uZWdhdGl2ZSBoZXJlIChwcmVkaWN0aW5nIG5vXG4gIC8vIHNwcmVhZCBvbiBhIHNwcmVhZGluZyBmaXJlKSBpcyB0aGUgZGFuZ2Vyb3VzIGRpcmVjdGlvbi5cbiAgYWN0aXZpdHlIb3VyczogNDgsXG4gIGFjdGl2aXR5UmFkaXVzS206IDMsICAgICAgICAgIC8vIGhlYXQgdGhpcyBjbG9zZSB0byBhIHNlZWQgY291bnRzIGFzIHRoYXQgc2VjdG9yIGJ1cm5pbmdcbiAgYWN0aXZpdHlDb2xkU2VlZEZhY3RvcjogMC4yNSwgLy8gUk9TIG11bHRpcGxpZXIgZm9yIGEgc2VlZCB3aXRoIG5vIG5lYXJieSBoZWF0XG4gIGFjdGl2aXR5UmVxdWlyZUhlYXQ6IHRydWUsICAgIC8vIGEgZmlyZSB3aXRoIG5vIGhlYXQgYW55d2hlcmUgcHJlZGljdHMgbm8gYWR2YW5jZVxuICAvLyAuLi5idXQgT05MWSBmb3IgZmlyZXMgdGhhdCBhbHNvIGxvb2sgbWFuYWdlZC4gVGhlIGdhdGUgZXhpc3RzIHRvIGtpbGxcbiAgLy8gcGhhbnRvbSBjb25lcyBvbiBjb250YWluZWQsIGRlYWQgZmlyZXM7IGl0IG11c3QgbmV2ZXIgc2lsZW5jZSBhIHlvdW5nXG4gIC8vIHVuY29udGFpbmVkIGZpcmUgdGhhdCBzYXRlbGxpdGVzIHNpbXBseSBoYXZlIG5vdCBpbWFnZWQgeWV0IOKAlCBhIG5ldyBzdGFydFxuICAvLyBhdCAxMDowMCB3aXRoIG5vIG92ZXJwYXNzIGlzIGV4YWN0bHkgdGhlIGZpcmUgdGhlIEJOU0YgcHJvZHVjdCBleGlzdHMgZm9yLFxuICAvLyBhbmQgdGhhdCBmYWxzZSBuZWdhdGl2ZSBpcyB0aGUgZGFuZ2Vyb3VzIGRpcmVjdGlvbi4gVW5rbm93biBjb250YWlubWVudCBpc1xuICAvLyB0cmVhdGVkIGFzIHVuY29udGFpbmVkLCBzbyBhIGZyZXNoIGluY2lkZW50IGlzIG5ldmVyIGdhdGVkLlxuICBhY3Rpdml0eUdhdGVNaW5Db250YWlubWVudDogNzAsXG4gIGNvbnRhaW5lZFBjdDogbnVsbCwgICAgICAgICAgIC8vIGNhbGxlciBzdXBwbGllczsgZHJpdmVzIHRoZSBydWxlIGFib3ZlXG4gIGFjdGl2aXR5QXNPZjogbnVsbCwgICAgICAgICAgIC8vIGVwb2NoIG1zOiBhc2sgd2hhdCBoZWF0IHdhcyB2aXNpYmxlIHRoZW4gKGJhY2t0ZXN0cylcbiAgd2luZE92ZXJyaWRlOiBudWxsLCAgICAgICAvLyB7bXBoLCBmcm9tRGVnLCBndXN0TXBoPywgc2VyaWVzP30g4oCUIGRldGVybWluaXN0aWMgdGVzdHMgLyB3aGF0LWlmc1xuICBhc3NldHM6IFtdLCAgICAgICAgICAgICAgIC8vIFt7bmFtZSwgbGF0LCBsb24sIC4uLn1dIGVhY2ggZ2V0cyBhIGRlZGljYXRlZCByYXlcbiAgLy8gUm90aGVybWVsJ3MgZWZmZWN0aXZlLXdpbmQgbGltaXQgKDAuOSBJX1IpIGRlbW9uc3RyYWJseSB1bmRlci1wcmVkaWN0c1xuICAvLyBleHRyZW1lIHdpbmQtZHJpdmVuIGdyYXNzIHJ1bnMgKFNtb2tlaG91c2UgQ3JlZWsgdmFsaWRhdGlvbjogNDAgYW5kIDQ5IG1waFxuICAvLyBwcm9kdWNlZCBpZGVudGljYWwgc3ByZWFkIHdpdGggdGhlIGxpbWl0IG9uKS4gT2ZmIGJ5IGRlZmF1bHQgZm9yIHBsYW5uaW5nLlxuICB1c2VXaW5kTGltaXQ6IGZhbHNlLFxuICAvLyBlbnZlbG9wZSBtb2RlOiBiYXJyaWVycy9zdGFsbHMgYXJlIGNyb3NzZWQgYXQgdGhlIGxhc3QgZ29vZCBzcHJlYWQgcmF0ZVxuICAvLyAoXCJmaXJlIGZpbmRzIGEgd2F5XCIg4oCUIHNwb3R0aW5nKS4gVXNlZCBmb3IgdGhlIG91dGVyIGNyZWRpYmxlLW1heCByaW5ncy5cbiAgaWdub3JlQmFycmllcnM6IGZhbHNlLFxuICBzcHJlYWRBZGp1c3RtZW50OiAxLjAsICAgIC8vIG9wdGlvbmFsIGNhbGlicmF0aW9uIG11bHRpcGxpZXIgKHN1cmZhY2VGaXJlTWluIGhvb2spXG4gIC8vIGRyaXZlIHNwcmVhZCB3aXRoIDI0IGggbWF4IGd1c3RzIGluc3RlYWQgb2Ygc3VzdGFpbmVkIHdpbmQgKHRoZSBNQVggL1xuICAvLyBFWFRSRU1FIGJhbmQgY29udmVudGlvbiDigJQgc3VzdGFpbmVkIHdpbmQgdW5kZXItZHJpdmVzIGV4dHJlbWUgZXZlbnRzLFxuICAvLyBTbW9rZWhvdXNlIHZhbGlkYXRpb24pLiB3aW5kT3ZlcnJpZGUgbWF5IGNhcnJ5IGl0cyBvd24gZ3VzdE1waC5cbiAgdXNlR3VzdHM6IGZhbHNlLFxuICB2ZXJib3NlOiB0cnVlLFxufTtcblxuY29uc3QgUl9NID0gNjM3MTAwOC44O1xuY29uc3QgREVHID0gTWF0aC5QSSAvIDE4MDtcbmNvbnN0IE1QSF9UT19NX01JTiA9IDI2LjgyMjQ7XG5cbmZ1bmN0aW9uIGRlc3RpbmF0aW9uKGxhdCwgbG9uLCBiZWFyaW5nRGVnLCBkaXN0TSkge1xuICBjb25zdCBiciA9IGJlYXJpbmdEZWcgKiBERUcsIGQgPSBkaXN0TSAvIFJfTTtcbiAgY29uc3QgcDEgPSBsYXQgKiBERUcsIGwxID0gbG9uICogREVHO1xuICBjb25zdCBwMiA9IE1hdGguYXNpbihNYXRoLnNpbihwMSkgKiBNYXRoLmNvcyhkKSArIE1hdGguY29zKHAxKSAqIE1hdGguc2luKGQpICogTWF0aC5jb3MoYnIpKTtcbiAgY29uc3QgbDIgPSBsMSArIE1hdGguYXRhbjIoTWF0aC5zaW4oYnIpICogTWF0aC5zaW4oZCkgKiBNYXRoLmNvcyhwMSksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgIE1hdGguY29zKGQpIC0gTWF0aC5zaW4ocDEpICogTWF0aC5zaW4ocDIpKTtcbiAgcmV0dXJuIFtwMiAvIERFRywgbDIgLyBERUddO1xufVxuXG5mdW5jdGlvbiBoYXZlcnNpbmVNKGxhdDEsIGxvbjEsIGxhdDIsIGxvbjIpIHtcbiAgY29uc3QgcDEgPSBsYXQxICogREVHLCBwMiA9IGxhdDIgKiBERUc7XG4gIGNvbnN0IGRwID0gcDIgLSBwMSwgZGwgPSAobG9uMiAtIGxvbjEpICogREVHO1xuICBjb25zdCBhID0gTWF0aC5zaW4oZHAgLyAyKSAqKiAyICsgTWF0aC5jb3MocDEpICogTWF0aC5jb3MocDIpICogTWF0aC5zaW4oZGwgLyAyKSAqKiAyO1xuICByZXR1cm4gMiAqIFJfTSAqIE1hdGguYXNpbihNYXRoLnNxcnQoYSkpO1xufVxuXG5mdW5jdGlvbiBiZWFyaW5nRGVnKGxhdDEsIGxvbjEsIGxhdDIsIGxvbjIpIHtcbiAgY29uc3QgcDEgPSBsYXQxICogREVHLCBwMiA9IGxhdDIgKiBERUcsIGRsID0gKGxvbjIgLSBsb24xKSAqIERFRztcbiAgY29uc3QgeSA9IE1hdGguc2luKGRsKSAqIE1hdGguY29zKHAyKTtcbiAgY29uc3QgeCA9IE1hdGguY29zKHAxKSAqIE1hdGguc2luKHAyKSAtIE1hdGguc2luKHAxKSAqIE1hdGguY29zKHAyKSAqIE1hdGguY29zKGRsKTtcbiAgcmV0dXJuIChNYXRoLmF0YW4yKHksIHgpIC8gREVHICsgMzYwKSAlIDM2MDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZ2V0SnNvbih1cmwsIHBhcmFtcywgdHJpZXMgPSAzKSB7XG4gIGxldCBsYXN0O1xuICBmb3IgKGxldCBpID0gMDsgaSA8IHRyaWVzOyBpKyspIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYm9keSA9IG5ldyBVUkxTZWFyY2hQYXJhbXMocGFyYW1zKS50b1N0cmluZygpO1xuICAgICAgY29uc3QgciA9IGF3YWl0IGZldGNoKHVybCwge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLCBib2R5LFxuICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkXCIsIC4uLk5XU19VQSB9LFxuICAgICAgfSk7XG4gICAgICBpZiAoIXIub2spIHRocm93IG5ldyBFcnJvcihgSFRUUCAke3Iuc3RhdHVzfWApO1xuICAgICAgcmV0dXJuIGF3YWl0IHIuanNvbigpO1xuICAgIH0gY2F0Y2ggKGUpIHsgbGFzdCA9IGU7IGF3YWl0IG5ldyBQcm9taXNlKChyZXMpID0+IHNldFRpbWVvdXQocmVzLCAxMjAwICogKGkgKyAxKSkpOyB9XG4gIH1cbiAgdGhyb3cgbmV3IEVycm9yKGAke3VybH06ICR7bGFzdH1gKTtcbn1cblxuLyoqIEJhdGNoZWQgbXVsdGlwb2ludCBnZXRTYW1wbGVzOyByZXR1cm5zIGZsb2F0IHZhbHVlcyBhbGlnbmVkIHRvIHBvaW50cyBvcmRlci4gKi9cbmFzeW5jIGZ1bmN0aW9uIHNhbXBsZVNlcnZpY2UodXJsLCBwb2ludHMpIHtcbiAgY29uc3QgQ0hVTksgPSAyMDA7XG4gIGNvbnN0IG91dCA9IG5ldyBBcnJheShwb2ludHMubGVuZ3RoKS5maWxsKG51bGwpO1xuICBmb3IgKGxldCBpMCA9IDA7IGkwIDwgcG9pbnRzLmxlbmd0aDsgaTAgKz0gQ0hVTkspIHtcbiAgICBjb25zdCBjaHVuayA9IHBvaW50cy5zbGljZShpMCwgaTAgKyBDSFVOSyk7XG4gICAgY29uc3QgaiA9IGF3YWl0IGdldEpzb24odXJsLCB7XG4gICAgICBnZW9tZXRyeTogSlNPTi5zdHJpbmdpZnkoeyBwb2ludHM6IGNodW5rLm1hcCgocCkgPT4gW3BbMV0sIHBbMF1dKSwgc3BhdGlhbFJlZmVyZW5jZTogeyB3a2lkOiA0MzI2IH0gfSksXG4gICAgICBnZW9tZXRyeVR5cGU6IFwiZXNyaUdlb21ldHJ5TXVsdGlwb2ludFwiLFxuICAgICAgcmV0dXJuRmlyc3RWYWx1ZU9ubHk6IFwidHJ1ZVwiLFxuICAgICAgZjogXCJqc29uXCIsXG4gICAgfSk7XG4gICAgZm9yIChjb25zdCBzIG9mIGouc2FtcGxlcyB8fCBbXSkge1xuICAgICAgY29uc3QgdiA9IHBhcnNlRmxvYXQocy52YWx1ZSk7XG4gICAgICBpZiAoTnVtYmVyLmlzRmluaXRlKHYpICYmIHMubG9jYXRpb25JZCAhPT0gdW5kZWZpbmVkKSBvdXRbaTAgKyBzLmxvY2F0aW9uSWRdID0gdjtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG91dDtcbn1cblxuY29uc3QgQ09NUEFTU19ERUcgPSB7IE46IDAsIE5ORTogMjIuNSwgTkU6IDQ1LCBFTkU6IDY3LjUsIEU6IDkwLCBFU0U6IDExMi41LCBTRTogMTM1LCBTU0U6IDE1Ny41LFxuICAgICAgICAgICAgICAgICAgICAgIFM6IDE4MCwgU1NXOiAyMDIuNSwgU1c6IDIyNSwgV1NXOiAyNDcuNSwgVzogMjcwLCBXTlc6IDI5Mi41LCBOVzogMzE1LCBOTlc6IDMzNy41IH07XG5cbi8qIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSBhY3Rpdml0eSAqL1xuXG4vKipcbiAqIFJlY2VudCBWSUlSUyBob3RzcG90cyBpbiBhIGJib3guIFJldHVybnMgW10gb24gYW55IGZhaWx1cmUg4oCUIGFjdGl2aXR5IGlzIGFuXG4gKiBlbnJpY2htZW50LCBhbmQgYSBzYXRlbGxpdGUgZmVlZCBvdXRhZ2UgbXVzdCBuZXZlciB0YWtlIHRoZSBjb25lIGRvd24gKHNhbWVcbiAqIGNvbnZlbnRpb24gYXMgdGhlIGNvbnRhaW5tZW50IGpvaW4gaW4gdGhlIHZhbGlkYXRpb24gc2NvcmVyKS5cbiAqXG4gKiBHT1RDSEE6IGVzcml0aW1ldXRjIGlzIGEgcmVhbCBkYXRlIGZpZWxkLiBDb21wYXJpbmcgaXQgdG8gZXBvY2ggbWlsbGlzZWNvbmRzXG4gKiBmYWlscyB3aXRoIGEgYmFyZSBcIkludmFsaWQgcXVlcnkgcGFyYW1ldGVyc1wiOyBpdCBuZWVkcyBhIFRJTUVTVEFNUCBsaXRlcmFsLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmV0Y2hIb3RzcG90cyhiYm94LCBob3VycyA9IDI0LCBhc09mTXMgPSBudWxsKSB7XG4gIGNvbnN0IFt3LCBzLCBlLCBuXSA9IGJib3g7XG4gIGNvbnN0IGxpdCA9IChtcykgPT4gbmV3IERhdGUobXMpLnRvSVNPU3RyaW5nKCkuc2xpY2UoMCwgMTkpLnJlcGxhY2UoXCJUXCIsIFwiIFwiKTtcbiAgLy8gYXNPZk1zIGxldHMgYSBjYWxsZXIgYXNrIFwid2hhdCBoZWF0IHdhcyB2aXNpYmxlIGF0IHRpbWUgVFwiIGluc3RlYWQgb2Ygbm93LlxuICAvLyBOT1RFIGZvciBiYWNrdGVzdHM6IHRoZSBsaXZlIGxheWVyIG9ubHkgcmV0YWlucyB+MTgxIGgsIHNvIGFueSBhc09mIG9sZGVyXG4gIC8vIHRoYW4gdGhhdCByZXR1cm5zIG5vdGhpbmcg4oCUIHdoaWNoIHdvdWxkIGdhdGUgZXZlcnkgaGlzdG9yaWNhbCBmaXJlIGFzIGNvbGRcbiAgLy8gYW5kIG1ha2UgYSByZXBsYXkgbWVhbmluZ2xlc3MuIEhpc3RvcmljYWwgd29yayBuZWVkcyB0aGUgRklSTVMgYXJjaGl2ZS5cbiAgY29uc3QgZW5kID0gYXNPZk1zID8/IERhdGUubm93KCk7XG4gIGNvbnN0IHNpbmNlID0gZW5kIC0gaG91cnMgKiAzNjAwZTM7XG4gIHRyeSB7XG4gICAgY29uc3QgcCA9IG5ldyBVUkxTZWFyY2hQYXJhbXMoe1xuICAgICAgd2hlcmU6IGBlc3JpdGltZXV0YyA+PSBUSU1FU1RBTVAgJyR7bGl0KHNpbmNlKX0nYCArXG4gICAgICAgIChhc09mTXMgPyBgIEFORCBlc3JpdGltZXV0YyA8IFRJTUVTVEFNUCAnJHtsaXQoZW5kKX0nYCA6IFwiXCIpLFxuICAgICAgZ2VvbWV0cnk6IEpTT04uc3RyaW5naWZ5KHsgeG1pbjogdywgeW1pbjogcywgeG1heDogZSwgeW1heDogbiwgc3BhdGlhbFJlZmVyZW5jZTogeyB3a2lkOiA0MzI2IH0gfSksXG4gICAgICBnZW9tZXRyeVR5cGU6IFwiZXNyaUdlb21ldHJ5RW52ZWxvcGVcIiwgc3BhdGlhbFJlbDogXCJlc3JpU3BhdGlhbFJlbEludGVyc2VjdHNcIixcbiAgICAgIG91dEZpZWxkczogXCJmcnAsY29uZmlkZW5jZVwiLCByZXR1cm5HZW9tZXRyeTogXCJ0cnVlXCIsIG91dFNSOiBcIjQzMjZcIixcbiAgICAgIHJlc3VsdFJlY29yZENvdW50OiBcIjQwMDBcIiwgZjogXCJqc29uXCIsXG4gICAgfSk7XG4gICAgY29uc3QgaiA9IGF3YWl0IChhd2FpdCBmZXRjaChgJHtWSUlSU19RVUVSWX0/JHtwfWAsIHsgaGVhZGVyczogTldTX1VBIH0pKS5qc29uKCk7XG4gICAgaWYgKGouZXJyb3IpIHJldHVybiB7IG9rOiBmYWxzZSwgaG90c3BvdHM6IFtdIH07XG4gICAgcmV0dXJuIHtcbiAgICAgIG9rOiB0cnVlLFxuICAgICAgaG90c3BvdHM6IChqLmZlYXR1cmVzIHx8IFtdKVxuICAgICAgICAuZmlsdGVyKChmKSA9PiBmLmdlb21ldHJ5ICYmIGYuYXR0cmlidXRlcy5jb25maWRlbmNlICE9PSBcImxvd1wiKVxuICAgICAgICAubWFwKChmKSA9PiAoeyBsb246IGYuZ2VvbWV0cnkueCwgbGF0OiBmLmdlb21ldHJ5LnksIGZycDogZi5hdHRyaWJ1dGVzLmZycCA/PyAwIH0pKSxcbiAgICB9O1xuICB9IGNhdGNoIHtcbiAgICAvLyBDUklUSUNBTDogYSBmYWlsZWQgcXVlcnkgaXMgTk9UIFwibm8gaGVhdFwiLiBSZXR1cm5pbmcgYW4gZW1wdHkgbGlzdCBmb3JcbiAgICAvLyBib3RoIHdvdWxkIGxldCBhIHNhdGVsbGl0ZS1mZWVkIG91dGFnZSBnYXRlIGV2ZXJ5IGZpcmUgdG8gemVybyBzcHJlYWQgYW5kXG4gICAgLy8gdGhlIHByb2R1Y3Qgd291bGQgc2lsZW50bHkgcmVwb3J0IG5vIGZpcmUgYW55d2hlcmUuXG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBob3RzcG90czogW10gfTtcbiAgfVxufVxuXG4vKiogUGVyLXNlZWQgaG90c3BvdCBjb3VudCBhbmQgc3VtbWVkIEZSUCB3aXRoaW4gYHJhZGl1c0ttYC4gKi9cbmZ1bmN0aW9uIHNlZWRBY3Rpdml0eShzZWVkcywgaG90c3BvdHMsIHJhZGl1c0ttKSB7XG4gIGNvbnN0IFIgPSByYWRpdXNLbSAqIDEwMDA7XG4gIHJldHVybiBzZWVkcy5tYXAoKHYpID0+IHtcbiAgICBsZXQgY291bnQgPSAwLCBmcnAgPSAwO1xuICAgIGZvciAoY29uc3QgaCBvZiBob3RzcG90cykge1xuICAgICAgaWYgKGhhdmVyc2luZU0odlsxXSwgdlswXSwgaC5sYXQsIGgubG9uKSA8PSBSKSB7IGNvdW50Kys7IGZycCArPSBoLmZycDsgfVxuICAgIH1cbiAgICByZXR1cm4geyBjb3VudCwgZnJwIH07XG4gIH0pO1xufVxuXG4vKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tIHBlcmltZXRlciBnZW9tZXRyeSAqL1xuXG4vKiogSG93IGZhciBhbG9uZyBhIGNhbmRpZGF0ZSBub3JtYWwgdG8gcHJvYmUgd2hlbiBkZWNpZGluZyB3aGljaCB3YXkgaXMgb3V0LiAqL1xuY29uc3QgUFJPQkVfTSA9IDIwO1xuXG4vKiogRXZlbi1vZGQgcG9pbnQtaW4tcmluZyB0ZXN0IChzaW5nbGUgcmluZywgcGxhbmFyIGFwcHJveGltYXRpb24gaXMgZmluZSBhdFxuICogdGhlc2UgZGlzdGFuY2VzKS4gKi9cbmZ1bmN0aW9uIHBvaW50SW5SaW5nKGxvbiwgbGF0LCByaW5nKSB7XG4gIGxldCBpbnNpZGUgPSBmYWxzZTtcbiAgZm9yIChsZXQgaSA9IDAsIGogPSByaW5nLmxlbmd0aCAtIDE7IGkgPCByaW5nLmxlbmd0aDsgaiA9IGkrKykge1xuICAgIGNvbnN0IFt4aSwgeWldID0gcmluZ1tpXSwgW3hqLCB5al0gPSByaW5nW2pdO1xuICAgIGlmICgoeWkgPiBsYXQpICE9PSAoeWogPiBsYXQpICYmIGxvbiA8ICgoeGogLSB4aSkgKiAobGF0IC0geWkpKSAvICh5aiAtIHlpKSArIHhpKSBpbnNpZGUgPSAhaW5zaWRlO1xuICB9XG4gIHJldHVybiBpbnNpZGU7XG59XG5cbi8qKiBTaWduZWQgYXJlYSBvZiBhIHJpbmcgaW4gYSBsb2NhbCBwbGFuYXIgZnJhbWUgKG1eMikuIEVzcmk6IG91dGVyIHJpbmdzIGFyZVxuICogY2xvY2t3aXNlIChuZWdhdGl2ZSBoZXJlKSwgaW50ZXJpb3IgaG9sZXMgY291bnRlci1jbG9ja3dpc2UuICovXG5mdW5jdGlvbiByaW5nU2lnbmVkQXJlYU0yKHJpbmcsIGxhdFJlZikge1xuICBjb25zdCBreCA9IE1hdGguY29zKGxhdFJlZiAqIERFRykgKiBSX00gKiBERUcsIGt5ID0gUl9NICogREVHO1xuICBsZXQgYSA9IDA7XG4gIGZvciAobGV0IGkgPSAwLCBqID0gcmluZy5sZW5ndGggLSAxOyBpIDwgcmluZy5sZW5ndGg7IGogPSBpKyspIHtcbiAgICBhICs9IChyaW5nW2pdWzBdICoga3gpICogKHJpbmdbaV1bMV0gKiBreSkgLSAocmluZ1tpXVswXSAqIGt4KSAqIChyaW5nW2pdWzFdICoga3kpO1xuICB9XG4gIHJldHVybiBhIC8gMjtcbn1cblxuLyoqXG4gKiBTZWVkIGEgcGVyaW1ldGVyIGZvciB0aGUgb3V0d2FyZCBtYXJjaC5cbiAqXG4gKiBSZXR1cm5zIHsgc2VlZHM6W1tsb24sbGF0XV0sIGJlYXJpbmdzOltkZWddLCBjZW50cm9pZDpbbG9uLGxhdF0gfS5cbiAqICAtIEludGVyaW9yIGhvbGVzIChjb3VudGVyLWNsb2Nrd2lzZSB1bmRlciB0aGUgRXNyaSBjb252ZW50aW9uKSBhcmUgZHJvcHBlZDpcbiAqICAgIGEgaG9sZSdzIGVkZ2UgZmFjZXMgdGhlIGJ1cm5lZCBpbnRlcmlvciBhbmQgY2Fubm90IHN0YXJ0IGEgbmV3IHJ1bi5cbiAqICAtIFNlZWRzIGFyZSBzcGFjZWQgYnkgYXJjIGxlbmd0aCwgYW5kIGVhY2ggb3V0ZXIgcmluZyBnZXRzIGEgc2hhcmUgb2YgdGhlXG4gKiAgICBidWRnZXQgcHJvcG9ydGlvbmFsIHRvIGl0cyBwZXJpbWV0ZXIsIHNvIGEgNjAsMDAwLWFjcmUgbWFpbiBib2R5IGlzIG5vdFxuICogICAgb3V0LXZvdGVkIGJ5IGEgY2x1c3RlciBvZiBvbmUtYWNyZSBzcG90IGZpcmVzLlxuICogIC0gRWFjaCBiZWFyaW5nIGlzIHRoZSBsb2NhbCBvdXR3YXJkIG5vcm1hbDogcm90YXRlIHRoZSBhbG9uZy1lZGdlIHRhbmdlbnQgYnlcbiAqICAgIC05MCBkZWcgZm9yIGEgY2xvY2t3aXNlIChvdXRlcikgcmluZywgdGhlbiB2ZXJpZnkgYWdhaW5zdCB0aGUgcmluZydzIG93blxuICogICAgYXJlYSBjZW50cm9pZCBhbmQgZmxpcCBpZiB0aGUgdGVzdCBkaXNhZ3JlZXMsIHdoaWNoIGNvdmVycyByaW5ncyB3aG9zZVxuICogICAgd2luZGluZyBkb2VzIG5vdCBmb2xsb3cgdGhlIGNvbnZlbnRpb24uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwZXJpbWV0ZXJTZWVkUmF5cyhyaW5ncywgdGFyZ2V0U2VlZHMgPSA0OCkge1xuICBjb25zdCBsYXRSZWYgPSByaW5nc1swXT8uWzBdPy5bMV0gPz8gMDtcbiAgY29uc3Qga3ggPSBNYXRoLmNvcyhsYXRSZWYgKiBERUcpICogUl9NICogREVHLCBreSA9IFJfTSAqIERFRztcblxuICAvLyBDbGFzc2lmeSBob2xlcyBieSBDT05UQUlOTUVOVCwgbm90IHdpbmRpbmcuIEVzcmkncyBjb252ZW50aW9uIChvdXRlciByaW5nc1xuICAvLyBjbG9ja3dpc2UsIGhvbGVzIGNvdW50ZXItY2xvY2t3aXNlKSBkb2VzIGhvbGQgaW4gdGhlIFdGSUdTIHBlcmltZXRlcnMgd2VcbiAgLy8gY29uc3VtZSwgYnV0IGtleWluZyBvZmYgaXQgYWxvbmUgaXMgYSBzaWxlbnQgdG90YWwtZmFpbHVyZSBtb2RlOiBhIHBvbHlnb25cbiAgLy8gd291bmQgdGhlIG90aGVyIHdheSB3b3VsZCBjbGFzc2lmeSBldmVyeSByaW5nIGFzIGEgaG9sZSBhbmQgcHJlZGljdCBub3RoaW5nXG4gIC8vIGF0IGFsbC4gTmVzdGluZyBkZXB0aCBpcyB3aW5kaW5nLWluZGVwZW5kZW50IOKAlCBvZGQgZGVwdGggaXMgYSBob2xlLlxuICBjb25zdCB2YWxpZCA9IHJpbmdzLmZpbHRlcigocikgPT4gciAmJiByLmxlbmd0aCA+PSAzICYmIHJpbmdTaWduZWRBcmVhTTIociwgbGF0UmVmKSAhPT0gMCk7XG4gIGNvbnN0IGlzSG9sZSA9IHZhbGlkLm1hcCgociwgaSkgPT4ge1xuICAgIGxldCBkZXB0aCA9IDA7XG4gICAgZm9yIChsZXQgaiA9IDA7IGogPCB2YWxpZC5sZW5ndGg7IGorKykge1xuICAgICAgaWYgKGogPT09IGkpIGNvbnRpbnVlO1xuICAgICAgaWYgKHBvaW50SW5SaW5nKHJbMF1bMF0sIHJbMF1bMV0sIHZhbGlkW2pdKSkgZGVwdGgrKztcbiAgICB9XG4gICAgcmV0dXJuIGRlcHRoICUgMiA9PT0gMTtcbiAgfSk7XG5cbiAgY29uc3QgcGFydHMgPSBbXTtcbiAgbGV0IGN4ID0gMCwgY3kgPSAwLCB3c3VtID0gMDtcbiAgZm9yIChsZXQgcmkgPSAwOyByaSA8IHZhbGlkLmxlbmd0aDsgcmkrKykge1xuICAgIGNvbnN0IHJpbmcgPSB2YWxpZFtyaV07XG4gICAgaWYgKGlzSG9sZVtyaV0pIGNvbnRpbnVlOyAvLyBpbnRlcmlvciBob2xlIOKAlCBuZXZlciBzZWVkIG91dHdhcmQgZnJvbSBpdFxuICAgIGNvbnN0IGFyZWEgPSByaW5nU2lnbmVkQXJlYU0yKHJpbmcsIGxhdFJlZik7XG4gICAgbGV0IHBlciA9IDA7XG4gICAgY29uc3Qgc2VncyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwLCBqID0gcmluZy5sZW5ndGggLSAxOyBpIDwgcmluZy5sZW5ndGg7IGogPSBpKyspIHtcbiAgICAgIGNvbnN0IGR4ID0gKHJpbmdbaV1bMF0gLSByaW5nW2pdWzBdKSAqIGt4LCBkeSA9IChyaW5nW2ldWzFdIC0gcmluZ1tqXVsxXSkgKiBreTtcbiAgICAgIGNvbnN0IEwgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBpZiAoTCA+IDApIHsgc2Vncy5wdXNoKHsgYTogcmluZ1tqXSwgYjogcmluZ1tpXSwgTCwgYXQ6IHBlciB9KTsgcGVyICs9IEw7IH1cbiAgICB9XG4gICAgaWYgKCFzZWdzLmxlbmd0aCkgY29udGludWU7XG4gICAgbGV0IHJ4ID0gMCwgcnkgPSAwO1xuICAgIGZvciAoY29uc3QgdiBvZiByaW5nKSB7IHJ4ICs9IHZbMF07IHJ5ICs9IHZbMV07IH1cbiAgICBwYXJ0cy5wdXNoKHsgcmluZywgc2VncywgcGVyLCBjZW50cm9pZDogW3J4IC8gcmluZy5sZW5ndGgsIHJ5IC8gcmluZy5sZW5ndGhdIH0pO1xuICAgIGNvbnN0IHcgPSBNYXRoLmFicyhhcmVhKTtcbiAgICBjeCArPSAocnggLyByaW5nLmxlbmd0aCkgKiB3OyBjeSArPSAocnkgLyByaW5nLmxlbmd0aCkgKiB3OyB3c3VtICs9IHc7XG4gIH1cbiAgaWYgKCFwYXJ0cy5sZW5ndGgpIHJldHVybiB7IHNlZWRzOiBbXSwgYmVhcmluZ3M6IFtdLCBjZW50cm9pZDogWzAsIDBdIH07XG5cbiAgLy8gQWxsb2NhdGUgdGhlIHNlZWQgYnVkZ2V0IGFjcm9zcyBwYXJ0cyBieSBwZXJpbWV0ZXIgc2hhcmUsIGxhcmdlc3QtcmVtYWluZGVyLFxuICAvLyB0byBhIEhBUkQgdG90YWwgb2YgdGFyZ2V0U2VlZHMuIE5ldmVyIGZvcmNlIGEgc2VlZCBvbnRvIGV2ZXJ5IHJpbmc6IGFcbiAgLy8gXCJtYXgoMSwgLi4uKVwiIGZsb29yIHR1cm5lZCBDcm9zc3doaXRlJ3MgMTk0LXJpbmcgcGVyaW1ldGVyIGludG8gMTk0KyBzZWVkc1xuICAvLyBhbmQgfjksNzAwIExBTkRGSVJFIHNhbXBsZSBwb2ludHMsIHdoaWNoIHRoZSBzZXJ2aWNlIHJlZnVzZWQgb3V0cmlnaHQuXG4gIC8vIFN1Yi1zaGFyZSByaW5ncyAoZnJhY3Rpb25zIG9mIGFuIGFjcmUpIHNpbXBseSBnZXQgbm8gcmF5IGF0IGRhaWx5IHNjYWxlLlxuICBjb25zdCB0b3RhbFBlciA9IHBhcnRzLnJlZHVjZSgocywgcCkgPT4gcyArIHAucGVyLCAwKTtcbiAgY29uc3QgYWxsb2MgPSBwYXJ0cy5tYXAoKHApID0+IHtcbiAgICBjb25zdCBleGFjdCA9IHRhcmdldFNlZWRzICogKHAucGVyIC8gdG90YWxQZXIpO1xuICAgIHJldHVybiB7IHBhcnQ6IHAsIG46IE1hdGguZmxvb3IoZXhhY3QpLCBmcmFjOiBleGFjdCAtIE1hdGguZmxvb3IoZXhhY3QpIH07XG4gIH0pO1xuICBsZXQgcmVtYWluaW5nID0gdGFyZ2V0U2VlZHMgLSBhbGxvYy5yZWR1Y2UoKHMsIGEpID0+IHMgKyBhLm4sIDApO1xuICBhbGxvYy5zb3J0KChhLCBiKSA9PiBiLmZyYWMgLSBhLmZyYWMpO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGFsbG9jLmxlbmd0aCAmJiByZW1haW5pbmcgPiAwOyBpKyssIHJlbWFpbmluZy0tKSBhbGxvY1tpXS5uKys7XG5cbiAgY29uc3Qgc2VlZHMgPSBbXSwgYmVhcmluZ3MgPSBbXTtcbiAgZm9yIChjb25zdCB7IHBhcnQsIG4gfSBvZiBhbGxvYykge1xuICAgIGlmIChuIDwgMSkgY29udGludWU7XG4gICAgY29uc3Qgc3BhY2luZyA9IHBhcnQucGVyIC8gbjtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG47IGkrKykge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gKGkgKyAwLjUpICogc3BhY2luZztcbiAgICAgIGxldCBzZWcgPSBwYXJ0LnNlZ3NbcGFydC5zZWdzLmxlbmd0aCAtIDFdO1xuICAgICAgZm9yIChjb25zdCBzIG9mIHBhcnQuc2VncykgaWYgKHRhcmdldCA+PSBzLmF0ICYmIHRhcmdldCA8IHMuYXQgKyBzLkwpIHsgc2VnID0gczsgYnJlYWs7IH1cbiAgICAgIGNvbnN0IGYgPSBzZWcuTCA+IDAgPyAodGFyZ2V0IC0gc2VnLmF0KSAvIHNlZy5MIDogMDtcbiAgICAgIGNvbnN0IGxvbiA9IHNlZy5hWzBdICsgZiAqIChzZWcuYlswXSAtIHNlZy5hWzBdKTtcbiAgICAgIGNvbnN0IGxhdCA9IHNlZy5hWzFdICsgZiAqIChzZWcuYlsxXSAtIHNlZy5hWzFdKTtcbiAgICAgIC8vIHRhbmdlbnQgYWxvbmcgdGhlIGVkZ2UsIHRoZW4gcm90YXRlIC05MCBkZWcgdG8gZmFjZSBvdXR3YXJkXG4gICAgICBjb25zdCB0eCA9IChzZWcuYlswXSAtIHNlZy5hWzBdKSAqIGt4LCB0eSA9IChzZWcuYlsxXSAtIHNlZy5hWzFdKSAqIGt5O1xuICAgICAgY29uc3QgdGwgPSBNYXRoLmh5cG90KHR4LCB0eSkgfHwgMTtcbiAgICAgIGxldCBueCA9IHR5IC8gdGwsIG55ID0gLXR4IC8gdGw7XG4gICAgICAvLyBWZXJpZnkgYWdhaW5zdCB0aGUgcG9seWdvbiBpdHNlbGYsIG5vdCBhIGNlbnRyb2lkOiBvbiBhIGNvbmNhdmUgcmluZ1xuICAgICAgLy8gKGEgaG9yc2VzaG9lIGJ1cm4pIHRoZSB2ZXJ0ZXgtbWVhbiBjZW50cm9pZCBzaXRzIE9VVFNJREUgdGhlIHBvbHlnb24sIHNvXG4gICAgICAvLyBhIFwicG9pbnRzIGF3YXkgZnJvbSB0aGUgY2VudHJlXCIgdGVzdCBmbGlwcyBleGFjdGx5IHRoZSBtb3V0aCBzZWVkcyB0aGF0XG4gICAgICAvLyBtYXR0ZXIuIFByb2JlIGEgZmV3IG1ldHJlcyBhbG9uZyB0aGUgY2FuZGlkYXRlIG5vcm1hbCBhbmQgZmxpcCBvbmx5IGlmXG4gICAgICAvLyB0aGUgcHJvYmUgbGFuZGVkIGluc2lkZSB0aGUgYnVybi5cbiAgICAgIGlmIChwb2ludEluUmluZyhsb24gKyAobnggKiBQUk9CRV9NKSAvIGt4LCBsYXQgKyAobnkgKiBQUk9CRV9NKSAvIGt5LCBwYXJ0LnJpbmcpKSB7XG4gICAgICAgIG54ID0gLW54OyBueSA9IC1ueTtcbiAgICAgIH1cbiAgICAgIHNlZWRzLnB1c2goW2xvbiwgbGF0XSk7XG4gICAgICBiZWFyaW5ncy5wdXNoKChNYXRoLmF0YW4yKG54LCBueSkgLyBERUcgKyAzNjApICUgMzYwKTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBzZWVkcywgYmVhcmluZ3MsXG4gICAgY2VudHJvaWQ6IHdzdW0gPyBbY3ggLyB3c3VtLCBjeSAvIHdzdW1dIDogcGFydHNbMF0uY2VudHJvaWQsXG4gIH07XG59XG5cbi8qKlxuICogTm9ybWFsaXplIGEgd2luZE92ZXJyaWRlIGludG8gdGhlIHNhbWUgc2hhcGUgd2luZEF0T3JpZ2luIHJldHVybnMuXG4gKiBBY2NlcHRzIGVpdGhlciBhIHNpbmdsZSB2ZWN0b3Ige21waCwgZnJvbURlZywgZ3VzdE1waD99IG9yIGEgZnVsbFxuICoge3NlcmllczogW3ttcGgsIGZyb21EZWcsIGd1c3RNcGg/fSwgLi4uXX0g4oCUIHRoZSBzZXJpZXMgZm9ybSBpcyBob3cgcmVwbGF5c1xuICogYW5kIGRldGVybWluaXN0aWMgdGVzdHMgZHJpdmUgYW4gaG91ci1ieS1ob3VyIG1hcmNoLlxuICovXG5mdW5jdGlvbiBvdmVycmlkZVdpbmQobykge1xuICBpZiAoQXJyYXkuaXNBcnJheShvLnNlcmllcykgJiYgby5zZXJpZXMubGVuZ3RoKSB7XG4gICAgY29uc3Qgc2VyaWVzID0gby5zZXJpZXMubWFwKChzLCBpKSA9PiAoe1xuICAgICAgaG91cjogcy5ob3VyID8/IGksXG4gICAgICBtcGg6IHMubXBoID8/IDAsXG4gICAgICBndXN0TXBoOiBzLmd1c3RNcGggPz8gKHMubXBoID8/IDApICogMS42LFxuICAgICAgZnJvbURlZzogcy5mcm9tRGVnID8/IDAsXG4gICAgfSkpO1xuICAgIGxldCBwZWFrID0gc2VyaWVzWzBdO1xuICAgIGZvciAoY29uc3QgcyBvZiBzZXJpZXMpIGlmIChzLm1waCA+IHBlYWsubXBoKSBwZWFrID0gcztcbiAgICByZXR1cm4ge1xuICAgICAgbXBoOiBvLm1waCA/PyBwZWFrLm1waCxcbiAgICAgIGd1c3RNcGg6IG8uZ3VzdE1waCA/PyBNYXRoLm1heCguLi5zZXJpZXMubWFwKChzKSA9PiBzLmd1c3RNcGgpKSxcbiAgICAgIGZyb21EZWc6IG8uZnJvbURlZyA/PyBwZWFrLmZyb21EZWcsXG4gICAgICBzZXJpZXMsXG4gICAgICBtZWFuTXBoOiBzZXJpZXMucmVkdWNlKChhLCBzKSA9PiBhICsgcy5tcGgsIDApIC8gc2VyaWVzLmxlbmd0aCxcbiAgICB9O1xuICB9XG4gIHJldHVybiB7XG4gICAgbXBoOiBvLm1waCwgZ3VzdE1waDogby5ndXN0TXBoLCBmcm9tRGVnOiBvLmZyb21EZWcsXG4gICAgc2VyaWVzOiBudWxsLCBtZWFuTXBoOiBvLm1waCxcbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gd2luZEF0T3JpZ2luKGxhdCwgbG9uKSB7XG4gIGNvbnN0IHB0ID0gYXdhaXQgKGF3YWl0IGZldGNoKGBodHRwczovL2FwaS53ZWF0aGVyLmdvdi9wb2ludHMvJHtsYXQudG9GaXhlZCg0KX0sJHtsb24udG9GaXhlZCg0KX1gLCB7IGhlYWRlcnM6IE5XU19VQSB9KSkuanNvbigpO1xuICBjb25zdCByZWwgPSBwdC5wcm9wZXJ0aWVzPy5yZWxhdGl2ZUxvY2F0aW9uPy5wcm9wZXJ0aWVzIHx8IHt9O1xuICBjb25zdCBob3VybHkgPSBhd2FpdCAoYXdhaXQgZmV0Y2gocHQucHJvcGVydGllcy5mb3JlY2FzdEhvdXJseSwgeyBoZWFkZXJzOiBOV1NfVUEgfSkpLmpzb24oKTtcbiAgY29uc3QgcGVyaW9kcyA9IGhvdXJseS5wcm9wZXJ0aWVzLnBlcmlvZHMuc2xpY2UoMCwgMjQpO1xuXG4gIC8vIEhPVVJMWSBTRVJJRVMgKDAuMy4wKTogdGhlIG1hcmNoIGludGVncmF0ZXMgdGhpcyBob3VyIGJ5IGhvdXIuIENvbGxhcHNpbmdcbiAgLy8gMjQgaCB0byBvbmUgdmVjdG9yIHdhcyB0aGUgc2luZ2xlIGxhcmdlc3QgZXJyb3Igc291cmNlIGluIHRoZSA2MS1kYXkgYXVkaXRcbiAgLy8gb24gdHdvIGNvdW50cywgYm90aCBtZWFzdXJlZCBhZ2FpbnN0IEVSQTU6XG4gIC8vICAgLSBkaXJlY3Rpb246IHJlYWwgd2luZCByb3RhdGVzLiBBIGxpdmUgTldTIGdyaWRwb2ludCBzd2VwdCAxNDAtPjI5MC0+MzUwXG4gIC8vICAgICAtPjQwLT45MC0+MTQwIGRlZyBpbiAyNCBoLiBTY29yaW5nIGFjdHVhbCBncm93dGggYWdhaW5zdCB0aGUgaG91cmx5XG4gIC8vICAgICBzcGVlZF4yLXdlaWdodGVkIHRyYW5zcG9ydCBpbnN0ZWFkIG9mIHRoZSBzaW5nbGUgcGVhay1ob3VyIHZlY3RvciBjdXRcbiAgLy8gICAgIG1lZGlhbiBkaXJlY3Rpb25hbCBlcnJvciA3MC43IC0+IDQ3LjQgZGVnIGFuZCBkb3VibGVkIHdpdGhpbi00NSBza2lsbFxuICAvLyAgICAgKDMyIC0+IDUwJSkgb24gdGhlIDI4IGxhcmdlc3QgY2xlYW4gcnVucy5cbiAgLy8gICAtIHNwZWVkOiBFUkE1IHBlYWsvbWVhbiAyNCBoIHdpbmQgcmF0aW8gaXMgMi4xOHgsIHNvIGRyaXZpbmcgYWxsIDI0IGggYXRcbiAgLy8gICAgIHRoZSBwZWFrIGhvdXIgb3Zlci1wcmVkaWN0ZWQgc3ByZWFkIH4yLjJ4IOKAlCBhbG1vc3QgZXhhY3RseSB0aGUgMi4yOXhcbiAgLy8gICAgIG92ZXItYmlhcyB0aGF0IGFwcGVhcmVkIGFmdGVyIHRoZSAyMDI2LTA4LTA4IFwiYnVybmluZyBwZXJpb2RcIiBjaGFuZ2UuXG4gIGNvbnN0IHNlcmllcyA9IHBlcmlvZHMubWFwKChwLCBpKSA9PiB7XG4gICAgY29uc3QgbXBoID0gcGFyc2VGbG9hdChTdHJpbmcocC53aW5kU3BlZWQgfHwgXCIwXCIpKSB8fCAwO1xuICAgIGNvbnN0IGcgPSBwYXJzZUZsb2F0KFN0cmluZyhwLndpbmRHdXN0ID8/IFwiXCIpKTtcbiAgICAvLyB1dGNIb3VyIGRyaXZlcyB0aGUgZGl1cm5hbCBidXJuaW5nLXBlcmlvZCBjdXJ2ZTsgTldTIGdpdmVzIGFuIGFic29sdXRlXG4gICAgLy8gc3RhcnRUaW1lIHBlciBwZXJpb2QsIHNvIGxvY2FsIHNvbGFyIHRpbWUgaXMgZGVyaXZhYmxlIGZyb20gbG9uZ2l0dWRlXG4gICAgY29uc3QgdCA9IHAuc3RhcnRUaW1lID8gbmV3IERhdGUocC5zdGFydFRpbWUpIDogbnVsbDtcbiAgICByZXR1cm4ge1xuICAgICAgaG91cjogaSxcbiAgICAgIG1waCxcbiAgICAgIGd1c3RNcGg6IE51bWJlci5pc0Zpbml0ZShnKSA/IGcgOiBtcGggKiAxLjYsXG4gICAgICBmcm9tRGVnOiBDT01QQVNTX0RFR1twLndpbmREaXJlY3Rpb25dID8/IDAsXG4gICAgICB1dGNIb3VyOiB0ICYmICFpc05hTih0KSA/IHQuZ2V0VVRDSG91cnMoKSA6IG51bGwsXG4gICAgfTtcbiAgfSk7XG5cbiAgLy8gU2NhbGFycyByZXRhaW5lZCBmb3IgcHJvdmVuYW5jZSwgdGhlIHdpZGdldCBsZWdlbmQsIGFuZCB0aGUgcHJlLTAuMy4wXG4gIC8vIHNpbmdsZS12ZWN0b3IgcGF0aCAodXNlV2luZFNlcmllczogZmFsc2UpLiBgbXBoYCBzdGF5cyB0aGUgYnVybmluZy1wZXJpb2RcbiAgLy8gUEVBSzogbW9udGgtMSB2YWxpZGF0aW9uIHNob3dlZCBob3VyLTAgd2luZCBjYXVzZWQgZXZlcnkgY2F0YXN0cm9waGljXG4gIC8vIHVuZGVyLXByZWRpY3Rpb24gKDAuMDktMC4zeCkgYmVjYXVzZSB0aGUgbG9vcCBydW5zIGVhcmx5IG1vcm5pbmcuXG4gIGxldCBiZXN0ID0gcGVyaW9kc1swXSB8fCB7fTtcbiAgZm9yIChjb25zdCBwIG9mIHBlcmlvZHMpIHtcbiAgICBpZiAocGFyc2VGbG9hdChTdHJpbmcocC53aW5kU3BlZWQgfHwgXCIwXCIpKSA+IHBhcnNlRmxvYXQoU3RyaW5nKGJlc3Qud2luZFNwZWVkIHx8IFwiMFwiKSkpIGJlc3QgPSBwO1xuICB9XG4gIGNvbnN0IG1waCA9IHBhcnNlRmxvYXQoU3RyaW5nKGJlc3Qud2luZFNwZWVkIHx8IFwiMTAgbXBoXCIpKTtcbiAgY29uc3QgY29tcCA9IGJlc3Qud2luZERpcmVjdGlvbiB8fCBcIk5cIjtcbiAgY29uc3QgZGVnID0gQ09NUEFTU19ERUdbY29tcF0gPz8gMDtcbiAgbGV0IGd1c3RNcGggPSAwO1xuICBmb3IgKGNvbnN0IHMgb2Ygc2VyaWVzKSBpZiAocy5ndXN0TXBoID4gZ3VzdE1waCkgZ3VzdE1waCA9IHMuZ3VzdE1waDtcbiAgaWYgKCFndXN0TXBoKSBndXN0TXBoID0gbXBoICogMS42O1xuICByZXR1cm4ge1xuICAgIG1waCwgZ3VzdE1waCwgZnJvbURlZzogZGVnLCBjb21wYXNzOiBjb21wLCBzZXJpZXMsXG4gICAgbWVhbk1waDogc2VyaWVzLmxlbmd0aCA/IHNlcmllcy5yZWR1Y2UoKGEsIHMpID0+IGEgKyBzLm1waCwgMCkgLyBzZXJpZXMubGVuZ3RoIDogbXBoLFxuICAgIHBsYWNlOiByZWwuY2l0eSA/IGAke3JlbC5jaXR5fSwgJHtyZWwuc3RhdGV9YCA6IG51bGwsXG4gIH07XG59XG5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gZmV0Y2hcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGZldGNoRmlyZURhdGEobGF0LCBsb24sIGNvbmZpZyA9IHt9KSB7XG4gIGNvbnN0IGNmZyA9IHsgLi4uREVGQVVMVF9DT05FX0NPTkZJRywgLi4uY29uZmlnIH07XG4gIGNvbnN0IGxvZyA9IGNmZy52ZXJib3NlID8gKC4uLmEpID0+IGNvbnNvbGUubG9nKC4uLmEpIDogKCkgPT4ge307XG5cbiAgLy8gcmF5IHNldDogZXZlbmx5IHNwYWNlZCBiZWFyaW5ncyArIG9uZSBkZWRpY2F0ZWQgcmF5IHBlciBhc3NldCBpbiByYW5nZVxuICBjb25zdCByYXlzID0gW107XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgY2ZnLmJlYXJpbmdzOyBpKyspIHJheXMucHVzaCh7IGJlYXJpbmc6ICgzNjAgLyBjZmcuYmVhcmluZ3MpICogaSwga2luZDogXCJyaW5nXCIgfSk7XG4gIGNvbnN0IGFzc2V0c0luUmFuZ2UgPSBbXTtcbiAgZm9yIChjb25zdCBhIG9mIGNmZy5hc3NldHMgfHwgW10pIHtcbiAgICBjb25zdCBkID0gaGF2ZXJzaW5lTShsYXQsIGxvbiwgYS5sYXQsIGEubG9uKTtcbiAgICBpZiAoZCA8PSBjZmcubWF4UmFkaXVzS20gKiAxMDAwKSB7XG4gICAgICBhc3NldHNJblJhbmdlLnB1c2goeyAuLi5hLCBkaXN0TTogZCwgYmVhcmluZzogYmVhcmluZ0RlZyhsYXQsIGxvbiwgYS5sYXQsIGEubG9uKSB9KTtcbiAgICAgIHJheXMucHVzaCh7IGJlYXJpbmc6IGJlYXJpbmdEZWcobGF0LCBsb24sIGEubGF0LCBhLmxvbiksIGtpbmQ6IFwiYXNzZXRcIiwgYXNzZXQ6IGEubmFtZSB9KTtcbiAgICB9XG4gIH1cblxuICBjb25zdCBuU3RlcHMgPSBNYXRoLmNlaWwoKGNmZy5tYXhSYWRpdXNLbSAqIDEwMDApIC8gY2ZnLnN0ZXBNKTtcbiAgY29uc3QgcG9pbnRzID0gW107XG4gIGZvciAoY29uc3QgcmF5IG9mIHJheXMpIHtcbiAgICByYXkuaTAgPSBwb2ludHMubGVuZ3RoO1xuICAgIGNvbnN0IG9MYXQgPSByYXkub2xhdCA/PyBsYXQsIG9Mb24gPSByYXkub2xvbiA/PyBsb247IC8vIHBlcmltZXRlciBzZWVkcyBjYXJyeSBvd24gb3JpZ2luc1xuICAgIGZvciAobGV0IHMgPSAxOyBzIDw9IG5TdGVwczsgcysrKSB7XG4gICAgICBwb2ludHMucHVzaChkZXN0aW5hdGlvbihvTGF0LCBvTG9uLCByYXkuYmVhcmluZywgcyAqIGNmZy5zdGVwTSkpO1xuICAgIH1cbiAgICByYXkubiA9IG5TdGVwcztcbiAgfVxuICBsb2coYHJheXM6ICR7cmF5cy5sZW5ndGh9ICgke2Fzc2V0c0luUmFuZ2UubGVuZ3RofSBhc3NldCByYXlzKSB4ICR7blN0ZXBzfSBzdGVwcyA9ICR7cG9pbnRzLmxlbmd0aH0gc2FtcGxlIHBvaW50c2ApO1xuXG4gIGNvbnN0IFtmdWVsLCBzbG9wZURlZywgYXNwZWN0XSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICBzYW1wbGVTZXJ2aWNlKExBTkRGSVJFLmZ1ZWwsIHBvaW50cyksXG4gICAgc2FtcGxlU2VydmljZShMQU5ERklSRS5zbG9wZURlZywgcG9pbnRzKSxcbiAgICBzYW1wbGVTZXJ2aWNlKExBTkRGSVJFLmFzcGVjdCwgcG9pbnRzKSxcbiAgXSk7XG4gIGNvbnN0IHNhbXBsZWQgPSBmdWVsLmZpbHRlcigodikgPT4gdiAhPT0gbnVsbCkubGVuZ3RoO1xuICBsb2coYExBTkRGSVJFIHNhbXBsZWQ6IGZ1ZWxzICR7c2FtcGxlZH0vJHtwb2ludHMubGVuZ3RofWApO1xuXG4gIGNvbnN0IHdpbmQgPSBjZmcud2luZE92ZXJyaWRlXG4gICAgPyB7IC4uLm92ZXJyaWRlV2luZChjZmcud2luZE92ZXJyaWRlKSwgY29tcGFzczogXCJvdmVycmlkZVwiLCBwbGFjZTogbnVsbCB9XG4gICAgOiBhd2FpdCB3aW5kQXRPcmlnaW4obGF0LCBsb24pO1xuICBsb2coYHdpbmQ6ICR7d2luZC5tcGh9IG1waCBmcm9tICR7d2luZC5jb21wYXNzfSAoJHt3aW5kLmZyb21EZWd9IGRlZykke3dpbmQucGxhY2UgPyBcIiBuZWFyIFwiICsgd2luZC5wbGFjZSA6IFwiXCJ9YCk7XG5cbiAgcmV0dXJuIHtcbiAgICBvcmlnaW46IHsgbGF0LCBsb24gfSwgcmF5cywgblN0ZXBzLCBzdGVwTTogY2ZnLnN0ZXBNLFxuICAgIGZ1ZWwsIHNsb3BlRGVnLCBhc3BlY3QsIHdpbmQsIGFzc2V0c0luUmFuZ2UsXG4gICAgZmV0Y2hlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gIH07XG59XG5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gY29tcHV0ZVxuXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZUNvbmUoZGF0YSwgY29uZmlnID0ge30pIHtcbiAgY29uc3QgY2ZnID0geyAuLi5ERUZBVUxUX0NPTkVfQ09ORklHLCAuLi5jb25maWcgfTtcbiAgY29uc3QgeyBvcmlnaW4sIHJheXMsIG5TdGVwcywgc3RlcE0sIGZ1ZWwsIHNsb3BlRGVnLCBhc3BlY3QsIHdpbmQsIGFjdGl2aXR5LCBhY3Rpdml0eVRvdGFsLCBhY3Rpdml0eU9rIH0gPSBkYXRhO1xuXG4gIGNvbnN0IGRyaXZlTXBoID0gY2ZnLnVzZUd1c3RzID8gKHdpbmQuZ3VzdE1waCB8fCB3aW5kLm1waCAqIDEuNikgOiB3aW5kLm1waDtcbiAgY29uc3Qgd2luZDIwbU1pbiA9IGRyaXZlTXBoICogTVBIX1RPX01fTUlOO1xuXG4gIC8vIFdpbmQgYXQgYW4gYWNjdW11bGF0ZWQgbWFyY2ggdGltZSAoaG91cnMpLiBXaXRoIGEgc2VyaWVzIHRoaXMgdmFyaWVzIGhvdXJcbiAgLy8gYnkgaG91cjsgd2l0aG91dCBvbmUg4oCUIG9yIHdpdGggdXNlV2luZFNlcmllczpmYWxzZSDigJQgaXQgaXMgdGhlIGNvbnN0YW50XG4gIC8vIHByZS0wLjMuMCB2ZWN0b3IsIHNvIG9sZCBiZWhhdmlvdXIgc3RheXMgcmVhY2hhYmxlIGZvciBBL0IgYmFja3Rlc3RzLlxuICBjb25zdCBzZXJpZXMgPSBjZmcudXNlV2luZFNlcmllcyAmJiB3aW5kLnNlcmllcz8ubGVuZ3RoID8gd2luZC5zZXJpZXMgOiBudWxsO1xuICBjb25zdCB3aW5kQXRIb3VyID0gKGgpID0+IHtcbiAgICBpZiAoIXNlcmllcykgcmV0dXJuIHsgbW1pbjogd2luZDIwbU1pbiwgZnJvbURlZzogd2luZC5mcm9tRGVnLCB1dGNIb3VyOiBudWxsIH07XG4gICAgY29uc3QgcyA9IHNlcmllc1tNYXRoLm1pbihzZXJpZXMubGVuZ3RoIC0gMSwgTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihoKSkpXTtcbiAgICBjb25zdCBtcGggPSBjZmcudXNlR3VzdHMgPyAocy5ndXN0TXBoIHx8IHMubXBoICogMS42KSA6IHMubXBoO1xuICAgIHJldHVybiB7IG1taW46IG1waCAqIE1QSF9UT19NX01JTiwgZnJvbURlZzogcy5mcm9tRGVnLCB1dGNIb3VyOiBzLnV0Y0hvdXIgPz8gbnVsbCB9O1xuICB9O1xuXG4gIC8vIExvY2FsIHNvbGFyIGhvdXIgZnJvbSBsb25naXR1ZGUg4oCUIGdvb2QgZW5vdWdoIGZvciBhIGJ1cm5pbmctcGVyaW9kIGN1cnZlIGFuZFxuICAvLyBhdm9pZHMgZHJhZ2dpbmcgaW4gYSB0aW1lem9uZSBkYXRhYmFzZS5cbiAgY29uc3Qgc29sYXJIb3VyID0gKHV0Y0hvdXIpID0+ICgodXRjSG91ciArIG9yaWdpbi5sb24gLyAxNSkgJSAyNCArIDI0KSAlIDI0O1xuICAvKiogRGVhZCBmdWVsLW1vaXN0dXJlIG11bHRpcGxpZXI6IDEuMCBhdCAxNjowMCBsb2NhbCBzb2xhciAodGhlIGFmdGVybm9vblxuICAgKiBtaW5pbXVtIHRoZSBgbW9pc3R1cmVgIHNjZW5hcmlvIGRlc2NyaWJlcyksIHBlYWtpbmcgb3Zlcm5pZ2h0IGF0IDA0OjAwLiAqL1xuICBjb25zdCBtb2lzdHVyZVNjYWxlID0gKHV0Y0hvdXIpID0+IHtcbiAgICBpZiAoIWNmZy5kaXVybmFsTW9pc3R1cmUgfHwgdXRjSG91ciA9PSBudWxsKSByZXR1cm4gMTtcbiAgICBjb25zdCBoID0gc29sYXJIb3VyKHV0Y0hvdXIpO1xuICAgIGNvbnN0IEEgPSBjZmcuZGl1cm5hbE1vaXN0dXJlRmFjdG9yO1xuICAgIHJldHVybiAxICsgKEEgLSAxKSAqICgxICsgTWF0aC5jb3MoKDIgKiBNYXRoLlBJICogKGggLSA0KSkgLyAyNCkpIC8gMjtcbiAgfTtcblxuICBjb25zdCBzZm1pbkNhY2hlID0gbmV3IE1hcCgpOyAvLyBcImZ1ZWwjfG1TY2FsZVwiIC0+IHtzZm1pbiwgd2FmfSBvciBudWxsXG4gIGNvbnN0IGJlaGF2aW9yRm9yID0gKGZtLCBtU2NhbGUpID0+IHtcbiAgICBjb25zdCBrZXkgPSBgJHtmbX18JHttU2NhbGUudG9GaXhlZCgyKX1gO1xuICAgIGlmICghc2ZtaW5DYWNoZS5oYXMoa2V5KSkge1xuICAgICAgaWYgKCFmbSB8fCAhaXNCdXJuYWJsZShmbSkpIHNmbWluQ2FjaGUuc2V0KGtleSwgbnVsbCk7XG4gICAgICBlbHNlIHtcbiAgICAgICAgLy8gc2NhbGUgdGhlIERFQUQgY2xhc3NlcyBvbmx5ICgxaC8xMGgvMTAwaCArIGN1cmVkIGhlcmIpOyBsaXZlIGhlcmIgYW5kXG4gICAgICAgIC8vIHdvb2R5IG1vaXN0dXJlIGRvZXMgbm90IHN3aW5nIG9uIGEgZGl1cm5hbCBjeWNsZVxuICAgICAgICBjb25zdCBtbyA9IG1TY2FsZSA9PT0gMSA/IGNmZy5tb2lzdHVyZSA6IGNmZy5tb2lzdHVyZS5tYXAoKHYsIGkpID0+XG4gICAgICAgICAgaSA8PSAzID8gTWF0aC5taW4oY2ZnLmRpdXJuYWxNb2lzdHVyZUNhcCwgdiAqIG1TY2FsZSkgOiB2KTtcbiAgICAgICAgY29uc3QgbSA9IG1vaXN0dXJpemUoZm0sIG1vKTtcbiAgICAgICAgc2ZtaW5DYWNoZS5zZXQoa2V5LCBtID8geyBzZm1pbjogc3VyZmFjZUZpcmVNaW4obSwgY2ZnLnNwcmVhZEFkanVzdG1lbnQpLCB3YWY6IHdpbmRBZGp1c3RtZW50RmFjdG9yKG0uZGVsdGEpIH0gOiBudWxsKTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHNmbWluQ2FjaGUuZ2V0KGtleSk7XG4gIH07XG5cbiAgbGV0IGJsb2NrZWRTdGVwcyA9IDAsIHVua25vd25TdGVwcyA9IDAsIGdhdGVkU2xpY2VzID0gMDtcbiAgY29uc3QgZHRNaW4gPSBNYXRoLm1heCgxLCBjZmcudGltZVN0ZXBNaW4pO1xuICBjb25zdCBuVCA9IE1hdGguY2VpbCgoY2ZnLm1heEhvdXJzICogNjApIC8gZHRNaW4pO1xuXG4gIC8vIEEgZmlyZSB3aXRoIG5vIGRldGVjdGVkIGhlYXQgYW55d2hlcmUgaXMgbm90IHNwcmVhZGluZyDigJQgZ2F0ZSBpdCBvdXRyaWdodC5cbiAgLy8gQSBzZWVkIHdpdGggbm8gaGVhdCBuZWFyIGl0IGlzIGRhbXBlZCwgbm90IHplcm9lZDogcGVyLXNlZWQgd2VpZ2h0aW5nIGlzIG5vdFxuICAvLyB5ZXQgdmFsaWRhdGVkICh0aGUgbGl2ZSBWSUlSUyBsYXllciByZXRhaW5zIG9ubHkgfjE4MSBoLCBzbyB0aGUgY29ycHVzXG4gIC8vIGNhbm5vdCBiYWNrdGVzdCBpdCksIHdoZXJlYXMgdGhlIGZpcmUtbGV2ZWwgc2lnbmFsIGlzIDEyLzEyLlxuICBjb25zdCB1c2VBY3QgPSBjZmcudXNlQWN0aXZpdHkgJiYgQXJyYXkuaXNBcnJheShhY3Rpdml0eSkgJiYgYWN0aXZpdHkubGVuZ3RoID09PSByYXlzLmZpbHRlcigocikgPT4gci5raW5kID09PSBcInJpbmdcIikubGVuZ3RoO1xuICAvLyBHYXRlIG9ubHkgd2hlbjogdGhlIHF1ZXJ5IFNVQ0NFRURFRCAoc2VlIGZldGNoSG90c3BvdHMpLCB0aGVyZSBpcyBnZW51aW5lbHlcbiAgLy8gbm8gaGVhdCwgQU5EIHRoZSBmaXJlIGlzIGNvbnRhaW5lZCBlbm91Z2ggdGhhdCBcIm5vIGhlYXRcIiBtZWFucyBcIml0IGlzIG91dFwiXG4gIC8vIHJhdGhlciB0aGFuIFwid2UgaGF2ZSBub3Qgc2VlbiBpdCB5ZXRcIi5cbiAgY29uc3QgY29udGFpbmVkRW5vdWdoID0gY2ZnLmNvbnRhaW5lZFBjdCAhPSBudWxsICYmXG4gICAgY2ZnLmNvbnRhaW5lZFBjdCA+PSBjZmcuYWN0aXZpdHlHYXRlTWluQ29udGFpbm1lbnQ7XG4gIGNvbnN0IGZpcmVJc0NvbGQgPSBjZmcudXNlQWN0aXZpdHkgJiYgY2ZnLmFjdGl2aXR5UmVxdWlyZUhlYXQgJiZcbiAgICBhY3Rpdml0eU9rID09PSB0cnVlICYmIGFjdGl2aXR5ICE9IG51bGwgJiYgYWN0aXZpdHlUb3RhbCA9PT0gMCAmJiBjb250YWluZWRFbm91Z2g7XG4gIGNvbnN0IGFjdGl2aXR5RmFjdG9yID0gKHJheSkgPT4ge1xuICAgIGlmIChmaXJlSXNDb2xkKSByZXR1cm4gMDtcbiAgICBpZiAoIXVzZUFjdCB8fCByYXkuc2VlZEluZGV4ID09IG51bGwpIHJldHVybiAxO1xuICAgIGNvbnN0IGEgPSBhY3Rpdml0eVtyYXkuc2VlZEluZGV4XTtcbiAgICByZXR1cm4gYSAmJiBhLmNvdW50ID4gMCA/IDEgOiBjZmcuYWN0aXZpdHlDb2xkU2VlZEZhY3RvcjtcbiAgfTtcblxuICBjb25zdCByYXlSZXN1bHRzID0gcmF5cy5tYXAoKHJheSkgPT4ge1xuICAgIGNvbnN0IGFjdEYgPSBhY3Rpdml0eUZhY3RvcihyYXkpO1xuICAgIC8vIHRyYWNlW2tdID0gZGlzdGFuY2UgYWR2YW5jZWQgKG0pIGF0IHRpbWUgaypkdE1pbi4gUmVjb3JkaW5nIHRoZSB3aG9sZVxuICAgIC8vIHRyYWNlIG1ha2VzIGJvdGggaXNvY2hyb25lcyBhbmQgYXNzZXQgRVRBcyBwbGFpbiBpbnRlcnBvbGF0aW9uIGluc3RlYWQgb2ZcbiAgICAvLyB0aGUgb2xkIGN1bXVsYXRpdmUtaG91cnMgaW52ZXJzaW9uLlxuICAgIGNvbnN0IHRyYWNlID0gbmV3IEZsb2F0NjRBcnJheShuVCArIDEpO1xuICAgIGNvbnN0IG1heERpc3QgPSByYXkubiAqIHN0ZXBNO1xuICAgIGlmIChhY3RGID09PSAwKSByZXR1cm4geyAuLi5yYXksIHRyYWNlLCBkaXN0TTogMCwgc3RvcHBlZDogXCJuby1oZWF0XCIgfTtcbiAgICBsZXQgZGlzdCA9IDAsIHN0b3BwZWQgPSBudWxsLCBsYXN0Um9zID0gbnVsbDtcbiAgICBsZXQgayA9IDA7XG4gICAgZm9yICg7IGsgPCBuVDsgaysrKSB7XG4gICAgICBjb25zdCB0SHIgPSAoayAqIGR0TWluKSAvIDYwO1xuICAgICAgY29uc3Qgc0lkeCA9IE1hdGguZmxvb3IoZGlzdCAvIHN0ZXBNKTtcbiAgICAgIGlmIChzSWR4ID49IHJheS5uKSB7IHN0b3BwZWQgPSBcInJhZGl1c1wiOyBicmVhazsgfVxuICAgICAgY29uc3QgaWR4ID0gcmF5LmkwICsgc0lkeDtcbiAgICAgIGNvbnN0IGZtID0gZnVlbFtpZHhdO1xuICAgICAgbGV0IHJvcyA9IG51bGwsIGhlYWRSb3MgPSBudWxsO1xuICAgICAgaWYgKGZtID09PSBudWxsKSB7IHVua25vd25TdGVwcysrOyBpZiAoIWNmZy5pZ25vcmVCYXJyaWVycykgeyBzdG9wcGVkID0gXCJuby1kYXRhXCI7IGJyZWFrOyB9IH1cbiAgICAgIGVsc2Uge1xuICAgICAgICBjb25zdCB3ID0gd2luZEF0SG91cih0SHIpO1xuICAgICAgICBjb25zdCBiZWggPSBiZWhhdmlvckZvcihNYXRoLnJvdW5kKGZtKSwgbW9pc3R1cmVTY2FsZSh3LnV0Y0hvdXIpKTtcbiAgICAgICAgaWYgKCFiZWgpIHsgYmxvY2tlZFN0ZXBzKys7IGlmICghY2ZnLmlnbm9yZUJhcnJpZXJzKSB7IHN0b3BwZWQgPSBcIm5vbmJ1cm5hYmxlXCI7IGJyZWFrOyB9IH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgY29uc3Qgc2xvcGVUYW4gPSBNYXRoLnRhbigoc2xvcGVEZWdbaWR4XSA/PyAwKSAqIERFRyk7XG4gICAgICAgICAgY29uc3QgYXNwID0gYXNwZWN0W2lkeF0gPz8gMDtcbiAgICAgICAgICBjb25zdCBmYm1heCA9IHN1cmZhY2VGaXJlQmVoYXZpb3JNYXgoYmVoLnNmbWluLCB3Lm1taW4gKiBiZWgud2FmLCB3LmZyb21EZWcsIHNsb3BlVGFuLCBhc3AsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNmZy51c2VXaW5kTGltaXQsIFwiYmVoYXZlXCIpO1xuICAgICAgICAgIGhlYWRSb3MgPSBmYm1heC5tYXhTcHJlYWRSYXRlO1xuICAgICAgICAgIHJvcyA9IHNwcmVhZFJhdGVJbkRpcmVjdGlvbihmYm1heCwgcmF5LmJlYXJpbmcsIHNsb3BlVGFuLCBhc3ApOyAvLyBtL21pblxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAocm9zICE9PSBudWxsICYmIHJvcyA+PSBjZmcubWluUm9zTW1pbikgbGFzdFJvcyA9IHJvcztcbiAgICAgIC8vIGVudmVsb3BlIG1vZGUgY3Jvc3NlcyBiYXJyaWVycyBhdCB0aGUgbGFzdCBnb29kIHJhdGU7IG90aGVyd2lzZSBhXG4gICAgICAvLyBiYXJyaWVyIHRoZSByYXkgaXMgc3RhbmRpbmcgb24gbWVhbnMgaXQgY2FuIG5ldmVyIG1vdmUgYWdhaW5cbiAgICAgIGNvbnN0IHJhd1JvcyA9IHJvcyAhPT0gbnVsbCA/IHJvcyA6IChjZmcuaWdub3JlQmFycmllcnMgPyBsYXN0Um9zIDogbnVsbCk7XG4gICAgICBpZiAocmF3Um9zID09PSBudWxsKSB7IHN0b3BwZWQgPSBzdG9wcGVkIHx8IFwic3RhbGxlZFwiOyBicmVhazsgfVxuXG4gICAgICAvLyBnYXRlczogYWJzb2x1dGUgZmxvb3IsIHRoZW4gcmF0ZSByZWxhdGl2ZSB0byB0aGlzIGNlbGwncyBoZWFkIHJhdGVcbiAgICAgIGNvbnN0IGJlbG93Rmxvb3IgPSByYXdSb3MgPCBjZmcubWluUm9zTW1pbjtcbiAgICAgIGNvbnN0IGJlbG93U2hhcmUgPSBoZWFkUm9zICE9IG51bGwgJiYgY2ZnLm1pblJvc0ZyYWN0aW9uID4gMCAmJiByYXdSb3MgPCBjZmcubWluUm9zRnJhY3Rpb24gKiBoZWFkUm9zO1xuICAgICAgY29uc3QgdXNlUm9zID0gKGJlbG93Rmxvb3IgfHwgYmVsb3dTaGFyZSkgPyAwIDogcmF3Um9zICogYWN0RjtcbiAgICAgIGlmICh1c2VSb3MgPT09IDApIGdhdGVkU2xpY2VzKys7XG5cbiAgICAgIGRpc3QgKz0gdXNlUm9zICogZHRNaW47IC8vIG1cbiAgICAgIC8vIG5ldmVyIGFkdmFuY2UgcGFzdCB0aGUgc2FtcGxlZCBleHRlbnQg4oCUIHRoZSBmdWVsL3Nsb3BlL2FzcGVjdCBhcnJheXNcbiAgICAgIC8vIG9ubHkgY292ZXIgcmF5Lm4gc3RlcHMsIHNvIGFueXRoaW5nIGJleW9uZCBpcyB1bnN1cHBvcnRlZCBleHRyYXBvbGF0aW9uXG4gICAgICBpZiAoZGlzdCA+PSBtYXhEaXN0KSB7IGRpc3QgPSBtYXhEaXN0OyB0cmFjZVtrICsgMV0gPSBkaXN0OyBzdG9wcGVkID0gXCJyYWRpdXNcIjsgaysrOyBicmVhazsgfVxuICAgICAgdHJhY2VbayArIDFdID0gZGlzdDtcbiAgICB9XG4gICAgLy8gZnJlZXplIHRoZSByZW1haW5pbmcgdHJhY2UgYXQgdGhlIGZhcnRoZXN0IHBvaW50IHJlYWNoZWRcbiAgICBmb3IgKGxldCBqID0gayArIDE7IGogPD0gblQ7IGorKykgdHJhY2Vbal0gPSBkaXN0O1xuICAgIGlmICghc3RvcHBlZCAmJiBkaXN0ID09PSAwKSBzdG9wcGVkID0gXCJuby1hZHZhbmNlXCI7XG4gICAgcmV0dXJuIHsgLi4ucmF5LCB0cmFjZSwgZGlzdE06IGRpc3QsIHN0b3BwZWQgfTtcbiAgfSk7XG5cbiAgLy8gaXNvY2hyb25lIHJpbmdzOiBpbnRlcnBvbGF0ZSB0aGUgZGlzdGFuY2UgdHJhY2UgYXQgaG91ciBoXG4gIGNvbnN0IHBvc0F0ID0gKHJheSwgaCkgPT4ge1xuICAgIGNvbnN0IHggPSAoaCAqIDYwKSAvIGR0TWluO1xuICAgIGlmICh4IDw9IDApIHJldHVybiAwO1xuICAgIGlmICh4ID49IG5UKSByZXR1cm4gcmF5LnRyYWNlW25UXTtcbiAgICBjb25zdCBsbyA9IE1hdGguZmxvb3IoeCksIGYgPSB4IC0gbG87XG4gICAgcmV0dXJuIHJheS50cmFjZVtsb10gKyBmICogKHJheS50cmFjZVtsbyArIDFdIC0gcmF5LnRyYWNlW2xvXSk7XG4gIH07XG4gIC8qKiBGaXJzdCB0aW1lIChob3VycykgdGhlIHJheSByZWFjaGVkIGB0YXJnZXRNYCwgb3IgbnVsbCB3aXRoaW4gdGhlIHdpbmRvdy4gKi9cbiAgY29uc3QgdGltZVRvRGlzdCA9IChyYXksIHRhcmdldE0pID0+IHtcbiAgICBpZiAocmF5LnRyYWNlW25UXSA8IHRhcmdldE0pIHJldHVybiBudWxsO1xuICAgIGZvciAobGV0IGogPSAxOyBqIDw9IG5UOyBqKyspIHtcbiAgICAgIGlmIChyYXkudHJhY2Vbal0gPj0gdGFyZ2V0TSkge1xuICAgICAgICBjb25zdCBkMCA9IHJheS50cmFjZVtqIC0gMV0sIGQxID0gcmF5LnRyYWNlW2pdO1xuICAgICAgICBjb25zdCBmID0gZDEgPiBkMCA/ICh0YXJnZXRNIC0gZDApIC8gKGQxIC0gZDApIDogMDtcbiAgICAgICAgcmV0dXJuICgoaiAtIDEgKyBmKSAqIGR0TWluKSAvIDYwO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfTtcbiAgY29uc3QgaXNvY2hyb25lcyA9IGNmZy5pc29jaHJvbmVIb3Vycy5maWx0ZXIoKGgpID0+IGggPD0gY2ZnLm1heEhvdXJzKS5tYXAoKGgpID0+ICh7XG4gICAgaG91cjogaCxcbiAgICByaW5nOiByYXlSZXN1bHRzLmZpbHRlcigocikgPT4gci5raW5kID09PSBcInJpbmdcIikubWFwKChyKSA9PiB7XG4gICAgICBjb25zdCBkID0gcG9zQXQociwgaCk7XG4gICAgICBjb25zdCBvbGF0ID0gci5vbGF0ID8/IG9yaWdpbi5sYXQsIG9sb24gPSByLm9sb24gPz8gb3JpZ2luLmxvbjtcbiAgICAgIGNvbnN0IFtsYSwgbG9dID0gZGVzdGluYXRpb24ob2xhdCwgb2xvbiwgci5iZWFyaW5nLCBkKTtcbiAgICAgIC8vIGNhcnJ5IHRoZSByYXkgb3JpZ2luIHNvIGEgYmFuZCBjYW4gYmUgcmVzY2FsZWQgZnJvbSB0aGUgcmluZyBhbG9uZVxuICAgICAgLy8gKHBlcmltZXRlciBtb2RlIG1hcmNoZXMgZXZlcnkgc2VlZCBmcm9tIGl0cyBvd24gb3JpZ2luLCBzbyBhIHNpbmdsZVxuICAgICAgLy8gZmlyZS1sZXZlbCBvcmlnaW4gaXMgbm90IGVub3VnaCB0byByZS1wcm9qZWN0IGEgc2NhbGVkIGRpc3RhbmNlKVxuICAgICAgcmV0dXJuIHsgYmVhcmluZzogci5iZWFyaW5nLCBkaXN0X2ttOiBkIC8gMTAwMCwgbGF0OiBsYSwgbG9uOiBsbywgb2xhdCwgb2xvbiB9O1xuICAgIH0pLFxuICB9KSk7XG5cbiAgLy8gYXNzZXQgRVRBcyBhbG9uZyB0aGVpciBkZWRpY2F0ZWQgcmF5c1xuICBjb25zdCBhc3NldHMgPSAoZGF0YS5hc3NldHNJblJhbmdlIHx8IFtdKS5tYXAoKGEpID0+IHtcbiAgICBjb25zdCByYXkgPSByYXlSZXN1bHRzLmZpbmQoKHIpID0+IHIua2luZCA9PT0gXCJhc3NldFwiICYmIHIuYXNzZXQgPT09IGEubmFtZSk7XG4gICAgY29uc3QgZXRhID0gcmF5ID8gdGltZVRvRGlzdChyYXksIGEuZGlzdE0pIDogbnVsbDtcbiAgICByZXR1cm4geyAuLi5hLCBkaXN0X2ttOiBNYXRoLnJvdW5kKGEuZGlzdE0gLyAxMDApIC8gMTAsXG4gICAgICAgICAgICAgZXRhX2hyOiBldGEgIT09IG51bGwgPyBNYXRoLnJvdW5kKGV0YSAqIDEwKSAvIDEwIDogbnVsbCxcbiAgICAgICAgICAgICBibG9ja2VkOiBldGEgPT09IG51bGwgPyAocmF5Py5zdG9wcGVkIHx8IFwib3V0LW9mLXdpbmRvd1wiKSA6IG51bGwgfTtcbiAgfSkuc29ydCgoeCwgeSkgPT4gKHguZXRhX2hyID8/IDFlOSkgLSAoeS5ldGFfaHIgPz8gMWU5KSk7XG5cbiAgY29uc3QgcmluZ1JheXMgPSByYXlSZXN1bHRzLmZpbHRlcigocikgPT4gci5raW5kID09PSBcInJpbmdcIik7XG4gIGNvbnN0IGFkdmFuY2VkID0gcmluZ1JheXMuZmlsdGVyKChyKSA9PiByLmRpc3RNID4gMjUwKS5sZW5ndGg7XG4gIGNvbnN0IHJ1blJlY29yZCA9IHtcbiAgICBjb25lX3ZlcnNpb246IENPTkVfVkVSU0lPTiwgZW5naW5lX3ZlcnNpb246IEVOR0lORV9WRVJTSU9OLFxuICAgIGdlbmVyYXRlZF9hdDogbmV3IERhdGUoKS50b0lTT1N0cmluZygpLCBkYXRhX2ZldGNoZWRfYXQ6IGRhdGEuZmV0Y2hlZEF0LFxuICAgIG1vZGU6IGRhdGEucGVyaW1ldGVyU2VlZHMgPyBcInBlcmltZXRlclwiIDogXCJwb2ludFwiLFxuICAgIG9yaWdpbixcbiAgICB3aW5kOiB7XG4gICAgICBtcGg6IHdpbmQubXBoLCBkcml2ZV9tcGg6IGRyaXZlTXBoLCBiYW5kOiBjZmcudXNlR3VzdHMgPyBcImd1c3RcIiA6IFwic3VzdGFpbmVkXCIsXG4gICAgICBmcm9tX2RlZzogd2luZC5mcm9tRGVnLCBzb3VyY2U6IHdpbmQuY29tcGFzcyA9PT0gXCJvdmVycmlkZVwiID8gXCJvdmVycmlkZVwiIDogXCJOV1MgaG91cmx5IGZvcmVjYXN0XCIsXG4gICAgICBuZWFyOiB3aW5kLnBsYWNlLFxuICAgICAgLy8gdGhlIGhvdXJseSBzZXJpZXMgaXMgd2hhdCBhY3R1YWxseSBkcm92ZSB0aGUgbWFyY2gg4oCUIHN0b3JlIGl0IHNvIGFcbiAgICAgIC8vIHN0b3JlZCBwcmVkaWN0aW9uIHN0YXlzIHJlcGxheWFibGUgb2ZmbGluZVxuICAgICAgc2VyaWVzOiBzZXJpZXMgPyBzZXJpZXMubWFwKChzKSA9PiAoeyBob3VyOiBzLmhvdXIsIG1waDogcy5tcGgsIGd1c3RNcGg6IHMuZ3VzdE1waCwgZnJvbURlZzogcy5mcm9tRGVnIH0pKSA6IG51bGwsXG4gICAgICBpbnRlZ3JhdGlvbjogc2VyaWVzID8gXCJob3VybHkgc2VyaWVzXCIgOiBcInNpbmdsZSB2ZWN0b3JcIixcbiAgICAgIG1lYW5fbXBoOiB3aW5kLm1lYW5NcGggPz8gbnVsbCxcbiAgICB9LFxuICAgIHNwcmVhZF9hZGp1c3RtZW50OiBjZmcuc3ByZWFkQWRqdXN0bWVudCxcbiAgICBtb2lzdHVyZV9zY2VuYXJpbzogY2ZnLm1vaXN0dXJlLFxuICAgIGZ1ZWxzX3NvdXJjZTogXCJMQU5ERklSRSBMRjIwMjQgRkJGTTQwIENPTlVTICgzMCBtKVwiLCB0b3BvX3NvdXJjZTogXCJMQU5ERklSRSBMRjIwMjAgU2xwRC9Bc3BcIixcbiAgICByYXlzOiByYXlzLmxlbmd0aCwgc3RlcF9tOiBzdGVwTSwgbWF4X3JhZGl1c19rbTogY2ZnLm1heFJhZGl1c0ttLCBtYXhfaG91cnM6IGNmZy5tYXhIb3VycyxcbiAgICB0aW1lX3N0ZXBfbWluOiBkdE1pbixcbiAgICAvLyBvYnNlcnZlZCBhY3Rpdml0eSwgbm90IGEgY29uZmlnIGtub2Ig4oCUIHRoaXMgaXMgd2hhdCBkZWNpZGVzIHdoZXRoZXIgdGhlXG4gICAgLy8gZmlyZSBpcyB0cmVhdGVkIGFzIGJ1cm5pbmcgYXQgYWxsXG4gICAgYWN0aXZpdHk6IGNmZy51c2VBY3Rpdml0eSA/IHtcbiAgICAgIHF1ZXJ5X29rOiBhY3Rpdml0eU9rID09PSB0cnVlLFxuICAgICAgaG90c3BvdHM6IGFjdGl2aXR5VG90YWwgPz8gMCwgaG91cnM6IGNmZy5hY3Rpdml0eUhvdXJzLCByYWRpdXNfa206IGNmZy5hY3Rpdml0eVJhZGl1c0ttLFxuICAgICAgc2VlZHNfd2l0aF9oZWF0OiB1c2VBY3QgPyBhY3Rpdml0eS5maWx0ZXIoKGEpID0+IGEuY291bnQgPiAwKS5sZW5ndGggOiBudWxsLFxuICAgICAgY29sZF9zZWVkX2ZhY3RvcjogY2ZnLmFjdGl2aXR5Q29sZFNlZWRGYWN0b3IsIGZpcmVfZ2F0ZWRfY29sZDogZmlyZUlzQ29sZCxcbiAgICAgIGNvbnRhaW5lZF9wY3Q6IGNmZy5jb250YWluZWRQY3QgPz8gbnVsbCwgZ2F0ZV9taW5fY29udGFpbm1lbnQ6IGNmZy5hY3Rpdml0eUdhdGVNaW5Db250YWlubWVudCxcbiAgICB9IDogZmFsc2UsXG4gICAgY29uZmlnOiB7XG4gICAgICBpZ25vcmVfYmFycmllcnM6IGNmZy5pZ25vcmVCYXJyaWVycywgdXNlX2d1c3RzOiBjZmcudXNlR3VzdHMsIHVzZV93aW5kX2xpbWl0OiBjZmcudXNlV2luZExpbWl0LFxuICAgICAgdXNlX3dpbmRfc2VyaWVzOiBjZmcudXNlV2luZFNlcmllcywgbWluX3Jvc19tbWluOiBjZmcubWluUm9zTW1pbixcbiAgICAgIG1pbl9yb3NfZnJhY3Rpb246IGNmZy5taW5Sb3NGcmFjdGlvbiwgaXNvY2hyb25lX2hvdXJzOiBjZmcuaXNvY2hyb25lSG91cnMsXG4gICAgICBkaXVybmFsX21vaXN0dXJlOiBjZmcuZGl1cm5hbE1vaXN0dXJlICYmIHNlcmllcz8uc29tZSgocykgPT4gcy51dGNIb3VyICE9IG51bGwpXG4gICAgICAgID8geyBmYWN0b3I6IGNmZy5kaXVybmFsTW9pc3R1cmVGYWN0b3IsIGNhcDogY2ZnLmRpdXJuYWxNb2lzdHVyZUNhcCB9IDogZmFsc2UsXG4gICAgICBwZXJpbWV0ZXJfc2VlZHM6IGRhdGEucGVyaW1ldGVyU2VlZHM/Lmxlbmd0aCA/PyBudWxsLFxuICAgIH0sXG4gICAgbm9uYnVybmFibGVfcmF5X3N0b3BzOiByYXlSZXN1bHRzLmZpbHRlcigocikgPT4gci5zdG9wcGVkID09PSBcIm5vbmJ1cm5hYmxlXCIpLmxlbmd0aCxcbiAgICBzdGFsbGVkX3JheV9zdG9wczogcmF5UmVzdWx0cy5maWx0ZXIoKHIpID0+IHIuc3RvcHBlZCA9PT0gXCJzdGFsbGVkXCIpLmxlbmd0aCxcbiAgICBub19kYXRhX3N0b3BzOiByYXlSZXN1bHRzLmZpbHRlcigocikgPT4gci5zdG9wcGVkID09PSBcIm5vLWRhdGFcIikubGVuZ3RoLFxuICAgIG5vX2FkdmFuY2VfcmF5czogcmF5UmVzdWx0cy5maWx0ZXIoKHIpID0+IHIuc3RvcHBlZCA9PT0gXCJuby1hZHZhbmNlXCIpLmxlbmd0aCxcbiAgICByYWRpdXNfY2FwcGVkX3JheXM6IHJheVJlc3VsdHMuZmlsdGVyKChyKSA9PiByLnN0b3BwZWQgPT09IFwicmFkaXVzXCIpLmxlbmd0aCxcbiAgICBub25idXJuYWJsZV9zdGVwczogYmxvY2tlZFN0ZXBzLCBub19kYXRhX3N0ZXBzOiB1bmtub3duU3RlcHMsIGdhdGVkX3NsaWNlczogZ2F0ZWRTbGljZXMsXG4gICAgLy8gd2hhdCBmcmFjdGlvbiBvZiB0aGUgcGVyaW1ldGVyIHRoZSBtb2RlbCBzYXlzIGlzIHJ1bm5pbmcg4oCUIHRoZSBhdWRpdFxuICAgIC8vIG1lYXN1cmVkIH4xOSUgYWN0dWFsbHkgYWN0aXZlIGFnYWluc3QgfjgwJSBwcmVkaWN0ZWRcbiAgICBhY3RpdmVfcmluZ19yYXlzOiBhZHZhbmNlZCwgcmluZ19yYXlzOiByaW5nUmF5cy5sZW5ndGgsXG4gICAgYWN0aXZlX2ZyYWN0aW9uOiByaW5nUmF5cy5sZW5ndGggPyBNYXRoLnJvdW5kKChhZHZhbmNlZCAvIHJpbmdSYXlzLmxlbmd0aCkgKiAxMDAwKSAvIDEwMDAgOiBudWxsLFxuICAgIGNhdmVhdHM6IFwiU3VyZmFjZSBzcHJlYWQgb25seSAoUm90aGVybWVsL0FsYmluaSB2aWEgcHlyZXRlY2huaWNzLXZlcmlmaWVkIGVuZ2luZSkuIE5vIHNwb3R0aW5nLCBjcm93bmluZywgb3Igc3VwcHJlc3Npb24uIFBsYW5uaW5nIGJhbmRzLCBub3QgZmlyZSBiZWhhdmlvciBmb3JlY2FzdGluZy5cIixcbiAgfTtcblxuICAvLyBgdHJhY2VgIGlzIGEgRmxvYXQ2NEFycmF5IHBlciByYXkg4oCUIHVzZWZ1bCBpbnRlcm5hbGx5LCBmYXIgdG9vIGhlYXZ5IHRvXG4gIC8vIHNoaXAgaW4gYSBKU09OIHJlc3VsdCBvciBhIHdpZGdldCBwYXlsb2FkXG4gIGNvbnN0IHJheXNPdXQgPSByYXlSZXN1bHRzLm1hcCgoeyB0cmFjZSwgLi4uciB9KSA9PiAoeyAuLi5yLCBkaXN0X2ttOiByLmRpc3RNIC8gMTAwMCB9KSk7XG4gIHJldHVybiB7IG9yaWdpbiwgd2luZCwgaXNvY2hyb25lcywgYXNzZXRzLCByYXlzOiByYXlzT3V0LCBydW5SZWNvcmQgfTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJ1bkNvbmUobGF0LCBsb24sIGNvbmZpZyA9IHt9KSB7XG4gIGNvbnN0IGRhdGEgPSBhd2FpdCBmZXRjaEZpcmVEYXRhKGxhdCwgbG9uLCBjb25maWcpO1xuICByZXR1cm4gY29tcHV0ZUNvbmUoZGF0YSwgY29uZmlnKTtcbn1cblxuLyoqXG4gKiBBQ1RJVkUtZmlyZSBtb2RlOiBzZWVkIHRoZSBtYXJjaCBmcm9tIHRoZSBDVVJSRU5UIHBlcmltZXRlciBpbnN0ZWFkIG9mIGFcbiAqIHBvaW50LiBTZWVkcyA9IHNpbXBsaWZpZWQgcGVyaW1ldGVyIHZlcnRpY2VzIChpbiBvcmRlcik7IGVhY2ggbWFyY2hlc1xuICogT1VUV0FSRCAoYmVhcmluZyBmcm9tIHBlcmltZXRlciBjZW50cm9pZCB0aHJvdWdoIHRoZSBzZWVkKS4gVGhlIGhvdXItaFxuICogXCJpc29jaHJvbmVcIiBpcyB0aGVuIHRoZSBQUkVESUNURUQgUEVSSU1FVEVSIGF0ICtoIGhvdXJzIChidXJuZWQgaW50ZXJpb3JcbiAqIGNvbnRyaWJ1dGVzIG5vdGhpbmcg4oCUIHJheXMgc3RhcnQgYXQgdGhlIGZpcmUgZWRnZSkuIEFzc2V0cyBnZXQgYSBkZWRpY2F0ZWRcbiAqIHJheSBmcm9tIHRoZWlyIG5lYXJlc3Qgc2VlZC4gVGhpcyBpcyBhbHNvIHRoZSBkYWlseSBzZWxmLXZhbGlkYXRpb24gbG9vcDpcbiAqIHByZWRpY3QgdG9tb3Jyb3cncyBwZXJpbWV0ZXIgZnJvbSB0b2RheSdzLCBzY29yZSBhZ2FpbnN0IHRvbW9ycm93J3MgYWN0dWFsLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmV0Y2hQZXJpbWV0ZXJEYXRhKHJpbmdzLCBjb25maWcgPSB7fSkge1xuICBjb25zdCBjZmcgPSB7IC4uLkRFRkFVTFRfQ09ORV9DT05GSUcsIC4uLmNvbmZpZyB9O1xuICBjb25zdCBsb2cgPSBjZmcudmVyYm9zZSA/ICguLi5hKSA9PiBjb25zb2xlLmxvZyguLi5hKSA6ICgpID0+IHt9O1xuICBjb25zdCB0YXJnZXRTZWVkcyA9IGNmZy5wZXJpbWV0ZXJTZWVkcyA/PyA0ODtcbiAgLy8gMC4zLjA6IHNlZWQgcGVyIHJpbmcgYnkgQVJDIExFTkdUSCBhbG9uZyB0aGUgT1VURVIgcmluZ3Mgb25seSwgYW5kIGFpbSBlYWNoXG4gIC8vIHJheSBhbG9uZyB0aGUgbG9jYWwgb3V0d2FyZCBOT1JNQUwuXG4gIC8vXG4gIC8vIFRoZSAwLjIuMCB2ZXJzaW9uIGRpZCBgcmluZ3MuZmxhdCgpYCBhbmQgZXZlcnktbnRoLXZlcnRleCwgdGhlbiBhaW1lZCBlYWNoXG4gIC8vIHJheSBmcm9tIHRoZSBtZWFuIG9mIHRoZSBzdXJ2aXZpbmcgc2VlZHMgdGhyb3VnaCB0aGUgc2VlZC4gVGhyZWUgcHJvYmxlbXMsXG4gIC8vIGFsbCBvZiB3aGljaCB0aGUgNjEtZGF5IGF1ZGl0IGNoYXJnZWQgZm9yOlxuICAvLyAgIC0gZmxhdHRlbmluZyBtZXJnZXMgbXVsdGlwYXJ0IGZpcmVzIEFORCBpbnRlcmlvciBob2xlcywgc28gaG9sZXMgbWFyY2hlZFxuICAvLyAgICAgb3V0d2FyZCBpbnRvIGFscmVhZHktYnVybmVkIGdyb3VuZDtcbiAgLy8gICAtIG50aC12ZXJ0ZXggc2FtcGxpbmcgcHV0IG1vc3Qgc2VlZHMgd2hlcmV2ZXIgdGhlIHBvbHlnb24gaGFwcGVuZWQgdG8gYmVcbiAgLy8gICAgIHZlcnRleC1kZW5zZSwgd2hpY2ggYWxzbyBkcmFnZ2VkIHRoYXQgXCJjZW50cm9pZFwiIG9mZiB0cnVlO1xuICAvLyAgIC0gYSBjZW50cm9pZC1yYWRpYWwgYmVhcmluZyBpcyBvbmx5IG91dHdhcmQgb24gYSBjb252ZXggYmxvYi4gQ3Jvc3N3aGl0ZSdzXG4gIC8vICAgICBwZXJpbWV0ZXIgaXMgMTk0IHJpbmdzIHdpdGggMTQgaG9sZXM7IGl0cyB3b3JzdCBkYXlzIHNjb3JlZCAxNzctMTc5IGRlZ1xuICAvLyAgICAgb2YgZGlyZWN0aW9uYWwgZXJyb3IuXG4gIGNvbnN0IHsgc2VlZHMsIGJlYXJpbmdzOiBzZWVkQmVhcmluZ3MsIGNlbnRyb2lkIH0gPSBwZXJpbWV0ZXJTZWVkUmF5cyhyaW5ncywgdGFyZ2V0U2VlZHMpO1xuICBjb25zdCBjTGF0ID0gY2VudHJvaWRbMV0sIGNMb24gPSBjZW50cm9pZFswXTtcblxuICBjb25zdCByYXlzID0gc2VlZHMubWFwKCh2LCBpKSA9PiAoe1xuICAgIGtpbmQ6IFwicmluZ1wiLCBzZWVkSW5kZXg6IGksIG9sYXQ6IHZbMV0sIG9sb246IHZbMF0sXG4gICAgYmVhcmluZzogc2VlZEJlYXJpbmdzW2ldLCAvLyBsb2NhbCBvdXR3YXJkIG5vcm1hbFxuICB9KSk7XG4gIGNvbnN0IGFzc2V0c0luUmFuZ2UgPSBbXTtcbiAgZm9yIChjb25zdCBhIG9mIGNmZy5hc3NldHMgfHwgW10pIHtcbiAgICAvLyBuZWFyZXN0IHNlZWQgPSBzcHJlYWQgc291cmNlIHRvd2FyZCB0aGlzIGFzc2V0XG4gICAgbGV0IGJlc3QgPSBudWxsO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2VlZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHYgPSBzZWVkc1tpXTtcbiAgICAgIGNvbnN0IGQgPSBoYXZlcnNpbmVNKHZbMV0sIHZbMF0sIGEubGF0LCBhLmxvbik7XG4gICAgICBpZiAoIWJlc3QgfHwgZCA8IGJlc3QuZCkgYmVzdCA9IHsgdiwgZCwgaSB9O1xuICAgIH1cbiAgICBpZiAoYmVzdCAmJiBiZXN0LmQgPD0gY2ZnLm1heFJhZGl1c0ttICogMTAwMCkge1xuICAgICAgYXNzZXRzSW5SYW5nZS5wdXNoKHsgLi4uYSwgZGlzdE06IGJlc3QuZCwgYmVhcmluZzogYmVhcmluZ0RlZyhiZXN0LnZbMV0sIGJlc3QudlswXSwgYS5sYXQsIGEubG9uKSB9KTtcbiAgICAgIC8vIHNlZWRJbmRleCBzbyBhbiBhc3NldCByYXkgaW5oZXJpdHMgaXRzIHNvdXJjZSBzZWN0b3IncyBhY3Rpdml0eSBkYW1waW5nXG4gICAgICByYXlzLnB1c2goeyBraW5kOiBcImFzc2V0XCIsIGFzc2V0OiBhLm5hbWUsIG9sYXQ6IGJlc3QudlsxXSwgb2xvbjogYmVzdC52WzBdLFxuICAgICAgICAgICAgICAgICAgc2VlZEluZGV4OiBiZXN0LmksXG4gICAgICAgICAgICAgICAgICBiZWFyaW5nOiBiZWFyaW5nRGVnKGJlc3QudlsxXSwgYmVzdC52WzBdLCBhLmxhdCwgYS5sb24pIH0pO1xuICAgIH1cbiAgfVxuXG4gIC8vIHJldXNlIGZldGNoRmlyZURhdGEncyBzYW1wbGluZyBieSBoYW5kaW5nIGl0IHByZWJ1aWx0IHJheXMgdmlhIGEgc2hpbVxuICBjb25zdCBuU3RlcHMgPSBNYXRoLmNlaWwoKGNmZy5tYXhSYWRpdXNLbSAqIDEwMDApIC8gY2ZnLnN0ZXBNKTtcbiAgY29uc3QgcG9pbnRzID0gW107XG4gIGZvciAoY29uc3QgcmF5IG9mIHJheXMpIHtcbiAgICByYXkuaTAgPSBwb2ludHMubGVuZ3RoO1xuICAgIGZvciAobGV0IHMgPSAxOyBzIDw9IG5TdGVwczsgcysrKSBwb2ludHMucHVzaChkZXN0aW5hdGlvbihyYXkub2xhdCwgcmF5Lm9sb24sIHJheS5iZWFyaW5nLCBzICogY2ZnLnN0ZXBNKSk7XG4gICAgcmF5Lm4gPSBuU3RlcHM7XG4gIH1cbiAgaWYgKGNmZy52ZXJib3NlKSBjb25zb2xlLmxvZyhgcGVyaW1ldGVyIG1vZGU6ICR7c2VlZHMubGVuZ3RofSBzZWVkcyArICR7YXNzZXRzSW5SYW5nZS5sZW5ndGh9IGFzc2V0IHJheXMgPSAke3BvaW50cy5sZW5ndGh9IHNhbXBsZSBwb2ludHNgKTtcbiAgY29uc3QgW2Z1ZWwsIHNsb3BlRGVnLCBhc3BlY3RdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgIHNhbXBsZVNlcnZpY2UoTEFOREZJUkUuZnVlbCwgcG9pbnRzKSxcbiAgICBzYW1wbGVTZXJ2aWNlKExBTkRGSVJFLnNsb3BlRGVnLCBwb2ludHMpLFxuICAgIHNhbXBsZVNlcnZpY2UoTEFOREZJUkUuYXNwZWN0LCBwb2ludHMpLFxuICBdKTtcbiAgY29uc3Qgd2luZCA9IGNmZy53aW5kT3ZlcnJpZGVcbiAgICA/IHsgLi4ub3ZlcnJpZGVXaW5kKGNmZy53aW5kT3ZlcnJpZGUpLCBjb21wYXNzOiBcIm92ZXJyaWRlXCIsIHBsYWNlOiBudWxsIH1cbiAgICA6IGF3YWl0IHdpbmRBdE9yaWdpbihjTGF0LCBjTG9uKTtcbiAgLy8gb2JzZXJ2ZWQgYWN0aXZpdHk6IHJlY2VudCBzYXRlbGxpdGUgaGVhdCBhcm91bmQgdGhlIHBlcmltZXRlclxuICBsZXQgYWN0aXZpdHkgPSBudWxsLCBhY3Rpdml0eVRvdGFsID0gMCwgYWN0aXZpdHlPayA9IGZhbHNlO1xuICBpZiAoY2ZnLnVzZUFjdGl2aXR5KSB7XG4gICAgbGV0IHcgPSAxODAsIHNvID0gOTAsIGUgPSAtMTgwLCBubyA9IC05MDtcbiAgICBmb3IgKGNvbnN0IHYgb2Ygc2VlZHMpIHtcbiAgICAgIGlmICh2WzBdIDwgdykgdyA9IHZbMF07IGlmICh2WzBdID4gZSkgZSA9IHZbMF07XG4gICAgICBpZiAodlsxXSA8IHNvKSBzbyA9IHZbMV07IGlmICh2WzFdID4gbm8pIG5vID0gdlsxXTtcbiAgICB9XG4gICAgY29uc3QgcGFkID0gY2ZnLmFjdGl2aXR5UmFkaXVzS20gLyAxMTE7XG4gICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2hIb3RzcG90cyhbdyAtIHBhZCwgc28gLSBwYWQsIGUgKyBwYWQsIG5vICsgcGFkXSwgY2ZnLmFjdGl2aXR5SG91cnMsIGNmZy5hY3Rpdml0eUFzT2YgPz8gbnVsbCk7XG4gICAgYWN0aXZpdHlPayA9IHJlcy5vaztcbiAgICBhY3Rpdml0eVRvdGFsID0gcmVzLmhvdHNwb3RzLmxlbmd0aDtcbiAgICBhY3Rpdml0eSA9IHJlcy5vayA/IHNlZWRBY3Rpdml0eShzZWVkcywgcmVzLmhvdHNwb3RzLCBjZmcuYWN0aXZpdHlSYWRpdXNLbSkgOiBudWxsO1xuICAgIGxvZyhyZXMub2tcbiAgICAgID8gYGFjdGl2aXR5OiAke2FjdGl2aXR5VG90YWx9IFZJSVJTIGhvdHNwb3QocykgaW4gdGhlIGxhc3QgJHtjZmcuYWN0aXZpdHlIb3Vyc30gaDsgYCArXG4gICAgICAgIGAke2FjdGl2aXR5LmZpbHRlcigoYSkgPT4gYS5jb3VudCA+IDApLmxlbmd0aH0vJHtzZWVkcy5sZW5ndGh9IHNlZWRzIGhhdmUgaGVhdCB3aXRoaW4gJHtjZmcuYWN0aXZpdHlSYWRpdXNLbX0ga21gXG4gICAgICA6IFwiYWN0aXZpdHk6IFZJSVJTIHF1ZXJ5IEZBSUxFRCDigJQgYWN0aXZpdHkgZ2F0aW5nIGRpc2FibGVkIGZvciB0aGlzIHJ1blwiKTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgb3JpZ2luOiB7IGxhdDogY0xhdCwgbG9uOiBjTG9uIH0sIHJheXMsIG5TdGVwcywgc3RlcE06IGNmZy5zdGVwTSxcbiAgICBmdWVsLCBzbG9wZURlZywgYXNwZWN0LCB3aW5kLCBhc3NldHNJblJhbmdlLFxuICAgIHBlcmltZXRlclNlZWRzOiBzZWVkcywgYWN0aXZpdHksIGFjdGl2aXR5VG90YWwsIGFjdGl2aXR5T2ssXG4gICAgZmV0Y2hlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBydW5QZXJpbWV0ZXJDb25lKHJpbmdzLCBjb25maWcgPSB7fSkge1xuICBjb25zdCBkYXRhID0gYXdhaXQgZmV0Y2hQZXJpbWV0ZXJEYXRhKHJpbmdzLCBjb25maWcpO1xuICBjb25zdCByZXMgPSBjb21wdXRlQ29uZShkYXRhLCBjb25maWcpO1xuICAvLyAwLjMuMDogaGFuZCBiYWNrIHRoZSBzZWVkIGdlb21ldHJ5LiBXaXRob3V0IGl0IGEgY2FsbGVyIGNhbm5vdCB0ZWxsIHdoaWNoXG4gIC8vIHByZWRpY3RlZCByaW5nIHBvaW50IGNhbWUgZnJvbSB3aGljaCBwZXJpbWV0ZXIgcG9pbnQsIHdoaWNoIGlzIGV4YWN0bHkgd2hhdFxuICAvLyBwZXItc2VjdG9yIHNjb3JpbmcgbmVlZHMuXG4gIHJldHVybiB7IC4uLnJlcywgcGVyaW1ldGVyU2VlZHM6IGRhdGEucGVyaW1ldGVyU2VlZHMgfTtcbn1cblxuLyoqIElzb2Nocm9uZSByaW5ncyArIG9yaWdpbiBhcyBHZW9KU09OIChmb3IgbWFwIGRpc3BsYXkgLyB2YWxpZGF0aW9uIG92ZXJsYXlzKS4gKi9cbi8qKlxuICogUmVzY2FsZSBhIHJlc3VsdCdzIGlzb2Nocm9uZXMgYnkgYSBkaXN0YW5jZSBtdWx0aXBsaWVyIOKAlCBob3cgdGhlIG1lYXN1cmVkXG4gKiBleGNlZWRhbmNlIGJhbmRzIChCQU5EUykgYXJlIHByb2R1Y2VkLlxuICpcbiAqIEJhbmRzIHVzZWQgdG8gYmUgYSBzZWNvbmQgYW5kIHRoaXJkIGZ1bGwgY29tcHV0ZUNvbmUgd2l0aCBndXN0cywgYmFycmllcnNcbiAqIGNyb3NzZWQgYW5kIGEgaGFuZC1zZXQgc3ByZWFkQWRqdXN0bWVudCAxLjUuIFRoYXQgd2FzIGFzc2VydGVkLCBub3QgbWVhc3VyZWQsXG4gKiBhbmQgaXQgY29zdCB0aHJlZSBjb25lIHJ1bnMuIEJBTkRTIG11bHRpcGxpZXJzIHdlcmUgZml0dGVkIG9uIGFjdHVhbC9wcmVkaWN0ZWRcbiAqIERJU1RBTkNFLCBzbyBzY2FsaW5nIHRoZSBkaXN0YW5jZSBpcyB3aGF0IHRoZSBudW1iZXJzIGFjdHVhbGx5IG1lYW4uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzY2FsZUlzb2Nocm9uZXMocmVzdWx0LCBmYWN0b3IpIHtcbiAgcmV0dXJuIHtcbiAgICAuLi5yZXN1bHQsXG4gICAgaXNvY2hyb25lczogcmVzdWx0Lmlzb2Nocm9uZXMubWFwKChpc28pID0+ICh7XG4gICAgICBob3VyOiBpc28uaG91cixcbiAgICAgIHJpbmc6IGlzby5yaW5nLm1hcCgocCkgPT4ge1xuICAgICAgICBjb25zdCBkID0gcC5kaXN0X2ttICogZmFjdG9yICogMTAwMDtcbiAgICAgICAgY29uc3QgW2xhLCBsb10gPSBkZXN0aW5hdGlvbihwLm9sYXQsIHAub2xvbiwgcC5iZWFyaW5nLCBkKTtcbiAgICAgICAgcmV0dXJuIHsgLi4ucCwgZGlzdF9rbTogcC5kaXN0X2ttICogZmFjdG9yLCBsYXQ6IGxhLCBsb246IGxvIH07XG4gICAgICB9KSxcbiAgICB9KSksXG4gICAgYXNzZXRzOiAocmVzdWx0LmFzc2V0cyB8fCBbXSkubWFwKChhKSA9PiAoe1xuICAgICAgLi4uYSxcbiAgICAgIC8vIGEgYmFuZCByZWFjaGVzIGFuIGFzc2V0IHNvb25lciBpbiBwcm9wb3J0aW9uIHRvIGhvdyBtdWNoIGZhc3RlciBpdCBydW5zXG4gICAgICBldGFfaHI6IGEuZXRhX2hyICE9IG51bGwgPyBNYXRoLnJvdW5kKChhLmV0YV9ociAvIGZhY3RvcikgKiAxMCkgLyAxMCA6IGEuZXRhX2hyLFxuICAgIH0pKSxcbiAgICBiYW5kX2ZhY3RvcjogZmFjdG9yLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdG9HZW9Kc29uKHJlc3VsdCkge1xuICBjb25zdCBmYyA9IHsgdHlwZTogXCJGZWF0dXJlQ29sbGVjdGlvblwiLCBmZWF0dXJlczogW1xuICAgIHsgdHlwZTogXCJGZWF0dXJlXCIsIHByb3BlcnRpZXM6IHsga2luZDogXCJvcmlnaW5cIiB9LFxuICAgICAgZ2VvbWV0cnk6IHsgdHlwZTogXCJQb2ludFwiLCBjb29yZGluYXRlczogW3Jlc3VsdC5vcmlnaW4ubG9uLCByZXN1bHQub3JpZ2luLmxhdF0gfSB9LFxuICBdfTtcbiAgZm9yIChjb25zdCBpc28gb2YgcmVzdWx0Lmlzb2Nocm9uZXMpIHtcbiAgICBjb25zdCBjb29yZHMgPSBpc28ucmluZy5tYXAoKHApID0+IFtwLmxvbiwgcC5sYXRdKTtcbiAgICBjb29yZHMucHVzaChjb29yZHNbMF0pO1xuICAgIGZjLmZlYXR1cmVzLnB1c2goeyB0eXBlOiBcIkZlYXR1cmVcIiwgcHJvcGVydGllczogeyBraW5kOiBcImlzb2Nocm9uZVwiLCBob3VyOiBpc28uaG91ciB9LFxuICAgICAgICAgICAgICAgICAgICAgICBnZW9tZXRyeTogeyB0eXBlOiBcIlBvbHlnb25cIiwgY29vcmRpbmF0ZXM6IFtjb29yZHNdIH0gfSk7XG4gIH1cbiAgcmV0dXJuIGZjO1xufVxuIiwiLy8gQHRzLW5vY2hlY2tcbi8qKlxuICogZmlyZS1lbmdpbmUuanMg4oCUIFJvdGhlcm1lbCBzdXJmYWNlIGZpcmUgc3ByZWFkIChjb3JlIGZvciB0aGUgQk5TRiBmaXJlIHRocmVhdCBjb25lKVxuICogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gKlxuICogSW5kZXBlbmRlbnQgcmUtaW1wbGVtZW50YXRpb24gb2YgdGhlIFJvdGhlcm1lbCAoMTk3MikgLyBBbGJpbmkgKDE5NzYpIHN1cmZhY2VcbiAqIGZpcmUgc3ByZWFkIG1vZGVsLCBwb3J0ZWQgZnJvbSBhbmQgZ29sZGVuLXRlc3RlZCBhZ2FpbnN0IFB5cmVnZW5jZSdzXG4gKiBweXJldGVjaG5pY3MgKEVQTC0yLjAsIGh0dHBzOi8vZ2l0aHViLmNvbS9weXJlZ2VuY2UvcHlyZXRlY2huaWNzKSDigJQgdGhlIHNhbWVcbiAqIG9yYWNsZSBkaXNjaXBsaW5lIGFzIHRoZSBXUkkgc3BpbGwtdHJhamVjdG9yeSBlbmdpbmUuIEZ1ZWwgZGF0YTogU2NvdHQgJlxuICogQnVyZ2FuICgyMDA1KSBGQkZNNDAgKyBBbmRlcnNvbiAxMywgaW4gZnVlbC1tb2RlbHMuanMgKGdlbmVyYXRlZCB2ZXJiYXRpbSkuXG4gKlxuICogVW5pdHMgKG1hdGNoaW5nIHB5cmV0ZWNobmljcyBjb252ZW50aW9ucyk6XG4gKiAgIGZ1ZWwtbW9kZWwgdGFibGU6IGRlbHRhIGZ0LCB3X28gbGIvZnReMiwgc2lnbWEgZnReLTEsIGgga0J0dS9sYiwgTV94X2RlYWQgJVxuICogICBtb2lzdHVyZSBNX2Y6IGZyYWN0aW9ucywgNiBjbGFzc2VzIChkZWFkIDFoLCAxMGgsIDEwMGgsIGRlYWQtaGVyYiwgbGl2ZSBoZXJiLCBsaXZlIHdvb2R5KVxuICogICBzdXJmYWNlRmlyZU1pbigpOiBiYXNlU3ByZWFkUmF0ZSBtL21pbiwgbWF4RWZmZWN0aXZlV2luZFNwZWVkIG0vbWluXG4gKiAgIGdldFBoaVcobWlkZmxhbWUgbS9taW4pLCBnZXRQaGlTKHNsb3BlIHRhbilcbiAqICAgaGVhZCBST1MgKG0vbWluKSA9IGJhc2VTcHJlYWRSYXRlICogKDEgKyBwaGlXICsgcGhpUylcbiAqXG4gKiBEZXBlbmRlbmN5LWZyZWUgRVNNOiBydW5zIGluIE5vZGUgYW5kIHRoZSBicm93c2VyLlxuICovXG5pbXBvcnQgeyBGVUVMX01PREVMUyB9IGZyb20gXCIuL2Z1ZWwtbW9kZWxzXCI7XG5cbmV4cG9ydCBjb25zdCBFTkdJTkVfVkVSU0lPTiA9IFwiMS4wLjBcIjtcblxuY29uc3QgQUxNT1NUX1pFUk8gPSAxZS02O1xuY29uc3QgTV9UT19GVCA9IDMuMjgxOyAgICAgICAgICAgICAgICAgICAgICAgLy8gcHlyZXRlY2huaWNzIGNvbnZlcnNpb24ucHlcbmNvbnN0IEZUX1RPX00gPSAwLjMwNDc4NTEyNjQ4NTgyNzQ1OyAgICAgICAgIC8vID0gMSAvIDMuMjgxXG5cbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gZnVlbCBtb2RlbHNcblxuY29uc3QgZmlyZW1vZFNpemVDbGFzcyA9IChzKSA9PlxuICBzID49IDEyMDAgPyAxIDogcyA+PSAxOTIgPyAyIDogcyA+PSA5NiA/IDMgOiBzID49IDQ4ID8gNCA6IHMgPj0gMTYgPyA1IDogNjtcblxuY29uc3QgZXhwQVNpZ21hID0gKEEsIHMpID0+IChzID4gQUxNT1NUX1pFUk8gPyBNYXRoLmV4cChBIC8gcykgOiAwKTtcblxuZXhwb3J0IGNvbnN0IGlzQnVybmFibGUgPSAobikgPT4gIShuID49IDkxICYmIG4gPD0gOTkpO1xuXG4vKiogRXhwYW5kIGEgY29tcGFjdCB0YWJsZSBlbnRyeSBpbnRvIHRoZSB3b3JraW5nIEZ1ZWxNb2RlbCBvYmplY3QuICovXG5leHBvcnQgZnVuY3Rpb24gZXhwYW5kRnVlbE1vZGVsKG51bWJlcikge1xuICBjb25zdCBjID0gRlVFTF9NT0RFTFNbbnVtYmVyXTtcbiAgaWYgKCFjKSByZXR1cm4gbnVsbDtcbiAgY29uc3QgW3cxLCB3MTAsIHcxMDAsIHdIZXJiLCB3V29vZHldID0gYy53X287XG4gIGNvbnN0IFtzMSwgczEwLCBzMTAwLCBzSGVyYiwgc1dvb2R5XSA9IGMuc2lnbWE7XG4gIGNvbnN0IE14RGVhZCA9IGMuTV94X2RlYWRfcGN0ICogMC4wMTtcbiAgY29uc3QgaCA9IGMuaF9rYnR1ICogMTAwMDtcbiAgY29uc3QgZHluYW1pYyA9IG51bWJlciA+IDEwMCAmJiB3SGVyYiA+IEFMTU9TVF9aRVJPO1xuICBjb25zdCBzRGVhZEhlcmIgPSBkeW5hbWljID8gc0hlcmIgOiAwO1xuICByZXR1cm4ge1xuICAgIG51bWJlciwgbmFtZTogYy5uYW1lLCBkZWx0YTogYy5kZWx0YSwgZHluYW1pYywgYnVybmFibGU6IGlzQnVybmFibGUobnVtYmVyKSxcbiAgICBNX3g6IFtNeERlYWQsIE14RGVhZCwgTXhEZWFkLCBkeW5hbWljID8gTXhEZWFkIDogMCwgMCwgMF0sXG4gICAgTV9mOiBbMCwgMCwgMCwgMCwgMCwgMF0sXG4gICAgd19vOiBbdzEsIHcxMCwgdzEwMCwgMCwgd0hlcmIsIHdXb29keV0sXG4gICAgc2lnbWE6IFtzMSwgczEwLCBzMTAwLCBzRGVhZEhlcmIsIHNIZXJiLCBzV29vZHldLFxuICAgIGg6IFtoLCBoLCBoLCBoLCBoLCBoXSxcbiAgICByaG9fcDogWzMyLCAzMiwgMzIsIDMyLCAzMiwgMzJdLFxuICAgIFNfVDogWzAuMDU1NSwgMC4wNTU1LCAwLjA1NTUsIDAuMDU1NSwgMC4wNTU1LCAwLjA1NTVdLFxuICAgIFNfZTogWzAuMDEsIDAuMDEsIDAuMDEsIDAuMDEsIDAuMDEsIDAuMDFdLFxuICAgIGV4cF9BX3NpZ21hOiBbZXhwQVNpZ21hKC0xMzgsIHMxKSwgZXhwQVNpZ21hKC0xMzgsIHMxMCksIGV4cEFTaWdtYSgtMTM4LCBzMTAwKSxcbiAgICAgICAgICAgICAgICAgIGV4cEFTaWdtYSgtMTM4LCBzRGVhZEhlcmIpLCBleHBBU2lnbWEoLTUwMCwgc0hlcmIpLCBleHBBU2lnbWEoLTUwMCwgc1dvb2R5KV0sXG4gICAgZmlyZW1vZF9zaXplX2NsYXNzZXM6IFtzMSwgczEwLCBzMTAwLCBzRGVhZEhlcmIsIHNIZXJiLCBzV29vZHldLm1hcChmaXJlbW9kU2l6ZUNsYXNzKSxcbiAgICBmX2lqOiBbMCwgMCwgMCwgMCwgMCwgMF0sIGZfaTogWzAsIDBdLCBnX2lqOiBbMCwgMCwgMCwgMCwgMCwgMF0sXG4gIH07XG59XG5cbmZ1bmN0aW9uIGFkZER5bmFtaWNGdWVsTG9hZGluZyhmbSwgTV9mKSB7XG4gIGlmIChmbS5keW5hbWljKSB7XG4gICAgY29uc3QgaGVyYkxvYWQgPSBmbS53X29bNF07XG4gICAgY29uc3QgaGVyYk1vaXN0ID0gTV9mWzRdO1xuICAgIGNvbnN0IGdyZWVuID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgaGVyYk1vaXN0IC8gMC45IC0gMSAvIDMpKTtcbiAgICBjb25zdCBjdXJlZCA9IDEgLSBncmVlbjtcbiAgICBmbS5NX2YgPSBbTV9mWzBdLCBNX2ZbMV0sIE1fZlsyXSwgTV9mWzBdLCBNX2ZbNF0sIE1fZls1XV07XG4gICAgZm0ud19vID0gW2ZtLndfb1swXSwgZm0ud19vWzFdLCBmbS53X29bMl0sIGhlcmJMb2FkICogY3VyZWQsIGhlcmJMb2FkICogZ3JlZW4sIGZtLndfb1s1XV07XG4gIH0gZWxzZSB7XG4gICAgZm0uTV9mID0gTV9mLnNsaWNlKCk7XG4gIH1cbiAgcmV0dXJuIGZtO1xufVxuXG5mdW5jdGlvbiBhZGRXZWlnaHRpbmdGYWN0b3JzKGZtKSB7XG4gIGNvbnN0IEEgPSBmbS5zaWdtYS5tYXAoKHMsIGkpID0+IChzICogZm0ud19vW2ldKSAvIGZtLnJob19wW2ldKTtcbiAgY29uc3QgQTAgPSBBWzBdICsgQVsxXSArIEFbMl0gKyBBWzNdLCBBMSA9IEFbNF0gKyBBWzVdLCBBVCA9IEEwICsgQTE7XG4gIGNvbnN0IGYgPSBbMCwgMCwgMCwgMCwgMCwgMF07XG4gIGlmIChBMCA+IEFMTU9TVF9aRVJPKSBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykgZltpXSA9IEFbaV0gLyBBMDtcbiAgaWYgKEExID4gQUxNT1NUX1pFUk8pIGZvciAobGV0IGkgPSA0OyBpIDwgNjsgaSsrKSBmW2ldID0gQVtpXSAvIEExO1xuICBmbS5mX2lqID0gZjtcbiAgZm0uZl9pID0gQVQgPiBBTE1PU1RfWkVSTyA/IFtBMCAvIEFULCBBMSAvIEFUXSA6IFswLCAwXTtcbiAgY29uc3QgY2xzID0gZm0uZmlyZW1vZF9zaXplX2NsYXNzZXM7XG4gIGNvbnN0IGdpaiA9IChrLCBpc0RlYWQpID0+IHtcbiAgICBsZXQgc3VtID0gMDtcbiAgICBjb25zdCBbbG8sIGhpXSA9IGlzRGVhZCA/IFswLCA0XSA6IFs0LCA2XTtcbiAgICBmb3IgKGxldCBpID0gbG87IGkgPCBoaTsgaSsrKSBpZiAoY2xzW2ldID09PSBjbHNba10pIHN1bSArPSBmW2ldO1xuICAgIHJldHVybiBzdW07XG4gIH07XG4gIGZtLmdfaWogPSBbZ2lqKDAsIHRydWUpLCBnaWooMSwgdHJ1ZSksIGdpaigyLCB0cnVlKSwgZ2lqKDMsIHRydWUpLCBnaWooNCwgZmFsc2UpLCBnaWooNSwgZmFsc2UpXTtcbiAgcmV0dXJuIGZtO1xufVxuXG5mdW5jdGlvbiBhZGRMaXZlTW9pc3R1cmVPZkV4dGluY3Rpb24oZm0pIHtcbiAgY29uc3QgbGYgPSBmbS53X28ubWFwKCh3LCBpKSA9PiB3ICogZm0uZXhwX0Ffc2lnbWFbaV0pO1xuICBjb25zdCBkZWFkTW9pc3RGID0gZm0uTV9mWzBdICogbGZbMF0gKyBmbS5NX2ZbMV0gKiBsZlsxXSArIGZtLk1fZlsyXSAqIGxmWzJdICsgZm0uTV9mWzNdICogbGZbM107XG4gIGNvbnN0IGRlYWRMb2FkRiA9IGxmWzBdICsgbGZbMV0gKyBsZlsyXSArIGxmWzNdO1xuICBjb25zdCBsaXZlTG9hZEYgPSBsZls0XSArIGxmWzVdO1xuICBjb25zdCBNeERlYWQgPSBmbS5NX3hbMF07XG4gIGxldCBNeExpdmUgPSBNeERlYWQ7XG4gIGlmIChkZWFkTG9hZEYgPiBBTE1PU1RfWkVSTyAmJiBsaXZlTG9hZEYgPiBBTE1PU1RfWkVSTykge1xuICAgIGNvbnN0IGRlYWRNb2lzdCA9IGRlYWRNb2lzdEYgLyBkZWFkTG9hZEY7XG4gICAgY29uc3QgZDJsID0gZGVhZExvYWRGIC8gbGl2ZUxvYWRGO1xuICAgIE14TGl2ZSA9IE1hdGgubWF4KE14RGVhZCwgMi45ICogZDJsICogKDEgLSBkZWFkTW9pc3QgLyBNeERlYWQpIC0gMC4yMjYpO1xuICB9XG4gIGZtLk1feCA9IFtmbS5NX3hbMF0sIGZtLk1feFsxXSwgZm0uTV94WzJdLCBmbS5NX3hbM10sIE14TGl2ZSwgTXhMaXZlXTtcbiAgcmV0dXJuIGZtO1xufVxuXG4vKiogRnJlc2ggbW9pc3R1cml6ZWQgY29weTogZHluYW1pYyBoZXJiIGN1cmluZyArIHdlaWdodGluZyArIGxpdmUgTV94LiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1vaXN0dXJpemUobnVtYmVyLCBNX2YpIHtcbiAgY29uc3QgZm0gPSBleHBhbmRGdWVsTW9kZWwobnVtYmVyKTtcbiAgaWYgKCFmbSkgcmV0dXJuIG51bGw7XG4gIHJldHVybiBhZGRMaXZlTW9pc3R1cmVPZkV4dGluY3Rpb24oYWRkV2VpZ2h0aW5nRmFjdG9ycyhhZGREeW5hbWljRnVlbExvYWRpbmcoZm0sIE1fZikpKTtcbn1cblxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSBSb3RoZXJtZWwgY29yZVxuXG5jb25zdCBkb3RDYXQgPSAoeCwgeSkgPT4gW1xuICB4WzBdICogeVswXSArIHhbMV0gKiB5WzFdICsgeFsyXSAqIHlbMl0gKyB4WzNdICogeVszXSxcbiAgeFs0XSAqIHlbNF0gKyB4WzVdICogeVs1XSxcbl07XG5cbi8qKlxuICogTm8td2luZC1uby1zbG9wZSBzdXJmYWNlIGZpcmUgYmVoYXZpb3IgKyB3aW5kL3Nsb3BlIGZhY3RvciBjb2VmZmljaWVudHMuXG4gKiBSZXR1cm5zIHsgYmFzZVNwcmVhZFJhdGUgbS9taW4sIG1heEVmZmVjdGl2ZVdpbmRTcGVlZCBtL21pbiwgcGhpU19HLFxuICogICAgICAgICAgIHBoaVdfc2NhbHIsIHBoaVdfZXhwbnQgfSDigJQgdXNlIGdldFBoaVcvZ2V0UGhpUyB0aGVuXG4gKiAgICAgICAgICAgUk9TID0gYmFzZVNwcmVhZFJhdGUgKiAoMSArIHBoaVcgKyBwaGlTKS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHN1cmZhY2VGaXJlTWluKGZtLCBzcHJlYWRSYXRlQWRqdXN0bWVudCA9IDEuMCkge1xuICBjb25zdCB7IGRlbHRhLCB3X28sIHJob19wLCBzaWdtYSwgTV9mLCBmX2lqLCBmX2kgfSA9IGZtO1xuXG4gIGNvbnN0IHNpZ21hUHJpbWVDYXQgPSBkb3RDYXQoZl9paiwgc2lnbWEpO1xuICBjb25zdCBzaWdtYVByaW1lID0gZl9pWzBdICogc2lnbWFQcmltZUNhdFswXSArIGZfaVsxXSAqIHNpZ21hUHJpbWVDYXRbMV07XG5cbiAgbGV0IGJldGEgPSAwO1xuICBpZiAoZGVsdGEgPiAwKSB7XG4gICAgY29uc3QgYiA9IGRvdENhdCh3X28sIHJob19wLm1hcCgocikgPT4gMSAvIHIpKTtcbiAgICBiZXRhID0gKGJbMF0gKyBiWzFdKSAvIGRlbHRhO1xuICB9XG4gIGNvbnN0IGJldGFPcCA9IHNpZ21hUHJpbWUgPiAwID8gMy4zNDggKiBNYXRoLnBvdyhzaWdtYVByaW1lLCAtMC44MTg5KSA6IDEuMDtcblxuICAvLyByZWFjdGlvbiBpbnRlbnNpdHlcbiAgY29uc3QgU2VDYXQgPSBkb3RDYXQoZl9paiwgZm0uU19lKTtcbiAgY29uc3QgZXRhUyA9IFNlQ2F0Lm1hcCgocykgPT4gKHMgPiAwID8gMC4xNzQgKiBNYXRoLnBvdyhzLCAtMC4xOSkgOiAxLjApKTtcbiAgY29uc3QgTWZDYXQgPSBkb3RDYXQoZl9paiwgTV9mKTtcbiAgY29uc3QgTXhDYXQgPSBkb3RDYXQoZl9paiwgZm0uTV94KTtcbiAgY29uc3QgZXRhTSA9IE1mQ2F0Lm1hcCgobWYsIGkpID0+IHtcbiAgICBjb25zdCBteCA9IE14Q2F0W2ldO1xuICAgIGlmIChteCA8PSAwKSByZXR1cm4gMDtcbiAgICBjb25zdCByID0gTWF0aC5taW4oMSwgbWYgLyBteCk7XG4gICAgcmV0dXJuIDEgLSAyLjU5ICogciArIDUuMTEgKiByICogciAtIDMuNTIgKiByICogciAqIHI7XG4gIH0pO1xuICBjb25zdCBoQ2F0ID0gZG90Q2F0KGZfaWosIGZtLmgpO1xuICBjb25zdCBXbiA9IFtcbiAgICBmbS5nX2lqWzBdICogd19vWzBdICogKDEgLSBmbS5TX1RbMF0pICsgZm0uZ19palsxXSAqIHdfb1sxXSAqICgxIC0gZm0uU19UWzFdKSArXG4gICAgZm0uZ19palsyXSAqIHdfb1syXSAqICgxIC0gZm0uU19UWzJdKSArIGZtLmdfaWpbM10gKiB3X29bM10gKiAoMSAtIGZtLlNfVFszXSksXG4gICAgZm0uZ19pals0XSAqIHdfb1s0XSAqICgxIC0gZm0uU19UWzRdKSArIGZtLmdfaWpbNV0gKiB3X29bNV0gKiAoMSAtIGZtLlNfVFs1XSksXG4gIF07XG4gIGNvbnN0IGJ0dXMgPSBXblswXSAqIGhDYXRbMF0gKiBldGFNWzBdICogZXRhU1swXSArIFduWzFdICogaENhdFsxXSAqIGV0YU1bMV0gKiBldGFTWzFdO1xuICBjb25zdCBBID0gc2lnbWFQcmltZSA+IDAgPyAxMzMgKiBNYXRoLnBvdyhzaWdtYVByaW1lLCAtMC43OTEzKSA6IDA7XG4gIGNvbnN0IEJ2ID0gTWF0aC5wb3coc2lnbWFQcmltZSwgMS41KTtcbiAgY29uc3QgQ3JhdGlvID0gYmV0YSAvIGJldGFPcDtcbiAgY29uc3QgZ2FtbWFNYXggPSBCdiAvICg0OTUgKyAwLjA1OTQgKiBCdik7XG4gIGNvbnN0IGdhbW1hID0gZ2FtbWFNYXggKiBNYXRoLnBvdyhDcmF0aW8sIEEpICogTWF0aC5leHAoQSAqICgxIC0gQ3JhdGlvKSk7XG4gIGNvbnN0IElfUiA9IGJ0dXMgKiBnYW1tYTsgLy8gQnR1L2Z0XjIvbWluXG5cbiAgY29uc3QgeGkgPSBNYXRoLmV4cCgoMC43OTIgKyAwLjY4MSAqIE1hdGguc3FydChzaWdtYVByaW1lKSkgKiAoYmV0YSArIDAuMSkpIC9cbiAgICAgICAgICAgICAoMTkyICsgMC4yNTk1ICogc2lnbWFQcmltZSk7XG4gIGNvbnN0IGhlYXRTb3VyY2UgPSBJX1IgKiB4aTtcblxuICBjb25zdCByaG9CID0gZGVsdGEgPiAwID8gd19vLnJlZHVjZSgocywgdykgPT4gcyArIHcsIDApIC8gZGVsdGEgOiAwO1xuICBjb25zdCBlcHMgPSBzaWdtYS5tYXAoKHMpID0+IChzID4gMCA/IE1hdGguZXhwKC0xMzggLyBzKSA6IDApKTtcbiAgY29uc3QgUWlnID0gTV9mLm1hcCgobSkgPT4gKG0gPiAwID8gMjUwICsgMTExNiAqIG0gOiAwKSk7XG4gIGNvbnN0IGhlYXRQcmVDYXQgPSBbXG4gICAgZl9palswXSAqIGVwc1swXSAqIFFpZ1swXSArIGZfaWpbMV0gKiBlcHNbMV0gKiBRaWdbMV0gK1xuICAgIGZfaWpbMl0gKiBlcHNbMl0gKiBRaWdbMl0gKyBmX2lqWzNdICogZXBzWzNdICogUWlnWzNdLFxuICAgIGZfaWpbNF0gKiBlcHNbNF0gKiBRaWdbNF0gKyBmX2lqWzVdICogZXBzWzVdICogUWlnWzVdLFxuICBdO1xuICBjb25zdCBoZWF0U2luayA9IHJob0IgKiAoZl9pWzBdICogaGVhdFByZUNhdFswXSArIGZfaVsxXSAqIGhlYXRQcmVDYXRbMV0pOyAvLyBCdHUvZnReM1xuICBjb25zdCBSMCA9IGhlYXRTaW5rID4gMCA/IGhlYXRTb3VyY2UgLyBoZWF0U2luayA6IDA7IC8vIGZ0L21pblxuXG4gIC8vIHdpbmQvc2xvcGUgY29lZmZpY2llbnQgcHJlLWNvbXB1dGF0aW9uIChSb3RoZXJtZWwvQWxiaW5pKVxuICBjb25zdCBCID0gMC4wMjUyNiAqIE1hdGgucG93KHNpZ21hUHJpbWUsIDAuNTQpO1xuICBjb25zdCBDID0gNy40NyAqIE1hdGguZXhwKC0wLjEzMyAqIE1hdGgucG93KHNpZ21hUHJpbWUsIDAuNTUpKTtcbiAgY29uc3QgRSA9IDAuNzE1ICogTWF0aC5leHAoLTMuNTkgKiAoc2lnbWFQcmltZSAqIDFlLTQpKTtcbiAgY29uc3QgRiA9IE1hdGgucG93KGJldGEgLyBiZXRhT3AsIEUpO1xuXG4gIGNvbnN0IHBoaVNfRyA9IGJldGEgPiAwID8gNS4yNzUgKiBNYXRoLnBvdyhiZXRhLCAtMC4zKSA6IDA7XG4gIGxldCBwaGlXX3NjYWxyID0gMCwgcGhpV19leHBudCA9IDA7XG4gIGlmIChGID4gMCkge1xuICAgIHBoaVdfc2NhbHIgPSAoQyAvIEYpICogTWF0aC5wb3coTV9UT19GVCwgQik7XG4gICAgcGhpV19leHBudCA9IEI7XG4gIH1cbiAgbGV0IHdzX3NjYWxyID0gMCwgd3NfZXhwbnQgPSAwO1xuICBpZiAoQiA+IDApIHtcbiAgICB3c19zY2FsciA9IE1hdGgucG93KEYgLyBDLCAxIC8gQikgKiBGVF9UT19NO1xuICAgIHdzX2V4cG50ID0gMSAvIEI7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGJhc2VTcHJlYWRSYXRlOiBSMCAqIHNwcmVhZFJhdGVBZGp1c3RtZW50ICogRlRfVE9fTSwgICAgICAgLy8gbS9taW5cbiAgICBtYXhFZmZlY3RpdmVXaW5kU3BlZWQ6IDAuOSAqIElfUiAqIEZUX1RPX00sICAgICAgICAgICAgICAgIC8vIG0vbWluXG4gICAgcmVhY3Rpb25JbnRlbnNpdHk6IElfUiwgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBCdHUvZnReMi9taW5cbiAgICBwaGlTX0csIHBoaVdfc2NhbHIsIHBoaVdfZXhwbnQsIHdzX3NjYWxyLCB3c19leHBudCxcbiAgfTtcbn1cblxuLyoqIFdpbmQgZmFjdG9yLiBtaWRmbGFtZVdpbmRTcGVlZCBpbiBtL21pbi4gKi9cbmV4cG9ydCBjb25zdCBnZXRQaGlXID0gKHNmbWluLCBtaWRmbGFtZVdpbmRTcGVlZCkgPT5cbiAgc2ZtaW4ucGhpV19zY2FsciAqIE1hdGgucG93KG1pZGZsYW1lV2luZFNwZWVkLCBzZm1pbi5waGlXX2V4cG50KTtcblxuLyoqIFNsb3BlIGZhY3Rvci4gc2xvcGUgPSByaXNlL3J1biAodGFuIG9mIHNsb3BlIGFuZ2xlKS4gKi9cbmV4cG9ydCBjb25zdCBnZXRQaGlTID0gKHNmbWluLCBzbG9wZSkgPT4gc2ZtaW4ucGhpU19HICogc2xvcGUgKiBzbG9wZTtcblxuLyoqIENvbnZlbmllbmNlOiBoZWFkLWZpcmUgUk9TIChtL21pbikgZm9yIGZ1ZWwgbW9kZWwgbiBhdCBnaXZlbiBjb25kaXRpb25zLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGhlYWRTcHJlYWRSYXRlKGZ1ZWxNb2RlbE51bWJlciwgTV9mLCBtaWRmbGFtZVdpbmRNbWluLCBzbG9wZVRhbikge1xuICBpZiAoIWlzQnVybmFibGUoZnVlbE1vZGVsTnVtYmVyKSkgcmV0dXJuIDA7XG4gIGNvbnN0IGZtID0gbW9pc3R1cml6ZShmdWVsTW9kZWxOdW1iZXIsIE1fZik7XG4gIGlmICghZm0pIHJldHVybiAwO1xuICBjb25zdCBzID0gc3VyZmFjZUZpcmVNaW4oZm0sIDEuMCk7XG4gIHJldHVybiBzLmJhc2VTcHJlYWRSYXRlICogKDEgKyBnZXRQaGlXKHMsIG1pZGZsYW1lV2luZE1taW4pICsgZ2V0UGhpUyhzLCBzbG9wZVRhbikpO1xufVxuXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tIGRpcmVjdGlvbmFsIHNwcmVhZFxuLy8gKHBvcnRzIG9mIHB5cmV0ZWNobmljcyBzdXJmYWNlX2ZpcmUucHk6IFdBRiwgd2luZC9zbG9wZSB2ZWN0b3IgY29tYmluYXRpb24sXG4vLyAgZWxsaXB0aWNhbCBML1cgKyBlY2NlbnRyaWNpdHksIGJlaGF2aW9yX21heCwgYmVoYXZpb3JfaW5fZGlyZWN0aW9uKVxuXG5jb25zdCBERUcgPSBNYXRoLlBJIC8gMTgwO1xuY29uc3QgTV9NSU5fVE9fTVBIID0gMC4wMzcyODQwOTA5MDkxO1xuXG4vKiogQW5kcmV3cyAyMDEyIHdpbmQgYWRqdXN0bWVudCBmYWN0b3IgKDIwLWZ0IHdpbmQgLT4gbWlkZmxhbWUpLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHdpbmRBZGp1c3RtZW50RmFjdG9yKGZ1ZWxCZWREZXB0aEZ0LCBjYW5vcHlIZWlnaHRGdCA9IDAsIGNhbm9weUNvdmVyID0gMCkge1xuICBpZiAoY2Fub3B5Q292ZXIgPiAwICYmIGNhbm9weUhlaWdodEZ0ID4gMCkge1xuICAgIGNvbnN0IEEgPSBNYXRoLnNxcnQoKGNhbm9weUNvdmVyIC8gMykgKiBjYW5vcHlIZWlnaHRGdCk7XG4gICAgY29uc3QgQiA9IE1hdGgubG9nKCgyMCArIDAuMzYgKiBjYW5vcHlIZWlnaHRGdCkgLyAoMC4xMyAqIGNhbm9weUhlaWdodEZ0KSk7XG4gICAgcmV0dXJuIDAuNTU1IC8gKEEgKiBCKTtcbiAgfVxuICBpZiAoZnVlbEJlZERlcHRoRnQgPiAwKSB7XG4gICAgcmV0dXJuIDEuODMgLyBNYXRoLmxvZygoMjAgKyAwLjM2ICogZnVlbEJlZERlcHRoRnQpIC8gKDAuMTMgKiBmdWVsQmVkRGVwdGhGdCkpO1xuICB9XG4gIHJldHVybiAwO1xufVxuXG5jb25zdCBhelRvQ2FydCA9IChyLCBheikgPT4gW3IgKiBNYXRoLnNpbihheiAqIERFRyksIHIgKiBNYXRoLmNvcyhheiAqIERFRyldO1xuY29uc3QgZG90MiA9IChhLCBiKSA9PiBhWzBdICogYlswXSArIGFbMV0gKiBiWzFdO1xuY29uc3QgdG9TbG9wZVBsYW5lID0gKHYyLCBncmFkMikgPT4gW3YyWzBdLCB2MlsxXSwgZG90Mih2MiwgZ3JhZDIpXTtcbmNvbnN0IG1hZzMgPSAodikgPT4gTWF0aC5zcXJ0KHZbMF0gKiB2WzBdICsgdlsxXSAqIHZbMV0gKyB2WzJdICogdlsyXSk7XG5jb25zdCB1bml0MyA9ICh2KSA9PiB7IGNvbnN0IG0gPSBtYWczKHYpOyByZXR1cm4gbSA9PT0gMCA/IHYgOiBbdlswXSAvIG0sIHZbMV0gLyBtLCB2WzJdIC8gbV07IH07XG5jb25zdCBkb3QzID0gKGEsIGIpID0+IGFbMF0gKiBiWzBdICsgYVsxXSAqIGJbMV0gKyBhWzJdICogYlsyXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGxlbmd0aFRvV2lkdGhSYXRpbyhlZmZXaW5kTW1pbiwgbW9kZWwgPSBcImJlaGF2ZVwiKSB7XG4gIGNvbnN0IG1waCA9IGVmZldpbmRNbWluICogTV9NSU5fVE9fTVBIO1xuICBpZiAobW9kZWwgPT09IFwicm90aGVybWVsXCIpIHJldHVybiAxICsgMC4yNSAqIG1waDtcbiAgcmV0dXJuIE1hdGgubWluKDgsIDAuOTM2ICogTWF0aC5leHAoMC4xMTQ3ICogbXBoKSArIDAuNDYxICogTWF0aC5leHAoLTAuMDY5MiAqIG1waCkgLSAwLjM5Nyk7XG59XG5cbmV4cG9ydCBjb25zdCBmaXJlRWNjZW50cmljaXR5ID0gKGx3KSA9PiBNYXRoLnNxcnQobHcgKiBsdyAtIDEpIC8gbHc7XG5cbi8qKlxuICogTWF4IChoZWFkaW5nKSBzdXJmYWNlIGZpcmUgYmVoYXZpb3IgZnJvbSB3aW5kICsgc2xvcGUsIGZhaXRoZnVsIHRvXG4gKiBjYWxjX3N1cmZhY2VfZmlyZV9iZWhhdmlvcl9tYXguIERpcmVjdGlvbnMgaW4gZGVncmVlcyBjbG9ja3dpc2UgZnJvbSBOO1xuICogdXB3aW5kRGlyZWN0aW9uID0gZGlyZWN0aW9uIHdpbmQgY29tZXMgRlJPTTsgYXNwZWN0ID0gZG93bnNsb3BlLWZhY2luZy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHN1cmZhY2VGaXJlQmVoYXZpb3JNYXgoc2ZtaW4sIG1pZGZsYW1lV2luZE1taW4sIHVwd2luZERpcmVjdGlvbiwgc2xvcGVUYW4sIGFzcGVjdCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVzZVdpbmRMaW1pdCA9IHRydWUsIGx3TW9kZWwgPSBcImJlaGF2ZVwiKSB7XG4gIGNvbnN0IGRvd253aW5kID0gKHVwd2luZERpcmVjdGlvbiArIDE4MCkgJSAzNjA7XG4gIGNvbnN0IHVwc2xvcGUgPSAoYXNwZWN0ICsgMTgwKSAlIDM2MDtcbiAgY29uc3Qgc2xvcGVWZWMyID0gYXpUb0NhcnQoc2xvcGVUYW4sIHVwc2xvcGUpO1xuICBjb25zdCB3aW5kVmVjMyA9IHRvU2xvcGVQbGFuZShhelRvQ2FydChtaWRmbGFtZVdpbmRNbWluLCBkb3dud2luZCksIHNsb3BlVmVjMik7XG4gIGNvbnN0IHNsb3BlVmVjMyA9IHRvU2xvcGVQbGFuZShzbG9wZVZlYzIsIHNsb3BlVmVjMik7XG4gIGNvbnN0IHBoaVcgPSBnZXRQaGlXKHNmbWluLCBtYWczKHdpbmRWZWMzKSk7XG4gIGNvbnN0IHBoaVMgPSBnZXRQaGlTKHNmbWluLCBzbG9wZVRhbik7XG4gIGNvbnN0IHdVID0gcGhpVyA+IDAgPyB1bml0Myh3aW5kVmVjMykgOiB3aW5kVmVjMztcbiAgY29uc3Qgc1UgPSBwaGlTID4gMCA/IHVuaXQzKHNsb3BlVmVjMykgOiBzbG9wZVZlYzM7XG4gIGNvbnN0IHBoaUUzID0gW3BoaVcgKiB3VVswXSArIHBoaVMgKiBzVVswXSwgcGhpVyAqIHdVWzFdICsgcGhpUyAqIHNVWzFdLCBwaGlXICogd1VbMl0gKyBwaGlTICogc1VbMl1dO1xuICBsZXQgcGhpRSA9IG1hZzMocGhpRTMpO1xuICBsZXQgbWF4RGlyO1xuICBpZiAocGhpRSA+IDApIG1heERpciA9IHVuaXQzKHBoaUUzKTtcbiAgZWxzZSBpZiAocGhpUyA+IDApIG1heERpciA9IHVuaXQzKHNsb3BlVmVjMyk7XG4gIGVsc2UgbWF4RGlyID0gWzAsIDEsIDBdO1xuICAvLyB3aW5kLWxpbWl0OiBlZmZlY3RpdmUgd2luZCBzcGVlZCBpbXBsaWVkIGJ5IHBoaV9FLCBjYXBwZWQgYXQgMC45IElfUlxuICBsZXQgZWZmV2luZCA9IHNmbWluLndzX3NjYWxyICogTWF0aC5wb3cocGhpRSwgc2ZtaW4ud3NfZXhwbnQpO1xuICBpZiAodXNlV2luZExpbWl0ICYmIGVmZldpbmQgPiBzZm1pbi5tYXhFZmZlY3RpdmVXaW5kU3BlZWQpIHtcbiAgICBlZmZXaW5kID0gc2ZtaW4ubWF4RWZmZWN0aXZlV2luZFNwZWVkO1xuICAgIHBoaUUgPSBnZXRQaGlXKHNmbWluLCBlZmZXaW5kKTtcbiAgfVxuICBjb25zdCBsdyA9IGxlbmd0aFRvV2lkdGhSYXRpbyhlZmZXaW5kLCBsd01vZGVsKTtcbiAgcmV0dXJuIHtcbiAgICBtYXhTcHJlYWRSYXRlOiBzZm1pbi5iYXNlU3ByZWFkUmF0ZSAqICgxICsgcGhpRSksICAgLy8gbS9taW5cbiAgICBtYXhTcHJlYWREaXJlY3Rpb246IG1heERpciwgICAgICAgICAgICAgICAgICAgICAgICAgLy8gM0QgdW5pdCB2ZWN0b3IsIHNsb3BlLXRhbmdlbnRpYWxcbiAgICBsZW5ndGhUb1dpZHRoUmF0aW86IGx3LFxuICAgIGVjY2VudHJpY2l0eTogZmlyZUVjY2VudHJpY2l0eShsdyksXG4gIH07XG59XG5cbi8qKiBST1MgKG0vbWluKSB0b3dhcmQgYSBjb21wYXNzIGJlYXJpbmcsIG9uIHRoZSBzbG9wZS10YW5nZW50aWFsIGVsbGlwc2UuICovXG5leHBvcnQgZnVuY3Rpb24gc3ByZWFkUmF0ZUluRGlyZWN0aW9uKGZibWF4LCBiZWFyaW5nRGVnLCBzbG9wZVRhbiwgYXNwZWN0KSB7XG4gIGNvbnN0IHVwc2xvcGUgPSAoYXNwZWN0ICsgMTgwKSAlIDM2MDtcbiAgY29uc3Qgc2xvcGVWZWMyID0gYXpUb0NhcnQoc2xvcGVUYW4sIHVwc2xvcGUpO1xuICBjb25zdCByYXkzID0gdW5pdDModG9TbG9wZVBsYW5lKGF6VG9DYXJ0KDEsIGJlYXJpbmdEZWcpLCBzbG9wZVZlYzIpKTtcbiAgY29uc3QgY29zVyA9IGRvdDMoZmJtYXgubWF4U3ByZWFkRGlyZWN0aW9uLCByYXkzKTtcbiAgY29uc3QgZSA9IGZibWF4LmVjY2VudHJpY2l0eTtcbiAgcmV0dXJuIGZibWF4Lm1heFNwcmVhZFJhdGUgKiAoMSAtIGUpIC8gKDEgLSBlICogY29zVyk7XG59XG4iLCIvLyBAdHMtbm9jaGVja1xuLy8gR0VORVJBVEVEIGZyb20gZnVlbC1tb2RlbHMuanNvbiAoZXhwb3J0ZWQgdmVyYmF0aW0gZnJvbSBweXJldGVjaG5pY3MgY29tcGFjdFxuLy8gdGFibGU7IEFuZGVyc29uIDEzICsgU2NvdHQgJiBCdXJnYW4gRkJGTTQwICsgbm9uYnVybmFibGUgOTEtOTkpLiBEbyBub3QgaGFuZC1lZGl0LlxuLy8gQ29sdW1uczogZGVsdGEgZnQgfCBNX3hfZGVhZCAlIHwgaCBrQnR1L2xiIHwgd19vW2QxaCxkMTBoLGQxMDBoLGhlcmIsd29vZHldIGxiL2Z0MiB8IHNpZ21hW3NhbWUgNV0gZnReLTFcbmV4cG9ydCBjb25zdCBGVUVMX01PREVMUyA9IHtcIjFcIjoge1wibmFtZVwiOiBcIlIwMVwiLCBcImRlbHRhXCI6IDEuMCwgXCJNX3hfZGVhZF9wY3RcIjogMTIuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4wMzQsIDAuMCwgMC4wLCAwLjAsIDAuMF0sIFwic2lnbWFcIjogWzM1MDAuMCwgMC4wLCAwLjAsIDAuMCwgMC4wXX0sIFwiMlwiOiB7XCJuYW1lXCI6IFwiUjAyXCIsIFwiZGVsdGFcIjogMS4wLCBcIk1feF9kZWFkX3BjdFwiOiAxNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjA5MiwgMC4wNDYsIDAuMDIzLCAwLjAyMywgMC4wXSwgXCJzaWdtYVwiOiBbMzAwMC4wLCAxMDkuMCwgMzAuMCwgMTUwMC4wLCAwLjBdfSwgXCIzXCI6IHtcIm5hbWVcIjogXCJSMDNcIiwgXCJkZWx0YVwiOiAyLjUsIFwiTV94X2RlYWRfcGN0XCI6IDI1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMTM4LCAwLjAsIDAuMCwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFsxNTAwLjAsIDAuMCwgMC4wLCAwLjAsIDAuMF19LCBcIjRcIjoge1wibmFtZVwiOiBcIlIwNFwiLCBcImRlbHRhXCI6IDYuMCwgXCJNX3hfZGVhZF9wY3RcIjogMjAuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4yMywgMC4xODQsIDAuMDkyLCAwLjIzLCAwLjBdLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAzMC4wLCAxNTAwLjAsIDAuMF19LCBcIjVcIjoge1wibmFtZVwiOiBcIlIwNVwiLCBcImRlbHRhXCI6IDIuMCwgXCJNX3hfZGVhZF9wY3RcIjogMjAuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4wNDYsIDAuMDIzLCAwLjAsIDAuMDkyLCAwLjBdLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAwLjAsIDE1MDAuMCwgMC4wXX0sIFwiNlwiOiB7XCJuYW1lXCI6IFwiUjA2XCIsIFwiZGVsdGFcIjogMi41LCBcIk1feF9kZWFkX3BjdFwiOiAyNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjA2OSwgMC4xMTUsIDAuMDkyLCAwLjAsIDAuMF0sIFwic2lnbWFcIjogWzE3NTAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMC4wXX0sIFwiN1wiOiB7XCJuYW1lXCI6IFwiUjA3XCIsIFwiZGVsdGFcIjogMi41LCBcIk1feF9kZWFkX3BjdFwiOiA0MC4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjA1MiwgMC4wODYsIDAuMDY5LCAwLjAxNywgMC4wXSwgXCJzaWdtYVwiOiBbMTc1MC4wLCAxMDkuMCwgMzAuMCwgMTU1MC4wLCAwLjBdfSwgXCI4XCI6IHtcIm5hbWVcIjogXCJSMDhcIiwgXCJkZWx0YVwiOiAwLjIsIFwiTV94X2RlYWRfcGN0XCI6IDMwLjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDY5LCAwLjA0NiwgMC4xMTUsIDAuMCwgMC4wXSwgXCJzaWdtYVwiOiBbMjAwMC4wLCAxMDkuMCwgMzAuMCwgMC4wLCAwLjBdfSwgXCI5XCI6IHtcIm5hbWVcIjogXCJSMDlcIiwgXCJkZWx0YVwiOiAwLjIsIFwiTV94X2RlYWRfcGN0XCI6IDI1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMTM0LCAwLjAxOSwgMC4wMDcsIDAuMCwgMC4wXSwgXCJzaWdtYVwiOiBbMjUwMC4wLCAxMDkuMCwgMzAuMCwgMC4wLCAwLjBdfSwgXCIxMFwiOiB7XCJuYW1lXCI6IFwiUjEwXCIsIFwiZGVsdGFcIjogMS4wLCBcIk1feF9kZWFkX3BjdFwiOiAyNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjEzOCwgMC4wOTIsIDAuMjMsIDAuMDkyLCAwLjBdLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAzMC4wLCAxNTAwLjAsIDAuMF19LCBcIjExXCI6IHtcIm5hbWVcIjogXCJSMTFcIiwgXCJkZWx0YVwiOiAxLjAsIFwiTV94X2RlYWRfcGN0XCI6IDE1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDY5LCAwLjIwNywgMC4yNTMsIDAuMCwgMC4wXSwgXCJzaWdtYVwiOiBbMTUwMC4wLCAxMDkuMCwgMzAuMCwgMC4wLCAwLjBdfSwgXCIxMlwiOiB7XCJuYW1lXCI6IFwiUjEyXCIsIFwiZGVsdGFcIjogMi4zLCBcIk1feF9kZWFkX3BjdFwiOiAyMC4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjE4NCwgMC42NDQsIDAuNzU5LCAwLjAsIDAuMF0sIFwic2lnbWFcIjogWzE1MDAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMC4wXX0sIFwiMTNcIjoge1wibmFtZVwiOiBcIlIxM1wiLCBcImRlbHRhXCI6IDMuMCwgXCJNX3hfZGVhZF9wY3RcIjogMjUuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4zMjIsIDEuMDU4LCAxLjI4OCwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFsxNTAwLjAsIDEwOS4wLCAzMC4wLCAwLjAsIDAuMF19LCBcIjkxXCI6IHtcIm5hbWVcIjogXCJOQjFcIiwgXCJkZWx0YVwiOiAwLjAsIFwiTV94X2RlYWRfcGN0XCI6IDAuMCwgXCJoX2tidHVcIjogMC4wLCBcIndfb1wiOiBbMC4wLCAwLjAsIDAuMCwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFswLjAsIDAuMCwgMC4wLCAwLjAsIDAuMF19LCBcIjkyXCI6IHtcIm5hbWVcIjogXCJOQjJcIiwgXCJkZWx0YVwiOiAwLjAsIFwiTV94X2RlYWRfcGN0XCI6IDAuMCwgXCJoX2tidHVcIjogMC4wLCBcIndfb1wiOiBbMC4wLCAwLjAsIDAuMCwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFswLjAsIDAuMCwgMC4wLCAwLjAsIDAuMF19LCBcIjkzXCI6IHtcIm5hbWVcIjogXCJOQjNcIiwgXCJkZWx0YVwiOiAwLjAsIFwiTV94X2RlYWRfcGN0XCI6IDAuMCwgXCJoX2tidHVcIjogMC4wLCBcIndfb1wiOiBbMC4wLCAwLjAsIDAuMCwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFswLjAsIDAuMCwgMC4wLCAwLjAsIDAuMF19LCBcIjk4XCI6IHtcIm5hbWVcIjogXCJOQjRcIiwgXCJkZWx0YVwiOiAwLjAsIFwiTV94X2RlYWRfcGN0XCI6IDAuMCwgXCJoX2tidHVcIjogMC4wLCBcIndfb1wiOiBbMC4wLCAwLjAsIDAuMCwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFswLjAsIDAuMCwgMC4wLCAwLjAsIDAuMF19LCBcIjk5XCI6IHtcIm5hbWVcIjogXCJOQjVcIiwgXCJkZWx0YVwiOiAwLjAsIFwiTV94X2RlYWRfcGN0XCI6IDAuMCwgXCJoX2tidHVcIjogMC4wLCBcIndfb1wiOiBbMC4wLCAwLjAsIDAuMCwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFswLjAsIDAuMCwgMC4wLCAwLjAsIDAuMF19LCBcIjEwMVwiOiB7XCJuYW1lXCI6IFwiR1IxXCIsIFwiZGVsdGFcIjogMC40LCBcIk1feF9kZWFkX3BjdFwiOiAxNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjAwNDYsIDAuMCwgMC4wLCAwLjAxMzgsIDAuMF0sIFwic2lnbWFcIjogWzIyMDAuMCwgMTA5LjAsIDMwLjAsIDIwMDAuMCwgMC4wXX0sIFwiMTAyXCI6IHtcIm5hbWVcIjogXCJHUjJcIiwgXCJkZWx0YVwiOiAxLjAsIFwiTV94X2RlYWRfcGN0XCI6IDE1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDA0NiwgMC4wLCAwLjAsIDAuMDQ1OSwgMC4wXSwgXCJzaWdtYVwiOiBbMjAwMC4wLCAxMDkuMCwgMzAuMCwgMTgwMC4wLCAwLjBdfSwgXCIxMDNcIjoge1wibmFtZVwiOiBcIkdSM1wiLCBcImRlbHRhXCI6IDIuMCwgXCJNX3hfZGVhZF9wY3RcIjogMzAuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4wMDQ2LCAwLjAxODQsIDAuMCwgMC4wNjg5LCAwLjBdLCBcInNpZ21hXCI6IFsxNTAwLjAsIDEwOS4wLCAzMC4wLCAxMzAwLjAsIDAuMF19LCBcIjEwNFwiOiB7XCJuYW1lXCI6IFwiR1I0XCIsIFwiZGVsdGFcIjogMi4wLCBcIk1feF9kZWFkX3BjdFwiOiAxNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjAxMTUsIDAuMCwgMC4wLCAwLjA4NzIsIDAuMF0sIFwic2lnbWFcIjogWzIwMDAuMCwgMTA5LjAsIDMwLjAsIDE4MDAuMCwgMC4wXX0sIFwiMTA1XCI6IHtcIm5hbWVcIjogXCJHUjVcIiwgXCJkZWx0YVwiOiAxLjUsIFwiTV94X2RlYWRfcGN0XCI6IDQwLjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDE4NCwgMC4wLCAwLjAsIDAuMTE0OCwgMC4wXSwgXCJzaWdtYVwiOiBbMTgwMC4wLCAxMDkuMCwgMzAuMCwgMTYwMC4wLCAwLjBdfSwgXCIxMDZcIjoge1wibmFtZVwiOiBcIkdSNlwiLCBcImRlbHRhXCI6IDEuNSwgXCJNX3hfZGVhZF9wY3RcIjogNDAuMCwgXCJoX2tidHVcIjogOS4wLCBcIndfb1wiOiBbMC4wMDQ2LCAwLjAsIDAuMCwgMC4xNTYxLCAwLjBdLCBcInNpZ21hXCI6IFsyMjAwLjAsIDEwOS4wLCAzMC4wLCAyMDAwLjAsIDAuMF19LCBcIjEwN1wiOiB7XCJuYW1lXCI6IFwiR1I3XCIsIFwiZGVsdGFcIjogMy4wLCBcIk1feF9kZWFkX3BjdFwiOiAxNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjA0NTksIDAuMCwgMC4wLCAwLjI0NzksIDAuMF0sIFwic2lnbWFcIjogWzIwMDAuMCwgMTA5LjAsIDMwLjAsIDE4MDAuMCwgMC4wXX0sIFwiMTA4XCI6IHtcIm5hbWVcIjogXCJHUjhcIiwgXCJkZWx0YVwiOiA0LjAsIFwiTV94X2RlYWRfcGN0XCI6IDMwLjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDIzLCAwLjA0NTksIDAuMCwgMC4zMzUyLCAwLjBdLCBcInNpZ21hXCI6IFsxNTAwLjAsIDEwOS4wLCAzMC4wLCAxMzAwLjAsIDAuMF19LCBcIjEwOVwiOiB7XCJuYW1lXCI6IFwiR1I5XCIsIFwiZGVsdGFcIjogNS4wLCBcIk1feF9kZWFkX3BjdFwiOiA0MC4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjA0NTksIDAuMDQ1OSwgMC4wLCAwLjQxMzIsIDAuMF0sIFwic2lnbWFcIjogWzE4MDAuMCwgMTA5LjAsIDMwLjAsIDE2MDAuMCwgMC4wXX0sIFwiMTIxXCI6IHtcIm5hbWVcIjogXCJHUzFcIiwgXCJkZWx0YVwiOiAwLjksIFwiTV94X2RlYWRfcGN0XCI6IDE1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDA5MiwgMC4wLCAwLjAsIDAuMDIzLCAwLjAyOThdLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAzMC4wLCAxODAwLjAsIDE4MDAuMF19LCBcIjEyMlwiOiB7XCJuYW1lXCI6IFwiR1MyXCIsIFwiZGVsdGFcIjogMS41LCBcIk1feF9kZWFkX3BjdFwiOiAxNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjAyMywgMC4wMjMsIDAuMCwgMC4wMjc1LCAwLjA0NTldLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAzMC4wLCAxODAwLjAsIDE4MDAuMF19LCBcIjEyM1wiOiB7XCJuYW1lXCI6IFwiR1MzXCIsIFwiZGVsdGFcIjogMS44LCBcIk1feF9kZWFkX3BjdFwiOiA0MC4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjAxMzgsIDAuMDExNSwgMC4wLCAwLjA2NjYsIDAuMDU3NF0sIFwic2lnbWFcIjogWzE4MDAuMCwgMTA5LjAsIDMwLjAsIDE2MDAuMCwgMTYwMC4wXX0sIFwiMTI0XCI6IHtcIm5hbWVcIjogXCJHUzRcIiwgXCJkZWx0YVwiOiAyLjEsIFwiTV94X2RlYWRfcGN0XCI6IDQwLjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDg3MiwgMC4wMTM4LCAwLjAwNDYsIDAuMTU2MSwgMC4zMjZdLCBcInNpZ21hXCI6IFsxODAwLjAsIDEwOS4wLCAzMC4wLCAxNjAwLjAsIDE2MDAuMF19LCBcIjE0MVwiOiB7XCJuYW1lXCI6IFwiU0gxXCIsIFwiZGVsdGFcIjogMS4wLCBcIk1feF9kZWFkX3BjdFwiOiAxNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjAxMTUsIDAuMDExNSwgMC4wLCAwLjAwNjksIDAuMDU5N10sIFwic2lnbWFcIjogWzIwMDAuMCwgMTA5LjAsIDMwLjAsIDE4MDAuMCwgMTYwMC4wXX0sIFwiMTQyXCI6IHtcIm5hbWVcIjogXCJTSDJcIiwgXCJkZWx0YVwiOiAxLjAsIFwiTV94X2RlYWRfcGN0XCI6IDE1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDYyLCAwLjExMDIsIDAuMDM0NCwgMC4wLCAwLjE3NjhdLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAzMC4wLCAwLjAsIDE2MDAuMF19LCBcIjE0M1wiOiB7XCJuYW1lXCI6IFwiU0gzXCIsIFwiZGVsdGFcIjogMi40LCBcIk1feF9kZWFkX3BjdFwiOiA0MC4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjAyMDcsIDAuMTM3NywgMC4wLCAwLjAsIDAuMjg0N10sIFwic2lnbWFcIjogWzE2MDAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMTQwMC4wXX0sIFwiMTQ0XCI6IHtcIm5hbWVcIjogXCJTSDRcIiwgXCJkZWx0YVwiOiAzLjAsIFwiTV94X2RlYWRfcGN0XCI6IDMwLjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDM5LCAwLjA1MjgsIDAuMDA5MiwgMC4wLCAwLjExNzFdLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAzMC4wLCAxODAwLjAsIDE2MDAuMF19LCBcIjE0NVwiOiB7XCJuYW1lXCI6IFwiU0g1XCIsIFwiZGVsdGFcIjogNi4wLCBcIk1feF9kZWFkX3BjdFwiOiAxNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjE2NTMsIDAuMDk2NCwgMC4wLCAwLjAsIDAuMTMzMV0sIFwic2lnbWFcIjogWzc1MC4wLCAxMDkuMCwgMzAuMCwgMC4wLCAxNjAwLjBdfSwgXCIxNDZcIjoge1wibmFtZVwiOiBcIlNINlwiLCBcImRlbHRhXCI6IDIuMCwgXCJNX3hfZGVhZF9wY3RcIjogMzAuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4xMzMxLCAwLjA2NjYsIDAuMCwgMC4wLCAwLjA2NDNdLCBcInNpZ21hXCI6IFs3NTAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMTYwMC4wXX0sIFwiMTQ3XCI6IHtcIm5hbWVcIjogXCJTSDdcIiwgXCJkZWx0YVwiOiA2LjAsIFwiTV94X2RlYWRfcGN0XCI6IDE1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMTYwNywgMC4yNDMzLCAwLjEwMSwgMC4wLCAwLjE1NjFdLCBcInNpZ21hXCI6IFs3NTAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMTYwMC4wXX0sIFwiMTQ4XCI6IHtcIm5hbWVcIjogXCJTSDhcIiwgXCJkZWx0YVwiOiAzLjAsIFwiTV94X2RlYWRfcGN0XCI6IDQwLjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDk0MSwgMC4xNTYxLCAwLjAzOSwgMC4wLCAwLjE5OTddLCBcInNpZ21hXCI6IFs3NTAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMTYwMC4wXX0sIFwiMTQ5XCI6IHtcIm5hbWVcIjogXCJTSDlcIiwgXCJkZWx0YVwiOiA0LjQsIFwiTV94X2RlYWRfcGN0XCI6IDQwLjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMjA2NiwgMC4xMTI1LCAwLjAsIDAuMDcxMiwgMC4zMjE0XSwgXCJzaWdtYVwiOiBbNzUwLjAsIDEwOS4wLCAzMC4wLCAxODAwLjAsIDE1MDAuMF19LCBcIjE2MVwiOiB7XCJuYW1lXCI6IFwiVFUxXCIsIFwiZGVsdGFcIjogMC42LCBcIk1feF9kZWFkX3BjdFwiOiAyMC4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjAwOTIsIDAuMDQxMywgMC4wNjg5LCAwLjAwOTIsIDAuMDQxM10sIFwic2lnbWFcIjogWzIwMDAuMCwgMTA5LjAsIDMwLjAsIDE4MDAuMCwgMTYwMC4wXX0sIFwiMTYyXCI6IHtcIm5hbWVcIjogXCJUVTJcIiwgXCJkZWx0YVwiOiAxLjAsIFwiTV94X2RlYWRfcGN0XCI6IDMwLjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDQzNiwgMC4wODI2LCAwLjA1NzQsIDAuMCwgMC4wMDkyXSwgXCJzaWdtYVwiOiBbMjAwMC4wLCAxMDkuMCwgMzAuMCwgMC4wLCAxNjAwLjBdfSwgXCIxNjNcIjoge1wibmFtZVwiOiBcIlRVM1wiLCBcImRlbHRhXCI6IDEuMywgXCJNX3hfZGVhZF9wY3RcIjogMzAuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4wNTA1LCAwLjAwNjksIDAuMDExNSwgMC4wMjk4LCAwLjA1MDVdLCBcInNpZ21hXCI6IFsxODAwLjAsIDEwOS4wLCAzMC4wLCAxNjAwLjAsIDE0MDAuMF19LCBcIjE2NFwiOiB7XCJuYW1lXCI6IFwiVFU0XCIsIFwiZGVsdGFcIjogMC41LCBcIk1feF9kZWFkX3BjdFwiOiAxMi4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjIwNjYsIDAuMCwgMC4wLCAwLjAsIDAuMDkxOF0sIFwic2lnbWFcIjogWzIzMDAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMjAwMC4wXX0sIFwiMTY1XCI6IHtcIm5hbWVcIjogXCJUVTVcIiwgXCJkZWx0YVwiOiAxLjAsIFwiTV94X2RlYWRfcGN0XCI6IDI1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMTgzNywgMC4xODM3LCAwLjEzNzcsIDAuMCwgMC4xMzc3XSwgXCJzaWdtYVwiOiBbMTUwMC4wLCAxMDkuMCwgMzAuMCwgMC4wLCA3NTAuMF19LCBcIjE4MVwiOiB7XCJuYW1lXCI6IFwiVEwxXCIsIFwiZGVsdGFcIjogMC4yLCBcIk1feF9kZWFkX3BjdFwiOiAzMC4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjA0NTksIDAuMTAxLCAwLjE2NTMsIDAuMCwgMC4wXSwgXCJzaWdtYVwiOiBbMjAwMC4wLCAxMDkuMCwgMzAuMCwgMC4wLCAwLjBdfSwgXCIxODJcIjoge1wibmFtZVwiOiBcIlRMMlwiLCBcImRlbHRhXCI6IDAuMiwgXCJNX3hfZGVhZF9wY3RcIjogMjUuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4wNjQzLCAwLjEwNTYsIDAuMTAxLCAwLjAsIDAuMF0sIFwic2lnbWFcIjogWzIwMDAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMC4wXX0sIFwiMTgzXCI6IHtcIm5hbWVcIjogXCJUTDNcIiwgXCJkZWx0YVwiOiAwLjMsIFwiTV94X2RlYWRfcGN0XCI6IDIwLjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDIzLCAwLjEwMSwgMC4xMjg2LCAwLjAsIDAuMF0sIFwic2lnbWFcIjogWzIwMDAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMC4wXX0sIFwiMTg0XCI6IHtcIm5hbWVcIjogXCJUTDRcIiwgXCJkZWx0YVwiOiAwLjQsIFwiTV94X2RlYWRfcGN0XCI6IDI1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMDIzLCAwLjA2ODksIDAuMTkyOCwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAzMC4wLCAwLjAsIDAuMF19LCBcIjE4NVwiOiB7XCJuYW1lXCI6IFwiVEw1XCIsIFwiZGVsdGFcIjogMC42LCBcIk1feF9kZWFkX3BjdFwiOiAyNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjA1MjgsIDAuMTE0OCwgMC4yMDIsIDAuMCwgMC4wXSwgXCJzaWdtYVwiOiBbMjAwMC4wLCAxMDkuMCwgMzAuMCwgMC4wLCAxNjAwLjBdfSwgXCIxODZcIjoge1wibmFtZVwiOiBcIlRMNlwiLCBcImRlbHRhXCI6IDAuMywgXCJNX3hfZGVhZF9wY3RcIjogMjUuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4xMTAyLCAwLjA1NTEsIDAuMDU1MSwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAzMC4wLCAwLjAsIDAuMF19LCBcIjE4N1wiOiB7XCJuYW1lXCI6IFwiVEw3XCIsIFwiZGVsdGFcIjogMC40LCBcIk1feF9kZWFkX3BjdFwiOiAyNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjAxMzgsIDAuMDY0MywgMC4zNzE5LCAwLjAsIDAuMF0sIFwic2lnbWFcIjogWzIwMDAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMC4wXX0sIFwiMTg4XCI6IHtcIm5hbWVcIjogXCJUTDhcIiwgXCJkZWx0YVwiOiAwLjMsIFwiTV94X2RlYWRfcGN0XCI6IDM1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMjY2MywgMC4wNjQzLCAwLjA1MDUsIDAuMCwgMC4wXSwgXCJzaWdtYVwiOiBbMTgwMC4wLCAxMDkuMCwgMzAuMCwgMC4wLCAwLjBdfSwgXCIxODlcIjoge1wibmFtZVwiOiBcIlRMOVwiLCBcImRlbHRhXCI6IDAuNiwgXCJNX3hfZGVhZF9wY3RcIjogMzUuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4zMDUzLCAwLjE1MTUsIDAuMTkwNSwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFsxODAwLjAsIDEwOS4wLCAzMC4wLCAwLjAsIDE2MDAuMF19LCBcIjIwMVwiOiB7XCJuYW1lXCI6IFwiU0IxXCIsIFwiZGVsdGFcIjogMS4wLCBcIk1feF9kZWFkX3BjdFwiOiAyNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjA2ODksIDAuMTM3NywgMC41MDUxLCAwLjAsIDAuMF0sIFwic2lnbWFcIjogWzIwMDAuMCwgMTA5LjAsIDMwLjAsIDAuMCwgMC4wXX0sIFwiMjAyXCI6IHtcIm5hbWVcIjogXCJTQjJcIiwgXCJkZWx0YVwiOiAxLjAsIFwiTV94X2RlYWRfcGN0XCI6IDI1LjAsIFwiaF9rYnR1XCI6IDguMCwgXCJ3X29cIjogWzAuMjA2NiwgMC4xOTUxLCAwLjE4MzcsIDAuMCwgMC4wXSwgXCJzaWdtYVwiOiBbMjAwMC4wLCAxMDkuMCwgMzAuMCwgMC4wLCAwLjBdfSwgXCIyMDNcIjoge1wibmFtZVwiOiBcIlNCM1wiLCBcImRlbHRhXCI6IDEuMiwgXCJNX3hfZGVhZF9wY3RcIjogMjUuMCwgXCJoX2tidHVcIjogOC4wLCBcIndfb1wiOiBbMC4yNTI1LCAwLjEyNjMsIDAuMTM3NywgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAzMC4wLCAwLjAsIDAuMF19LCBcIjIwNFwiOiB7XCJuYW1lXCI6IFwiU0I0XCIsIFwiZGVsdGFcIjogMi43LCBcIk1feF9kZWFkX3BjdFwiOiAyNS4wLCBcImhfa2J0dVwiOiA4LjAsIFwid19vXCI6IFswLjI0MSwgMC4xNjA3LCAwLjI0MSwgMC4wLCAwLjBdLCBcInNpZ21hXCI6IFsyMDAwLjAsIDEwOS4wLCAzMC4wLCAwLjAsIDAuMF19fTtcbiIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX0dyYXBoaWNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9nZW9tZXRyeV9Qb2ludF9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2dlb21ldHJ5X1BvbHlnb25fXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9sYXllcnNfRmVhdHVyZUxheWVyX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfbGF5ZXJzX0dyYXBoaWNzTGF5ZXJfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9hcmNnaXNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9jb3JlX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX19lbW90aW9uX3JlYWN0X2pzeF9ydW50aW1lX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDaGVjayBpZiBtb2R1bGUgZXhpc3RzIChkZXZlbG9wbWVudCBvbmx5KVxuXHRpZiAoX193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0gPT09IHVuZGVmaW5lZCkge1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIG1vZHVsZUlkICsgXCInXCIpO1xuXHRcdGUuY29kZSA9ICdNT0RVTEVfTk9UX0ZPVU5EJztcblx0XHR0aHJvdyBlO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCIvKipcclxuICogRmlyZSBUaHJlYXQgQ29uZSB3aWRnZXQg4oCUIGNsaWNrIGEgZmlyZSBvcmlnaW4sIGdldCByYXktbWFyY2hlZCBob3VybHlcclxuICogaXNvY2hyb25lcyAoUm90aGVybWVsIHBoeXNpY3MsIExBTkRGSVJFIGZ1ZWxzL3RvcG8sIE5XUyB3aW5kKSBwbHVzIEVUQXMgdG9cclxuICogQk5TRiB3aWxkZmlyZS1zdHJhdGVneSBhc3NldHMgd2l0aGluIHJhbmdlLiBQbGFubmluZy1sZXZlbDsgZXBoZW1lcmFsLlxyXG4gKi9cclxuaW1wb3J0IHsgUmVhY3QsIHR5cGUgQWxsV2lkZ2V0UHJvcHMgfSBmcm9tICdqaW11LWNvcmUnXHJcbmltcG9ydCB7IEppbXVNYXBWaWV3Q29tcG9uZW50LCB0eXBlIEppbXVNYXBWaWV3IH0gZnJvbSAnamltdS1hcmNnaXMnXHJcbmltcG9ydCBHcmFwaGljc0xheWVyIGZyb20gJ2VzcmkvbGF5ZXJzL0dyYXBoaWNzTGF5ZXInXHJcbmltcG9ydCBGZWF0dXJlTGF5ZXIgZnJvbSAnZXNyaS9sYXllcnMvRmVhdHVyZUxheWVyJ1xyXG5pbXBvcnQgR3JhcGhpYyBmcm9tICdlc3JpL0dyYXBoaWMnXHJcbmltcG9ydCBQb2x5Z29uIGZyb20gJ2VzcmkvZ2VvbWV0cnkvUG9seWdvbidcclxuaW1wb3J0IFBvaW50IGZyb20gJ2VzcmkvZ2VvbWV0cnkvUG9pbnQnXHJcbmltcG9ydCB7IGZldGNoRmlyZURhdGEsIGZldGNoUGVyaW1ldGVyRGF0YSwgY29tcHV0ZUNvbmUsIEJBTkRTLCBzY2FsZUlzb2Nocm9uZXMgfSBmcm9tICcuLi9maXJlLWNvbmUnXHJcblxyXG5jb25zdCBXRklHU19DVVJSRU5UX1BFUklNUyA9ICdodHRwczovL3NlcnZpY2VzOS5hcmNnaXMuY29tL1JIVlBLS2lGVE9OS3R4cTMvYXJjZ2lzL3Jlc3Qvc2VydmljZXMvVVNBX1dpbGRmaXJlc192MS9GZWF0dXJlU2VydmVyLzEnXHJcblxyXG5jb25zdCB7IHVzZVN0YXRlLCB1c2VSZWYsIHVzZUVmZmVjdCB9ID0gUmVhY3RcclxuXHJcbi8vIE9uZSBGZWF0dXJlTGF5ZXIgcGVyIHNlcnZpY2UgVVJMIGZvciB0aGUgbGlmZSBvZiB0aGUgYXBwLiBBIGZyZXNoXHJcbi8vIGBuZXcgRmVhdHVyZUxheWVyKC4uLilgIHBlciBxdWVyeSBsb2FkZWQgYW5kIHJldGFpbmVkIHRoYXQgc2VydmljZSdzXHJcbi8vIG1ldGFkYXRhIG9uIGV2ZXJ5IHJ1biBhbmQgbm90aGluZyBldmVyIGRlc3Ryb3llZCBpdCAodGhlIHdyaS1yZXNvdXJjZS1zZWFyY2hcclxuLy8gbGVhaywgZml4ZWQgdGhlcmUgMjAyNi0wOS0wOSkgLSBvbiBhIHBob25lIHRoYXQgaXMgbWVtb3J5IHRoYXQgbmV2ZXIgY29tZXNcclxuLy8gYmFjay4gUXVlcnkgaGFuZGxlcyBhcmUgc3RhdGVsZXNzLCBzbyBzaGFyaW5nIG9uZSBsYXllciBwZXIgVVJMIGlzIHNhZmUuXHJcbmNvbnN0IEZMX0NBQ0hFID0gbmV3IE1hcDxzdHJpbmcsIF9fZXNyaS5GZWF0dXJlTGF5ZXI+KClcclxuY29uc3QgZmVhdHVyZUxheWVyRm9yID0gKHVybDogc3RyaW5nKTogX19lc3JpLkZlYXR1cmVMYXllciA9PiB7XHJcbiAgbGV0IGZsID0gRkxfQ0FDSEUuZ2V0KHVybClcclxuICBpZiAoIWZsIHx8IChmbCBhcyBhbnkpLmRlc3Ryb3llZCkge1xyXG4gICAgZmwgPSBuZXcgRmVhdHVyZUxheWVyKHsgdXJsIH0pXHJcbiAgICBGTF9DQUNIRS5zZXQodXJsLCBmbClcclxuICB9XHJcbiAgcmV0dXJuIGZsXHJcbn1cclxuXHJcbi8vIGhvdXIgcmluZyBjb2xvcnM6IHdhcm0gbmVhciwgY29vbCBmYXJcclxuY29uc3QgSE9VUl9DT0xPUlM6IHsgW2g6IG51bWJlcl06IHN0cmluZyB9ID0geyAxOiAnI2Q3MTkxYycsIDM6ICcjZjA3YzRhJywgNjogJyNmZGFlNjEnLCAxMjogJyNlM2M3MDAnLCAyNDogJyMyYzdiYjYnIH1cclxuY29uc3QgcmluZ0NvbG9yID0gKGg6IG51bWJlcikgPT4gSE9VUl9DT0xPUlNbaF0gfHwgJyMyYzdiYjYnXHJcbmNvbnN0IGhleFRvUmdiID0gKGhleDogc3RyaW5nKSA9PiBbcGFyc2VJbnQoaGV4LnNsaWNlKDEsIDMpLCAxNiksIHBhcnNlSW50KGhleC5zbGljZSgzLCA1KSwgMTYpLCBwYXJzZUludChoZXguc2xpY2UoNSwgNyksIDE2KV1cclxuXHJcbmNvbnN0IE1PSVNUVVJFX1BSRVNFVFM6IHsgW2s6IHN0cmluZ106IHsgbGFiZWw6IHN0cmluZywgbTogbnVtYmVyW10gfSB9ID0ge1xyXG4gIGN1cmVkOiB7IGxhYmVsOiAnRmlyZSBzZWFzb24gKGN1cmVkIGdyYXNzKScsIG06IFswLjAzLCAwLjA0LCAwLjA1LCAwLjAsIDAuMzAsIDAuNjBdIH0sXHJcbiAgbW9kZXJhdGU6IHsgbGFiZWw6ICdTaG91bGRlciBzZWFzb24nLCBtOiBbMC4wNiwgMC4wNywgMC4wOCwgMC4wLCAwLjYwLCAwLjkwXSB9LFxyXG4gIGdyZWVuOiB7IGxhYmVsOiAnR3JlZW4tdXAgKHNwcmluZyknLCBtOiBbMC4wOSwgMC4xMCwgMC4xMSwgMC4wLCAxLjIwLCAxLjIwXSB9LFxyXG59XHJcblxyXG5jb25zdCBXaWRnZXQgPSAocHJvcHM6IEFsbFdpZGdldFByb3BzPGFueT4pID0+IHtcclxuICBjb25zdCBbam12LCBzZXRKbXZdID0gdXNlU3RhdGU8SmltdU1hcFZpZXc+KG51bGwpXHJcbiAgY29uc3QgW2FybWluZywgc2V0QXJtaW5nXSA9IHVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtydW5uaW5nLCBzZXRSdW5uaW5nXSA9IHVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtzdGF0dXMsIHNldFN0YXR1c10gPSB1c2VTdGF0ZSgnQ2xpY2sgXCJTZXQgZmlyZSBvcmlnaW5cIiwgdGhlbiBjbGljayB0aGUgbWFwLicpXHJcbiAgY29uc3QgW3Jlc3VsdCwgc2V0UmVzdWx0XSA9IHVzZVN0YXRlPGFueT4obnVsbClcclxuICBjb25zdCBbbW9pc3RLZXksIHNldE1vaXN0S2V5XSA9IHVzZVN0YXRlKCdjdXJlZCcpXHJcbiAgY29uc3QgW2hpZGRlbiwgc2V0SGlkZGVuXSA9IHVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IGxheWVyUmVmID0gdXNlUmVmPF9fZXNyaS5HcmFwaGljc0xheWVyPihudWxsKVxyXG4gIGNvbnN0IGNsaWNrUmVmID0gdXNlUmVmPF9fZXNyaS5IYW5kbGU+KG51bGwpXHJcbiAgY29uc3QgY2FjaGVSZWYgPSB1c2VSZWY8eyBsYXQ6IG51bWJlciwgbG9uOiBudW1iZXIsIGRhdGE6IGFueSB9IHwgbnVsbD4obnVsbClcclxuXHJcbiAgLy8gTmV2ZXIgcmVhY2ggdGhyb3VnaCBqbXYudmlldyBoZXJlOiB3aGVuIGEgaGlkZGVuIHJlZmVyZW5jZSBtYXAgaXMgcmVsZWFzZWRcclxuICAvLyBieSB3cmktbWFwLWd1YXJkIHRoZSB2aWV3IGlzIGFscmVhZHkgZGVzdHJveWVkIGFuZCBqbXYudmlldyBpcyBudWxsLlxyXG4gIC8vIExheWVyLmRlc3Ryb3koKSBkZXRhY2hlcyB0aGUgbGF5ZXIgZnJvbSB3aGF0ZXZlciBtYXAgc3RpbGwgaG9sZHMgaXQuXHJcbiAgdXNlRWZmZWN0KCgpID0+ICgpID0+IHtcclxuICAgIGlmIChjbGlja1JlZi5jdXJyZW50KSB7IHRyeSB7IGNsaWNrUmVmLmN1cnJlbnQucmVtb3ZlKCkgfSBjYXRjaCAoZSkge30gfVxyXG4gICAgY2xpY2tSZWYuY3VycmVudCA9IG51bGxcclxuICAgIGlmIChsYXllclJlZi5jdXJyZW50KSB7IHRyeSB7IGxheWVyUmVmLmN1cnJlbnQuZGVzdHJveSgpIH0gY2F0Y2ggKGUpIHt9IH1cclxuICAgIC8vIG51bGwgaXQsIG9yIGVuc3VyZUxheWVyKCkgcmV1c2VzIGEgZGV0YWNoZWQgbGF5ZXIgYWZ0ZXIgYSB2aWV3IGNoYW5nZVxyXG4gICAgbGF5ZXJSZWYuY3VycmVudCA9IG51bGxcclxuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSByZWFjdC1ob29rcy9leGhhdXN0aXZlLWRlcHNcclxuICB9LCBbam12XSlcclxuXHJcbiAgY29uc3QgZW5zdXJlTGF5ZXIgPSAodmlldzogX19lc3JpLk1hcFZpZXcpID0+IHtcclxuICAgIGlmICghbGF5ZXJSZWYuY3VycmVudCkge1xyXG4gICAgICBsYXllclJlZi5jdXJyZW50ID0gbmV3IEdyYXBoaWNzTGF5ZXIoeyB0aXRsZTogJ0ZpcmUgdGhyZWF0IGNvbmUgKGVwaGVtZXJhbCknLCBsaXN0TW9kZTogJ2hpZGUnIH0pXHJcbiAgICAgIHZpZXcubWFwLmFkZChsYXllclJlZi5jdXJyZW50KVxyXG4gICAgfVxyXG4gICAgcmV0dXJuIGxheWVyUmVmLmN1cnJlbnRcclxuICB9XHJcblxyXG4gIGNvbnN0IGNvbmVDZmcgPSAoKSA9PiAoe1xyXG4gICAgbWF4SG91cnM6IHByb3BzLmNvbmZpZy5tYXhIb3VycyA/PyAyNCxcclxuICAgIGlzb2Nocm9uZUhvdXJzOiAocHJvcHMuY29uZmlnLmlzb2Nocm9uZUhvdXJzID8/IFsxLCAzLCA2LCAxMiwgMjRdKS5hc011dGFibGU/LigpID8/IHByb3BzLmNvbmZpZy5pc29jaHJvbmVIb3VycyxcclxuICAgIG1heFJhZGl1c0ttOiBwcm9wcy5jb25maWcubWF4UmFkaXVzS20gPz8gMzAsXHJcbiAgICBiZWFyaW5nczogcHJvcHMuY29uZmlnLmJlYXJpbmdzID8/IDI0LFxyXG4gICAgc3RlcE06IHByb3BzLmNvbmZpZy5zdGVwTSA/PyA1MDAsXHJcbiAgICBtb2lzdHVyZTogTU9JU1RVUkVfUFJFU0VUU1ttb2lzdEtleV0ubSxcclxuICAgIHZlcmJvc2U6IGZhbHNlLFxyXG4gIH0pXHJcblxyXG4gIGFzeW5jIGZ1bmN0aW9uIGxvYWRBc3NldHMobGF0OiBudW1iZXIsIGxvbjogbnVtYmVyLCByYWRpdXNLbTogbnVtYmVyKSB7XHJcbiAgICBjb25zdCBvdXQ6IGFueVtdID0gW11cclxuICAgIGZvciAoY29uc3QgbGMgb2YgKHByb3BzLmNvbmZpZy5hc3NldExheWVycyA/PyBbXSkgYXMgYW55KSB7XHJcbiAgICAgIHRyeSB7XHJcbiAgICAgICAgY29uc3QgZmwgPSBmZWF0dXJlTGF5ZXJGb3IobGMudXJsKVxyXG4gICAgICAgIGNvbnN0IHEgPSBmbC5jcmVhdGVRdWVyeSgpXHJcbiAgICAgICAgcS53aGVyZSA9ICcxPTEnXHJcbiAgICAgICAgcS5vdXRGaWVsZHMgPSBbbGMubmFtZUZpZWxkLCAuLi4obGMuZXh0cmFGaWVsZHMgfHwgW10pXVxyXG4gICAgICAgIHEucmV0dXJuR2VvbWV0cnkgPSB0cnVlXHJcbiAgICAgICAgcS5vdXRTcGF0aWFsUmVmZXJlbmNlID0geyB3a2lkOiA0MzI2IH0gYXMgYW55XHJcbiAgICAgICAgY29uc3QgZnMgPSBhd2FpdCBmbC5xdWVyeUZlYXR1cmVzKHEpXHJcbiAgICAgICAgZm9yIChjb25zdCBmIG9mIGZzLmZlYXR1cmVzKSB7XHJcbiAgICAgICAgICBjb25zdCBnID0gZi5nZW9tZXRyeSBhcyBfX2VzcmkuUG9pbnRcclxuICAgICAgICAgIGlmICghZyB8fCBnLnR5cGUgIT09ICdwb2ludCcpIGNvbnRpbnVlXHJcbiAgICAgICAgICBjb25zdCBkS20gPSA2MzcxLjAwODggKiAyICogTWF0aC5hc2luKE1hdGguc3FydChcclxuICAgICAgICAgICAgTWF0aC5zaW4oKGcueSAtIGxhdCkgKiBNYXRoLlBJIC8gMzYwKSAqKiAyICtcclxuICAgICAgICAgICAgTWF0aC5jb3MobGF0ICogTWF0aC5QSSAvIDE4MCkgKiBNYXRoLmNvcyhnLnkgKiBNYXRoLlBJIC8gMTgwKSAqIE1hdGguc2luKChnLnggLSBsb24pICogTWF0aC5QSSAvIDM2MCkgKiogMikpXHJcbiAgICAgICAgICBpZiAoZEttIDw9IHJhZGl1c0ttKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGRldGFpbCA9IChsYy5leHRyYUZpZWxkcyB8fCBbXSkubWFwKChlOiBzdHJpbmcpID0+IGYuYXR0cmlidXRlc1tlXSkuZmlsdGVyKEJvb2xlYW4pLmpvaW4oJyDCtyAnKVxyXG4gICAgICAgICAgICBvdXQucHVzaCh7IG5hbWU6IGAke2YuYXR0cmlidXRlc1tsYy5uYW1lRmllbGRdIHx8ICdhc3NldCd9JHtkZXRhaWwgPyAnICgnICsgZGV0YWlsICsgJyknIDogJyd9YCwgbGF0OiBnLnksIGxvbjogZy54IH0pXHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICB9IGNhdGNoIHsgLyogcGVyLWxheWVyIGZhaWx1cmUgdG9sZXJhdGVkICovIH1cclxuICAgIH1cclxuICAgIHJldHVybiBvdXRcclxuICB9XHJcblxyXG4gIGNvbnN0IGRyYXcgPSAodmlldzogX19lc3JpLk1hcFZpZXcsIHJlczogYW55KSA9PiB7XHJcbiAgICBjb25zdCBsYXllciA9IGVuc3VyZUxheWVyKHZpZXcpXHJcbiAgICBsYXllci5yZW1vdmVBbGwoKVxyXG4gICAgLy8gb3V0ZXIgdW5jZXJ0YWludHkgYmFuZHMgZmlyc3QgKDI0aCByaW5ncyBvbmx5LCBmYWludCk6IEVYVFJFTUUgZG90dGVkLCBNQVggZGFzaGVkXHJcbiAgICBmb3IgKGNvbnN0IFtiYW5kLCBzdHlsZV0gb2YgW1snZXh0cmVtZScsICdkb3QnXSwgWydtYXgnLCAnZGFzaCddXSBhcyBhbnkpIHtcclxuICAgICAgY29uc3QgYnJlcyA9IHJlcy5iYW5kcz8uW2JhbmRdXHJcbiAgICAgIGlmICghYnJlcykgY29udGludWVcclxuICAgICAgY29uc3QgaXNvID0gYnJlcy5pc29jaHJvbmVzW2JyZXMuaXNvY2hyb25lcy5sZW5ndGggLSAxXVxyXG4gICAgICBpZiAoIWlzbykgY29udGludWVcclxuICAgICAgY29uc3QgY29vcmRzID0gaXNvLnJpbmcubWFwKChwOiBhbnkpID0+IFtwLmxvbiwgcC5sYXRdKTsgY29vcmRzLnB1c2goY29vcmRzWzBdKVxyXG4gICAgICBsYXllci5hZGQobmV3IEdyYXBoaWMoe1xyXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgUG9seWdvbih7IHJpbmdzOiBbY29vcmRzXSBhcyBhbnksIHNwYXRpYWxSZWZlcmVuY2U6IHsgd2tpZDogNDMyNiB9IGFzIGFueSB9KSxcclxuICAgICAgICBzeW1ib2w6IHtcclxuICAgICAgICAgIHR5cGU6ICdzaW1wbGUtZmlsbCcsIGNvbG9yOiBbMjE1LCAyNSwgMjgsIGJhbmQgPT09ICdleHRyZW1lJyA/IDAuMDQgOiAwLjA3XSxcclxuICAgICAgICAgIG91dGxpbmU6IHsgY29sb3I6IGJhbmQgPT09ICdleHRyZW1lJyA/ICcjOGIwMDAwJyA6ICcjZDcxOTFjJywgd2lkdGg6IDEuNSwgc3R5bGUgfSBhcyBhbnksXHJcbiAgICAgICAgfSBhcyBhbnksXHJcbiAgICAgICAgcG9wdXBUZW1wbGF0ZToge1xyXG4gICAgICAgICAgdGl0bGU6IGJhbmQgPT09ICdleHRyZW1lJ1xyXG4gICAgICAgICAgICA/IGAke2lzby5ob3VyfS1ociBwOTkgYmFuZCAow5cke0JBTkRTLmV4dHJlbWV9LCBjb3ZlcmVkICR7QkFORFMuY292ZXJhZ2VfcGN0LmV4dHJlbWV9JSBvZiB2YWxpZGF0aW9uIGRheXMpYFxyXG4gICAgICAgICAgICA6IGAke2lzby5ob3VyfS1ociBwOTAgYmFuZCAow5cke0JBTkRTLm1heH0sIGNvdmVyZWQgJHtCQU5EUy5jb3ZlcmFnZV9wY3QubWF4fSUgb2YgdmFsaWRhdGlvbiBkYXlzKWAsXHJcbiAgICAgICAgICBjb250ZW50OiBgTWVhc3VyZWQgZXhjZWVkYW5jZSBiYW5kLCBmaXR0ZWQgJHtCQU5EUy5maXR0ZWR9IG92ZXIgJHtCQU5EUy5uX2dyb3dlcl9kYXlzfSBzY29yZWQgZmlyZS1kYXlzLiBUaGUgc29saWQgcmluZ3MgYXJlIHRoZSBwNTAgYmVzdCBlc3RpbWF0ZSBhbmQgYXJlIGV4Y2VlZGVkIGFib3V0ICR7MTAwIC0gQkFORFMuY292ZXJhZ2VfcGN0Lmxpa2VseX0lIG9mIHRoZSB0aW1lLmAsXHJcbiAgICAgICAgfSBhcyBhbnksXHJcbiAgICAgIH0pKVxyXG4gICAgfVxyXG4gICAgLy8gZmFydGhlc3QgcmluZ3MgZmlyc3Qgc28gbmVhciByaW5ncyByZW5kZXIgb24gdG9wXHJcbiAgICBjb25zdCBpc29zID0gWy4uLnJlcy5pc29jaHJvbmVzXS5zb3J0KChhLCBiKSA9PiBiLmhvdXIgLSBhLmhvdXIpXHJcbiAgICBmb3IgKGNvbnN0IGlzbyBvZiBpc29zKSB7XHJcbiAgICAgIGNvbnN0IGNvb3JkcyA9IGlzby5yaW5nLm1hcCgocDogYW55KSA9PiBbcC5sb24sIHAubGF0XSlcclxuICAgICAgY29vcmRzLnB1c2goY29vcmRzWzBdKVxyXG4gICAgICBsYXllci5hZGQobmV3IEdyYXBoaWMoe1xyXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgUG9seWdvbih7IHJpbmdzOiBbY29vcmRzXSBhcyBhbnksIHNwYXRpYWxSZWZlcmVuY2U6IHsgd2tpZDogNDMyNiB9IGFzIGFueSB9KSxcclxuICAgICAgICBzeW1ib2w6IHtcclxuICAgICAgICAgIHR5cGU6ICdzaW1wbGUtZmlsbCcsIGNvbG9yOiBbLi4uaGV4VG9SZ2IocmluZ0NvbG9yKGlzby5ob3VyKSksIDAuMTJdLFxyXG4gICAgICAgICAgb3V0bGluZTogeyBjb2xvcjogcmluZ0NvbG9yKGlzby5ob3VyKSwgd2lkdGg6IDIgfSxcclxuICAgICAgICB9IGFzIGFueSxcclxuICAgICAgICBwb3B1cFRlbXBsYXRlOiB7IHRpdGxlOiBgJHtpc28uaG91cn0taG91ciByZWFjaGAsIGNvbnRlbnQ6ICdQbGFubmluZy1sZXZlbCBzdXJmYWNlIHNwcmVhZCBlbnZlbG9wZS4nIH0gYXMgYW55LFxyXG4gICAgICB9KSlcclxuICAgICAgLy8gaG91ciBsYWJlbCBhdCB0aGUgcmluZydzIGZhcnRoZXN0IHBvaW50XHJcbiAgICAgIGNvbnN0IGZhciA9IGlzby5yaW5nLnJlZHVjZSgobTogYW55LCBwOiBhbnkpID0+IChwLmRpc3Rfa20gPiBtLmRpc3Rfa20gPyBwIDogbSksIGlzby5yaW5nWzBdKVxyXG4gICAgICBpZiAoZmFyLmRpc3Rfa20gPiAwLjA1KSB7XHJcbiAgICAgICAgbGF5ZXIuYWRkKG5ldyBHcmFwaGljKHtcclxuICAgICAgICAgIGdlb21ldHJ5OiBuZXcgUG9pbnQoeyBsYXRpdHVkZTogZmFyLmxhdCwgbG9uZ2l0dWRlOiBmYXIubG9uIH0pLFxyXG4gICAgICAgICAgc3ltYm9sOiB7IHR5cGU6ICd0ZXh0JywgdGV4dDogYCR7aXNvLmhvdXJ9IGhyYCwgY29sb3I6IHJpbmdDb2xvcihpc28uaG91ciksIGhhbG9Db2xvcjogJyNmZmYnLCBoYWxvU2l6ZTogMS41LCBmb250OiB7IHNpemU6IDEwLCB3ZWlnaHQ6ICdib2xkJyB9IH0gYXMgYW55LFxyXG4gICAgICAgIH0pKVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgICBpZiAocmVzLm1vZGUgPT09ICdwZXJpbWV0ZXInICYmIHJlcy5zb3VyY2VQZXJpbWV0ZXIpIHtcclxuICAgICAgLy8gY3VycmVudCBmaXJlIGZvb3RwcmludCAodGhlIHByZWRpY3Rpb24ncyBzdGFydGluZyBlZGdlKVxyXG4gICAgICBsYXllci5hZGQobmV3IEdyYXBoaWMoe1xyXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgUG9seWdvbih7IHJpbmdzOiByZXMuc291cmNlUGVyaW1ldGVyLnJpbmdzIGFzIGFueSwgc3BhdGlhbFJlZmVyZW5jZTogeyB3a2lkOiA0MzI2IH0gYXMgYW55IH0pLFxyXG4gICAgICAgIHN5bWJvbDogeyB0eXBlOiAnc2ltcGxlLWZpbGwnLCBjb2xvcjogWzkwLCAyMCwgMTAsIDAuMzVdLCBvdXRsaW5lOiB7IGNvbG9yOiAnIzVhMTQwYScsIHdpZHRoOiAyIH0gfSBhcyBhbnksXHJcbiAgICAgICAgcG9wdXBUZW1wbGF0ZTogeyB0aXRsZTogYCR7cmVzLnNvdXJjZVBlcmltZXRlci5uYW1lfSDigJQgY3VycmVudCBwZXJpbWV0ZXJgLCBjb250ZW50OiBgJHsocmVzLnNvdXJjZVBlcmltZXRlci5hY3JlcyB8fCAwKS50b0ZpeGVkKDApfSBhYyAoV0ZJR1MpYCB9IGFzIGFueSxcclxuICAgICAgfSkpXHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICBsYXllci5hZGQobmV3IEdyYXBoaWMoe1xyXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgUG9pbnQoeyBsYXRpdHVkZTogcmVzLm9yaWdpbi5sYXQsIGxvbmdpdHVkZTogcmVzLm9yaWdpbi5sb24gfSksXHJcbiAgICAgICAgc3ltYm9sOiB7IHR5cGU6ICdzaW1wbGUtbWFya2VyJywgc3R5bGU6ICdkaWFtb25kJywgc2l6ZTogMTIsIGNvbG9yOiAnI2Q3MTkxYycsIG91dGxpbmU6IHsgY29sb3I6ICcjZmZmJywgd2lkdGg6IDEuNSB9IH0gYXMgYW55LFxyXG4gICAgICAgIHBvcHVwVGVtcGxhdGU6IHsgdGl0bGU6ICdGaXJlIG9yaWdpbicsIGNvbnRlbnQ6IGBwZWFrIDI0aCB3aW5kICR7cmVzLndpbmQubXBofSBtcGggZnJvbSAke3Jlcy53aW5kLmNvbXBhc3N9YCB9IGFzIGFueSxcclxuICAgICAgfSkpXHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvKiogUGVyaW1ldGVyIG1vZGU6IGZpbmQgdGhlIGFjdGl2ZSBXRklHUyBmaXJlIGF0L25lYXIgdGhlIGNsaWNrLiAqL1xyXG4gIGFzeW5jIGZ1bmN0aW9uIGZpbmRBY3RpdmVQZXJpbWV0ZXIobGF0OiBudW1iZXIsIGxvbjogbnVtYmVyKSB7XHJcbiAgICBjb25zdCBmbCA9IGZlYXR1cmVMYXllckZvcihXRklHU19DVVJSRU5UX1BFUklNUylcclxuICAgIGNvbnN0IHEgPSBmbC5jcmVhdGVRdWVyeSgpXHJcbiAgICBxLmdlb21ldHJ5ID0gbmV3IFBvaW50KHsgbGF0aXR1ZGU6IGxhdCwgbG9uZ2l0dWRlOiBsb24gfSlcclxuICAgIHEuZGlzdGFuY2UgPSAzMDAwOyBxLnVuaXRzID0gJ21ldGVycycgYXMgYW55XHJcbiAgICBxLnNwYXRpYWxSZWxhdGlvbnNoaXAgPSAnaW50ZXJzZWN0cydcclxuICAgIHEub3V0RmllbGRzID0gWydJbmNpZGVudE5hbWUnLCAnR0lTQWNyZXMnXVxyXG4gICAgcS5yZXR1cm5HZW9tZXRyeSA9IHRydWVcclxuICAgIHEub3V0U3BhdGlhbFJlZmVyZW5jZSA9IHsgd2tpZDogNDMyNiB9IGFzIGFueVxyXG4gICAgY29uc3QgZnMgPSBhd2FpdCBmbC5xdWVyeUZlYXR1cmVzKHEpXHJcbiAgICBjb25zdCBmID0gZnMuZmVhdHVyZXMuc29ydCgoYSwgYikgPT4gKGIuYXR0cmlidXRlcy5HSVNBY3JlcyB8fCAwKSAtIChhLmF0dHJpYnV0ZXMuR0lTQWNyZXMgfHwgMCkpWzBdXHJcbiAgICBpZiAoIWYpIHJldHVybiBudWxsXHJcbiAgICByZXR1cm4geyBuYW1lOiBmLmF0dHJpYnV0ZXMuSW5jaWRlbnROYW1lLCBhY3JlczogZi5hdHRyaWJ1dGVzLkdJU0FjcmVzLCByaW5nczogKGYuZ2VvbWV0cnkgYXMgYW55KS5yaW5ncyB9XHJcbiAgfVxyXG5cclxuICBjb25zdCBydW5QZXJpbUF0ID0gYXN5bmMgKGxhdDogbnVtYmVyLCBsb246IG51bWJlcikgPT4ge1xyXG4gICAgc2V0UnVubmluZyh0cnVlKTsgc2V0UmVzdWx0KG51bGwpXHJcbiAgICBzZXRTdGF0dXMoJ0xvb2tpbmcgZm9yIGFuIGFjdGl2ZSBmaXJlIHBlcmltZXRlciBhdCB0aGUgY2xpY2vigKYnKVxyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgZmlyZSA9IGF3YWl0IGZpbmRBY3RpdmVQZXJpbWV0ZXIobGF0LCBsb24pXHJcbiAgICAgIGlmICghZmlyZSkgeyBzZXRTdGF0dXMoJ05vIGFjdGl2ZSBXRklHUyBwZXJpbWV0ZXIgd2l0aGluIDMga20gb2YgdGhhdCBjbGljayDigJQgdXNlIHBvaW50IG1vZGUgZm9yIGEgaHlwb3RoZXRpY2FsIHN0YXJ0LicpOyByZXR1cm4gfVxyXG4gICAgICBzZXRTdGF0dXMoYCR7ZmlyZS5uYW1lfSAoJHtmaXJlLmFjcmVzPy50b0ZpeGVkKDApfSBhYyk6IHNhbXBsaW5nIGZ1ZWxzIGFyb3VuZCB0aGUgcGVyaW1ldGVy4oCmYClcclxuICAgICAgY29uc3QgY2ZnID0gY29uZUNmZygpIGFzIGFueVxyXG4gICAgICBjZmcucGVyaW1ldGVyU2VlZHMgPSA0MFxyXG4gICAgICBjZmcuYXNzZXRzID0gYXdhaXQgbG9hZEFzc2V0cyhsYXQsIGxvbiwgY2ZnLm1heFJhZGl1c0ttICsgMjApXHJcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBmZXRjaFBlcmltZXRlckRhdGEoZmlyZS5yaW5ncywgY2ZnKVxyXG4gICAgICBjYWNoZVJlZi5jdXJyZW50ID0geyBsYXQsIGxvbiwgZGF0YSB9XHJcbiAgICAgIGNvbnN0IGd1c3QgPSBkYXRhLndpbmQuZ3VzdE1waCB8fCBkYXRhLndpbmQubXBoICogMS42XHJcbiAgICAgIGNvbnN0IGxpa2VseSA9IGNvbXB1dGVDb25lKGRhdGEsIGNmZylcclxuICAgICAgLy8gQmFuZHMgYXJlIE1FQVNVUkVEIGV4Y2VlZGFuY2UgbXVsdGlwbGllcnMgb24gdGhlIGxpa2VseSBkaXN0YW5jZVxyXG4gICAgICAvLyAoQkFORFMsIGZpdHRlZCBmcm9tIGFjdHVhbC9wcmVkaWN0ZWQgb3ZlciA0MiBjbGVhbiBncm93ZXIgZmlyZS1kYXlzKSxcclxuICAgICAgLy8gbm90IHR3byBtb3JlIHBoeXNpY3MgcnVucyB3aXRoIGEgaGFuZC1zZXQgMS41eC4gVGhlIG9sZCBwcmVzZXRzIHdlcmVcclxuICAgICAgLy8gYXNzZXJ0ZWQgcmF0aGVyIHRoYW4gdmFsaWRhdGVkLCBhbmQgdGhlIHJlYWwgcDk5IGlzIH45eCwgbm90IDEuNXguXHJcbiAgICAgIGNvbnN0IG1heCA9IHNjYWxlSXNvY2hyb25lcyhsaWtlbHksIEJBTkRTLm1heClcclxuICAgICAgY29uc3QgZXh0cmVtZSA9IHNjYWxlSXNvY2hyb25lcyhsaWtlbHksIEJBTkRTLmV4dHJlbWUpXHJcbiAgICAgIGNvbnN0IHJlczogYW55ID0gbGlrZWx5XHJcbiAgICAgIHJlcy5iYW5kcyA9IHsgbWF4LCBleHRyZW1lLCBndXN0TXBoOiBndXN0IH1cclxuICAgICAgcmVzLm1vZGUgPSAncGVyaW1ldGVyJ1xyXG4gICAgICByZXMuc291cmNlUGVyaW1ldGVyID0geyBuYW1lOiBmaXJlLm5hbWUsIGFjcmVzOiBmaXJlLmFjcmVzLCByaW5nczogZmlyZS5yaW5ncyB9XHJcbiAgICAgIGRyYXcoam12LnZpZXcgYXMgX19lc3JpLk1hcFZpZXcsIHJlcylcclxuICAgICAgaWYgKGxheWVyUmVmLmN1cnJlbnQpIGxheWVyUmVmLmN1cnJlbnQudmlzaWJsZSA9IHRydWVcclxuICAgICAgc2V0SGlkZGVuKGZhbHNlKVxyXG4gICAgICBzZXRSZXN1bHQocmVzKVxyXG4gICAgICBzZXRTdGF0dXMoYCR7ZmlyZS5uYW1lfTogcHJlZGljdGVkIHBlcmltZXRlcnMgKyR7KGNmZy5pc29jaHJvbmVIb3VycyB8fCBbXSkuam9pbignLycpfWgg4oCUIHdpbmQgbWFyY2hlZCBob3VybHkgKDI0aCBwZWFrICR7cmVzLndpbmQubXBofSBtcGgsIGd1c3RzIH4ke01hdGgucm91bmQoZ3VzdCl9LCBwZWFrIGZyb20gJHtyZXMud2luZC5jb21wYXNzfSk7ICR7Y2ZnLmFzc2V0cy5sZW5ndGh9IGFzc2V0cyBjaGVja2VkIGZyb20gbmVhcmVzdCBmaXJlIGVkZ2UuYCArIChyZXMucnVuUmVjb3JkPy5hY3Rpdml0eSA/IGAgfCAke3Jlcy5ydW5SZWNvcmQuYWN0aXZpdHkuaG90c3BvdHN9IFZJSVJTIGhvdHNwb3QocykvJHtyZXMucnVuUmVjb3JkLmFjdGl2aXR5LmhvdXJzfWhgICsgKHJlcy5ydW5SZWNvcmQuYWN0aXZpdHkuZmlyZV9nYXRlZF9jb2xkID8gJyDigJQgTk8gUkVDRU5UIEhFQVQsIHByZWRpY3Rpbmcgbm8gc3ByZWFkJyA6ICcnKSA6ICcnKSlcclxuICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgc2V0U3RhdHVzKGBQZXJpbWV0ZXIgcHJlZGljdGlvbiBmYWlsZWQ6ICR7U3RyaW5nKGUpLnNsaWNlKDAsIDE0MCl9YClcclxuICAgIH0gZmluYWxseSB7IHNldFJ1bm5pbmcoZmFsc2UpIH1cclxuICB9XHJcblxyXG4gIGNvbnN0IHJ1bkF0ID0gYXN5bmMgKGxhdDogbnVtYmVyLCBsb246IG51bWJlcikgPT4ge1xyXG4gICAgc2V0UnVubmluZyh0cnVlKTsgc2V0UmVzdWx0KG51bGwpXHJcbiAgICBzZXRTdGF0dXMoYFNhbXBsaW5nIGZ1ZWxzL3RlcnJhaW4gYW5kIHJ1bm5pbmcgY29uZSBmcm9tICR7bGF0LnRvRml4ZWQoNCl9LCAke2xvbi50b0ZpeGVkKDQpfeKApmApXHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCBjZmcgPSBjb25lQ2ZnKCkgYXMgYW55XHJcbiAgICAgIGNmZy5hc3NldHMgPSBhd2FpdCBsb2FkQXNzZXRzKGxhdCwgbG9uLCBjZmcubWF4UmFkaXVzS20pXHJcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBmZXRjaEZpcmVEYXRhKGxhdCwgbG9uLCBjZmcpXHJcbiAgICAgIGNhY2hlUmVmLmN1cnJlbnQgPSB7IGxhdCwgbG9uLCBkYXRhIH1cclxuICAgICAgY29uc3QgZ3VzdCA9IGRhdGEud2luZC5ndXN0TXBoIHx8IGRhdGEud2luZC5tcGggKiAxLjZcclxuICAgICAgY29uc3QgbGlrZWx5ID0gY29tcHV0ZUNvbmUoZGF0YSwgY2ZnKVxyXG4gICAgICAvLyBCYW5kcyBhcmUgTUVBU1VSRUQgZXhjZWVkYW5jZSBtdWx0aXBsaWVycyBvbiB0aGUgbGlrZWx5IGRpc3RhbmNlXHJcbiAgICAgIC8vIChCQU5EUywgZml0dGVkIGZyb20gYWN0dWFsL3ByZWRpY3RlZCBvdmVyIDQyIGNsZWFuIGdyb3dlciBmaXJlLWRheXMpLFxyXG4gICAgICAvLyBub3QgdHdvIG1vcmUgcGh5c2ljcyBydW5zIHdpdGggYSBoYW5kLXNldCAxLjV4LiBUaGUgb2xkIHByZXNldHMgd2VyZVxyXG4gICAgICAvLyBhc3NlcnRlZCByYXRoZXIgdGhhbiB2YWxpZGF0ZWQsIGFuZCB0aGUgcmVhbCBwOTkgaXMgfjl4LCBub3QgMS41eC5cclxuICAgICAgY29uc3QgbWF4ID0gc2NhbGVJc29jaHJvbmVzKGxpa2VseSwgQkFORFMubWF4KVxyXG4gICAgICBjb25zdCBleHRyZW1lID0gc2NhbGVJc29jaHJvbmVzKGxpa2VseSwgQkFORFMuZXh0cmVtZSlcclxuICAgICAgY29uc3QgcmVzOiBhbnkgPSBsaWtlbHlcclxuICAgICAgcmVzLmJhbmRzID0geyBtYXgsIGV4dHJlbWUsIGd1c3RNcGg6IGd1c3QgfVxyXG4gICAgICBkcmF3KGptdi52aWV3IGFzIF9fZXNyaS5NYXBWaWV3LCByZXMpXHJcbiAgICAgIGlmIChsYXllclJlZi5jdXJyZW50KSBsYXllclJlZi5jdXJyZW50LnZpc2libGUgPSB0cnVlXHJcbiAgICAgIHNldEhpZGRlbihmYWxzZSlcclxuICAgICAgc2V0UmVzdWx0KHJlcylcclxuICAgICAgc2V0U3RhdHVzKGBDb25lIGZyb20gJHtyZXMud2luZC5wbGFjZSB8fCAnb3JpZ2luJ30g4oCUIHdpbmQgbWFyY2hlZCBob3VybHkgKDI0aCBwZWFrICR7cmVzLndpbmQubXBofSBtcGgsIGd1c3RzIH4ke01hdGgucm91bmQoZ3VzdCl9LCBwZWFrIGZyb20gJHtyZXMud2luZC5jb21wYXNzfSk7ICR7Y2ZnLmFzc2V0cy5sZW5ndGh9IGFzc2V0cyBpbiByYW5nZS5gKVxyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICBzZXRTdGF0dXMoYENvbmUgZmFpbGVkOiAke1N0cmluZyhlKS5zbGljZSgwLCAxNDApfWApXHJcbiAgICB9IGZpbmFsbHkgeyBzZXRSdW5uaW5nKGZhbHNlKSB9XHJcbiAgfVxyXG5cclxuICBjb25zdCBhcm0gPSAobW9kZTogJ3BvaW50JyB8ICdwZXJpbScpID0+IHtcclxuICAgIGlmICgham12IHx8IGFybWluZyB8fCBydW5uaW5nKSByZXR1cm5cclxuICAgIHNldEFybWluZyh0cnVlKVxyXG4gICAgc2V0U3RhdHVzKG1vZGUgPT09ICdwZXJpbScgPyAnQ2xpY2sgYW4gQUNUSVZFIEZJUkUgcGVyaW1ldGVyIG9uIHRoZSBtYXDigKYnIDogJ0NsaWNrIHRoZSBmaXJlIG9yaWdpbiBvbiB0aGUgbWFw4oCmJylcclxuICAgIGNsaWNrUmVmLmN1cnJlbnQgPSBqbXYudmlldy5vbignY2xpY2snLCAoZXZ0KSA9PiB7XHJcbiAgICAgIGNsaWNrUmVmLmN1cnJlbnQucmVtb3ZlKCk7IGNsaWNrUmVmLmN1cnJlbnQgPSBudWxsXHJcbiAgICAgIHNldEFybWluZyhmYWxzZSlcclxuICAgICAgY29uc3QgcnVuID0gbW9kZSA9PT0gJ3BlcmltJyA/IHJ1blBlcmltQXQgOiBydW5BdFxyXG4gICAgICBydW4oZXZ0Lm1hcFBvaW50LmxhdGl0dWRlLCBldnQubWFwUG9pbnQubG9uZ2l0dWRlKVxyXG4gICAgfSlcclxuICB9XHJcblxyXG4gIGNvbnN0IGNsZWFyQWxsID0gKCkgPT4ge1xyXG4gICAgaWYgKGNsaWNrUmVmLmN1cnJlbnQpIHsgY2xpY2tSZWYuY3VycmVudC5yZW1vdmUoKTsgY2xpY2tSZWYuY3VycmVudCA9IG51bGwgfVxyXG4gICAgaWYgKGxheWVyUmVmLmN1cnJlbnQpIGxheWVyUmVmLmN1cnJlbnQucmVtb3ZlQWxsKClcclxuICAgIGNhY2hlUmVmLmN1cnJlbnQgPSBudWxsXHJcbiAgICBzZXRBcm1pbmcoZmFsc2UpOyBzZXRSZXN1bHQobnVsbCk7IHNldEhpZGRlbihmYWxzZSlcclxuICAgIHNldFN0YXR1cygnQ2xlYXJlZC4gQ2xpY2sgXCJTZXQgZmlyZSBvcmlnaW5cIiB0byBydW4gYWdhaW4uJylcclxuICB9XHJcblxyXG4gIGNvbnN0IGFzc2V0cyA9IHJlc3VsdD8uYXNzZXRzIHx8IFtdXHJcbiAgcmV0dXJuIChcclxuICAgIDxkaXYgY2xhc3NOYW1lPVwiamltdS13aWRnZXRcIiBzdHlsZT17eyBwYWRkaW5nOiAxMCwgb3ZlcmZsb3c6ICdhdXRvJywgZm9udFNpemU6IDEzIH19PlxyXG4gICAgICB7cHJvcHMudXNlTWFwV2lkZ2V0SWRzPy5sZW5ndGggPiAwICYmIChcclxuICAgICAgICA8SmltdU1hcFZpZXdDb21wb25lbnQgdXNlTWFwV2lkZ2V0SWQ9e3Byb3BzLnVzZU1hcFdpZGdldElkc1swXX0gb25BY3RpdmVWaWV3Q2hhbmdlPXsodikgPT4gc2V0Sm12KHYpfSAvPlxyXG4gICAgICApfVxyXG4gICAgICB7IXByb3BzLnVzZU1hcFdpZGdldElkcz8ubGVuZ3RoICYmIDxkaXYgc3R5bGU9e3sgY29sb3I6ICcjYjAwJyB9fT5TZWxlY3QgYSBNYXAgd2lkZ2V0IGluIHRoaXMgd2lkZ2V0J3Mgc2V0dGluZ3MuPC9kaXY+fVxyXG5cclxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNiwgbWFyZ2luQm90dG9tOiA2LCBmbGV4V3JhcDogJ3dyYXAnIH19PlxyXG4gICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiYnRuIGJ0bi1wcmltYXJ5IGJ0bi1zbVwiIGRpc2FibGVkPXsham12IHx8IGFybWluZyB8fCBydW5uaW5nfSBvbkNsaWNrPXsoKSA9PiBhcm0oJ3BvaW50Jyl9PlxyXG4gICAgICAgICAge2FybWluZyA/ICdDbGljayB0aGUgbWFw4oCmJyA6IHJ1bm5pbmcgPyAnUnVubmluZ+KApicgOiAn8J+UpSBQb2ludCBvcmlnaW4nfVxyXG4gICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiYnRuIGJ0bi1wcmltYXJ5IGJ0bi1zbVwiIGRpc2FibGVkPXsham12IHx8IGFybWluZyB8fCBydW5uaW5nfSBvbkNsaWNrPXsoKSA9PiBhcm0oJ3BlcmltJyl9XHJcbiAgICAgICAgICB0aXRsZT1cIkNsaWNrIGFuIGFjdGl2ZSBXRklHUyBmaXJlOiBwcmVkaWN0cyBpdHMgcGVyaW1ldGVyIGF0ICs2LzEyLzI0aCBmcm9tIHRoZSBjdXJyZW50IGZpcmUgZWRnZVwiPlxyXG4gICAgICAgICAg4q2VIEFjdGl2ZSBmaXJlXHJcbiAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJidG4gYnRuLXNlY29uZGFyeSBidG4tc21cIiBkaXNhYmxlZD17cnVubmluZ30gb25DbGljaz17Y2xlYXJBbGx9PkNsZWFyPC9idXR0b24+XHJcbiAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJidG4gYnRuLXNlY29uZGFyeSBidG4tc21cIiBkaXNhYmxlZD17IXJlc3VsdH1cclxuICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHsgaWYgKGxheWVyUmVmLmN1cnJlbnQpIHsgbGF5ZXJSZWYuY3VycmVudC52aXNpYmxlID0gIWxheWVyUmVmLmN1cnJlbnQudmlzaWJsZTsgc2V0SGlkZGVuKCFsYXllclJlZi5jdXJyZW50LnZpc2libGUpIH0gfX0+XHJcbiAgICAgICAgICB7aGlkZGVuID8gJ/CfkYEgU2hvdycgOiAn8J+RgSBIaWRlJ31cclxuICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImJ0biBidG4tc2Vjb25kYXJ5IGJ0bi1zbVwiIGRpc2FibGVkPXshcmVzdWx0fSB0aXRsZT1cIkNvcHkgcnVuIHByb3ZlbmFuY2UgcmVjb3JkIChKU09OKVwiXHJcbiAgICAgICAgICBvbkNsaWNrPXsoKSA9PiB7IGlmIChyZXN1bHQ/LnJ1blJlY29yZCkgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQoSlNPTi5zdHJpbmdpZnkocmVzdWx0LnJ1blJlY29yZCwgbnVsbCwgMSkpLnRoZW4oKCkgPT4gc2V0U3RhdHVzKCdSdW4gcmVjb3JkIGNvcGllZC4nKSkgfX0+XHJcbiAgICAgICAgICDijpggUmVjb3JkXHJcbiAgICAgICAgPC9idXR0b24+XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgICA8ZGl2IHN0eWxlPXt7IG1hcmdpbkJvdHRvbTogOCB9fT5cclxuICAgICAgICA8bGFiZWw+RnVlbHM6IDxzZWxlY3QgdmFsdWU9e21vaXN0S2V5fSBkaXNhYmxlZD17cnVubmluZ30gb25DaGFuZ2U9eyhlKSA9PiBzZXRNb2lzdEtleShlLnRhcmdldC52YWx1ZSl9PlxyXG4gICAgICAgICAge09iamVjdC5lbnRyaWVzKE1PSVNUVVJFX1BSRVNFVFMpLm1hcCgoW2ssIHZdKSA9PiA8b3B0aW9uIGtleT17a30gdmFsdWU9e2t9Pnt2LmxhYmVsfTwvb3B0aW9uPil9XHJcbiAgICAgICAgPC9zZWxlY3Q+PC9sYWJlbD5cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICA8ZGl2IHN0eWxlPXt7IG1pbkhlaWdodDogMTgsIG1hcmdpbkJvdHRvbTogOCB9fT57cnVubmluZyAmJiA8c3BhbiBjbGFzc05hbWU9XCJqaW11LXNlY29uZGFyeS1sb2FkaW5nXCIgLz59IHtzdGF0dXN9PC9kaXY+XHJcblxyXG4gICAgICB7cmVzdWx0ICYmIChcclxuICAgICAgICA8ZGl2IHN0eWxlPXt7IG1hcmdpbkJvdHRvbTogOCwgYm9yZGVyOiAnMXB4IHNvbGlkICNlMmUyZTInLCBib3JkZXJSYWRpdXM6IDQsIHBhZGRpbmc6ICc2cHggOHB4JywgYmFja2dyb3VuZDogJyNmYWZhZmEnIH19PlxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDgsIGZsZXhXcmFwOiAnd3JhcCcsIG1hcmdpbkJvdHRvbTogNCB9fT5cclxuICAgICAgICAgICAgPHNwYW4gc3R5bGU9e3sgZm9udFdlaWdodDogNjAwIH19PlJlYWNoIGJ5IGhvdXI6PC9zcGFuPlxyXG4gICAgICAgICAgICB7WzEsIDMsIDYsIDEyLCAyNF0ubWFwKChoKSA9PiAoXHJcbiAgICAgICAgICAgICAgPHNwYW4ga2V5PXtofSBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDMgfX0+XHJcbiAgICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17eyB3aWR0aDogMTQsIGhlaWdodDogMTQsIGJvcmRlclJhZGl1czogMywgYmFja2dyb3VuZDogcmluZ0NvbG9yKGgpLCBvcGFjaXR5OiAwLjg1LCBkaXNwbGF5OiAnaW5saW5lLWJsb2NrJywgYm9yZGVyOiBgMnB4IHNvbGlkICR7cmluZ0NvbG9yKGgpfWAgfX0gLz5cclxuICAgICAgICAgICAgICAgIDxzcGFuPntofWg8L3NwYW4+XHJcbiAgICAgICAgICAgICAgPC9zcGFuPlxyXG4gICAgICAgICAgICApKX1cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDEyLCBmbGV4V3JhcDogJ3dyYXAnIH19PlxyXG4gICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDQgfX0+XHJcbiAgICAgICAgICAgICAgPHN2ZyB3aWR0aD1cIjM0XCIgaGVpZ2h0PVwiOFwiPjxsaW5lIHgxPVwiMFwiIHkxPVwiNFwiIHgyPVwiMzRcIiB5Mj1cIjRcIiBzdHJva2U9XCIjZDcxOTFjXCIgc3Ryb2tlV2lkdGg9XCIzXCIgLz48L3N2Zz5cclxuICAgICAgICAgICAgICBwNTAgYmVzdCBlc3RpbWF0ZVxyXG4gICAgICAgICAgICA8L3NwYW4+XHJcbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGdhcDogNCB9fT5cclxuICAgICAgICAgICAgICA8c3ZnIHdpZHRoPVwiMzRcIiBoZWlnaHQ9XCI4XCI+PGxpbmUgeDE9XCIwXCIgeTE9XCI0XCIgeDI9XCIzNFwiIHkyPVwiNFwiIHN0cm9rZT1cIiNkNzE5MWNcIiBzdHJva2VXaWR0aD1cIjIuNVwiIHN0cm9rZURhc2hhcnJheT1cIjcsNFwiIC8+PC9zdmc+XHJcbiAgICAgICAgICAgICAgcDkwICjDl3tCQU5EUy5tYXh9KVxyXG4gICAgICAgICAgICA8L3NwYW4+XHJcbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGdhcDogNCB9fT5cclxuICAgICAgICAgICAgICA8c3ZnIHdpZHRoPVwiMzRcIiBoZWlnaHQ9XCI4XCI+PGxpbmUgeDE9XCIwXCIgeTE9XCI0XCIgeDI9XCIzNFwiIHkyPVwiNFwiIHN0cm9rZT1cIiM4YjAwMDBcIiBzdHJva2VXaWR0aD1cIjIuNVwiIHN0cm9rZURhc2hhcnJheT1cIjIsNFwiIC8+PC9zdmc+XHJcbiAgICAgICAgICAgICAgcDk5ICjDl3tCQU5EUy5leHRyZW1lfSlcclxuICAgICAgICAgICAgPC9zcGFuPlxyXG4gICAgICAgICAgICB7cmVzdWx0Lm1vZGUgPT09ICdwZXJpbWV0ZXInICYmIChcclxuICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDQgfX0+XHJcbiAgICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17eyB3aWR0aDogMTQsIGhlaWdodDogMTQsIGJhY2tncm91bmQ6ICdyZ2JhKDkwLDIwLDEwLDAuNSknLCBib3JkZXI6ICcycHggc29saWQgIzVhMTQwYScsIGRpc3BsYXk6ICdpbmxpbmUtYmxvY2snIH19IC8+XHJcbiAgICAgICAgICAgICAgICBjdXJyZW50IGZpcmVcclxuICAgICAgICAgICAgICA8L3NwYW4+XHJcbiAgICAgICAgICAgICl9XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgY29sb3I6ICcjNzc3JywgZm9udFNpemU6IDExLCBtYXJnaW5Ub3A6IDQgfX0+XHJcbiAgICAgICAgICAgIFNvbGlkIHJpbmdzIGFyZSB0aGUgcDUwIGJlc3QgZXN0aW1hdGUgKGV4Y2VlZGVkIH57MTAwIC0gQkFORFMuY292ZXJhZ2VfcGN0Lmxpa2VseX0lIG9mIHRoZSB0aW1lKTsgZGFzaGVkL2RvdHRlZCBhcmUgbWVhc3VyZWQgcDkwL3A5OSBleGNlZWRhbmNlIGJhbmRzIGZpdHRlZCBvdmVyIHtCQU5EUy5uX2dyb3dlcl9kYXlzfSBzY29yZWQgZmlyZS1kYXlzICh7QkFORFMuZml0dGVkfSkuIFN1cmZhY2Ugc3ByZWFkIG9ubHkg4oCUIG5vIHNwb3R0aW5nLCBjcm93bmluZyBvciBzdXBwcmVzc2lvbi4gRmlyZXMgd2l0aCBubyByZWNlbnQgc2F0ZWxsaXRlIGhlYXQgYXJlIHJlcG9ydGVkIGFzIG5vdCBzcHJlYWRpbmcuXHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgKX1cclxuXHJcbiAgICAgIHthc3NldHMubGVuZ3RoID4gMCAmJiAoXHJcbiAgICAgICAgPHRhYmxlIHN0eWxlPXt7IHdpZHRoOiAnMTAwJScsIGJvcmRlckNvbGxhcHNlOiAnY29sbGFwc2UnIH19PlxyXG4gICAgICAgICAgPHRoZWFkPjx0ciBzdHlsZT17eyB0ZXh0QWxpZ246ICdsZWZ0JywgYm9yZGVyQm90dG9tOiAnMXB4IHNvbGlkICNjY2MnIH19PlxyXG4gICAgICAgICAgICA8dGggc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnIH19Pkxpa2VseTwvdGg+PHRoIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT5NYXg8L3RoPlxyXG4gICAgICAgICAgICA8dGggc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnIH19PkFzc2V0PC90aD48dGggc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnIH19PmttPC90aD5cclxuICAgICAgICAgIDwvdHI+PC90aGVhZD5cclxuICAgICAgICAgIDx0Ym9keT5cclxuICAgICAgICAgICAge2Fzc2V0cy5tYXAoKGE6IGFueSwgaTogbnVtYmVyKSA9PiB7XHJcbiAgICAgICAgICAgICAgY29uc3QgbXggPSByZXN1bHQ/LmJhbmRzPy5tYXg/LmFzc2V0cz8uZmluZCgobTogYW55KSA9PiBtLm5hbWUgPT09IGEubmFtZSlcclxuICAgICAgICAgICAgICByZXR1cm4gKFxyXG4gICAgICAgICAgICAgICAgPHRyIGtleT17aX0gc3R5bGU9e3sgYm9yZGVyQm90dG9tOiAnMXB4IHNvbGlkICNlZWUnIH19PlxyXG4gICAgICAgICAgICAgICAgICA8dGQgc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT5cclxuICAgICAgICAgICAgICAgICAgICB7YS5ldGFfaHIgIT09IG51bGxcclxuICAgICAgICAgICAgICAgICAgICAgID8gPD48c3BhbiBzdHlsZT17eyBkaXNwbGF5OiAnaW5saW5lLWJsb2NrJywgd2lkdGg6IDEwLCBoZWlnaHQ6IDEwLCBib3JkZXJSYWRpdXM6IDUsIGJhY2tncm91bmQ6IHJpbmdDb2xvcihhLmV0YV9ociA8PSAxID8gMSA6IGEuZXRhX2hyIDw9IDMgPyAzIDogYS5ldGFfaHIgPD0gNiA/IDYgOiBhLmV0YV9ociA8PSAxMiA/IDEyIDogMjQpLCBtYXJnaW5SaWdodDogNCB9fSAvPnthLmV0YV9ocn0gaHI8Lz5cclxuICAgICAgICAgICAgICAgICAgICAgIDogPHNwYW4gc3R5bGU9e3sgY29sb3I6ICcjMmE3JyB9fSB0aXRsZT17YGJhcnJpZXJzL3Nsb3cgZnVlbCBzaGllbGQgdGhpcyBhc3NldCBpbiB0aGUgd2luZG93ICgke2EuYmxvY2tlZH0pYH0+c2hpZWxkZWQ8L3NwYW4+fVxyXG4gICAgICAgICAgICAgICAgICA8L3RkPlxyXG4gICAgICAgICAgICAgICAgICA8dGQgc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJywgY29sb3I6ICcjYTMzJyB9fT5cclxuICAgICAgICAgICAgICAgICAgICB7bXggJiYgbXguZXRhX2hyICE9PSBudWxsID8gYCR7bXguZXRhX2hyfSBocmAgOiAn4oCUJ31cclxuICAgICAgICAgICAgICAgICAgPC90ZD5cclxuICAgICAgICAgICAgICAgICAgPHRkIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT57YS5uYW1lfTwvdGQ+XHJcbiAgICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+e2EuZGlzdF9rbX08L3RkPlxyXG4gICAgICAgICAgICAgICAgPC90cj5cclxuICAgICAgICAgICAgICApXHJcbiAgICAgICAgICAgIH0pfVxyXG4gICAgICAgICAgPC90Ym9keT5cclxuICAgICAgICA8L3RhYmxlPlxyXG4gICAgICApfVxyXG4gICAgICB7cmVzdWx0ICYmIGFzc2V0cy5sZW5ndGggPT09IDAgJiYgPGRpdiBzdHlsZT17eyBjb2xvcjogJyM3NzcnIH19Pk5vIGNvbmZpZ3VyZWQgYXNzZXRzIHdpdGhpbiB7cHJvcHMuY29uZmlnLm1heFJhZGl1c0ttID8/IDMwfSBrbS48L2Rpdj59XHJcbiAgICA8L2Rpdj5cclxuICApXHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IFdpZGdldFxyXG5cbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9