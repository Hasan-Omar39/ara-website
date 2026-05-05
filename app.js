const posts = [
  { id: "X_001", date: "2026-02-03", type: "Dua (Nisf Sha'ban)", period: "Pre-Ramadan", theme: "Dua", language: "Arabic+English", views: 8392, likes: 257, comments: 2, reposts: 62, saves: 61, rate: 3.1 },
  { id: "X_002", date: "2026-02-09", type: "Event Announcement", period: "Pre-Ramadan", theme: "Event Promotion", language: "English", views: 1098, likes: 36, comments: 0, reposts: 13, saves: 5, rate: 3.3 },
  { id: "X_003", date: "2026-02-19", type: "Poetry (Ramadan)", period: "Ramadan", theme: "Poetry/Devotional", language: "Arabic+English", views: 1637, likes: 118, comments: 4, reposts: 38, saves: 7, rate: 7.2 },
  { id: "X_004", date: "2026-03-07", type: "Quote Graphic", period: "Ramadan", theme: "Hikmah/Wisdom", language: "English", views: 1100, likes: 101, comments: 1, reposts: 29, saves: 0, rate: 9.2 },
  { id: "X_005", date: "2026-03-08", type: "Quote Graphic", period: "Ramadan", theme: "Women in Islam", language: "English", views: 1020, likes: 70, comments: 0, reposts: 19, saves: 2, rate: 6.9 },
  { id: "X_006", date: "2026-03-11", type: "Quote Graphic", period: "Ramadan", theme: "Hikmah/Wisdom", language: "English", views: 628, likes: 39, comments: 1, reposts: 8, saves: 2, rate: 6.2 },
  { id: "X_007", date: "2026-03-12", type: "Quote Graphic", period: "Ramadan", theme: "Hikmah/Wisdom", language: "English", views: 699, likes: 62, comments: 1, reposts: 20, saves: 2, rate: 8.9 },
  { id: "X_008", date: "2026-03-15", type: "Quote Graphic", period: "Ramadan", theme: "Hikmah/Wisdom", language: "English", views: 1851, likes: 149, comments: 1, reposts: 27, saves: 8, rate: 8.0 },
  { id: "X_009", date: "2026-03-17", type: "Quote Graphic", period: "Ramadan", theme: "Hikmah/Wisdom", language: "English", views: 2467, likes: 210, comments: 2, reposts: 43, saves: 19, rate: 8.5 },
  { id: "X_010", date: "2026-03-19", type: "Quote Graphic", period: "Ramadan", theme: "Hikmah/Wisdom", language: "English", views: 1139, likes: 106, comments: 2, reposts: 19, saves: 5, rate: 9.3 },
  { id: "X_011", date: "2026-03-22", type: "Quote Graphic", period: "Post-Ramadan", theme: "Hikmah/Wisdom", language: "English", views: 1438, likes: 106, comments: 0, reposts: 23, saves: 5, rate: 7.4 }
];

const datasets = {
  weekly: [
    { label: "Feb 3-9", value: 2 },
    { label: "Feb 10-16", value: 0 },
    { label: "Feb 17-23", value: 1 },
    { label: "Feb 24-Mar 2", value: 0 },
    { label: "Mar 3-9", value: 2 },
    { label: "Mar 10-16", value: 3 },
    { label: "Mar 17-23", value: 3 }
  ],
  contentType: [
    { label: "Quote Graphic", value: 8 },
    { label: "Dua", value: 1 },
    { label: "Event Announcement", value: 1 },
    { label: "Poetry", value: 1 }
  ],
  themes: [
    { label: "Hikmah/Wisdom Quotes", value: 7 },
    { label: "Dua/Supplication", value: 1 },
    { label: "Event Promotion", value: 1 },
    { label: "Poetry/Devotional", value: 1 },
    { label: "Women in Islam", value: 1 }
  ],
  contextCounts: [
    { label: "Pre-Ramadan", value: 2 },
    { label: "Ramadan", value: 8 },
    { label: "Post-Ramadan (Eid)", value: 1 }
  ],
  contextMetrics: [
    { label: "Pre-Ramadan", views: 4745, likes: 146, reposts: 38 },
    { label: "Ramadan", views: 1318, likes: 107, reposts: 25 },
    { label: "Post-Ramadan", views: 1438, likes: 106, reposts: 23 }
  ],
  language: [
    { label: "English Only", value: 8 },
    { label: "Arabic + English", value: 3 }
  ],
  comments: [
    { label: "Translation Request (via Grok)", value: 2 },
    { label: "Political Spam", value: 5 },
    { label: "Devotional/Gratitude", value: 2 },
    { label: "Emoji Only", value: 1 },
    { label: "Clarification/Question", value: 1 }
  ],
  branding: [
    { label: "RamadanReminders", value: 5 },
    { label: "Night of Illumination", value: 2 },
    { label: "No Branding / Other", value: 4 }
  ]
};

