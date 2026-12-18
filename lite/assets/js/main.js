// ---------------------------------------------------------------------------
// Theme (light / dark)
// The initial theme is applied by a tiny inline script in <head> (before CSS
// paints) from localStorage 'induserp-theme', falling back to the operating
// system's prefers-color-scheme. This file keeps the toggle buttons, the
// Settings page preference and the ApexCharts colors in sync.
// ---------------------------------------------------------------------------
const IndusTheme = (() => {
  const KEY = 'induserp-theme';
  const charts = []; // { chart, kind }

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function system() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function current() {
    return document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';
  }
  function syncToggleUI(theme) {
    document.querySelectorAll('.js-theme-toggle').forEach(btn => {
      const icon = btn.querySelector('.bi');
      if (icon) icon.className = 'bi ' + (theme === 'dark' ? 'bi-sun' : 'bi-moon-stars');
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
    document.querySelectorAll('input[name="themePref"]').forEach(radio => {
      const pref = stored() || 'system';
      radio.checked = radio.value === pref;
    });
  }
  function syncCharts(theme) {
    charts.forEach(({ chart, kind }) => {
      const opts = { theme: { mode: theme }, chart: { foreColor: theme === 'dark' ? '#c9d6e8' : '#373d3f' } };
      if (kind === 'trend') opts.colors = ['#94a3b8', theme === 'dark' ? '#7fb3e8' : '#1e3e62', '#ff6500'];
      if (kind === 'weekly') opts.colors = [theme === 'dark' ? '#7fb3e8' : '#1e3e62', '#ff6500'];
      chart.updateOptions(opts, false, false);
    });
  }
  function apply(theme, persist) {
    document.documentElement.setAttribute('data-bs-theme', theme);
    if (persist) { try { localStorage.setItem(KEY, theme); } catch (e) {} }
    syncToggleUI(theme);
    syncCharts(theme);
  }
  function setPreference(pref) {
    if (pref === 'system') {
      try { localStorage.removeItem(KEY); } catch (e) {}
      apply(system(), false);
    } else {
      apply(pref, true);
    }
  }
  function register(chart, kind) { charts.push({ chart, kind }); }

  document.addEventListener('DOMContentLoaded', () => {
    syncToggleUI(current());
    document.querySelectorAll('.js-theme-toggle').forEach(btn => {
      btn.addEventListener('click', () => apply(current() === 'dark' ? 'light' : 'dark', true));
    });
    document.querySelectorAll('input[name="themePref"]').forEach(radio => {
      radio.addEventListener('change', () => setPreference(radio.value));
    });
    // Follow the OS while no explicit choice is stored.
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (!stored()) apply(system(), false);
    });
    // Keep open tabs in sync.
    window.addEventListener('storage', e => {
      if (e.key === KEY) apply(stored() || system(), false);
    });
  });

  return { current, apply, setPreference, register };
})();

