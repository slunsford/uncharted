---
layout: base.njk
title: Uncharted Test Page
charts:
  platform-growth:
    type: stacked-bar
    title: Platform Growth
    subtitle: Models by domain
    file: platform-growth.csv
    x:
      max: 25
    legend: true
    image:
      width: 1200
      height: 600
      filename: custom-platform-growth
  quick-stats:
    type: donut
    title: Issue Types
    subtitle: Current sprint
    center:
      value: total
      label: Issues
    data:
      - label: Features
        value: 33
      - label: Bugs
        value: 21
      - label: Other
        value: 4
  completion:
    type: gauge
    title: Sprint Completion
    subtitle: Percentage scale (default)
    value: 72
    target: 85
    label: Complete
  response-time:
    type: gauge
    title: Response Time
    subtitle: Custom scale
    value: 180
    min: 0
    max: 500
    target:
      value: 250
      label: SLA
    label: ms (p95)
    format:
      thousands: true
---

# Uncharted Charts Demo

This page demonstrates all chart types supported by the Uncharted plugin.

## Stacked Bar Chart (Page Frontmatter)

{% chart "platform-growth" %}

## Stacked Column Chart (Global Data)

{% chart "releases" %}

## Donut Chart (Inline Data)

{% chart "quick-stats" %}

## Gauge Chart (Page Frontmatter)

{% chart "completion" %}

{% chart "response-time" %}

## Gauge Chart (Global JSON Data)

{% chart "revenue-gauge" %}

## Line Chart

{% chart "line" %}

### Line Chart (Dots Only)

Using `lines: false` to display dots without connecting lines:

{% chart "line-dots-only" %}

## Bubble Chart

Bubble charts have categorical X axis, continuous Y, and variable dot sizes.

### Simple Bubble (Single Series)

{% chart "bubble-simple" %}

### Multi-Series Bubble

{% chart "bubble" %}

## Scatter Plot

{% chart "scatter" %}

## Negative Values

### Scatter with Negative X and Y

{% chart "quadrant" %}

### Column Chart with Negative Y

{% chart "profit" %}

## Sankey Charts

### Basic Sankey (2-Level)

{% chart "sankey-basic" %}

### Multi-Level Sankey

{% chart "sankey-multi" %}

## Icon Support

Charts can use Font Awesome icons instead of default dots.

### Scatter Chart with Per-Series Icons

{% chart "scatter-icons" %}

### Line Chart with Icons

{% chart "line-icons" %}

## Time-Series Charts

Time-series charts render with a continuous x-axis where data points are positioned proportionally based on their actual time/year values.

### Basic Time-Series (Multiple Series with Gaps)

{% chart "timeseries-animals" %}

Note: Poultry data starts in 2002, demonstrating series with different start points. Years are spaced proportionally (gap between 1996 and 2002). Dots are hidden by default.

### Time-Series with ISO Dates

{% chart "timeseries-daily" %}

## Image Generation

### Chart Image URL Shortcode

Image URL for "releases" chart: `{% chartImageUrl "releases" %}`

### Download Link Example

<a href="{% chartImageUrl 'quick-stats' %}" download>Download Quick Stats Chart</a>

## Error Handling

Below is a reference to a non-existent chart:

{% chart "does-not-exist" %}
