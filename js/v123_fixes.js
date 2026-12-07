// La Bàn Sĩ Quan Trẻ — Z181 (v12.3) · Bản vá lỗi & nâng cấp sau kiểm tra toàn diện
// Nạp SAU v12_modules.js. Ghi đè hàm toàn cục trước DOMContentLoaded để app.js / v11 / v12 gắn sự kiện vào bản mới.

// ==================== A4. DỮ LIỆU MẪU CỦA BẢN CŨ ====================
// Bản ≤ v12.2 tự chèn dữ liệu mẫu vào hồ sơ người dùng. Chỉ nhận diện các bản ghi KHỚP CHÍNH XÁC mẫu cũ.
const LEGACY_DEMO = {
  netWorth: [
    { label: 'Q1/2026', assets: 85, debt: 0 },
    { label: 'Q2/2026', assets: 102, debt: 0 },
    { label: 'Q3/2026', assets: 118, debt: 0 },
    { label: 'Q4/2026', assets: 135, debt: 0 }
  ],
  evidenceTitle: 'Đảng viên hoàn thành tốt nhiệm vụ năm 2025',
  innovationTitle: 'Chuẩn hóa checklist kiểm lỗi hàn dán SMT đầu ca',
  goals: [
    { id: 'g1', targetTr: 500, savedTr: 50, months: 60 },
    { id: 'g2', targetTr: 150, savedTr: 30, months: 24 }
  ],
  holdings: { cash: 45, gold: 25, etf: 40, stock: 10 },
  emergency: 30000000
};

function detectLegacyDemoData() {
  const found = [];
  const nw = (state.netWorthHistory || []).filter(x => LEGACY_DEMO.netWorth.some(d =>
    d.label === x.label && Number(d.assets) === Number(x.assets) && Number(d.debt) === Number(x.debt)));
  if (nw.length) found.push({ key: 'netWorth', text: `${nw.length} mốc tài sản ròng mẫu (85→135 tr)` });
  if ((state.evidences || []).some(e => e.id === 'ev1' && e.title === LEGACY_DEMO.evidenceTitle)) found.push({ key: 'evidence', text: '1 minh chứng mẫu «Đảng viên hoàn thành tốt nhiệm vụ năm 2025»' });
  if ((state.innovations || []).some(i => i.id === 'in1' && i.title === LEGACY_DEMO.innovationTitle)) found.push({ key: 'innovation', text: '1 sáng kiến mẫu (checklist SMT đầu ca)' });
  const goals = (state.bigGoals || []).filter(g => LEGACY_DEMO.goals.some(d => d.id === g.id && Number(d.targetTr) === Number(g.targetTr) && Number(d.savedTr) === Number(g.savedTr) && Number(d.months) === Number(g.months)));
  if (goals.length) found.push({ key: 'goals', text: `${goals.length} mục tiêu tài chính mẫu (đã tích lũy 50/30 tr)` });
  const h = state.holdings || {};
  if (['cash', 'gold', 'etf', 'stock'].every(k => Number(h[k]) === LEGACY_DEMO.holdings[k])) found.push({ key: 'holdings', text: 'Số dư danh mục mẫu (45/25/40/10 tr)' });
  if (Number((state.budget || {}).currentEmergency) === LEGACY_DEMO.emergency) found.push({ key: 'emergency', text: 'Quỹ dự phòng mẫu 30 tr' });
  const cc = state.careerChecklist || {};
  const ccOn = Object.keys(cc).filter(k => cc[k]);
  if (ccOn.length === 2 && cc.c1 && cc.c2) found.push({ key: 'career', text: '2 mốc thăng tiến được tích sẵn (c1, c2)' });
  return found;
}

function removeLegacyDemoData(keys) {
  const has = k => keys.includes(k);
  if (has('netWorth')) state.netWorthHistory = (state.netWorthHistory || []).filter(x => !LEGACY_DEMO.netWorth.some(d =>
    d.label === x.label && Number(d.assets) === Number(x.assets) && Number(d.debt) === Number(x.debt)));
  if (has('evidence')) state.evidences = (state.evidences || []).filter(e => !(e.id === 'ev1' && e.title === LEGACY_DEMO.evidenceTitle));
  if (has('innovation')) state.innovations = (state.innovations || []).filter(i => !(i.id === 'in1' && i.title === LEGACY_DEMO.innovationTitle));
  if (has('goals')) state.bigGoals = (state.bigGoals || []).filter(g => !LEGACY_DEMO.goals.some(d => d.id === g.id && Number(d.targetTr) === Number(g.targetTr) && Number(d.savedTr) === Number(g.savedTr)));
  if (has('holdings')) state.holdings = { cash: 0, gold: 0, etf: 0, stock: 0 };
  if (has('emergency')) state.budget.currentEmergency = 0;
  if (has('career')) { state.careerChecklist.c1 = false; state.careerChecklist.c2 = false; }
}

