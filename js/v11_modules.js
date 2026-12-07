// La Bàn Sĩ Quan Trẻ — Z181 (v11) · Phase 2–4 Deep Interactive Modules & Renderers

function syncDynamicLabelsV11() {
  const prof = state.profile || DEFAULT_STATE.profile;
  const rank = prof.rank || 'Thượng úy';
  const curYear = new Date().getFullYear();
  const curQ = Math.floor(new Date().getMonth() / 3) + 1;

  const qLabel = document.getElementById('qReviewLabel');
  if (qLabel) qLabel.textContent = `Q${curQ}/${curYear}`;

  document.querySelectorAll('.dyn-rank-text').forEach(el => {
    el.textContent = rank;
  });
  document.querySelectorAll('.dyn-next-rank-text').forEach(el => {
    const meta = RANK_META[rank];
    el.textContent = (meta && meta.nextRank) ? meta.nextRank : 'Cấp bậc cao nhất';
  });
}

// ==================== PHASE 2: DEEP MICRO-LEARNING (12 POCKET TEXTBOOKS) ====================
function renderMicroLibraryV11() {
  const readMap = state.microRead || {};
  const filter = state.microFilter || 'all';
  const done = MICRO_LIBRARY.filter(m => readMap[m.id]).length;
  const badge = document.getElementById('microReadBadge');
  if (badge) badge.textContent = `${done}/${MICRO_LIBRARY.length} đã áp dụng`;

  const filterBar = document.getElementById('microFilterBar');
  if (filterBar) {
    const tags = ['all', ...Array.from(new Set(MICRO_LIBRARY.map(m => m.tag)))];
    filterBar.innerHTML = tags.map(t => {
      const active = filter === t;
      const label = t === 'all' ? `Tất cả (${MICRO_LIBRARY.length})` : t;
      return `<button type="button" data-micro-filter="${escapeHtml(t)}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${active ? 'bg-olive-800 text-white border-olive-800' : 'bg-stone-50 dark:bg-olive-950/50 text-stone-600 dark:text-olive-300 border-stone-200 dark:border-olive-700 hover:border-olive-400'}">${escapeHtml(label)}</button>`;
    }).join('');
  }

  const grid = document.getElementById('microLibraryGrid');
  if (!grid) return;
  const items = filter === 'all' ? MICRO_LIBRARY : MICRO_LIBRARY.filter(m => m.tag === filter);
  grid.innerHTML = items.map(m => {
    const isRead = !!readMap[m.id];
    return `
      <div class="p-4 rounded-xl border space-y-2.5 ${isRead ? 'bg-olive-50 dark:bg-olive-800/40 border-olive-300 dark:border-olive-600' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-brass-100 dark:bg-brass-500/20 text-brass-800 dark:text-brass-300">${escapeHtml(m.tag)}</span>
            <span class="text-[10px] text-stone-500 dark:text-olive-400">⏱ ${escapeHtml(m.readTime || '4 phút')}</span>
          </div>
          <button type="button" data-micro-id="${m.id}" class="text-[11px] font-bold ${isRead ? 'text-emerald-700 dark:text-emerald-400' : 'text-stone-500 hover:text-olive-800 dark:hover:text-brass-300'}">${isRead ? '✓ Đã áp dụng' : 'Đánh dấu đã áp dụng'}</button>
        </div>
        <div class="font-bold text-sm text-olive-900 dark:text-white">${escapeHtml(m.title)}</div>
        <p class="text-stone-600 dark:text-olive-200 leading-relaxed">${escapeHtml(m.summary)}</p>
        <details class="group pt-1">
          <summary class="text-[11px] font-bold text-olive-800 dark:text-brass-300 cursor-pointer select-none flex items-center gap-1">
            <span>Đọc giáo trình bỏ túi đầy đủ (4 phần)</span>
            <span class="group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <div class="mt-2.5 pt-2.5 border-t border-stone-200/80 dark:border-olive-800 space-y-2 text-[11px] leading-relaxed">
            <div><strong class="text-olive-900 dark:text-white">1. Bản chất kỹ thuật:</strong> <span class="text-stone-600 dark:text-olive-200">${escapeHtml(m.core)}</span></div>
            <div class="p-2 rounded-lg bg-white/90 dark:bg-olive-900/70 border border-stone-200 dark:border-olive-700"><strong class="text-olive-900 dark:text-brass-300">2. Ngưỡng chuẩn / Công thức:</strong> <span class="text-stone-700 dark:text-olive-100">${escapeHtml(m.formula)}</span></div>
            <div><strong class="text-olive-900 dark:text-white">3. Tình huống thực tế tại Z181:</strong> <span class="text-stone-600 dark:text-olive-200">${escapeHtml(m.z181Case)}</span></div>
            <div class="p-2.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
              <div class="font-bold text-emerald-900 dark:text-emerald-300 mb-1">4. Checklist áp dụng trong ca:</div>
              <ul class="list-disc pl-4 space-y-0.5 text-stone-700 dark:text-olive-200">
                ${(m.checklist || []).map(c => `<li>${escapeHtml(c)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </details>
      </div>
    `;
  }).join('');
}

// ==================== PHASE 2: FIELD TOOLS (MSL, IPC-2221 CLEARANCE, CPK/FPY, REFLOW) ====================
function calcMslLookup() {
  const sel = document.getElementById('mslLevelSelect');
  const out = document.getElementById('mslResult');
  if (!sel || !out) return;
  const info = MSL_TABLE[sel.value] || MSL_TABLE['3'];
  out.innerHTML = `
    <div><strong>Floor Life (phơi ngoài khí):</strong> <span class="text-olive-900 dark:text-brass-300 font-bold">${escapeHtml(info.floor)}</span></div>
    <div><strong>Sấy ở 125°C (khay chịu nhiệt):</strong> ${escapeHtml(info.bake125)}</div>
    <div><strong>Sấy ở 90°C (băng cuộn):</strong> ${escapeHtml(info.bake90)}</div>
    <div class="text-[11px] text-stone-600 dark:text-olive-200 pt-1 border-t border-olive-200/70 dark:border-olive-700">${escapeHtml(info.rule)}</div>
  `;
}

function calcIpcClearance() {
  const vEl = document.getElementById('ipcVoltInput');
  const lEl = document.getElementById('ipcLayerSelect');
  const out = document.getElementById('ipcClearanceResult');
  if (!vEl || !lEl || !out) return;
  const v = Math.max(0, Number(vEl.value) || 0);
  const layer = lEl.value || 'extCoated';
  let minMm = 0;
  if (v <= 500) {
    const row = IPC_CLEARANCE_TABLE.find(r => v <= r.maxV) || IPC_CLEARANCE_TABLE[IPC_CLEARANCE_TABLE.length - 1];
    minMm = row[layer];
  } else {
    const base = IPC_CLEARANCE_TABLE[IPC_CLEARANCE_TABLE.length - 1][layer];
    const perV = layer === 'internal' ? 0.0025 : (layer === 'extCoated' ? 0.00305 : 0.005);
    minMm = base + (v - 500) * perV;
  }
  const minMil = minMm / 0.0254;
  const safeMm = minMm * 1.25;
  out.innerHTML = `
    <div>Khoảng cách tối thiểu (IPC-2221): <strong class="text-olive-900 dark:text-brass-300 text-sm">${minMm.toFixed(2)} mm</strong> (${minMil.toFixed(1)} mil)</div>
    <div class="text-[11px] text-stone-600 dark:text-olive-200">Khuyến nghị khí tài nhiệt đới (+25%): <strong>${safeMm.toFixed(2)} mm</strong> (${(safeMm / 0.0254).toFixed(1)} mil).</div>
  `;
}

function calcCpkFpy() {
  const out = document.getElementById('cpkResult');
  if (!out) return;
  const usl = Number(document.getElementById('cpkUsl')?.value);
  const lsl = Number(document.getElementById('cpkLsl')?.value);
  const mean = Number(document.getElementById('cpkMean')?.value);
  const std = Number(document.getElementById('cpkStd')?.value);
  const pass = Math.max(0, Number(document.getElementById('cpkPass')?.value) || 0);
  const total = Math.max(1, Number(document.getElementById('cpkTotal')?.value) || 1);

  const fpy = Math.min(100, (pass / total) * 100);
  const defects = Math.max(0, total - pass);
  const dpmo = Math.round((defects / total) * 1000000);

  let cpkHtml = '<div class="text-stone-500">Nhập USL > LSL và Độ lệch chuẩn (σ) > 0 để tính Cpk.</div>';
  if (!isNaN(usl) && !isNaN(lsl) && !isNaN(mean) && !isNaN(std) && usl > lsl && std > 0) {
    const cpu = (usl - mean) / (3 * std);
    const cpl = (mean - lsl) / (3 * std);
    const cpk = Math.min(cpu, cpl);
    let verdict = 'Chưa đạt (< 1,00 — cần hiệu chỉnh ngay)';
    let vCls = 'text-red-700 dark:text-red-300';
    if (cpk >= 1.67) { verdict = 'Xuất sắc (≥ 1,67 — đạt chuẩn quân sự cao)'; vCls = 'text-emerald-700 dark:text-emerald-300'; }
    else if (cpk >= 1.33) { verdict = 'Đạt chuẩn sản xuất loạt (≥ 1,33)'; vCls = 'text-emerald-700 dark:text-emerald-300'; }
    else if (cpk >= 1.0) { verdict = 'Mấp mé biên (1,00–1,32 — cần kiểm soát chặt)'; vCls = 'text-amber-700 dark:text-amber-300'; }
    cpkHtml = `<div>Chỉ số năng lực quy trình <strong>Cpk = ${cpk.toFixed(2)}</strong> · <span class="font-bold ${vCls}">${verdict}</span></div>`;
  }
  out.innerHTML = `
    ${cpkHtml}
    <div class="pt-1 border-t border-olive-200/70 dark:border-olive-700">
      <strong>FPY:</strong> ${fpy.toFixed(2)}% (${pass}/${total} đạt) · <strong>DPMO:</strong> ${dpmo.toLocaleString('vi-VN')} lỗi/triệu mẫu
    </div>
  `;
}

function renderReflowProfiles() {
  const el = document.getElementById('reflowProfileTable');
  if (!el) return;
  el.innerHTML = `
    <div class="overflow-x-auto rounded-xl border border-stone-200 dark:border-olive-800">
      <table class="w-full text-left text-[11px]">
        <thead class="bg-olive-50 dark:bg-olive-800/60 text-olive-900 dark:text-brass-300 font-bold">
          <tr>
            <th class="p-2.5">Vùng nhiệt lò Reflow</th>
            <th class="p-2.5">Sn63/Pb37 (Có chì — Khí tài)</th>
            <th class="p-2.5">SAC305 (Không chì — Lưỡng dụng)</th>
            <th class="p-2.5">Lưu ý vận hành</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-stone-200 dark:divide-olive-800 bg-white dark:bg-olive-950/40">
          ${REFLOW_PROFILES.map(r => `
            <tr>
              <td class="p-2.5 font-bold text-olive-900 dark:text-white">${escapeHtml(r.zone)}</td>
              <td class="p-2.5 font-semibold text-emerald-800 dark:text-emerald-300">${escapeHtml(r.snpb)}</td>
              <td class="p-2.5 font-semibold text-amber-800 dark:text-amber-300">${escapeHtml(r.sac305)}</td>
              <td class="p-2.5 text-stone-600 dark:text-olive-200">${escapeHtml(r.note)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// ==================== PHASE 3: LEADERSHIP PLAYBOOK, 15 DEFENSE QA, RUBRIC 100, IMRAD & READINESS ====================
function renderLeadershipPlaybook() {
  const el = document.getElementById('leadershipPlaybookGrid');
  if (!el) return;
  el.innerHTML = LEADERSHIP_PLAYBOOK.map(p => `
    <div class="p-4 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-2">
      <div class="font-bold text-sm text-olive-900 dark:text-brass-300">${escapeHtml(p.title)}</div>
      <p class="text-stone-600 dark:text-olive-200 leading-relaxed">${escapeHtml(p.summary)}</p>
      <ul class="list-disc pl-4 space-y-1 text-[11px] text-stone-700 dark:text-olive-200 leading-relaxed">
        ${p.steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
      </ul>
      <div class="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200">
        <strong>△ Bẫy cần tránh:</strong> ${escapeHtml(p.antiPattern)}
      </div>
    </div>
  `).join('');
}

function renderDefenseQaV11() {
  const filter = state.defenseFilter || 'all';
  const filterBar = document.getElementById('defenseFilterBar');
  if (filterBar) {
    const tiers = [
      { id: 'all', label: `Tất cả (${DEFENSE_QA.length})` },
      { id: 'science', label: 'Tính mới & Khoa học (5)' },
      { id: 'reliability', label: 'Độ tin cậy & Sản xuất loạt (5)' },
      { id: 'economics', label: 'Kinh tế, ROI & Nhân rộng (5)' }
    ];
    filterBar.innerHTML = tiers.map(t => `
      <button type="button" data-def-filter="${t.id}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${filter === t.id ? 'bg-olive-800 text-white border-olive-800' : 'bg-stone-50 dark:bg-olive-950/50 text-stone-600 dark:text-olive-300 border-stone-200 dark:border-olive-700 hover:border-olive-400'}">${t.label}</button>
    `).join('');
  }

  const el = document.getElementById('defenseQaList');
  if (!el) return;
  const items = filter === 'all' ? DEFENSE_QA : DEFENSE_QA.filter(q => q.tier === filter);
  el.innerHTML = items.map(item => `
    <details class="group p-3.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
      <summary class="font-semibold text-xs sm:text-sm text-olive-900 dark:text-white cursor-pointer list-none flex items-center justify-between gap-2">
        <span class="flex items-center gap-2 flex-wrap">
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-olive-100 dark:bg-olive-800 text-olive-800 dark:text-brass-300">${escapeHtml(item.tierLabel)}</span>
          <span>${escapeHtml(item.q)}</span>
        </span>
        <span class="text-brass-600 dark:text-brass-400 text-xs shrink-0 group-open:rotate-180 transition-transform">▼</span>
      </summary>
      <div class="mt-2.5 pt-2.5 border-t border-stone-200/70 dark:border-olive-800 space-y-2 text-xs leading-relaxed">
        <div class="p-2.5 rounded-lg bg-white dark:bg-olive-900/70 border border-stone-200 dark:border-olive-700 text-stone-700 dark:text-olive-100">
          <strong class="text-olive-900 dark:text-brass-300 block mb-0.5">Kịch bản trả lời mẫu (45 giây):</strong>
          ${escapeHtml(item.script)}
        </div>
        <div class="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200">
          <strong>△ Bẫy cần tránh:</strong> ${escapeHtml(item.pitfall)}
        </div>
      </div>
    </details>
  `).join('');
}

function renderInnoRubric() {
  const box = document.getElementById('innoRubricBox');
  const badge = document.getElementById('innoRubricScoreBadge');
  if (!box) return;
  const rub = state.innoRubric || DEFAULT_STATE.innoRubric;
  const total = INNO_RUBRIC_ITEMS.reduce((s, it) => s + (Number(rub[it.key]) || 0), 0);
  let verdict = 'Cần bổ sung số liệu & thực nghiệm trước khi nộp';
  let badgeCls = 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300';
  if (total >= 85) { verdict = 'Rất mạnh — Đủ tầm tranh giải Nhất/Nhì Sao Mai & dự thi TTST'; badgeCls = 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'; }
  else if (total >= 70) { verdict = 'Đạt chuẩn bảo vệ tốt — Chú ý vá tiêu chí thấp điểm nhất'; badgeCls = 'bg-olive-100 dark:bg-olive-800 text-olive-800 dark:text-brass-300'; }

  if (badge) {
    badge.className = `text-xs font-bold px-2.5 py-1 rounded-full ${badgeCls}`;
    badge.textContent = `${total}/100 điểm`;
  }

  const verdictCls = `p-3 rounded-xl border text-xs font-semibold ${total >= 85 ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200' : 'bg-olive-50 dark:bg-olive-800/40 border-olive-200 dark:border-olive-700 text-olive-900 dark:text-brass-200'}`;
  const verdictTxt = `Đánh giá tổng thể (${total}/100): ${verdict}`;

  if (box.querySelector('[data-rubric-key]')) {
    INNO_RUBRIC_ITEMS.forEach(it => {
      const val = Number(rub[it.key]) || 0;
      const valEl = box.querySelector(`[data-rubric-val="${it.key}"]`);
      if (valEl) valEl.textContent = `${val}/${it.max}`;
      const rng = box.querySelector(`input[data-rubric-key="${it.key}"]`);
      if (rng && document.activeElement !== rng) rng.value = val;
    });
    const vEl = box.querySelector('[data-rubric-verdict]');
    if (vEl) {
      vEl.className = verdictCls;
      vEl.textContent = verdictTxt;
    }
    return;
  }

  box.innerHTML = `
    <div class="space-y-2.5">
      ${INNO_RUBRIC_ITEMS.map(it => {
        const val = Number(rub[it.key]) || 0;
        return `
          <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-1">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-bold text-olive-900 dark:text-white">${escapeHtml(it.label)}</span>
              <span data-rubric-val="${it.key}" class="font-extrabold text-olive-800 dark:text-brass-300">${val}/${it.max}</span>
            </div>
            <input type="range" min="0" max="${it.max}" step="1" value="${val}" data-rubric-key="${it.key}" class="w-full accent-olive-800">
            <div class="text-[11px] text-stone-500 dark:text-olive-300">${escapeHtml(it.hint)}</div>
          </div>
        `;
      }).join('')}
      <div data-rubric-verdict class="${verdictCls}">${verdictTxt}</div>
    </div>
  `;
}

function renderImradGuide() {
  const el = document.getElementById('imradGuideList');
  if (!el) return;
  el.innerHTML = IMRAD_GUIDE.map(g => `
    <div class="p-2.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 text-[11px] leading-relaxed">
      <div class="font-bold text-olive-900 dark:text-brass-300">${escapeHtml(g.sec)}</div>
      <div class="text-stone-600 dark:text-olive-200 mt-0.5">${escapeHtml(g.tip)}</div>
    </div>
  `).join('');
}

function renderPromoReadiness() {
  const el = document.getElementById('promoReadinessBox');
  if (!el) return;
  const prof = state.profile || DEFAULT_STATE.profile;
  const curRank = prof.rank || 'Thượng úy';
  const nextRank = (RANK_META[curRank] && RANK_META[curRank].nextRank) ? RANK_META[curRank].nextRank : 'Cấp bậc cao nhất';

  const careerDone = CAREER_MILESTONES.filter(m => state.careerChecklist[m.id]).length;
  const careerPct = Math.round((careerDone / CAREER_MILESTONES.length) * 100);
  const innoCount = (state.innovations || []).length;
  const innoAccepted = (state.innovations || []).filter(i => i.status === '5. Nghiệm thu Hội đồng' || i.status === 'Đã nghiệm thu').length;
  const evCount = (state.evidences || []).length;
  const gradDone = GRAD_STEPS.filter(s => (state.gradChecks || {})[s.id]).length;
  const gradPct = Math.round((gradDone / GRAD_STEPS.length) * 100);
  const latestFit = (state.fitnessLogs || [])[0];
  const fitLabel = latestFit ? latestFit.overall.replace('Xếp loại: ', '') : 'Chưa lưu kỳ test';

  const score = Math.min(100, Math.round(
    careerPct * 0.4 +
    Math.min(100, (innoAccepted * 50 + innoCount * 20)) * 0.25 +
    Math.min(100, evCount * 25) * 0.2 +
    gradPct * 0.15
  ));

  el.innerHTML = `
    <div class="grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
      <div class="p-3 rounded-xl bg-olive-900 text-white border border-olive-700">
        <div class="text-[10px] uppercase text-brass-300 font-bold">Chỉ số sẵn sàng → ${escapeHtml(nextRank)}</div>
        <div class="text-2xl font-extrabold text-brass-300 mt-0.5">${score}%</div>
        <div class="text-[10px] text-olive-200 mt-0.5">Tổng hợp tự động từ 4 trụ cột</div>
      </div>
      <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
        <div class="text-[10px] text-stone-500 dark:text-olive-300 font-semibold">Tiêu chí quân hàm</div>
        <div class="text-base font-extrabold text-olive-900 dark:text-white mt-0.5">${careerDone}/${CAREER_MILESTONES.length} (${careerPct}%)</div>
        <div class="text-[10px] text-stone-500 dark:text-olive-400">4 trụ cột hành động</div>
      </div>
      <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
        <div class="text-[10px] text-stone-500 dark:text-olive-300 font-semibold">Sáng kiến Sao Mai</div>
        <div class="text-base font-extrabold text-olive-900 dark:text-white mt-0.5">${innoAccepted} nghiệm thu / ${innoCount} tổng</div>
        <div class="text-[10px] text-stone-500 dark:text-olive-400">Mục tiêu ≥ 1/năm</div>
      </div>
      <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
        <div class="text-[10px] text-stone-500 dark:text-olive-300 font-semibold">Kho chứng cứ &amp; Cao học</div>
        <div class="text-base font-extrabold text-olive-900 dark:text-white mt-0.5">${evCount} hồ sơ · ${gradDone}/${GRAD_STEPS.length} Cao học</div>
        <div class="text-[10px] text-stone-500 dark:text-olive-400">Phục vụ xét quy hoạch</div>
      </div>
      <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
        <div class="text-[10px] text-stone-500 dark:text-olive-300 font-semibold">Thể lực gần nhất</div>
        <div class="text-base font-extrabold text-olive-900 dark:text-white mt-0.5">${escapeHtml(fitLabel)}</div>
        <div class="text-[10px] text-stone-500 dark:text-olive-400">${latestFit ? latestFit.date : 'Cập nhật ở tab Đời sống'}</div>
      </div>
    </div>
  `;
}

// ==================== PHASE 4: FITNESS 8-WEEK AUTO-PLAN, ELDER REFERRAL, BEAR MARKET & VN FEES ====================
function renderFitnessPlanRecommendation() {
  const el = document.getElementById('fitPlanContainer');
  if (!el) return;
  const r100 = parseNum(document.getElementById('fitRun100')?.value, 14.2);
  const r3000 = parseNum(document.getElementById('fitRun3000')?.value, 14.5);
  const pull = Math.max(0, parseNum(document.getElementById('fitPullups')?.value, 12));
  const swim = parseNum(document.getElementById('fitSwim100')?.value, 145);

  const weakKeys = [];
  if (r100 > 13.6) weakKeys.push('run100');
  if (r3000 > 13.5) weakKeys.push('run3000');
  if (pull < 15) weakKeys.push('pullups');
  if (swim > 120) weakKeys.push('swim100');

  if (!weakKeys.length) {
    el.innerHTML = `<div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 text-xs text-emerald-900 dark:text-emerald-200"><strong>✓ Xuất sắc!</strong> Cả 4 nội dung đều đạt chuẩn GIỎI. Duy trì 3–4 buổi/tuần để giữ phong độ ổn định quanh năm.</div>`;
    return;
  }

  el.innerHTML = `
    <div class="space-y-2">
      <div class="text-xs font-bold text-olive-900 dark:text-brass-300">Giáo Án 8 Tuần Tự Động (Nhắm Đúng ${weakKeys.length} Môn Chưa Đạt Giỏi):</div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        ${weakKeys.map(k => {
          const p = FITNESS_PLANS[k];
          return `
            <details class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 text-xs">
              <summary class="font-bold text-olive-900 dark:text-white cursor-pointer flex items-center justify-between gap-2">
                <span>${escapeHtml(p.name)}</span>
                <span class="text-[10px] font-semibold text-brass-700 dark:text-brass-300">${escapeHtml(p.goal)} ▼</span>
              </summary>
              <div class="mt-2 pt-2 border-t border-stone-200 dark:border-olive-800 space-y-1.5 text-[11px] text-stone-600 dark:text-olive-200">
                <div class="font-semibold text-olive-800 dark:text-brass-300">Lịch tập: ${escapeHtml(p.schedule)}</div>
                <ul class="list-disc pl-4 space-y-1">
                  ${p.weeks.map(w => `<li>${escapeHtml(w)}</li>`).join('')}
                </ul>
              </div>
            </details>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderElderReferralGuide() {
  const el = document.getElementById('elderReferralGuide');
  if (!el) return;
  el.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] pt-2 border-t border-stone-200 dark:border-olive-800">
      <div class="p-3 rounded-xl bg-olive-50/70 dark:bg-olive-800/40 border border-olive-200 dark:border-olive-700 space-y-1.5">
        <div class="font-bold text-olive-900 dark:text-brass-300">Quy trình Chuyển tuyến BHYT Thân nhân (BV 108 / 354 / 103)</div>
        <ul class="list-disc pl-4 space-y-1 text-stone-700 dark:text-olive-200 leading-relaxed">
          ${BHYT_REFERRAL_GUIDE.referralSteps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
      </div>
      <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-1.5">
        <div class="font-bold text-olive-900 dark:text-white">Danh mục Tầm soát Định kỳ cho Cha Mẹ</div>
        <div><strong class="text-olive-800 dark:text-brass-300">Độ tuổi 55–64:</strong>
          <ul class="list-disc pl-4 space-y-0.5 text-stone-600 dark:text-olive-200 mt-0.5">${BHYT_REFERRAL_GUIDE.screen55.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
        </div>
        <div class="pt-1"><strong class="text-olive-800 dark:text-brass-300">Độ tuổi 65+:</strong>
          <ul class="list-disc pl-4 space-y-0.5 text-stone-600 dark:text-olive-200 mt-0.5">${BHYT_REFERRAL_GUIDE.screen65.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  `;
}

function renderBearAndFees() {
  const bearEl = document.getElementById('bearPlaybookList');
  if (bearEl) {
    bearEl.innerHTML = BEAR_MARKET_PLAYBOOK.map(b => `
      <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-1 text-xs">
        <div class="font-bold text-olive-900 dark:text-brass-300">${escapeHtml(b.drop)}</div>
        <div class="text-stone-700 dark:text-olive-200 leading-relaxed"><strong>Hành động:</strong> ${escapeHtml(b.action)}</div>
        <div class="text-[11px] text-emerald-800 dark:text-emerald-300"><strong>Tâm thế:</strong> ${escapeHtml(b.mood)}</div>
      </div>
    `).join('');
  }

  const feesEl = document.getElementById('vnInvestFeesTable');
  if (feesEl) {
    feesEl.innerHTML = `
      <div class="overflow-x-auto rounded-xl border border-stone-200 dark:border-olive-800">
        <table class="w-full text-left text-[11px]">
          <thead class="bg-olive-50 dark:bg-olive-800/60 text-olive-900 dark:text-brass-300 font-bold">
            <tr>
              <th class="p-2.5">Kênh đầu tư VN</th>
              <th class="p-2.5">Thuế &amp; Phí giao dịch</th>
              <th class="p-2.5">Phí duy trì hằng năm</th>
              <th class="p-2.5">Lưu ý thực chiến</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-olive-800 bg-white dark:bg-olive-950/40">
            ${VN_INVEST_FEES.map(f => `
              <tr>
                <td class="p-2.5 font-bold text-olive-900 dark:text-white">${escapeHtml(f.channel)}</td>
                <td class="p-2.5 text-stone-700 dark:text-olive-200">${escapeHtml(f.buySellFee)}</td>
                <td class="p-2.5 text-stone-700 dark:text-olive-200">${escapeHtml(f.holdFee)}</td>
                <td class="p-2.5 text-stone-600 dark:text-olive-300">${escapeHtml(f.note)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

// ==================== V11 MASTER RENDER & EVENT INIT ====================
function renderV11All() {
  syncDynamicLabelsV11();
  renderMicroLibraryV11();
  calcMslLookup();
  calcIpcClearance();
  calcCpkFpy();
  renderReflowProfiles();
  renderLeadershipPlaybook();
  renderDefenseQaV11();
  renderInnoRubric();
  renderImradGuide();
  renderPromoReadiness();
  renderFitnessPlanRecommendation();
  renderElderReferralGuide();
  renderBearAndFees();
}

function initV11Events() {
  // Micro-learning filter
  document.getElementById('microFilterBar')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-micro-filter]');
    if (!btn) return;
    state.microFilter = btn.dataset.microFilter;
    saveState();
    renderMicroLibraryV11();
  });

  // Defense QA tier filter
  document.getElementById('defenseFilterBar')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-def-filter]');
    if (!btn) return;
    state.defenseFilter = btn.dataset.defFilter;
    saveState();
    renderDefenseQaV11();
  });

  // Innovation 100-point Rubric sliders
  document.getElementById('innoRubricBox')?.addEventListener('input', e => {
    const key = e.target.dataset.rubricKey;
    if (!key) return;
    if (!state.innoRubric) state.innoRubric = { ...DEFAULT_STATE.innoRubric };
    state.innoRubric[key] = Number(e.target.value) || 0;
    saveState();
    renderInnoRubric();
  });

  // Field tools v11 listeners
  document.getElementById('mslLevelSelect')?.addEventListener('change', calcMslLookup);
  ['ipcVoltInput', 'ipcLayerSelect'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', calcIpcClearance);
    document.getElementById(id)?.addEventListener('change', calcIpcClearance);
  });
  ['cpkUsl', 'cpkLsl', 'cpkMean', 'cpkStd', 'cpkPass', 'cpkTotal'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', calcCpkFpy);
  });

  // Fitness inputs -> auto update 8-week plan
  ['fitRun100', 'fitRun3000', 'fitPullups', 'fitSwim100'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', renderFitnessPlanRecommendation);
  });

  // Rent vs Buy opportunity rate
  document.getElementById('rbOppRate')?.addEventListener('input', e => {
    state.rentBuy.oppRate = Math.max(0, Number(e.target.value) || 0);
    saveState();
    renderRentBuy();
  });

  // Invest include VN fees toggle
  document.getElementById('toggleIncludeFees')?.addEventListener('change', e => {
    state.invest.includeFees = e.target.checked;
    saveState();
    renderInvest();
  });

  // Reset policy to 2026 official defaults button
  document.getElementById('resetPolicy2026Btn')?.addEventListener('click', () => {
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    setVal('polBaseUnit', BASE_SALARY_UNIT_DEFAULT);
    setVal('polBhxhRate', 8);
    setVal('polPitSelf', PIT_SELF_DEFAULT);
    setVal('polPitDep', PIT_DEP_DEFAULT);
    setVal('polPitMode', '7tier');
    const pitEl = document.getElementById('polPitMode');
    if (pitEl) pitEl.dispatchEvent(new Event('change'));
    showToast('Đã điền chuẩn pháp lý 2026 — bấm "Lưu Hồ sơ" để áp dụng');
  });
}
