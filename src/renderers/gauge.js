import { escapeHtml, renderDownloadLinks } from '../utils.js';
import { formatNumber } from '../formatters.js';

/**
 * Parse a numeric config value
 * @param {*} value - Raw value
 * @returns {number|undefined} - Parsed number or undefined
 */
function toNumber(value) {
  if (value === undefined || value === null || value === '') return undefined;
  const num = typeof value === 'number' ? value : parseFloat(value);
  return isNaN(num) ? undefined : num;
}

/**
 * Render a semicircle gauge chart from a single value
 * Gauges take their value from config (YAML frontmatter or global data), not CSV.
 * @param {Object} config - Chart configuration
 * @param {string} config.title - Chart title
 * @param {string} [config.subtitle] - Chart subtitle
 * @param {number} config.value - Current value
 * @param {number} [config.min] - Scale minimum (default: 0)
 * @param {number} [config.max] - Scale maximum (default: 100)
 * @param {number|Object} [config.target] - Target value, or { value, label }
 * @param {string} [config.label] - Label shown below the value
 * @param {Object} [config.format] - Number format for value, scale and target
 * @param {boolean} [config.animate] - Enable animations
 * @returns {string} - HTML string
 */
export function renderGauge(config) {
  const { title, subtitle, label, animate, format, id, downloadImage, downloadImageUrl } = config;

  const value = toNumber(config.value);
  if (value === undefined) {
    return `<!-- Gauge chart: no value provided -->`;
  }

  // Percentage scale is the default when neither bound is set
  const rawMin = toNumber(config.min);
  const rawMax = toNumber(config.max);
  const isPercentScale = rawMin === undefined && rawMax === undefined;
  const min = rawMin ?? 0;
  const max = rawMax ?? 100;

  if (max <= min) {
    return `<!-- Gauge chart: max must be greater than min -->`;
  }

  // Target accepts a number or { value, label }
  const targetConfig = typeof config.target === 'object' && config.target !== null
    ? config.target
    : { value: config.target };
  const target = toNumber(targetConfig.value);
  const targetLabel = targetConfig.label ?? 'Target';

  const display = n => (formatNumber(n, format) || String(n)) + (isPercentScale ? '%' : '');
  const toPercent = n => Math.min(100, Math.max(0, ((n - min) / (max - min)) * 100));

  const classes = ['chart', 'chart-gauge'];
  if (animate) classes.push('chart-animate');
  if (target !== undefined && value >= target) classes.push('chart-gauge-met');
  if (id) classes.push(`chart-${id}`);

  let html = `<figure class="${classes.join(' ')}">`;

  if (title) {
    html += `<figcaption class="chart-title">${escapeHtml(title)}`;
    if (subtitle) {
      html += `<span class="chart-subtitle">${escapeHtml(subtitle)}</span>`;
    }
    html += `</figcaption>`;
  }

  html += `<div class="gauge-body">`;
  html += `<div class="gauge-container" style="--value: ${toPercent(value).toFixed(2)}">`;
  html += `<div class="gauge-arc"></div>`;

  if (target !== undefined) {
    html += `<div class="gauge-target" style="--target: ${toPercent(target).toFixed(2)}" title="${escapeHtml(targetLabel)}: ${escapeHtml(display(target))}"></div>`;
  }

  html += `<div class="gauge-center">`;
  html += `<span class="gauge-value">${escapeHtml(display(value))}</span>`;
  if (label) {
    html += `<span class="gauge-label">${escapeHtml(label)}</span>`;
  }
  html += `</div>`;
  html += `</div>`; // Close gauge-container

  html += `<div class="gauge-scale">`;
  html += `<span class="gauge-min">${escapeHtml(display(min))}</span>`;
  html += `<span class="gauge-max">${escapeHtml(display(max))}</span>`;
  html += `</div>`;

  if (target !== undefined) {
    html += `<div class="chart-legend">`;
    html += `<span class="chart-legend-item gauge-target-item">`;
    html += `<span class="legend-label">${escapeHtml(targetLabel)}</span>`;
    html += `<span class="legend-value">${escapeHtml(display(target))}</span>`;
    html += `</span>`;
    html += `</div>`;
  }

  html += `</div>`; // Close gauge-body

  html += renderDownloadLinks(null, false, downloadImageUrl, downloadImage);
  html += `</figure>`;

  return html;
}