const palette = ["#176246", "#b3832f", "#245b70", "#9d4d45", "#6c7d47", "#7a5e9a"];
const seriesColors = {
  Likes: "#176246",
  Reposts: "#b3832f",
  Saves: "#245b70",
  "Avg Views": "#176246",
  "Avg Likes": "#b3832f",
  "Avg Reposts": "#245b70"
};

const formatNumber = new Intl.NumberFormat("en-US").format;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function niceMax(value) {
  if (value <= 0) return 1;
  const exponent = Math.floor(Math.log10(value));
  const magnitude = 10 ** exponent;
  const normalized = value / magnitude;
  const nice = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return nice * magnitude;
}

function chartShell(title, subtitle, body, legend = "") {
  return `
    <figcaption>
      <h3 class="chart-title">${escapeHtml(title)}</h3>
      ${subtitle ? `<p class="chart-subtitle">${escapeHtml(subtitle)}</p>` : ""}
    </figcaption>
    ${body}
    ${legend}
  `;
}

function legend(items) {
  return `<div class="legend">${items.map((item, index) => `
    <span><i style="background:${item.color || palette[index % palette.length]}"></i>${escapeHtml(item.label)}</span>
  `).join("")}</div>`;
}

function verticalBars({ title, subtitle, data, valueKey = "value", format = formatNumber, color = palette[0], maxValue }) {
  const width = 900;
  const height = 470;
  const pad = { top: 30, right: 24, bottom: 82, left: 78 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(maxValue || Math.max(...data.map((item) => item[valueKey])));
  const barGap = 12;
  const slot = plotW / data.length;
  const barW = Math.max(18, Math.min(46, slot - barGap));
  const ticks = Array.from({ length: 6 }, (_, index) => (max / 5) * index);

  const grid = ticks.map((tick) => {
    const y = pad.top + plotH - (tick / max) * plotH;
    return `
      <line class="grid-line" x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}"></line>
      <text class="chart-label" x="${pad.left - 12}" y="${y + 4}" text-anchor="end">${format(tick)}</text>
    `;
  }).join("");

  const bars = data.map((item, index) => {
    const value = item[valueKey];
    const x = pad.left + slot * index + (slot - barW) / 2;
    const h = (value / max) * plotH;
    const y = pad.top + plotH - h;
    const fill = item.color || color;
    return `
      <rect x="${x}" y="${y}" width="${barW}" height="${Math.max(1, h)}" rx="5" fill="${fill}"></rect>
      <text class="chart-value" x="${x + barW / 2}" y="${y - 8}" text-anchor="middle">${format(value)}</text>
      <text class="chart-label" x="${x + barW / 2}" y="${height - 43}" text-anchor="middle" transform="rotate(-32 ${x + barW / 2} ${height - 43})">${escapeHtml(item.label)}</text>
    `;
  }).join("");

  const svg = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(title)}">
      ${grid}
      <line class="axis-line" x1="${pad.left}" y1="${pad.top + plotH}" x2="${width - pad.right}" y2="${pad.top + plotH}"></line>
      ${bars}
    </svg>
  `;
  return chartShell(title, subtitle, svg);
}

function horizontalBars({ title, subtitle, data, format = formatNumber, color = palette[0], left = 230 }) {
  const width = 900;
  const rowH = 52;
  const pad = { top: 18, right: 58, bottom: 24, left };
  const height = pad.top + pad.bottom + data.length * rowH;
  const plotW = width - pad.left - pad.right;
  const max = niceMax(Math.max(...data.map((item) => item.value)));

  const rows = data.map((item, index) => {
    const y = pad.top + index * rowH + 11;
    const barW = (item.value / max) * plotW;
    return `
      <text class="chart-label" x="${pad.left - 14}" y="${y + 21}" text-anchor="end">${escapeHtml(item.label)}</text>
      <rect x="${pad.left}" y="${y}" width="${plotW}" height="28" rx="5" fill="rgba(23, 35, 31, 0.07)"></rect>
      <rect x="${pad.left}" y="${y}" width="${Math.max(2, barW)}" height="28" rx="5" fill="${item.color || color}"></rect>
      <text class="chart-value" x="${pad.left + Math.max(barW, 20) + 10}" y="${y + 20}">${format(item.value)}</text>
    `;
  }).join("");

  const svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(title)}">${rows}</svg>`;
  return chartShell(title, subtitle, svg);
}

