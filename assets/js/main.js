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

  const oeeGaugeContainer = document.querySelector("#oeeMasterGauge");
  if (oeeGaugeContainer && typeof ApexCharts !== 'undefined') {
    const oeeGauge = new ApexCharts(oeeGaugeContainer, {
      series: [80.3],
      chart: { height: 240, type: 'radialBar', offsetY: -10 },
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
      labels: ['ACTUAL OEE SCORE']
    });
    oeeGauge.render();
  }

  const hourlyContainer = document.querySelector("#hourlyTrendChart");
  if (hourlyContainer && typeof ApexCharts !== 'undefined') {
    const hourlyChart = new ApexCharts(hourlyContainer, {
      series: [
        { name: 'Standard Target (Pcs)', data: [1800, 1800, 1800, 1800, 1800, 1800, 1800, 1800] },
        { name: 'Actual Metal Output (Pcs)', data: [1650, 1720, 1790, 1680, 1820, 1850, 1760, 1810] },
        { name: 'Actual Vislon Output (Pcs)', data: [1450, 1520, 1610, 1590, 1640, 1710, 1680, 1720] }
      ],
      chart: { height: 280, type: 'line', toolbar: { show: false }, fontFamily: 'Plus Jakarta Sans, sans-serif' },
      colors: ['#94a3b8', '#1e3e62', '#ff6500'],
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
  }
});
