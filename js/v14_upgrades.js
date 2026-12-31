// La Bàn Sĩ Quan Trẻ — Z181 (v14.0) · Giai đoạn 1 & 2 UX, Tìm kiếm toàn cục, Quick Bench & Tối ưu iPhone
(function () {
  'use strict';

  const V14_FIELD_TOOLS = [
    { id: 'tool-smd', short: 'Giải mã SMD', desc: 'Điện trở dán 3/4 số, EIA-96', icon: 'cpu' },
    { id: 'tool-pcb', short: 'Độ rộng PCB', desc: 'Dòng tải IPC-2221B (mil/mm)', icon: 'sliders' },
    { id: 'tool-rf', short: 'RF dBm ↔ mW', desc: 'Quy đổi công suất & điện áp 50Ω', icon: 'activity' },
    { id: 'tool-msl', short: 'Tra cứu MSL', desc: 'Độ nhạy ẩm & sấy J-STD-033', icon: 'thermometer' },
    { id: 'tool-ipc', short: 'Cách điện IPC', desc: 'Khe hở Clearance IPC-2221B', icon: 'zap' },
    { id: 'tool-cpk', short: 'Cpk / FPY', desc: 'Năng lực quy trình & DPMO', icon: 'bar-chart-3' },
    { id: 'tool-reflow', short: 'Reflow & SMT', desc: 'Biểu đồ nhiệt & 10 lỗi hàn', icon: 'flame' },
    { id: 'tool-kcs', short: 'Nghiệm thu KCS', desc: 'Checklist thử nghiệm môi trường', icon: 'clipboard-check' },
    { id: 'tool-smd-pkg', short: 'Vỏ SMD 0201–2512', desc: 'Quy đổi Imperial ↔ Metric', icon: 'layers' },
    { id: 'tool-esd', short: 'ESD & Phòng sạch', desc: 'Chuẩn ANSI/ESD S20.20', icon: 'shield-check' }
  ];

  function safeEsc(s) {
    if (typeof escapeHtml === 'function') return escapeHtml(String(s == null ? '' : s));
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeVi(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // ==================== 1. GLOBAL SEARCH (FULL INDEX + KHÔNG DẤU + ⌘K) ====================
  function buildFullSearchIndex() {
    const items = [];
    const add = (title, sub, tab, opts) => {
      if (!title) return;
      items.push(Object.assign({ title, sub, tab, _norm: normalizeVi(title + ' ' + (sub || '') + ' ' + (opts && opts.keywords || '')) }, opts || {}));
    };

    // Life playbooks (base + extra)
    if (typeof LIFE_PLAYBOOKS !== 'undefined' && Array.isArray(LIFE_PLAYBOOKS)) {
      LIFE_PLAYBOOKS.forEach(p => add(p.title, 'Đời sống · ' + (p.badge || 'Cẩm nang'), 'life', { keywords: p.summary || '' }));
    }
    if (typeof LIFE_PLAYBOOKS_EXTRA !== 'undefined' && Array.isArray(LIFE_PLAYBOOKS_EXTRA)) {
      const seen = new Set(items.map(i => i.title));
      LIFE_PLAYBOOKS_EXTRA.forEach(p => {
        if (!seen.has(p.title)) add(p.title, 'Đời sống · ' + (p.badge || 'Cẩm nang'), 'life', { keywords: p.summary || '' });
      });
    }
    add('Nghỉ phép hằng năm (20 ngày) & Phép đặc biệt (TT 56/2025/TT-BQP)', 'Đời sống · Chế độ sĩ quan', 'life', { keywords: 'nghi phep thu tuc quan nhan tt56' });
    add('BHYT thân nhân quân nhân 100% ngân sách (TT 98/2025/TT-BQP)', 'Đời sống · Chế độ sĩ quan', 'life', { keywords: 'bao hiem y te cha me chuyen tuyen tt98' });
    add('Trình chấm điểm thể lực sĩ quan (chạy 100m, 3000m, xà đơn, bơi)', 'Đời sống · Thể lực', 'life', { keywords: 'the luc chay bo xa don boi loi' });
    add('Tự kiểm tra dấu hiệu quá tải (Burnout) & Phục hồi 7 ngày', 'Đời sống · Sức khỏe tinh thần', 'life', { keywords: 'burnout qua tai stress phuc hoi' });

    // Work scenarios + gray zone
    const allScenarios = (typeof getAllScenariosV12 === 'function')
      ? getAllScenariosV12()
      : (typeof WORK_SCENARIOS !== 'undefined' ? WORK_SCENARIOS : []);
    allScenarios.forEach(s => add(s.title, 'Xưởng Z181 · Tình huống ' + (s.isGrayZone ? '(Vùng xám)' : ''), 'work', { workSub: 'skills', keywords: s.context || '' }));

    // 18 Micro-Library articles
    if (typeof MICRO_LIBRARY !== 'undefined' && Array.isArray(MICRO_LIBRARY)) {
      MICRO_LIBRARY.forEach(m => add(m.title, 'Giáo trình Z181 · ' + (m.tag || 'Kỹ thuật'), 'work', { workSub: 'manage', anchorId: 'microLibraryGrid', keywords: (m.summary || '') + ' ' + (m.tag || '') }));
    }

    // 15 Defense Q&A
    if (typeof DEFENSE_QA !== 'undefined' && Array.isArray(DEFENSE_QA)) {
      DEFENSE_QA.forEach(q => add(q.q || q.question || q.title, 'Phản biện Hội đồng KH · ' + (q.cat || q.level || 'Sao Mai'), 'work', { workSub: 'manage', anchorId: 'defenseQaList', keywords: q.a || q.answer || '' }));
    }

    // 8 Leadership playbook
    if (typeof LEADERSHIP_PLAYBOOK !== 'undefined' && Array.isArray(LEADERSHIP_PLAYBOOK)) {
      LEADERSHIP_PLAYBOOK.forEach(l => add(l.title, 'Quản lý cơ sở · ' + (l.tag || 'Lãnh đạo'), 'work', { workSub: 'manage', keywords: l.desc || l.summary || '' }));
    }

    // 10 SMT faults
    if (typeof SMT_FAULTS !== 'undefined' && Array.isArray(SMT_FAULTS)) {
      SMT_FAULTS.forEach(f => add('Lỗi hàn SMT: ' + (f.name || f.title), 'Xưởng Z181 · Reflow & SMT', 'work', { workSub: 'field', fieldTool: 'tool-reflow', keywords: (f.cause || '') + ' ' + (f.fix || '') }));
    }

    // 12 Datasheet phrases
    if (typeof DATASHEET_PHRASES !== 'undefined' && Array.isArray(DATASHEET_PHRASES)) {
      DATASHEET_PHRASES.forEach(d => add((d.en || '') + ' — ' + (d.vi || ''), 'Mẫu câu Datasheet · Anh ngữ', 'work', { workSub: 'flashcards', anchorId: 'datasheetPhraseGrid' }));
    }

    // Templates & Innovations
    add('Mẫu báo cáo BLUF, Đề cương sáng kiến Sao Mai, 5 Whys, Tự kiểm điểm', 'Xưởng Z181 · Mẫu biểu', 'work', { workSub: 'templates', keywords: 'bluf 5 whys mau bieu bao cao' });
    add('Nhật ký Sáng kiến Sao Mai & Máy tính giá trị làm lợi ROI', 'Xưởng Z181 · Sáng kiến', 'work', { workSub: 'innovations', keywords: 'sao mai sang kien roi lam loi' });

    // All 10 Field tools
    V14_FIELD_TOOLS.forEach(t => add(t.short + ' — ' + t.desc, 'Công cụ xưởng 1 chạm', 'work', { workSub: 'field', fieldTool: t.id, keywords: t.id + ' ' + t.desc }));

    // 120+ Flashcards
    if (typeof getAllFlashcards === 'function') {
      getAllFlashcards().forEach((f, idx) => add(`${f.term} — ${f.meaning}`, 'Flashcard · ' + (f.cat || 'Anh ngữ'), 'work', { workSub: 'flashcards', fcIndex: idx, keywords: f.ctx || '' }));
    }

    // Career
    if (typeof CAREER_MILESTONES !== 'undefined' && Array.isArray(CAREER_MILESTONES)) {
      CAREER_MILESTONES.forEach(m => add(m.title, 'Sự nghiệp · ' + (m.pillar || 'Lộ trình'), 'career', { keywords: m.desc || '' }));
    }
    add('Kho chứng cứ thi đua, Ôn thi Cao học (HV KTQS/ĐHBK) & Bài báo IMRaD', 'Sự nghiệp · Hồ sơ năng lực', 'career', { keywords: 'cao hoc imrad chung cu thi dua dai uy' });

    // Finance (Saving + Invest)
    add('Bộ tính lương thực nhận sĩ quan, thâm niên, BHXH 8% & Thuế TNCN 5 bậc', 'Tài chính · Tính lương', 'saving', { savingSub: 'salary', keywords: 'luong thuc nhan thue tncn bhxh he so' });
    add('Sổ ghi chi tiêu theo tháng & Phân bổ dòng tiền', 'Tài chính · Chi tiêu', 'saving', { savingSub: 'expenses', keywords: 'chi tieu dong tien ngan sach' });
    add('Thuê nhà vs Vay mua nhà (NOXH LLVT), Hộ gia đình 2 thu nhập & Chia thưởng', 'Tài chính · Mục tiêu lớn', 'saving', { savingSub: 'goals', keywords: 'noxh mua nha thue nha ket hon sinh con thuong tet' });
    add('Mô phỏng lãi kép, Tái cân bằng danh mục, Tài sản ròng (Net Worth)', 'Tài chính · Đầu tư', 'invest', { keywords: 'lai kep net worth tai san rong etf vang' });
    add('Cẩm nang thị trường sập (Bear Market), Chống lừa đảo & Sổ tiền gửi / DCA', 'Tài chính · Quản trị rủi ro', 'invest', { keywords: 'bear market chong lua dao tiet kiem dca' });

    return items;
  }

  let _cachedSearchIndex = null;
  function getSearchIndex() {
    if (!_cachedSearchIndex) _cachedSearchIndex = buildFullSearchIndex();
    return _cachedSearchIndex;
  }

  window.invalidateV14SearchIndex = function () { _cachedSearchIndex = null; };

  window.runGlobalSearch = function (q) {
    const resultsEl = document.getElementById('globalSearchResults');
    if (!resultsEl) return;
    const raw = (q || '').trim();
    const norm = normalizeVi(raw);
    const all = getSearchIndex();

    let hits;
    if (!norm) {
      // Show quick curated top picks when empty
      hits = all.filter(it => it.fieldTool || it.tab === 'saving' || it.tab === 'invest').slice(0, 10);
    } else {
      const tokens = norm.split(' ').filter(Boolean);
      hits = all
        .map(it => {
          const matchedAll = tokens.every(tk => it._norm.includes(tk));
          if (!matchedAll) return null;
          const titleNorm = normalizeVi(it.title);
          let score = 1;
          if (titleNorm.startsWith(norm)) score += 10;
          else if (titleNorm.includes(norm)) score += 5;
          if (it.fieldTool) score += 2;
          return { it, score };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score)
        .map(x => x.it);
    }

    const total = hits.length;
    const shown = hits.slice(0, 20);
    if (!shown.length) {
      resultsEl.innerHTML = `<div class="p-4 text-center text-xs text-stone-500 dark:text-olive-300">Không tìm thấy kết quả cho "<strong>${safeEsc(raw)}</strong>". Thử từ khóa không dấu như <em>reflow, msl, bhyt, sao mai, luong</em>.</div>`;
      return;
    }

    const headerHtml = `<div class="px-2 pb-1.5 text-[11px] font-semibold text-stone-500 dark:text-olive-300 flex items-center justify-between">
      <span>${norm ? `Tìm thấy ${total} kết quả` : 'Gợi ý truy cập nhanh (hỗ trợ gõ không dấu)'}</span>
      ${total > 20 ? `<span>Hiển thị 20 đầu tiên</span>` : ''}
    </div>`;

    resultsEl.innerHTML = headerHtml + shown.map((h, i) => `
      <button type="button" data-v14-hit="${i}" class="search-hit-btn w-full text-left px-3 py-2.5 rounded-xl hover:bg-olive-50 dark:hover:bg-olive-800/70 transition-colors border border-transparent hover:border-olive-200 dark:hover:border-olive-700 flex items-start justify-between gap-2">
        <div class="min-w-0">
          <div class="font-semibold text-xs text-olive-900 dark:text-white truncate">${safeEsc(h.title)}</div>
          <div class="text-[11px] text-stone-500 dark:text-olive-300 truncate">${safeEsc(h.sub)}</div>
        </div>
        <span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-olive-100 dark:bg-olive-800 text-olive-800 dark:text-brass-300">Mở</span>
      </button>
    `).join('');

    resultsEl.querySelectorAll('[data-v14-hit]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const hit = shown[Number(btn.dataset.v14Hit)];
        if (!hit) return;
        if (typeof closeModal === 'function') closeModal('searchModal');
        if (typeof switchTab === 'function') switchTab(hit.tab);
        if (hit.workSub && typeof switchWorkSubTab === 'function') switchWorkSubTab(hit.workSub);
        if (hit.savingSub && typeof switchSavingSubTab === 'function') switchSavingSubTab(hit.savingSub);

        if (hit.fieldTool) {
          if (typeof window.focusV14FieldTool === 'function') window.focusV14FieldTool(hit.fieldTool, true);
          else if (typeof jumpToFieldTool === 'function') jumpToFieldTool(hit.fieldTool);
          return;
        }
        if (typeof hit.fcIndex === 'number' && typeof state !== 'undefined') {
          state.fcCatFilter = 'all';
          state.fcOnlyUnknown = false;
          state.fcIndex = hit.fcIndex;
          state.fcFlipped = false;
          if (typeof saveState === 'function') saveState();
          if (typeof renderFlashcard === 'function') renderFlashcard();
          return;
        }
        if (hit.anchorId) {
          setTimeout(() => {
            const el = document.getElementById(hit.anchorId);
            if (el) {
              const collapsedAcc = el.closest('.v14-acc-collapsed');
              if (collapsedAcc) collapsedAcc.querySelector('.v14-acc-toggle')?.click();
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              el.classList.add('ring-2', 'ring-brass-500');
              setTimeout(() => el.classList.remove('ring-2', 'ring-brass-500'), 1400);
            }
          }, 100);
        }
      });
    });
  };

  // ==================== 2. QUICK BENCH (2-COL GRID + PIN + FOCUSED MODE) ====================
  function getToolCardElement(anchorId) {
    const el = document.getElementById(anchorId);
    if (!el) return null;
    if (el.tagName === 'DIV' && el.classList.contains('rounded-2xl')) return el;
    return el.closest('.rounded-2xl');
  }

  function getPinnedTools() {
    if (typeof state !== 'undefined' && Array.isArray(state.pinnedTools) && state.pinnedTools.length) {
      return state.pinnedTools;
    }
    return ['tool-ipc', 'tool-msl', 'tool-smd', 'tool-reflow', 'tool-esd'];
  }

  function renderOverviewPinnedTools() {
    const firstBtn = document.querySelector('#tab-overview [data-jump-tool]');
    if (!firstBtn) return;
    const container = firstBtn.parentElement;
    if (!container) return;
    const pinned = getPinnedTools();
    // Preserve label if first child is a span/label
    const labelEl = container.querySelector(':scope > span');
    const labelHtml = labelEl ? labelEl.outerHTML : '';
    const btnsHtml = pinned.map(tid => {
      const meta = V14_FIELD_TOOLS.find(t => t.id === tid);
      if (!meta) return '';
      return `<button type="button" data-jump-tool="${safeEsc(meta.id)}" class="px-2.5 py-1 rounded-lg bg-olive-100 dark:bg-olive-800 hover:bg-olive-200 dark:hover:bg-olive-700 text-olive-900 dark:text-olive-100 font-semibold transition-colors">${safeEsc(meta.short)}</button>`;
    }).join('');
    container.innerHTML = labelHtml + btnsHtml;
    container.querySelectorAll('[data-jump-tool]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.focusV14FieldTool(btn.dataset.jumpTool, true);
      });
    });
  }

  function applyFieldFocusMode() {
    const fieldWrap = document.getElementById('work-sub-field');
    if (!fieldWrap) return;
    const mode = (typeof state !== 'undefined' && state.fieldFocusTool) || (window.innerWidth < 1024 ? 'tool-smd' : 'all');

    V14_FIELD_TOOLS.forEach(t => {
      const card = getToolCardElement(t.id);
      if (!card) return;
      const show = (mode === 'all' || mode === t.id);
      card.classList.toggle('v14-tool-hidden', !show);
    });

    // Update grid active state
    document.querySelectorAll('[data-v14-bench-select]').forEach(btn => {
      const active = btn.dataset.v14BenchSelect === mode;
      btn.classList.toggle('v14-bench-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      const cardEl = btn.closest('.v14-bench-card');
      if (cardEl) cardEl.classList.toggle('v14-bench-card-active', active);
    });
    const showAllBtn = document.getElementById('v14BenchShowAllBtn');
    if (showAllBtn) {
      const isAll = mode === 'all';
      showAllBtn.textContent = isAll ? 'Thu gọn (1 công cụ)' : 'Hiện tất cả (10)';
      showAllBtn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
    }
  }

  window.focusV14FieldTool = function (toolAnchorId, navigate) {
    if (navigate) {
      if (typeof switchTab === 'function') switchTab('work');
      if (typeof switchWorkSubTab === 'function') switchWorkSubTab('field');
    }
    if (typeof state !== 'undefined') {
      state.fieldFocusTool = toolAnchorId || 'all';
      if (typeof saveState === 'function') saveState();
    }
    applyFieldFocusMode();
    if (toolAnchorId && toolAnchorId !== 'all') {
      setTimeout(() => {
        const card = getToolCardElement(toolAnchorId) || document.getElementById(toolAnchorId);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          card.classList.add('ring-2', 'ring-brass-500');
          setTimeout(() => card.classList.remove('ring-2', 'ring-brass-500'), 1400);
        }
      }, 90);
    }
  };

  // Override v13 jumpToFieldTool so Overview shortcuts & micro cross-links automatically unhide/focus the tool!
  window.jumpToFieldTool = function (toolAnchorId) {
    window.focusV14FieldTool(toolAnchorId, true);
  };

  function renderQuickBenchGrid() {
    const fieldWrap = document.getElementById('work-sub-field');
    if (!fieldWrap) return;
    let bench = document.getElementById('v14QuickBench');
    if (!bench) {
      bench = document.createElement('div');
      bench.id = 'v14QuickBench';
      bench.className = 'bg-white dark:bg-olive-900/60 rounded-2xl p-4 sm:p-5 border border-stone-200 dark:border-olive-800 shadow-sm space-y-3';
      fieldWrap.insertBefore(bench, fieldWrap.firstChild);
    }

    const pinned = new Set(getPinnedTools());
    const cardsHtml = V14_FIELD_TOOLS.map(t => {
      const isPinned = pinned.has(t.id);
      return `
        <div class="v14-bench-card rounded-xl border border-stone-200 dark:border-olive-700 bg-stone-50/70 dark:bg-olive-950/50 p-2.5 flex items-start justify-between gap-1.5 transition-all">
          <button type="button" data-v14-bench-select="${safeEsc(t.id)}" class="flex-1 text-left min-w-0">
            <div class="font-bold text-xs text-olive-900 dark:text-white truncate">${safeEsc(t.short)}</div>
            <div class="text-[11px] text-stone-500 dark:text-olive-300 leading-snug line-clamp-1">${safeEsc(t.desc)}</div>
          </button>
          <button type="button" data-v14-bench-pin="${safeEsc(t.id)}" title="${isPinned ? 'Bỏ ghim khỏi Hôm nay' : 'Ghim lên màn hình Hôm nay'}" aria-label="${isPinned ? 'Bỏ ghim ' : 'Ghim '} ${safeEsc(t.short)}" class="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs transition-colors ${isPinned ? 'bg-brass-500/20 text-brass-700 dark:text-brass-300 font-bold' : 'text-stone-400 hover:text-brass-600'}">
            ${isPinned ? '★' : '☆'}
          </button>
        </div>
      `;
    }).join('');

    bench.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-sm font-bold text-olive-900 dark:text-white">Hộp Công Cụ Xưởng Nhanh (Quick Bench)</h3>
          <p class="text-[11px] text-stone-500 dark:text-olive-300">Chạm thẻ để mở ngay 1 công cụ · Chạm ★ để ghim lên màn hình Hôm nay</p>
        </div>
        <button type="button" id="v14BenchShowAllBtn" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-olive-100 dark:bg-olive-800 text-olive-900 dark:text-olive-100 hover:bg-olive-200 dark:hover:bg-olive-700 transition-colors">Hiện tất cả (10)</button>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">${cardsHtml}</div>
    `;

    bench.querySelectorAll('[data-v14-bench-select]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.focusV14FieldTool(btn.dataset.v14BenchSelect, false);
      });
    });

    bench.querySelectorAll('[data-v14-bench-pin]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const tid = btn.dataset.v14BenchPin;
        const cur = new Set(getPinnedTools());
        if (cur.has(tid)) {
          if (cur.size <= 1) {
            if (typeof showToast === 'function') showToast('Giữ tối thiểu 1 lối tắt trên màn hình Hôm nay');
            return;
          }
          cur.delete(tid);
        } else {
          if (cur.size >= 6) {
            if (typeof showToast === 'function') showToast('Tối đa ghim 6 công cụ để giữ màn hình gọn');
            return;
          }
          cur.add(tid);
        }
        if (typeof state !== 'undefined') {
          state.pinnedTools = Array.from(cur);
          if (typeof saveState === 'function') saveState();
        }
        renderQuickBenchGrid();
        renderOverviewPinnedTools();
      });
    });

    const showAllBtn = document.getElementById('v14BenchShowAllBtn');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        const curMode = (typeof state !== 'undefined' && state.fieldFocusTool) || (window.innerWidth < 1024 ? 'tool-smd' : 'all');
        window.focusV14FieldTool(curMode === 'all' ? 'tool-smd' : 'all', false);
      });
    }

    applyFieldFocusMode();
  }

  // ==================== 3. FINANCE PLANNING ACCORDIONS (MOBILE CLEANUP) ====================
  function initFinanceAccordions() {
    // Collapsible secondary simulator cards in saving-sub-goals and tab-invest (default collapsed on mobile)
    const targetAnchors = [
      { childId: 'rentBuyResult', label: 'Bài Toán Thuê Nhà vs. Vay Mua Nhà (NOXH LLVT)' },
      { childId: 'lumpSumBreakdown', label: 'Bộ Chia Tiền Thưởng Cục (Thưởng Tết / Sáng Kiến)' },
      { childId: 'scamChecklist', label: 'Checklist 5 Câu Hỏi Thẩm Định (Chống Lừa Đảo)' }
    ];
    const isMobile = window.innerWidth < 1024;

    targetAnchors.forEach(item => {
      const inner = document.getElementById(item.childId);
      if (!inner) return;
      const card = inner.closest('.rounded-2xl');
      if (!card || card.dataset.v14AccBound === '1') return;
      card.dataset.v14AccBound = '1';

      const bar = document.createElement('button');
      bar.type = 'button';
      bar.className = 'v14-acc-toggle w-full flex items-center justify-between gap-2 text-left py-1 text-xs font-bold text-olive-900 dark:text-brass-200';
      const setExpanded = expanded => {
        card.classList.toggle('v14-acc-collapsed', !expanded);
        bar.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        bar.innerHTML = `<span class="truncate">${safeEsc(item.label)}</span><span class="shrink-0 px-2 py-0.5 rounded-lg bg-olive-100 dark:bg-olive-800 text-[11px] font-semibold text-olive-800 dark:text-brass-300">${expanded ? 'Thu gọn ▴' : 'Mở kịch bản ▾'}</span>`;
      };
      bar.addEventListener('click', () => {
        const nowCollapsed = card.classList.contains('v14-acc-collapsed');
        setExpanded(nowCollapsed);
      });
      card.insertBefore(bar, card.firstChild);
      setExpanded(!isMobile);
    });
  }

  // ==================== 4. BACKUP PASSWORD STRENGTH METER ====================
  function initBackupStrengthMeter() {
    const input = document.getElementById('backupExportPass');
    const bar = document.getElementById('backupPassStrengthBar');
    const txt = document.getElementById('backupPassStrengthText');
    const wrap = document.getElementById('backupPassStrengthWrap');
    if (!input || !bar || !txt || !wrap) return;

    const update = () => {
      const val = input.value || '';
      if (!val) {
        wrap.classList.add('hidden');
        return;
      }
      wrap.classList.remove('hidden');
      const info = (window.Z181CryptoBackup && typeof window.Z181CryptoBackup.evaluatePasswordStrength === 'function')
        ? window.Z181CryptoBackup.evaluatePasswordStrength(val)
        : { score: val.length >= 8 ? 3 : 1, label: val.length >= 8 ? 'Đạt chuẩn' : 'Quá ngắn (< 8 ký tự)' };
      const pct = Math.max(15, Math.min(100, info.score * 25));
      bar.style.width = pct + '%';
      bar.className = 'h-full rounded-full transition-all duration-200 ' + (
        info.score <= 1 ? 'bg-red-500' :
        info.score === 2 ? 'bg-amber-500' :
        info.score === 3 ? 'bg-emerald-500' : 'bg-olive-700'
      );
      txt.textContent = info.label;
    };
    input.addEventListener('input', update);
    update();
  }

  // ==================== 5. MICRO-INTERACTIONS: FLASHCARD SWIPE & READING PROGRESS ====================
  function initFlashcardSwipe() {
    const box = document.getElementById('flashcardBox');
    if (!box || box.dataset.v14Swipe === '1') return;
    box.dataset.v14Swipe = '1';

    let startX = 0, startY = 0, tracking = false;
    box.addEventListener('touchstart', e => {
      if (!e.touches || e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    }, { passive: true });

    box.addEventListener('touchend', e => {
      if (!tracking || !e.changedTouches || !e.changedTouches.length) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        const btn = document.getElementById(dx < 0 ? 'fcNextBtn' : 'fcPrevBtn');
        if (btn) btn.click();
      }
    }, { passive: true });
  }

  function updateMicroReadingProgress() {
    const list = document.getElementById('microLibraryGrid');
    if (!list || typeof MICRO_LIBRARY === 'undefined') return;
    let barWrap = document.getElementById('v14MicroProgressWrap');
    if (!barWrap) {
      barWrap = document.createElement('div');
      barWrap.id = 'v14MicroProgressWrap';
      barWrap.className = 'mb-3 p-3 rounded-xl bg-olive-50 dark:bg-olive-800/40 border border-olive-200 dark:border-olive-700 space-y-1.5';
      list.parentElement.insertBefore(barWrap, list);
    }
    const total = MICRO_LIBRARY.length;
    const readMap = (typeof state !== 'undefined' && state.microRead) || {};
    const quizAns = (typeof state !== 'undefined' && state.microQuizAns) || {};
    const done = MICRO_LIBRARY.filter(m => {
      if (readMap[m.id]) return true;
      const q = m.quiz || [];
      return q.length > 0 && q.every((item, qi) => quizAns[`${m.id}_${qi}`] === item.ans);
    }).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    barWrap.innerHTML = `
      <div class="flex items-center justify-between text-xs">
        <span class="font-bold text-olive-900 dark:text-white">Tiến độ đọc Giáo trình Z181</span>
        <span class="font-bold text-brass-700 dark:text-brass-300">${done}/${total} chuyên đề (${pct}%)</span>
      </div>
      <div class="h-2 rounded-full bg-stone-200 dark:bg-olive-950 overflow-hidden">
        <div class="h-full rounded-full bg-olive-700 dark:bg-brass-500 transition-all duration-300" style="width:${pct}%"></div>
      </div>
    `;
  }

  // ==================== 6. KEYBOARD SHORTCUTS & MOBILE UTILITY DRAWER ====================
  function initV14ShortcutsAndDrawer() {
    // Cmd/Ctrl + K opens global search
    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        if (typeof openModal === 'function') openModal('searchModal');
        const inp = document.getElementById('globalSearchInput');
        if (inp) inp.value = '';
        if (typeof window.runGlobalSearch === 'function') window.runGlobalSearch('');
        setTimeout(() => inp?.focus(), 60);
      }
    });

    // Wire mobile profile button inside mobileDrawer
    document.getElementById('mobileProfileBtn')?.addEventListener('click', () => {
      document.getElementById('mobileDrawer')?.classList.add('hidden');
      const desktopBtn = document.getElementById('openProfileBtn');
      if (desktopBtn) desktopBtn.click();
      else if (typeof openModal === 'function') openModal('profileModal');
    });
    document.getElementById('mobileThemeBtn')?.addEventListener('click', () => {
      document.getElementById('darkModeBtn')?.click();
    });
  }

  // ==================== BOOT V14 ====================
  function bootV14() {
    renderQuickBenchGrid();
    renderOverviewPinnedTools();
    initFinanceAccordions();
    initBackupStrengthMeter();
    initFlashcardSwipe();
    updateMicroReadingProgress();
    initV14ShortcutsAndDrawer();

    // Re-sync reading progress whenever user interacts inside microLibraryGrid
    document.getElementById('microLibraryGrid')?.addEventListener('click', () => {
      setTimeout(updateMicroReadingProgress, 60);
    });
  }

  window.renderV14All = function () {
    renderQuickBenchGrid();
    renderOverviewPinnedTools();
    updateMicroReadingProgress();
    if (typeof renderPhase3All === 'function') renderPhase3All();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV14);
  } else {
    bootV14();
  }
})();
