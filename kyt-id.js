(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealItems = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (item) { item.classList.add('visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealItems.forEach(function (item) { observer.observe(item); });
  }

  var impactModes = {
    volume: {
      title: 'Volume alert sebelum dan sesudah kalibrasi', before: '491.144 alert', after: '45.580 alert',
      beforeWidth: '100%', afterWidth: '9.3%', note: 'Batang memakai satu skala yang sama. Volume sesudahnya 9,3% dari semula, tanpa skala ulang secara visual.'
    },
    quality: {
      title: 'Porsi alert yang layak diinvestigasi', before: '17% true positive', after: '35% true positive',
      beforeWidth: '17%', afterWidth: '35%', note: 'Porsi antrean yang produktif naik dari 17% menjadi 35% pada penerapan acuan.'
    }
  };
  document.querySelectorAll('[data-impact-mode]').forEach(function (button) {
    button.addEventListener('click', function () {
      var state = impactModes[button.dataset.impactMode];
      document.querySelectorAll('[data-impact-mode]').forEach(function (item) {
        var active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      document.getElementById('impact-chart-title').textContent = state.title;
      document.querySelector('[data-before-value]').textContent = state.before;
      document.querySelector('[data-after-value]').textContent = state.after;
      document.querySelector('[data-before-bar]').style.width = state.beforeWidth;
      document.querySelector('[data-after-bar]').style.width = state.afterWidth;
      document.querySelector('[data-impact-note]').textContent = state.note;
    });
  });

  var thresholdRange = document.getElementById('threshold-range');
  var thresholdOutput = document.getElementById('threshold-output');
  var thresholdMode = 'uniform';
  var traderValues = [21000, 24600, 22800, 27300, 17400, 25200, 22200];
  var employeeValues = [3300, 2400, 4200, 3000, 7800, 2700, 3600];

  function countAbove(values, threshold) {
    return values.filter(function (value) { return value >= threshold; }).length;
  }

  function updateThresholds() {
    var uniform = thresholdMode === 'uniform';
    var threshold = Number(thresholdRange.value);
    var traderThreshold = uniform ? threshold : 28000;
    var employeeThreshold = uniform ? threshold : 5000;
    document.querySelector('[data-customer="trader"] .threshold-marker').style.bottom = Math.min(traderThreshold / 30000 * 100, 96) + '%';
    document.querySelector('[data-customer="employee"] .threshold-marker').style.bottom = Math.min(employeeThreshold / 30000 * 100, 96) + '%';
    thresholdRange.disabled = !uniform;
    thresholdRange.parentElement.classList.toggle('behavioural-active', !uniform);
    document.getElementById('threshold-label-text').textContent = uniform ? 'Ambang untuk seluruh lembaga' : 'Ambang per klaster';
    thresholdOutput.textContent = uniform ? '$' + threshold.toLocaleString('id-ID') : '$28k / $5k';

    var traderAlerts = countAbove(traderValues, traderThreshold);
    var employeeAlerts = countAbove(employeeValues, employeeThreshold);
    document.querySelector('[data-trader-result]').textContent = traderAlerts + ' alert';
    document.querySelector('[data-employee-result]').textContent = employeeAlerts + ' alert';
    document.querySelector('[data-trader-copy]').textContent = uniform ? 'Aktivitas yang sah berulang kali masuk antrean.' : 'Aktivitas biasa sesuai dengan kelompok perilakunya.';
    document.querySelector('[data-employee-copy]').textContent = uniform ? 'Perubahan penting tetap berada di bawah garis ambang global.' : 'Perubahannya terlihat jelas terhadap pola dasar yang lebih tenang.';
    document.querySelector('[data-risk-state]').textContent = uniform
      ? 'Satu ambang menimbulkan alert berlebih sekaligus titik buta.'
      : 'Ambang per klaster mengurangi alert berlebih sambil mengungkap perubahan yang berarti.';
  }
  if (thresholdRange) {
    thresholdRange.addEventListener('input', updateThresholds);
    document.querySelectorAll('[data-threshold-mode]').forEach(function (button) {
      button.addEventListener('click', function () {
        thresholdMode = button.dataset.thresholdMode;
        document.querySelectorAll('[data-threshold-mode]').forEach(function (item) {
          var active = item === button;
          item.classList.toggle('active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        updateThresholds();
      });
    });
    updateThresholds();
  }

  var ruleBundles = {
    structuring: [
      { name: 'Setoran tunai terstruktur', summary: 'Setoran berulang di bawah ambang tinjauan.', description: 'Deteksi setoran tunai berulang di bawah ambang pelaporan atau tinjauan dalam periode tertentu.', window: '7 hari', measure: 'Nilai tunai kumulatif', applied: 'Klaster Perilaku B', output: 'Buat kasus' },
      { name: 'Setor tunai, cepat keluar', summary: 'Setoran tunai diikuti dana keluar dengan cepat.', description: 'Identifikasi rekening yang sebagian besar setoran tunainya keluar dalam waktu singkat.', window: '48 jam', measure: 'Rasio tunai terhadap dana keluar', applied: 'Klaster intensif tunai', output: 'Buat kasus + analisis tautan' },
      { name: 'Setoran ke rekening terkait', summary: 'Aktivitas tunai tersebar di rekening yang saling terhubung.', description: 'Gabungkan setoran di rekening yang terhubung karena kepemilikan, perangkat, atau hubungan yang diketahui.', window: '14 hari', measure: 'Nilai tunai jaringan', applied: 'Kelompok rekening tertaut', output: 'Buat kasus jaringan' }
    ],
    velocity: [
      { name: 'Perpindahan cepat setelah dana masuk', summary: 'Dana masuk keluar lagi dengan sangat cepat.', description: 'Deteksi saat sebagian besar nilai dana masuk keluar dari rekening dalam jangka waktu yang ditentukan.', window: '24 jam', measure: 'Persentase dana yang ditransfer', applied: 'Klaster Perilaku B', output: 'Buat kasus + analisis tautan' },
      { name: 'Kecepatan penerima dana', summary: 'Jumlah penerima yang berbeda naik tidak wajar.', description: 'Bandingkan jumlah penerima dan frekuensi transaksi dengan pola dasar perilaku nasabah.', window: '30 hari', measure: 'Jumlah penerima berbeda', applied: 'Semua klaster nasabah', output: 'Buat alert' },
      { name: 'Lonjakan transaksi', summary: 'Aktivitas terkonsentrasi dalam waktu singkat.', description: 'Identifikasi lonjakan transaksi yang tidak sesuai dengan waktu dan frekuensi normal nasabah.', window: '2 jam', measure: 'Jumlah dan nilai agregat', applied: 'Produk terpilih', output: 'Buat alert' }
    ],
    counterparty: [
      { name: 'Penerima baru bernilai tinggi', summary: 'Pembayaran besar ke hubungan baru.', description: 'Deteksi aktivitas bernilai tinggi yang melibatkan penerima yang belum pernah terlihat untuk nasabah ini.', window: 'Lookback 90 hari', measure: 'Nilai ke penerima baru', applied: 'Klaster dengan peringkat risiko', output: 'Buat kasus' },
      { name: 'Konsentrasi risiko geografis', summary: 'Aktivitas terpusat di pasar yang ditentukan.', description: 'Ukur frekuensi dan nilai aktivitas yang melibatkan yurisdiksi berisiko tinggi menurut lembaga.', window: '30 hari', measure: 'Eksposur negara', applied: 'Produk lintas negara', output: 'Buat alert' },
      { name: 'Konsentrasi pihak lawan', summary: 'Ketergantungan tak terduga pada satu penerima.', description: 'Identifikasi konsentrasi besar nilai dana keluar ke satu pihak lawan di luar profil normal nasabah.', window: '30 hari', measure: 'Porsi nilai dana keluar', applied: 'Klaster bisnis', output: 'Buat kasus' }
    ],
    behaviour: [
      { name: 'Rekening dorman aktif kembali', summary: 'Rekening tidak aktif kembali dengan aktivitas besar.', description: 'Deteksi aktivitas baru setelah periode dorman yang ditentukan, dibobot menurut nilai dan kanal.', window: 'Lookback 180 hari', measure: 'Dorman + aktivitas baru', applied: 'Rekening dorman', output: 'Buat kasus' },
      { name: 'Penyimpangan pola dasar', summary: 'Nilai atau frekuensi berubah tak terduga.', description: 'Bandingkan aktivitas terbaru dengan rentang perilaku yang diharapkan untuk klaster nasabah.', window: '30 hari', measure: 'Penyimpangan dari pola sebaya', applied: 'Semua klaster nasabah', output: 'Buat alert' },
      { name: 'Perubahan kanal tak terduga', summary: 'Aktivitas berpindah ke kanal yang tidak biasa.', description: 'Deteksi perubahan besar pada kanal, jenis transaksi, atau waktu yang dipakai nasabah.', window: '14 hari', measure: 'Perubahan bauran kanal', applied: 'Portofolio terpilih', output: 'Buat alert' }
    ],
    network: [
      { name: 'Jaringan perangkat bersama', summary: 'Beberapa rekening memakai sinyal perangkat yang sama.', description: 'Hubungkan rekening yang memakai pengenal perangkat atau jaringan yang sama dan evaluasi aktivitas gabungannya.', window: '30 hari', measure: 'Pengenal bersama', applied: 'Kelompok rekening tertaut', output: 'Buat kasus jaringan' },
      { name: 'Fan-in dan fan-out', summary: 'Banyak pengirim berkumpul sebelum dana disebar.', description: 'Identifikasi rekening penampung yang menerima dari banyak sumber lalu cepat menyebarkan dananya.', window: '72 jam', measure: 'Arah dan kecepatan jaringan', applied: 'Semua rekening', output: 'Buat kasus jaringan' },
      { name: 'Perputaran dana', summary: 'Dana kembali melalui rekening yang terhubung.', description: 'Tampilkan aliran melingkar berulang yang hanya terlihat di seluruh jaringan hubungan.', window: '14 hari', measure: 'Jalur transaksi tertutup', applied: 'Kelompok rekening tertaut', output: 'Eskalasi jaringan' }
    ],
    custom: [
      { name: 'Skenario buatan lembaga', summary: 'Ubah kebijakan internal menjadi aturan yang terkelola.', description: 'Atur skenario bernama dengan data, penilaian risiko, dan proses persetujuan lembaga.', window: 'Ditentukan lembaga', measure: 'Parameter yang bisa diatur', applied: 'Portofolio terpilih', output: 'Alur kerja yang bisa diatur' },
      { name: 'Aturan pelaporan per pasar', summary: 'Sesuaikan dengan ketentuan pelaporan dan risiko setempat.', description: 'Sesuaikan ambang, periode acuan, dan keluaran dengan pasar dan izin lembaga.', window: 'Ditentukan per pasar', measure: 'Kriteria skenario lokal', applied: 'Portofolio pasar', output: 'Alur kerja regulasi' },
      { name: 'Kalibrasi per portofolio', summary: 'Satu skenario, disetel untuk populasi berbeda.', description: 'Terapkan parameter berbeda yang sudah disetujui pada produk atau klaster perilaku tanpa kehilangan riwayat aturan.', window: 'Ditentukan per skenario', measure: 'Ambang per klaster', applied: 'Klaster terpilih', output: 'Buat alert atau kasus' }
    ]
  };
  var ruleList = document.getElementById('rule-list');

  function showRule(rule, selectedButton) {
    ruleList.querySelectorAll('.rule-option').forEach(function (item) { item.classList.toggle('active', item === selectedButton); });
    document.getElementById('rule-name').textContent = rule.name;
    document.getElementById('rule-description').textContent = rule.description;
    document.getElementById('rule-window').textContent = rule.window;
    document.getElementById('rule-measure').textContent = rule.measure;
    document.getElementById('rule-applied').textContent = rule.applied;
    document.getElementById('rule-output').textContent = rule.output;
  }

  function renderBundle(key) {
    ruleList.innerHTML = '';
    ruleBundles[key].forEach(function (rule, index) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'rule-option' + (index === 0 ? ' active' : '');
      var name = document.createElement('b');
      var summary = document.createElement('span');
      name.textContent = rule.name;
      summary.textContent = rule.summary;
      button.append(name, summary);
      button.addEventListener('click', function () { showRule(rule, button); });
      ruleList.appendChild(button);
    });
    showRule(ruleBundles[key][0], ruleList.firstElementChild);
  }
  if (ruleList) {
    document.querySelectorAll('[data-rule-tab]').forEach(function (tab, index, tabs) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (item) { item.setAttribute('aria-selected', String(item === tab)); });
        renderBundle(tab.dataset.ruleTab);
      });
      tab.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        var next = (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        tabs[next].click();
      });
    });
    renderBundle('structuring');
  }

  var sandboxTabs = Array.from(document.querySelectorAll('[data-sandbox-tab]'));
  var sandboxViews = Array.from(document.querySelectorAll('[data-sandbox-view]'));
  function selectSandboxView(tab) {
    var target = tab.dataset.sandboxTab;
    sandboxTabs.forEach(function (item) {
      var active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    sandboxViews.forEach(function (view) {
      var active = view.dataset.sandboxView === target;
      view.hidden = !active;
      view.classList.toggle('active', active);
    });
  }
  sandboxTabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { selectSandboxView(tab); });
    tab.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      var forward = event.key === 'ArrowDown' || event.key === 'ArrowRight';
      var next = (index + (forward ? 1 : -1) + sandboxTabs.length) % sandboxTabs.length;
      sandboxTabs[next].focus();
      selectSandboxView(sandboxTabs[next]);
    });
  });
  if (sandboxTabs.length) selectSandboxView(sandboxTabs[0]);

  var networkPanel = document.querySelector('.network-panel');
  if (networkPanel) {
    var networkSummary = document.querySelector('.network-summary');
    var networkStatus = networkPanel.querySelector('.network-scan-status span');
    function finishNetworkScan() {
      networkPanel.classList.remove('scanning');
      networkPanel.classList.add('revealed');
      networkStatus.textContent = 'Jaringan terdeteksi · kasus dibuat';
      networkSummary.querySelector('strong').textContent = '3 rekening tertaut · 1 kasus jaringan';
      networkSummary.querySelector('span').textContent = 'Ditemukan perangkat yang sama, penerima yang sama, dan perputaran dana';
    }
    if (reduceMotion || !('IntersectionObserver' in window)) {
      finishNetworkScan();
    } else {
      var networkObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          networkObserver.disconnect();
          networkPanel.classList.add('scanning');
          networkStatus.textContent = 'Scanning relationship signals…';
          window.setTimeout(finishNetworkScan, 2100);
        });
      }, { threshold: 0.38 });
      networkObserver.observe(networkPanel);
    }
  }
})();