function groupedBars({ title, subtitle, data, series, format = formatNumber }) {
  const width = 920;
  const height = 470;
  const pad = { top: 30, right: 24, bottom: 82, left: 72 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(...data.flatMap((item) => series.map((key) => item[key]))));
  const slot = plotW / data.length;
  const groupW = Math.min(68, slot * 0.7);
  const barW = groupW / series.length;
  const ticks = Array.from({ length: 6 }, (_, index) => (max / 5) * index);

  const grid = ticks.map((tick) => {
    const y = pad.top + plotH - (tick / max) * plotH;
    return `
      <line class="grid-line" x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}"></line>
      <text class="chart-label" x="${pad.left - 12}" y="${y + 4}" text-anchor="end">${format(tick)}</text>
    `;
  }).join("");

  const bars = data.map((item, index) => {
    const x0 = pad.left + index * slot + (slot - groupW) / 2;
    const labelX = pad.left + index * slot + slot / 2;
    const barSet = series.map((key, seriesIndex) => {
      const value = item[key];
      const h = (value / max) * plotH;
      const x = x0 + seriesIndex * barW;
      const y = pad.top + plotH - h;
      return `<rect x="${x}" y="${y}" width="${Math.max(6, barW - 3)}" height="${Math.max(1, h)}" rx="4" fill="${seriesColors[key]}"></rect>`;
    }).join("");
    return `
      ${barSet}
      <text class="chart-label" x="${labelX}" y="${height - 42}" text-anchor="middle" transform="rotate(-28 ${labelX} ${height - 42})">${escapeHtml(item.label)}</text>
    `;
  }).join("");

  const svg = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(title)}">
      ${grid}
      <line class="axis-line" x1="${pad.left}" y1="${pad.top + plotH}" x2="${width - pad.right}" y2="${pad.top + plotH}"></line>
      ${bars}
    </svg>
  `;
  return chartShell(title, subtitle, svg, legend(series.map((key) => ({ label: key, color: seriesColors[key] }))));
}

function normalizedMetricBars({ title, subtitle, data }) {
  const metrics = [
    { key: "views", label: "Avg Views", color: seriesColors["Avg Views"], format: formatNumber },
    { key: "likes", label: "Avg Likes", color: seriesColors["Avg Likes"], format: formatNumber },
    { key: "reposts", label: "Avg Reposts", color: seriesColors["Avg Reposts"], format: formatNumber }
  ];
  const width = 900;
  const rowH = 38;
  const groupGap = 18;
  const pad = { top: 16, right: 86, bottom: 26, left: 172 };
  const height = pad.top + pad.bottom + data.length * (rowH * metrics.length + groupGap);
  const plotW = width - pad.left - pad.right;
  const maxByMetric = Object.fromEntries(metrics.map((metric) => [metric.key, Math.max(...data.map((item) => item[metric.key]))]));

  const rows = data.map((item, groupIndex) => {
    const groupY = pad.top + groupIndex * (rowH * metrics.length + groupGap);
    const metricRows = metrics.map((metric, metricIndex) => {
      const y = groupY + metricIndex * rowH;
      const barW = (item[metric.key] / maxByMetric[metric.key]) * plotW;
      return `
        <text class="chart-label" x="${pad.left - 12}" y="${y + 22}" text-anchor="end">${escapeHtml(metric.label.replace("Avg ", ""))}</text>
        <rect x="${pad.left}" y="${y + 4}" width="${plotW}" height="24" rx="5" fill="rgba(23, 35, 31, 0.07)"></rect>
        <rect x="${pad.left}" y="${y + 4}" width="${Math.max(2, barW)}" height="24" rx="5" fill="${metric.color}"></rect>
        <text class="chart-value" x="${pad.left + Math.max(barW, 24) + 10}" y="${y + 22}">${metric.format(item[metric.key])}</text>
      `;
    }).join("");
    return `
      <text class="chart-value" x="18" y="${groupY + 22}">${escapeHtml(item.label)}</text>
      ${metricRows}
    `;
  }).join("");

  const svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(title)}">${rows}</svg>`;
  return chartShell(title, subtitle, svg, legend(metrics.map((metric) => ({ label: metric.label, color: metric.color }))));
}

