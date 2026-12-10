import { renderStackedBar } from './stacked-bar.js';
import { renderStackedColumn } from './stacked-column.js';
import { renderDonut } from './donut.js';
import { renderScatter } from './scatter.js';
import { renderSankey } from './sankey.js';
import { renderLine } from './line.js';
import { renderTimeseries } from './timeseries.js';
import { renderBubble } from './bubble.js';
import { renderGauge } from './gauge.js';

export const renderers = {
  'stacked-bar': renderStackedBar,
  'stacked-column': renderStackedColumn,
  'donut': renderDonut,
  'scatter': renderScatter,
  'sankey': renderSankey,
  'line': renderLine,
  'timeseries': renderTimeseries,
  'bubble': renderBubble,
  'gauge': renderGauge
};

export { renderStackedBar, renderStackedColumn, renderDonut, renderScatter, renderSankey, renderLine, renderTimeseries, renderBubble, renderGauge };
