const test = require('node:test');
const assert = require('node:assert/strict');
const { parseMetric, formatMetric, getMeasurementPhase, hasCompleteResult } = require('../speedtest-ui.js');

test('parseMetric accepts finite non-negative measurements', () => {
  assert.equal(parseMetric('12.34'), 12.34);
  assert.equal(parseMetric(0), 0);
});

test('parseMetric rejects unavailable, invalid, and negative measurements', () => {
  for (const value of ['', '   ', null, undefined, 'loading', 'NaN', 'Infinity', -1, '-0.5']) {
    assert.equal(parseMetric(value), null);
  }
});

test('formatMetric uses Persian digits and keeps unavailable values neutral', () => {
  assert.equal(formatMetric(12.34, 1), '۱۲٫۳');
  assert.equal(formatMetric(null), '—');
});

test('getMeasurementPhase maps download, ping, and upload states', () => {
  assert.deepEqual(getMeasurementPhase(1), {
    key: 'download', label: 'دانلود', unit: 'Mbps', valueKey: 'dlStatus', progressKey: 'dlProgress'
  });
  assert.deepEqual(getMeasurementPhase(2), {
    key: 'ping', label: 'پینگ', unit: 'ms', valueKey: 'pingStatus', progressKey: 'pingProgress'
  });
  assert.deepEqual(getMeasurementPhase(3), {
    key: 'upload', label: 'آپلود', unit: 'Mbps', valueKey: 'ulStatus', progressKey: 'ulProgress'
  });
  assert.equal(getMeasurementPhase(0), null);
  assert.equal(getMeasurementPhase(4), null);
});

test('hasCompleteResult requires all three real measurements', () => {
  assert.equal(hasCompleteResult({ dlStatus: '45.2', ulStatus: '8.1', pingStatus: '22' }), true);
  assert.equal(hasCompleteResult({ dlStatus: '45.2', ulStatus: '', pingStatus: '22' }), false);
  assert.equal(hasCompleteResult({ dlStatus: '45.2', ulStatus: '8.1', pingStatus: 'loading' }), false);
  assert.equal(hasCompleteResult(null), false);
});