function polarToCartesian(cx, cy, r, angle) {
  const radians = (angle - 90) * Math.PI / 180;
  return { x: cx + r * Math.cos(radians), y: cy + r * Math.sin(radians) };
}

function arcPath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

function donutChart({ title, subtitle, data }) {
  const width = 760;
  const height = 430;
  const cx = 245;
  const cy = 205;
  const radius = 132;
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let current = 0;
  const segments = data.map((item, index) => {
    const start = current;
    const end = current + (item.value / total) * 360;
    current = end;
    const mid = (start + end) / 2;
    const labelPoint = polarToCartesian(cx, cy, radius + 34, mid);
    const percent = Math.round((item.value / total) * 100);
    return `
      <path d="${arcPath(cx, cy, radius, start, end)}" fill="none" stroke="${palette[index % palette.length]}" stroke-width="58" stroke-linecap="butt"></path>
      <text class="chart-value" x="${labelPoint.x}" y="${labelPoint.y}" text-anchor="middle">${percent}%</text>
    `;
  }).join("");

  const legendItems = data.map((item, index) => ({ label: `${item.label}: ${item.value}`, color: palette[index % palette.length] }));
  const svg = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(title)}">
      ${segments}
      <circle cx="${cx}" cy="${cy}" r="82" fill="#ffffff"></circle>
      <text class="chart-value" x="${cx}" y="${cy - 4}" text-anchor="middle" style="font-size:34px">${total}</text>
      <text class="chart-label" x="${cx}" y="${cy + 22}" text-anchor="middle">total posts</text>
    </svg>
  `;
  return chartShell(title, subtitle, svg, legend(legendItems));
}

function renderCharts() {
  const chartMap = {
    timeline: () => verticalBars({
      title: "Weekly Posting Frequency",
      subtitle: "Posts published by week",
      data: datasets.weekly,
      maxValue: 3,
      color: palette[0],
      format: (value) => String(Math.round(value))
    }),
    contentType: () => donutChart({
      title: "Content Type Distribution",
      subtitle: "Quote graphics account for 8 of 11 posts",
      data: datasets.contentType
    }),
    themes: () => horizontalBars({
      title: "Theme Distribution Across Posts",
      subtitle: "Dominant mode: hikmah and moral-spiritual guidance",
      data: datasets.themes,
      color: palette[0],
      left: 260
    }),
    views: () => verticalBars({
      title: "Views per Post (X/Twitter)",
      subtitle: "Raw reach across the 11-post sample",
      data: posts.map((post) => ({ label: post.id, value: post.views, color: post.id === "X_001" ? palette[1] : palette[0] }))
    }),
    engagement: () => groupedBars({
      title: "Likes, Reposts & Saves per Post",
      subtitle: "Reusable devotional content leads all interaction categories",
      data: posts.map((post) => ({ label: post.id, Likes: post.likes, Reposts: post.reposts, Saves: post.saves })),
      series: ["Likes", "Reposts", "Saves"]
    }),
    rate: () => verticalBars({
      title: "Engagement Rate: Likes as % of Views",
      subtitle: "Normalized engagement reveals proportional resonance",
      data: posts.map((post) => ({ label: post.id, value: post.rate, color: post.rate >= 8.5 ? palette[1] : palette[0] })),
      maxValue: 10,
      format: (value) => `${Number(value).toFixed(value % 1 === 0 ? 0 : 1)}%`
    }),
    contextPie: () => donutChart({
      title: "Posts by Context Period",
      subtitle: "Ramadan contains most of the publishing activity",
      data: datasets.contextCounts
    }),
    contextBars: () => normalizedMetricBars({
      title: "Average Engagement by Context Period",
      subtitle: "Each metric is scaled separately to keep likes and reposts visible",
      data: datasets.contextMetrics
    }),
    language: () => donutChart({
      title: "Language Distribution of Posts",
      subtitle: "English-only posts dominate the sample",
      data: datasets.language
    }),
    branding: () => donutChart({
      title: "Content Branding Series",
      subtitle: "Coordinated design series signal managed media production",
      data: datasets.branding
    }),
    comments: () => horizontalBars({
      title: "Comment Types on X Posts",
      subtitle: "Sampled comments across 7 posts",
      data: datasets.comments,
      color: palette[2],
      left: 290
    })
  };

  document.querySelectorAll("[data-chart]").forEach((container) => {
    const chartName = container.dataset.chart;
    if (chartMap[chartName]) {
      container.innerHTML = chartMap[chartName]();
    }
  });
}

function initDeck() {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  const shell = document.querySelector(".deck-shell");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dots = document.querySelector(".slide-dots");
  const overview = document.querySelector(".overview-dialog");
  const overviewGrid = document.querySelector(".overview-grid");
  const progressBar = document.querySelector(".progress-bar");
  const slideCount = document.querySelector(".slide-count");
  let current = 0;

  function goTo(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === current);
      slide.setAttribute("aria-hidden", slideIndex === current ? "false" : "true");
    });
    document.querySelectorAll(".dot-button").forEach((button, slideIndex) => {
      button.classList.toggle("is-active", slideIndex === current);
      button.setAttribute("aria-current", slideIndex === current ? "step" : "false");
    });
    document.querySelectorAll(".overview-item").forEach((button, slideIndex) => {
      button.classList.toggle("is-active", slideIndex === current);
    });
    shell.dataset.currentSlide = String(current);
    progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
    slideCount.textContent = `${current + 1} / ${slides.length}`;
    window.scrollTo(0, 0);
    slides[current].scrollTop = 0;
    slides[current].scrollLeft = 0;
    history.replaceState(null, "", `#${slides[current].id || `slide-${current + 1}`}`);
  }

  slides.forEach((slide, index) => {
    if (!slide.id) slide.id = `slide-${index + 1}`;
    const title = slide.dataset.title || `Slide ${index + 1}`;

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot-button";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}: ${title}`);
    dot.addEventListener("click", () => goTo(index));
    dots.append(dot);

    const overviewItem = document.createElement("button");
    overviewItem.type = "button";
    overviewItem.className = "overview-item";
    overviewItem.innerHTML = `<span>Slide ${index + 1}</span><strong>${escapeHtml(title)}</strong>`;
    overviewItem.addEventListener("click", () => {
      goTo(index);
      overview.close();
    });
    overviewGrid.append(overviewItem);
  });

  document.querySelector('[data-action="prev"]').addEventListener("click", () => goTo(current - 1));
  document.querySelector('[data-action="next"]').addEventListener("click", () => goTo(current + 1));
  document.querySelector('[data-action="overview"]').addEventListener("click", () => overview.showModal());
  document.querySelector('[data-action="close-overview"]').addEventListener("click", () => overview.close());
  document.querySelector('[data-action="fullscreen"]')?.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.target instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)) return;
    if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
      event.preventDefault();
      goTo(current + 1);
    }
    if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      goTo(current - 1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      goTo(slides.length - 1);
    }
    if (event.key.toLowerCase() === "o") {
      event.preventDefault();
      overview.showModal();
    }
    if (event.key === "Escape" && overview.open) {
      overview.close();
    }
  });

  const hashIndex = slides.findIndex((slide) => `#${slide.id}` === window.location.hash);
  goTo(hashIndex >= 0 ? hashIndex : 0);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCharts();
  initDeck();
});
