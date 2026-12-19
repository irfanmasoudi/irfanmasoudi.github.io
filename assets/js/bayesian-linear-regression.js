/*
 * Interactive Bayesian linear regression demo for
 * _pages/linear-regression.md (Predictive distribution section).
 *
 * Model
 *   f(x) = sin(2 * pi * x),  x in [0, 1]
 *   t = f(x) + eps,          eps ~ N(0, NOISE_SD^2)
 *   phi(x): cubic polynomial basis in u = 2x - 1: (1, u, u^2, u^3)
 *   w ~ N(0, PRIOR_SD^2 I)
 *
 * The posterior is Gaussian, so every step is computed in closed form.
 */
(function () {
  "use strict";

  const CONFIG = {
    nMax: 16,
    nInitial: 4,
    noiseSd: 0.25,
    priorSd: 0.6,
    polynomialDegree: 3,
    nGrid: 200,
    seed: 20260305,
    yMin: -3,
    yMax: 3,
    xTicks: [0, 0.25, 0.5, 0.75, 1],
    yTicks: [-2, -1, 0, 1, 2],
  };

  const SVG_NS = "http://www.w3.org/2000/svg";
  let instanceCount = 0;

  const widget = document.querySelector("[data-blr-demo]");
  if (!widget) return;

  const uid = "blr-" + ++instanceCount;
  const els = {
    svg: widget.querySelector("[data-blr-chart]"),
    desc: widget.querySelector("[data-blr-desc]"),
    hint: widget.querySelector("[data-blr-hint]"),
    chartWrap: widget.querySelector(".blr-chart-wrap"),
    slider: widget.querySelector("[data-blr-slider]"),
    count: widget.querySelector("[data-blr-count]"),
    play: widget.querySelector("[data-blr-play]"),
    playLabel: widget.querySelector("[data-blr-play-label]"),
    iconPlay: widget.querySelector("[data-blr-icon-play]"),
    iconPause: widget.querySelector("[data-blr-icon-pause]"),
    reset: widget.querySelector("[data-blr-reset]"),
    newData: widget.querySelector("[data-blr-new]"),
  };

  if (!els.svg || !els.slider || !els.chartWrap) return;

  const N_MAX = CONFIG.nMax;
  const clampN = (value) => (Number.isFinite(value) ? Math.min(N_MAX, Math.max(0, Math.round(value))) : 0);
  const N_INITIAL = clampN(Number(widget.dataset.initialN ?? CONFIG.nInitial));
  const NOISE_VAR = CONFIG.noiseSd * CONFIG.noiseSd;
  const PRIOR_VAR = CONFIG.priorSd * CONFIG.priorSd;
  const GRID_X = Array.from({ length: CONFIG.nGrid + 1 }, (_, i) => i / CONFIG.nGrid);
  const TRUE_Y = GRID_X.map((x) => Math.sin(2 * Math.PI * x));
  const BASIS_GRID = GRID_X.map(basis);
  const MOTION_QUERY = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  let seed = CONFIG.seed;
  let dataset = makeDataset(seed);
  let states = computeStates(dataset);
  const sliderStart = Number(els.slider.value);
  let currentN = Number.isFinite(sliderStart) ? clampN(sliderStart) : N_INITIAL;
  let geometry = null;
  let chart = null;
  let displayed = curveState(states[currentN]);
  let tweenFrame = null;
  let playing = false;
  let playTimer = null;

  /* ---------- Model ---------- */

  // Simple monomial basis in the centered variable u = 2x - 1:
  // (1, u, u^2, u^3) for polynomialDegree = 3.
  function basis(x) {
    const degree = CONFIG.polynomialDegree;
    const u = 2 * x - 1;
    const values = new Array(degree + 1);
    values[0] = 1;
    for (let j = 1; j <= degree; j++) values[j] = values[j - 1] * u;
    return values;
  }

  function mulberry32(initialSeed) {
    let a = initialSeed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randomNormal(rng) {
    let u = 0;
    let v = 0;
    while (u === 0) u = rng();
    while (v === 0) v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  function makeDataset(dataSeed) {
    const rng = mulberry32(dataSeed);
    const points = [];
    const slot = 1 / N_MAX;

    for (let i = 0; i < N_MAX; i++) {
      const jitter = (rng() - 0.5) * slot * 0.45;
      const x = (i + 0.5) * slot + jitter;
      const t = Math.sin(2 * Math.PI * x) + CONFIG.noiseSd * randomNormal(rng);
      points.push({ x, t });
    }

    // Reveal points in a shuffled order so the slider adds them across the domain.
    for (let i = points.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [points[i], points[j]] = [points[j], points[i]];
    }

    return points;
  }

  function invertMatrix(matrix) {
    const n = matrix.length;
    const aug = matrix.map((row, i) => [...row, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);

    for (let col = 0; col < n; col++) {
      let pivot = col;
      for (let row = col + 1; row < n; row++) {
        if (Math.abs(aug[row][col]) > Math.abs(aug[pivot][col])) pivot = row;
      }
      if (Math.abs(aug[pivot][col]) < 1e-12) {
        throw new Error("Posterior precision matrix is singular.");
      }
      [aug[col], aug[pivot]] = [aug[pivot], aug[col]];

      const diag = aug[col][col];
      for (let j = 0; j < 2 * n; j++) aug[col][j] /= diag;

      for (let row = 0; row < n; row++) {
        if (row === col) continue;
        const factor = aug[row][col];
        if (factor === 0) continue;
        for (let j = 0; j < 2 * n; j++) aug[row][j] -= factor * aug[col][j];
      }
    }

    return aug.map((row) => row.slice(n));
  }

  function predict(cov, mean) {
    const meanCurve = new Array(GRID_X.length);
    const loCurve = new Array(GRID_X.length);
    const hiCurve = new Array(GRID_X.length);

    for (let g = 0; g < GRID_X.length; g++) {
      const p = BASIS_GRID[g];
      let mu = 0;
      for (let i = 0; i < p.length; i++) mu += p[i] * mean[i];

      let variance = 0;
      for (let i = 0; i < p.length; i++) {
        let rowTimesP = 0;
        for (let j = 0; j < p.length; j++) rowTimesP += cov[i][j] * p[j];
        variance += p[i] * rowTimesP;
      }

      const halfWidth = 2 * Math.sqrt(Math.max(0, variance + NOISE_VAR));
      meanCurve[g] = mu;
      loCurve[g] = mu - halfWidth;
      hiCurve[g] = mu + halfWidth;
    }

    return { mean: meanCurve, lo: loCurve, hi: hiCurve };
  }

  function makeState(n, precision, rhs, points) {
    const cov = invertMatrix(precision);
    const mean = new Array(precision.length).fill(0);
    for (let i = 0; i < precision.length; i++) {
      let value = 0;
      for (let j = 0; j < precision.length; j++) value += cov[i][j] * rhs[j];
      mean[i] = value;
    }
    const curves = predict(cov, mean);
    return {
      n,
      mean: curves.mean,
      lo: curves.lo,
      hi: curves.hi,
      observations: points.slice(0, n),
    };
  }

  function computeStates(points) {
    const m = CONFIG.polynomialDegree + 1;
    const precision = Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => (i === j ? 1 / PRIOR_VAR : 0)));
    const rhs = new Array(m).fill(0);
    const result = [];

    const addPoint = (point) => {
      const p = basis(point.x);
      for (let i = 0; i < m; i++) {
        rhs[i] += (p[i] * point.t) / NOISE_VAR;
        for (let j = 0; j < m; j++) precision[i][j] += (p[i] * p[j]) / NOISE_VAR;
      }
    };

    result.push(makeState(0, precision, rhs, points));
    for (let n = 1; n <= N_MAX; n++) {
      addPoint(points[n - 1]);
      result.push(makeState(n, precision, rhs, points));
    }

    return result;
  }

  function curveState(state) {
    return { mean: state.mean, lo: state.lo, hi: state.hi };
  }

  /* ---------- Geometry & drawing ---------- */

  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const key of Object.keys(attrs)) el.setAttribute(key, attrs[key]);
    }
    if (parent) parent.appendChild(el);
    return el;
  }

  function formatTick(value) {
    return value < 0 ? "−" + Math.abs(value) : String(value);
  }

  function computeGeometry() {
    const measured = Math.round(els.chartWrap.clientWidth || 720);
    const width = Math.max(240, measured);
    const compact = width < 520;
    const height = compact ? 320 : 420;
    const margin = {
      top: 26,
      right: compact ? 14 : 22,
      bottom: compact ? 44 : 50,
      left: compact ? 46 : 56,
    };
    const plotW = width - margin.left - margin.right;
    const plotH = height - margin.top - margin.bottom;
    const xScale = (x) => margin.left + (x / 1) * plotW;
    const yScale = (y) => margin.top + ((CONFIG.yMax - y) / (CONFIG.yMax - CONFIG.yMin)) * plotH;

    return {
      width,
      height,
      compact,
      margin,
      plotW,
      plotH,
      xScale,
      yScale,
      curveX: GRID_X.map(xScale),
    };
  }

  function linePathD(values) {
    const g = geometry;
    const parts = new Array(values.length);
    for (let i = 0; i < values.length; i++) {
      parts[i] = `${i === 0 ? "M" : "L"}${g.curveX[i].toFixed(1)} ${g.yScale(values[i]).toFixed(1)}`;
    }
    return parts.join(" ");
  }

  function bandPathD(loValues, hiValues) {
    const g = geometry;
    const parts = new Array(loValues.length + hiValues.length);
    let k = 0;
    for (let i = 0; i < loValues.length; i++) {
      parts[k++] = `${i === 0 ? "M" : "L"}${g.curveX[i].toFixed(1)} ${g.yScale(loValues[i]).toFixed(1)}`;
    }
    for (let i = hiValues.length - 1; i >= 0; i--) {
      parts[k++] = `L${g.curveX[i].toFixed(1)} ${g.yScale(hiValues[i]).toFixed(1)}`;
    }
    return parts.join(" ") + " Z";
  }

  function drawCurves(curves) {
    if (!chart) return;
    chart.band.setAttribute("d", bandPathD(curves.lo, curves.hi));
    chart.mean.setAttribute("d", linePathD(curves.mean));
  }

  function drawPoints(state) {
    if (!chart) return;
    const g = geometry;
    const group = chart.points;
    while (group.firstChild) group.removeChild(group.firstChild);

    state.observations.forEach((point, index) => {
      const isNewest = index === state.n - 1;
      const px = g.xScale(point.x);
      const py = g.yScale(point.t);
      const pointGroup = svgEl("g", { class: "blr-point-group" }, group);

      const title = svgEl("title", {}, pointGroup);
      title.textContent = `Observation ${index + 1}: x = ${point.x.toFixed(2)}, t = ${point.t.toFixed(2)}`;

      svgEl("circle", { class: "blr-point-hit", cx: px.toFixed(1), cy: py.toFixed(1), r: "12" }, pointGroup);
      if (isNewest) {
        svgEl("circle", { class: "blr-point-ring", cx: px.toFixed(1), cy: py.toFixed(1), r: "9.5" }, pointGroup);
      }
      svgEl(
        "circle",
        {
          class: "blr-point",
          cx: px.toFixed(1),
          cy: py.toFixed(1),
          r: isNewest ? "5.5" : "4.8",
        },
        pointGroup
      );
    });
  }

  function renderChart() {
    geometry = computeGeometry();
    const g = geometry;
    const svg = els.svg;

    svg.setAttribute("viewBox", `0 0 ${g.width} ${g.height}`);
    svg.setAttribute("width", String(g.width));
    svg.setAttribute("height", String(g.height));
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const title = svgEl("title", { id: `${uid}-title` }, svg);
    title.textContent = "Bayesian linear regression predictive distribution";
    const desc = svgEl("desc", { id: `${uid}-desc` }, svg);
    desc.textContent = els.desc ? els.desc.textContent : "";
    els.desc = desc;
    svg.setAttribute("aria-labelledby", `${uid}-title ${uid}-desc`);

    const clipId = `${uid}-clip`;
    const defs = svgEl("defs", {}, svg);
    const clip = svgEl("clipPath", { id: clipId }, defs);
    svgEl(
      "rect",
      {
        x: g.margin.left,
        y: g.margin.top,
        width: g.plotW,
        height: g.plotH,
      },
      clip
    );

    // Grid lines and ticks.
    const grid = svgEl("g", { class: "blr-grid", "aria-hidden": "true" }, svg);
    const ticks = svgEl("g", { class: "blr-ticks", "aria-hidden": "true" }, svg);

    CONFIG.yTicks.forEach((value) => {
      const y = g.yScale(value);
      svgEl(
        "line",
        {
          class: value === 0 ? "blr-zero-line" : "blr-grid-line",
          x1: g.margin.left,
          y1: y,
          x2: g.margin.left + g.plotW,
          y2: y,
        },
        grid
      );
      const label = svgEl(
        "text",
        {
          class: "blr-tick-text",
          x: g.margin.left - 10,
          y: y + 4,
          "text-anchor": "end",
        },
        ticks
      );
      label.textContent = formatTick(value);
    });

    CONFIG.xTicks.forEach((value) => {
      const x = g.xScale(value);
      svgEl(
        "line",
        {
          class: "blr-grid-line",
          x1: x,
          y1: g.margin.top,
          x2: x,
          y2: g.margin.top + g.plotH,
        },
        grid
      );
      const label = svgEl(
        "text",
        {
          class: "blr-tick-text",
          x,
          y: g.margin.top + g.plotH + 20,
          "text-anchor": "middle",
        },
        ticks
      );
      label.textContent = String(value);
    });

    // Axes.
    const axes = svgEl("g", { class: "blr-axes", "aria-hidden": "true" }, svg);
    svgEl(
      "line",
      {
        class: "blr-axis-line",
        x1: g.margin.left,
        y1: g.margin.top,
        x2: g.margin.left,
        y2: g.margin.top + g.plotH,
      },
      axes
    );
    svgEl(
      "line",
      {
        class: "blr-axis-line",
        x1: g.margin.left,
        y1: g.margin.top + g.plotH,
        x2: g.margin.left + g.plotW,
        y2: g.margin.top + g.plotH,
      },
      axes
    );

    const xLabel = svgEl(
      "text",
      {
        class: "blr-axis-label",
        x: g.margin.left + g.plotW,
        y: g.height - 10,
        "text-anchor": "end",
      },
      axes
    );
    xLabel.textContent = "x";

    const yLabel = svgEl(
      "text",
      {
        class: "blr-axis-label",
        x: g.margin.left - 36,
        y: g.margin.top - 8,
        "text-anchor": "start",
      },
      axes
    );
    yLabel.textContent = "t";

    // Curves and observations, clipped to the plotting area.
    const plot = svgEl("g", { "clip-path": `url(#${clipId})` }, svg);
    const band = svgEl("path", { class: "blr-band-path" }, plot);
    const trueLine = svgEl("path", { class: "blr-true-path" }, plot);
    const mean = svgEl("path", { class: "blr-mean-path" }, plot);
    const points = svgEl("g", { class: "blr-points" }, plot);

    chart = { band, trueLine, mean, points };
    chart.trueLine.setAttribute("d", linePathD(TRUE_Y));
    drawCurves(displayed);
    drawPoints(states[currentN]);
  }

  /* ---------- Transitions ---------- */

  function stopTween() {
    if (tweenFrame !== null) {
      cancelAnimationFrame(tweenFrame);
      tweenFrame = null;
    }
  }

  function lerpArray(from, to, alpha) {
    const out = new Array(from.length);
    for (let i = 0; i < from.length; i++) out[i] = from[i] + (to[i] - from[i]) * alpha;
    return out;
  }

  function animateTo(targetState, duration) {
    stopTween();
    const target = curveState(targetState);

    if (duration <= 0 || (MOTION_QUERY && MOTION_QUERY.matches)) {
      displayed = target;
      drawCurves(displayed);
      return;
    }

    const from = curveState(displayed);
    const start = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      displayed = {
        mean: lerpArray(from.mean, target.mean, eased),
        lo: lerpArray(from.lo, target.lo, eased),
        hi: lerpArray(from.hi, target.hi, eased),
      };
      drawCurves(displayed);

      if (t < 1) {
        tweenFrame = requestAnimationFrame(step);
      } else {
        tweenFrame = null;
        displayed = target;
        drawCurves(displayed);
      }
    };

    tweenFrame = requestAnimationFrame(step);
  }

  /* ---------- Controls & state ---------- */

  function hintFor(n) {
    if (n === 0) {
      return "No data yet: the curve is the prior mean (flat at zero) and the band is the prior predictive interval. Drag the slider or press Play to add observations.";
    }
    if (n === N_MAX) {
      return `All ${N_MAX} observations have been revealed. The interval has nearly reached the noise floor (±2σ = ±${(2 * CONFIG.noiseSd).toFixed(1)}), and the cubic mean follows the overall wave shape, though it still smooths out some of the sinusoid's amplitude.`;
    }
    return "The newest observation is highlighted with a ring. Notice how the interval narrows as data arrive and the cubic mean bends to follow the sinusoid. It never shrinks below the noise floor.";
  }

  function updatePlayButton() {
    if (!els.play) return;
    const label = playing ? "Pause" : currentN >= N_MAX ? "Replay" : "Play";
    if (els.playLabel) els.playLabel.textContent = label;
    if (els.iconPlay) els.iconPlay.hidden = playing;
    if (els.iconPause) els.iconPause.hidden = !playing;
    els.play.setAttribute("aria-pressed", String(playing));
    els.play.setAttribute(
      "aria-label",
      playing
        ? "Pause adding observations"
        : currentN >= N_MAX
          ? "Replay the animation from zero observations"
          : "Play: add observations one at a time"
    );
  }

  function updateControls(n) {
    els.slider.value = String(n);
    if (els.count) els.count.textContent = String(n);
    if (els.hint) els.hint.textContent = hintFor(n);
    els.slider.setAttribute("aria-valuetext", n === 0 ? "No observations" : `${n} of ${N_MAX} observations`);
    if (els.desc) {
      els.desc.textContent =
        n === 0
          ? "Prior predictive distribution under a cubic polynomial basis (1, u, u squared, u cubed) with u = 2x minus 1 and no observed data: the mean is a flat zero line and the interval is wide. The true function is a sinusoid."
          : `At N = ${n}, using a cubic polynomial basis (1, u, u squared, u cubed) with u = 2x minus 1, the plot shows the sinusoidal true function, ${n} observed data points, the posterior predictive mean, and its 95 percent predictive interval.`;
    }
    updatePlayButton();
  }

  function setN(n, options) {
    const target = clampN(n);
    const opts = options || {};
    currentN = target;
    updateControls(target);
    drawPoints(states[target]);
    animateTo(states[target], opts.animate === false ? 0 : (opts.duration ?? 220));
  }

  function stopPlayback() {
    if (playTimer !== null) {
      clearTimeout(playTimer);
      playTimer = null;
    }
    playing = false;
    updatePlayButton();
  }

  function scheduleStep(delay) {
    playTimer = setTimeout(() => {
      playTimer = null;
      if (!playing) return;
      if (currentN >= N_MAX) {
        stopPlayback();
        return;
      }
      setN(currentN + 1, { animate: true, duration: 240 });
      if (currentN >= N_MAX) {
        stopPlayback();
      } else {
        scheduleStep(850);
      }
    }, delay);
  }

  function startPlayback() {
    if (playing) return;
    if (currentN >= N_MAX) {
      setN(0, { animate: false });
    }
    playing = true;
    updatePlayButton();
    scheduleStep(450);
  }

  function pausePlayback() {
    if (!playing) return;
    stopPlayback();
  }

  /* ---------- Event handlers ---------- */

  els.slider.min = "0";
  els.slider.max = String(N_MAX);
  els.slider.step = "1";

  els.slider.addEventListener("input", () => {
    pausePlayback();
    setN(Number(els.slider.value), { animate: true, duration: 140 });
  });

  if (els.play) {
    els.play.addEventListener("click", () => {
      if (playing) {
        pausePlayback();
      } else {
        startPlayback();
      }
    });
  }

  if (els.reset) {
    els.reset.addEventListener("click", () => {
      pausePlayback();
      setN(0, { animate: true, duration: 220 });
    });
  }

  if (els.newData) {
    els.newData.addEventListener("click", () => {
      pausePlayback();
      stopTween();
      seed += 1;
      dataset = makeDataset(seed);
      states = computeStates(dataset);
      displayed = curveState(states[currentN]);
      drawCurves(displayed);
      drawPoints(states[currentN]);
      if (currentN === 0 && els.hint) {
        els.hint.textContent = "A fresh data set is ready. Drag the slider or press Play to reveal its observations.";
      }
    });
  }

  // Re-render at the actual container width so labels stay legible on mobile.
  function handleResize() {
    if (!els.chartWrap.clientWidth) return;
    const nextWidth = Math.max(240, Math.round(els.chartWrap.clientWidth));
    if (geometry && geometry.width === nextWidth) return;
    stopTween();
    displayed = curveState(states[currentN]);
    renderChart();
  }

  let resizeFrame = null;
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(() => {
      if (resizeFrame !== null) return;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = null;
        handleResize();
      });
    });
    observer.observe(els.chartWrap);
  } else {
    window.addEventListener("resize", handleResize);
  }

  /* ---------- Initialise ---------- */

  renderChart();
  updateControls(currentN);
})();