document.addEventListener('DOMContentLoaded', () => {
  const sidebarToggle = document.getElementById('sidebarToggle');
  const erpSidebar = document.getElementById('erpSidebar');
  if (sidebarToggle && erpSidebar) {
    sidebarToggle.addEventListener('click', () => {
      erpSidebar.classList.toggle('show');
    });
  }

  // Shift follows the local clock: Shift 1 = 06–14, Shift 2 = 14–22,
  // Shift 3 = 22–06. The badge and chart title update with the clock.
  function currentShift(now) {
    const h = now.getHours();
    if (h >= 6 && h < 14) return { num: 1, name: 'Morning', startHour: 6 };
    if (h >= 14 && h < 22) return { num: 2, name: 'Afternoon', startHour: 14 };
    return { num: 3, name: 'Night', startHour: 22 };
  }
  function applyShift() {
    const shift = currentShift(new Date());
    const badge = document.getElementById('shiftBadge');
    if (badge) badge.textContent = `Shift ${shift.num} (${shift.name})`;
    const title = document.getElementById('shiftChartTitle');
    if (title) title.textContent = `Hourly Production Output Trend (Shift ${shift.num})`;
    return shift;
  }
  const shift = applyShift();

  const clockEl = document.getElementById('plantClock');
  if (clockEl) {
    const tick = () => {
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
      applyShift();
    };
    tick();
    setInterval(tick, 1000);
  }

  // OEE status badge: "world class" only at or above the 85% target.
  const oeeBadge = document.getElementById('oeeStatusBadge');
  if (oeeBadge) {
    const oee = parseFloat(oeeBadge.dataset.oee || '0');
    if (oee >= 85) {
      oeeBadge.textContent = 'WORLD CLASS STANDARDS PASSED';
      oeeBadge.style.background = '#10b981';
    } else {
      oeeBadge.textContent = `BELOW WORLD-CLASS TARGET (85%) — ${oee.toFixed(1)}%`;
      oeeBadge.style.background = '#f59e0b';
    }
  }

  // Kanban badge sync: badge text always equals the cards shown.
  document.querySelectorAll('[data-kanban-col]').forEach(col => {
    const badge = col.querySelector('.js-card-count');
    if (badge) badge.textContent = col.querySelectorAll('.kanban-card').length;
  });

  // Relative target dates so demo dates never go stale.
  document.querySelectorAll('[data-target-offset]').forEach(el => {
    const offset = parseInt(el.dataset.targetOffset, 10) || 0;
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const label = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    el.textContent = offset === 0 ? `Today ${label}` : offset === 1 ? `Tomorrow ${label}` : label;
  });

  // Toast helper (Settings save, demo actions).
  function showToast(message) {
    const toastEl = document.getElementById('erpToast');
    if (!toastEl || typeof bootstrap === 'undefined') return;
    const body = toastEl.querySelector('.toast-body');
    if (body) body.textContent = message;
    bootstrap.Toast.getOrCreateInstance(toastEl).show();
  }
  window.IndusToast = showToast;

  // Settings forms: demo save (no backend in the static template).
  document.querySelectorAll('form.js-settings-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      showToast('Settings saved. (Demo — connect your backend to persist.)');
    });
  });

  // Login: password visibility + demo sign-in redirect.
  const passwordToggle = document.getElementById('passwordToggle');
  const passwordInput = document.getElementById('loginPassword');
  if (passwordToggle && passwordInput) {
    passwordToggle.addEventListener('click', () => {
      const show = passwordInput.type === 'password';
      passwordInput.type = show ? 'text' : 'password';
      const icon = passwordToggle.querySelector('.bi');
      if (icon) icon.className = 'bi ' + (show ? 'bi-eye-slash' : 'bi-eye');
      passwordToggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
  }
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = loginForm.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Signing in…'; }
      setTimeout(() => { window.location.href = loginForm.dataset.loginTarget || 'index.html'; }, 600);
    });
  }

  // Machine List: live search + status filter + pagination (client-side).
  const machineTable = document.getElementById('machineTable');
  if (machineTable) {
    const rows = [...machineTable.querySelectorAll('[data-machine-row]')];
    const searchInput = document.getElementById('machineSearch');
    const statusSelect = document.getElementById('statusFilter');
    const pageInfo = document.getElementById('machinePageInfo');
    const prevBtn = document.getElementById('machinePrev');
    const nextBtn = document.getElementById('machineNext');
    const emptyRow = document.getElementById('machineEmpty');
    const PAGE_SIZE = 8;
    let page = 1;

    function filtered() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const s = statusSelect ? statusSelect.value : 'all';
      return rows.filter(r =>
        (s === 'all' || r.dataset.status === s) &&
        (!q || r.dataset.search.includes(q)));
    }
    function render() {
      const list = filtered();
      const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
      if (page > pages) page = pages;
      rows.forEach(r => { r.style.display = 'none'; });
      list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).forEach(r => { r.style.display = ''; });
      if (emptyRow) emptyRow.style.display = list.length ? 'none' : '';
      if (pageInfo) pageInfo.textContent = list.length
        ? `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, list.length)} of ${list.length} machines`
        : 'No machines match your filters';
      if (prevBtn) prevBtn.disabled = page <= 1;
      if (nextBtn) nextBtn.disabled = page >= pages;
    }
    if (searchInput) searchInput.addEventListener('input', () => { page = 1; render(); });
    if (statusSelect) statusSelect.addEventListener('change', () => { page = 1; render(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { page--; render(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { page++; render(); });
    render();
  }

  // -------------------------------------------------------------------------
  // Charts (ApexCharts). Colors follow the active theme via IndusTheme.
  // -------------------------------------------------------------------------
  const themeMode = () => IndusTheme.current();
  const foreColor = () => (themeMode() === 'dark' ? '#c9d6e8' : '#373d3f');

  const oeeGaugeContainer = document.querySelector("#oeeMasterGauge");
  if (oeeGaugeContainer && typeof ApexCharts !== 'undefined') {
    const oeeGauge = new ApexCharts(oeeGaugeContainer, {
      series: [80.3],
      chart: { height: 220, width: '100%', type: 'radialBar', offsetY: -10, foreColor: '#e6edf7' },
      responsive: [{ breakpoint: 400, options: { chart: { height: 190 }, plotOptions: { radialBar: { dataLabels: { name: { fontSize: '10px' }, value: { fontSize: '22px' } } } } } }],
      theme: { mode: themeMode() },
      plotOptions: {
        radialBar: {
          startAngle: -135, endAngle: 135,
          hollow: { size: '70%', background: 'transparent' },
          track: { background: 'rgba(255, 255, 255, 0.1)', strokeWidth: '100%' },
          dataLabels: {
            name: { show: true, fontSize: '12px', color: '#94a3b8', offsetY: 20 },
            value: { offsetY: -15, fontSize: '28px', color: '#ffffff', fontWeight: 800, formatter: val => val + '%' }
          }
        }
      },
      fill: {
        type: 'gradient',
        gradient: { shade: 'dark', type: 'horizontal', shadeIntensity: 0.5, gradientToColors: ['#10b981'], inverseColors: true, opacityFrom: 1, opacityTo: 1, stops: [0, 100] }
      },
      stroke: { dashArray: 4 },
      labels: ['OEE SCORE']
    });
    oeeGauge.render();
    IndusTheme.register(oeeGauge, 'gauge');
  }

  const hourlyContainer = document.querySelector("#hourlyTrendChart");
  if (hourlyContainer && typeof ApexCharts !== 'undefined') {
    const hourlyChart = new ApexCharts(hourlyContainer, {
      series: [
        { name: 'Standard Target (Pcs)', data: [1800, 1800, 1800, 1800, 1800, 1800, 1800, 1800] },
        { name: 'Actual Metal Output (Pcs)', data: [1650, 1720, 1790, 1680, 1820, 1850, 1760, 1810] },
        { name: 'Actual Vislon Output (Pcs)', data: [1450, 1520, 1610, 1590, 1640, 1710, 1680, 1720] }
      ],
      chart: { height: 280, type: 'line', toolbar: { show: false }, fontFamily: 'Plus Jakarta Sans, sans-serif', foreColor: foreColor() },
      theme: { mode: themeMode() },
      colors: ['#94a3b8', themeMode() === 'dark' ? '#7fb3e8' : '#1e3e62', '#ff6500'],
      stroke: { width: [2, 3, 3], curve: 'smooth', dashArray: [5, 0, 0] },
      // Hour labels follow the current shift (8 hours from shift start).
      xaxis: {
        categories: Array.from({ length: 8 }, (_, i) => {
          const h = (shift.startHour + i) % 24;
          return String(h).padStart(2, '0') + ':00';
        })
      },
      // Honest axis: start at zero so output fluctuation is not exaggerated.
      yaxis: {
        min: 0,
        max: 2000,
        tickAmount: 5,
        title: { text: 'Output (Pcs / hour)' },
        labels: { formatter: val => Math.round(val).toLocaleString('en-US') }
      },
      legend: { position: 'top', horizontalAlign: 'right' }
    });
    hourlyChart.render();
    IndusTheme.register(hourlyChart, 'trend');
  }

  // Reports page charts. The Node.js starter injects window.__INDUS_REPORTS__
  // from data/plant.js; the static version falls back to the same demo data.
  const reports = window.__INDUS_REPORTS__ || {
    weekly: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      oee: [78.4, 80.1, 79.2, 81.6, 80.3, 76.8, 74.5],
      target: [85, 85, 85, 85, 85, 85, 85]
    },
    downtime: {
      labels: ['Mould change', 'Material wait', 'Cutter jam', 'Sensor fault', 'Planned maintenance', 'Other'],
      minutes: [96, 74, 58, 41, 86, 27]
    }
  };

  const weeklyContainer = document.querySelector("#weeklyOeeChart");
  if (weeklyContainer && typeof ApexCharts !== 'undefined') {
    const weeklyChart = new ApexCharts(weeklyContainer, {
      series: [
        { name: 'Plant OEE (%)', type: 'column', data: reports.weekly.oee },
        { name: 'World-class target (%)', type: 'line', data: reports.weekly.target }
      ],
      chart: { height: 300, toolbar: { show: false }, fontFamily: 'Plus Jakarta Sans, sans-serif', foreColor: foreColor() },
      theme: { mode: themeMode() },
      colors: [themeMode() === 'dark' ? '#7fb3e8' : '#1e3e62', '#ff6500'],
      stroke: { width: [0, 3], curve: 'smooth', dashArray: [0, 6] },
      plotOptions: { bar: { borderRadius: 4, columnWidth: '55%' } },
      dataLabels: { enabled: false },
      xaxis: { categories: reports.weekly.labels },
      yaxis: {
        min: 0, max: 100, tickAmount: 5,
        title: { text: 'OEE (%)' },
        labels: { formatter: val => Math.round(val) + '%' }
      },
      legend: { position: 'top', horizontalAlign: 'right' }
    });
    weeklyChart.render();
    IndusTheme.register(weeklyChart, 'weekly');
  }

  const downtimeContainer = document.querySelector("#downtimeChart");
  if (downtimeContainer && typeof ApexCharts !== 'undefined') {
    const downtimeChart = new ApexCharts(downtimeContainer, {
      series: reports.downtime.minutes,
      labels: reports.downtime.labels,
      chart: { height: 300, type: 'donut', fontFamily: 'Plus Jakarta Sans, sans-serif', foreColor: foreColor() },
      theme: { mode: themeMode() },
      colors: ['#1e3e62', '#ff6500', '#ef4444', '#f59e0b', '#10b981', '#94a3b8'],
      legend: { position: 'bottom' },
      dataLabels: { formatter: (val, opts) => opts.w.config.series[opts.seriesIndex] + ' min' },
      plotOptions: { pie: { donut: { labels: { show: true, total: { show: true, label: 'Total downtime', formatter: w => w.globals.seriesTotals.reduce((a, b) => a + b, 0) + ' min' } } } } }
    });
    downtimeChart.render();
    IndusTheme.register(downtimeChart, 'downtime');
  }
});
