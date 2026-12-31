// La Bàn Sĩ Quan Trẻ — Z181 (v14.1) · Giai đoạn 3: Liên kết chéo 2 chiều, Phát âm viết tắt, Sprint 60s, OPSEC Guard & Policy Sync
(function () {
  'use strict';

  function esc(s) {
    if (typeof escapeHtml === 'function') return escapeHtml(String(s == null ? '' : s));
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ==================== 1. SMART ACRONYM PRONUNCIATION (WEB SPEECH API) ====================
  const ACRONYM_MAP = {
    VSWR: 'V S W R',
    MTBF: 'M T B F',
    SCPI: 'S C P I',
    EOP: 'E O P',
    FMEA: 'F M E A',
    AOI: 'A O I',
    SMT: 'S M T',
    PCB: 'P C B',
    ESD: 'E S D',
    MSL: 'M S L',
    IPC: 'I P C',
    KCS: 'K C S',
    BOM: 'B O M',
    ECO: 'E C O',
    DPMO: 'D P M O',
    FPY: 'F P Y',
    EMI: 'E M I',
    EMC: 'E M C',
    VNA: 'V N A',
    SNR: 'S N R',
    FOM: 'F O M',
    BGA: 'B G A',
    QFN: 'Q F N',
    LDO: 'L D O',
    PWM: 'P W M',
    SPC: 'S P C',
    RPN: 'R P N',
    RF: 'R F',
    DC: 'D C',
    AC: 'A C',
    HV: 'H V',
    ROHS: 'R O H S',
    QA: 'Q A',
    QC: 'Q C',
    ICT: 'I C T',
    SPI: 'S P I',
    TVS: 'T V S',
    MOSFET: 'Moss-fet',
    PyVISA: 'Pie Visa',
    Cpk: 'C P K',
    CPK: 'C P K'
  };

  function prepareSpeechText(rawText) {
    let out = String(rawText || '');
    const found = [];
    Object.keys(ACRONYM_MAP).forEach(key => {
      const rx = new RegExp(`\\b${key}\\b`, 'g');
      if (rx.test(out)) {
        found.push(key);
        out = out.replace(rx, ACRONYM_MAP[key]);
      }
    });
    return { speechText: out, acronyms: found };
  }

  window.z181PrepareSpeechText = prepareSpeechText;

  // Upgrade speakCurrentFlashcard cleanly
  window.speakCurrentFlashcard = function () {
    if (!('speechSynthesis' in window)) {
      if (typeof showToast === 'function') showToast('Trình duyệt chưa hỗ trợ đọc phát âm ngoại tuyến');
      return;
    }
    const pool = typeof getFilteredFlashcards === 'function' ? getFilteredFlashcards() : [];
    if (!pool.length) return;
    const rawIdx = (typeof state !== 'undefined' && Number(state.fcIndex)) || 0;
    const idx = ((rawIdx % pool.length) + pool.length) % pool.length;
    const card = pool[idx];
    const rawTerm = (card && (card.term || card.en)) || document.getElementById('fcMainText')?.textContent || '';
    if (!rawTerm) return;
    const { speechText } = prepareSpeechText(rawTerm);
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(speechText);
      u.lang = 'en-US';
      u.rate = 0.88;
      window.speechSynthesis.speak(u);
    } catch (e) {
      if (typeof showToast === 'function') showToast('Không thể phát âm trên thiết bị này');
    }
  };

  function syncFlashcardPronounceHint() {
    const mainEl = document.getElementById('fcMainText');
    if (!mainEl) return;
    let hintEl = document.getElementById('v14FcAcronymHint');
    if (!hintEl) {
      hintEl = document.createElement('div');
      hintEl.id = 'v14FcAcronymHint';
      hintEl.className = 'mt-1.5 text-[11px] font-mono text-brass-700 dark:text-brass-300 hidden';
      mainEl.insertAdjacentElement('afterend', hintEl);
    }
    const pool = typeof getFilteredFlashcards === 'function' ? getFilteredFlashcards() : [];
    const rawIdx = (typeof state !== 'undefined' && Number(state.fcIndex)) || 0;
    const activeCard = pool.length ? pool[((rawIdx % pool.length) + pool.length) % pool.length] : null;
    const sourceTerm = (activeCard && (activeCard.term || activeCard.en)) || mainEl.textContent || '';
    const { acronyms } = prepareSpeechText(sourceTerm);
    if (acronyms.length) {
      const tips = acronyms.slice(0, 3).map(a => `${a} → ${ACRONYM_MAP[a].replace(/\s+/g, '-')}`).join(' · ');
      hintEl.textContent = 'Mẹo phát âm: ' + tips;
      hintEl.classList.remove('hidden');
    } else {
      hintEl.classList.add('hidden');
    }
  }

  // ==================== 2. 60-SECOND FLASHCARD SPRINT ON OVERVIEW ====================
  let _sprintCards = [];
  let _sprintPos = 0;
  let _sprintFlipped = false;
  let _sprintKnown = 0;
  let _sprintTimeLeft = 60;
  let _sprintTimer = null;
  let _sprintActive = false;

  function pickSprintCards() {
    const all = typeof getAllFlashcards === 'function' ? getAllFlashcards() : (typeof FLASHCARDS !== 'undefined' ? FLASHCARDS : []);
    if (!all.length) return [];
    const today = typeof getTodayKey === 'function' ? getTodayKey() : new Date().toISOString().slice(0, 10);
    const srs = (typeof state !== 'undefined' && state.fcSrs) || {};
    const known = (typeof state !== 'undefined' && state.fcKnown) || {};

    const due = all.filter(c => srs[c.id] && srs[c.id].nextDue && srs[c.id].nextDue <= today);
    const unknown = all.filter(c => !known[c.id] && !due.includes(c));
    const rest = all.filter(c => !due.includes(c) && !unknown.includes(c));
    const pool = due.concat(unknown, rest);
    return pool.slice(0, 5);
  }

  function stopSprintTimer() {
    if (_sprintTimer) { clearInterval(_sprintTimer); _sprintTimer = null; }
  }

  function renderSprintWidget() {
    const overview = document.getElementById('tab-overview');
    if (!overview) return;
    let box = document.getElementById('v14SprintWidget');
    if (!box) {
      box = document.createElement('div');
      box.id = 'v14SprintWidget';
      box.className = 'bg-white dark:bg-olive-900/60 rounded-2xl p-5 border border-stone-200 dark:border-olive-800 shadow-sm space-y-3';
      // Insert after 2nd child of overview (right below hero/habits)
      const targetRef = overview.children[2] || null;
      overview.insertBefore(box, targetRef);
    }

    if (!_sprintActive) {
      const preview = pickSprintCards();
      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="space-y-0.5">
            <h3 class="text-sm font-bold text-olive-900 dark:text-white">Ôn Nhanh 5 Thuật Ngữ Z181 Trong 60 Giây</h3>
            <p class="text-xs text-stone-500 dark:text-olive-300">Ưu tiên thẻ đến hạn SRS & thẻ chưa thuộc (${preview.length} thẻ sẵn sàng · hỗ trợ phát âm chuẩn từ viết tắt).</p>
          </div>
          <button type="button" id="v14StartSprintBtn" class="px-3.5 py-2 rounded-xl bg-olive-800 hover:bg-olive-700 text-white text-xs font-bold shadow-sm transition-colors">Bắt đầu 60s</button>
        </div>
      `;
      document.getElementById('v14StartSprintBtn')?.addEventListener('click', () => {
        _sprintCards = pickSprintCards();
        if (!_sprintCards.length) return;
        _sprintPos = 0;
        _sprintFlipped = false;
        _sprintKnown = 0;
        _sprintTimeLeft = 60;
        _sprintActive = true;
        stopSprintTimer();
        _sprintTimer = setInterval(() => {
          _sprintTimeLeft--;
          const tEl = document.getElementById('v14SprintTimer');
          if (tEl) tEl.textContent = _sprintTimeLeft + 's';
          if (_sprintTimeLeft <= 0) {
            stopSprintTimer();
            _sprintPos = _sprintCards.length;
            renderSprintWidget();
          }
        }, 1000);
        renderSprintWidget();
      });
      return;
    }

    if (_sprintPos >= _sprintCards.length) {
      stopSprintTimer();
      const used = 60 - Math.max(0, _sprintTimeLeft);
      box.innerHTML = `
        <div class="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-700 flex flex-wrap items-center justify-between gap-3">
          <div class="space-y-0.5">
            <div class="font-bold text-sm text-emerald-900 dark:text-emerald-100">Hoàn thành Sprint: ${_sprintKnown}/${_sprintCards.length} thẻ nhớ vững (${used}s)</div>
            <div class="text-xs text-emerald-800 dark:text-emerald-200">Tiến độ SRS đã được lưu tự động vào bộ Flashcard chính.</div>
          </div>
          <button type="button" id="v14SprintDoneBtn" class="px-3 py-1.5 rounded-xl bg-olive-800 hover:bg-olive-700 text-white text-xs font-bold">Đóng</button>
        </div>
      `;
      document.getElementById('v14SprintDoneBtn')?.addEventListener('click', () => {
        _sprintActive = false;
        renderSprintWidget();
      });
      return;
    }

    const card = _sprintCards[_sprintPos];
    const cardTerm = card.term || card.en || '';
    const cardMeaning = card.meaning || card.vi || '';
    const { acronyms } = prepareSpeechText(cardTerm);
    const acroTip = acronyms.length ? `<div class="text-[11px] font-mono text-brass-700 dark:text-brass-300 mt-1">Đọc: ${esc(acronyms.map(a => ACRONYM_MAP[a].replace(/\s+/g, '-')).join(' · '))}</div>` : '';

    box.innerHTML = `
      <div class="flex items-center justify-between text-xs">
        <span class="font-bold text-olive-900 dark:text-white">Sprint 60s · Thẻ ${_sprintPos + 1}/${_sprintCards.length} (${esc(card.cat || 'Z181')})</span>
        <div class="flex items-center gap-2">
          <span id="v14SprintTimer" class="px-2 py-0.5 rounded-full bg-brass-500/20 text-brass-800 dark:text-brass-200 font-bold">${_sprintTimeLeft}s</span>
          <button type="button" id="v14SprintSpeakBtn" class="px-2 py-0.5 rounded-lg bg-olive-100 dark:bg-olive-800 text-olive-900 dark:text-olive-100 font-semibold">Nghe</button>
          <button type="button" id="v14SprintCancelBtn" class="text-stone-400 hover:text-stone-700 dark:hover:text-white font-bold px-1">×</button>
        </div>
      </div>
      <div id="v14SprintCardFace" class="p-4 rounded-xl bg-olive-50 dark:bg-olive-950/60 border border-olive-200 dark:border-olive-700 cursor-pointer text-center space-y-1.5">
        <div class="font-bold text-base text-olive-900 dark:text-white">${esc(cardTerm)}</div>
        ${acroTip}
        ${_sprintFlipped
          ? `<div class="pt-2 border-t border-olive-200 dark:border-olive-700 text-sm font-semibold text-emerald-700 dark:text-emerald-300">${esc(cardMeaning)}</div><div class="text-xs text-stone-600 dark:text-olive-200">${esc(card.ctx || '')}</div>`
          : `<div class="text-xs text-stone-500 dark:text-olive-300 pt-1">Chạm vào thẻ để lật xem nghĩa tiếng Việt</div>`
        }
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" id="v14SprintAgainBtn" class="py-2 rounded-xl border border-amber-400 bg-amber-50 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 text-xs font-bold">Chưa nhớ (Ôn lại)</button>
        <button type="button" id="v14SprintGoodBtn" class="py-2 rounded-xl bg-olive-800 hover:bg-olive-700 text-white text-xs font-bold">Đã nhớ vững ✓</button>
      </div>
    `;

    document.getElementById('v14SprintCardFace')?.addEventListener('click', () => {
      _sprintFlipped = !_sprintFlipped;
      renderSprintWidget();
    });
    document.getElementById('v14SprintSpeakBtn')?.addEventListener('click', () => {
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(prepareSpeechText(cardTerm).speechText);
          u.lang = 'en-US';
          u.rate = 0.88;
          window.speechSynthesis.speak(u);
        } catch (e) {}
      }
    });
    document.getElementById('v14SprintCancelBtn')?.addEventListener('click', () => {
      stopSprintTimer();
      _sprintActive = false;
      renderSprintWidget();
    });

    const gradeCard = (remembered) => {
      if (typeof state !== 'undefined') {
        if (!state.fcKnown) state.fcKnown = {};
        if (!state.fcSrs) state.fcSrs = {};
        const today = typeof getTodayKey === 'function' ? getTodayKey() : new Date().toISOString().slice(0, 10);
        const addDays = (d) => typeof addDaysToKey === 'function' ? addDaysToKey(today, d) : today;
        const isNew = !state.fcSrs[card.id];
        const prev = state.fcSrs[card.id] || { box: 0, nextDue: today };
        const curBox = Number(prev.box) || 0;
        const intervals = (typeof SRS_INTERVALS !== 'undefined' && Array.isArray(SRS_INTERVALS)) ? SRS_INTERVALS : [0, 1, 3, 7, 14, 30];
        const rating = remembered ? 'good' : 'again';
        const nextBox = typeof srsNextBox === 'function'
          ? srsNextBox(curBox, rating)
          : (remembered ? Math.min(intervals.length - 1, curBox + 1) : 0);
        if (remembered) {
          _sprintKnown++;
          state.fcKnown[card.id] = nextBox >= 3;
        } else {
          state.fcKnown[card.id] = false;
        }
        if (isNew) {
          const log = state.fcNewLog && state.fcNewLog.date === today ? state.fcNewLog : { date: today, count: 0 };
          state.fcNewLog = { date: today, count: (Number(log.count) || 0) + 1 };
        }
        const deltaDays = intervals[nextBox] || 0;
        state.fcSrs[card.id] = { box: nextBox, nextDue: addDays(deltaDays) };
        if (typeof saveState === 'function') saveState();
        if (typeof renderFlashcard === 'function') renderFlashcard();
        if (typeof renderAnnualPortfolio === 'function') renderAnnualPortfolio();
      }
      _sprintPos++;
      _sprintFlipped = false;
      renderSprintWidget();
    };

    document.getElementById('v14SprintAgainBtn')?.addEventListener('click', () => gradeCard(false));
    document.getElementById('v14SprintGoodBtn')?.addEventListener('click', () => gradeCard(true));
  }

  // ==================== 3. 2-WAY CROSS-LINKS (MICRO-LIBRARY <-> TOOLS <-> FLASHCARDS + PYVISA) ====================
  const PYVISA_TEMPLATE = `# Mẫu khung tự động hóa bàn đo Z181 (PyVISA / SCPI — chạy ngoại tuyến)
import pyvisa, csv, time
from datetime import datetime

rm = pyvisa.ResourceManager()
inst = rm.open_resource('TCPIP0::192.168.1.50::INSTR')  # Hoặc USB0::...
inst.timeout = 5000
print("Thiết bị:", inst.query("*IDN?").strip())

rows = []
for step in range(1, 6):
    val = float(inst.query("MEAS:VOLT:DC?").strip())
    status = "PASS" if 4.90 <= val <= 5.10 else "FAIL"
    rows.append([datetime.now().isoformat(timespec='seconds'), step, val, status])
    time.sleep(0.5)

with open("bien_ban_do_kcs.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["Timestamp", "Step", "Voltage_V", "Result"])
    w.writerows(rows)
inst.close()`;

  function findRelatedFlashcardsForArticle(art) {
    const all = typeof getAllFlashcards === 'function' ? getAllFlashcards() : (typeof FLASHCARDS !== 'undefined' ? FLASHCARDS : []);
    if (!all.length || !art) return [];
    const hay = ((art.title || '') + ' ' + (art.tag || '') + ' ' + (art.summary || '')).toLowerCase();
    const scored = all.map((fc, idx) => {
      let s = 0;
      const cat = (fc.cat || '').toLowerCase();
      const term = (fc.term || '').toLowerCase();
      if (art.tag && cat.includes(art.tag.toLowerCase().slice(0, 6))) s += 4;
      const kws = term.split(/[\s\/\(\)-]+/).filter(w => w.length >= 3);
      kws.forEach(w => { if (hay.includes(w)) s += 5; });
      if (/smt|reflow|hàn|ipc/.test(hay) && /smt|ipc/.test(cat)) s += 3;
      if (/esd|kcs|spc|fmea|cpk/.test(hay) && /qa|qc|esd/.test(cat)) s += 3;
      if (/eop|quang|áp điện/.test(hay) && /quang/.test(cat)) s += 4;
      if (/rf|vna|nguồn|emi|emc|cao áp/.test(hay) && /rf|nguồn/.test(cat)) s += 4;
      if (/pyvisa|scpi|tự động/.test(hay) && /tự động/.test(cat)) s += 5;
      return { fc, idx, s };
    }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
    return scored.slice(0, 3);
  }

  function enhanceMicroLibraryCrossLinks() {
    const grid = document.getElementById('microLibraryGrid');
    if (!grid || typeof MICRO_LIBRARY === 'undefined') return;

    const extraToolMap = {
      ml5: { target: 'tool-kcs', label: 'Mở Checklist KCS & Môi trường' },
      ml10: { target: 'tool-kcs', label: 'Mở Checklist Thử nghiệm Môi trường' },
      ml11: { target: 'tool-kcs', label: 'Mở Checklist Nghiệm thu KCS' },
      ml14: { target: 'tool-ipc', label: 'Mở Máy tính Cách điện IPC-2221B' },
      ml18: { target: 'tool-kcs', label: 'Mở Checklist Thử nghiệm MIL-STD' }
    };

    const detailsList = grid.querySelectorAll('details[data-micro-detail]');
    detailsList.forEach(det => {
      const mid = det.getAttribute('data-micro-detail');
      const art = MICRO_LIBRARY.find(m => m.id === mid);
      if (!art) return;

      // 1. Add missing KCS/IPC tool button if not already injected by v13
      const alreadyHasSameTool = extraToolMap[mid] && det.querySelector(`.v13-cross-link[data-tool-target="${extraToolMap[mid].target}"]`);
      if (extraToolMap[mid] && !alreadyHasSameTool && !det.querySelector('.v14-extra-tool-btn')) {
        const info = extraToolMap[mid];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'v14-extra-tool-btn mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-olive-100 dark:bg-olive-800 text-olive-900 dark:text-olive-100 text-[11px] font-bold hover:bg-olive-200 dark:hover:bg-olive-700 transition-colors';
        btn.textContent = info.label + ' →';
        btn.addEventListener('click', () => {
          if (typeof window.focusV14FieldTool === 'function') window.focusV14FieldTool(info.target, true);
        });
        det.appendChild(btn);
      }

      // 2. Add PyVISA copy-ready template on ml16
      if (mid === 'ml16' && !det.querySelector('.v14-pyvisa-box')) {
        const pyBox = document.createElement('div');
        pyBox.className = 'v14-pyvisa-box mt-2.5 p-3 rounded-xl bg-stone-50 dark:bg-olive-950 border border-stone-200 dark:border-olive-700 space-y-2';
        pyBox.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-bold text-olive-900 dark:text-brass-200">Khung Script Python PyVISA/SCPI mẫu (dùng ngay)</span>
            <button type="button" class="v14-copy-pyvisa px-2.5 py-1 rounded-lg bg-olive-800 hover:bg-olive-700 text-white text-[11px] font-bold">Copy Code</button>
          </div>
          <pre class="text-[11px] font-mono overflow-x-auto p-2 rounded-lg bg-white dark:bg-olive-900 text-stone-700 dark:text-olive-100 leading-relaxed">${esc(PYVISA_TEMPLATE)}</pre>
        `;
        pyBox.querySelector('.v14-copy-pyvisa')?.addEventListener('click', () => {
          if (typeof copyTextSafe === 'function') {
            copyTextSafe(PYVISA_TEMPLATE);
          } else if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(PYVISA_TEMPLATE).then(() => {
              if (typeof showToast === 'function') showToast('Đã sao chép khung script PyVISA/SCPI!');
            }).catch(() => {
              if (typeof showToast === 'function') showToast('Không thể sao chép tự động trên trình duyệt này');
            });
          }
        });
        det.appendChild(pyBox);
      }

      // 3. Add 3 clickable related Flashcards at bottom of article
      if (!det.querySelector('.v14-rel-fc')) {
        const rels = findRelatedFlashcardsForArticle(art);
        if (rels.length) {
          const wrap = document.createElement('div');
          wrap.className = 'v14-rel-fc mt-2.5 pt-2 border-t border-stone-200 dark:border-olive-800 flex flex-wrap items-center gap-1.5';
          wrap.innerHTML = `<span class="text-[11px] font-semibold text-stone-500 dark:text-olive-300">Flashcard liên quan:</span>` +
            rels.map(r => `<button type="button" data-v14-fc-jump="${r.idx}" class="px-2 py-0.5 rounded-lg bg-brass-500/15 hover:bg-brass-500/25 border border-brass-500/40 text-brass-800 dark:text-brass-200 text-[11px] font-semibold transition-colors">${esc(r.fc.term)}</button>`).join('');
          wrap.querySelectorAll('[data-v14-fc-jump]').forEach(btn => {
            btn.addEventListener('click', () => {
              const idx = Number(btn.dataset.v14FcJump);
              if (typeof state !== 'undefined') {
                state.fcCatFilter = 'all';
                state.fcOnlyUnknown = false;
                state.fcIndex = idx;
                state.fcFlipped = false;
                if (typeof saveState === 'function') saveState();
              }
              if (typeof switchTab === 'function') switchTab('work');
              if (typeof switchWorkSubTab === 'function') switchWorkSubTab('flashcards');
              if (typeof renderFlashcard === 'function') renderFlashcard();
              setTimeout(syncFlashcardPronounceHint, 50);
            });
          });
          det.appendChild(wrap);
        }
      }
    });
  }

  // ==================== 4. LOCAL OPSEC GUARD (100% OFFLINE REGEX) ====================
  const OPSEC_PATTERNS = [
    { rx: /(?:^|[\s,.;:!?()\[\]"'\/\-])(tuyệt\s*mật|tối\s*mật|tài\s*liệu\s*mật|bí\s*mật\s*quân\s*sự|mật\s*danh)(?=$|[\s,.;:!?()\[\]"'\/\-])/i, hint: 'từ khóa phân loại mật' },
    { rx: /(?:^|[\s,.;:!?()\[\]"'\/\-])(số\s*hiệu\s*khí\s*tài|mã\s*khí\s*tài|số\s*lô\s*sản\s*xuất|lô\s*sx\s*[:#-]?\s*\w+)(?=$|[\s,.;:!?()\[\]"'\/\-])/i, hint: 'số hiệu khí tài / số lô sản xuất' },
    { rx: /\b\d{1,2}\.\d{4,}\s*[,;\s]+\s*10\d\.\d{4,}\b/, hint: 'tọa độ GPS chi tiết' },
    { rx: /(?:^|[\s,.;:!?()\[\]"'\/\-])(tọa\s*độ\s*trận\s*địa|tần\s*số\s*mã\s*hóa|khóa\s*mật\s*mã)(?=$|[\s,.;:!?()\[\]"'\/\-])/i, hint: 'thông số tác chiến / mật mã' }
  ];

  function checkOpsecText(text) {
    const val = String(text || '');
    if (val.length < 4) return null;
    for (const p of OPSEC_PATTERNS) {
      if (p.rx.test(val)) return p.hint;
    }
    return null;
  }

  window.z181CheckOpsecText = checkOpsecText;

  function initOpsecGuard() {
    const selector = 'textarea, #tab-work input[type="text"], #tab-career input[type="text"], #tab-overview input[type="text"], #tab-saving input[type="text"], #tab-life input[type="text"], #tab-invest input[type="text"], #quickAddModal input[type="text"]';
    const skipIds = new Set(['smdCodeInput', 'smdPkgSearch', 'smtFaultSearch', 'globalSearchInput', 'backupExportPass', 'backupDecryptPass']);
    document.querySelectorAll(selector).forEach(el => {
      if (el.dataset.v14Opsec === '1' || skipIds.has(el.id)) return;
      el.dataset.v14Opsec = '1';
      el.addEventListener('input', () => {
        const hit = checkOpsecText(el.value);
        let warn = el.nextElementSibling && el.nextElementSibling.classList.contains('v14-opsec-warn') ? el.nextElementSibling : null;
        if (hit) {
          if (!warn) {
            warn = document.createElement('div');
            warn.className = 'v14-opsec-warn mt-1 px-2.5 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-500/20 border border-amber-400 text-[11px] font-semibold text-amber-900 dark:text-amber-200';
            el.insertAdjacentElement('afterend', warn);
          }
          warn.textContent = `Cảnh báo OPSEC: Phát hiện ${hit}. Không nhập thông tin thuộc danh mục bí mật hoặc số lô khí tài lên thiết bị cá nhân.`;
        } else if (warn) {
          warn.remove();
        }
      });
    });
  }

  // ==================== 5. LIVE POLICY VERSION SYNC BADGE ====================
  function formatPolicySummary() {
    const p = (typeof state !== 'undefined' && state.policy) || {
      baseSalaryUnit: 2530000, bhxhRate: 8, pitSelf: 15500000, pitDep: 6200000, pitMode: '5tier'
    };
    const baseTr = (Number(p.baseSalaryUnit || 2530000) / 1e6).toFixed(2).replace('.', ',');
    const selfTr = (Number(p.pitSelf || 15500000) / 1e6).toFixed(1).replace('.', ',');
    const depTr = (Number(p.pitDep || 6200000) / 1e6).toFixed(1).replace('.', ',');
    const tier = p.pitMode === '7tier' ? '7 bậc' : '5 bậc';
    return `Hiệu lực: Lương cơ sở ${baseTr} tr · GTGC ${selfTr}/${depTr} tr · Thuế TNCN ${tier} · TT 56 & 98/2025`;
  }

  function renderPolicySyncBadges() {
    const targets = [
      { containerId: 'tab-life', badgeId: 'v14PolicyBadgeLife' },
      { containerId: 'saving-sub-salary', badgeId: 'v14PolicyBadgeSalary' }
    ];
    const summary = formatPolicySummary();
    targets.forEach(t => {
      const host = document.getElementById(t.containerId);
      if (!host) return;
      let el = document.getElementById(t.badgeId);
      if (!el) {
        el = document.createElement('div');
        el.id = t.badgeId;
        el.className = 'mb-4 px-3.5 py-2.5 rounded-xl bg-olive-50 dark:bg-olive-800/50 border border-olive-200 dark:border-olive-700 flex flex-wrap items-center justify-between gap-2 text-xs';
        host.insertBefore(el, host.firstChild);
      }
      el.innerHTML = `
        <span class="font-semibold text-olive-900 dark:text-olive-100">${esc(summary)}</span>
        <button type="button" class="v14-jump-policy px-2.5 py-1 rounded-lg bg-olive-800 hover:bg-olive-700 text-white text-[11px] font-bold shrink-0">Chỉnh hệ số</button>
      `;
      el.querySelector('.v14-jump-policy')?.addEventListener('click', () => {
        const profileBtn = document.getElementById('openProfileBtn');
        if (profileBtn) profileBtn.click();
        else if (typeof openModal === 'function') openModal('profileModal');
        setTimeout(() => {
          const inp = document.getElementById('polBaseUnit');
          if (inp) {
            inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
            inp.focus();
          }
        }, 90);
      });
    });
  }

  // ==================== BOOT PHASE 3 ====================
  function renderPhase3All() {
    renderSprintWidget();
    enhanceMicroLibraryCrossLinks();
    syncFlashcardPronounceHint();
    renderPolicySyncBadges();
    initOpsecGuard();
  }

  window.renderPhase3All = renderPhase3All;

  // Re-inject Phase 3 cross-links after every Micro-Library render (quiz/read/filter)
  if (typeof window.renderMicroLibraryV11 === 'function') {
    const _origRenderMicroV14P3 = window.renderMicroLibraryV11;
    window.renderMicroLibraryV11 = function () {
      _origRenderMicroV14P3();
      enhanceMicroLibraryCrossLinks();
    };
  }
  // Re-sync acronym pronunciation hint after every Flashcard render (filter/SRS/flip/nav)
  if (typeof window.renderFlashcard === 'function') {
    const _origRenderFcV14P3 = window.renderFlashcard;
    window.renderFlashcard = function () {
      _origRenderFcV14P3();
      syncFlashcardPronounceHint();
    };
  }

  function bootPhase3() {
    renderPhase3All();
    // Re-sync policy badge whenever policy inputs change
    ['polBaseUnit', 'polBhxhRate', 'polPitSelf', 'polPitDep', 'polPitMode'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => setTimeout(renderPolicySyncBadges, 40));
      document.getElementById(id)?.addEventListener('change', () => setTimeout(renderPolicySyncBadges, 40));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPhase3);
  } else {
    bootPhase3();
  }
})();
