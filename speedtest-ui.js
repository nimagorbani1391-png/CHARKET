(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.SpeedtestUI = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const phases = {
    1: { key: "download", label: "دانلود", unit: "Mbps", valueKey: "dlStatus", progressKey: "dlProgress" },
    2: { key: "ping", label: "پینگ", unit: "ms", valueKey: "pingStatus", progressKey: "pingProgress" },
    3: { key: "upload", label: "آپلود", unit: "Mbps", valueKey: "ulStatus", progressKey: "ulProgress" }
  };
  function parseMetric(value) {
    if (value === null || typeof value === "undefined") return null;
    const normalized = typeof value === "string" ? value.trim() : value;
    if (normalized === "") return null;
    const parsed = typeof normalized === "number" ? normalized : Number(normalized);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  }
  function formatMetric(value, maximumFractionDigits) {
    const parsed = parseMetric(value);
    if (parsed === null) return "—";
    const digits = Number.isInteger(maximumFractionDigits) ? Math.min(3, Math.max(0, maximumFractionDigits)) : 2;
    return new Intl.NumberFormat("fa-IR", { minimumFractionDigits: 0, maximumFractionDigits: digits }).format(parsed);
  }
  function getMeasurementPhase(state) {
    return Object.prototype.hasOwnProperty.call(phases, state) ? phases[state] : null;
  }
  function hasCompleteResult(data) {
    return Boolean(data) && parseMetric(data.dlStatus) !== null &&
      parseMetric(data.ulStatus) !== null && parseMetric(data.pingStatus) !== null;
  }
  return Object.freeze({ parseMetric, formatMetric, getMeasurementPhase, hasCompleteResult });
});