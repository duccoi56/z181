// La Bàn Sĩ Quan Trẻ — Z181 (lõi từ v10, cập nhật v13.5) · Application Engine & UI Controllers
let state = loadState();
    let radarChartInstance = null;
    let budgetChartInstance = null;
    let investChartInstance = null;
    // [DEFENSE_QA moved to modular js/content_*.js in v11]

    let netWorthChartInstance = null;
    let toastTimer = null;
    let pendingConfirmAction = null;

    function getTodayKey() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function getCurrentMonthKey() {
      return getTodayKey().slice(0, 7);
    }

    function getPrevMonthKey(ym) {
      const [y, m] = (ym || getCurrentMonthKey()).split('-').map(Number);
      const d = new Date(y, (m || 1) - 2, 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    }

    function addDaysToKey(baseKey, days) {
      const [y, m, d] = baseKey.split('-').map(Number);
      const dt = new Date(y, m - 1, d + days);
      return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    }

    function ensureDailyHabitReset() {
      const today = getTodayKey();
      if (state.lastHabitDate && state.lastHabitDate !== today) {
        state.habits.forEach(h => { h.done = false; });
      }
      state.lastHabitDate = today;
    }

    function applyPrivacyMode() {
      document.body.classList.toggle('privacy-mode', !!state.privacyMode);
      const btn = document.getElementById('privacyModeBtn');
      if (btn) {
        btn.innerHTML = state.privacyMode
          ? '<i data-lucide="eye-off" class="w-4 h-4 text-brass-300"></i>'
          : '<i data-lucide="eye" class="w-4 h-4"></i>';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    }

    function deepClone(obj) {
      if (typeof structuredClone === 'function') {
        try { return structuredClone(obj); } catch (e) {}
      }
      return JSON.parse(JSON.stringify(obj));
    }

    function parseNum(val, fallback) {
      if (val === '' || val === null || val === undefined) return fallback;
      const n = Number(val);
      return Number.isFinite(n) ? n : fallback;
    }

    // v13.5: thời gian chạy nhập dạng phút:giây ("14:30") hoặc phút thập phân ("14,5") → trả về phút thập phân
    function parseRunMinutes(val, fallback) {
      const t = String(val ?? '').trim().replace(',', '.');
      if (!t) return fallback;
      const m = t.match(/^(\d{1,2})\s*[:'’]\s*(\d{1,2})$/);
      if (m) return Number(m[1]) + Math.min(59, Number(m[2])) / 60;
      const n = Number(t);
      return Number.isFinite(n) && n > 0 ? n : fallback;
    }
    function fmtMinSec(minutes) {
      const total = Math.round((Number(minutes) || 0) * 60);
      return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
    }

    function setInputIfNotFocused(elOrId, val) {
      const el = typeof elOrId === 'string' ? document.getElementById(elOrId) : elOrId;
      if (el && document.activeElement !== el) el.value = val;
    }

    function isInnoAccepted(item) {
      return !!item && (item.status === '5. Nghiệm thu Hội đồng' || item.status === 'Đã nghiệm thu');
    }

    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    // v13.5: làm sạch dữ liệu nhập từ tệp JSON/bản cũ (ép kiểu số, ngày đúng định dạng, id an toàn)
    function sanitizeStateArrays(p) {
      const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}(-\d{2})?$/.test(v);
      const num = v => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
      const sid = v => String(v ?? '').replace(/[^\w-]/g, '').slice(0, 64) || ('id_' + Math.random().toString(36).slice(2, 9));
      const arr = k => (Array.isArray(p[k]) ? p[k].filter(x => x && typeof x === 'object') : undefined);
      ['expenses', 'deposits', 'dcaLogs', 'fitnessLogs', 'evidences', 'innovations', 'bigGoals', 'investJournal', 'weeklyReviews', 'habits', 'customFlashcards', 'calcHistory'].forEach(k => {
        p[k] = arr(k);
      });
      if (p.fcNewLog && typeof p.fcNewLog === 'object' && !Array.isArray(p.fcNewLog)) {
        p.fcNewLog = { date: isDate(p.fcNewLog.date) ? p.fcNewLog.date : '', count: Math.max(0, Math.floor(num(p.fcNewLog.count))) };
      } else {
        p.fcNewLog = undefined;
      }
      (p.expenses || []).forEach(e => { e.id = sid(e.id); e.amount = num(e.amount); if (!isDate(e.date)) e.date = getTodayKey(); });
      (p.deposits || []).forEach(d => { d.id = sid(d.id); d.amount = num(d.amount); d.rate = num(d.rate); if (!isDate(d.maturity)) d.maturity = ''; });
      (p.dcaLogs || []).forEach(l => { l.id = sid(l.id); l.qty = num(l.qty); l.costTr = num(l.costTr); if (!isDate(l.date)) l.date = getTodayKey(); });
      (p.fitnessLogs || []).forEach(l => { ['r100', 'r3000', 'pull', 'swim'].forEach(f => { l[f] = num(l[f]); }); if (!isDate(l.date)) l.date = getTodayKey(); l.overall = String(l.overall || ''); });
      ['evidences', 'innovations', 'bigGoals', 'investJournal', 'weeklyReviews', 'habits', 'customFlashcards'].forEach(k => (p[k] || []).forEach(x => { x.id = sid(x.id); }));
      (p.bigGoals || []).forEach(g => { g.targetTr = num(g.targetTr); g.savedTr = num(g.savedTr); g.months = num(g.months); });
      if (Array.isArray(p.netWorthHistory)) p.netWorthHistory = p.netWorthHistory.filter(x => x && typeof x === 'object').map(x => ({ label: String(x.label || '').slice(0, 40), assets: num(x.assets), debt: num(x.debt) }));
      return p;
    }

    function normalizeState(parsed, isMigration) {
      if (!parsed || typeof parsed !== 'object') return deepClone(DEFAULT_STATE);
      parsed = sanitizeStateArrays({ ...parsed });
      const base = deepClone(DEFAULT_STATE);
      const pol = { ...base.policy, ...(parsed.policy || {}) };
      const needRev3 = (Number(parsed.dataRev) || 0) < 3;
      if (isMigration || needRev3) {
        if (Number(pol.pitSelf) === 11000000) pol.pitSelf = PIT_SELF_DEFAULT;
        if (Number(pol.pitDep) === 4400000) pol.pitDep = PIT_DEP_DEFAULT;
      }
      const migBudget = { ...base.budget, ...(parsed.budget || {}) };
      if (needRev3) {
        // v13.5: biểu 7 bậc từng là mặc định sai → chuyển sang 5 bậc theo Luật 109/2025/QH15
        if (pol.pitMode !== '5tier') pol.pitMode = '5tier';
        // Lương cơ sở cũ (2,34 tr) → 2,53 tr (NĐ 161/2026), chỉ tự tính lại lương nếu đang là giá trị tự tính
        const oldUnit = Number(pol.baseSalaryUnit) || 0;
        if (oldUnit && oldUnit < BASE_SALARY_UNIT_DEFAULT && [2340000, 1800000, 1490000].includes(oldUnit)) {
          const coeff = Number(migBudget.rankCoeff) || 0;
          if (coeff && Math.abs((Number(migBudget.baseSalary) || 0) - Math.round(coeff * oldUnit)) < 1000) {
            migBudget.baseSalary = Math.round(coeff * BASE_SALARY_UNIT_DEFAULT);
          }
          pol.baseSalaryUnit = BASE_SALARY_UNIT_DEFAULT;
        }
      }
      return {
        ...base,
        ...parsed,
        radarScores: { ...base.radarScores, ...(parsed.radarScores || {}) },
        budget: migBudget,
        invest: { ...base.invest, ...(parsed.invest || {}) },
        careerChecklist: { ...base.careerChecklist, ...(parsed.careerChecklist || {}) },
        policy: pol,
        tplDrafts: (parsed.tplDrafts && typeof parsed.tplDrafts === 'object') ? parsed.tplDrafts : {},
        microQuizAns: (parsed.microQuizAns && typeof parsed.microQuizAns === 'object') ? parsed.microQuizAns : {},
        investJournal: Array.isArray(parsed.investJournal) ? parsed.investJournal : [],
        calcHistory: Array.isArray(parsed.calcHistory) ? parsed.calcHistory : [],
        lifeChecks: (parsed.lifeChecks && typeof parsed.lifeChecks === 'object') ? parsed.lifeChecks : {},
        workScenarioAnswers: (parsed.workScenarioAnswers && typeof parsed.workScenarioAnswers === 'object') ? parsed.workScenarioAnswers : {},
        habitHistory: (parsed.habitHistory && typeof parsed.habitHistory === 'object') ? parsed.habitHistory : {},
        fcKnown: (parsed.fcKnown && typeof parsed.fcKnown === 'object') ? parsed.fcKnown : {},
        fcSrs: (parsed.fcSrs && typeof parsed.fcSrs === 'object') ? parsed.fcSrs : {},
        fitnessLogs: Array.isArray(parsed.fitnessLogs) ? parsed.fitnessLogs : [],
        bhytChecks: (parsed.bhytChecks && typeof parsed.bhytChecks === 'object') ? parsed.bhytChecks : {},
        noxhChecks: (parsed.noxhChecks && typeof parsed.noxhChecks === 'object') ? parsed.noxhChecks : {},
        microRead: (parsed.microRead && typeof parsed.microRead === 'object') ? parsed.microRead : {},
        kcsChecks: (parsed.kcsChecks && typeof parsed.kcsChecks === 'object') ? parsed.kcsChecks : {},
        gradChecks: (parsed.gradChecks && typeof parsed.gradChecks === 'object') ? parsed.gradChecks : {},
        elderChecks: (parsed.elderChecks && typeof parsed.elderChecks === 'object') ? parsed.elderChecks : {},
        rbShockDelta: parseNum(parsed.rbShockDelta, 3),
        lifeStage: parsed.lifeStage || 'prep',
        innoRubric: { ...base.innoRubric, ...(parsed.innoRubric || {}) },
        microFilter: parsed.microFilter || 'all',
        defenseFilter: parsed.defenseFilter || 'all',
        dualIncome: { ...base.dualIncome, ...(parsed.dualIncome || {}) },
        familyPlan: { ...base.familyPlan, ...(parsed.familyPlan || {}) },
        deposits: Array.isArray(parsed.deposits) ? parsed.deposits : [],
        dcaLogs: Array.isArray(parsed.dcaLogs) ? parsed.dcaLogs : [],
        evidences: Array.isArray(parsed.evidences) ? parsed.evidences : [],
        privacyMode: !!parsed.privacyMode,
        lastHabitDate: parsed.lastHabitDate || '',
        selectedExpenseMonth: (typeof parsed.selectedExpenseMonth === 'string' && /^\d{4}-\d{2}$/.test(parsed.selectedExpenseMonth)) ? parsed.selectedExpenseMonth : '',
        scamChecks: (parsed.scamChecks && typeof parsed.scamChecks === 'object') ? parsed.scamChecks : {},
        customFlashcards: Array.isArray(parsed.customFlashcards) ? parsed.customFlashcards : [],
        rentBuy: { ...base.rentBuy, ...(parsed.rentBuy || {}) },
        holdings: { ...base.holdings, ...(parsed.holdings || {}) },
        quarterChecks: (parsed.quarterChecks && typeof parsed.quarterChecks === 'object') ? parsed.quarterChecks : {},
        learningChecks: (parsed.learningChecks && typeof parsed.learningChecks === 'object') ? parsed.learningChecks : {},
        premaritalChecks: (parsed.premaritalChecks && typeof parsed.premaritalChecks === 'object') ? parsed.premaritalChecks : {},
        burnoutChecks: (parsed.burnoutChecks && typeof parsed.burnoutChecks === 'object') ? parsed.burnoutChecks : {},
        roiCalc: { ...base.roiCalc, ...(parsed.roiCalc || {}) },
        lumpSum: { ...base.lumpSum, ...(parsed.lumpSum || {}) },
        profile: { ...base.profile, ...(parsed.profile || {}) },
        weeklyReviews: Array.isArray(parsed.weeklyReviews) ? parsed.weeklyReviews : [],
        // v13.5: danh sách rỗng là lựa chọn của người dùng → không nạp lại dữ liệu mẫu
        netWorthHistory: Array.isArray(parsed.netWorthHistory) ? parsed.netWorthHistory : [],
        habits: Array.isArray(parsed.habits) ? parsed.habits : deepClone(DEFAULT_STATE.habits),
        innovations: Array.isArray(parsed.innovations) ? parsed.innovations : [],
        expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
        bigGoals: Array.isArray(parsed.bigGoals) ? parsed.bigGoals : [],
        dataRev: 3,
        demoDismissed: !!parsed.demoDismissed
      };
    }

    function loadState() {
      try {
        const hasCurrent = !!localStorage.getItem(STORAGE_KEY);
        const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('z181_officer_compass_v11') || localStorage.getItem('z181_officer_compass_v10') || localStorage.getItem('z181_officer_compass_v9') || localStorage.getItem('z181_officer_compass_v8') || localStorage.getItem('z181_officer_compass_v7') || localStorage.getItem('z181_officer_compass_v6') || localStorage.getItem('z181_officer_compass_v5') || localStorage.getItem('z181_officer_compass_v4') || localStorage.getItem('z181_officer_compass_v3') || localStorage.getItem('z181_officer_compass_v2') || localStorage.getItem('z181_officer_compass_v1');
        if (!raw) return deepClone(DEFAULT_STATE);
        const loaded = normalizeState(JSON.parse(raw), !hasCurrent);
        loaded.selectedExpenseMonth = '';
        return loaded;
      } catch (e) {
        return deepClone(DEFAULT_STATE);
      }
    }

    let _storageWarned = false;
    let _saveDebounceTimer = null;
    let _savePillTimer = null;
    function flashSaveStatusPill() {
      const pill = document.getElementById('saveStatusPill');
      if (!pill) return;
      pill.textContent = 'Đã lưu';
      pill.classList.add('is-visible');
      clearTimeout(_savePillTimer);
      _savePillTimer = setTimeout(() => pill.classList.remove('is-visible'), 1600);
    }
    function saveStateImmediate() {
      if (_saveDebounceTimer) { clearTimeout(_saveDebounceTimer); _saveDebounceTimer = null; }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        flashSaveStatusPill();
      } catch (e) {
        if (!_storageWarned) {
          _storageWarned = true;
          showToast('Cảnh báo: Không thể lưu vào bộ nhớ (chế độ Ẩn danh hoặc bộ nhớ đầy)');
        }
      }
    }
    function markOtherTabsDirty() {
      if (typeof _v14DirtyTabs === 'undefined') return;
      const cur = (state && state.activeTab) || 'overview';
      Object.keys(_v14DirtyTabs).forEach(k => { if (k !== cur) _v14DirtyTabs[k] = true; });
    }
    function saveState() {
      markOtherTabsDirty();
      if (_saveDebounceTimer) clearTimeout(_saveDebounceTimer);
      _saveDebounceTimer = setTimeout(saveStateImmediate, 220);
    }
    window.addEventListener('pagehide', saveStateImmediate);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') saveStateImmediate();
    });

    function showToast(msg) {
      const el = document.getElementById('toast');
      const txt = document.getElementById('toastMsg');
      if (!el || !txt) return;
      txt.textContent = msg;
      el.classList.remove('hidden');
      el.classList.add('flex');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.add('hidden');
        el.classList.remove('flex');
      }, 2500);
    }

    function openModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove('hidden');
      el.classList.add('flex');
    }

    function closeModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.add('hidden');
      el.classList.remove('flex');
      if (id === 'backupModal') {
        _pendingEncryptedEnvelope = null;
        const ep = document.getElementById('backupExportPass');
        const dp = document.getElementById('backupDecryptPass');
        if (ep) { ep.value = ''; ep.dispatchEvent(new Event('input')); }
        if (dp) dp.value = '';
      }
      if (id === 'confirmModal') pendingConfirmAction = null;
    }

    function askConfirm(message, onConfirm) {
      document.getElementById('confirmModalMsg').textContent = message;
      pendingConfirmAction = onConfirm;
      openModal('confirmModal');
    }

    function formatVnd(num) {
      const safe = Number.isFinite(Number(num)) ? Math.round(Number(num)) : 0;
      return safe.toLocaleString('vi-VN') + ' đ';
    }

    function formatShortMillion(numVnd) {
      const safe = Number.isFinite(Number(numVnd)) ? Number(numVnd) : 0;
      const tr = safe / 1000000;
      if (Math.abs(tr) >= 1000) return (tr / 1000).toFixed(2).replace('.', ',') + ' tỷ';
      return tr.toFixed(2).replace('.', ',') + ' tr';
    }

    // ==================== DARK MODE & BACKUP ====================
    function applyTheme() {
      document.documentElement.classList.toggle('dark', !!state.darkMode);
      const btn = document.getElementById('darkModeBtn');
      if (btn) {
        btn.innerHTML = state.darkMode
          ? '<i data-lucide="sun" class="w-4 h-4 text-brass-300"></i>'
          : '<i data-lucide="moon" class="w-4 h-4"></i>';
        if (window.lucide) lucide.createIcons();
      }
    }

    let _pendingEncryptedEnvelope = null;

    async function downloadBackupPayload(payloadObj, isEncrypted) {
      try {
        const suffix = isEncrypted ? '_encrypted' : '';
        const filename = `la_ban_z181_backup_${getTodayKey()}${suffix}.json`;
        const jsonStr = JSON.stringify(payloadObj, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const markBackedUp = () => {
          state.lastBackupDate = getTodayKey();
          saveStateImmediate();
          renderSmartAlerts();
        };
        if (navigator.share && typeof File !== 'undefined') {
          const file = new File([blob], filename, { type: 'application/json' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({ files: [file], title: 'Sao lưu La Bàn Z181', text: isEncrypted ? 'Tệp sao lưu đã mã hóa AES-256-GCM' : 'Tệp sao lưu dữ liệu cá nhân La Bàn Z181' });
              markBackedUp();
              showToast(isEncrypted ? 'Đã chia sẻ tệp sao lưu mã hóa AES-256' : 'Đã chia sẻ / lưu tệp sao lưu JSON');
              return;
            } catch (shareErr) {
              if (shareErr && shareErr.name === 'AbortError') return;
            }
          }
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        markBackedUp();
        showToast(isEncrypted ? 'Đã tải tệp sao lưu mã hóa AES-256' : 'Đã tải tệp sao lưu JSON');
      } catch (e) {
        showToast('Không thể xuất tệp trên trình duyệt này');
      }
    }

    function exportBackupJson() {
      const modal = document.getElementById('backupModal');
      if (!modal) { downloadBackupPayload(state, false); return; }
      document.getElementById('backupExportPane')?.classList.remove('hidden');
      document.getElementById('backupDecryptPane')?.classList.add('hidden');
      const passEl = document.getElementById('backupExportPass');
      const errEl = document.getElementById('backupExportErr');
      if (passEl) {
        passEl.value = '';
        passEl.dispatchEvent(new Event('input'));
      }
      if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
      openModal('backupModal');
    }

    function applyRestoredState(parsed) {
      if (!parsed || typeof parsed !== 'object' || !parsed.budget) {
        showToast('Tệp JSON không đúng định dạng sao lưu');
        return false;
      }
      state = normalizeState(parsed, false);
      window._lastLoadedTpl = null;
      const pitModeEl = document.getElementById('polPitMode');
      if (pitModeEl) pitModeEl.value = (state.policy && state.policy.pitMode) || '5tier';
      if (typeof window.invalidateV14SearchIndex === 'function') window.invalidateV14SearchIndex();
      saveStateImmediate();
      renderAll();
      showToast('Đã khôi phục dữ liệu thành công');
      return true;
    }

    function importBackupJson(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (window.Z181CryptoBackup && window.Z181CryptoBackup.isEncryptedBackup(parsed)) {
            _pendingEncryptedEnvelope = parsed;
            document.getElementById('backupExportPane')?.classList.add('hidden');
            document.getElementById('backupDecryptPane')?.classList.remove('hidden');
            const passEl = document.getElementById('backupDecryptPass');
            const errEl = document.getElementById('backupDecryptErr');
            if (passEl) passEl.value = '';
            if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
            openModal('backupModal');
            return;
          }
          applyRestoredState(parsed);
        } catch (err) {
          showToast('Lỗi đọc tệp JSON sao lưu');
        }
      };
      reader.readAsText(file);
    }

    // ==================== SALARY MATH ====================
    function calcVietnamPit(taxableIncome) {
      if (taxableIncome <= 0) return 0;
      // Biểu lũy tiến 5 bậc (Luật Thuế TNCN 109/2025/QH15) hoặc 7 bậc (chế độ đối chiếu)
      const mode = (state && state.policy && state.policy.pitMode) || '5tier';
      const brackets = mode === '5tier'
        ? [
            [10000000, 0.05],
            [30000000, 0.10],
            [60000000, 0.20],
            [100000000, 0.30],
            [Infinity, 0.35]
          ]
        : [
            [5000000, 0.05],
            [10000000, 0.10],
            [18000000, 0.15],
            [32000000, 0.20],
            [52000000, 0.25],
            [80000000, 0.30],
            [Infinity, 0.35]
          ];
      let tax = 0, prev = 0;
      for (const [limit, rate] of brackets) {
        if (taxableIncome > prev) {
          tax += (Math.min(taxableIncome, limit) - prev) * rate;
          prev = limit;
        } else break;
      }
      return Math.round(tax);
    }

    function computeNetSalary() {
      const b = state.budget;
      const coeff = parseNum(b.rankCoeff, 5.00);
      const base = Math.max(0, parseNum(b.baseSalary, 0));
      const years = Math.max(0, Math.floor(parseNum(b.serviceYears, 0)));
      const seniorityPct = years >= 5 ? years : 0;
      const posAllow = Math.max(0, parseNum(b.positionAllowance, 0));
      const seniorityAmt = (base + posAllow) * (seniorityPct / 100);
      const allowances = Math.max(0, parseNum(b.allowances, 0));
      const bonus = Math.max(0, parseNum(b.bonus, 0));
      const bhxhBase = base + posAllow + seniorityAmt;
      const pol = state.policy || DEFAULT_STATE.policy;
      const bhxhRatePct = Math.max(0, parseNum(pol.bhxhRate, 8));
      const bhxhRate = bhxhRatePct / 100;
      const bhxhAmt = b.deductBhxh ? bhxhBase * bhxhRate : 0;
      const deps = Math.max(0, Math.floor(parseNum(b.dependents, 0)));
      const taxableGross = base + posAllow + seniorityAmt + bonus - bhxhAmt;
      const deduction = Math.max(0, parseNum(pol.pitSelf, PIT_SELF_DEFAULT)) + deps * Math.max(0, parseNum(pol.pitDep, PIT_DEP_DEFAULT));
      const pitAmt = b.deductPit ? calcVietnamPit(Math.max(0, taxableGross - deduction)) : 0;
      const netTotal = Math.max(0, base + posAllow + seniorityAmt + allowances + bonus - bhxhAmt - pitAmt);
      return { coeff, base, years, seniorityPct, posAllow, seniorityAmt, allowances, bonus, bhxhAmt, pitAmt, netTotal };
    }

    // ==================== NAVIGATION & SUB-TABS ====================
    function isTabVisible(tabId) {
      const el = document.getElementById('tab-' + tabId);
      return !el || el.classList.contains('active');
    }

    const _v14DirtyTabs = { overview: true, work: true, saving: true, invest: true, career: true, life: true };
    function markAllTabsDirty() {
      Object.keys(_v14DirtyTabs).forEach(k => { _v14DirtyTabs[k] = true; });
    }
    function renderTabIfNeeded(tabId) {
      const resolved = tabId === 'finance' ? (state.lastFinanceTab || 'saving') : tabId;
      if (!_v14DirtyTabs[resolved]) return;
      _v14DirtyTabs[resolved] = false;
      if (resolved === 'overview') {
        renderHabits();
        renderWeeklyReviews();
        renderSmartAlerts();
        renderQuarterlyReview();
        renderPinnedShortcuts();
      } else if (resolved === 'life') {
        renderLifePlaybooks();
        renderLifeDeep();
        renderFitnessAndLeave();
        renderElderCare();
        applyLifeStageAccordions();
      } else if (resolved === 'work') {
        renderInnovations();
        renderRoiCalc();
        renderWorkScenarios();
        renderTemplatePreview();
        renderFlashcard();
        if (typeof renderModulesV13All !== 'function') { renderDefenseQa(); renderMicroLibrary(); }
        renderFieldTools();
        updateDefTimerUI();
      } else if (resolved === 'career') {
        renderCareer();
        renderQuarterAndLearning();
        renderEvidences();
        renderGradAndImrad();
        applyLifeStageAccordions();
      } else if (resolved === 'saving') {
        renderBudget();
        renderLumpSum();
        renderNoxhAndFamily();
        renderFloatingShockAndDualIncome();
        applyLifeStageAccordions();
      } else if (resolved === 'invest') {
        renderInvest();
        renderDepositsAndDca();
      }
      if (typeof renderModulesV13All === 'function') renderModulesV13All();
      if (typeof renderV14All === 'function') renderV14All();
      if (window.lucide) lucide.createIcons();
    }

    function switchTab(tabId) {
      const validTabs = ['overview', 'life', 'work', 'career', 'saving', 'invest'];
      let resolved = tabId === 'finance' ? (state.lastFinanceTab || 'saving') : tabId;
      if (!validTabs.includes(resolved)) resolved = 'overview';
      const isFinance = resolved === 'saving' || resolved === 'invest';
      const navTarget = isFinance ? 'finance' : resolved;
      if (isFinance) state.lastFinanceTab = resolved;
      state.activeTab = resolved;
      saveState();

      document.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.toggle('active', p.id === 'tab-' + resolved);
      });
      renderTabIfNeeded(resolved);

      const finBar = document.getElementById('financeModeBar');
      const finSum = document.getElementById('financeUnifiedSummary');
      if (finBar) finBar.classList.toggle('hidden', !isFinance);
      if (finSum) finSum.classList.toggle('hidden', !isFinance);
      if (isFinance) {
        document.querySelectorAll('[data-finance-mode]').forEach(btn => {
          const active = btn.dataset.financeMode === resolved;
          btn.classList.toggle('bg-olive-800', active);
          btn.classList.toggle('text-white', active);
          btn.classList.toggle('shadow-sm', active);
          btn.classList.toggle('text-stone-600', !active);
          btn.classList.toggle('dark:text-olive-200', !active);
        });
        if (typeof renderUnifiedFinanceSummary === 'function') renderUnifiedFinanceSummary();
      }

      document.querySelectorAll('.nav-btn').forEach(btn => {
        const isActive = btn.dataset.tab === navTarget;
        btn.setAttribute('aria-current', isActive ? 'page' : 'false');
        btn.classList.toggle('bg-brass-500', isActive);
        btn.classList.toggle('text-olive-900', isActive);
        btn.classList.toggle('font-bold', isActive);
        btn.classList.toggle('text-olive-100', !isActive);
        btn.classList.toggle('hover:bg-olive-800', !isActive);
      });

      document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
        const isActive = btn.dataset.tab === navTarget;
        btn.setAttribute('aria-current', isActive ? 'page' : 'false');
        btn.classList.toggle('text-olive-900', isActive);
        btn.classList.toggle('dark:text-brass-300', isActive);
        btn.classList.toggle('bg-olive-100', isActive);
        btn.classList.toggle('dark:bg-olive-800', isActive);
        btn.classList.toggle('font-bold', isActive);
        btn.classList.toggle('text-stone-500', !isActive);
        btn.classList.toggle('dark:text-olive-300', !isActive);
      });

      if (resolved === 'life') renderRadarChart();
      if (resolved === 'saving') {
        switchSavingSubTab(state.savingSubTab || 'salary');
        renderBudget();
      }
      if (resolved === 'work') switchWorkSubTab(state.workSubTab || 'skills');
      if (resolved === 'invest') { renderInvest(); renderNetWorth(); }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function switchWorkSubTab(subId) {
      state.workSubTab = subId;
      saveState();
      ['skills', 'innovations', 'templates', 'flashcards', 'manage', 'field'].forEach(k => {
        const p = document.getElementById('work-sub-' + k);
        if (p) p.classList.toggle('active', k === subId);
      });
      document.querySelectorAll('.work-sub-btn').forEach(btn => {
        const active = btn.dataset.workSub === subId;
        btn.classList.toggle('bg-olive-800', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('text-stone-600', !active);
        btn.classList.toggle('dark:text-olive-300', !active);
      });
    }

    function switchSavingSubTab(subId) {
      state.savingSubTab = subId;
      saveState();
      ['salary', 'expenses', 'goals'].forEach(k => {
        const p = document.getElementById('saving-sub-' + k);
        if (p) p.classList.toggle('active', k === subId);
      });
      document.querySelectorAll('.saving-sub-btn').forEach(btn => {
        const active = btn.dataset.savingSub === subId;
        btn.classList.toggle('bg-olive-800', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('text-stone-600', !active);
        btn.classList.toggle('dark:text-olive-300', !active);
      });
      if (subId === 'salary') renderBudget();
    }

    // ==================== OVERVIEW: HABITS, STREAK & HEATMAP ====================
    function computeStreak() {
      let streak = 0;
      const today = new Date();
      for (let i = 0; i < 3650; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const pct = state.habitHistory[key] || 0;
        if (pct >= 50) streak++;
        else if (i > 0) break;
      }
      return streak;
    }


    function renderWeeklyReviews() {
      const list = document.getElementById('weeklyList');
      const badge = document.getElementById('weeklyCountBadge');
      if (!list) return;
      const items = state.weeklyReviews || [];
      if (badge) badge.textContent = `${items.length} tuần đã lưu`;
      if (items.length === 0) {
        list.innerHTML = '<div class="md:col-span-2 lg:col-span-3 text-center text-stone-400 dark:text-olive-400 italic py-2">Chưa có bản tổng kết tuần nào. Hãy dành 5 phút tối Chủ nhật để ghi lại tuần đầu tiên!</div>';
        return;
      }
      list.innerHTML = items.slice(0, 6).map(w => `
        <div class="p-3.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-1.5">
          <div class="flex items-center justify-between text-[11px] font-bold text-olive-800 dark:text-brass-300">
            <span>Tuần ${escapeHtml(w.date)}</span>
            <button type="button" data-del-wk="${w.id}" class="text-stone-400 hover:text-red-500 px-1">×</button>
          </div>
          <div class="text-stone-800 dark:text-olive-100"><strong>✓ Làm tốt:</strong> ${escapeHtml(w.win)}</div>
          ${w.fix ? `<div class="text-stone-600 dark:text-olive-300"><strong>△ Rút kinh nghiệm:</strong> ${escapeHtml(w.fix)}</div>` : ''}
          <div class="text-emerald-700 dark:text-emerald-400"><strong>→ Trọng tâm tới:</strong> ${escapeHtml(w.next)}</div>
        </div>
      `).join('');
    }

    function renderHabits() {
      ensureDailyHabitReset();
      const list = document.getElementById('habitList');
      if (!list) return;
      const doneCount = state.habits.filter(h => h.done).length;
      const total = Math.max(1, state.habits.length);
      const pct = Math.round((doneCount / total) * 100);

      state.habitHistory[getTodayKey()] = pct;
      saveState();

      document.getElementById('habitStreakBadge').textContent = `🔥 ${computeStreak()} ngày liên tiếp`;
      document.getElementById('habitProgressText').textContent = `${doneCount}/${state.habits.length}`;
      document.getElementById('habitProgressBar').style.width = pct + '%';

      list.innerHTML = state.habits.map(h => `
        <div class="flex items-start gap-2.5 p-2.5 rounded-xl border transition-all ${h.done ? 'bg-olive-50 dark:bg-olive-800/40 border-olive-200 dark:border-olive-700' : 'bg-white dark:bg-olive-950/40 border-stone-200 dark:border-olive-800 hover:bg-stone-50 dark:hover:bg-olive-800/30'}">
          <label class="flex items-start gap-2.5 flex-1 min-w-0 cursor-pointer">
            <input type="checkbox" data-habit-id="${h.id}" ${h.done ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded text-olive-800 focus:ring-olive-600">
            <span class="text-xs sm:text-sm font-medium ${h.done ? 'line-through text-stone-400 dark:text-olive-400' : 'text-stone-800 dark:text-olive-100'}">${escapeHtml(h.title)}</span>
          </label>
          <span class="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-stone-100 dark:bg-olive-800 text-stone-600 dark:text-olive-200">${escapeHtml(h.tag)}</span>
          <button type="button" data-del-habit="${h.id}" class="shrink-0 text-stone-400 hover:text-red-500 px-1 text-xs font-bold" title="Xóa thói quen">×</button>
        </div>
      `).join('');

      const heatmap = document.getElementById('habitHeatmap');
      if (heatmap) {
        const cells = [];
        const today = new Date();
        for (let i = 29; i >= 0; i--) {
          const d = new Date(today);
          d.setDate(today.getDate() - i);
          const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
          const val = state.habitHistory[key] || 0;
          let bg = 'bg-stone-100 dark:bg-olive-950 border-stone-200 dark:border-olive-800';
          if (val >= 80) bg = 'bg-emerald-600 border-emerald-700 text-white';
          else if (val >= 50) bg = 'bg-emerald-400/80 border-emerald-500 text-olive-900';
          else if (val > 0) bg = 'bg-brass-200 dark:bg-brass-500/40 border-brass-300';
          cells.push(`<div class="h-6 rounded-md border flex items-center justify-center text-[10px] font-semibold ${bg}" title="${key}: ${val}%">${d.getDate()}</div>`);
        }
        heatmap.innerHTML = cells.join('');
      }
    }

    function updateOverviewKpis() {
      const sal = computeNetSalary();
      const preset = BUDGET_PRESETS[state.budget.preset] || BUDGET_PRESETS.accelerate;
      const monthlySave = sal.netTotal * (preset.save / 100);
      const prof = state.profile || DEFAULT_STATE.profile;
      const rankName = prof.rank || 'Thượng úy';
      const rMeta = RANK_META[rankName] || RANK_META['Thượng úy'];
      const birthYear = Number(prof.birthYear) || 2000;
      const now = new Date();
      const curAge = Math.max(18, now.getFullYear() - birthYear);

      document.getElementById('kpiBaseSalary').textContent = formatShortMillion(sal.netTotal);
      const coeffStr = sal.coeff.toFixed(2).replace('.', ',');
      const bhxhPctDisp = parseNum((state.policy || DEFAULT_STATE.policy).bhxhRate, 8);
      const deductNote = [state.budget.deductBhxh ? `BHXH ${bhxhPctDisp}%` : '', state.budget.deductPit && sal.pitAmt > 0 ? 'TNCN' : ''].filter(Boolean).join(' + ');
      document.getElementById('kpiNetSubtext').textContent = `Hệ số ${coeffStr} + thâm niên ${sal.seniorityPct}%${deductNote ? ` (đã trừ ${deductNote})` : ''}.`;
      document.getElementById('kpiMonthlySave').textContent = formatShortMillion(monthlySave);
      document.getElementById('kpiSaveRateText').textContent = `Tương đương ${preset.save}% thu nhập thực nhận (${formatShortMillion(sal.netTotal)}/tháng).`;

      const checkedCareer = CAREER_MILESTONES.filter(m => state.careerChecklist[m.id]).length;
      const careerPct = Math.round((checkedCareer / CAREER_MILESTONES.length) * 100);
      document.getElementById('kpiCareerReadiness').textContent = careerPct + '%';
      document.getElementById('kpiCareerBar').style.width = careerPct + '%';

      const pm = (prof.promoMonth || '2025-06').split('-');
      const startY = Number(pm[0]) || 2025;
      const startM = (Number(pm[1]) || 6) - 1;

      const subEl = document.getElementById('headerProfileSub');
      if (subEl) {
        subEl.textContent = prof.name ? `${rankName} ${prof.name} · ${prof.dept || 'Z181'}` : `${rankName} (${startY}) · ${prof.dept || 'Điện tử Sao Mai'}`;
      }
      const hrStars = document.getElementById('headerRankStars');
      const hrName = document.getElementById('headerRankName');
      if (hrStars) hrStars.textContent = rMeta.stars.split(' ')[0];
      if (hrName) hrName.textContent = rankName;

      const mdDept = document.getElementById('mobileDrawerDept');
      const mdPromo = document.getElementById('mobileDrawerPromo');
      if (mdDept) mdDept.textContent = `Đơn vị: ${prof.dept || 'Nhà máy Z181 (Điện tử Sao Mai)'}`;
      if (mdPromo) mdPromo.textContent = `${rankName} · Phong ${startY}`;

      const heroDesc = document.getElementById('heroProfileDesc');
      if (heroDesc) {
        const who = prof.name ? `${rankName} ${escapeHtml(prof.name)}` : rankName;
        heroDesc.innerHTML = `Hệ thống quản trị cá nhân thiết kế riêng cho <strong>${who}</strong> (phong năm ${startY}, ${curAge} tuổi) đang công tác tại <strong>${escapeHtml(prof.dept || 'Công ty TNHH MTV Điện tử Sao Mai (Z181)')}</strong> — kết hợp kỷ luật quân đội, công cụ chuyên môn công nghiệp quốc phòng và kế hoạch tài chính dài hạn.`;
      }

      const yearsToNext = rMeta.nextYears || 3;
      const startDate = new Date(startY, startM, 1);
      const targetDate = new Date(startY + yearsToNext, startM, 1);
      const totalMonths = yearsToNext * 12;
      const elapsedMonths = Math.max(0, Math.min(totalMonths, (now.getFullYear() - startDate.getFullYear()) * 12 + (now.getMonth() - startDate.getMonth())));
      const remainMonths = Math.max(0, totalMonths - elapsedMonths);
      const promoPct = totalMonths > 0 ? Math.round((elapsedMonths / totalMonths) * 100) : 100;
      const yEl = document.getElementById('kpiPromoYear');
      const bEl = document.getElementById('kpiPromoBar');
      const dEl = document.getElementById('kpiPromoDesc');
      if (rMeta.nextRank) {
        if (yEl) yEl.innerHTML = `${targetDate.getFullYear()} <span class="text-sm font-medium text-stone-500 dark:text-olive-300">(còn ~${remainMonths} tháng)</span>`;
        if (bEl) bEl.style.width = promoPct + '%';
        if (dEl) dEl.textContent = `Lên ${rMeta.nextRank}: đã qua ${elapsedMonths}/${totalMonths} tháng (${promoPct}%) theo Điều 17 Luật Sĩ quan.`;
      } else {
        if (yEl) yEl.innerHTML = `Đạt trần <span class="text-sm font-medium text-stone-500 dark:text-olive-300">(${escapeHtml(rankName)})</span>`;
        if (bEl) bEl.style.width = '100%';
        if (dEl) dEl.textContent = `Đang giữ quân hàm ${rankName} (phong năm ${startY}).`;
      }
    }

    // ==================== LIFE SKILLS & RADAR ====================
    function renderLifePlaybooks() {
      const grid = document.getElementById('lifeSkillsGrid');
      if (!grid) return;

      document.querySelectorAll('.life-filter-btn').forEach(btn => {
        const active = btn.dataset.filter === state.lifeFilter;
        btn.classList.toggle('bg-olive-800', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('bg-white', !active);
        btn.classList.toggle('dark:bg-olive-900', !active);
        btn.classList.toggle('text-stone-600', !active);
        btn.classList.toggle('dark:text-olive-200', !active);
        btn.classList.toggle('border', !active);
        btn.classList.toggle('border-stone-200', !active);
        btn.classList.toggle('dark:border-olive-700', !active);
      });

      const items = state.lifeFilter === 'all' ? LIFE_PLAYBOOKS : LIFE_PLAYBOOKS.filter(p => p.category === state.lifeFilter);
      grid.innerHTML = items.map(p => `
        <div class="bg-white dark:bg-olive-900/60 rounded-2xl p-5 border border-stone-200 dark:border-olive-800 shadow-sm flex flex-col justify-between space-y-4">
          <div class="space-y-2.5">
            <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-olive-100 dark:bg-olive-800 text-olive-800 dark:text-brass-300">${p.badge}</span>
            <h3 class="text-base font-bold text-olive-900 dark:text-white">${p.title}</h3>
            <p class="text-xs sm:text-sm text-stone-600 dark:text-olive-200 leading-relaxed">${p.summary}</p>
          </div>
          <div class="space-y-2 pt-2 border-t border-stone-100 dark:border-olive-800">
            ${p.actions.map((act, idx) => {
              const key = `${p.id}_${idx}`;
              const checked = !!state.lifeChecks[key];
              return `
                <label class="flex items-start gap-2.5 text-xs text-stone-700 dark:text-olive-200 cursor-pointer p-2 rounded-lg hover:bg-stone-50 dark:hover:bg-olive-800/40">
                  <input type="checkbox" data-life-check="${key}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded text-olive-800">
                  <span class="${checked ? 'line-through text-stone-400 dark:text-olive-500' : ''}">${act}</span>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      `).join('');
    }

    function renderRadarChart() {
      if (!isTabVisible('life')) return;
      const s = state.radarScores;
      const isDark = !!state.darkMode;
      const labels = [
        { key: 'physical', name: 'Thể lực', tip: 'Nên xếp lịch cố định 30 phút chạy bộ hoặc tập sức mạnh ngay sau 16:30 tối thiểu 3–4 buổi/tuần.' },
        { key: 'discipline', name: 'Kỷ luật thời gian', tip: 'Áp dụng quy tắc "2 giờ vàng" buổi tối và giới hạn thời gian mạng xã hội dưới 30 phút/ngày.' },
        { key: 'communication', name: 'Giao tiếp & Gia đình', tip: 'Chủ động lắng nghe nhiều hơn khi trao đổi với người thân, đồng đội và mở rộng vòng kết nối tích cực.' },
        { key: 'tech', name: 'Chuyên môn & Ngoại ngữ', tip: 'Ôn 5 thẻ Flashcard tiếng Anh kỹ thuật mỗi tối trong tab Công việc Z181.' },
        { key: 'finance', name: 'Tài chính cá nhân', tip: 'Chuyển sang tab Tiết kiệm để thiết lập quỹ dự phòng 6 tháng và trích tự động 30–35% ngay ngày nhận lương.' }
      ];

      labels.forEach(item => {
        const valEl = document.getElementById('val-' + item.key);
        const rngEl = document.querySelector(`input[data-radar="${item.key}"]`);
        if (valEl) valEl.textContent = `${s[item.key]}/10`;
        if (rngEl) rngEl.value = s[item.key];
      });

      const lowest = labels.reduce((min, cur) => (s[cur.key] < s[min.key] ? cur : min), labels[0]);
      const adviceEl = document.getElementById('radarAdvice');
      if (adviceEl) adviceEl.innerHTML = `<strong>Ưu tiên cải thiện nhất (${lowest.name} — ${s[lowest.key]}/10):</strong> ${lowest.tip}`;

      const canvas = document.getElementById('radarChart');
      if (!canvas || typeof Chart === 'undefined') return;
      if (radarChartInstance) radarChartInstance.destroy();

      radarChartInstance = new Chart(canvas, {
        type: 'radar',
        data: {
          labels: labels.map(l => l.name),
          datasets: [{
            label: 'Điểm tự đánh giá',
            data: labels.map(l => s[l.key]),
            backgroundColor: isDark ? 'rgba(197, 155, 56, 0.22)' : 'rgba(30, 58, 47, 0.18)',
            borderColor: isDark ? '#c59b38' : '#1e3a2f',
            borderWidth: 2,
            pointBackgroundColor: '#c59b38',
            pointBorderColor: isDark ? '#ffffff' : '#1e3a2f',
            pointRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            r: {
              min: 0, max: 10,
              grid: { color: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)' },
              angleLines: { color: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)' },
              ticks: { stepSize: 2, backdropColor: 'transparent', color: isDark ? '#9cb8a6' : '#57534e', font: { size: 10 } },
              pointLabels: { font: { size: 11, weight: '600' }, color: isDark ? '#e2eae4' : '#1e3a2f' }
            }
          },
          plugins: { legend: { display: false } }
        }
      });
    }

    // ==================== WORKPLACE: INNOVATIONS, SCENARIOS, TEMPLATES & FLASHCARDS ====================
    const INNO_STATUS_ORDER = ['1. Ý tưởng', '2. Thiết kế / Mô phỏng', '3. Chế thử mẫu', '4. Đo kiểm QA / MT', '5. Nghiệm thu Hội đồng'];

    function renderInnovations() {
      const container = document.getElementById('innovationList');
      const badge = document.getElementById('innovationCountBadge');
      if (!container) return;
      const legacyMap = { 'Ý tưởng': '1. Ý tưởng', 'Thử nghiệm': '3. Chế thử mẫu', 'Đã nghiệm thu': '5. Nghiệm thu Hội đồng' };
      state.innovations.forEach(item => { if (legacyMap[item.status]) item.status = legacyMap[item.status]; });
      const done = state.innovations.filter(i => i.status === '5. Nghiệm thu Hội đồng').length;
      if (badge) badge.textContent = `${state.innovations.length} sáng kiến (${done} đã nghiệm thu)`;

      if (state.innovations.length === 0) {
        container.innerHTML = '<div class="md:col-span-2 text-xs text-stone-500 dark:text-olive-300 italic p-3 text-center">Chưa có sáng kiến nào. Hãy ghi lại ý tưởng cải tiến kỹ thuật đầu tiên của bạn!</div>';
        return;
      }

      container.innerHTML = state.innovations.map(item => {
        const stIdx = Math.max(0, INNO_STATUS_ORDER.indexOf(item.status));
        const statusStyles = [
          'bg-stone-200 dark:bg-olive-800 text-stone-700 dark:text-olive-200',
          'bg-sky-100 dark:bg-sky-900/40 text-sky-800 dark:text-sky-300',
          'bg-brass-100 dark:bg-brass-500/20 text-brass-700 dark:text-brass-300',
          'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300',
          'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
        ];
        const statusCls = statusStyles[stIdx] || statusStyles[0];
        return `
          <div class="p-3.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 flex flex-col justify-between gap-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider text-olive-700 dark:text-brass-400">${escapeHtml(item.area)}</span>
                <div class="text-sm font-bold text-olive-900 dark:text-white mt-0.5">${escapeHtml(item.title)}</div>
                ${item.impact ? `<div class="text-xs text-stone-600 dark:text-olive-300 mt-1">Hiệu quả: ${escapeHtml(item.impact)}</div>` : ''}
              </div>
              <button type="button" data-del-inno="${item.id}" class="text-stone-400 hover:text-red-500 text-xs font-bold px-1" title="Xóa">×</button>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-stone-200/70 dark:border-olive-800">
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${statusCls}">${escapeHtml(item.status)}</span>
              <button type="button" data-next-inno="${item.id}" class="text-[11px] font-semibold text-olive-700 dark:text-brass-300 hover:underline">Đổi trạng thái →</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderWorkScenarios() {
      const container = document.getElementById('scenarioContainer');
      if (!container) return;
      const answeredCount = WORK_SCENARIOS.filter(sc => state.workScenarioAnswers[sc.id] !== undefined).length;
      document.getElementById('scenarioScoreBadge').textContent = `Đã xử lý: ${answeredCount}/${WORK_SCENARIOS.length} tình huống`;

      container.innerHTML = WORK_SCENARIOS.map(sc => {
        const chosenIdx = state.workScenarioAnswers[sc.id];
        const hasChosen = chosenIdx !== undefined;
        const chosenOpt = hasChosen ? sc.options[chosenIdx] : null;
        return `
          <div class="p-4 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-3">
            <div class="font-bold text-sm text-olive-900 dark:text-white">${sc.title}</div>
            <div class="grid grid-cols-1 gap-2">
              ${sc.options.map((opt, idx) => {
                const isSelected = chosenIdx === idx;
                let cls = 'bg-white dark:bg-olive-900/60 border-stone-200 dark:border-olive-700 text-stone-700 dark:text-olive-100 hover:border-olive-400';
                if (isSelected) {
                  cls = opt.best
                    ? 'bg-emerald-50 dark:bg-emerald-900/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold'
                    : 'bg-amber-50 dark:bg-amber-900/30 border-amber-500 text-amber-900 dark:text-amber-200 font-semibold';
                }
                return `<button type="button" data-sc-id="${sc.id}" data-opt-idx="${idx}" class="scenario-opt-btn text-left text-xs sm:text-sm p-3 rounded-xl border transition-all ${cls}">${String.fromCharCode(65 + idx)}. ${opt.text}</button>`;
              }).join('')}
            </div>
            ${hasChosen && chosenOpt ? `
              <div class="p-3 rounded-xl text-xs leading-relaxed ${chosenOpt.best ? 'bg-emerald-100/70 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-100 border border-emerald-200 dark:border-emerald-700' : 'bg-amber-100/70 dark:bg-amber-900/30 text-amber-900 dark:text-amber-100 border border-amber-200 dark:border-amber-700'}">
                <strong>${chosenOpt.best ? '✓ Bước 1 — Xử lý tức thì:' : '△ Góc nhìn rút kinh nghiệm:'}</strong> ${chosenOpt.feedback}
                ${sc.step2 ? `<div class="mt-1.5 pt-1.5 border-t border-current/15"><strong>Bước 2 — Ngăn tái diễn hệ thống:</strong> ${sc.step2}</div>` : ''}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function renderTemplatePreview() {
      const tpl = state.activeTemplate || 'bluf';
      document.querySelectorAll('.tpl-btn').forEach(btn => {
        const active = btn.dataset.tpl === tpl;
        btn.classList.toggle('bg-olive-800', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('text-stone-600', !active);
        btn.classList.toggle('dark:text-olive-300', !active);
      });

      const subj = document.getElementById('tplSubject').value.trim() || '[Tên nội dung]';
      const fact = document.getElementById('tplFact').value.trim() || '[Hiện trạng/số liệu]';
      const prop = document.getElementById('tplProposal').value.trim() || '[Giải pháp đề xuất]';
      const today = getTodayKey();
      const prof = state.profile || DEFAULT_STATE.profile;
      const officerName = prof.name ? prof.name : '[Họ và tên]';
      const officerDept = prof.dept ? prof.dept : 'Nhà máy Z181 (TC CNQP)';
      const officerRole = prof.role ? prof.role : 'Sĩ quan kỹ thuật';

      const officerRank = prof.rank || 'Thượng úy';
      let out = '';
      if (tpl === 'bluf') {
        out = `BÁO CÁO NHANH TIẾN ĐỘ / SỰ CỐ KỸ THUẬT (${today})\nKính gửi: Chỉ huy Phòng / Ban Giám đốc Nhà máy Z181\n\n1. KẾT LUẬN CHÍNH (BLUF):\n- Đối tượng: ${subj}\n- Trạng thái hiện tại: Cần xử lý kỹ thuật ngay để đảm bảo tiến độ nghiệm thu.\n\n2. HIỆN TRẠNG & NGUYÊN NHÂN GỐC:\n- ${fact}\n\n3. ĐỀ XUẤT PHƯƠNG ÁN XỬ LÝ:\n- Phương án ưu tiên: ${prop}\n- Phương án dự phòng: Điều phối kiểm tra song song 2 bàn test để bù tiến độ.\n\nKính báo cáo Chỉ huy xem xét, cho ý kiến chỉ đạo.\nNgười báo cáo: ${officerRank} ${officerName} (${officerRole} — ${officerDept})`;
      } else if (tpl === 'saomai') {
        out = `ĐỀ CƯƠNG TÓM TẮT SÁNG KIẾN CẢI TIẾN KỸ THUẬT (GIẢI THƯỞNG SAO MAI)\nĐơn vị: Nhà máy Z181 — Tổng cục Công nghiệp Quốc phòng\n\n1. TÊN SÁNG KIẾN: ${subj}\n2. TÁC GIẢ: ${officerRank} ${officerName} — Chức vụ: ${officerRole} — Bộ phận: ${officerDept}\n\n3. HIỆN TRẠNG & VẤN ĐỀ TỒN TẠI:\n- ${fact}\n\n4. NỘI DUNG GIẢI PHÁP CẢI TIẾN:\n- ${prop}\n\n5. HIỆU QUẢ DỰ KIẾN (ĐỊNH LƯỢNG):\n- Kỹ thuật: Nâng cao độ tin cậy sản phẩm, giảm tỷ lệ lỗi lặp lại.\n- Kinh tế/Tiến độ: Tiết kiệm giờ công, giảm chi phí làm lại (rework).\n- Khả năng nhân rộng: Áp dụng trực tiếp cho các dây chuyền tương tự tại Z181.`;
      } else if (tpl === 'capa8d') {
        out = `BÁO CÁO PHÂN TÍCH & KHẮC PHỤC SAI LỖI CHUẨN 8D / CAPA (${today})\nSản phẩm / Lô hàng: ${subj} | Phụ trách: ${officerRank} ${officerName} (${officerDept})\n\n- D1–D2 (Mô tả sai lỗi): ${fact}\n- D3 (Khoanh vùng tạm thời - Containment): Cách ly 100% lô nghi ngờ, kiểm tra sàng lọc bảo vệ tiến độ giao hàng.\n- D4 (Nguyên nhân gốc - Root Cause): Xác định qua phân tích 5 Whys / biểu đồ xương cá (4M1E).\n- D5–D6 (Hành động khắc phục & Xác nhận hiệu quả): ${prop}\n- D7 (Phòng ngừa tái diễn): Cập nhật SOP, bổ sung chốt chống lắp nhầm (Poka-Yoke) và đào tạo lại công nhân ca.\n- D8 (Kết thúc & Rút kinh nghiệm): Lưu hồ sơ QA/QC làm dữ liệu phòng ngừa cho các lô sau.`;
      } else if (tpl === 'shift') {
        out = `PHIẾU BÀN GIAO CA / TRỰC BAN KỸ THUẬT (${today})\nBộ phận: ${officerDept} | Người bàn giao: ${officerRank} ${officerName}\n\n1. HẠNG MỤC ĐANG TRIỂN KHAI: ${subj}\n2. TÌNH TRẠNG THIẾT BỊ, AN TOÀN ESD & LỖI TỒN ĐỌNG:\n- ${fact}\n3. VIỆC CẦN CA SAU XỬ LÝ TIẾP (ƯU TIÊN):\n- ${prop}\n4. XÁC NHẬN AN TOÀN: Đã kiểm tra nguồn điện, tủ sấy/lò reflow, niêm phong tài liệu mật và bàn giao đủ dụng cụ đo.`;
      } else if (tpl === 'calib') {
        out = `TỜ TRÌNH ĐỀ XUẤT VẬT TƯ / HIỆU CHUẨN THIẾT BỊ ĐO (${today})\nKính gửi: Chỉ huy ${officerDept} và Phòng Kỹ thuật / Vật tư Z181\n\n1. NỘI DUNG ĐỀ XUẤT: ${subj}\n2. CĂN CỨ & TÍNH CẤP THIẾT:\n- ${fact}\n3. PHƯƠNG ÁN KỸ THUẬT & DỰ TRÙ:\n- ${prop}\n- Cam kết: Tận dụng tối đa vật tư sẵn có, đảm bảo đầy đủ chứng chỉ hiệu chuẩn / nguồn gốc xuất xứ trước khi nghiệm thu.\n\nNgười lập tờ trình: ${officerRank} ${officerName} (${officerRole})`;
      } else if (tpl === 'ttst') {
        out = `ĐỀ CƯƠNG SÁNG KIẾN CẤP TỔNG CỤC / GIẢI THƯỞNG TUỔI TRẺ SÁNG TẠO TOÀN QUÂN\nĐơn vị: Nhà máy Z181 — Tổng cục CNQP | Tác giả: ${officerRank} ${officerName}\n\n1. TÊN ĐỀ TÀI / SÁNG KIẾN: ${subj}\n2. TÍNH CẤP THIẾT & TÍNH MỚI SO VỚI HIỆN TRẠNG:\n- ${fact}\n3. GIẢI PHÁP KỸ THUẬT CỐT LÕI & MỨC ĐỘ NỘI ĐỊA HÓA:\n- ${prop}\n4. KẾT QUẢ THỬ NGHIỆM & HIỆU QUẢ QUỐC PHÒNG – KINH TẾ:\n- Đã thử nghiệm mẫu thực tế đạt tiêu chuẩn QA/QC & độ bền môi trường.\n- Hiệu quả làm lợi định lượng (giảm giờ công/phế phẩm/chi phí nhập ngoại) và khả năng nhân rộng trong toàn Tổng cục CNQP.`;
      } else {
        out = `KHUNG TỰ NHẬN XÉT, KIỂM ĐIỂM CÁN BỘ CUỐI NĂM\nHọ và tên: ${officerRank} ${officerName} · Chức vụ: ${officerRole} · Đơn vị: ${officerDept}\n\n1. PHẨM CHẤT CHÍNH TRỊ, ĐẠO ĐỨC, LỐI SỐNG:\n- Chấp hành nghiêm kỷ luật Quân đội, quy định bảo mật tài liệu kỹ thuật và an toàn thông tin.\n\n2. KẾT QUẢ THỰC HIỆN CHỨC TRÁCH, NHIỆM VỤ CHUYÊN MÔN:\n- Nhiệm vụ trọng tâm: ${subj}\n- Kết quả nổi bật: ${fact}\n- Sáng kiến / cải tiến đóng góp: ${prop}\n\n3. PHƯƠNG HƯỚNG PHẤN ĐẤU NĂM TỚI:\n- Tiếp tục nâng cao trình độ ngoại ngữ kỹ thuật, chủ trì ít nhất 01 sáng kiến cải tiến và hoàn thiện tiêu chuẩn xét thăng quân hàm, quy hoạch cán bộ.`;
      }

      document.getElementById('templatePreview').textContent = out;
    }

    function copyTextSafe(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Đã copy vào bộ nhớ tạm')).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { ta.setSelectionRange(0, 999999); } catch (e) {}
      try { document.execCommand('copy'); showToast('Đã copy vào bộ nhớ tạm'); } catch (e) { showToast('Không thể copy tự động'); }
      ta.remove();
    }

    function getAllFlashcards() {
      return [...FLASHCARDS, ...(state.customFlashcards || [])];
    }

    // v13.5: giới hạn thẻ MỚI mỗi ngày để không dồn cả bộ 120 thẻ vào ngày đầu
    const FC_NEW_PER_DAY = 20;
    const SRS_INTERVALS = [0, 1, 3, 7, 14, 30];
    function srsNextBox(box, rating) {
      const max = SRS_INTERVALS.length - 1;
      if (rating === 'again') return 0;
      if (rating === 'good') return Math.min(max, box + 1);
      return Math.min(max, Math.max(2, box + 2));
    }
    function getNewIntroducedToday() {
      const log = state.fcNewLog || {};
      return log.date === getTodayKey() ? (Number(log.count) || 0) : 0;
    }
    let _fcNewAllowedCache = { key: '', set: new Set() };
    function getNewAllowedSet(catFilter) {
      const cat = catFilter || 'all';
      const all = getAllFlashcards();
      const pool = cat === 'all' ? all : all.filter(c => c.cat === cat);
      const allowance = Math.max(0, FC_NEW_PER_DAY - getNewIntroducedToday());
      const key = `${getTodayKey()}|${cat}|${allowance}|${pool.length}|${Object.keys(state.fcSrs || {}).length}|${Object.values(state.fcKnown || {}).filter(Boolean).length}`;
      if (_fcNewAllowedCache.key === key) return _fcNewAllowedCache.set;
      const ids = pool.filter(c => !(state.fcSrs || {})[c.id] && !state.fcKnown[c.id]).slice(0, allowance).map(c => c.id);
      _fcNewAllowedCache = { key, set: new Set(ids) };
      return _fcNewAllowedCache.set;
    }
    function isCardDue(cardId, catFilter) {
      const srs = (state.fcSrs || {})[cardId];
      if (!srs) return !state.fcKnown[cardId] && getNewAllowedSet(catFilter).has(cardId);
      return srs.nextDue <= getTodayKey();
    }

    function rateFlashcardSrs(cardId, rating) {
      if (!state.fcSrs) state.fcSrs = {};
      const isNew = !state.fcSrs[cardId];
      const cur = state.fcSrs[cardId] || { box: 0, nextDue: getTodayKey() };
      const intervals = SRS_INTERVALS;
      const nextBox = srsNextBox(Number(cur.box) || 0, rating);
      if (rating === 'again') state.fcKnown[cardId] = false;
      else if (rating === 'good') state.fcKnown[cardId] = nextBox >= 3;
      else state.fcKnown[cardId] = true;
      if (isNew) {
        const today = getTodayKey();
        const log = state.fcNewLog && state.fcNewLog.date === today ? state.fcNewLog : { date: today, count: 0 };
        state.fcNewLog = { date: today, count: (Number(log.count) || 0) + 1 };
      }
      const addDays = intervals[nextBox];
      state.fcSrs[cardId] = { box: nextBox, nextDue: addDaysToKey(getTodayKey(), addDays) };
      state.fcFlipped = false;
      if (!(state.fcOnlyUnknown && addDays > 0)) {
        state.fcIndex++;
      }
      saveState();
      renderFlashcard();
      renderAnnualPortfolio();
      showToast(addDays === 0 ? 'Sẽ ôn lại thẻ này ngay trong phiên' : `Đã hẹn ôn lại sau ${addDays} ngày`);
    }

    function getFilteredFlashcards() {
      const all = getAllFlashcards();
      const cat = state.fcCatFilter || 'all';
      return all.filter(c => {
        if (cat !== 'all' && c.cat !== cat) return false;
        if (state.fcOnlyUnknown && !isCardDue(c.id, cat)) return false;
        return true;
      });
    }

    function renderFlashcard() {
      const all = getAllFlashcards();
      const cat = state.fcCatFilter || 'all';
      const pool = getFilteredFlashcards();
      const knownCount = all.filter(c => state.fcKnown[c.id]).length;
      const dueCount = all.filter(c => (cat === 'all' || c.cat === cat) && isCardDue(c.id, cat)).length;
      document.getElementById('fcProgressBadge').textContent = `Đã thuộc: ${knownCount}/${all.length}`;
      const dueEl = document.getElementById('fcDueCount');
      if (dueEl) dueEl.textContent = dueCount;
      document.getElementById('fcCatFilter').value = state.fcCatFilter || 'all';
      document.getElementById('fcOnlyUnknown').checked = !!state.fcOnlyUnknown;

      const newLeft = Math.max(0, FC_NEW_PER_DAY - getNewIntroducedToday());
      const newInfo = document.getElementById('fcNewInfo');
      if (newInfo) newInfo.textContent = `Thẻ mới hôm nay: còn ${newLeft}/${FC_NEW_PER_DAY}`;

      if (pool.length === 0) {
        document.getElementById('fcCategory').textContent = 'Hoàn thành bộ lọc';
        document.getElementById('fcCounter').textContent = '0 / 0';
        document.getElementById('fcMainText').textContent = 'Bạn đã hoàn thành toàn bộ thẻ đến hạn hôm nay!';
        document.getElementById('fcSubText').textContent = 'Tắt bộ lọc "Chỉ ôn thẻ đến hạn" hoặc chọn lĩnh vực khác để xem lại toàn bộ.';
        document.getElementById('fcFlipHint').textContent = '';
        document.getElementById('fcKnownTag').textContent = '✓ 100%';
        document.getElementById('fcDeleteCustomBtn')?.classList.add('hidden');
        document.querySelectorAll('.fc-srs-btn').forEach(b => {
          b.classList.add('opacity-50');
          b.setAttribute('aria-disabled', 'true');
        });
        return;
      }

      const idx = ((state.fcIndex % pool.length) + pool.length) % pool.length;
      state.fcIndex = idx;
      const card = pool[idx];
      const isKnown = !!state.fcKnown[card.id];
      const srs = (state.fcSrs || {})[card.id];
      // v13.5: nhãn số ngày tính đúng theo thuật toán thật
      const curBox = srs ? (Number(srs.box) || 0) : 0;
      const easyHint = document.getElementById('fcEasyHint');
      if (easyHint) easyHint.textContent = `+${SRS_INTERVALS[srsNextBox(curBox, 'easy')]} ngày`;
      const goodHint = document.getElementById('fcGoodHint');
      if (goodHint) goodHint.textContent = `+${SRS_INTERVALS[srsNextBox(curBox, 'good')]} ngày`;
      document.querySelectorAll('.fc-srs-btn').forEach(b => {
        b.classList.toggle('opacity-50', !state.fcFlipped);
        b.setAttribute('aria-disabled', state.fcFlipped ? 'false' : 'true');
      });
      document.getElementById('fcCategory').textContent = card.cat;
      document.getElementById('fcCounter').textContent = `Thẻ ${idx + 1} / ${pool.length}`;
      document.getElementById('fcKnownTag').textContent = srs && srs.nextDue > getTodayKey() ? `✓ Ôn lại: ${srs.nextDue}` : (isKnown ? '✓ Đã thuộc' : 'Cần ôn');
      document.getElementById('fcMarkKnownBtn').textContent = isKnown ? '↺ Bỏ đánh dấu thuộc' : '✓ Đánh dấu đã thuộc';
      const isCustomCard = (state.customFlashcards || []).some(c => c.id === card.id);
      document.getElementById('fcDeleteCustomBtn')?.classList.toggle('hidden', !isCustomCard);

      if (!state.fcFlipped) {
        document.getElementById('fcMainText').textContent = card.term;
        document.getElementById('fcSubText').textContent = 'Thuật ngữ tiếng Anh chuyên ngành';
        document.getElementById('fcFlipHint').textContent = 'Bấm vào thẻ để xem nghĩa tiếng Việt & ứng dụng tại Z181';
      } else {
        document.getElementById('fcMainText').textContent = card.meaning;
        document.getElementById('fcSubText').innerHTML = `${escapeHtml(card.ctx || '')}${card.usage ? `<div class="mt-2 pt-2 border-t border-olive-700/80 text-[11px] italic text-brass-200">Ví dụ Datasheet/QA: "${escapeHtml(card.usage)}"</div>` : ''}`;
        document.getElementById('fcFlipHint').textContent = 'Chọn mức độ nhớ bên dưới để hệ thống SRS tự xếp lịch ôn';
      }
    }

    function renderDefenseQa() {
      const el = document.getElementById('defenseQaList');
      if (!el) return;
      el.innerHTML = DEFENSE_QA.map(item => `
        <details class="group p-3.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
          <summary class="font-semibold text-xs sm:text-sm text-olive-900 dark:text-white cursor-pointer list-none flex items-center justify-between gap-2">
            <span>${item.q}</span>
            <span class="text-brass-600 dark:text-brass-400 text-xs shrink-0 group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <p class="mt-2.5 pt-2.5 border-t border-stone-200/70 dark:border-olive-800 text-xs text-stone-600 dark:text-olive-200 leading-relaxed">${item.a}</p>
        </details>
      `).join('');
    }


    function renderAnnualPortfolio() {
      const grid = document.getElementById('annualPortfolioGrid');
      if (!grid) return;
      const sal = computeNetSalary();
      const checkedCareer = CAREER_MILESTONES.filter(m => state.careerChecklist[m.id]).length;
      const doneInno = state.innovations.filter(isInnoAccepted).length;
      const curRankPort = (state.profile || DEFAULT_STATE.profile).rank || 'Thượng úy';
      const nextRankPort = (RANK_META[curRankPort] && RANK_META[curRankPort].nextRank) ? RANK_META[curRankPort].nextRank : curRankPort;
      const allFc = getAllFlashcards();
      const knownFc = allFc.filter(c => state.fcKnown[c.id]).length;
      const latestNw = state.netWorthHistory.length
        ? (state.netWorthHistory[state.netWorthHistory.length - 1].assets - state.netWorthHistory[state.netWorthHistory.length - 1].debt)
        : 0;

      grid.innerHTML = `
        <div class="p-3.5 rounded-xl bg-olive-800/80 border border-olive-700">
          <div class="text-[10px] uppercase text-olive-200">Tiêu chuẩn ${escapeHtml(nextRankPort)}</div>
          <div class="text-lg font-extrabold text-brass-300 mt-0.5">${checkedCareer}/${CAREER_MILESTONES.length} mục tiêu</div>
          <div class="text-[11px] text-olive-200">Sáng kiến nghiệm thu: ${doneInno}/${state.innovations.length}</div>
        </div>
        <div class="p-3.5 rounded-xl bg-olive-800/80 border border-olive-700">
          <div class="text-[10px] uppercase text-olive-200">Kỷ luật &amp; Anh ngữ</div>
          <div class="text-lg font-extrabold text-white mt-0.5">${computeStreak()} ngày streak</div>
          <div class="text-[11px] text-olive-200">Flashcard thuộc: ${knownFc}/${allFc.length}</div>
        </div>
        <div class="p-3.5 rounded-xl bg-olive-800/80 border border-olive-700">
          <div class="text-[10px] uppercase text-olive-200">Thu nhập thực nhận</div>
          <div class="text-lg font-extrabold text-white mt-0.5">${formatShortMillion(sal.netTotal)}/th</div>
          <div class="text-[11px] text-olive-200">Thâm niên ${sal.seniorityPct}% · Quỹ DP ${formatShortMillion(state.budget.currentEmergency)}</div>
        </div>
        <div class="p-3.5 rounded-xl bg-olive-800/80 border border-olive-700">
          <div class="text-[10px] uppercase text-olive-200">Tài sản ròng mới nhất</div>
          <div class="text-lg font-extrabold text-emerald-300 mt-0.5">${latestNw.toLocaleString('vi-VN')} tr đ</div>
          <div class="text-[11px] text-olive-200">Đã ghi ${state.netWorthHistory.length} mốc định kỳ</div>
        </div>
      `;
    }

    function renderRentBuy() {
      const rb = state.rentBuy;
      setInputIfNotFocused('rbPrice', rb.price);
      setInputIfNotFocused('rbDown', rb.down);
      setInputIfNotFocused('rbRate', rb.rate);
      setInputIfNotFocused('rbYears', rb.years);
      setInputIfNotFocused('rbRent', rb.rent);

      const downTr = Math.max(0, parseNum(rb.down, 0));
      const loanTr = Math.max(0, parseNum(rb.price, 0) - downTr);
      const ratePct = Math.max(0, parseNum(rb.rate, 6.5));
      const yearsVal = Math.max(1, parseNum(rb.years, 15));
      const rM = (ratePct / 100) / 12;
      const nM = Math.max(12, Math.round(yearsVal * 12));
      const pmtTr = loanTr > 0 ? (rM > 0 ? (loanTr * rM * Math.pow(1 + rM, nM)) / (Math.pow(1 + rM, nM) - 1) : loanTr / nM) : 0;

      const sal = computeNetSalary();
      const incTr = Math.max(1, sal.netTotal / 1000000);
      const dtiPct = Math.round((pmtTr / incTr) * 100);
      const rentTr = Math.max(0, parseNum(rb.rent, 0));
      const diffRentTr = Math.max(0, pmtTr - rentTr);

      let dtiCls = 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200';
      let dtiNote = 'An toàn (≤ 35% thu nhập): Dòng tiền đủ khỏe để vừa trả góp vừa duy trì sinh hoạt.';
      if (dtiPct > 45) {
        dtiCls = 'bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-700 text-red-900 dark:text-red-200';
        dtiNote = 'Áp lực cao (> 45% thu nhập): Nên tích lũy thêm vốn tự có hoặc chờ thu nhập chung của 2 vợ chồng trước khi vay.';
      } else if (dtiPct > 35) {
        dtiCls = 'bg-amber-50 dark:bg-amber-900/30 border-amber-200 dark:border-amber-700 text-amber-900 dark:text-amber-200';
        dtiNote = 'Ngưỡng cảnh báo (36–45%): Cần siết chi tiêu linh hoạt và giữ chặt quỹ dự phòng 6 tháng.';
      }

      document.getElementById('rentBuyResult').innerHTML = `
        <div class="p-3.5 rounded-xl bg-stone-50 dark:bg-olive-950/60 border border-stone-200 dark:border-olive-800 space-y-1">
          <div class="text-[11px] text-stone-500 dark:text-olive-300">Số tiền vay &amp; Trả góp hằng tháng</div>
          <div class="text-base font-extrabold text-olive-900 dark:text-white">${pmtTr.toFixed(2).replace('.', ',')} tr đ/tháng</div>
          <div class="text-[11px] text-stone-500 dark:text-olive-400">Vay ${loanTr.toLocaleString('vi-VN')} tr trong ${yearsVal} năm (${ratePct}%/năm)</div>
        </div>
        <div class="p-3.5 rounded-xl border space-y-1 ${dtiCls}">
          <div class="text-[11px] font-bold">Tỷ lệ trả nợ / Thu nhập: ${dtiPct}%</div>
          <p class="text-[11px] leading-relaxed">${dtiNote}</p>
        </div>
        <div class="p-3.5 rounded-xl bg-olive-50 dark:bg-olive-800/40 border border-olive-200 dark:border-olive-700 space-y-1">
          <div class="text-[11px] font-bold text-olive-900 dark:text-brass-300">Phương án Thuê nhà + Đầu tư DCA</div>
          <p class="text-[11px] text-stone-700 dark:text-olive-200 leading-relaxed">${pmtTr >= rentTr
            ? `Nếu tiếp tục thuê <strong>${rentTr} tr/th</strong>, bạn dư ra khoảng <strong>${diffRentTr.toFixed(1).replace('.', ',')} tr/th</strong> cộng vốn gốc <strong>${downTr} tr</strong> để tiếp tục chạy lãi kép trước khi mua.`
            : `Tiền trả góp đang thấp hơn tiền thuê khoảng <strong>${(rentTr - pmtTr).toFixed(1).replace('.', ',')} tr/th</strong>; nếu tiếp tục thuê, lợi thế duy nhất là giữ vốn tự có <strong>${downTr} tr</strong> để đầu tư.`}</p>
        </div>
      `;

      const nwEl = document.getElementById('rentBuyNetWorth510');
      const oppInput = document.getElementById('rbOppRate');
      const oppRate = Math.max(0, parseNum(rb.oppRate, 8));
      setInputIfNotFocused(oppInput, oppRate);
      const appRate = parseNum(rb.appRate, 3);
      const maintPct = Math.max(0, parseNum(rb.maintPct, 0.5));
      setInputIfNotFocused('rbAppRate', appRate);
      setInputIfNotFocused('rbMaintPct', maintPct);
      if (nwEl) {
        const calcHorizon = (yrs) => {
          const mths = yrs * 12;
          const rOppM = (oppRate / 100) / 12;
          let rentInv = parseNum(rb.down, 0);
          let buyExtraInv = 0;
          const maintM = parseNum(rb.price, 0) * (maintPct / 100) / 12;
          for (let i = 0; i < mths; i++) {
            const buyerOutflow = (i < nM ? pmtTr : 0) + maintM;
            const netAdvantageRent = buyerOutflow - rentTr;
            if (netAdvantageRent >= 0) {
              rentInv = rentInv * (1 + rOppM) + netAdvantageRent;
              buyExtraInv = buyExtraInv * (1 + rOppM);
            } else {
              rentInv = rentInv * (1 + rOppM);
              buyExtraInv = buyExtraInv * (1 + rOppM) + (-netAdvantageRent);
            }
          }
          const homeVal = parseNum(rb.price, 0) * Math.pow(1 + appRate / 100, yrs);
          let remLoan = loanTr;
          for (let i = 0; i < Math.min(mths, nM); i++) {
            const interestM = remLoan * rM;
            remLoan = Math.max(0, remLoan - (pmtTr - interestM));
          }
          const buyNw = Math.max(0, homeVal - remLoan + buyExtraInv);
          return { rentInv: Math.round(rentInv), buyNw: Math.round(buyNw) };
        };
        const h5 = calcHorizon(5);
        const h10 = calcHorizon(10);
        nwEl.innerHTML = `
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <div class="font-bold text-olive-900 dark:text-brass-300">Tài sản ròng dự kiến sau 5 năm (Lãi cơ hội ${oppRate}%/năm):</div>
              <div class="text-stone-700 dark:text-olive-200 mt-0.5">Mua NOXH (giá nhà ${appRate}%/năm, phí ${maintPct}%/năm): <strong>${h5.buyNw.toLocaleString('vi-VN')} tr</strong> · Thuê + Đầu tư DCA: <strong>${h5.rentInv.toLocaleString('vi-VN')} tr</strong></div>
            </div>
            <div>
              <div class="font-bold text-olive-900 dark:text-brass-300">Tài sản ròng dự kiến sau 10 năm:</div>
              <div class="text-stone-700 dark:text-olive-200 mt-0.5">Mua NOXH: <strong>${h10.buyNw.toLocaleString('vi-VN')} tr</strong> · Thuê + Đầu tư DCA: <strong>${h10.rentInv.toLocaleString('vi-VN')} tr</strong></div>
            </div>
            <div class="sm:col-span-2 text-[11px] text-stone-500 dark:text-olive-300">Giá trị nhà là giá trị sổ sách ước tính; mô phỏng giả định tiền thuê nhà giữ ổn định trong kỳ. Nhà ở xã hội chỉ được bán lại sau tối thiểu 5 năm và theo điều kiện của Luật Nhà ở 2023 (đối tượng mua, giá, nghĩa vụ tài chính) — tính thanh khoản thấp hơn nhà thương mại.</div>
          </div>
        `;
      }
    }

    function renderRebalancer() {
      const h = state.holdings;
      setInputIfNotFocused('holdCash', h.cash);
      setInputIfNotFocused('holdGold', h.gold);
      setInputIfNotFocused('holdEtf', h.etf);
      setInputIfNotFocused('holdStock', h.stock);

      const vals = [Math.max(0, Number(h.cash) || 0), Math.max(0, Number(h.gold) || 0), Math.max(0, Number(h.etf) || 0), Math.max(0, Number(h.stock) || 0)];
      const total = vals.reduce((a, b) => a + b, 0);
      const targets = RISK_PROFILES[state.invest.riskProfile] || RISK_PROFILES.balanced;

      const out = document.getElementById('rebalanceOutput');
      if (!out) return;
      if (total <= 0) {
        out.innerHTML = '<div class="md:col-span-4 text-xs text-stone-400 italic text-center py-2">Nhập số dư các kênh lớn hơn 0 để tính mức cần tái cân bằng.</div>';
        return;
      }

      out.innerHTML = targets.map((t, i) => {
        const curVal = vals[i];
        const curPct = (curVal / total) * 100;
        const diffPct = curPct - t.pct;
        const targetVal = total * (t.pct / 100);
        const deltaVal = targetVal - curVal;
        let actionHtml = '<span class="text-emerald-700 dark:text-emerald-400 font-bold">✓ Cân bằng (lệch ≤ 5%)</span>';
        if (Math.abs(diffPct) > 5) {
          actionHtml = deltaVal > 0
            ? `<span class="text-olive-800 dark:text-brass-300 font-bold">↑ Mua thêm ~${deltaVal.toFixed(1).replace('.', ',')} tr</span>`
            : `<span class="text-amber-700 dark:text-amber-300 font-bold">↓ Giảm / Chốt lời ~${Math.abs(deltaVal).toFixed(1).replace('.', ',')} tr</span>`;
        }
        return `
          <div class="p-3.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-1">
            <div class="font-bold text-olive-900 dark:text-white">${t.name}</div>
            <div class="text-stone-600 dark:text-olive-300">Hiện tại: <strong>${curPct.toFixed(1)}%</strong> (Mục tiêu: ${t.pct}%)</div>
            <div>${actionHtml}</div>
          </div>
        `;
      }).join('');
    }

    function renderNetWorth() {
      const hist = state.netWorthHistory || [];
      const isDark = !!state.darkMode;
      const latest = hist.length ? (hist[hist.length - 1].assets - hist[hist.length - 1].debt) : 0;
      const badge = document.getElementById('currentNetWorthBadge');
      if (badge) badge.textContent = `Tài sản ròng: ${latest.toLocaleString('vi-VN')} tr đ`;
      if (typeof renderUnifiedFinanceSummary === 'function') renderUnifiedFinanceSummary();

      const canvas = document.getElementById('netWorthChart');
      if (!canvas || typeof Chart === 'undefined' || !isTabVisible('invest')) return;
      if (netWorthChartInstance) netWorthChartInstance.destroy();

      netWorthChartInstance = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: hist.map(x => x.label),
          datasets: [
            {
              label: 'Tài sản ròng (triệu đ)',
              data: hist.map(x => Math.round((Number(x.assets) || 0) - (Number(x.debt) || 0))),
              backgroundColor: isDark ? '#c59b38' : '#1e3a2f',
              borderRadius: 6
            },
            {
              label: 'Tổng nợ vay (triệu đ)',
              data: hist.map(x => Math.round(Number(x.debt) || 0)),
              backgroundColor: '#ef4444',
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: isDark ? '#e2eae4' : '#1c2420', font: { size: 11 } } }
          },
          scales: {
            x: { ticks: { color: isDark ? '#9cb8a6' : '#57534e' } },
            y: { beginAtZero: true, ticks: { color: isDark ? '#9cb8a6' : '#57534e', callback: v => v + ' tr' } }
          }
        }
      });
    }
    // [QUARTER_PLANS moved to modular js/content_*.js in v11]
    // [LEARNING_TRACKS moved to modular js/content_*.js in v11]
    // [PREMARITAL_ITEMS moved to modular js/content_*.js in v11]
    // [BURNOUT_ITEMS moved to modular js/content_*.js in v11]


    function renderLifeDeep() {
      const pmList = document.getElementById('premaritalList');
      const pmBadge = document.getElementById('premaritalBadge');
      if (pmList) {
        const done = PREMARITAL_ITEMS.filter(i => state.premaritalChecks[i.id]).length;
        if (pmBadge) pmBadge.textContent = `${done}/${PREMARITAL_ITEMS.length} đã thống nhất`;
        pmList.innerHTML = PREMARITAL_ITEMS.map(i => {
          const chk = !!state.premaritalChecks[i.id];
          return `
            <label class="flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer ${chk ? 'bg-olive-50 dark:bg-olive-800/40 border-olive-200 dark:border-olive-700' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
              <input type="checkbox" data-pm-id="${i.id}" ${chk ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded text-olive-800">
              <div class="space-y-1 flex-1">
                <div class="${chk ? 'line-through text-stone-400 dark:text-olive-400' : 'text-stone-700 dark:text-olive-200'} leading-relaxed">${i.text}</div>
                ${i.script ? `<div class="text-[11px] italic text-olive-700 dark:text-brass-300/90">${i.script}</div>` : ''}
              </div>
            </label>
          `;
        }).join('');
      }

      const boList = document.getElementById('burnoutList');
      const boVerdict = document.getElementById('burnoutVerdict');
      if (boList) {
        const count = BURNOUT_ITEMS.filter(i => state.burnoutChecks[i.id]).length;
        boList.innerHTML = BURNOUT_ITEMS.map(i => {
          const chk = !!state.burnoutChecks[i.id];
          return `
            <label class="flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer ${chk ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
              <input type="checkbox" data-bo-id="${i.id}" ${chk ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded text-amber-600">
              <span class="text-stone-700 dark:text-olive-200 leading-relaxed">${i.text}</span>
            </label>
          `;
        }).join('');
        if (boVerdict) {
          if (count <= 1) {
            boVerdict.className = 'p-3.5 rounded-xl border text-xs leading-relaxed bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200';
            boVerdict.innerHTML = '<strong>✓ Nhịp năng lượng ổn định (0–1/5):</strong> Bạn đang kiểm soát tốt cân bằng giữa công việc Z181 và đời sống cá nhân.';
          } else if (count <= 3) {
            boVerdict.className = 'p-3.5 rounded-xl border text-xs leading-relaxed bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700 text-amber-900 dark:text-amber-200';
            boVerdict.innerHTML = `<strong>△ Cảnh báo quá tải sớm (${count}/5):</strong> Giảm tải 50% khối lượng tự học buổi tối trong 5 ngày tới, ngủ đủ 7,5 giờ và vận động nhẹ ngoài trời cuối tuần.`;
          } else {
            boVerdict.className = 'p-3.5 rounded-xl border text-xs leading-relaxed bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700 text-red-900 dark:text-red-200';
            boVerdict.innerHTML = `<strong>⚠ Nguy cơ kiệt sức cao (${count}/5):</strong> Tạm dừng toàn bộ mục tiêu phụ ngoài giờ trong 1 tuần, cân nhắc xin nghỉ 1–2 ngày phép năm để phục hồi giấc ngủ và thể lực.`;
          }
        }
        if (typeof renderBurnoutRecoveryV12 === 'function') renderBurnoutRecoveryV12();
      }
    }

    function renderRoiCalc() {
      const r = state.roiCalc;
      setInputIfNotFocused('roiCost', r.cost);
      setInputIfNotFocused('roiHours', r.hours);
      setInputIfNotFocused('roiHourlyRate', r.hourlyRate);
      setInputIfNotFocused('roiScrap', r.scrap);
      setInputIfNotFocused('roiBatches', r.batches);

      const costTr = Math.max(0, Number(r.cost) || 0);
      const laborPerBatchTr = (Math.max(0, Number(r.hours) || 0) * Math.max(0, Number(r.hourlyRate) || 0)) / 1000;
      const scrapPerBatchTr = Math.max(0, Number(r.scrap) || 0);
      const batches = Math.max(1, Number(r.batches) || 1);
      const annualGainTr = (laborPerBatchTr + scrapPerBatchTr) * batches;
      const roiPct = costTr > 0 ? Math.round(((annualGainTr - costTr) / costTr) * 100) : 0;
      const paybackMonths = annualGainTr > 0 ? (costTr / (annualGainTr / 12)) : 0;

      document.getElementById('roiOutputGrid').innerHTML = `
        <div class="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700">
          <div class="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">Giá trị làm lợi / năm</div>
          <div class="text-base font-extrabold text-emerald-800 dark:text-emerald-200 mt-0.5">${annualGainTr.toFixed(1).replace('.', ',')} triệu đ</div>
          <div class="text-[11px] text-stone-500 dark:text-olive-300">Tiết kiệm ${(laborPerBatchTr + scrapPerBatchTr).toFixed(2).replace('.', ',')} tr/lô × ${batches} lô</div>
        </div>
        <div class="p-3.5 rounded-xl bg-brass-50 dark:bg-brass-500/10 border border-brass-200 dark:border-brass-500/30">
          <div class="text-[11px] text-brass-700 dark:text-brass-300 font-semibold">Tỷ suất hoàn vốn (ROI năm 1)</div>
          <div class="text-base font-extrabold text-brass-700 dark:text-brass-300 mt-0.5">${costTr > 0 ? roiPct + '%' : 'Không tốn vốn'}</div>
          <div class="text-[11px] text-stone-500 dark:text-olive-300">Chi phí đầu tư ban đầu: ${costTr} tr đ</div>
        </div>
        <div class="p-3.5 rounded-xl bg-olive-50 dark:bg-olive-800/40 border border-olive-200 dark:border-olive-700">
          <div class="text-[11px] text-olive-700 dark:text-brass-300 font-semibold">Thời gian hoàn vốn</div>
          <div class="text-base font-extrabold text-olive-900 dark:text-white mt-0.5">${costTr === 0 ? (annualGainTr > 0 ? 'Ngay lập tức' : 'Chưa phát sinh lợi ích') : (annualGainTr > 0 ? paybackMonths.toFixed(1).replace('.', ',') + ' tháng' : 'Chưa hoàn vốn')}</div>
          <div class="text-[11px] text-stone-500 dark:text-olive-300">Số liệu thuyết phục Hội đồng Sao Mai</div>
        </div>
      `;
    }

    function renderQuarterAndLearning() {
      const q = state.activeQuarter || 'q1';
      document.querySelectorAll('.q-btn').forEach(btn => {
        const act = btn.dataset.q === q;
        btn.classList.toggle('bg-olive-800', act);
        btn.classList.toggle('text-white', act);
        btn.classList.toggle('text-stone-600', !act);
        btn.classList.toggle('dark:text-olive-300', !act);
      });
      const qEl = document.getElementById('quarterTaskList');
      if (qEl) {
        qEl.innerHTML = (QUARTER_PLANS[q] || QUARTER_PLANS.q1).map(item => {
          const chk = !!state.quarterChecks[item.id];
          return `
            <label class="flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer ${chk ? 'bg-olive-50 dark:bg-olive-800/40 border-olive-300 dark:border-olive-600' : 'bg-stone-50 dark:bg-olive-950/50 border-stone-200 dark:border-olive-800'}">
              <input type="checkbox" data-qt-id="${item.id}" ${chk ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded text-olive-800">
              <span class="${chk ? 'line-through text-stone-400 dark:text-olive-400' : 'text-stone-700 dark:text-olive-200'} leading-relaxed">${item.text}</span>
            </label>
          `;
        }).join('');
      }

      const tr = state.activeTrack || 'tech';
      document.querySelectorAll('.track-btn').forEach(btn => {
        const act = btn.dataset.track === tr;
        btn.classList.toggle('bg-olive-800', act);
        btn.classList.toggle('text-white', act);
        btn.classList.toggle('text-stone-600', !act);
        btn.classList.toggle('dark:text-olive-300', !act);
      });
      const lEl = document.getElementById('learningRoadmapGrid');
      if (lEl) {
        const dynTracks = getDynamicLearningTracks(new Date().getFullYear());
        lEl.innerHTML = (dynTracks[tr] || dynTracks.tech).map(col => `
          <div class="p-4 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-2.5">
            <div class="font-bold text-sm text-olive-900 dark:text-brass-300">${col.year}</div>
            <div class="space-y-2">
              ${col.items.map(it => {
                const chk = !!state.learningChecks[it.id];
                return `
                  <label class="flex items-start gap-2 cursor-pointer">
                    <input type="checkbox" data-lr-id="${it.id}" ${chk ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded text-olive-800">
                    <span class="${chk ? 'line-through text-stone-400 dark:text-olive-500' : 'text-stone-700 dark:text-olive-200'} leading-relaxed">${it.text}</span>
                  </label>
                `;
              }).join('')}
            </div>
          </div>
        `).join('');
      }
    }

    function renderLumpSum() {
      const ls = state.lumpSum;
      setInputIfNotFocused('lumpSumInput', ls.amountTr);
      setInputIfNotFocused('lumpSumMode', ls.mode);

      const amt = Math.max(0, Number(ls.amountTr) || 0);
      const split = ls.mode === 'tet' ? { inv: 50, fam: 30, self: 20 } : { inv: 70, fam: 15, self: 15 };
      document.getElementById('lumpSumBreakdown').innerHTML = `
        <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700">
          <div class="text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-300">Đầu tư / Tích lũy (${split.inv}%)</div>
          <div class="text-sm font-extrabold text-emerald-800 dark:text-emerald-200 mt-0.5">${(amt * split.inv / 100).toFixed(1).replace('.', ',')} tr đ</div>
        </div>
        <div class="p-3 rounded-xl bg-brass-50 dark:bg-brass-500/10 border border-brass-200 dark:border-brass-500/30">
          <div class="text-[10px] font-semibold uppercase text-brass-700 dark:text-brass-300">Biếu gia đình (${split.fam}%)</div>
          <div class="text-sm font-extrabold text-brass-700 dark:text-brass-300 mt-0.5">${(amt * split.fam / 100).toFixed(1).replace('.', ',')} tr đ</div>
        </div>
        <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/60 border border-stone-200 dark:border-olive-800">
          <div class="text-[10px] font-semibold uppercase text-stone-500 dark:text-olive-300">Tự thưởng (${split.self}%)</div>
          <div class="text-sm font-extrabold text-olive-900 dark:text-white mt-0.5">${(amt * split.self / 100).toFixed(1).replace('.', ',')} tr đ</div>
        </div>
      `;
    }

    // ==================== CAREER ROADMAP ====================
    function renderCareer() {
      const toggle = document.getElementById('earlyPromoToggle');
      if (toggle) toggle.checked = !!state.earlyPromotion;
      const shift = state.earlyPromotion ? -1 : 0;

      const timeline = document.getElementById('rankTimeline');
      if (timeline) {
        const curRank = (state.profile || {}).rank || 'Thượng úy';
        const curRankIdx = Math.max(0, RANK_LADDER.findIndex(r => r.rank === curRank));
        const baseStartY = Number(((state.profile || {}).promoMonth || '2025-06').split('-')[0]) || 2025;
        const birthY = Number((state.profile || {}).birthYear) || 2000;
        const computedYears = new Array(RANK_LADDER.length).fill(baseStartY);
        let ry = baseStartY;
        for (let i = curRankIdx + 1; i < RANK_LADDER.length; i++) {
          // v13.5: thăng quân hàm trước niên hạn chỉ áp dụng cho LẦN thăng kế tiếp, không cộng dồn mọi cấp
          ry += Math.max(1, (RANK_LADDER[i - 1].yearsToNext || 4) + (i === curRankIdx + 1 ? shift : 0));
          computedYears[i] = ry;
        }
        let by = baseStartY;
        for (let i = curRankIdx - 1; i >= 0; i--) {
          by -= (RANK_LADDER[i].yearsToNext || 3);
          computedYears[i] = by;
        }
        timeline.innerHTML = RANK_LADDER.map((rawItem, idx) => {
          const item = { ...rawItem, current: idx === curRankIdx };
          const adjYear = computedYears[idx];
          const adjAge = Math.max(20, adjYear - birthY);
          return `
            <div class="p-4 rounded-xl border ${item.current ? 'bg-olive-900 text-white border-olive-800 shadow-md' : 'bg-stone-50 dark:bg-olive-950/50 text-stone-800 dark:text-olive-100 border-stone-200 dark:border-olive-800'} space-y-2 flex flex-col justify-between">
              <div class="space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-extrabold text-base ${item.current ? 'text-brass-300' : 'text-olive-900 dark:text-white'}">${item.rank}</span>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${item.current ? 'bg-brass-500/20 text-brass-200' : 'bg-olive-100 dark:bg-olive-800 text-olive-800 dark:text-brass-300'}">${adjYear} · ${adjAge} tuổi</span>
                </div>
                <div class="text-xs ${item.current ? 'text-brass-400' : 'text-brass-600 dark:text-brass-400'} font-semibold tracking-wide">${item.stars}</div>
                <p class="text-xs ${item.current ? 'text-olive-100' : 'text-stone-600 dark:text-olive-300'} leading-relaxed pt-1">${item.note}</p>
              </div>
              <div class="pt-2.5 mt-2 border-t ${item.current ? 'border-olive-700' : 'border-stone-200 dark:border-olive-800'} flex items-center justify-between text-xs">
                <span class="${item.current ? 'text-olive-200' : 'text-stone-500 dark:text-olive-400'}">Hệ số <strong>${item.coeff.toFixed(2).replace('.', ',')}</strong></span>
                <span class="font-bold ${item.current ? 'text-white' : 'text-olive-900 dark:text-white'}">${formatVnd(Math.round(item.coeff * parseNum((state.policy || DEFAULT_STATE.policy).baseSalaryUnit, BASE_SALARY_UNIT_DEFAULT)))}</span>
              </div>
            </div>
          `;
        }).join('');
      }

      const checkedCount = CAREER_MILESTONES.filter(m => state.careerChecklist[m.id]).length;
      const pct = Math.round((checkedCount / CAREER_MILESTONES.length) * 100);
      document.getElementById('careerProgressLabel').textContent = `${checkedCount}/${CAREER_MILESTONES.length} mục tiêu (${pct}%)`;
      document.getElementById('careerProgressBar').style.width = pct + '%';

      const grid = document.getElementById('careerChecklistGrid');
      if (grid) {
        grid.innerHTML = CAREER_MILESTONES.map(m => {
          const checked = !!state.careerChecklist[m.id];
          return `
            <label class="flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${checked ? 'bg-olive-50 dark:bg-olive-800/50 border-olive-300 dark:border-olive-600' : 'bg-white dark:bg-olive-950/40 border-stone-200 dark:border-olive-800 hover:bg-stone-50 dark:hover:bg-olive-800/30'}">
              <input type="checkbox" data-career-id="${m.id}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded text-olive-800">
              <div class="space-y-1">
                <div class="text-[10px] font-bold uppercase tracking-wider text-brass-700 dark:text-brass-400">${m.pillar}</div>
                <div class="text-xs sm:text-sm font-medium ${checked ? 'text-olive-900 dark:text-white' : 'text-stone-700 dark:text-olive-200'}">${m.title}</div>
              </div>
            </label>
          `;
        }).join('');
      }
      renderAnnualPortfolio();
      updateOverviewKpis();
    }

    // ==================== SAVING, EXPENSES & BIG GOALS ====================
    function renderBudget() {
      const b = state.budget;
      const sal = computeNetSalary();

      const rankSel = document.getElementById('inputRankCoeff');
      if (rankSel && document.activeElement !== rankSel) rankSel.value = Number(b.rankCoeff || 5.00).toFixed(2);
      setInputIfNotFocused('inputBaseSalary', b.baseSalary);
      setInputIfNotFocused('inputServiceYears', b.serviceYears);
      setInputIfNotFocused('inputPositionAllowance', b.positionAllowance || 0);
      setInputIfNotFocused('inputAllowances', b.allowances);
      setInputIfNotFocused('inputBonus', b.bonus);
      document.getElementById('toggleBhxh').checked = !!b.deductBhxh;
      const pitToggle = document.getElementById('togglePit');
      if (pitToggle) pitToggle.checked = !!b.deductPit;
      setInputIfNotFocused('inputDependents', b.dependents || 0);
      setInputIfNotFocused('inputEmergencyNow', b.currentEmergency);

      const uNote = document.getElementById('lblBaseUnitNote');
      if (uNote) uNote.textContent = `× ${(((state.policy || {}).baseSalaryUnit || 2530000) / 1000000).toFixed(2).replace('.', ',')} tr`;
      document.getElementById('lblSeniorityPct').textContent = `${sal.seniorityPct}%`;
      document.getElementById('calcSeniorityAmt').textContent = `+${formatVnd(sal.seniorityAmt)}`;
      document.getElementById('calcBhxhAmt').textContent = `-${formatVnd(sal.bhxhAmt)}`;
      const pitEl = document.getElementById('calcPitAmt');
      if (pitEl) pitEl.textContent = `-${formatVnd(sal.pitAmt)}`;

      document.querySelectorAll('.preset-btn').forEach(btn => {
        const active = btn.dataset.preset === b.preset;
        btn.classList.toggle('bg-olive-800', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('border-olive-800', active);
        btn.classList.toggle('bg-white', !active);
        btn.classList.toggle('dark:bg-olive-950/60', !active);
        btn.classList.toggle('text-stone-700', !active);
        btn.classList.toggle('dark:text-olive-200', !active);
        btn.classList.toggle('border-stone-200', !active);
        btn.classList.toggle('dark:border-olive-700', !active);
      });

      const preset = BUDGET_PRESETS[b.preset] || BUDGET_PRESETS.accelerate;
      const amtNeed = sal.netTotal * (preset.need / 100);
      const amtWant = sal.netTotal * (preset.want / 100);
      const amtSave = sal.netTotal * (preset.save / 100);

      document.getElementById('totalIncomeDisplay').textContent = formatVnd(sal.netTotal);
      document.getElementById('pctNeed').textContent = preset.need;
      document.getElementById('pctWant').textContent = preset.want;
      document.getElementById('pctSave').textContent = preset.save;
      document.getElementById('amtNeed').textContent = formatVnd(amtNeed);
      document.getElementById('amtWant').textContent = formatVnd(amtWant);
      document.getElementById('amtSave').textContent = formatVnd(amtSave);

      const efTarget = Math.max(1, amtNeed * 6);
      const efNow = Math.max(0, Number(b.currentEmergency) || 0);
      const efPct = Math.min(100, Math.round((efNow / efTarget) * 100));
      document.getElementById('efTargetBadge').textContent = formatVnd(efTarget);
      document.getElementById('efProgressBar').style.width = efPct + '%';

      const statusEl = document.getElementById('efStatusText');
      if (efNow >= efTarget) {
        statusEl.textContent = `✓ Bạn đã hoàn thành 100% quỹ dự phòng! Toàn bộ ${formatShortMillion(amtSave)}/tháng có thể đưa vào đầu tư tích sản.`;
      } else if (amtSave > 0) {
        const monthsLeft = Math.ceil((efTarget - efNow) / amtSave);
        statusEl.textContent = `Đạt ${efPct}% mục tiêu. Với mức tích lũy ${formatShortMillion(amtSave)}/tháng, cần khoảng ${monthsLeft} tháng nữa để hoàn thiện quỹ dự phòng.`;
      } else {
        statusEl.textContent = 'Hãy nhập mức thu nhập lớn hơn 0 để tính thời gian hoàn thành quỹ dự phòng.';
      }

      const canvas = document.getElementById('budgetChart');
      const isDark = !!state.darkMode;
      if (canvas && typeof Chart !== 'undefined' && isTabVisible('saving')) {
        if (budgetChartInstance) budgetChartInstance.destroy();
        budgetChartInstance = new Chart(canvas, {
          type: 'doughnut',
          data: {
            labels: [`Thiết yếu (${preset.need}%)`, `Linh hoạt (${preset.want}%)`, `Tích lũy & Đầu tư (${preset.save}%)`],
            datasets: [{
              data: [Math.round(amtNeed), Math.round(amtWant), Math.round(amtSave)],
              backgroundColor: ['#1e3a2f', '#c59b38', '#15803d'],
              borderWidth: 2,
              borderColor: isDark ? '#142921' : '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '64%',
            plugins: {
              legend: { position: 'bottom', labels: { color: isDark ? '#e2eae4' : '#1c2420', font: { size: 12 }, padding: 14 } },
              tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${formatVnd(ctx.raw)}` } }
            }
          }
        });
      }

      renderExpenses(amtNeed, amtWant, amtSave);
      renderBigGoals(amtSave);
      renderRentBuy();
      if (typeof renderFloatingShockAndDualIncome === 'function') renderFloatingShockAndDualIncome();
      if (typeof renderUnifiedFinanceSummary === 'function') renderUnifiedFinanceSummary();
      updateOverviewKpis();
    }

    function getExpenseMonth(dateStr) {
      if (!dateStr) return getCurrentMonthKey();
      if (/^\d{4}-\d{2}/.test(dateStr)) return dateStr.slice(0, 7);
      const m = dateStr.match(/(\d{2})\/(\d{4})/);
      return m ? `${m[2]}-${m[1]}` : getCurrentMonthKey();
    }

    function renderExpenses(limitNeed, limitWant, limitSave) {
      const rawSel = (typeof state.selectedExpenseMonth === 'string' && /^\d{4}-\d{2}$/.test(state.selectedExpenseMonth)) ? state.selectedExpenseMonth : '';
      const selMonth = rawSel || getCurrentMonthKey();
      const safeMonth = escapeHtml(selMonth);
      const monthInput = document.getElementById('expenseMonthFilter');
      if (monthInput) monthInput.value = selMonth;

      const prevMonth = getPrevMonthKey(selMonth);
      const monthItems = state.expenses.filter(ex => getExpenseMonth(ex.date) === selMonth);
      const prevItems = state.expenses.filter(ex => getExpenseMonth(ex.date) === prevMonth);

      const sums = { need: 0, want: 0, save: 0 };
      monthItems.forEach(ex => { if (sums[ex.cat] !== undefined) sums[ex.cat] += Number(ex.amount) || 0; });
      const curSpend = sums.need + sums.want;
      const prevSpend = prevItems.filter(ex => ex.cat !== 'save').reduce((a, e) => a + (Number(e.amount) || 0), 0);

      const momEl = document.getElementById('expMomCompare');
      if (momEl) {
        if (prevSpend > 0) {
          const diff = curSpend - prevSpend;
          const sign = diff > 0 ? '+' : '';
          const cls = diff > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400';
          momEl.innerHTML = `Tháng <strong>${safeMonth}</strong> · Chi tiêu: <strong class="money-sensitive">${formatVnd(curSpend)}</strong> (<span class="${cls} font-semibold money-sensitive">${sign}${formatVnd(diff)}</span> so với ${escapeHtml(prevMonth)}).`;
        } else {
          momEl.innerHTML = `Đang xem sổ tháng <strong>${safeMonth}</strong> (${monthItems.length} khoản ghi) — tự động tách riêng từng tháng.`;
        }
      }

      const barsEl = document.getElementById('expenseSummaryBars');
      if (barsEl) {
        const rows = [
          { key: 'need', label: 'Thiết yếu', spent: sums.need, limit: Math.max(1, limitNeed) },
          { key: 'want', label: 'Linh hoạt', spent: sums.want, limit: Math.max(1, limitWant) },
          { key: 'save', label: 'Đã chuyển Tích lũy', spent: sums.save, limit: Math.max(1, limitSave) }
        ];
        barsEl.innerHTML = rows.map(r => {
          const pct = Math.round((r.spent / r.limit) * 100);
          const over = r.key !== 'save' && r.spent > r.limit;
          const barColor = over ? 'bg-red-500' : (r.key === 'save' ? 'bg-emerald-600' : 'bg-olive-700 dark:bg-brass-500');
          return `
            <div class="space-y-1">
              <div class="flex justify-between">
                <span class="font-semibold text-stone-700 dark:text-olive-200">${r.label}</span>
                <span class="money-sensitive ${over ? 'text-red-600 dark:text-red-400 font-bold' : 'text-stone-600 dark:text-olive-300'}">${formatVnd(r.spent)} / ${formatVnd(r.limit)} (${pct}%)</span>
              </div>
              <div class="w-full bg-stone-100 dark:bg-olive-950 h-1.5 rounded-full overflow-hidden">
                <div class="${barColor} h-full rounded-full transition-all" style="width: ${Math.min(100, pct)}%"></div>
              </div>
            </div>
          `;
        }).join('');
      }

      const topEl = document.getElementById('expenseTopSubCats');
      if (topEl) {
        const subMap = {};
        monthItems.filter(e => e.cat !== 'save').forEach(e => {
          const k = e.subCat || 'Khác';
          subMap[k] = (subMap[k] || 0) + (Number(e.amount) || 0);
        });
        const sortedSubs = Object.entries(subMap).sort((a, b) => b[1] - a[1]).slice(0, 3);
        const totalOut = Object.values(subMap).reduce((a, b) => a + b, 0);
        if (sortedSubs.length > 0 && totalOut > 0) {
          topEl.classList.remove('hidden');
          topEl.innerHTML = `<div class="font-bold text-olive-900 dark:text-brass-300">Top 3 nhóm chi tiêu lớn nhất tháng ${safeMonth}:</div>` +
            sortedSubs.map(([k, v], i) => {
              const p = Math.round((v / totalOut) * 100);
              return `<div class="flex items-center justify-between gap-2"><span>${i + 1}. <strong>${escapeHtml(k)}</strong></span><span class="money-sensitive font-semibold text-olive-800 dark:text-olive-100">${formatVnd(v)} (${p}%)</span></div>`;
            }).join('');
        } else {
          topEl.classList.add('hidden');
        }
      }

      const listEl = document.getElementById('expenseList');
      if (listEl) {
        if (monthItems.length === 0) {
          listEl.innerHTML = `<div class="text-xs text-stone-400 dark:text-olive-400 italic text-center py-3">Chưa có khoản chi nào trong tháng ${safeMonth}. Hãy ghi khoản chi phía trên hoặc bấm nút + góc dưới!</div>`;
        } else {
          const catNames = { need: 'Thiết yếu', want: 'Linh hoạt', save: 'Tích lũy' };
          listEl.innerHTML = monthItems.slice().reverse().map(ex => `
            <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200/80 dark:border-olive-800 text-xs">
              <div class="min-w-0">
                <div class="font-semibold text-stone-800 dark:text-olive-100 truncate">${escapeHtml(ex.note)}</div>
                <div class="text-[10px] text-stone-500 dark:text-olive-400">${ex.date} · ${catNames[ex.cat] || 'Khác'}${ex.subCat ? ` · <span class="font-semibold text-olive-700 dark:text-brass-300">${escapeHtml(ex.subCat)}</span>` : ''}</div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="font-bold text-olive-900 dark:text-brass-300 money-sensitive">${formatVnd(ex.amount)}</span>
                <button type="button" data-del-exp="${ex.id}" class="text-stone-400 hover:text-red-500 font-bold px-1" title="Xóa">×</button>
              </div>
            </div>
          `).join('');
        }
      }
    }

    function renderBigGoals(monthlySaveBudget) {
      const container = document.getElementById('bigGoalsList');
      if (!container) return;
      if (state.bigGoals.length === 0) {
        container.innerHTML = '<div class="md:col-span-2 text-xs text-stone-400 dark:text-olive-400 italic text-center py-3">Chưa có mục tiêu tài chính nào.</div>';
        return;
      }

      // v13.5: các mục tiêu chạy SONG SONG cùng dùng chung ngân sách tích lũy → xét khả thi theo tổng cộng dồn,
      // ưu tiên mục tiêu có hạn gần nhất trước.
      const needOf = g => (Math.max(0, (Math.max(1, Number(g.targetTr) || 1)) - Math.max(0, Number(g.savedTr) || 0)) * 1000000) / Math.max(1, Number(g.months) || 1);
      const order = [...state.bigGoals].sort((a, b) => (Number(a.months) || 0) - (Number(b.months) || 0));
      const cumNeed = {};
      let run = 0;
      order.forEach(g => { run += needOf(g); cumNeed[g.id] = run; });
      const totalNeed = run;
      const budgetOk = totalNeed <= monthlySaveBudget;
      const summaryHtml = `
        <div class="md:col-span-2 p-3 rounded-xl border text-xs ${budgetOk ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700/40 text-amber-900 dark:text-amber-200'}">
          Tổng cần trích cho <strong>${state.bigGoals.length}</strong> mục tiêu cùng lúc: <strong class="money-sensitive">${formatShortMillion(totalNeed)}/tháng</strong> · Ngân sách tích lũy hiện có: <strong class="money-sensitive">${formatShortMillion(monthlySaveBudget)}/tháng</strong>
          ${budgetOk ? ' → đủ cho tất cả.' : ` → thiếu <strong class="money-sensitive">${formatShortMillion(totalNeed - monthlySaveBudget)}/tháng</strong>; cân nhắc giãn thời hạn hoặc xếp thứ tự ưu tiên.`}
        </div>`;

      container.innerHTML = summaryHtml + state.bigGoals.map(g => {
        const target = Math.max(1, Number(g.targetTr) || 1);
        const saved = Math.max(0, Number(g.savedTr) || 0);
        const months = Math.max(1, Number(g.months) || 1);
        const remainTr = Math.max(0, target - saved);
        const needPerMonthVnd = (remainTr * 1000000) / months;
        const pct = Math.min(100, Math.round((saved / target) * 100));
        const feasible = remainTr === 0 || (cumNeed[g.id] || needPerMonthVnd) <= monthlySaveBudget;

        return `
          <div class="p-3.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-2 text-xs">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="font-bold text-olive-900 dark:text-white text-sm">${escapeHtml(g.title)}</div>
                <div class="text-[11px] text-stone-500 dark:text-olive-300">Mục tiêu: <strong>${target} triệu đ</strong> trong <strong>${months} tháng</strong></div>
              </div>
              <button type="button" data-del-goal="${g.id}" class="text-stone-400 hover:text-red-500 font-bold px-1" title="Xóa mục tiêu">×</button>
            </div>
            <div class="w-full bg-stone-200 dark:bg-olive-900 h-2 rounded-full overflow-hidden">
              <div class="bg-brass-500 h-full rounded-full transition-all" style="width: ${pct}%"></div>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <span class="text-stone-600 dark:text-olive-300">Đã có: <strong>${saved} tr</strong> (${pct}%)</span>
              <span class="font-bold ${feasible ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}">Cần trích: ${formatShortMillion(needPerMonthVnd)}/tháng${feasible ? '' : ' · vượt ngân sách khi cộng dồn'}</span>
            </div>
            <div class="flex items-center gap-2 pt-1">
              <button type="button" data-add-goal-save="${g.id}" class="px-2.5 py-1 rounded-lg bg-olive-100 dark:bg-olive-800 hover:bg-olive-200 text-olive-800 dark:text-olive-100 font-semibold text-[11px]">+ Nạp thêm 5 triệu</button>
            </div>
          </div>
        `;
      }).join('');
    }

    // ==================== INVESTING, STRESS-TEST & ANTI-SCAM ====================
    function renderInvest() {
      const inv = state.invest;
      const isDark = !!state.darkMode;
      const init = Math.max(0, Number(inv.initialVnd) || 0);
      const monthly = Math.max(0, Number(inv.monthlyVnd) || 0);
      const rate = Math.max(0, Number(inv.annualRate) || 0);
      const infl = Math.max(0, Number(inv.inflationRate) || 0);
      const years = Math.max(1, Number(inv.years) || 1);
      const stress = !!inv.stressTest;

      document.getElementById('rngInitVnd').value = init;
      document.getElementById('rngMonthlyVnd').value = monthly;
      document.getElementById('rngRate').value = rate;
      document.getElementById('rngInflation').value = infl;
      document.getElementById('rngYears').value = years;
      document.getElementById('toggleStressTest').checked = stress;
      const includeFees = inv.includeFees !== false;
      const feeToggle = document.getElementById('toggleIncludeFees');
      if (feeToggle) feeToggle.checked = includeFees;
      const effAnnualRate = includeFees ? Math.max(0, rate - Math.max(0, parseNum(inv.annualFeePct, 0.8))) : rate;

      document.getElementById('lblInitVnd').textContent = `${init} triệu đ`;
      document.getElementById('lblMonthlyVnd').textContent = `${monthly.toFixed(1).replace('.', ',')} triệu đ`;
      document.getElementById('lblRate').textContent = `${rate.toFixed(1).replace('.', ',')}%/năm`;
      document.getElementById('lblInflation').textContent = `${infl.toFixed(1).replace('.', ',')}%/năm`;
      const curAgeInv = Math.max(18, new Date().getFullYear() - (Number((state.profile || {}).birthYear) || 2000));
      document.getElementById('lblYears').textContent = `${years} năm (đến ${curAgeInv + years} tuổi)`;

      const rMonth = (effAnnualRate / 100) / 12;
      const yearLabels = ['Hiện tại'];
      const principalSeries = [Math.round(init)];
      const totalSeries = [Math.round(init)];
      const realSeries = [Math.round(init)];

      let balance = init;
      let principal = init;

      for (let y = 1; y <= years; y++) {
        for (let m = 0; m < 12; m++) {
          if (stress && y === 2 && m === 6) {
            balance = balance * 0.75; // -25% market shock mid-year 2
          }
          balance = balance * (1 + rMonth) + monthly;
          principal += monthly;
        }
        const realVal = balance / Math.pow(1 + infl / 100, y);
        yearLabels.push(`Năm ${y}`);
        principalSeries.push(Math.round(principal));
        totalSeries.push(Math.round(balance));
        realSeries.push(Math.round(realVal));
      }

      if (includeFees) {
        balance = balance * 0.999;
        if (totalSeries.length > 1) totalSeries[totalSeries.length - 1] = Math.round(balance);
        if (realSeries.length > 1) realSeries[realSeries.length - 1] = Math.round(balance / Math.pow(1 + infl / 100, years));
      }
      const finalRealExact = balance / Math.pow(1 + infl / 100, years);
      const interest = balance - principal;
      document.getElementById('resPrincipal').textContent = formatShortMillion(principal * 1000000);
      document.getElementById('resInterest').textContent = formatShortMillion(interest * 1000000);
      document.getElementById('resTotal').textContent = formatShortMillion(balance * 1000000);
      document.getElementById('resRealTotal').textContent = formatShortMillion(finalRealExact * 1000000);

      document.getElementById('stressTestNote').textContent = stress
        ? (years < 2
            ? 'Kịch bản Stress-test (-25%) xảy ra ở giữa Năm 2 — tăng thời gian đầu tư lên ≥ 2 năm để quan sát tác động.'
            : 'Đang bật kịch bản Stress-test (-25% ở Năm 2): Dù danh mục sụt mạnh ngắn hạn, việc kiên trì góp đều (DCA) vẫn giúp tài sản hồi phục và tăng trưởng tốt về dài hạn.')
        : 'Đường "Giá trị thực sau lạm phát" quy đổi tài sản tương lai về sức mua đồng tiền hôm nay.';

      const canvas = document.getElementById('investChart');
      if (canvas && typeof Chart !== 'undefined' && isTabVisible('invest')) {
        if (investChartInstance) investChartInstance.destroy();
        investChartInstance = new Chart(canvas, {
          type: 'line',
          data: {
            labels: yearLabels,
            datasets: [
              {
                label: stress ? 'Tổng danh nghĩa (có sốc -25% năm 2)' : 'Tổng danh nghĩa (có lãi kép)',
                data: totalSeries,
                borderColor: stress ? '#dc2626' : (isDark ? '#c59b38' : '#1e3a2f'),
                backgroundColor: stress ? 'rgba(220, 38, 38, 0.12)' : (isDark ? 'rgba(197, 155, 56, 0.14)' : 'rgba(30, 58, 47, 0.14)'),
                fill: true,
                tension: 0.25,
                borderWidth: 2.5,
                pointRadius: 3
              },
              {
                label: 'Giá trị thực sau lạm phát',
                data: realSeries,
                borderColor: '#15803d',
                backgroundColor: 'transparent',
                tension: 0.25,
                borderWidth: 2,
                pointRadius: 2.5
              },
              {
                label: 'Tổng vốn gốc bỏ ra',
                data: principalSeries,
                borderColor: '#9ca3af',
                backgroundColor: 'transparent',
                borderDash: [5, 5],
                tension: 0.2,
                borderWidth: 1.8,
                pointRadius: 2
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { position: 'bottom', labels: { color: isDark ? '#e2eae4' : '#1c2420', font: { size: 11 } } },
              tooltip: { callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.raw.toLocaleString('vi-VN')} triệu đ` } }
            },
            scales: {
              x: { ticks: { color: isDark ? '#9cb8a6' : '#57534e' }, grid: { color: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' } },
              y: {
                beginAtZero: true,
                ticks: { color: isDark ? '#9cb8a6' : '#57534e', callback: v => v.toLocaleString('vi-VN') + ' tr' },
                grid: { color: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' }
              }
            }
          }
        });
      }

      document.querySelectorAll('.risk-btn').forEach(btn => {
        const active = btn.dataset.risk === inv.riskProfile;
        btn.classList.toggle('bg-olive-800', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('text-stone-600', !active);
        btn.classList.toggle('dark:text-olive-300', !active);
      });

      const alloc = RISK_PROFILES[inv.riskProfile] || RISK_PROFILES.balanced;
      const allocContainer = document.getElementById('allocationBars');
      if (allocContainer) {
        allocContainer.innerHTML = alloc.map(item => `
          <div class="p-4 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-olive-900 dark:text-white">${item.name}</span>
              <span class="text-sm font-extrabold text-olive-800 dark:text-brass-300">${item.pct}%</span>
            </div>
            <div class="w-full bg-stone-200 dark:bg-olive-900 h-2 rounded-full overflow-hidden">
              <div class="${item.color} h-full rounded-full" style="width: ${item.pct}%"></div>
            </div>
            <p class="text-[11px] text-stone-600 dark:text-olive-300 leading-relaxed">${item.desc}</p>
          </div>
        `).join('');
      }

      renderScamChecklist();
      renderRebalancer();
      renderNetWorth();
    }

    function renderScamChecklist() {
      const box = document.getElementById('scamChecklist');
      const verdict = document.getElementById('scamCheckVerdict');
      if (!box) return;
      const passed = SCAM_CHECKS.filter(c => state.scamChecks[c.id]).length;
      if (verdict) {
        if (passed === SCAM_CHECKS.length) {
          verdict.textContent = '✓ Đạt 5/5 tiêu chí an toàn';
          verdict.className = 'text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300';
        } else {
          verdict.textContent = `Mới đạt ${passed}/5 tiêu chí — Hãy thận trọng`;
          verdict.className = 'text-xs font-bold px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300';
        }
      }
      box.innerHTML = SCAM_CHECKS.map(c => {
        const checked = !!state.scamChecks[c.id];
        return `
          <label class="flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer ${checked ? 'bg-emerald-50/70 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-700' : 'bg-stone-50 dark:bg-olive-950/50 border-stone-200 dark:border-olive-800'}">
            <input type="checkbox" data-scam-id="${c.id}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded text-emerald-700">
            <span class="text-stone-700 dark:text-olive-200 leading-relaxed">${c.text}</span>
          </label>
        `;
      }).join('');
    }

    // ==================== GLOBAL SEARCH & PRINT SUMMARY ====================
    function runGlobalSearch(q) {
      const resultsEl = document.getElementById('globalSearchResults');
      if (!resultsEl) return;
      const term = (q || '').trim().toLowerCase();
      const index = [
        ...LIFE_PLAYBOOKS.map(p => ({ title: p.title, sub: 'Đời sống · ' + p.badge, tab: 'life' })),
        { title: 'Nghỉ phép hằng năm (20 ngày) & Phép đặc biệt (TT 56/2025/TT-BQP)', sub: 'Đời sống · Chế độ sĩ quan', tab: 'life' },
        { title: 'BHYT thân nhân quân nhân 100% ngân sách (TT 98/2025/TT-BQP)', sub: 'Đời sống · Chế độ sĩ quan', tab: 'life' },
        ...WORK_SCENARIOS.map(s => ({ title: s.title, sub: 'Công việc Z181 · Tình huống', tab: 'work', workSub: 'skills' })),
        { title: 'Mẫu báo cáo BLUF, Đề cương sáng kiến Sao Mai, Tự kiểm điểm', sub: 'Công việc Z181 · Mẫu biểu', tab: 'work', workSub: 'templates' },
        ...getAllFlashcards().map(f => ({ title: `${f.term} — ${f.meaning}`, sub: 'Flashcard Anh ngữ · ' + f.cat, tab: 'work', workSub: 'flashcards' })),
        ...CAREER_MILESTONES.map(m => ({ title: m.title, sub: 'Thăng tiến · ' + m.pillar, tab: 'career' })),
        { title: 'Bộ tính lương thực nhận Thượng úy, thâm niên & BHXH 8%', sub: 'Tiết kiệm · Tính lương', tab: 'saving', savingSub: 'salary' },
        { title: 'Sổ ghi chi tiêu nhanh & Mục tiêu mua nhà / kết hôn', sub: 'Tiết kiệm · Quản lý chi tiêu', tab: 'saving', savingSub: 'expenses' },
        { title: 'Mô phỏng lãi kép, lạm phát, Stress-test -25% & Chống lừa đảo', sub: 'Đầu tư thông minh', tab: 'invest' },
        { title: 'Trình chấm điểm Thể lực Sĩ quan & Bộ tính ngày phép TT 56/2025', sub: 'Đời sống · Công cụ quân nhân', tab: 'life' },
        { title: 'Chăm sóc & Dự phòng Y tế Cha mẹ lớn tuổi (BHYT TT 98/2025)', sub: 'Đời sống · Gia đình', tab: 'life' },
        { title: 'Giải mã điện trở SMD, Độ rộng PCB IPC-2221, Quy đổi RF dBm & 10 lỗi hàn SMT', sub: 'Công việc Z181 · Tra cứu xưởng', tab: 'work', workSub: 'field' },
        { title: 'Checklist Nghiệm thu KCS & Thử nghiệm môi trường', sub: 'Công việc Z181 · Tra cứu xưởng', tab: 'work', workSub: 'field' },
        ...MICRO_LIBRARY.map(m => ({ title: m.title, sub: 'Micro-learning 3 phút · ' + m.tag, tab: 'work', workSub: 'manage' })),
        { title: 'Kho Chứng cứ Thi đua, Lộ trình Cao học & Khung Bài báo IMRaD', sub: 'Thăng tiến · Học thuật', tab: 'career' },
        { title: 'Checklist NOXH Lực lượng vũ trang, Tài chính 2 vợ chồng & Sốc lãi suất vay nhà', sub: 'Tiết kiệm · Mục tiêu lớn', tab: 'saving', savingSub: 'goals' },
        { title: 'Sổ Tiết Kiệm Đáo Hạn & Nhật Ký DCA Giá Vốn Trung Bình', sub: 'Đầu tư thông minh', tab: 'invest' },
        ...(typeof GRAY_ZONE_SCENARIOS !== 'undefined' ? GRAY_ZONE_SCENARIOS.map(s => ({ title: s.title, sub: 'Công việc Z181 · Vùng xám Quản lý', tab: 'work', workSub: 'skills' })) : []),
        { title: '12 Mẫu Câu Tiếng Anh Đọc Datasheet & Viết Báo Cáo Lỗi Kỹ Thuật', sub: 'Công việc Z181 · Flashcard Anh ngữ', tab: 'work', workSub: 'flashcards' },
        { title: 'Mô Phỏng Dòng Tiền Giai Đoạn Học Cao Học / Biến Động Thu Nhập', sub: 'Tiết kiệm · Mục tiêu lớn', tab: 'saving', savingSub: 'goals' },
        { title: 'Kỷ Luật DCA, Chống FOMO & Nhật Ký Quyết Định Đầu Tư (Investment Journal)', sub: 'Đầu tư thông minh · Tâm lý', tab: 'invest' }
      ];

      const matches = term ? index.filter(it => (it.title + ' ' + it.sub).toLowerCase().includes(term)) : index.slice(0, 8);
      if (matches.length === 0) {
        resultsEl.innerHTML = '<div class="text-center text-stone-400 py-4">Không tìm thấy nội dung phù hợp.</div>';
        return;
      }
      resultsEl.innerHTML = matches.slice(0, 12).map((m, idx) => `
        <button type="button" data-sr-tab="${m.tab}" data-sr-wsub="${m.workSub || ''}" data-sr-ssub="${m.savingSub || ''}" class="search-hit-btn w-full text-left p-2.5 rounded-xl bg-stone-50 dark:bg-olive-950/60 hover:bg-olive-100 dark:hover:bg-olive-800 border border-stone-200/70 dark:border-olive-800 transition-colors">
          <div class="font-semibold text-olive-900 dark:text-white">${escapeHtml(m.title)}</div>
          <div class="text-[10px] text-stone-500 dark:text-olive-300 mt-0.5">${escapeHtml(m.sub)}</div>
        </button>
      `).join('');
    }

    function openPrintSummary() {
      const sal = computeNetSalary();
      const preset = BUDGET_PRESETS[state.budget.preset] || BUDGET_PRESETS.accelerate;
      const curM = state.selectedExpenseMonth || getCurrentMonthKey();
      const totalExp = state.expenses.filter(e => getExpenseMonth(e.date) === curM && e.cat !== 'save').reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
      const checkedCareer = CAREER_MILESTONES.filter(m => state.careerChecklist[m.id]).length;
      const allFcPrint = getAllFlashcards();
      const knownFc = allFcPrint.filter(c => state.fcKnown[c.id]).length;
      const curRankPr = (state.profile || DEFAULT_STATE.profile).rank || 'Thượng úy';
      const nextRankPr = (RANK_META[curRankPr] && RANK_META[curRankPr].nextRank) ? RANK_META[curRankPr].nextRank : curRankPr;

      const _profPr = state.profile || DEFAULT_STATE.profile;
      const _titleEl = document.getElementById('printTitle');
      if (_titleEl) _titleEl.textContent = `Báo Cáo Tổng Kết Cá Nhân — ${curRankPr}${_profPr.name ? ' ' + _profPr.name : ''}`;
      document.getElementById('printDateLine').textContent = `Ngày xuất: ${getTodayKey()} · ${_profPr.dept || 'Nhà máy Z181 — TC CNQP'}`;
      document.getElementById('printSummaryBody').innerHTML = `
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/60 border border-stone-200 dark:border-olive-800">
            <div class="text-[10px] uppercase text-stone-500">Chuỗi thói quen</div>
            <div class="font-extrabold text-base mt-0.5">${computeStreak()} ngày</div>
          </div>
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/60 border border-stone-200 dark:border-olive-800">
            <div class="text-[10px] uppercase text-stone-500">Thu nhập thực nhận</div>
            <div class="font-extrabold text-base mt-0.5">${formatShortMillion(sal.netTotal)}</div>
          </div>
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/60 border border-stone-200 dark:border-olive-800">
            <div class="text-[10px] uppercase text-stone-500">Đã chi tháng này</div>
            <div class="font-extrabold text-base mt-0.5">${formatShortMillion(totalExp)}</div>
          </div>
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/60 border border-stone-200 dark:border-olive-800">
            <div class="text-[10px] uppercase text-stone-500">Sẵn sàng ${escapeHtml(nextRankPr)}</div>
            <div class="font-extrabold text-base mt-0.5">${checkedCareer}/${CAREER_MILESTONES.length} mục tiêu</div>
          </div>
        </div>
        <div class="space-y-1.5">
          <div class="font-bold text-olive-900 dark:text-brass-300">1. Sáng kiến cải tiến kỹ thuật Z181 (${state.innovations.length} mục):</div>
          <ul class="list-disc pl-5 space-y-1 text-stone-700 dark:text-olive-200">
            ${state.innovations.length ? state.innovations.map(i => `<li><strong>${escapeHtml(i.title)}</strong> (${escapeHtml(i.area)}) — <em>${escapeHtml(i.status)}</em>${i.impact ? `: ${escapeHtml(i.impact)}` : ''}</li>`).join('') : '<li>Chưa ghi nhận sáng kiến.</li>'}
          </ul>
        </div>
        <div class="space-y-1.5">
          <div class="font-bold text-olive-900 dark:text-brass-300">2. Tài chính &amp; Học tập:</div>
          <ul class="list-disc pl-5 space-y-1 text-stone-700 dark:text-olive-200">
            <li>Chiến lược phân bổ lương: <strong>${preset.label} (${preset.need}/${preset.want}/${preset.save}%)</strong> — Mục tiêu tích lũy: <strong>${formatVnd(sal.netTotal * preset.save / 100)}/tháng</strong>.</li>
            <li>Quỹ dự phòng hiện có: <strong>${formatVnd(state.budget.currentEmergency)}</strong>.</li>
            <li>Từ vựng tiếng Anh kỹ thuật đã thuộc: <strong>${knownFc}/${allFcPrint.length} thẻ</strong>.</li>
          </ul>
        </div>
      `;
      openModal('printModal');
    }

    // ==================== EVENT BINDINGS ====================
    function initEvents() {
      document.querySelectorAll('.nav-btn, .bottom-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });
      document.querySelectorAll('[data-jump]').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.jump));
      });
      document.querySelectorAll('.work-sub-btn').forEach(btn => {
        btn.addEventListener('click', () => switchWorkSubTab(btn.dataset.workSub));
      });
      document.querySelectorAll('.saving-sub-btn').forEach(btn => {
        btn.addEventListener('click', () => switchSavingSubTab(btn.dataset.savingSub));
      });

      // Modals close buttons, backdrop click & Escape key
      document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
      });
      ['quickAddModal', 'searchModal', 'confirmModal', 'printModal', 'profileModal', 'backupModal'].forEach(mid => {
        const mEl = document.getElementById(mid);
        if (mEl) {
          mEl.addEventListener('click', e => { if (e.target === mEl) closeModal(mid); });
        }
      });
      document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        ['backupModal', 'confirmModal', 'profileModal', 'printModal', 'searchModal', 'quickAddModal'].forEach(mid => {
          const mEl = document.getElementById(mid);
          if (mEl && !mEl.classList.contains('hidden')) closeModal(mid);
        });
      });
      document.getElementById('confirmModalOkBtn').addEventListener('click', () => {
        closeModal('confirmModal');
        if (typeof pendingConfirmAction === 'function') {
          const fn = pendingConfirmAction;
          pendingConfirmAction = null;
          fn();
        }
      });

      // Quick Search
      document.getElementById('openSearchBtn').addEventListener('click', () => {
        openModal('searchModal');
        const inp = document.getElementById('globalSearchInput');
        inp.value = '';
        runGlobalSearch('');
        setTimeout(() => inp.focus(), 50);
      });
      document.getElementById('globalSearchInput').addEventListener('input', e => runGlobalSearch(e.target.value));
      document.getElementById('globalSearchResults').addEventListener('click', e => {
        const btn = e.target.closest('.search-hit-btn');
        if (!btn || !btn.dataset.srTab) return;
        closeModal('searchModal');
        if (btn.dataset.srWsub) state.workSubTab = btn.dataset.srWsub;
        if (btn.dataset.srSsub) state.savingSubTab = btn.dataset.srSsub;
        switchTab(btn.dataset.srTab);
      });

      // Print Summary
      document.getElementById('openPrintBtn').addEventListener('click', openPrintSummary);
      document.getElementById('mobilePrintBtn').addEventListener('click', openPrintSummary);
      document.getElementById('doPrintBtn').addEventListener('click', () => window.print());
      document.getElementById('copyPrintReportBtn').addEventListener('click', () => {
        const sal = computeNetSalary();
        const curM = state.selectedExpenseMonth || getCurrentMonthKey();
        const totalExp = state.expenses.filter(e => getExpenseMonth(e.date) === curM && e.cat !== 'save').reduce((a, e) => a + (Number(e.amount) || 0), 0);
        const prof = state.profile || DEFAULT_STATE.profile;
        const txt = [
          `BÁO CÁO TỔNG KẾT CÁ NHÂN — ${prof.rank || 'Thượng úy'} ${prof.name || ''}`.trim(),
          `Đơn vị: ${prof.dept || 'Nhà máy Z181'} | Ngày: ${getTodayKey()}`,
          `- Chuỗi thói quen: ${computeStreak()} ngày liên tiếp`,
          `- Thu nhập thực nhận: ${formatVnd(sal.netTotal)}/tháng`,
          `- Chi tiêu tháng ${curM}: ${formatVnd(totalExp)}`,
          `- Quỹ dự phòng: ${formatVnd(state.budget.currentEmergency)}`,
          `- Sáng kiến Z181 (${state.innovations.length}): ${state.innovations.map(i => `${i.title} [${i.status}]`).join('; ') || 'Chưa có'}`
        ].join('\n');
        copyTextSafe(txt);
      });
      document.getElementById('privacyModeBtn').addEventListener('click', () => {
        state.privacyMode = !state.privacyMode;
        saveState();
        applyPrivacyMode();
        showToast(state.privacyMode ? 'Đã bật Chế độ riêng tư (ẩn số tiền)' : 'Đã hiển thị lại số tiền');
      });

      // Quick FAB Modal
      let activeQuickTab = 'exp';
      function syncQuickTab(t) {
        activeQuickTab = t;
        document.querySelectorAll('.qtab-btn').forEach(b => {
          const act = b.dataset.qtab === t;
          b.classList.toggle('bg-olive-800', act);
          b.classList.toggle('text-white', act);
          b.classList.toggle('text-stone-600', !act);
          b.classList.toggle('dark:text-olive-300', !act);
        });
        document.getElementById('quickExpForm').classList.toggle('hidden', t !== 'exp');
        document.getElementById('quickInnoForm').classList.toggle('hidden', t !== 'inno');
      }
      document.getElementById('quickFab').addEventListener('click', () => {
        syncQuickTab(activeQuickTab);
        openModal('quickAddModal');
      });
      document.querySelectorAll('.qtab-btn').forEach(b => b.addEventListener('click', () => syncQuickTab(b.dataset.qtab)));

      document.getElementById('quickExpForm').addEventListener('submit', e => {
        e.preventDefault();
        const note = document.getElementById('qExpNote').value.trim();
        const amount = Math.max(0, Number(document.getElementById('qExpAmt').value) || 0);
        const cat = document.getElementById('qExpCat').value;
        if (!note || amount <= 0) return;
        const qSub = document.getElementById('qExpSubCat');
        state.expenses.push({ id: 'ex_' + Date.now(), note, amount, cat, subCat: qSub ? qSub.value : 'Khác', date: getTodayKey() });
        state.selectedExpenseMonth = getCurrentMonthKey();
        document.getElementById('qExpNote').value = '';
        document.getElementById('qExpAmt').value = '';
        saveState();
        renderBudget();
        closeModal('quickAddModal');
        showToast('Đã ghi nhanh khoản chi');
      });

      document.getElementById('quickInnoForm').addEventListener('submit', e => {
        e.preventDefault();
        const title = document.getElementById('qInnoTitle').value.trim();
        const area = document.getElementById('qInnoArea').value;
        const impact = document.getElementById('qInnoImpact').value.trim();
        if (!title) return;
        state.innovations.unshift({ id: 'in_' + Date.now(), title, area, impact, status: INNO_STATUS_ORDER[0] });
        document.getElementById('qInnoTitle').value = '';
        document.getElementById('qInnoImpact').value = '';
        saveState();
        renderInnovations();
        if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
        renderQuarterlyReview();
        closeModal('quickAddModal');
        showToast('Đã lưu nhanh vào Nhật ký Sáng kiến');
      });

      // Dark mode
      document.getElementById('darkModeBtn').addEventListener('click', () => {
        state.darkMode = !state.darkMode;
        saveState();
        applyTheme();
        if (state.activeTab === 'life') renderRadarChart();
        if (state.activeTab === 'saving') renderBudget();
        if (state.activeTab === 'invest') renderInvest();
      });

      // Export / Import JSON
      const triggerImport = () => document.getElementById('importFileInput').click();
      document.getElementById('exportDataBtn').addEventListener('click', exportBackupJson);
      document.getElementById('importDataBtn').addEventListener('click', triggerImport);
      document.getElementById('mobileExportBtn').addEventListener('click', exportBackupJson);
      document.getElementById('mobileImportBtn').addEventListener('click', triggerImport);
      document.getElementById('importFileInput').addEventListener('change', e => {
        importBackupJson(e.target.files[0]);
        e.target.value = '';
      });

      // Mobile drawer
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileDrawer = document.getElementById('mobileDrawer');
      if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener('click', () => mobileDrawer.classList.toggle('hidden'));
        mobileDrawer.addEventListener('click', e => {
          if (e.target.closest('button')) mobileDrawer.classList.add('hidden');
        });
      }

      // Reset all data (with safe confirm modal)
      document.getElementById('resetAllBtn').addEventListener('click', () => {
        askConfirm('Bạn có chắc chắn muốn đặt lại toàn bộ dữ liệu (thói quen, sổ chi tiêu, sáng kiến, mục tiêu) về mặc định không? Dữ liệu của các bản cũ còn lưu trong máy cũng sẽ bị xóa.', () => {
          state = deepClone(DEFAULT_STATE);
          // v13.5: xóa cả dữ liệu cá nhân của các phiên bản cũ (v1–v11) còn sót trong localStorage
          try {
            Object.keys(localStorage).filter(k => /^z181_officer_compass_v\d+$/.test(k) && k !== STORAGE_KEY).forEach(k => localStorage.removeItem(k));
          } catch (e) {}
          window._lastLoadedTpl = null;
          const pitModeEl = document.getElementById('polPitMode');
          if (pitModeEl) pitModeEl.value = DEFAULT_STATE.policy.pitMode || '5tier';
          if (typeof window.invalidateV14SearchIndex === 'function') window.invalidateV14SearchIndex();
          saveStateImmediate();
          renderAll();
          showToast('Đã khôi phục dữ liệu mặc định');
        });
      });

      // Habits
      document.getElementById('addHabitForm').addEventListener('submit', e => {
        e.preventDefault();
        const input = document.getElementById('newHabitInput');
        const tag = document.getElementById('newHabitTag').value;
        const title = input.value.trim();
        if (!title) return;
        state.habits.push({ id: 'h_' + Date.now(), title, tag, done: false });
        input.value = '';
        saveState();
        renderHabits();
        showToast('Đã thêm thói quen mới');
      });

      document.getElementById('habitList').addEventListener('change', e => {
        const id = e.target.dataset.habitId;
        if (!id) return;
        const item = state.habits.find(h => h.id === id);
        if (item) { item.done = e.target.checked; saveState(); renderHabits(); }
      });

      document.getElementById('habitList').addEventListener('click', e => {
        const delId = e.target.dataset.delHabit;
        if (!delId) return;
        state.habits = state.habits.filter(h => h.id !== delId);
        saveState();
        renderHabits();
        showToast('Đã xóa thói quen');
      });

      document.getElementById('resetHabitsBtn').addEventListener('click', () => {
        state.habits.forEach(h => { h.done = false; });
        saveState();
        renderHabits();
        showToast('Đã làm mới danh sách thói quen hôm nay');
      });

      // Life
      document.getElementById('lifeFilterBar').addEventListener('click', e => {
        const btn = e.target.closest('.life-filter-btn');
        if (!btn) return;
        state.lifeFilter = btn.dataset.filter;
        saveState();
        renderLifePlaybooks();
      });

      document.getElementById('lifeSkillsGrid').addEventListener('change', e => {
        const key = e.target.dataset.lifeCheck;
        if (!key) return;
        state.lifeChecks[key] = e.target.checked;
        saveState();
        renderLifePlaybooks();
      });

      document.getElementById('radarSliders').addEventListener('input', e => {
        const key = e.target.dataset.radar;
        if (!key) return;
        state.radarScores[key] = Number(e.target.value) || 5;
        saveState();
        renderRadarChart();
      });

      // Innovations
      document.getElementById('addInnovationForm').addEventListener('submit', e => {
        e.preventDefault();
        const titleEl = document.getElementById('innoTitle');
        const areaEl = document.getElementById('innoArea');
        const impactEl = document.getElementById('innoImpact');
        const title = titleEl.value.trim();
        if (!title) return;
        state.innovations.unshift({ id: 'in_' + Date.now(), title, area: areaEl.value, impact: impactEl.value.trim(), status: INNO_STATUS_ORDER[0] });
        titleEl.value = '';
        impactEl.value = '';
        saveState();
        renderInnovations();
        if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
        renderQuarterlyReview();
        showToast('Đã lưu sáng kiến mới');
      });

      document.getElementById('innovationList').addEventListener('click', e => {
        const delId = e.target.dataset.delInno;
        if (delId) {
          state.innovations = state.innovations.filter(i => i.id !== delId);
          saveState();
          renderInnovations();
          if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
          renderQuarterlyReview();
          return;
        }
        const nextId = e.target.dataset.nextInno;
        if (nextId) {
          const item = state.innovations.find(i => i.id === nextId);
          if (item) {
            item.status = INNO_STATUS_ORDER[(INNO_STATUS_ORDER.indexOf(item.status) + 1) % INNO_STATUS_ORDER.length];
            saveState();
            renderInnovations();
            if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
            renderAnnualPortfolio();
          }
        }
      });

      // Templates
      document.getElementById('templateTypeBtns').addEventListener('click', e => {
        const btn = e.target.closest('.tpl-btn');
        if (!btn) return;
        state.activeTemplate = btn.dataset.tpl;
        saveState();
        renderTemplatePreview();
      });
      if (typeof saveCurrentTemplateDraftV12 !== 'function') {
        ['tplSubject', 'tplFact', 'tplProposal'].forEach(id => {
          document.getElementById(id).addEventListener('input', renderTemplatePreview);
        });
      }
      document.getElementById('copyTemplateBtn').addEventListener('click', () => {
        const _tplTxt = document.getElementById('templatePreview').textContent;
        copyTextSafe(_tplTxt);
        if (_tplTxt.includes('[CẦN ĐIỀN')) setTimeout(() => showToast('Đã copy — lưu ý: văn bản còn mục [CẦN ĐIỀN] chưa có số liệu'), 2600);
      });

      // Flashcards
      document.getElementById('flashcardBox').addEventListener('click', () => {
        state.fcFlipped = !state.fcFlipped;
        renderFlashcard();
      });
      document.getElementById('fcPrevBtn').addEventListener('click', () => {
        state.fcIndex -= 1;
        state.fcFlipped = false;
        saveState();
        renderFlashcard();
      });
      document.getElementById('fcNextBtn').addEventListener('click', () => {
        state.fcIndex += 1;
        state.fcFlipped = false;
        saveState();
        renderFlashcard();
      });
      document.getElementById('fcShuffleBtn').addEventListener('click', () => {
        const pool = getFilteredFlashcards();
        if (pool.length <= 1) return;
        let next = Math.floor(Math.random() * pool.length);
        if (next === state.fcIndex) next = (next + 1) % pool.length;
        state.fcIndex = next;
        state.fcFlipped = false;
        saveState();
        renderFlashcard();
      });
      document.querySelectorAll('.fc-srs-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const pool = getFilteredFlashcards();
          if (!pool.length) return;
          const card = pool[((state.fcIndex % pool.length) + pool.length) % pool.length];
          if (!card) return;
          if (!state.fcFlipped) {
            // Bắt buộc lật thẻ (tự kiểm tra nghĩa) trước khi tự chấm mức nhớ
            state.fcFlipped = true;
            saveState();
            renderFlashcard();
            showToast('Đã lật thẻ — đối chiếu nghĩa rồi chọn mức nhớ');
            return;
          }
          rateFlashcardSrs(card.id, btn.dataset.srs);
        });
      });
      document.getElementById('fcMarkKnownBtn').addEventListener('click', () => {
        const pool = getFilteredFlashcards();
        if (!pool.length) return;
        const card = pool[((state.fcIndex % pool.length) + pool.length) % pool.length];
        if (!card) return;
        state.fcKnown[card.id] = !state.fcKnown[card.id];
        if (!state.fcSrs) state.fcSrs = {};
        // v13.5: "Đã thuộc" đồng bộ với lịch SRS (hộp cao nhất, ôn lại sau 30 ngày); bỏ đánh dấu → ôn lại ngay
        state.fcSrs[card.id] = state.fcKnown[card.id]
          ? { box: SRS_INTERVALS.length - 1, nextDue: addDaysToKey(getTodayKey(), SRS_INTERVALS[SRS_INTERVALS.length - 1]) }
          : { box: 0, nextDue: getTodayKey() };
        state.fcFlipped = false;
        saveState();
        renderFlashcard();
        renderAnnualPortfolio();
      });

      document.getElementById('fcDeleteCustomBtn')?.addEventListener('click', () => {
        const pool = getFilteredFlashcards();
        if (!pool.length) return;
        const card = pool[((state.fcIndex % pool.length) + pool.length) % pool.length];
        if (!card || !(state.customFlashcards || []).some(c => c.id === card.id)) return;
        askConfirm(`Xóa thẻ tự thêm «${card.term}»?`, () => {
          state.customFlashcards = (state.customFlashcards || []).filter(c => c.id !== card.id);
          delete state.fcKnown[card.id];
          if (state.fcSrs) delete state.fcSrs[card.id];
          state.fcFlipped = false;
          if (typeof window.invalidateV14SearchIndex === 'function') window.invalidateV14SearchIndex();
          saveState();
          renderFlashcard();
          renderAnnualPortfolio();
          showToast('Đã xóa thẻ tự thêm');
        });
      });

      document.getElementById('fcCatFilter').addEventListener('change', e => {
        state.fcCatFilter = e.target.value;
        state.fcIndex = 0;
        state.fcFlipped = false;
        saveState();
        renderFlashcard();
      });

      document.getElementById('fcOnlyUnknown').addEventListener('change', e => {
        state.fcOnlyUnknown = e.target.checked;
        state.fcIndex = 0;
        state.fcFlipped = false;
        saveState();
        renderFlashcard();
      });

      document.getElementById('toggleAddFcBtn').addEventListener('click', () => {
        const form = document.getElementById('addFcForm');
        form.classList.toggle('hidden');
        form.classList.toggle('grid');
      });

      document.getElementById('addFcForm').addEventListener('submit', e => {
        e.preventDefault();
        const term = document.getElementById('newFcTerm').value.trim();
        const meaning = document.getElementById('newFcMeaning').value.trim();
        const ctx = document.getElementById('newFcCtx').value.trim();
        if (!term || !meaning) return;
        state.customFlashcards.push({ id: 'cf_' + Date.now(), cat: 'Tự thêm', term, meaning, ctx });
        document.getElementById('newFcTerm').value = '';
        document.getElementById('newFcMeaning').value = '';
        document.getElementById('newFcCtx').value = '';
        if (typeof window.invalidateV14SearchIndex === 'function') window.invalidateV14SearchIndex();
        saveState();
        renderFlashcard();
        showToast('Đã thêm thuật ngữ mới vào kho Flashcard');
      });

      // 5 Whys -> BLUF
      document.getElementById('push5WhysBtn').addEventListener('click', () => {
        const w0 = document.getElementById('why0').value.trim();
        const w1 = document.getElementById('why1').value.trim();
        const w2 = document.getElementById('why2').value.trim();
        const w3 = document.getElementById('why3').value.trim();
        const w4 = document.getElementById('why4').value.trim();
        const w5 = document.getElementById('why5').value.trim();
        const subjVal = w0 || 'Sự cố kỹ thuật dây chuyền';
        const factVal = [w1, w2, w3, w4].filter(Boolean).join(' → ');
        const propVal = w5 || 'Triển khai giải pháp khắc phục nguyên nhân gốc.';
        state.activeTemplate = 'bluf';
        if (!state.tplDrafts) state.tplDrafts = {};
        state.tplDrafts.bluf = {
          ...(state.tplDrafts.bluf || {}),
          subj: subjVal,
          fact: factVal,
          prop: propVal
        };
        window._lastLoadedTpl = null;
        saveState();
        renderTemplatePreview();
        showToast('Đã đẩy kết quả 5 Whys lên Mẫu báo cáo BLUF');
      });

      // Annual Print button in Career Tab
      document.getElementById('openAnnualPrintBtn').addEventListener('click', openPrintSummary);

      // Rent vs Buy inputs
      ['rbPrice', 'rbDown', 'rbRate', 'rbYears', 'rbRent'].forEach(id => {
        document.getElementById(id).addEventListener('input', e => {
          const val = Math.max(0, Number(e.target.value) || 0);
          if (id === 'rbPrice') state.rentBuy.price = val;
          if (id === 'rbDown') state.rentBuy.down = val;
          if (id === 'rbRate') state.rentBuy.rate = val;
          if (id === 'rbYears') state.rentBuy.years = Math.max(1, val);
          if (id === 'rbRent') state.rentBuy.rent = val;
          saveState();
          renderRentBuy();
        });
      });

      // Holdings Rebalancer inputs
      ['holdCash', 'holdGold', 'holdEtf', 'holdStock'].forEach(id => {
        document.getElementById(id).addEventListener('input', e => {
          const val = Math.max(0, Number(e.target.value) || 0);
          if (id === 'holdCash') state.holdings.cash = val;
          if (id === 'holdGold') state.holdings.gold = val;
          if (id === 'holdEtf') state.holdings.etf = val;
          if (id === 'holdStock') state.holdings.stock = val;
          saveState();
          renderRebalancer();
        });
      });

      // Net Worth form
      document.getElementById('addNetWorthForm').addEventListener('submit', e => {
        e.preventDefault();
        const label = document.getElementById('nwLabel').value.trim();
        const assets = Math.max(0, Number(document.getElementById('nwAssets').value) || 0);
        const debt = Math.max(0, Number(document.getElementById('nwDebt').value) || 0);
        if (!label) return;
        state.netWorthHistory.push({ label, assets, debt });
        document.getElementById('nwLabel').value = '';
        document.getElementById('nwAssets').value = '';
        document.getElementById('nwDebt').value = '';
        saveState();
        renderNetWorth();
        renderAnnualPortfolio();
        showToast('Đã lưu mốc Tài sản ròng mới');
      });

      // Workplace scenarios
      document.getElementById('scenarioContainer').addEventListener('click', e => {
        const btn = e.target.closest('.scenario-opt-btn');
        if (!btn) return;
        state.workScenarioAnswers[btn.dataset.scId] = Number(btn.dataset.optIdx);
        saveState();
        renderWorkScenarios();
      });

      // Career
      document.getElementById('earlyPromoToggle').addEventListener('change', e => {
        state.earlyPromotion = e.target.checked;
        saveState();
        renderCareer();
      });
      document.getElementById('careerChecklistGrid').addEventListener('change', e => {
        const id = e.target.dataset.careerId;
        if (!id) return;
        state.careerChecklist[id] = e.target.checked;
        saveState();
        renderCareer();
        if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
      });

      // Budget
      ['inputBaseSalary', 'inputServiceYears', 'inputAllowances', 'inputBonus', 'inputEmergencyNow'].forEach(id => {
        document.getElementById(id).addEventListener('input', e => {
          const val = Math.max(0, Number(e.target.value) || 0);
          if (id === 'inputBaseSalary') state.budget.baseSalary = val;
          if (id === 'inputServiceYears') state.budget.serviceYears = Math.min(40, Math.floor(val));
          if (id === 'inputAllowances') state.budget.allowances = val;
          if (id === 'inputBonus') state.budget.bonus = val;
          if (id === 'inputEmergencyNow') state.budget.currentEmergency = val;
          saveState();
          renderBudget();
        });
      });

      document.getElementById('inputRankCoeff').addEventListener('change', e => {
        const coeff = Number(e.target.value) || 5.00;
        state.budget.rankCoeff = coeff;
        state.budget.baseSalary = Math.round(coeff * ((state.policy && state.policy.baseSalaryUnit) || 2530000));
        const matchRank = Object.keys(RANK_META).find(k => Math.abs(RANK_META[k].coeff - coeff) < 0.01);
        if (matchRank) state.profile.rank = matchRank;
        saveState();
        renderBudget();
        renderCareer();
        if (typeof syncDynamicLabelsV11 === 'function') syncDynamicLabelsV11();
        if (typeof syncDynamicProfileCopy === 'function') syncDynamicProfileCopy();
        if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
        renderTemplatePreview();
        renderGradAndImrad();
      });
      document.getElementById('inputPositionAllowance').addEventListener('input', e => {
        state.budget.positionAllowance = Math.max(0, Number(e.target.value) || 0);
        saveState();
        renderBudget();
      });
      document.getElementById('togglePit').addEventListener('change', e => {
        state.budget.deductPit = e.target.checked;
        saveState();
        renderBudget();
      });
      document.getElementById('inputDependents').addEventListener('input', e => {
        state.budget.dependents = Math.max(0, Math.min(10, Math.floor(Number(e.target.value) || 0)));
        saveState();
        renderBudget();
      });
      document.getElementById('toggleBhxh').addEventListener('change', e => {
        state.budget.deductBhxh = e.target.checked;
        saveState();
        renderBudget();
      });

      document.getElementById('budgetPresetBtns').addEventListener('click', e => {
        const btn = e.target.closest('.preset-btn');
        if (!btn) return;
        state.budget.preset = btn.dataset.preset;
        saveState();
        renderBudget();
      });

      document.getElementById('syncToInvestBtn').addEventListener('click', () => {
        const sal = computeNetSalary();
        const preset = BUDGET_PRESETS[state.budget.preset] || BUDGET_PRESETS.accelerate;
        const monthlyTr = Math.max(1, Math.min(25, Math.round((sal.netTotal * (preset.save / 100) / 1000000) * 2) / 2));
        state.invest.monthlyVnd = monthlyTr;
        saveState();
        switchTab('invest');
        showToast(`Đã đồng bộ ${monthlyTr.toFixed(1).replace('.', ',')} triệu đ/tháng sang mục Đầu tư`);
      });

      // Expenses
      document.getElementById('addExpenseForm').addEventListener('submit', e => {
        e.preventDefault();
        const noteEl = document.getElementById('expNote');
        const amtEl = document.getElementById('expAmount');
        const catEl = document.getElementById('expCat');
        const note = noteEl.value.trim();
        const amount = Math.max(0, Number(amtEl.value) || 0);
        if (!note || amount <= 0) return;
        const subCatEl = document.getElementById('expSubCat');
        state.expenses.push({ id: 'ex_' + Date.now(), note, amount, cat: catEl.value, subCat: subCatEl ? subCatEl.value : 'Khác', date: getTodayKey() });
        state.selectedExpenseMonth = getCurrentMonthKey();
        noteEl.value = '';
        amtEl.value = '';
        saveState();
        renderBudget();
        showToast('Đã ghi khoản chi mới');
      });

      document.getElementById('expenseList').addEventListener('click', e => {
        const delId = e.target.dataset.delExp;
        if (!delId) return;
        state.expenses = state.expenses.filter(ex => ex.id !== delId);
        saveState();
        renderBudget();
      });

      const expMonthEl = document.getElementById('expenseMonthFilter');
      if (expMonthEl) {
        expMonthEl.addEventListener('change', e => {
          state.selectedExpenseMonth = e.target.value || getCurrentMonthKey();
          saveState();
          renderBudget();
        });
      }
      document.getElementById('clearExpensesBtn').addEventListener('click', () => {
        const m = state.selectedExpenseMonth || getCurrentMonthKey();
        askConfirm(`Bạn có chắc muốn xóa toàn bộ các khoản chi trong tháng ${m}? (Các tháng khác vẫn được giữ nguyên)`, () => {
          state.expenses = state.expenses.filter(ex => getExpenseMonth(ex.date) !== m);
          saveState();
          renderBudget();
          showToast(`Đã xóa sổ chi tiêu tháng ${m}`);
        });
      });

      // Big Goals
      document.getElementById('addGoalForm').addEventListener('submit', e => {
        e.preventDefault();
        const titleEl = document.getElementById('goalTitle');
        const targetEl = document.getElementById('goalTarget');
        const monthsEl = document.getElementById('goalMonths');
        const title = titleEl.value.trim();
        const targetTr = Math.max(1, Number(targetEl.value) || 0);
        const months = Math.max(1, Number(monthsEl.value) || 12);
        if (!title) return;
        state.bigGoals.push({ id: 'g_' + Date.now(), title, targetTr, savedTr: 0, months });
        titleEl.value = '';
        targetEl.value = '';
        monthsEl.value = '';
        saveState();
        renderBudget();
        showToast('Đã thêm mục tiêu tài chính lớn');
      });

      document.getElementById('bigGoalsList').addEventListener('click', e => {
        const delId = e.target.dataset.delGoal;
        if (delId) {
          state.bigGoals = state.bigGoals.filter(g => g.id !== delId);
          saveState();
          renderBudget();
          return;
        }
        const addId = e.target.dataset.addGoalSave;
        if (addId) {
          const goal = state.bigGoals.find(g => g.id === addId);
          if (goal) {
            goal.savedTr = Math.min(goal.targetTr, (Number(goal.savedTr) || 0) + 5);
            saveState();
            renderBudget();
            showToast('Đã cộng thêm 5 triệu vào mục tiêu');
          }
        }
      });

      // Invest
      ['rngInitVnd', 'rngMonthlyVnd', 'rngRate', 'rngInflation', 'rngYears'].forEach(id => {
        document.getElementById(id).addEventListener('input', e => {
          const val = Number(e.target.value) || 0;
          if (id === 'rngInitVnd') state.invest.initialVnd = val;
          if (id === 'rngMonthlyVnd') state.invest.monthlyVnd = val;
          if (id === 'rngRate') state.invest.annualRate = val;
          if (id === 'rngInflation') state.invest.inflationRate = val;
          if (id === 'rngYears') state.invest.years = val;
          saveState();
          renderInvest();
        });
      });

      document.getElementById('toggleStressTest').addEventListener('change', e => {
        state.invest.stressTest = e.target.checked;
        saveState();
        renderInvest();
      });

      document.getElementById('riskProfileBtns').addEventListener('click', e => {
        const btn = e.target.closest('.risk-btn');
        if (!btn) return;
        state.invest.riskProfile = btn.dataset.risk;
        saveState();
        renderInvest();
      });



      // Profile Modal
      document.getElementById('openProfileBtn').addEventListener('click', () => {
        const p = state.profile || DEFAULT_STATE.profile;
        document.getElementById('profName').value = p.name || '';
        document.getElementById('profDept').value = p.dept || '';
        document.getElementById('profRank').value = p.rank || 'Thượng úy';
        document.getElementById('profBirthYear').value = p.birthYear || 2000;
        document.getElementById('profRole').value = p.role || '';
        document.getElementById('profPromoMonth').value = p.promoMonth || '2025-06';
        const pol = state.policy || DEFAULT_STATE.policy;
        if (document.getElementById('polBaseUnit')) {
          document.getElementById('polBaseUnit').value = pol.baseSalaryUnit || 2530000;
          document.getElementById('polBhxhRate').value = pol.bhxhRate ?? 8;
          document.getElementById('polPitSelf').value = pol.pitSelf || PIT_SELF_DEFAULT;
          document.getElementById('polPitDep').value = pol.pitDep || PIT_DEP_DEFAULT;
          const pitModeEl = document.getElementById('polPitMode');
          if (pitModeEl) pitModeEl.value = pol.pitMode || '5tier';
        }
        openModal('profileModal');
      });
      document.getElementById('profileForm').addEventListener('submit', e => {
        e.preventDefault();
        const chosenRank = document.getElementById('profRank').value || 'Thượng úy';
        const chosenMeta = RANK_META[chosenRank] || RANK_META['Thượng úy'];
        const _prevRank = (state.profile || {}).rank;
        const _prevBudgetCoeff = (state.budget || {}).rankCoeff;
        const _prevUnit = (state.policy || {}).baseSalaryUnit || BASE_SALARY_UNIT_DEFAULT;
        state.profile = {
          name: document.getElementById('profName').value.trim(),
          dept: document.getElementById('profDept').value.trim() || 'Nhà máy Z181 — TC CNQP',
          rank: chosenRank,
          birthYear: Math.max(1975, Math.min(2008, Number(document.getElementById('profBirthYear').value) || 2000)),
          role: document.getElementById('profRole').value.trim() || 'Sĩ quan kỹ thuật',
          promoMonth: document.getElementById('profPromoMonth').value || '2025-06'
        };
        state.policy = {
          baseSalaryUnit: Math.max(1000000, parseNum(document.getElementById('polBaseUnit')?.value, BASE_SALARY_UNIT_DEFAULT)),
          bhxhRate: Math.max(0, Math.min(25, parseNum(document.getElementById('polBhxhRate')?.value, 8))),
          pitSelf: Math.max(0, parseNum(document.getElementById('polPitSelf')?.value, PIT_SELF_DEFAULT)),
          pitDep: Math.max(0, parseNum(document.getElementById('polPitDep')?.value, PIT_DEP_DEFAULT)),
          pitMode: document.getElementById('polPitMode')?.value || (state.policy && state.policy.pitMode) || '5tier'
        };
        // Chỉ tự tính lại lương theo hệ số khi đổi cấp bậc / lương cơ sở, hoặc khi lương đang là giá trị tự tính.
        // Nếu người dùng đã nhập tay lương khác, giữ nguyên để không ghi đè.
        const _prevAuto = Math.round((Number(_prevBudgetCoeff) || 0) * (Number(_prevUnit) || BASE_SALARY_UNIT_DEFAULT));
        const _wasAuto = Math.abs((Number(state.budget.baseSalary) || 0) - _prevAuto) < 1000;
        const _rankChanged = _prevRank !== chosenRank || Number(_prevBudgetCoeff) !== chosenMeta.coeff;
        const _unitChanged = Number(_prevUnit) !== Number(state.policy.baseSalaryUnit);
        state.budget.rankCoeff = chosenMeta.coeff;
        let _keptManual = false;
        if (_wasAuto || _rankChanged) {
          state.budget.baseSalary = Math.round(chosenMeta.coeff * ((state.policy && state.policy.baseSalaryUnit) || BASE_SALARY_UNIT_DEFAULT));
        } else if (_unitChanged) {
          _keptManual = true;
        }
        saveState();
        renderBudget();
        renderCareer();
        renderInvest();
        renderTemplatePreview();
        renderGradAndImrad();
        if (typeof syncDynamicLabelsV11 === 'function') syncDynamicLabelsV11();
        if (typeof syncDynamicProfileCopy === 'function') syncDynamicProfileCopy();
        if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
        if (typeof renderUnifiedFinanceSummary === 'function') renderUnifiedFinanceSummary();
        if (typeof renderPhase3All === 'function') renderPhase3All();
        closeModal('profileModal');
        showToast(_keptManual ? 'Đã lưu Hồ sơ — giữ nguyên mức lương bạn đã nhập tay' : 'Đã cập nhật Hồ sơ Sĩ quan & tự điền mẫu biểu');
      });

      // Weekly Review
      document.getElementById('addWeeklyForm').addEventListener('submit', e => {
        e.preventDefault();
        const win = document.getElementById('wkWin').value.trim();
        const fix = document.getElementById('wkFix').value.trim();
        const next = document.getElementById('wkNext').value.trim();
        if (!win || !next) return;
        state.weeklyReviews.unshift({ id: 'wk_' + Date.now(), date: getTodayKey(), win, fix, next });
        document.getElementById('wkWin').value = '';
        document.getElementById('wkFix').value = '';
        document.getElementById('wkNext').value = '';
        saveState();
        renderWeeklyReviews();
        showToast('Đã lưu Nhật ký Cuối tuần');
      });
      document.getElementById('weeklyList').addEventListener('click', e => {
        const id = e.target.dataset.delWk;
        if (!id) return;
        state.weeklyReviews = state.weeklyReviews.filter(w => w.id !== id);
        saveState();
        renderWeeklyReviews();
      });

      // Premarital & Burnout checks
      document.getElementById('premaritalList').addEventListener('change', e => {
        const id = e.target.dataset.pmId;
        if (!id) return;
        state.premaritalChecks[id] = e.target.checked;
        saveState();
        renderLifeDeep();
      });
      document.getElementById('burnoutList').addEventListener('change', e => {
        const id = e.target.dataset.boId;
        if (!id) return;
        state.burnoutChecks[id] = e.target.checked;
        saveState();
        renderLifeDeep();
      });

      // Innovation ROI calculator
      ['roiCost', 'roiHours', 'roiHourlyRate', 'roiScrap', 'roiBatches'].forEach(id => {
        document.getElementById(id).addEventListener('input', e => {
          const val = Math.max(0, Number(e.target.value) || 0);
          if (id === 'roiCost') state.roiCalc.cost = val;
          if (id === 'roiHours') state.roiCalc.hours = val;
          if (id === 'roiHourlyRate') state.roiCalc.hourlyRate = val;
          if (id === 'roiScrap') state.roiCalc.scrap = val;
          if (id === 'roiBatches') state.roiCalc.batches = Math.max(1, val);
          saveState();
          renderRoiCalc();
        });
      });
      document.getElementById('pushRoiToInnoBtn').addEventListener('click', () => {
        const r = state.roiCalc;
        const annual = ((r.hours * r.hourlyRate) / 1000 + r.scrap) * Math.max(1, r.batches);
        const roi = r.cost > 0 ? Math.round(((annual - r.cost) / r.cost) * 100) : 0;
        document.getElementById('innoImpact').value = `Làm lợi ~${annual.toFixed(1).replace('.', ',')} tr đ/năm${r.cost > 0 ? ` (ROI ${roi}%)` : ''}`;
        document.getElementById('innoTitle').focus();
        showToast('Đã chép số liệu ROI lên ô Hiệu quả sáng kiến');
      });

      // 4-Quarter Rhythm & 2-Track Learning
      document.getElementById('quarterBtns').addEventListener('click', e => {
        const btn = e.target.closest('.q-btn');
        if (!btn) return;
        state.activeQuarter = btn.dataset.q;
        saveState();
        renderQuarterAndLearning();
      });
      document.getElementById('quarterTaskList').addEventListener('change', e => {
        const id = e.target.dataset.qtId;
        if (!id) return;
        state.quarterChecks[id] = e.target.checked;
        saveState();
        renderQuarterAndLearning();
      });
      document.getElementById('trackBtns').addEventListener('click', e => {
        const btn = e.target.closest('.track-btn');
        if (!btn) return;
        state.activeTrack = btn.dataset.track;
        saveState();
        renderQuarterAndLearning();
      });
      document.getElementById('learningRoadmapGrid').addEventListener('change', e => {
        const id = e.target.dataset.lrId;
        if (!id) return;
        state.learningChecks[id] = e.target.checked;
        saveState();
        renderQuarterAndLearning();
      });

      // Lump Sum Bonus Splitter
      document.getElementById('lumpSumInput').addEventListener('input', e => {
        state.lumpSum.amountTr = Math.max(0, Number(e.target.value) || 0);
        saveState();
        renderLumpSum();
      });
      document.getElementById('lumpSumMode').addEventListener('change', e => {
        state.lumpSum.mode = e.target.value;
        saveState();
        renderLumpSum();
      });

      document.getElementById('scamChecklist').addEventListener('change', e => {
        const id = e.target.dataset.scamId;
        if (!id) return;
        state.scamChecks[id] = e.target.checked;
        saveState();
        renderScamChecklist();
      });
    }


    // ==================== V8 PHASE 1, 2, 3 MODULES ====================
    // [BHYT_STEPS moved to modular js/content_*.js in v11]
    // [NOXH_STEPS moved to modular js/content_*.js in v11]
    // [MICRO_LIBRARY moved to modular js/content_*.js in v11]


    function gradeFitnessMetric(val, gioi, kha, dat, lowerIsBetter) {
      if (lowerIsBetter) {
        if (val <= gioi) return { label: 'Giỏi', score: 3, cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300' };
        if (val <= kha) return { label: 'Khá', score: 2, cls: 'bg-brass-100 text-brass-800 dark:bg-brass-500/20 dark:text-brass-300' };
        if (val <= dat) return { label: 'Đạt', score: 1, cls: 'bg-stone-200 text-stone-800 dark:bg-olive-800 dark:text-olive-200' };
        return { label: 'Chưa đạt', score: 0, cls: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' };
      } else {
        if (val >= gioi) return { label: 'Giỏi', score: 3, cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300' };
        if (val >= kha) return { label: 'Khá', score: 2, cls: 'bg-brass-100 text-brass-800 dark:bg-brass-500/20 dark:text-brass-300' };
        if (val >= dat) return { label: 'Đạt', score: 1, cls: 'bg-stone-200 text-stone-800 dark:bg-olive-800 dark:text-olive-200' };
        return { label: 'Chưa đạt', score: 0, cls: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' };
      }
    }

    function renderFitnessAndLeave() {
      const r100 = parseNum(document.getElementById('fitRun100')?.value, 14.2);
      const r3000 = parseRunMinutes(document.getElementById('fitRun3000')?.value, 14.5);
      const pull = Math.max(0, parseNum(document.getElementById('fitPullups')?.value, 12));
      const swim = parseNum(document.getElementById('fitSwim100')?.value, 145);

      // Chuẩn tham khảo nam sĩ quan 25-30 tuổi
      const g1 = gradeFitnessMetric(r100, 13.6, 14.4, 15.2, true);
      const g2 = gradeFitnessMetric(r3000, 13.5, 14.5, 15.8, true);
      const g3 = gradeFitnessMetric(pull, 15, 11, 8, false);
      const g4 = gradeFitnessMetric(swim, 120, 150, 180, true);
      const scores = [g1.score, g2.score, g3.score, g4.score];
      const minScore = Math.min(...scores);
      const avgScore = scores.reduce((a, b) => a + b, 0) / 4;
      let overall = 'Cần rèn thêm';
      if (minScore >= 2 && avgScore >= 2.5) overall = 'Xếp loại: GIỎI';
      else if (minScore >= 1 && avgScore >= 1.75) overall = 'Xếp loại: KHÁ';
      else if (minScore >= 1) overall = 'Xếp loại: ĐẠT';

      const badge = document.getElementById('fitOverallBadge');
      if (badge) badge.textContent = overall;
      const bd = document.getElementById('fitBreakdown');
      if (bd) {
        const items = [
          ['Chạy 100m', `${r100}s`, g1],
          ['Chạy 3.000m', `${fmtMinSec(r3000)}`, g2],
          ['Xà đơn', `${pull} lần`, g3],
          ['Bơi 100m', `${swim}s`, g4]
        ];
        bd.innerHTML = items.map(([name, val, g]) => `
          <div class="flex items-center justify-between p-2 rounded-lg bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
            <span class="text-stone-700 dark:text-olive-200">${name} (<strong>${val}</strong>)</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${g.cls}">${g.label}</span>
          </div>
        `).join('');
      }
      const logs = state.fitnessLogs || [];
      const cntEl = document.getElementById('fitLogCount');
      if (cntEl) cntEl.textContent = `${logs.length} kỳ đã lưu`;
      const histEl = document.getElementById('fitHistoryList');
      if (histEl) {
        histEl.innerHTML = logs.length ? logs.slice(0, 10).map((l, idx) => `
          <div class="flex items-center justify-between gap-2 p-2 rounded-lg bg-stone-50 dark:bg-olive-950/40 border border-stone-200/70 dark:border-olive-800">
            <span class="min-w-0"><strong>${escapeHtml(l.date)}</strong> · 100m: ${l.r100}s | 3km: ${fmtMinSec(l.r3000)} | Xà: ${l.pull} | Bơi: ${l.swim}s</span>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="font-bold text-olive-800 dark:text-brass-300">${escapeHtml(l.overall.replace('Xếp loại: ', ''))}</span>
              <button type="button" data-del-fit="${idx}" class="text-stone-400 hover:text-red-500 font-bold px-1" aria-label="Xóa kỳ kiểm tra">×</button>
            </div>
          </div>
        `).join('') : '<div class="text-stone-400 italic">Chưa lưu kỳ kiểm tra nào.</div>';
      }

      // Leave calculator
      const baseDays = Number(document.getElementById('leaveYears')?.value) || 20;
      const distDays = Number(document.getElementById('leaveDist')?.value) || 0;
      const specDays = Number(document.getElementById('leaveSpecial')?.value) || 0;
      // v13.5: phép việc riêng KHÔNG cộng vào quỹ phép năm; ngày đi đường tính riêng theo quy định
      const totalDays = baseDays + distDays;
      const leaveRes = document.getElementById('leaveCalcResult');
      if (leaveRes) {
        leaveRes.innerHTML = `
          <div class="font-bold text-olive-900 dark:text-white text-sm">Quỹ phép năm dự kiến: <span class="text-emerald-700 dark:text-emerald-400">${totalDays} ngày</span></div>
          <div class="text-stone-600 dark:text-olive-200">Gồm <strong>${baseDays} ngày</strong> phép năm theo thâm niên${distDays ? ` + <strong>${distDays} ngày</strong> nghỉ thêm (ở xa / vùng khó khăn, nếu đơn vị xác nhận đủ điều kiện)` : ''}. Không tính ngày lễ, Tết, nghỉ cuối tuần.</div>
          ${specDays ? `<div class="text-stone-600 dark:text-olive-200">Phép việc riêng (kết hôn, việc hiếu…): tối đa <strong>${specDays} ngày</strong> — <strong>tính riêng</strong>, không trừ vào quỹ phép năm.</div>` : ''}
          <div class="text-[11px] text-stone-500 dark:text-olive-300">Thời gian đi đường tính riêng theo quy định. Số liệu tham khảo — căn cứ cuối cùng là văn bản gốc TT 56/2025/TT-BQP và quyết định của chỉ huy đơn vị.</div>
        `;
      }
      const bhytEl = document.getElementById('bhytChecklist');
      if (bhytEl) {
        bhytEl.innerHTML = BHYT_STEPS.map(s => {
          const chk = !!(state.bhytChecks || {})[s.id];
          return `<label class="flex items-start gap-2 p-2 rounded-lg border cursor-pointer ${chk ? 'bg-emerald-50/70 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
            <input type="checkbox" data-bhyt-id="${s.id}" ${chk ? 'checked' : ''} class="mt-0.5 w-3.5 h-3.5 rounded text-olive-800">
            <span class="${chk ? 'line-through text-stone-400' : 'text-stone-700 dark:text-olive-200'}">${s.text}</span>
          </label>`;
        }).join('');
      }
    }

    function renderNoxhAndFamily() {
      const noxhEl = document.getElementById('noxhChecklist');
      const doneCount = NOXH_STEPS.filter(s => (state.noxhChecks || {})[s.id]).length;
      const badge = document.getElementById('noxhProgressBadge');
      if (badge) badge.textContent = `${doneCount}/${NOXH_STEPS.length}`;
      if (noxhEl) {
        noxhEl.innerHTML = NOXH_STEPS.map(s => {
          const chk = !!(state.noxhChecks || {})[s.id];
          return `<label class="flex items-start gap-2 p-2.5 rounded-xl border cursor-pointer ${chk ? 'bg-emerald-50/70 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
            <input type="checkbox" data-noxh-id="${s.id}" ${chk ? 'checked' : ''} class="mt-0.5 w-3.5 h-3.5 rounded text-olive-800">
            <span class="${chk ? 'line-through text-stone-400' : 'text-stone-700 dark:text-olive-200'}">${s.text}</span>
          </label>`;
        }).join('');
      }

      const fp = state.familyPlan || DEFAULT_STATE.familyPlan;
      setInputIfNotFocused('famWeddingTr', fp.weddingTr);
      setInputIfNotFocused('famBabyTr', fp.babyTr);
      setInputIfNotFocused('famSavedTr', fp.savedTr);
      setInputIfNotFocused('famMonths', fp.months);
      const totalNeed = (Number(fp.weddingTr) || 0) + (Number(fp.babyTr) || 0);
      const remain = Math.max(0, totalNeed - (Number(fp.savedTr) || 0));
      const months = Math.max(1, Number(fp.months) || 24);
      const perMonth = remain / months;
      const resEl = document.getElementById('familyPlanResult');
      if (resEl) {
        resEl.innerHTML = `
          <div class="flex items-center justify-between"><span class="text-stone-600 dark:text-olive-300">Tổng quỹ mục tiêu (Cưới + Sinh con):</span><strong class="text-olive-900 dark:text-white money-sensitive">${totalNeed.toLocaleString('vi-VN')} triệu đ</strong></div>
          <div class="flex items-center justify-between"><span class="text-stone-600 dark:text-olive-300">Còn cần tích lũy thêm:</span><strong class="text-brass-700 dark:text-brass-300 money-sensitive">${remain.toLocaleString('vi-VN')} triệu đ</strong></div>
          <div class="pt-1.5 border-t border-olive-200 dark:border-olive-700 font-bold text-emerald-800 dark:text-emerald-300 money-sensitive">→ Cần góp đều: ~${perMonth.toFixed(1).replace('.', ',')} triệu đ/tháng trong ${months} tháng (có thể chia đôi nếu 2 vợ chồng cùng tích lũy).</div>
        `;
      }
    }

    function renderDepositsAndDca() {
      const deps = state.deposits || [];
      const totalDep = deps.reduce((a, d) => a + (Number(d.amount) || 0), 0);
      const depBadge = document.getElementById('depositTotalBadge');
      if (depBadge) depBadge.textContent = `${totalDep.toFixed(1).replace('.', ',')} tr`;
      const depList = document.getElementById('depositList');
      const todayMs = new Date(getTodayKey()).getTime();
      if (depList) {
        depList.innerHTML = deps.length ? deps.map(d => {
          const matMs = new Date(d.maturity).getTime();
          const hasDate = Number.isFinite(matMs);
          const daysLeft = hasDate ? Math.ceil((matMs - todayMs) / 86400000) : null;
          const soon = hasDate && daysLeft <= 14;
          const badgeTxt = !hasDate ? 'Chưa rõ ngày' : (daysLeft < 0 ? 'Đã đáo hạn' : `Còn ${daysLeft} ngày`);
          return `<div class="flex items-center justify-between gap-2 p-2.5 rounded-xl border ${soon ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
            <div class="min-w-0">
              <div class="font-bold text-olive-900 dark:text-white truncate">${escapeHtml(d.bank)} · <span class="money-sensitive">${d.amount} tr</span> (${d.rate}%/năm)</div>
              <div class="text-[10px] ${soon ? 'text-amber-700 dark:text-amber-300 font-bold' : 'text-stone-500 dark:text-olive-400'}">Đáo hạn: ${d.maturity} · ${badgeTxt}</div>
            </div>
            <button type="button" data-del-dep="${d.id}" class="text-stone-400 hover:text-red-500 font-bold px-1">×</button>
          </div>`;
        }).join('') : '<div class="text-stone-400 italic text-center py-2">Chưa có sổ tiết kiệm nào. Thêm sổ để hệ thống tự nhắc trước 14 ngày đáo hạn.</div>';
      }

      const logs = state.dcaLogs || [];
      const agg = {};
      logs.forEach(l => {
        if (!agg[l.asset]) agg[l.asset] = { qty: 0, cost: 0 };
        agg[l.asset].qty += Number(l.qty) || 0;
        agg[l.asset].cost += Number(l.costTr) || 0;
      });
      const sumGrid = document.getElementById('dcaSummaryGrid');
      if (sumGrid) {
        const entries = Object.entries(agg);
        sumGrid.innerHTML = entries.length ? entries.map(([asset, v]) => {
          const avg = v.qty > 0 ? v.cost / v.qty : 0;
          return `<div class="p-2.5 rounded-xl bg-olive-50 dark:bg-olive-800/40 border border-olive-200 dark:border-olive-700 space-y-0.5">
            <div class="font-bold text-olive-900 dark:text-white truncate">${escapeHtml(asset)}</div>
            <div class="text-[11px] text-stone-600 dark:text-olive-200">SL: <strong>${v.qty.toFixed(2)}</strong> · Vốn: <strong class="money-sensitive">${v.cost.toFixed(1)} tr</strong></div>
            <div class="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 money-sensitive">Giá vốn TB: ${avg.toFixed(2)} tr/đv</div>
          </div>`;
        }).join('') : '';
      }
      const dcaList = document.getElementById('dcaLogList');
      if (dcaList) {
        dcaList.innerHTML = logs.length ? logs.slice().reverse().map(l => `
          <div class="flex items-center justify-between gap-2 p-2 rounded-lg bg-stone-50 dark:bg-olive-950/40 border border-stone-200/70 dark:border-olive-800">
            <span class="truncate"><strong>${l.date}</strong> · ${escapeHtml(l.asset)}: ${l.qty} (<span class="money-sensitive font-semibold">${l.costTr} tr</span>)</span>
            <button type="button" data-del-dca="${l.id}" class="text-stone-400 hover:text-red-500 font-bold px-1">×</button>
          </div>
        `).join('') : '<div class="text-stone-400 italic text-center py-2">Chưa có lệnh mua tích sản (DCA) nào được ghi nhận.</div>';
      }
      renderSmartAlerts();
    }

    function renderMicroLibrary() {
      const readMap = state.microRead || {};
      const done = MICRO_LIBRARY.filter(m => readMap[m.id]).length;
      const badge = document.getElementById('microReadBadge');
      if (badge) badge.textContent = `${done}/${MICRO_LIBRARY.length} đã áp dụng`;
      const grid = document.getElementById('microLibraryGrid');
      if (grid) {
        grid.innerHTML = MICRO_LIBRARY.map(m => {
          const isRead = !!readMap[m.id];
          return `<div class="p-4 rounded-xl border space-y-2 ${isRead ? 'bg-olive-50 dark:bg-olive-800/40 border-olive-300 dark:border-olive-600' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-brass-100 dark:bg-brass-500/20 text-brass-800 dark:text-brass-300">${m.tag}</span>
              <button type="button" data-micro-id="${m.id}" class="text-[11px] font-bold ${isRead ? 'text-emerald-700 dark:text-emerald-400' : 'text-stone-500 hover:text-olive-800'}">${isRead ? '✓ Đã áp dụng' : 'Đánh dấu đã đọc'}</button>
            </div>
            <div class="font-bold text-sm text-olive-900 dark:text-white">${m.title}</div>
            <p class="text-stone-600 dark:text-olive-200 leading-relaxed">${m.summary}</p>
            <div class="p-2 rounded-lg bg-white/80 dark:bg-olive-900/60 border border-stone-200/70 dark:border-olive-700 text-[11px] text-olive-800 dark:text-brass-200 font-medium">${m.action}</div>
          </div>`;
        }).join('');
      }
    }

    function renderEvidences() {
      const list = document.getElementById('evidenceList');
      if (!list) return;
      const items = (state.evidences || []).slice().sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0));
      if (!items.length) {
        list.innerHTML = '<div class="text-stone-400 italic text-center py-2">Chưa có chứng cứ thi đua nào. Hãy thêm ngay để cuối năm không quên thành tích!</div>';
        return;
      }
      list.innerHTML = items.map(ev => `
        <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-olive-100 dark:bg-olive-800 text-olive-800 dark:text-brass-300">${ev.year}</span>
              <span class="text-[10px] font-semibold text-brass-700 dark:text-brass-400">${escapeHtml(ev.type)}</span>
            </div>
            <div class="font-semibold text-stone-800 dark:text-olive-100 mt-0.5">${escapeHtml(ev.title)}${ev.ref ? ` <span class="text-stone-400 font-normal">(${escapeHtml(ev.ref)})</span>` : ''}</div>
          </div>
          <button type="button" data-del-ev="${ev.id}" class="text-stone-400 hover:text-red-500 font-bold px-1 shrink-0">×</button>
        </div>
      `).join('');
    }

    function renderSmartAlerts() {
      const banner = document.getElementById('smartAlertsBanner');
      if (!banner) return;
      const alerts = [];
      const todayMs = new Date(getTodayKey()).getTime();
      (state.deposits || []).forEach(d => {
        const matMs = new Date(d.maturity).getTime();
        if (!Number.isFinite(matMs)) return;
        const daysLeft = Math.ceil((matMs - todayMs) / 86400000);
        if (daysLeft <= 14) {
          alerts.push(`🏦 Sổ tiết kiệm <strong>${escapeHtml(d.bank)}</strong> (${d.amount} tr) ${daysLeft < 0 ? 'đã quá hạn đáo hạn' : `sắp đáo hạn sau <strong>${daysLeft} ngày</strong>`} (${d.maturity}).`);
        }
      });
      const dueFc = getAllFlashcards().filter(c => isCardDue(c.id)).length;
      if (dueFc > 0) {
        alerts.push(`📚 Có <strong>${dueFc} thẻ Flashcard</strong> tiếng Anh kỹ thuật đến hạn ôn SRS hôm nay (5 phút).`);
      }
      const hasUserData = (state.expenses && state.expenses.length > 0) || (state.innovations && state.innovations.length > 0) || (state.netWorthHistory && state.netWorthHistory.length > 0) || (state.evidences && state.evidences.length > 0);
      if (hasUserData) {
        const lastBkMs = state.lastBackupDate ? new Date(state.lastBackupDate).getTime() : 0;
        const daysSinceBk = lastBkMs ? Math.floor((todayMs - lastBkMs) / 86400000) : 999;
        if (daysSinceBk >= 30) {
          alerts.push(state.lastBackupDate
            ? `🔒 Đã <strong>${daysSinceBk} ngày</strong> kể từ lần sao lưu cuối (${escapeHtml(state.lastBackupDate)}). Nên xuất bản sao lưu mã hóa AES-256 để phòng mất dữ liệu trình duyệt.`
            : `🔒 Bạn chưa sao lưu dữ liệu cá nhân lần nào — bấm biểu tượng <strong>Xuất sao lưu</strong> để tạo tệp JSON (có tùy chọn mã hóa mật khẩu AES-256).`);
        }
      }
      const dow = new Date().getDay();
      if (dow === 0 || dow === 6) {
        alerts.push(`📝 Cuối tuần rồi — đừng quên dành 5 phút ghi <strong>Nhật ký Tổng kết tuần</strong> ở phía dưới!`);
      }
      if (alerts.length === 0) {
        banner.classList.add('hidden');
      } else {
        banner.classList.remove('hidden');
        banner.innerHTML = `<div class="font-bold text-olive-900 dark:text-brass-300 uppercase text-[10px] tracking-wider">Nhắc việc thông minh hôm nay</div>` +
          alerts.map(a => `<div>• ${a}</div>`).join('');
      }
    }

    function initV8Events() {
      ['fitRun100', 'fitRun3000', 'fitPullups', 'fitSwim100', 'leaveYears', 'leaveDist', 'leaveSpecial'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', renderFitnessAndLeave);
        document.getElementById(id)?.addEventListener('change', renderFitnessAndLeave);
      });
      document.getElementById('saveFitnessLogBtn')?.addEventListener('click', () => {
        const r100 = parseNum(document.getElementById('fitRun100').value, 14.2);
        const r3000 = parseRunMinutes(document.getElementById('fitRun3000')?.value, 14.5);
        const pull = Math.max(0, parseNum(document.getElementById('fitPullups').value, 12));
        const swim = parseNum(document.getElementById('fitSwim100').value, 145);
        const overall = document.getElementById('fitOverallBadge')?.textContent || 'Đạt';
        if (!state.fitnessLogs) state.fitnessLogs = [];
        state.fitnessLogs.unshift({ date: getTodayKey(), r100, r3000, pull, swim, overall });
        saveState();
        renderFitnessAndLeave();
        if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
        renderQuarterlyReview();
        showToast('Đã lưu kết quả kiểm tra thể lực');
      });
      document.getElementById('bhytChecklist')?.addEventListener('change', e => {
        const id = e.target.dataset.bhytId;
        if (!id) return;
        if (!state.bhytChecks) state.bhytChecks = {};
        state.bhytChecks[id] = e.target.checked;
        saveState();
        renderFitnessAndLeave();
      });
      document.getElementById('noxhChecklist')?.addEventListener('change', e => {
        const id = e.target.dataset.noxhId;
        if (!id) return;
        if (!state.noxhChecks) state.noxhChecks = {};
        state.noxhChecks[id] = e.target.checked;
        saveState();
        renderNoxhAndFamily();
      });
      ['famWeddingTr', 'famBabyTr', 'famSavedTr', 'famMonths'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', () => {
          state.familyPlan = {
            weddingTr: Math.max(0, Number(document.getElementById('famWeddingTr').value) || 0),
            babyTr: Math.max(0, Number(document.getElementById('famBabyTr').value) || 0),
            savedTr: Math.max(0, Number(document.getElementById('famSavedTr').value) || 0),
            months: Math.max(1, Number(document.getElementById('famMonths').value) || 24)
          };
          saveState();
          renderNoxhAndFamily();
        });
      });
      document.getElementById('addDepositForm')?.addEventListener('submit', e => {
        e.preventDefault();
        const bank = document.getElementById('depBank').value.trim();
        const amount = Number(document.getElementById('depAmount').value) || 0;
        const rate = Math.max(0, parseNum(document.getElementById('depRate').value, 5.5));
        const maturity = document.getElementById('depMaturity').value;
        if (!bank || amount <= 0 || !maturity) return;
        if (!state.deposits) state.deposits = [];
        state.deposits.push({ id: 'dep_' + Date.now(), bank, amount, rate, maturity });
        document.getElementById('depBank').value = '';
        document.getElementById('depAmount').value = '';
        saveState();
        renderDepositsAndDca();
        showToast('Đã thêm sổ tiết kiệm kỳ hạn');
      });
      document.getElementById('depositList')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-del-dep]');
        if (!btn) return;
        state.deposits = (state.deposits || []).filter(d => d.id !== btn.dataset.delDep);
        saveState();
        renderDepositsAndDca();
      });
      document.getElementById('addDcaForm')?.addEventListener('submit', e => {
        e.preventDefault();
        const asset = document.getElementById('dcaAsset').value;
        const qty = Number(document.getElementById('dcaQty').value) || 0;
        const costTr = Number(document.getElementById('dcaCostTr').value) || 0;
        if (qty <= 0 || costTr <= 0) return;
        if (!state.dcaLogs) state.dcaLogs = [];
        state.dcaLogs.push({ id: 'dca_' + Date.now(), date: getTodayKey(), asset, qty, costTr });
        document.getElementById('dcaQty').value = '';
        document.getElementById('dcaCostTr').value = '';
        saveState();
        renderDepositsAndDca();
        showToast('Đã ghi lệnh tích sản DCA');
      });
      document.getElementById('fitHistoryList')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-del-fit]');
        if (!btn) return;
        const idx = Number(btn.dataset.delFit);
        const item = (state.fitnessLogs || [])[idx];
        if (!item) return;
        askConfirm(`Xóa kỳ kiểm tra thể lực ngày ${item.date}?`, () => {
          state.fitnessLogs.splice(idx, 1);
          saveState();
          renderFitnessAndLeave();
          if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
          showToast('Đã xóa kỳ kiểm tra thể lực');
        });
      });
      document.getElementById('dcaLogList')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-del-dca]');
        if (!btn) return;
        state.dcaLogs = (state.dcaLogs || []).filter(l => l.id !== btn.dataset.delDca);
        saveState();
        renderDepositsAndDca();
      });
      document.getElementById('microLibraryGrid')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-micro-id]');
        if (!btn) return;
        const modId = btn.dataset.microId;
        if (!state.microRead) state.microRead = {};
        const mod = MICRO_LIBRARY.find(m => m.id === modId);
        const qList = (mod && mod.quiz) || [];
        const quizAns = state.microQuizAns || {};
        const allRight = qList.length > 0 && qList.every((it, qi) => quizAns[`${modId}_${qi}`] === it.ans);
        const currentlyMastered = !!state.microRead[modId] || allRight;
        if (currentlyMastered) {
          state.microRead[modId] = false;
          if (state.microQuizAns) {
            qList.forEach((_, qi) => { delete state.microQuizAns[`${modId}_${qi}`]; });
          }
        } else {
          state.microRead[modId] = true;
        }
        saveState();
        if (typeof renderMicroLibraryV11 === 'function') renderMicroLibraryV11(); else renderMicroLibrary();
      });
      document.getElementById('addEvidenceForm')?.addEventListener('submit', e => {
        e.preventDefault();
        const year = Number(document.getElementById('evYear').value) || new Date().getFullYear();
        const type = document.getElementById('evType').value;
        const title = document.getElementById('evTitle').value.trim();
        const ref = document.getElementById('evRef').value.trim();
        if (!title) return;
        if (!state.evidences) state.evidences = [];
        state.evidences.push({ id: 'ev_' + Date.now(), year, type, title, ref });
        document.getElementById('evTitle').value = '';
        document.getElementById('evRef').value = '';
        saveState();
        renderEvidences();
        if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
        renderQuarterlyReview();
        showToast('Đã lưu chứng cứ vào Hồ sơ năng lực');
      });
      document.getElementById('evidenceList')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-del-ev]');
        if (!btn) return;
        state.evidences = (state.evidences || []).filter(x => x.id !== btn.dataset.delEv);
        saveState();
        renderEvidences();
        if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
        renderQuarterlyReview();
      });
      document.getElementById('exportEvidenceDraftBtn')?.addEventListener('click', () => {
        const prof = state.profile || DEFAULT_STATE.profile;
        const items = (state.evidences || []).slice().sort((a, b) => b.year - a.year);
        const lines = [
          `HỒ SƠ TỔNG HỢP CHỨNG CỨ THI ĐUA & NĂNG LỰC CÁ NHÂN`,
          `Họ tên: ${prof.rank || 'Thượng úy'} ${prof.name || '[Họ tên]'} | Đơn vị: ${prof.dept || 'Nhà máy Z181'}`,
          `Ngày xuất: ${getTodayKey()}`,
          '',
          '1. CHỨNG CỨ KHEN THƯỞNG, SÁNG KIẾN & CHỨNG CHỈ:',
          ...(items.length ? items.map(i => `- [${i.year}] (${i.type}) ${i.title}${i.ref ? ` — ${i.ref}` : ''}`) : ['- Chưa có dữ liệu']),
          '',
          '2. NHẬT KÝ SÁNG KIẾN CẢI TIẾN Z181:',
          ...(state.innovations.length ? state.innovations.map(i => `- ${i.title} (${i.area} — ${i.status})${i.impact ? `: ${i.impact}` : ''}`) : ['- Chưa có dữ liệu'])
        ];
        copyTextSafe(lines.join('\n'));
      });
    }


    // ==================== V9 PHASE A, B, C MODULES ====================
    const EIA96_TABLE = [
      100,102,105,107,110,113,115,118,121,124,127,130,133,137,140,143,147,150,154,158,162,165,169,174,
      178,182,187,191,196,200,205,210,215,221,226,232,237,243,249,255,261,267,274,280,287,294,301,309,
      316,324,332,340,348,357,365,374,383,392,402,412,422,432,442,453,464,475,487,499,511,523,536,549,
      562,576,590,604,619,634,649,665,681,698,715,732,750,768,787,806,825,845,866,887,909,931,953,976
    ];
    const EIA96_MULT = { Z:0.001, Y:0.01, R:0.01, X:0.1, S:0.1, A:1, B:10, H:10, C:100, D:1000, E:10000, F:100000 };
    // [SMT_FAULTS moved to modular js/content_*.js in v11]
    // [KCS_STEPS moved to modular js/content_*.js in v11]
    // [GRAD_STEPS moved to modular js/content_*.js in v11]
    // [ELDER_CARE_STEPS moved to modular js/content_*.js in v11]


    function formatOhm(val) {
      if (val >= 1e6) return (val / 1e6).toFixed(2).replace(/\.?0+$/, '') + ' MΩ';
      if (val >= 1e3) return (val / 1e3).toFixed(2).replace(/\.?0+$/, '') + ' kΩ';
      if (val > 0 && val < 0.1) return (val * 1000).toFixed(2).replace(/\.?0+$/, '') + ' mΩ';
      return val.toFixed(3).replace(/\.?0+$/, '') + ' Ω';
    }

    function decodeSmdResistor() {
      const el = document.getElementById('smdCodeInput');
      const out = document.getElementById('smdResult');
      if (!el || !out) return;
      const raw = el.value.trim().toUpperCase();
      if (!raw) { out.textContent = 'Nhập mã in trên thân điện trở SMD...'; return; }
      if (/^0+$/.test(raw)) { out.innerHTML = 'Giá trị: <strong>0 Ω</strong> (Jumper / Cầu nối mạch)'; return; }
      if (/^(?:[0-9]+[RKM][0-9]*|[0-9]*[RKM][0-9]+)$/.test(raw)) {
        const unit = raw.match(/[RKM]/)[0];
        const mult = unit === 'M' ? 1e6 : (unit === 'K' ? 1e3 : 1);
        const val = parseFloat(raw.replace(unit, '.')) * mult;
        out.innerHTML = `Giá trị: <strong>${formatOhm(val)}</strong> (Mã thập phân ${unit})`;
        return;
      }
      if (/^\d{3}$/.test(raw)) {
        const val = parseInt(raw.slice(0, 2), 10) * Math.pow(10, parseInt(raw[2], 10));
        out.innerHTML = `Giá trị: <strong>${formatOhm(val)}</strong> (Chuẩn 3 chữ số ±5%)`;
        return;
      }
      if (/^\d{4}$/.test(raw)) {
        const val = parseInt(raw.slice(0, 3), 10) * Math.pow(10, parseInt(raw[3], 10));
        out.innerHTML = `Giá trị: <strong>${formatOhm(val)}</strong> (Chuẩn 4 chữ số ±1%)`;
        return;
      }
      if (/^(0[1-9]|[1-8]\d|9[0-6])[ZYRXSABHCDEF]$/.test(raw)) {
        const idx = parseInt(raw.slice(0, 2), 10) - 1;
        const mult = EIA96_MULT[raw[2]];
        const val = EIA96_TABLE[idx] * mult;
        out.innerHTML = `Giá trị: <strong>${formatOhm(val)}</strong> (Chuẩn EIA-96 độ chính xác ±1%)`;
        return;
      }
      out.innerHTML = '<span class="text-amber-700 dark:text-amber-300">Chưa nhận diện được mã này. Thử dạng: 472, 4992, 4R7, 01C, 68X.</span>';
    }

    function calcPcbTrace() {
      const out = document.getElementById('pcbResult');
      if (!out) return;
      const I = Math.max(0.05, Number(document.getElementById('pcbCurrent')?.value) || 2);
      const dT = Math.max(1, Number(document.getElementById('pcbTempRise')?.value) || 10);
      const oz = Number(document.getElementById('pcbCopperOz')?.value) || 1;
      const layer = document.getElementById('pcbLayer')?.value || 'ext';
      const k = layer === 'ext' ? 0.048 : 0.024;
      const areaMils2 = Math.pow(I / (k * Math.pow(dT, 0.44)), 1 / 0.725);
      const widthMil = areaMils2 / (1.378 * oz);
      const widthMm = widthMil * 0.0254;
      out.innerHTML = `<div>Độ rộng tối thiểu: <strong class="text-olive-900 dark:text-brass-300 text-sm">${widthMm.toFixed(2)} mm</strong> (${widthMil.toFixed(1)} mil)</div>
        <div class="text-[11px] text-stone-500 dark:text-olive-300 mt-0.5">Gợi ý thiết kế an toàn khí tài: lấy dư +20% → <strong>${(widthMm * 1.2).toFixed(2)} mm</strong>.</div>`;
    }

    function calcRfDbm() {
      const out = document.getElementById('rfResult');
      if (!out) return;
      const rawDbm = (document.getElementById('rfDbmInput')?.value ?? '').trim();
      if (!rawDbm) { out.innerHTML = '<div class="text-stone-500">Nhập giá trị công suất (dBm) để quy đổi...</div>'; return; }
      const dbm = Number(rawDbm);
      if (!Number.isFinite(dbm)) {
        out.innerHTML = '<div class="text-amber-700 dark:text-amber-300">Giá trị dBm không hợp lệ.</div>';
        return;
      }
      if (dbm < -200 || dbm > 200) {
        out.innerHTML = '<div class="text-amber-700 dark:text-amber-300">Nhập giá trị trong dải vật lý hợp lệ (-200 đến +200 dBm).</div>';
        return;
      }
      const mw = Math.pow(10, dbm / 10);
      const w = mw / 1000;
      const vrms = Math.sqrt(w * 50);
      const vpp = vrms * 2 * Math.SQRT2;
      // v13.5: tự chọn tiền tố SI (W → mW → µW → nW → pW → fW) để đọc được độ nhạy thu −90…−130 dBm
      const fmtSi = (val, unit) => {
        const pref = [['', 1], ['m', 1e-3], ['µ', 1e-6], ['n', 1e-9], ['p', 1e-12], ['f', 1e-15], ['a', 1e-18]];
        if (val === 0) return `0 ${unit}`;
        for (const [p, f] of pref) {
          if (Math.abs(val) >= f * (1 - 1e-9)) {
            const x = val / f;
            return `${x >= 100 ? x.toFixed(1) : x >= 10 ? x.toFixed(2) : x.toFixed(3)} ${p}${unit}`;
          }
        }
        return `${val.toExponential(2)} ${unit}`;
      };
      const mwStr = w >= 1000 ? `${(w / 1000).toFixed(3)} kW` : fmtSi(w, 'W');
      out.innerHTML = `
        <div>Công suất: <strong class="text-olive-900 dark:text-brass-300">${mwStr}</strong></div>
        <div>Điện áp (tải 50 Ω): <strong>${fmtSi(vrms, 'Vrms')}</strong> (≈ ${fmtSi(vpp, 'Vpp')})</div>
        <div class="text-[10px] text-stone-500 dark:text-olive-300">Mốc nhớ nhanh: 0 dBm = 1 mW · +3 dB = ×2 công suất · +10 dB = ×10.</div>
      `;
    }

    function renderFieldTools() {
      decodeSmdResistor();
      calcPcbTrace();
      calcRfDbm();

      const q = (document.getElementById('smtFaultSearch')?.value || '').trim().toLowerCase();
      const grid = document.getElementById('smtFaultGrid');
      if (grid) {
        const filtered = SMT_FAULTS.filter(f => !q || (f.name + ' ' + f.cause + ' ' + f.fix).toLowerCase().includes(q));
        grid.innerHTML = filtered.map(f => `
          <div class="p-3.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-1">
            <div class="font-bold text-olive-900 dark:text-brass-300">${f.name}</div>
            <div class="text-stone-600 dark:text-olive-200"><strong>Nguyên nhân:</strong> ${f.cause}</div>
            <div class="text-emerald-800 dark:text-emerald-300"><strong>Cách chỉnh:</strong> ${f.fix}</div>
          </div>
        `).join('');
      }

      const kcsEl = document.getElementById('kcsChecklist');
      const kcsDone = KCS_STEPS.filter(s => (state.kcsChecks || {})[s.id]).length;
      const kcsBadge = document.getElementById('kcsProgressBadge');
      if (kcsBadge) kcsBadge.textContent = `${kcsDone}/${KCS_STEPS.length}`;
      if (kcsEl) {
        kcsEl.innerHTML = KCS_STEPS.map(s => {
          const chk = !!(state.kcsChecks || {})[s.id];
          return `<label class="flex items-start gap-2 p-2.5 rounded-xl border cursor-pointer ${chk ? 'bg-emerald-50/70 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
            <input type="checkbox" data-kcs-id="${s.id}" ${chk ? 'checked' : ''} class="mt-0.5 w-3.5 h-3.5 rounded text-olive-800">
            <span class="${chk ? 'line-through text-stone-400' : 'text-stone-700 dark:text-olive-200'}">${s.text}</span>
          </label>`;
        }).join('');
      }
    }

    function renderGradAndImrad() {
      const gradEl = document.getElementById('gradChecklist');
      const gDone = GRAD_STEPS.filter(s => (state.gradChecks || {})[s.id]).length;
      const gBadge = document.getElementById('gradProgressBadge');
      if (gBadge) gBadge.textContent = `${gDone}/${GRAD_STEPS.length}`;
      if (gradEl) {
        gradEl.innerHTML = GRAD_STEPS.map(s => {
          const chk = !!(state.gradChecks || {})[s.id];
          return `<label class="flex items-start gap-2 p-2.5 rounded-xl border cursor-pointer ${chk ? 'bg-emerald-50/70 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
            <input type="checkbox" data-grad-id="${s.id}" ${chk ? 'checked' : ''} class="mt-0.5 w-3.5 h-3.5 rounded text-olive-800">
            <span class="${chk ? 'line-through text-stone-400' : 'text-stone-700 dark:text-olive-200'}">${s.text}</span>
          </label>`;
        }).join('');
      }

      const prev = document.getElementById('imradPreview');
      if (prev) {
        const prof = state.profile || DEFAULT_STATE.profile;
        const title = document.getElementById('imradTitle')?.value.trim() || '[Tên bài báo]';
        const method = document.getElementById('imradMethod')?.value.trim() || '[Phương pháp]';
        const res = document.getElementById('imradResult')?.value.trim() || '[Kết quả định lượng]';
        prev.textContent = `TIÊU ĐỀ: ${title}
Tác giả: ${prof.rank || 'Thượng úy'} ${prof.name || '[Họ tên]'} — ${prof.dept || 'Nhà máy Z181, TC CNQP'}

1. TÓM TẮT (Abstract): Nêu bối cảnh bài toán tại Z181, phương pháp tiếp cận và kết quả cốt lõi.
2. ĐẶT VẤN ĐỀ (Introduction): Phân tích hạn chế quy trình hiện tại và tính cấp thiết nâng cao độ tin cậy khí tài.
3. PHƯƠNG PHÁP & THỰC NGHIỆM (Methods): ${method}.
4. KẾT QUẢ & THẢO LUẬN (Results & Discussion): ${res}. So sánh bảng số liệu trước–sau cải tiến.
5. KẾT LUẬN (Conclusion): Khẳng định hiệu quả kinh tế–kỹ thuật và hướng nhân rộng trong Tổng cục CNQP.`;
      }
    }

    function renderElderCare() {
      const el = document.getElementById('elderCareList');
      const done = ELDER_CARE_STEPS.filter(s => (state.elderChecks || {})[s.id]).length;
      const badge = document.getElementById('elderCareBadge');
      if (badge) badge.textContent = `${done}/${ELDER_CARE_STEPS.length}`;
      if (el) {
        el.innerHTML = ELDER_CARE_STEPS.map(s => {
          const chk = !!(state.elderChecks || {})[s.id];
          return `<label class="flex items-start gap-2 p-2.5 rounded-xl border cursor-pointer ${chk ? 'bg-emerald-50/70 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
            <input type="checkbox" data-elder-id="${s.id}" ${chk ? 'checked' : ''} class="mt-0.5 w-3.5 h-3.5 rounded text-olive-800">
            <span class="${chk ? 'line-through text-stone-400' : 'text-stone-700 dark:text-olive-200'}">${s.text}</span>
          </label>`;
        }).join('');
      }
    }

    function renderFloatingShockAndDualIncome() {
      // Floating-rate shock
      const rb = state.rentBuy || DEFAULT_STATE.rentBuy;
      const delta = Number(state.rbShockDelta) || 3;
      const sel = document.getElementById('rbShockDelta');
      if (sel) sel.value = String(delta);
      const loanTr = Math.max(0, parseNum(rb.price, 0) - parseNum(rb.down, 0));
      const nM = Math.max(12, parseNum(rb.years, 15) * 12);
      const baseRatePct = Math.max(0, parseNum(rb.rate, 6.5));
      const rBase = (baseRatePct / 100) / 12;
      const rShock = ((baseRatePct + delta) / 100) / 12;
      const pmtBase = loanTr > 0 ? (rBase > 0 ? (loanTr * rBase * Math.pow(1 + rBase, nM)) / (Math.pow(1 + rBase, nM) - 1) : loanTr / nM) : 0;
      const pmtShock = loanTr > 0 ? (rShock > 0 ? (loanTr * rShock * Math.pow(1 + rShock, nM)) / (Math.pow(1 + rShock, nM) - 1) : loanTr / nM) : 0;
      const sal = computeNetSalary();
      const myIncTr = sal.netTotal / 1000000;
      const spouseTr = Number((state.dualIncome || {}).spouseInc) || 0;
      const dtiSoloShock = myIncTr > 0 ? Math.round((pmtShock / myIncTr) * 100) : 0;
      const dtiDualShock = (myIncTr + spouseTr) > 0 ? Math.round((pmtShock / (myIncTr + spouseTr)) * 100) : 0;
      const shockOut = document.getElementById('rentBuyShockResult');
      if (shockOut) {
        const danger = dtiSoloShock > 45;
        shockOut.className = `p-3 rounded-xl border text-xs ${danger ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-900 dark:text-red-200' : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'}`;
        shockOut.innerHTML = `Khi lãi suất thả nổi lên <strong>${(baseRatePct + delta).toFixed(1)}%/năm</strong>: tiền trả góp tăng từ <strong class="money-sensitive">${pmtBase.toFixed(2)} tr</strong> lên <strong class="money-sensitive">${pmtShock.toFixed(2)} tr/tháng</strong> (+${(pmtShock - pmtBase).toFixed(2)} tr). Tỷ lệ trả nợ/thu nhập: <strong>${dtiSoloShock}%</strong> (nếu vay 1 mình) vs. <strong>${dtiDualShock}%</strong> (nếu gộp thu nhập 2 vợ chồng).`;
      }

      // Dual-income household
      const di = state.dualIncome || DEFAULT_STATE.dualIncome;
      setInputIfNotFocused('dualSpouseInc', di.spouseInc);
      setInputIfNotFocused('dualSharedExp', di.sharedExp);
      setInputIfNotFocused('dualSharedSavePct', di.savePct);
      const totalFam = myIncTr + Math.max(0, parseNum(di.spouseInc, 0));
      const myRatio = totalFam > 0 ? myIncTr / totalFam : 0.5;
      const spRatio = 1 - myRatio;
      const sharedExp = Math.max(0, parseNum(di.sharedExp, 0));
      const savePctSafe = Math.max(0, Math.min(80, parseNum(di.savePct, 35)));
      const sharedSave = totalFam * (savePctSafe / 100);
      const totalSharedPool = sharedExp + sharedSave;
      const deficitTr = Math.max(0, totalSharedPool - totalFam);
      const myContrib = totalSharedPool * myRatio;
      const spContrib = totalSharedPool * spRatio;
      const myPersonal = Math.max(0, myIncTr - myContrib);
      const spPersonal = Math.max(0, Math.max(0, parseNum(di.spouseInc, 0)) - spContrib);
      const diOut = document.getElementById('dualIncomeResult');
      if (diOut) {
        diOut.innerHTML = `
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-1">
            <div class="text-[11px] text-stone-500 dark:text-olive-300">Tổng thu nhập hộ gia đình</div>
            <div class="text-base font-extrabold text-olive-900 dark:text-white money-sensitive">${totalFam.toFixed(1).replace('.', ',')} tr/tháng</div>
            <div class="text-[11px] text-stone-500 dark:text-olive-400">Tỷ trọng: Bạn ${Math.round(myRatio * 100)}% · Vợ/Chồng ${Math.round(spRatio * 100)}%</div>
          </div>
          <div class="p-3 rounded-xl bg-olive-50 dark:bg-olive-800/40 border border-olive-200 dark:border-olive-700 space-y-1">
            <div class="text-[11px] font-bold text-olive-900 dark:text-brass-300">Góp Quỹ Chung (Chi + Tích lũy ${savePctSafe}%)</div>
            <div class="money-sensitive">Bạn góp: <strong>${myContrib.toFixed(1)} tr</strong> · Vợ/Chồng góp: <strong>${spContrib.toFixed(1)} tr</strong></div>
            <div class="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold money-sensitive">Tích lũy chung: ${sharedSave.toFixed(1)} tr/tháng</div>
          </div>
          <div class="p-3 rounded-xl bg-brass-50 dark:bg-brass-500/10 border border-brass-200 dark:border-brass-500/30 space-y-1">
            <div class="text-[11px] font-bold text-brass-800 dark:text-brass-300">Quỹ Tự Do Cá Nhân (Không kiểm soát)</div>
            <div class="money-sensitive">Của bạn: <strong>${myPersonal.toFixed(1)} tr</strong> · Của vợ/chồng: <strong>${spPersonal.toFixed(1)} tr</strong></div>
            <div class="text-[11px] ${deficitTr > 0 ? 'text-red-700 dark:text-red-300 font-semibold' : 'text-stone-600 dark:text-olive-300'}">${deficitTr > 0 ? `⚠ Quỹ chung đang vượt tổng thu nhập ${deficitTr.toFixed(1)} tr/tháng — cần giảm chi chung hoặc tỷ lệ tích lũy.` : 'Giảm 90% xung đột tiền bạc trong hôn nhân.'}</div>
          </div>
        `;
      }
    }

    function renderQuarterlyReview() {
      const now = new Date();
      const qNum = Math.floor(now.getMonth() / 3) + 1;
      const qLabel = `Q${qNum}/${now.getFullYear()}`;
      const lblEl = document.getElementById('qReviewLabel');
      if (lblEl) lblEl.textContent = qLabel;

      const curYear = now.getFullYear();
      const qStartM = (qNum - 1) * 3 + 1;
      const qEndM = qStartM + 2;
      const qExp = (state.expenses || []).filter(e => {
        const ym = getExpenseMonth(e.date);
        const [y, m] = ym.split('-').map(Number);
        return y === curYear && m >= qStartM && m <= qEndM && e.cat !== 'save';
      }).reduce((a, e) => a + (Number(e.amount) || 0), 0);

      const depSum = (state.deposits || []).reduce((a, d) => a + (Number(d.amount) || 0), 0);
      const dcaSum = (state.dcaLogs || []).reduce((a, l) => a + (Number(l.costTr) || 0), 0);
      const lastFit = (state.fitnessLogs || [])[0];
      const knownFc = getAllFlashcards().filter(c => state.fcKnown[c.id]).length;

      const grid = document.getElementById('quarterlyReviewGrid');
      if (grid) {
        grid.innerHTML = `
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
            <div class="text-[10px] uppercase text-stone-500 dark:text-olive-300">Chi tiêu ${qLabel}</div>
            <div class="font-extrabold text-sm text-olive-900 dark:text-white mt-0.5 money-sensitive">${formatShortMillion(qExp)}</div>
          </div>
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
            <div class="text-[10px] uppercase text-stone-500 dark:text-olive-300">Sổ TK + Vốn DCA</div>
            <div class="font-extrabold text-sm text-emerald-700 dark:text-emerald-400 mt-0.5 money-sensitive">${(depSum + dcaSum).toFixed(1)} tr</div>
          </div>
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
            <div class="text-[10px] uppercase text-stone-500 dark:text-olive-300">Thể lực &amp; Anh ngữ</div>
            <div class="font-extrabold text-sm text-olive-900 dark:text-white mt-0.5">${lastFit ? escapeHtml(lastFit.overall.replace('Xếp loại: ', '')) : 'Chưa chấm'} · ${knownFc}/${getAllFlashcards().length} thẻ</div>
          </div>
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
            <div class="text-[10px] uppercase text-stone-500 dark:text-olive-300">Sáng kiến &amp; Chứng cứ</div>
            <div class="font-extrabold text-sm text-brass-700 dark:text-brass-300 mt-0.5">${state.innovations.length} SK · ${(state.evidences || []).length} chứng cứ</div>
          </div>
        `;
      }
    }

    function initV9Events() {
      document.getElementById('smdCodeInput')?.addEventListener('input', decodeSmdResistor);
      ['pcbCurrent', 'pcbTempRise', 'pcbCopperOz', 'pcbLayer'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', () => calcPcbTrace());
        document.getElementById(id)?.addEventListener('change', () => calcPcbTrace());
      });
      document.getElementById('rfDbmInput')?.addEventListener('input', calcRfDbm);
      document.getElementById('smtFaultSearch')?.addEventListener('input', renderFieldTools);
      document.getElementById('kcsChecklist')?.addEventListener('change', e => {
        const id = e.target.dataset.kcsId;
        if (!id) return;
        if (!state.kcsChecks) state.kcsChecks = {};
        state.kcsChecks[id] = e.target.checked;
        saveState();
        renderFieldTools();
      });
      document.getElementById('gradChecklist')?.addEventListener('change', e => {
        const id = e.target.dataset.gradId;
        if (!id) return;
        if (!state.gradChecks) state.gradChecks = {};
        state.gradChecks[id] = e.target.checked;
        saveState();
        renderGradAndImrad();
        if (typeof renderPromoReadiness === 'function') renderPromoReadiness();
      });
      ['imradTitle', 'imradMethod', 'imradResult'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', renderGradAndImrad);
      });
      document.getElementById('copyImradBtn')?.addEventListener('click', () => {
        const txt = document.getElementById('imradPreview')?.textContent || '';
        if (txt) copyTextSafe(txt);
      });
      document.getElementById('elderCareList')?.addEventListener('change', e => {
        const id = e.target.dataset.elderId;
        if (!id) return;
        if (!state.elderChecks) state.elderChecks = {};
        state.elderChecks[id] = e.target.checked;
        saveState();
        renderElderCare();
      });
      document.getElementById('rbShockDelta')?.addEventListener('change', e => {
        state.rbShockDelta = Number(e.target.value) || 3;
        saveState();
        renderFloatingShockAndDualIncome();
      });
      ['dualSpouseInc', 'dualSharedExp', 'dualSharedSavePct'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', () => {
          state.dualIncome = {
            spouseInc: Math.max(0, parseNum(document.getElementById('dualSpouseInc').value, 0)),
            sharedExp: Math.max(0, parseNum(document.getElementById('dualSharedExp').value, 0)),
            savePct: Math.max(0, Math.min(80, parseNum(document.getElementById('dualSharedSavePct').value, 35)))
          };
          saveState();
          renderFloatingShockAndDualIncome();
        });
      });
      document.getElementById('syncHoldingsFromLogsBtn')?.addEventListener('click', () => {
        const cash = (state.deposits || []).reduce((a, d) => a + (Number(d.amount) || 0), 0);
        let gold = 0, etf = 0, stock = 0;
        (state.dcaLogs || []).forEach(l => {
          const c = Number(l.costTr) || 0;
          if ((l.asset || '').includes('Vàng')) gold += c;
          else if ((l.asset || '').includes('ETF')) etf += c;
          else stock += c;
        });
        if (cash + gold + etf + stock <= 0) {
          showToast('Chưa có dữ liệu Sổ tiết kiệm hoặc DCA để đồng bộ');
          return;
        }
        state.holdings = { cash: Number(cash.toFixed(1)), gold: Number(gold.toFixed(1)), etf: Number(etf.toFixed(1)), stock: Number(stock.toFixed(1)) };
        saveState();
        renderRebalancer();
        showToast('Đã đồng bộ số dư từ Sổ tiết kiệm & DCA');
      });
      document.getElementById('syncNetWorthBtn')?.addEventListener('click', () => {
        const h = state.holdings || {};
        const tot = (Number(h.cash) || 0) + (Number(h.gold) || 0) + (Number(h.etf) || 0) + (Number(h.stock) || 0);
        const now = new Date();
        const label = `Q${Math.floor(now.getMonth() / 3) + 1}/${now.getFullYear()}`;
        const idx = state.netWorthHistory.findIndex(x => x.label === label);
        const apply = () => {
          if (idx >= 0) state.netWorthHistory[idx].assets = Math.round(tot);
          else state.netWorthHistory.push({ label, assets: Math.round(tot), debt: 0 });
          saveState();
          renderNetWorth();
          renderAnnualPortfolio();
          showToast(`Đã cập nhật Tài sản ròng kỳ ${label}: ${Math.round(tot)} tr`);
        };
        if (idx >= 0) {
          const old = state.netWorthHistory[idx];
          askConfirm(`Kỳ ${label} đã có mốc (tài sản ${old.assets} tr). Ghi đè tổng tài sản bằng ${Math.round(tot)} tr từ danh mục hiện tại?`, apply);
        } else apply();
      });
      document.getElementById('copyQuarterlyBtn')?.addEventListener('click', () => {
        const qLbl = document.getElementById('qReviewLabel')?.textContent || 'Quý hiện tại';
        const prof = state.profile || DEFAULT_STATE.profile;
        const depSum = (state.deposits || []).reduce((a, d) => a + (Number(d.amount) || 0), 0);
        const dcaSum = (state.dcaLogs || []).reduce((a, l) => a + (Number(l.costTr) || 0), 0);
        const knownFc = getAllFlashcards().filter(c => state.fcKnown[c.id]).length;
        const txt = [
          `BÁO CÁO TỔNG KẾT ${qLbl} — ${prof.rank || 'Thượng úy'} ${prof.name || ''}`.trim(),
          `Đơn vị: ${prof.dept || 'Nhà máy Z181'} | Ngày: ${getTodayKey()}`,
          `- Chuỗi thói quen: ${computeStreak()} ngày | Anh ngữ kỹ thuật: ${knownFc}/${getAllFlashcards().length} thẻ`,
          `- Sáng kiến Z181: ${state.innovations.length} mục | Chứng cứ thi đua: ${(state.evidences || []).length} mục`,
          `- Sổ tiết kiệm + Vốn DCA: ${(depSum + dcaSum).toFixed(1)} triệu đ`
        ].join('\n');
        copyTextSafe(txt);
      });
    }


    // ==================== V10 MODULES: SHORTCUTS, ACCORDIONS, CSV EXPORT, DEFENSE TIMER ====================
    const PINNED_SHORTCUTS = [
      { label: 'Tra cứu SMD/PCB', sub: 'Xưởng Z181', tab: 'work', workSub: 'field', icon: 'cpu' },
      { label: 'Sổ chi tiêu', sub: 'Theo tháng', tab: 'saving', savingSub: 'expenses', icon: 'receipt' },
      { label: 'Flashcard SRS', sub: '120 thẻ kỹ thuật', tab: 'work', workSub: 'flashcards', icon: 'languages' },
      { label: 'Sáng kiến 5 chặng', sub: 'Giải Sao Mai', tab: 'work', workSub: 'innovations', icon: 'lightbulb' }
    ];

    function renderPinnedShortcuts() {
      const sel = document.getElementById('lifeStageQuickSelect');
      if (sel) sel.value = state.lifeStage || 'prep';
      const bar = document.getElementById('pinnedShortcutsBar');
      if (!bar) return;
      bar.innerHTML = PINNED_SHORTCUTS.map((s, i) => `
        <button type="button" data-pin-idx="${i}" class="pin-shortcut-btn flex items-center gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-olive-950/60 hover:bg-olive-100 dark:hover:bg-olive-800 border border-stone-200 dark:border-olive-800 text-left transition-colors">
          <div class="w-7 h-7 rounded-lg bg-olive-800/10 dark:bg-brass-500/20 flex items-center justify-center shrink-0 text-olive-800 dark:text-brass-300">
            <i data-lucide="${s.icon}" class="w-4 h-4"></i>
          </div>
          <div class="min-w-0">
            <div class="font-bold text-olive-900 dark:text-white leading-tight">${s.label}</div>
            <div class="text-[10px] text-stone-500 dark:text-olive-300 leading-tight mt-0.5">${s.sub}</div>
          </div>
        </button>
      `).join('');
    }

    function applyLifeStageAccordions() {
      const stage = state.lifeStage || 'prep';
      const titles = {
        elder: 'Cẩm Nang Chăm Sóc & Dự Phòng Y Tế Cha Mẹ Lớn Tuổi',
        grad: 'Lộ Trình Cao Học (HV KTQS) & Khung Bài Báo IMRaD',
        dual: 'Quản Trị Dòng Tiền Hộ Gia Đình (2 Nguồn Thu Nhập)',
        familygoals: 'Checklist NOXH LLVT & Kịch Bản Kết Hôn / Sinh Con'
      };
      document.querySelectorAll('.v10-acc-card').forEach(card => {
        const key = card.dataset.v10Accordion;
        const openStages = (card.dataset.openStages || '').split(',');
        const shouldOpen = openStages.includes(stage);
        let banner = card.querySelector('.v10-acc-banner');
        if (!banner) {
          banner = document.createElement('button');
          banner.type = 'button';
          banner.className = 'v10-acc-banner col-span-full w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-stone-100 dark:bg-olive-800/70 border border-stone-200 dark:border-olive-700 text-left text-xs font-bold text-olive-900 dark:text-brass-200';
          banner.addEventListener('click', () => {
            card.classList.toggle('v10-collapsed');
            const isCol = card.classList.contains('v10-collapsed');
            banner.querySelector('.v10-acc-state').textContent = isCol ? 'Mở rộng ▾' : 'Thu gọn ▴';
          });
          card.prepend(banner);
        }
        card.classList.toggle('v10-collapsed', !shouldOpen);
        banner.innerHTML = `<span>${titles[key] || 'Mục mở rộng'}</span><span class="v10-acc-state text-[11px] font-semibold text-olive-700 dark:text-brass-300 shrink-0">${shouldOpen ? 'Thu gọn ▴' : 'Mở rộng ▾'}</span>`;
      });
    }

    async function exportCsvFile(filename, rows) {
      try {
        // v13.5: chặn chèn công thức khi mở bằng Excel/Numbers (ô văn bản bắt đầu bằng = + - @)
        const safeCell = v => {
          if (typeof v === 'number') return String(v);
          let s = String(v ?? '');
          if (/^[=+\-@\t\r]/.test(s) && !/^-?\d+([.,]\d+)?$/.test(s)) s = "'" + s;
          return s;
        };
        const csvLines = rows.map(r => r.map(v => `"${safeCell(v).replace(/"/g, '""')}"`).join(','));
        const csvContent = '\uFEFF' + csvLines.join('\r\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        if (navigator.share && typeof File !== 'undefined') {
          const file = new File([blob], filename, { type: 'text/csv' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({ files: [file], title: filename });
              showToast(`Đã chia sẻ tệp ${filename}`);
              return;
            } catch (err) {
              if (err && err.name === 'AbortError') return;
            }
          }
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`Đã tải tệp ${filename}`);
      } catch (e) {
        showToast('Không thể xuất CSV trên trình duyệt này');
      }
    }

    // 10-minute Defense Timer
    let defTimerSec = 600;
    let defTimerHandle = null;
    function updateDefTimerUI() {
      const disp = document.getElementById('defTimerDisplay');
      const bar = document.getElementById('defTimerBar');
      const ph = document.getElementById('defTimerPhase');
      if (!disp) return;
      const m = Math.floor(defTimerSec / 60);
      const s = defTimerSec % 60;
      disp.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      if (bar) bar.style.width = `${Math.round((defTimerSec / 600) * 100)}%`;
      const elapsed = 600 - defTimerSec;
      if (ph) {
        if (defTimerSec === 0) ph.textContent = '⏱ Hết 10 phút! Kết thúc phần trình bày & mời Hội đồng đặt câu hỏi.';
        else if (elapsed < 60) ph.textContent = 'Chặng 1/4 (0:00–1:00): Mở đầu, bối cảnh thực tế tại Z181 & tính cấp thiết.';
        else if (elapsed < 300) ph.textContent = 'Chặng 2/4 (1:00–5:00): Trình bày giải pháp kỹ thuật cốt lõi & điểm mới.';
        else if (elapsed < 480) ph.textContent = 'Chặng 3/4 (5:00–8:00): Kết quả đo kiểm QA/QC, số liệu ROI & khả năng nhân rộng.';
        else ph.textContent = `Chặng 4/4 (8:00–10:00): Tổng kết nhanh & sẵn sàng phản biện câu hỏi Hội đồng (luyện trước bộ ${typeof DEFENSE_QA !== 'undefined' ? DEFENSE_QA.length : 15} câu).`;
      }
    }

    function initV10Events() {
      document.getElementById('lifeStageQuickSelect')?.addEventListener('change', e => {
        state.lifeStage = e.target.value || 'prep';
        saveState();
        applyLifeStageAccordions();
        showToast('Đã điều chỉnh bố cục theo giai đoạn cuộc đời');
      });
      document.getElementById('pinnedShortcutsBar')?.addEventListener('click', e => {
        const btn = e.target.closest('.pin-shortcut-btn');
        if (!btn) return;
        const sc = PINNED_SHORTCUTS[Number(btn.dataset.pinIdx)];
        if (!sc) return;
        if (sc.workSub) state.workSubTab = sc.workSub;
        if (sc.savingSub) state.savingSubTab = sc.savingSub;
        switchTab(sc.tab);
      });
      document.getElementById('exportExpCsvBtn')?.addEventListener('click', () => {
        const m = state.selectedExpenseMonth || getCurrentMonthKey();
        const items = state.expenses.filter(ex => getExpenseMonth(ex.date) === m);
        const rows = [['Ngày', 'Nội dung', 'Nhóm lớn', 'Danh mục con', 'Số tiền (VNĐ)']];
        const catNamesCsv = { need: 'Thiết yếu', want: 'Linh hoạt', save: 'Tích lũy' };
        items.forEach(e => rows.push([e.date, e.note, catNamesCsv[e.cat] || e.cat, e.subCat || 'Khác', e.amount]));
        exportCsvFile(`chi_tieu_z181_${m}.csv`, rows);
      });
      document.getElementById('exportInvestCsvBtn')?.addEventListener('click', () => {
        const rows = [['Loại', 'Tài sản / Ngân hàng', 'Số lượng / Lãi suất', 'Số tiền (triệu đ)', 'Ngày / Đáo hạn']];
        (state.deposits || []).forEach(d => rows.push(['Sổ tiết kiệm', d.bank, `${d.rate}%/năm`, d.amount, d.maturity]));
        (state.dcaLogs || []).forEach(l => rows.push(['DCA Tích sản', l.asset, l.qty, l.costTr, l.date]));
        exportCsvFile(`tai_san_dca_z181_${getTodayKey()}.csv`, rows);
      });
      document.getElementById('exportEvidenceCsvBtn')?.addEventListener('click', () => {
        const rows = [['Năm', 'Phân loại', 'Nội dung thành tích', 'Số QĐ / Ghi chú']];
        (state.evidences || []).forEach(ev => rows.push([ev.year, ev.type, ev.title, ev.ref || '']));
        exportCsvFile(`chung_cu_thi_dua_z181_${getTodayKey()}.csv`, rows);
      });
      // v13.5: đồng hồ tính theo mốc thời gian thực (Date.now) → không chạy chậm/dừng khi iPhone khóa màn hình hay chuyển app
      let defTimerEndAt = 0;
      const tickDefTimer = () => {
        const left = Math.max(0, Math.round((defTimerEndAt - Date.now()) / 1000));
        if (left !== defTimerSec) { defTimerSec = left; updateDefTimerUI(); }
        if (left <= 0) {
          clearInterval(defTimerHandle); defTimerHandle = null;
          if (navigator.vibrate) { try { navigator.vibrate(300); } catch (e) {} }
          showToast('Đã hết 10 phút luyện bảo vệ!');
        }
      };
      document.getElementById('defTimerStartBtn')?.addEventListener('click', () => {
        if (defTimerHandle) return;
        if (defTimerSec <= 0) defTimerSec = 600;
        defTimerEndAt = Date.now() + defTimerSec * 1000;
        defTimerHandle = setInterval(tickDefTimer, 250);
      });
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && defTimerHandle) tickDefTimer();
      });
      document.getElementById('defTimerPauseBtn')?.addEventListener('click', () => {
        if (defTimerHandle) { tickDefTimer(); clearInterval(defTimerHandle); defTimerHandle = null; }
      });
      document.getElementById('defTimerResetBtn')?.addEventListener('click', () => {
        if (defTimerHandle) { clearInterval(defTimerHandle); defTimerHandle = null; }
        defTimerSec = 600;
        updateDefTimerUI();
      });
    }

    function renderAll() {
      applyTheme();
      applyPrivacyMode();
      ensureDailyHabitReset();
      markAllTabsDirty();
      switchWorkSubTab(state.workSubTab || 'skills');
      switchSavingSubTab(state.savingSubTab || 'salary');
      switchTab(state.activeTab || 'overview');
      if (window.lucide) lucide.createIcons();
    }

    window.addEventListener('DOMContentLoaded', () => {
      initEvents();
      initV8Events();
      initV9Events();
      initV10Events();
      if (typeof initModulesV13Events === 'function') initModulesV13Events();
      renderAll();
    });

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      window.addEventListener('load', () => {
        let swReloading = false;
        const notifyWaiting = (worker) => {
          if (!worker) return;
          window.__z181WaitingSw = worker;
          if (typeof showSwUpdateBanner === 'function') showSwUpdateBanner();
          else showToast('Đã sẵn sàng phiên bản mới — tải lại để áp dụng');
        };
        navigator.serviceWorker.register('./sw.js').then(reg => {
          if (reg.waiting && navigator.serviceWorker.controller) notifyWaiting(reg.waiting);
          reg.addEventListener('updatefound', () => {
            const nw = reg.installing;
            if (!nw) return;
            nw.addEventListener('statechange', () => {
              if (nw.state === 'installed' && navigator.serviceWorker.controller) notifyWaiting(nw);
            });
          });
        }).catch(() => {});
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (swReloading) return;
          swReloading = true;
          window.location.reload();
        });
      });
    }