function renderDemoDataBanner() {
  const el = document.getElementById('demoDataBanner');
  if (!el) return;
  const found = state.demoDismissed ? [] : detectLegacyDemoData();
  // Dùng thuộc tính hidden (không chỉ class) để khoảng cách space-y của <main> không bị cộng thừa
  if (!found.length) { el.classList.add('hidden'); el.hidden = true; el.innerHTML = ''; return; }
  el.classList.remove('hidden');
  el.hidden = false;
  el.innerHTML = `
    <div class="font-bold">Phát hiện dữ liệu mẫu do bản cũ tự chèn vào hồ sơ của bạn</div>
    <ul class="list-disc pl-5 space-y-0.5">${found.map(f => `<li>${escapeHtml(f.text)}</li>`).join('')}</ul>
    <div class="flex flex-wrap gap-2 pt-1">
      <button type="button" id="demoRemoveBtn" class="px-3 py-1.5 rounded-lg bg-olive-800 hover:bg-olive-700 text-white font-semibold">Gỡ dữ liệu mẫu</button>
      <button type="button" id="demoKeepBtn" class="px-3 py-1.5 rounded-lg bg-stone-200 dark:bg-olive-800 text-stone-700 dark:text-olive-200 font-semibold">Đây là dữ liệu thật — giữ lại</button>
    </div>
  `;
}

// ==================== A4. DANH SÁCH MỐC TÀI SẢN RÒNG (CÓ NÚT XÓA) ====================
function renderNetWorthList() {
  const el = document.getElementById('netWorthList');
  if (!el) return;
  const hist = state.netWorthHistory || [];
  if (!hist.length) {
    el.innerHTML = '<div class="text-stone-500 dark:text-olive-300 italic text-center py-2">Chưa có mốc nào — nhập mốc đầu tiên ở ô phía trên.</div>';
    return;
  }
  el.innerHTML = hist.map((x, i) => {
    const net = Math.round((Number(x.assets) || 0) - (Number(x.debt) || 0));
    return `
      <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
        <div class="min-w-0">
          <span class="font-bold text-olive-900 dark:text-white">${escapeHtml(x.label)}</span>
          <span class="text-stone-600 dark:text-olive-300"> · Tài sản <span class="money-sensitive">${Number(x.assets) || 0}</span> tr · Nợ <span class="money-sensitive">${Number(x.debt) || 0}</span> tr · Ròng <strong class="money-sensitive">${net}</strong> tr</span>
        </div>
        <button type="button" data-nw-del="${i}" class="shrink-0 px-2 py-1 rounded-lg text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-900/30 font-semibold" aria-label="Xóa mốc ${escapeHtml(x.label)}">Xóa</button>
      </div>
    `;
  }).join('');
}

const _origRenderNetWorthV123 = window.renderNetWorth;
if (typeof _origRenderNetWorthV123 === 'function') {
  window.renderNetWorth = function () {
    _origRenderNetWorthV123();
    renderNetWorthList();
  };
}

// ==================== HOOK VÀO renderAll ====================
const _origRenderAllV123 = window.renderAll;
if (typeof _origRenderAllV123 === 'function') {
  window.renderAll = function () {
    _origRenderAllV123();
    renderV123All();
  };
}

function renderV123All() {
  renderDemoDataBanner();
  renderNetWorthList();
}

function initV123Events() {
  document.getElementById('demoDataBanner')?.addEventListener('click', e => {
    if (e.target.closest('#demoRemoveBtn')) {
      const found = detectLegacyDemoData();
      askConfirm(`Gỡ ${found.length} nhóm dữ liệu mẫu khỏi hồ sơ? Dữ liệu bạn tự nhập sẽ được giữ nguyên.`, () => {
        removeLegacyDemoData(found.map(f => f.key));
        state.demoDismissed = true;
        saveState();
        renderAll();
        showToast('Đã gỡ dữ liệu mẫu');
      });
    } else if (e.target.closest('#demoKeepBtn')) {
      state.demoDismissed = true;
      saveState();
      renderDemoDataBanner();
      showToast('Đã giữ nguyên dữ liệu');
    }
  });

  document.getElementById('netWorthList')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-nw-del]');
    if (!btn) return;
    const idx = Number(btn.dataset.nwDel);
    const item = (state.netWorthHistory || [])[idx];
    if (!item) return;
    askConfirm(`Xóa mốc tài sản ròng «${item.label}»?`, () => {
      state.netWorthHistory.splice(idx, 1);
      saveState();
      renderNetWorth();
      if (typeof renderAnnualPortfolio === 'function') renderAnnualPortfolio();
      showToast('Đã xóa mốc tài sản ròng');
    });
  });
}

// ==================== F. NÚT LÊN ĐẦU TRANG (trang dài trên iPhone) ====================
function initScrollTopButton() {
  if (document.getElementById('scrollTopBtn')) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'scrollTopBtn';
  btn.setAttribute('aria-label', 'Lên đầu trang');
  btn.textContent = '↑';
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(btn);
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      btn.classList.toggle('show', window.scrollY > 900);
      ticking = false;
    });
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  initV123Events();
  initScrollTopButton();
});
