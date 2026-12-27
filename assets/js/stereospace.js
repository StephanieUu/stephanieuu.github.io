(() => {
  'use strict';

  const root = document.getElementById('stereospace-benchmark');
  if (!root) return;

  const chartEl = document.getElementById('bench-chart');
  const calloutEl = document.getElementById('bench-callout');
  const cardSgbm = document.getElementById('card-sgbm');
  const cardBm = document.getElementById('card-bm');

  const state = {
    algo: 'both',      // 'both' | 'sgbm' | 'bm'
    metric: 'failure', // 'failure' | 'coverage' | 'mae'
  };

  let data = null;

  const metricMeta = {
    failure: {
      unit: '%',
      maxVal: 65,
      callout: 'Failure counts both invalid predictions and absolute errors above 2 Q-px on non-occluded reference pixels R. Lower is better: StereoSGBM averages 24.84% vs 39.92% for StereoBM.',
    },
    coverage: {
      unit: '%',
      maxVal: 100,
      callout: 'Valid coverage |V|/|R| shows how much of each non-occluded scene receives a valid disparity. StereoSGBM averages 84.05% vs 65.14% for StereoBM.',
    },
    mae: {
      unit: ' px',
      maxVal: 8.5,
      callout: 'Solid bars show Common-Valid Disp MAE (measured strictly on identical pixels valid in both matchers: SGBM 1.058 px vs BM 1.253 px). Translucent bars show each matcher’s own-valid MAE (SGBM 1.971 px vs BM 1.391 px), where BM looks lower only by dropping 34.86% of harder pixels.',
    },
  };

  function makeBarLine(value, maxVal, unit, fillClass, labelSuffix) {
    const pct = Math.min(100, Math.max(1, (value / maxVal) * 100));
    const line = document.createElement('div');
    line.className = 'bar-line';

    const bg = document.createElement('div');
    bg.className = 'bar-bg';
    const fill = document.createElement('div');
    fill.className = 'bar-fill ' + fillClass;
    fill.style.width = pct.toFixed(1) + '%';
    bg.appendChild(fill);

    const val = document.createElement('span');
    val.className = 'bar-val';
    const decimals = unit === '%' ? 2 : 3;
    val.textContent = value.toFixed(decimals) + unit + (labelSuffix ? ' ' + labelSuffix : '');

    line.appendChild(bg);
    line.appendChild(val);
    return line;
  }

  function render() {
    if (!data) return;

    cardSgbm.classList.toggle('is-dimmed', state.algo === 'bm');
    cardBm.classList.toggle('is-dimmed', state.algo === 'sgbm');

    const meta = metricMeta[state.metric];
    calloutEl.textContent = meta.callout;

    chartEl.innerHTML = '';
    const showSgbm = state.algo === 'both' || state.algo === 'sgbm';
    const showBm = state.algo === 'both' || state.algo === 'bm';

    data.scenes.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'bar-row';

      const sceneEl = document.createElement('div');
      sceneEl.className = 'bar-scene';
      sceneEl.textContent = row.scene;
      sceneEl.title = row.scene + ' (' + row.size + ')';
      rowEl.appendChild(sceneEl);

      const tracks = document.createElement('div');
      tracks.className = 'bar-tracks';

      if (state.metric === 'failure') {
        if (showSgbm) tracks.appendChild(makeBarLine(row.sgbm.failureRatePct, meta.maxVal, '%', 'bar-fill--sgbm', ''));
        if (showBm) tracks.appendChild(makeBarLine(row.bm.failureRatePct, meta.maxVal, '%', 'bar-fill--bm', ''));
      } else if (state.metric === 'coverage') {
        if (showSgbm) tracks.appendChild(makeBarLine(row.sgbm.coveragePct, meta.maxVal, '%', 'bar-fill--sgbm', ''));
        if (showBm) tracks.appendChild(makeBarLine(row.bm.coveragePct, meta.maxVal, '%', 'bar-fill--bm', ''));
      } else {
        if (showSgbm) {
          tracks.appendChild(makeBarLine(row.sgbm.commonDispMaePx, meta.maxVal, ' px', 'bar-fill--sgbm', 'C'));
          tracks.appendChild(makeBarLine(row.sgbm.ownDispMaePx, meta.maxVal, ' px', 'bar-fill--sgbm bar-fill--own', 'V'));
        }
        if (showBm) {
          tracks.appendChild(makeBarLine(row.bm.commonDispMaePx, meta.maxVal, ' px', 'bar-fill--bm', 'C'));
          tracks.appendChild(makeBarLine(row.bm.ownDispMaePx, meta.maxVal, ' px', 'bar-fill--bm bar-fill--own', 'V'));
        }
      }

      rowEl.appendChild(tracks);
      chartEl.appendChild(rowEl);
    });
  }

  root.querySelectorAll('[data-algo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.algo = btn.getAttribute('data-algo');
      root.querySelectorAll('[data-algo]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      render();
    });
  });

  root.querySelectorAll('[data-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.metric = btn.getAttribute('data-metric');
      root.querySelectorAll('[data-metric]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      render();
    });
  });

  fetch('/data/stereospace-benchmark.json')
    .then((res) => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then((json) => {
      data = json;
      render();
    })
    .catch(() => {
      calloutEl.textContent = 'Interactive chart data could not load; use the complete per-scene table below.';
    });
})();
