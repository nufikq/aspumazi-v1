/**
 * ============================================================================
 * LOGIKA APLIKASI BELAJAR DI ASPUMAZI — PORTAL LITERASI & NUMERASI
 * ============================================================================
 * Menyimpan seluruh data progres siswa secara mandiri di localStorage
 * tanpa backend, mendukung navigasi 4 menu utama, ruang baca interaktif,
 * latihan numerasi berumpan balik langsung, serta Dasbor Guru + ekspor CSV.
 * ============================================================================
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'belajar_di_aspumazi_litnum_v1';
  const LEGACY_STORAGE_KEY = 'sdn1cimerak_litnum_v1';
  const HURUF_OPSI = ['A', 'B', 'C', 'D'];

  /* ------------------------------------------------------------------------
   * UTILITAS UMUM
   * ------------------------------------------------------------------------ */
  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatTanggalID(isoDate) {
    if (!isoDate) return '-';
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const bulan = [
      'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
      'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
    ];
    const idx = parseInt(parts[1], 10) - 1;
    return `${parseInt(parts[2], 10)} ${bulan[idx] || parts[1]} ${parts[0]}`;
  }

  function formatTodayLong() {
    const hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const bulan = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const now = new Date();
    return `${hari[now.getDay()]}, ${now.getDate()} ${bulan[now.getMonth()]} ${now.getFullYear()}`;
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function shuffleArray(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function hitungRataRata(arr) {
    if (!arr || arr.length === 0) return null;
    const total = arr.reduce((sum, val) => sum + val, 0);
    return Math.round(total / arr.length);
  }

  function getRataLiterasiSiswa(student) {
    const skorList = (student.bacaanSelesai || [])
      .map((b) => b.skor)
      .filter((s) => typeof s === 'number');
    return hitungRataRata(skorList);
  }

  function getRataNumerasiSiswa(student) {
    const skorList = (student.riwayatNumerasi || [])
      .map((n) => n.skor)
      .filter((s) => typeof s === 'number');
    return hitungRataRata(skorList);
  }

  function getLevelInfo(bintang) {
    if (bintang >= 150) {
      return {
        ikon: '👑',
        nama: 'Juara Literasi & Numerasi',
        persen: 100,
        hint: 'Prestasi puncak! Pertahankan semangat belajarmu setiap hari!'
      };
    }
    if (bintang >= 100) {
      return {
        ikon: '🏆',
        nama: 'Bintang Kelas Hebat',
        persen: Math.min(100, Math.round(((bintang - 100) / 50) * 100)),
        hint: `Butuh ${150 - bintang} bintang lagi menuju Juara Literasi & Numerasi!`
      };
    }
    if (bintang >= 50) {
      return {
        ikon: '🚀',
        nama: 'Sahabat Cerdas Aspumazi',
        persen: Math.min(100, Math.round(((bintang - 50) / 50) * 100)),
        hint: `Butuh ${100 - bintang} bintang lagi menuju Bintang Kelas Hebat!`
      };
    }
    return {
      ikon: '🌟',
      nama: 'Penjelajah Pemula',
      persen: Math.max(8, Math.min(100, Math.round((bintang / 50) * 100))),
      hint: `Kumpulkan ${50 - bintang} bintang lagi untuk naik tingkat!`
    };
  }

  /* ------------------------------------------------------------------------
   * STATE APLIKASI & LOCALSTORAGE
   * ------------------------------------------------------------------------ */
  const appState = {
    currentView: 'beranda',
    data: null,
    // Filter Pojok Literasi
    litKelas: 'semua',
    litKategori: 'semua',
    litSearch: '',
    // State Ruang Baca Aktif
    activeReading: null,
    readingAnswers: {},
    readerFontScale: 1,
    // State Pojok Numerasi
    numKelas: 1,
    numTopik: 'Semua Topik',
    quizQuestions: [],
    quizIndex: 0,
    quizCorrect: 0,
    quizAnswered: false,
    // Filter Dasbor Guru
    guruKelas: 'semua',
    guruSearch: '',
    guruSort: 'kelas',
    // Mode modal profil ('switch' | 'add')
    profileMode: 'switch'
  };

  function createDefaultStore() {
    const seeded = deepClone(CONTOH_SISWA_DATA);
    return {
      students: seeded,
      activeStudentId: seeded[0] ? seeded[0].id : null,
      dailyBonusDone: {},
      projectorMode: false
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) {
        const fresh = createDefaultStore();
        saveStore(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.students) || parsed.students.length === 0) {
        const fresh = createDefaultStore();
        saveStore(fresh);
        return fresh;
      }
      if (!parsed.dailyBonusDone) parsed.dailyBonusDone = {};
      return parsed;
    } catch (err) {
      const fresh = createDefaultStore();
      return fresh;
    }
  }

  function saveStore(storeObj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storeObj || appState.data));
    } catch (err) {
      // Abaikan bila mode privat membatasi kuota storage
    }
  }

  function getActiveStudent() {
    const list = appState.data.students;
    let found = list.find((s) => s.id === appState.data.activeStudentId);
    if (!found && list.length > 0) {
      found = list[0];
      appState.data.activeStudentId = found.id;
      saveStore();
    }
    return found;
  }

  /* ------------------------------------------------------------------------
   * EFEK VISUAL: TOAST & KONFETI BINTANG RINGAN
   * ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  function triggerCelebration() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    const icons = ['⭐', '✨', '🎉', '🌟', '🏅'];
    for (let i = 0; i < 18; i++) {
      const el = document.createElement('span');
      el.className = 'confetti-piece';
      el.textContent = icons[i % icons.length];
      el.style.left = `${5 + Math.random() * 90}%`;
      el.style.animationDelay = `${Math.random() * 0.45}s`;
      el.style.fontSize = `${1.1 + Math.random() * 0.8}rem`;
      container.appendChild(el);
      setTimeout(() => el.remove(), 2400);
    }
  }

  /* ------------------------------------------------------------------------
   * NAVIGASI & HEADER
   * ------------------------------------------------------------------------ */
  function navigateTo(viewName) {
    appState.currentView = viewName;

    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });

    document.querySelectorAll('[data-nav]').forEach((el) => {
      if (el.classList.contains('nav-link') || el.classList.contains('mobile-nav-item')) {
        el.classList.toggle('active', el.dataset.nav === viewName);
      }
    });

    if (viewName === 'beranda') renderBeranda();
    if (viewName === 'literasi') renderLiterasi();
    if (viewName === 'numerasi') renderNumerasiSetup();
    if (viewName === 'guru') renderGuruDashboard();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHeaderStudent() {
    const student = getActiveStudent();
    if (!student) return;
    document.getElementById('header-student-name').textContent = student.nama;
    document.getElementById('header-student-class').textContent = `Kelas ${student.kelas} • ⭐ ${student.bintang || 0}`;
    const avatars = ['🐣', '🦊', '🐼', '🦁', '🐬', '🦉'];
    document.getElementById('header-avatar').textContent = avatars[(student.kelas - 1) % avatars.length];
  }

  function applyProjectorMode(isActive) {
    document.documentElement.classList.toggle('projector-mode', isActive);
    const btn = document.getElementById('btn-projector-mode');
    if (btn) {
      btn.setAttribute('aria-pressed', String(isActive));
    }
    appState.data.projectorMode = isActive;
    saveStore();
  }

  /* ------------------------------------------------------------------------
   * VIEW 1: BERANDA (RINGKASAN PROGRES & TANTANGAN HARIAN)
   * ------------------------------------------------------------------------ */
  function getDailyChallengeStatus(student) {
    const today = getTodayISO();
    const readToday = (student.bacaanSelesai || []).some((b) => b.tanggal === today);
    const numToday = (student.riwayatNumerasi || []).some(
      (n) => n.tanggal === today && n.skor >= 70
    );
    const bonusToday = appState.data.dailyBonusDone[student.id] === today;

    return {
      'th-1': readToday,
      'th-2': numToday,
      'th-3': bonusToday
    };
  }

  function renderBeranda() {
    const student = getActiveStudent();
    if (!student) return;

    renderHeaderStudent();

    document.getElementById('hero-student-name').textContent = `${student.nama} (Kelas ${student.kelas})`;
    document.getElementById('today-date-label').textContent = formatTodayLong();

    // Level & Peringkat
    const level = getLevelInfo(student.bintang || 0);
    document.getElementById('beranda-badge-icon').textContent = level.ikon;
    document.getElementById('beranda-badge-name').textContent = level.nama;
    document.getElementById('beranda-level-progress').style.width = `${level.persen}%`;
    document.getElementById('beranda-level-hint').textContent = level.hint;

    // 4 Kartu Statistik
    const jmlBacaan = (student.bacaanSelesai || []).length;
    const rataNum = getRataNumerasiSiswa(student);
    const rataLit = getRataLiterasiSiswa(student);

    document.getElementById('stat-bacaan').textContent = jmlBacaan;
    document.getElementById('stat-bacaan-note').textContent = `dari ${LITERASI_DATA.length} kartu bacaan tersedia`;

    document.getElementById('stat-numerasi').textContent = rataNum !== null ? `${rataNum}` : '-';
    document.getElementById('stat-numerasi-note').textContent =
      (student.riwayatNumerasi || []).length > 0
        ? `dari ${student.riwayatNumerasi.length} sesi latihan`
        : 'Yuk mulai latihan pertama!';

    document.getElementById('stat-literasi-skor').textContent = rataLit !== null ? `${rataLit}` : '-';
    document.getElementById('stat-literasi-note').textContent =
      jmlBacaan > 0 ? 'Rata-rata pemahaman bacaan' : 'Jawab 3 soal di tiap bacaan';

    document.getElementById('stat-bintang').textContent = student.bintang || 0;

    // Tantangan Harian
    const statusMap = getDailyChallengeStatus(student);
    const doneCount = Object.values(statusMap).filter(Boolean).length;
    document.getElementById('daily-done-count').textContent = `${doneCount} / ${TANTANGAN_HARIAN_DATA.length} Selesai`;
    document.getElementById('daily-progress-bar').style.width = `${Math.round((doneCount / TANTANGAN_HARIAN_DATA.length) * 100)}%`;

    const grid = document.getElementById('daily-challenges-grid');
    grid.innerHTML = TANTANGAN_HARIAN_DATA.map((item) => {
      const isDone = Boolean(statusMap[item.id]);
      const btnText = isDone
        ? '✅ Selesai Hari Ini'
        : item.targetMenu === 'bonus'
          ? 'Jawab Teka-Teki →'
          : 'Kerjakan Sekarang →';

      return `
        <article class="challenge-card ${isDone ? 'done' : ''}">
          <div>
            <div class="challenge-top">
              <span class="challenge-emoji">${item.ikon}</span>
              <span class="challenge-reward">${isDone ? 'Tercapai ✓' : `+${item.poinBintang} ⭐`}</span>
            </div>
            <h3>${escapeHTML(item.judul)}</h3>
            <p>${escapeHTML(item.deskripsi)}</p>
          </div>
          <button
            type="button"
            class="btn ${isDone ? 'btn-green' : 'btn-blue'} btn-sm btn-block"
            data-challenge-action="${item.targetMenu}"
            ${isDone && item.targetMenu === 'bonus' ? 'disabled' : ''}
          >
            ${btnText}
          </button>
        </article>
      `;
    }).join('');

    // Rekomendasi sesuai kelas siswa aktif
    document.getElementById('rekomendasi-kelas-label').textContent = `Kelas ${student.kelas}`;
    const kelasBacaan = LITERASI_DATA.filter((b) => b.kelas === student.kelas);
    const rekGrid = document.getElementById('beranda-rekomendasi-grid');

    const bacaanCards = kelasBacaan.slice(0, 2).map((b) => {
      const sudah = (student.bacaanSelesai || []).find((x) => x.id === b.id);
      return `
        <article class="reading-card ${sudah ? 'is-read' : ''}">
          <div>
            <div class="reading-card-top">
              <span class="reading-icon-box">${b.ikon}</span>
              <div class="reading-badges">
                <span class="badge badge-blue">Kelas ${b.kelas}</span>
                ${sudah ? '<span class="badge badge-green">✓ Sudah Dibaca</span>' : `<span class="badge badge-gold">${escapeHTML(b.kategori)}</span>`}
              </div>
            </div>
            <h3>${escapeHTML(b.judul)}</h3>
            <p>${escapeHTML(b.ringkasan)}</p>
          </div>
          <button type="button" class="btn btn-outline-blue btn-sm btn-block" data-open-reading="${b.id}">
            ${sudah ? '📖 Baca Ulang' : '📖 Baca Sekarang'}
          </button>
        </article>
      `;
    }).join('');

    const numerasiShortcut = `
      <article class="reading-card">
        <div>
          <div class="reading-card-top">
            <span class="reading-icon-box">🧮</span>
            <div class="reading-badges">
              <span class="badge badge-blue">Kelas ${student.kelas}</span>
              <span class="badge badge-gold">Latihan Cepat</span>
            </div>
          </div>
          <h3>Paket Numerasi Kelas ${student.kelas}</h3>
          <p>Uji kemampuan operasi hitung, pecahan, dan soal cerita harian khusus untuk Kelas ${student.kelas} dengan skor otomatis!</p>
        </div>
        <button type="button" class="btn btn-gold btn-sm btn-block" id="btn-quick-numerasi-class">
          🚀 Mulai Latihan Kelas ${student.kelas}
        </button>
      </article>
    `;

    rekGrid.innerHTML = bacaanCards + numerasiShortcut;
  }

  /* Mini Kuis Bonus Harian */
  function openBonusQuiz() {
    const student = getActiveStudent();
    const today = getTodayISO();
    const panel = document.getElementById('bonus-quiz-panel');
    const dayIndex = new Date().getDate() % BONUS_HARIAN_DATA.length;
    const soal = BONUS_HARIAN_DATA[dayIndex];

    document.getElementById('bonus-question-text').textContent = soal.pertanyaan;
    const feedback = document.getElementById('bonus-feedback');
    feedback.className = 'feedback-box hidden';
    feedback.innerHTML = '';

    const optionsWrap = document.getElementById('bonus-options');
    const alreadyDone = appState.data.dailyBonusDone[student.id] === today;

    optionsWrap.innerHTML = soal.pilihan
      .map(
        (opt, idx) => `
          <button type="button" class="option-btn" data-bonus-idx="${idx}" ${alreadyDone ? 'disabled' : ''}>
            <span class="option-letter">${HURUF_OPSI[idx]}</span>
            <span>${escapeHTML(opt)}</span>
          </button>
        `
      )
      .join('');

    optionsWrap.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.bonusIdx);
        const isCorrect = chosen === soal.jawabanBenar;

        optionsWrap.querySelectorAll('.option-btn').forEach((b, i) => {
          b.disabled = true;
          if (i === soal.jawabanBenar) b.classList.add('correct');
          else if (i === chosen && !isCorrect) b.classList.add('wrong');
        });

        feedback.classList.remove('hidden');
        if (isCorrect) {
          feedback.className = 'feedback-box success';
          feedback.innerHTML = `<strong>🎉 Tepat Sekali! +10 Bintang!</strong>${escapeHTML(soal.pembahasan)}`;
          if (appState.data.dailyBonusDone[student.id] !== today) {
            appState.data.dailyBonusDone[student.id] = today;
            student.bintang = (student.bintang || 0) + 10;
            student.terakhirAktif = today;
            saveStore();
            triggerCelebration();
            showToast('Hebat! Tantangan Teka-Teki Kilat selesai (+10 ⭐)');
            renderBeranda();
          }
        } else {
          feedback.className = 'feedback-box error';
          feedback.innerHTML = `<strong>💡 Hampir tepat!</strong>Jawaban yang benar adalah <b>${HURUF_OPSI[soal.jawabanBenar]}</b>. ${escapeHTML(soal.pembahasan)} <br><button type="button" class="btn btn-sm btn-outline-blue" style="margin-top:8px" id="btn-retry-bonus">Coba Lagi</button>`;
          const retryBtn = document.getElementById('btn-retry-bonus');
          if (retryBtn) retryBtn.addEventListener('click', openBonusQuiz);
        }
      });
    });

    panel.classList.remove('hidden');
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ------------------------------------------------------------------------
   * VIEW 2: POJOK LITERASI & RUANG BACA INTERAKTIF
   * ------------------------------------------------------------------------ */
  function renderLiterasi() {
    const student = getActiveStudent();
    if (!student) return;

    const selesaiMap = new Map((student.bacaanSelesai || []).map((b) => [b.id, b]));
    document.getElementById('literasi-summary-count').textContent = `${selesaiMap.size} / ${LITERASI_DATA.length}`;

    const q = appState.litSearch.trim().toLowerCase();
    const filtered = LITERASI_DATA.filter((item) => {
      const matchKelas = appState.litKelas === 'semua' || item.kelas === Number(appState.litKelas);
      const matchKategori = appState.litKategori === 'semua' || item.kategori === appState.litKategori;
      const matchSearch =
        !q ||
        item.judul.toLowerCase().includes(q) ||
        item.ringkasan.toLowerCase().includes(q);
      return matchKelas && matchKategori && matchSearch;
    });

    const grid = document.getElementById('literasi-grid');
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <span>🔍</span>
          <h3>Belum ada bacaan yang cocok</h3>
          <p>Coba ganti filter kelas atau kata kunci pencarian lainnya.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const record = selesaiMap.get(item.id);
        const isRead = Boolean(record);
        const skorBadge =
          isRead && typeof record.skor === 'number'
            ? `<span class="badge badge-green">✓ Dibaca • Skor ${record.skor}</span>`
            : isRead
              ? `<span class="badge badge-green">✓ Sudah Dibaca</span>`
              : `<span class="badge badge-soft">3 Soal Pemahaman</span>`;

        return `
          <article class="reading-card ${isRead ? 'is-read' : ''}">
            <div>
              <div class="reading-card-top">
                <span class="reading-icon-box">${item.ikon}</span>
                <div class="reading-badges">
                  <span class="badge badge-blue">Kelas ${item.kelas}</span>
                  <span class="badge badge-gold">${escapeHTML(item.kategori)}</span>
                </div>
              </div>
              <h3>${escapeHTML(item.judul)}</h3>
              <p>${escapeHTML(item.ringkasan)}</p>
            </div>
            <div>
              <div class="reading-meta">
                <span>⏱️ ${item.estimasiMenit} menit baca</span>
                ${skorBadge}
              </div>
              <button
                type="button"
                class="btn ${isRead ? 'btn-outline-blue' : 'btn-blue'} btn-sm btn-block"
                style="margin-top: 12px;"
                data-open-reading="${item.id}"
              >
                ${isRead ? '📖 Baca Ulang & Lihat Soal' : '📖 Mulai Membaca'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function openReadingModal(readingId) {
    const item = LITERASI_DATA.find((b) => b.id === readingId);
    if (!item) return;

    appState.activeReading = item;
    appState.readingAnswers = {};

    document.getElementById('reader-kelas').textContent = `Kelas ${item.kelas}`;
    document.getElementById('reader-kategori').textContent = item.kategori;
    document.getElementById('reader-waktu').textContent = `⏱️ ${item.estimasiMenit} menit baca`;
    document.getElementById('reader-emoji').textContent = item.ikon;
    document.getElementById('reader-title').textContent = item.judul;

    // Paragraf
    const article = document.getElementById('reader-text-content');
    article.innerHTML = item.paragraf.map((p) => `<p>${escapeHTML(p)}</p>`).join('');

    // Kosakata Baru
    const kosaBox = document.getElementById('reader-kosakata-box');
    const kosaList = document.getElementById('reader-kosakata-list');
    if (item.kosakata && item.kosakata.length > 0) {
      kosaBox.classList.remove('hidden');
      kosaList.innerHTML = item.kosakata
        .map((k) => `<li><strong>${escapeHTML(k.kata)}</strong>: ${escapeHTML(k.arti)}</li>`)
        .join('');
    } else {
      kosaBox.classList.add('hidden');
    }

    renderComprehensionQuestions();
    updateRecapBoxState();

    const modal = document.getElementById('modal-reader');
    modal.classList.remove('hidden');
    modal.querySelector('.reader-body').scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function renderComprehensionQuestions() {
    const item = appState.activeReading;
    if (!item) return;

    const container = document.getElementById('reader-questions-container');
    container.innerHTML = item.soal
      .map((s, qIdx) => {
        const chosen = appState.readingAnswers[qIdx];
        const answered = typeof chosen === 'number';
        const isCorrect = answered && chosen === s.jawabanBenar;

        const optionsHtml = s.pilihan
          .map((opt, optIdx) => {
            let cls = 'option-btn';
            if (answered) {
              if (optIdx === s.jawabanBenar) cls += ' correct';
              else if (optIdx === chosen && !isCorrect) cls += ' wrong';
            }
            return `
              <button
                type="button"
                class="${cls}"
                data-comp-q="${qIdx}"
                data-comp-opt="${optIdx}"
                ${answered ? 'disabled' : ''}
              >
                <span class="option-letter">${HURUF_OPSI[optIdx]}</span>
                <span>${escapeHTML(opt)}</span>
              </button>
            `;
          })
          .join('');

        const fbHtml = answered
          ? `
            <div class="feedback-box ${isCorrect ? 'success' : 'error'}">
              <strong>${isCorrect ? '✅ Benar sekali!' : `💡 Jawaban tepat: ${HURUF_OPSI[s.jawabanBenar]}`}</strong>
              ${escapeHTML(s.pembahasan)}
            </div>
          `
          : '';

        return `
          <div class="comp-question-card">
            <p class="comp-question-text">${qIdx + 1}. ${escapeHTML(s.pertanyaan)}</p>
            <div class="comp-options">${optionsHtml}</div>
            ${fbHtml}
          </div>
        `;
      })
      .join('');

    const answeredCount = Object.keys(appState.readingAnswers).length;
    document.getElementById('reader-quiz-status').textContent = `${answeredCount} / ${item.soal.length} terjawab`;

    container.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.compQ);
        const optIdx = Number(btn.dataset.compOpt);
        appState.readingAnswers[qIdx] = optIdx;
        renderComprehensionQuestions();
        updateRecapBoxState();
      });
    });
  }

  function updateRecapBoxState() {
    const student = getActiveStudent();
    const item = appState.activeReading;
    if (!student || !item) return;

    const existing = (student.bacaanSelesai || []).find((b) => b.id === item.id);
    const answeredCount = Object.keys(appState.readingAnswers).length;
    const totalSoal = item.soal.length;
    const btn = document.getElementById('btn-mark-read');
    const titleEl = document.getElementById('recap-status-title');
    const descEl = document.getElementById('recap-status-desc');

    if (existing) {
      titleEl.textContent = `✅ Bacaan ini sudah masuk rekap (Skor: ${existing.skor ?? '-'})`;
      descEl.textContent =
        answeredCount > 0
          ? 'Kamu baru saja menjawab soal pemahaman lagi. Klik tombol di samping untuk memperbarui skor rekapmu.'
          : 'Hebat! Bacaan ini sudah tercatat selesai di progresmu dan Dasbor Guru.';
      btn.innerHTML = answeredCount > 0 ? '<span>🔄</span> Perbarui Rekap Bacaan' : '<span>✅</span> Sudah Dibaca (Tersimpan)';
      btn.className = 'btn btn-green btn-lg';
    } else {
      titleEl.textContent =
        answeredCount === totalSoal
          ? 'Semua 3 soal sudah terjawab! Siap simpan rekap?'
          : 'Sudah selesai membaca cerita ini?';
      descEl.textContent =
        answeredCount === totalSoal
          ? 'Klik "Sudah Dibaca" untuk menyimpan skor pemahaman & mendapatkan +15 Bintang!'
          : `Kamu sudah menjawab ${answeredCount} dari ${totalSoal} soal pemahaman. Jawab semua soal atau langsung klik "Sudah Dibaca" untuk merekap.`;
      btn.innerHTML = '<span>✅</span> Sudah Dibaca';
      btn.className = 'btn btn-gold btn-lg';
    }
  }

  function markActiveReadingAsRead() {
    const student = getActiveStudent();
    const item = appState.activeReading;
    if (!student || !item) return;

    const totalSoal = item.soal.length;
    const answeredKeys = Object.keys(appState.readingAnswers);
    let skor = null;

    if (answeredKeys.length > 0) {
      let benar = 0;
      item.soal.forEach((s, idx) => {
        if (appState.readingAnswers[idx] === s.jawabanBenar) benar += 1;
      });
      skor = Math.round((benar / totalSoal) * 100);
    }

    if (!student.bacaanSelesai) student.bacaanSelesai = [];
    const today = getTodayISO();
    const idxExisting = student.bacaanSelesai.findIndex((b) => b.id === item.id);

    if (idxExisting >= 0) {
      if (skor !== null) {
        student.bacaanSelesai[idxExisting].skor = skor;
      }
      student.bacaanSelesai[idxExisting].tanggal = today;
      student.terakhirAktif = today;
      saveStore();
      showToast('Rekap bacaan berhasil diperbarui!');
    } else {
      student.bacaanSelesai.push({
        id: item.id,
        judul: item.judul,
        skor: skor !== null ? skor : 100,
        tanggal: today
      });
      const bonusBintang = answeredKeys.length === totalSoal ? 15 : 10;
      student.bintang = (student.bintang || 0) + bonusBintang;
      student.terakhirAktif = today;
      saveStore();
      triggerCelebration();
      showToast(`Hore! "${item.judul}" direkap sebagai Sudah Dibaca (+${bonusBintang} ⭐)`);
    }

    updateRecapBoxState();
    renderHeaderStudent();
    renderLiterasi();
  }

  function closeReadingModal() {
    document.getElementById('modal-reader').classList.add('hidden');
    document.body.style.overflow = '';
    if (appState.currentView === 'beranda') renderBeranda();
    if (appState.currentView === 'literasi') renderLiterasi();
  }

  function setReaderFontScale(newScale) {
    appState.readerFontScale = Math.max(0.85, Math.min(1.5, newScale));
    document.documentElement.style.setProperty('--reader-font-scale', String(appState.readerFontScale));
  }

  /* ------------------------------------------------------------------------
   * VIEW 3: POJOK NUMERASI (LATIHAN INTERAKTIF & SKOR OTOMATIS)
   * ------------------------------------------------------------------------ */
  function renderNumerasiSetup() {
    const student = getActiveStudent();
    if (!student) return;

    // Tampilkan layar setup, sembunyikan kuis/hasil jika tidak sedang aktif
    document.getElementById('numerasi-setup').classList.remove('hidden');
    document.getElementById('numerasi-quiz').classList.add('hidden');
    document.getElementById('numerasi-result').classList.add('hidden');

    const avg = getRataNumerasiSiswa(student);
    document.getElementById('numerasi-banner-avg').textContent = avg !== null ? `${avg}` : '-';

    // Sinkronkan tombol kelas & topik
    document.querySelectorAll('#numerasi-kelas-selector .kelas-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.kelas) === appState.numKelas);
    });
    document.querySelectorAll('#numerasi-topic-selector .topic-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.topik === appState.numTopik);
    });

    const pool = getNumerasiPool(appState.numKelas, appState.numTopik);
    document.getElementById('numerasi-ready-info').textContent =
      `Siap mengerjakan ${pool.length} soal latihan Kelas ${appState.numKelas} — ${appState.numTopik}`;

    // Riwayat latihan terakhir
    const histEl = document.getElementById('numerasi-history-list');
    const riwayat = (student.riwayatNumerasi || []).slice().reverse().slice(0, 5);
    if (riwayat.length === 0) {
      histEl.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">Belum ada riwayat latihan. Ayo coba paket pertamamu di sebelah kiri!</p>`;
    } else {
      histEl.innerHTML = riwayat
        .map((r) => {
          const badgeCls = r.skor >= 80 ? 'badge-green' : r.skor >= 60 ? 'badge-gold' : 'badge-red';
          return `
            <div class="history-item">
              <div>
                <strong>Kelas ${r.kelas} • ${escapeHTML(r.topik)}</strong>
                <small>${r.benar}/${r.total} benar • ${formatTanggalID(r.tanggal)}</small>
              </div>
              <span class="badge ${badgeCls}">Skor ${r.skor}</span>
            </div>
          `;
        })
        .join('');
    }
  }

  function getNumerasiPool(kelas, topik) {
    return NUMERASI_DATA.filter((q) => {
      const matchKelas = q.kelas === Number(kelas);
      const matchTopik = topik === 'Semua Topik' || q.topik === topik;
      return matchKelas && matchTopik;
    });
  }

  function startNumerasiQuiz() {
    const pool = getNumerasiPool(appState.numKelas, appState.numTopik);
    if (pool.length === 0) {
      showToast('Belum ada soal untuk pilihan tersebut.');
      return;
    }

    appState.quizQuestions = shuffleArray(pool);
    appState.quizIndex = 0;
    appState.quizCorrect = 0;
    appState.quizAnswered = false;

    document.getElementById('numerasi-setup').classList.add('hidden');
    document.getElementById('numerasi-result').classList.add('hidden');
    document.getElementById('numerasi-quiz').classList.remove('hidden');

    renderCurrentQuizQuestion();
  }

  function renderCurrentQuizQuestion() {
    const total = appState.quizQuestions.length;
    const q = appState.quizQuestions[appState.quizIndex];
    appState.quizAnswered = false;

    document.getElementById('quiz-kelas-badge').textContent = `Kelas ${q.kelas}`;
    document.getElementById('quiz-topik-badge').textContent = q.topik;
    document.getElementById('quiz-counter').textContent = `Soal ${appState.quizIndex + 1} dari ${total}`;
    document.getElementById('quiz-correct-count').textContent = `Benar: ${appState.quizCorrect}`;

    const liveScore = Math.round((appState.quizCorrect / total) * 100);
    document.getElementById('quiz-live-score-val').textContent = liveScore;

    const progressPct = Math.round((appState.quizIndex / total) * 100);
    document.getElementById('quiz-progress-fill').style.width = `${progressPct}%`;

    const visualBox = document.getElementById('quiz-visual');
    if (q.visual) {
      visualBox.textContent = q.visual;
      visualBox.classList.remove('hidden');
    } else {
      visualBox.classList.add('hidden');
    }

    document.getElementById('quiz-question-text').textContent = q.pertanyaan;

    const optionsWrap = document.getElementById('quiz-options');
    optionsWrap.innerHTML = q.pilihan
      .map(
        (opt, idx) => `
          <button type="button" class="option-btn" data-opt-idx="${idx}">
            <span class="option-letter">${HURUF_OPSI[idx]}</span>
            <span>${escapeHTML(opt)}</span>
          </button>
        `
      )
      .join('');

    const feedback = document.getElementById('quiz-feedback');
    feedback.className = 'feedback-box hidden';
    feedback.innerHTML = '';

    const nextBtn = document.getElementById('btn-next-question');
    nextBtn.classList.add('hidden');
    nextBtn.textContent =
      appState.quizIndex === total - 1 ? 'Lihat Hasil Skor 🏆' : 'Soal Berikutnya →';

    optionsWrap.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleQuizAnswer(Number(btn.dataset.optIdx)));
    });
  }

  function handleQuizAnswer(chosenIdx) {
    if (appState.quizAnswered) return;
    appState.quizAnswered = true;

    const total = appState.quizQuestions.length;
    const q = appState.quizQuestions[appState.quizIndex];
    const isCorrect = chosenIdx === q.jawabanBenar;

    if (isCorrect) {
      appState.quizCorrect += 1;
    }

    const optionsWrap = document.getElementById('quiz-options');
    optionsWrap.querySelectorAll('.option-btn').forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.jawabanBenar) btn.classList.add('correct');
      else if (idx === chosenIdx && !isCorrect) btn.classList.add('wrong');
    });

    const liveScore = Math.round((appState.quizCorrect / total) * 100);
    document.getElementById('quiz-live-score-val').textContent = liveScore;
    document.getElementById('quiz-correct-count').textContent = `Benar: ${appState.quizCorrect}`;
    document.getElementById('quiz-progress-fill').style.width = `${Math.round(((appState.quizIndex + 1) / total) * 100)}%`;

    const feedback = document.getElementById('quiz-feedback');
    feedback.classList.remove('hidden');
    if (isCorrect) {
      feedback.className = 'feedback-box success';
      feedback.innerHTML = `<strong>🎉 Hebat! Jawabanmu tepat!</strong>${escapeHTML(q.pembahasan)}`;
    } else {
      feedback.className = 'feedback-box error';
      feedback.innerHTML = `<strong>💡 Belum tepat, yuk pelajari caranya!</strong>Jawaban yang benar adalah <b>${HURUF_OPSI[q.jawabanBenar]} (${escapeHTML(q.pilihan[q.jawabanBenar])})</b>.<br>${escapeHTML(q.pembahasan)}`;
    }

    document.getElementById('btn-next-question').classList.remove('hidden');
  }

  function nextQuizStep() {
    if (appState.quizIndex < appState.quizQuestions.length - 1) {
      appState.quizIndex += 1;
      renderCurrentQuizQuestion();
    } else {
      finishNumerasiQuiz();
    }
  }

  function finishNumerasiQuiz() {
    const student = getActiveStudent();
    const total = appState.quizQuestions.length;
    const benar = appState.quizCorrect;
    const salah = total - benar;
    const skor = Math.round((benar / total) * 100);
    const bintangDiraih = 10 + benar * 2;
    const today = getTodayISO();

    if (!student.riwayatNumerasi) student.riwayatNumerasi = [];
    student.riwayatNumerasi.push({
      topik: appState.numTopik,
      kelas: appState.numKelas,
      skor,
      benar,
      total,
      tanggal: today
    });
    student.bintang = (student.bintang || 0) + bintangDiraih;
    student.terakhirAktif = today;
    saveStore();
    renderHeaderStudent();

    // Tampilkan layar hasil
    document.getElementById('numerasi-quiz').classList.add('hidden');
    document.getElementById('numerasi-result').classList.remove('hidden');

    let emoji = '🌟';
    let headline = 'Bagus Sekali!';
    let message = 'Terus berlatih agar kemampuan berhitungmu makin cepat dan teliti!';
    if (skor >= 90) {
      emoji = '🏆';
      headline = 'Luar Biasa! Nilai Sempurna!';
      message = 'Kamu sangat menguasai materi ini. Pertahankan semangat belajarmu!';
      triggerCelebration();
    } else if (skor >= 70) {
      emoji = '🎉';
      headline = 'Hebat! Latihan Tuntas!';
      message = 'Hasil yang sangat baik! Cek pembahasan soal yang keliru agar makin mantap.';
      triggerCelebration();
    } else {
      emoji = '💪';
      headline = 'Tetap Semangat Berlatih!';
      message = 'Setiap kesalahan adalah langkah menuju pintar. Yuk coba ulangi lagi!';
    }

    document.getElementById('result-emoji').textContent = emoji;
    document.getElementById('result-meta-badge').textContent = `Kelas ${appState.numKelas} • ${appState.numTopik}`;
    document.getElementById('result-headline').textContent = headline;
    document.getElementById('result-message').textContent = message;
    document.getElementById('result-score-number').textContent = skor;
    document.getElementById('result-benar').textContent = benar;
    document.getElementById('result-salah').textContent = salah;
    document.getElementById('result-bintang').textContent = `+${bintangDiraih} ⭐`;

    const avg = getRataNumerasiSiswa(student);
    document.getElementById('numerasi-banner-avg').textContent = avg !== null ? `${avg}` : '-';
    showToast(`Skor numerasi ${skor} otomatis tersimpan di Dasbor Guru!`);
  }

  /* ------------------------------------------------------------------------
   * VIEW 4: DASBOR GURU & EKSPOR CSV
   * ------------------------------------------------------------------------ */
  function getFilteredStudentsForGuru() {
    const q = appState.guruSearch.trim().toLowerCase();
    let list = appState.data.students.filter((s) => {
      const matchKelas = appState.guruKelas === 'semua' || s.kelas === Number(appState.guruKelas);
      const matchNama = !q || s.nama.toLowerCase().includes(q);
      return matchKelas && matchNama;
    });

    list.sort((a, b) => {
      if (appState.guruSort === 'nama') return a.nama.localeCompare(b.nama, 'id');
      if (appState.guruSort === 'bacaan') {
        return (b.bacaanSelesai || []).length - (a.bacaanSelesai || []).length;
      }
      if (appState.guruSort === 'numerasi') {
        return (getRataNumerasiSiswa(b) ?? -1) - (getRataNumerasiSiswa(a) ?? -1);
      }
      // Default: urut kelas lalu nama
      if (a.kelas !== b.kelas) return a.kelas - b.kelas;
      return a.nama.localeCompare(b.nama, 'id');
    });

    return list;
  }

  function renderGuruDashboard() {
    const list = getFilteredStudentsForGuru();
    const activeId = appState.data.activeStudentId;

    // Statistik ringkas
    const totalSiswa = list.length;
    const totalBacaan = list.reduce((sum, s) => sum + (s.bacaanSelesai || []).length, 0);
    const skorNumList = list
      .map((s) => getRataNumerasiSiswa(s))
      .filter((v) => typeof v === 'number');
    const rataNumKelas = hitungRataRata(skorNumList);

    const topStudent = list.slice().sort((a, b) => (b.bintang || 0) - (a.bintang || 0))[0];

    document.getElementById('guru-stat-siswa').textContent = totalSiswa;
    document.getElementById('guru-stat-filter-note').textContent =
      appState.guruKelas === 'semua' ? 'Semua kelas (1–6)' : `Khusus Kelas ${appState.guruKelas}`;
    document.getElementById('guru-stat-bacaan').textContent = totalBacaan;
    document.getElementById('guru-stat-numerasi').textContent = rataNumKelas !== null ? `${rataNumKelas}` : '-';
    document.getElementById('guru-stat-top').textContent = topStudent ? topStudent.nama : '-';
    document.getElementById('guru-stat-top-note').textContent = topStudent
      ? `Kelas ${topStudent.kelas} • ⭐ ${topStudent.bintang || 0} bintang`
      : 'Belum ada data';

    const tbody = document.getElementById('guru-table-body');
    if (list.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="9" style="text-align:center; padding: 34px; color: var(--text-muted);">
            Tidak ada data siswa yang sesuai filter kelas atau pencarian.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = list
      .map((s, idx) => {
        const jmlBacaan = (s.bacaanSelesai || []).length;
        const rataLit = getRataLiterasiSiswa(s);
        const rataNum = getRataNumerasiSiswa(s);

        const badgeNum =
          rataNum === null
            ? `<span class="badge badge-soft">Belum latihan</span>`
            : `<span class="badge ${rataNum >= 80 ? 'badge-green' : rataNum >= 60 ? 'badge-gold' : 'badge-red'}">${rataNum}</span>`;

        const badgeLit =
          rataLit === null
            ? `<span class="badge badge-soft">-</span>`
            : `<span class="badge ${rataLit >= 80 ? 'badge-green' : rataLit >= 60 ? 'badge-gold' : 'badge-red'}">${rataLit}</span>`;

        return `
          <tr>
            <td>${idx + 1}</td>
            <td>
              <div class="student-name-cell">
                <span>${escapeHTML(s.nama)}</span>
                ${s.id === activeId ? '<span class="active-tag">Aktif</span>' : ''}
              </div>
            </td>
            <td><span class="badge badge-blue">Kelas ${s.kelas}</span></td>
            <td><strong>${jmlBacaan}</strong> bacaan</td>
            <td>${badgeLit}</td>
            <td>${badgeNum}</td>
            <td>⭐ ${s.bintang || 0}</td>
            <td>${formatTanggalID(s.terakhirAktif)}</td>
            <td>
              <button type="button" class="btn btn-outline-blue btn-sm" data-view-detail="${s.id}">Detail</button>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function exportGuruCSV() {
    const list = getFilteredStudentsForGuru();
    if (list.length === 0) {
      showToast('Tidak ada data siswa untuk diekspor.');
      return;
    }

    const headers = [
      'No',
      'Nama Siswa',
      'Kelas',
      'Jumlah Bacaan Selesai',
      'Rata-rata Skor Literasi',
      'Jumlah Sesi Numerasi',
      'Rata-rata Skor Numerasi',
      'Total Bintang',
      'Aktivitas Terakhir'
    ];

    const escapeCSV = (val) => {
      const str = String(val ?? '');
      if (/[",\n\r]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const rows = list.map((s, idx) => {
      const rataLit = getRataLiterasiSiswa(s);
      const rataNum = getRataNumerasiSiswa(s);
      return [
        idx + 1,
        s.nama,
        `Kelas ${s.kelas}`,
        (s.bacaanSelesai || []).length,
        rataLit !== null ? rataLit : '-',
        (s.riwayatNumerasi || []).length,
        rataNum !== null ? rataNum : '-',
        s.bintang || 0,
        s.terakhirAktif || '-'
      ]
        .map(escapeCSV)
        .join(',');
    });

    // UTF-8 BOM agar Excel langsung membaca karakter & pemisah dengan benar
    const csvContent = '\uFEFF' + [headers.map(escapeCSV).join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const kelasSlug = appState.guruKelas === 'semua' ? 'SemuaKelas' : `Kelas${appState.guruKelas}`;
    const filename = `Rekap_LitNum_BelajarDiAspumazi_${kelasSlug}_${getTodayISO()}.csv`;

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showToast(`File ${filename} berhasil diunduh!`);
  }

  function openStudentDetailModal(studentId) {
    const student = appState.data.students.find((s) => s.id === studentId);
    if (!student) return;

    document.getElementById('detail-student-title').textContent = `Rekap: ${student.nama} (Kelas ${student.kelas})`;

    const bacaanHtml =
      (student.bacaanSelesai || []).length === 0
        ? '<p style="color:var(--text-muted);font-size:0.9rem;">Belum ada bacaan yang direkap selesai.</p>'
        : student.bacaanSelesai
            .map(
              (b) => `
                <div class="detail-row">
                  <div>
                    <strong>${escapeHTML(b.judul)}</strong>
                    <div style="font-size:0.78rem;color:var(--text-muted);">${formatTanggalID(b.tanggal)}</div>
                  </div>
                  <span class="badge badge-green">Skor ${b.skor ?? '-'}</span>
                </div>
              `
            )
            .join('');

    const numHtml =
      (student.riwayatNumerasi || []).length === 0
        ? '<p style="color:var(--text-muted);font-size:0.9rem;">Belum ada riwayat latihan numerasi.</p>'
        : student.riwayatNumerasi
            .map(
              (n) => `
                <div class="detail-row">
                  <div>
                    <strong>Kelas ${n.kelas} • ${escapeHTML(n.topik)}</strong>
                    <div style="font-size:0.78rem;color:var(--text-muted);">${n.benar}/${n.total} benar • ${formatTanggalID(n.tanggal)}</div>
                  </div>
                  <span class="badge ${n.skor >= 80 ? 'badge-green' : n.skor >= 60 ? 'badge-gold' : 'badge-red'}">Skor ${n.skor}</span>
                </div>
              `
            )
            .join('');

    document.getElementById('detail-student-body').innerHTML = `
      <div class="detail-section">
        <h3>📖 Daftar Bacaan Selesai (${(student.bacaanSelesai || []).length})</h3>
        <div class="detail-list">${bacaanHtml}</div>
      </div>
      <div class="detail-section">
        <h3>🧮 Riwayat Latihan Numerasi (${(student.riwayatNumerasi || []).length})</h3>
        <div class="detail-list">${numHtml}</div>
      </div>
    `;

    document.getElementById('modal-student-detail').classList.remove('hidden');
  }

  /* ------------------------------------------------------------------------
   * MODAL PROFIL / GANTI SISWA / TAMBAH SISWA
   * ------------------------------------------------------------------------ */
  function openProfileModal(mode) {
    appState.profileMode = mode || 'switch';
    const title = document.getElementById('profile-modal-title');
    const nameInput = document.getElementById('input-student-name');
    const classSelect = document.getElementById('input-student-class');
    const quickSection = document.querySelector('.quick-switch-section');

    if (appState.profileMode === 'add') {
      title.textContent = '➕ Tambah Siswa Baru';
      nameInput.value = '';
      classSelect.value = appState.guruKelas !== 'semua' ? appState.guruKelas : '1';
      quickSection.classList.add('hidden');
    } else {
      const active = getActiveStudent();
      title.textContent = '👤 Ganti atau Daftar Siswa';
      nameInput.value = '';
      classSelect.value = active ? String(active.kelas) : '1';
      quickSection.classList.remove('hidden');
      renderQuickStudentList();
    }

    document.getElementById('modal-profile').classList.remove('hidden');
    setTimeout(() => nameInput.focus(), 50);
  }

  function renderQuickStudentList() {
    const activeId = appState.data.activeStudentId;
    const listEl = document.getElementById('quick-student-list');
    listEl.innerHTML = appState.data.students
      .map(
        (s) => `
          <button
            type="button"
            class="quick-student-btn ${s.id === activeId ? 'current' : ''}"
            data-switch-student="${s.id}"
          >
            ${escapeHTML(s.nama)} (Kls ${s.kelas})
          </button>
        `
      )
      .join('');
  }

  function closeProfileModal() {
    document.getElementById('modal-profile').classList.add('hidden');
  }

  function switchActiveStudent(studentId) {
    const found = appState.data.students.find((s) => s.id === studentId);
    if (!found) return;
    appState.data.activeStudentId = found.id;
    appState.numKelas = found.kelas;
    saveStore();
    closeProfileModal();
    renderHeaderStudent();
    navigateTo(appState.currentView);
    showToast(`Selamat belajar, ${found.nama} (Kelas ${found.kelas})!`);
  }

  /* ------------------------------------------------------------------------
   * PENDAFTARAN EVENT LISTENER
   * ------------------------------------------------------------------------ */
  function bindEvents() {
    // Navigasi global (Header, Mobile Bottom Nav, tombol Hero)
    document.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        e.preventDefault();
        navigateTo(navBtn.dataset.nav);
        return;
      }

      // Buka kartu bacaan dari Beranda atau Pojok Literasi
      const readBtn = e.target.closest('[data-open-reading]');
      if (readBtn) {
        openReadingModal(readBtn.dataset.openReading);
        return;
      }

      // Aksi tantangan harian di Beranda
      const chalBtn = e.target.closest('[data-challenge-action]');
      if (chalBtn) {
        const target = chalBtn.dataset.challengeAction;
        if (target === 'bonus') {
          openBonusQuiz();
        } else {
          navigateTo(target);
        }
        return;
      }

      // Pintasan numerasi sesuai kelas di Beranda
      if (e.target.closest('#btn-quick-numerasi-class')) {
        const active = getActiveStudent();
        if (active) appState.numKelas = active.kelas;
        appState.numTopik = 'Semua Topik';
        navigateTo('numerasi');
        startNumerasiQuiz();
        return;
      }

      // Ganti siswa cepat di modal profil
      const switchBtn = e.target.closest('[data-switch-student]');
      if (switchBtn) {
        switchActiveStudent(switchBtn.dataset.switchStudent);
        return;
      }

      // Detail siswa di Dasbor Guru
      const detailBtn = e.target.closest('[data-view-detail]');
      if (detailBtn) {
        openStudentDetailModal(detailBtn.dataset.viewDetail);
      }
    });

    // Mode Proyektor Kelas
    document.getElementById('btn-projector-mode').addEventListener('click', () => {
      const nextState = !document.documentElement.classList.contains('projector-mode');
      applyProjectorMode(nextState);
      showToast(
        nextState
          ? 'Mode Proyektor aktif: teks diperbesar untuk layar kelas!'
          : 'Mode Proyektor dinonaktifkan.'
      );
    });

    // Tutup panel bonus kuis
    document.getElementById('btn-close-bonus').addEventListener('click', () => {
      document.getElementById('bonus-quiz-panel').classList.add('hidden');
    });

    // Filter Pojok Literasi
    document.getElementById('literasi-kelas-filters').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      appState.litKelas = chip.dataset.kelas;
      document.querySelectorAll('#literasi-kelas-filters .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      renderLiterasi();
    });

    document.getElementById('literasi-kategori-filters').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      appState.litKategori = chip.dataset.kategori;
      document.querySelectorAll('#literasi-kategori-filters .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      renderLiterasi();
    });

    document.getElementById('literasi-search').addEventListener('input', (e) => {
      appState.litSearch = e.target.value;
      renderLiterasi();
    });

    // Ruang Baca Modal Controls
    document.getElementById('btn-close-reader').addEventListener('click', closeReadingModal);
    document.getElementById('btn-mark-read').addEventListener('click', markActiveReadingAsRead);
    document.getElementById('btn-font-dec').addEventListener('click', () => setReaderFontScale(appState.readerFontScale - 0.12));
    document.getElementById('btn-font-reset').addEventListener('click', () => setReaderFontScale(1));
    document.getElementById('btn-font-inc').addEventListener('click', () => setReaderFontScale(appState.readerFontScale + 0.14));

    // Pojok Numerasi Controls
    document.getElementById('numerasi-kelas-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('.kelas-btn');
      if (!btn) return;
      appState.numKelas = Number(btn.dataset.kelas);
      renderNumerasiSetup();
    });

    document.getElementById('numerasi-topic-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('.topic-card');
      if (!btn) return;
      appState.numTopik = btn.dataset.topik;
      renderNumerasiSetup();
    });

    document.getElementById('btn-start-numerasi').addEventListener('click', startNumerasiQuiz);
    document.getElementById('btn-exit-quiz').addEventListener('click', renderNumerasiSetup);
    document.getElementById('btn-next-question').addEventListener('click', nextQuizStep);
    document.getElementById('btn-retry-numerasi').addEventListener('click', startNumerasiQuiz);
    document.getElementById('btn-back-setup').addEventListener('click', renderNumerasiSetup);

    // Dasbor Guru Controls
    document.getElementById('guru-kelas-filters').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      appState.guruKelas = chip.dataset.kelas;
      document.querySelectorAll('#guru-kelas-filters .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      renderGuruDashboard();
    });

    document.getElementById('guru-search').addEventListener('input', (e) => {
      appState.guruSearch = e.target.value;
      renderGuruDashboard();
    });

    document.getElementById('guru-sort').addEventListener('change', (e) => {
      appState.guruSort = e.target.value;
      renderGuruDashboard();
    });

    document.getElementById('btn-export-csv').addEventListener('click', exportGuruCSV);

    document.getElementById('btn-guru-add-student').addEventListener('click', () => openProfileModal('add'));

    document.getElementById('btn-reset-demo').addEventListener('click', () => {
      const ok = window.confirm(
        'Kembalikan semua data rekap siswa ke data contoh awal? Data latihan lokal yang baru akan dihapus.'
      );
      if (!ok) return;
      appState.data = createDefaultStore();
      saveStore();
      const active = getActiveStudent();
      if (active) appState.numKelas = active.kelas;
      renderHeaderStudent();
      renderGuruDashboard();
      showToast('Data berhasil dikembalikan ke data contoh awal.');
    });

    // Modal Profil & Detail
    document.getElementById('btn-open-profile').addEventListener('click', () => openProfileModal('switch'));
    document.getElementById('hero-switch-student').addEventListener('click', () => openProfileModal('switch'));
    document.getElementById('btn-close-profile').addEventListener('click', closeProfileModal);
    document.getElementById('btn-close-detail').addEventListener('click', () => {
      document.getElementById('modal-student-detail').classList.add('hidden');
    });

    // Klik backdrop untuk tutup modal
    ['modal-reader', 'modal-profile', 'modal-student-detail'].forEach((id) => {
      const overlay = document.getElementById(id);
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          if (id === 'modal-reader') closeReadingModal();
          else overlay.classList.add('hidden');
        }
      });
    });

    // Escape key untuk tutup modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!document.getElementById('modal-reader').classList.contains('hidden')) closeReadingModal();
        document.getElementById('modal-profile').classList.add('hidden');
        document.getElementById('modal-student-detail').classList.add('hidden');
      }
    });

    // Submit form tambah / masuk siswa
    document.getElementById('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('input-student-name').value.trim();
      const kelas = Number(document.getElementById('input-student-class').value);
      if (!nama) return;

      // Cek apakah siswa dengan nama & kelas sama sudah ada
      let existing = appState.data.students.find(
        (s) => s.nama.toLowerCase() === nama.toLowerCase() && s.kelas === kelas
      );

      if (!existing) {
        existing = {
          id: `siswa-${Date.now()}`,
          nama,
          kelas,
          bacaanSelesai: [],
          riwayatNumerasi: [],
          bintang: 0,
          terakhirAktif: getTodayISO()
        };
        appState.data.students.push(existing);
      }

      if (appState.profileMode === 'switch') {
        appState.data.activeStudentId = existing.id;
        appState.numKelas = existing.kelas;
      }

      saveStore();
      closeProfileModal();
      renderHeaderStudent();

      if (appState.currentView === 'guru') {
        renderGuruDashboard();
      } else {
        navigateTo(appState.currentView);
      }

      showToast(
        appState.profileMode === 'add'
          ? `Siswa ${existing.nama} (Kelas ${existing.kelas}) berhasil ditambahkan!`
          : `Halo ${existing.nama} (Kelas ${existing.kelas}), selamat belajar!`
      );
    });
  }

  /* ------------------------------------------------------------------------
   * INISIALISASI APLIKASI
   * ------------------------------------------------------------------------ */
  function init() {
    appState.data = loadStore();
    const active = getActiveStudent();
    if (active) {
      appState.numKelas = active.kelas;
    }
    if (appState.data.projectorMode) {
      applyProjectorMode(true);
    }
    bindEvents();
    renderHeaderStudent();
    renderBeranda();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
