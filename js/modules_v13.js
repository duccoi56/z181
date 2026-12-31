// La Bàn Sĩ Quan Trẻ — Z181 (v13.5) · Unified Modules (Consolidated v11 + v12 + v12.3 + v13.5)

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
    <div class="text-[11px] text-stone-500 dark:text-olive-300">Thời gian sấy là xấp xỉ — đối chiếu Bảng 4-1 J-STD-033 theo độ dày thân, mức vượt floor life và nhiệt độ chịu được của khay/cuộn (nhiều cuộn băng chỉ chịu 40°C).</div>
    <div class="text-[11px] text-stone-600 dark:text-olive-200 pt-1 border-t border-olive-200/70 dark:border-olive-700">${escapeHtml(info.rule)}</div>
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

function renderPromoReadiness() {
  const el = document.getElementById('promoReadinessBox');
  if (!el) return;
  const prof = state.profile || DEFAULT_STATE.profile;
  const curRank = prof.rank || 'Thượng úy';
  const nextRank = (RANK_META[curRank] && RANK_META[curRank].nextRank) ? RANK_META[curRank].nextRank : 'Cấp bậc cao nhất';

  const careerDone = CAREER_MILESTONES.filter(m => state.careerChecklist[m.id]).length;
  const careerPct = Math.round((careerDone / CAREER_MILESTONES.length) * 100);
  const innoCount = (state.innovations || []).length;
  const innoAccepted = (state.innovations || []).filter(i => (typeof isInnoAccepted === 'function' ? isInnoAccepted(i) : (i.status === '5. Nghiệm thu Hội đồng' || i.status === 'Đã nghiệm thu'))).length;
  const evCount = (state.evidences || []).length;
  const gradDone = GRAD_STEPS.filter(s => (state.gradChecks || {})[s.id]).length;
  const gradPct = Math.round((gradDone / GRAD_STEPS.length) * 100);
  const latestFit = (state.fitnessLogs || [])[0];
  const fitLabel = latestFit ? String(latestFit.overall || 'Đạt').replace('Xếp loại: ', '') : 'Chưa lưu kỳ test';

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
        <div class="text-[10px] text-olive-200 mt-0.5">Chỉ số tự theo dõi (tham khảo) — không phải tiêu chuẩn xét thăng quân hàm</div>
      </div>
      <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800">
        <div class="text-[10px] text-stone-500 dark:text-olive-300 font-semibold">Mốc tự đánh giá</div>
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
  const r3000 = parseRunMinutes(document.getElementById('fitRun3000')?.value, 14.5);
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
  calcIpcClearanceV12();
  calcCpkFpyV12();
  renderReflowProfiles();
  renderLeadershipPlaybook();
  renderDefenseQaV11();
  renderInnoRubric();
  renderImradGuideV12();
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
    document.getElementById(id)?.addEventListener('input', calcIpcClearanceV12);
    document.getElementById(id)?.addEventListener('change', calcIpcClearanceV12);
  });
  ['cpkUsl', 'cpkLsl', 'cpkMean', 'cpkStd', 'cpkPass', 'cpkTotal'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', calcCpkFpyV12);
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
  // v13.5: tốc độ tăng giá nhà & phí bảo trì do người dùng nhập (trước đây cố định 4%/năm, bỏ qua phí)
  document.getElementById('rbAppRate')?.addEventListener('input', e => {
    state.rentBuy.appRate = Math.max(-5, Math.min(15, parseNum(e.target.value, 3)));
    saveState();
    renderRentBuy();
  });
  document.getElementById('rbMaintPct')?.addEventListener('input', e => {
    state.rentBuy.maintPct = Math.max(0, Math.min(5, parseNum(e.target.value, 0.5)));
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
    setVal('polPitMode', '5tier');
    showToast('Đã điền chuẩn pháp lý 2026 — bấm "Lưu Hồ sơ" để áp dụng');
  });
}

// La Bàn Sĩ Quan Trẻ — Z181 (v12) · Full 6-Stage Deep Content & Engineering Upgrade Module
// Extends app.js & v11_modules.js cleanly with zero regressions.

// v13.5: xáo thứ tự hiển thị phương án theo hạt giống cố định (ổn định giữa các lần mở, nhưng đáp án đúng
// không còn luôn nằm ở cùng một vị trí). Chỉ số lưu trong state vẫn là chỉ số gốc → tương thích dữ liệu cũ.
function stableShuffleOrder(seedStr, n) {
  let h = 2166136261;
  const s = String(seedStr);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  const rnd = () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  return order;
}

// ==================== STAGE 1: ACCURATE ENGINEERING & TAX CALCULATORS ====================

// 1A. Upgraded PCB Trace Calculator (IPC-2221 + Trace Length + Resistance + Voltage Drop + Power Loss)
function calcPcbTraceV12() {
  const out = document.getElementById('pcbResult');
  if (!out) return;
  const I = Math.max(0.05, parseNum(document.getElementById('pcbCurrent')?.value, 2));
  const dT = Math.max(1, parseNum(document.getElementById('pcbTempRise')?.value, 10));
  const oz = Math.max(0.5, parseNum(document.getElementById('pcbCopperOz')?.value, 1));
  const layer = document.getElementById('pcbLayer')?.value || 'ext';
  const lenMm = Math.max(1, parseNum(document.getElementById('pcbLength')?.value, 50));

  const k = layer === 'ext' ? 0.048 : 0.024;
  const areaMils2 = Math.pow(I / (k * Math.pow(dT, 0.44)), 1 / 0.725);
  const widthMil = areaMils2 / (1.378 * oz);
  const widthMm = widthMil * 0.0254;
  const safeMm = widthMm * 1.2;

  // Điện trở suất đồng: ρ20 = 1,724e-8 Ω·m tại 20°C, α = 0,00393/°C.
  // Nhiệt độ dây dẫn giả định = môi trường 25°C + độ tăng nhiệt dT → ΔT so với 20°C = 5 + dT.
  const rho = 1.724e-8 * (1 + 0.00393 * (5 + dT));
  const thickM = (oz * 35e-6); // 1 oz ≈ 35 µm
  const widthM = safeMm * 1e-3;
  const lenM = lenMm * 1e-3;
  const resOhm = (rho * lenM) / (widthM * thickM);
  const vDropMv = I * resOhm * 1000;
  const pLossMw = I * I * resOhm * 1000;
  const warn = vDropMv > 50
    ? '<div class="text-[11px] text-amber-700 dark:text-amber-300 font-semibold">⚠ Sụt áp > 50 mV: nên tăng bề rộng mạch hoặc tăng độ dày đồng lên 2 oz cho đường nguồn chính.</div>'
    : '<div class="text-[11px] text-emerald-700 dark:text-emerald-300">✓ Sụt áp nằm trong ngưỡng an toàn cho đường nguồn 3,3V/5V.</div>';

  out.innerHTML = `
    <div>Độ rộng tối thiểu (IPC-2221): <strong class="text-olive-900 dark:text-brass-300 text-sm">${widthMm.toFixed(2)} mm</strong> (${widthMil.toFixed(1)} mil)</div>
    <div class="text-[11px] text-stone-600 dark:text-olive-200 mt-0.5">Khuyến nghị khí tài (+20%): <strong>${safeMm.toFixed(2)} mm</strong> · Trên chiều dài ${lenMm} mm:</div>
    <div class="text-[11px] text-stone-700 dark:text-olive-100 mt-0.5">Điện trở: <strong>${resOhm.toFixed(3)} Ω</strong> · Sụt áp: <strong>${vDropMv.toFixed(1)} mV</strong> · Tỏa nhiệt: <strong>${pLossMw.toFixed(1)} mW</strong></div>
    ${warn}
  `;
}

// 1B. IPC-2221B Clearance (Table 6-1) — đủ cột B1/B2/B3/B4/A5/A6/A7, độ cao > 3.050 m dùng cột B3 thật
function getIpcClearanceMm(v, col) {
  const t = IPC_CLEARANCE_TABLE;
  if (!t[0][col]) col = 'A5';
  if (v <= 500) {
    const row = t.find(r => v <= r.maxV) || t[t.length - 1];
    return row[col];
  }
  return t[t.length - 1][col] + (v - 500) * (IPC_CLEARANCE_PER_V[col] || 0.005);
}

function calcIpcClearanceV12() {
  const vEl = document.getElementById('ipcVoltInput');
  const lEl = document.getElementById('ipcLayerSelect');
  const altEl = document.getElementById('ipcHighAlt');
  const out = document.getElementById('ipcClearanceResult');
  if (!vEl || !lEl || !out) return;

  const v = Math.max(0, Number(vEl.value) || 0);
  // Tương thích giá trị cũ (internal / extUncoated / extCoated)
  const legacy = { internal: 'B1', extUncoated: 'B2', extCoated: 'A5' };
  let col = legacy[lEl.value] || lEl.value || 'A5';
  const highAlt = !!(altEl && altEl.checked);
  // Chỉ đồng trần bên ngoài (B2) phụ thuộc độ cao → chuyển sang cột B3; các cột phủ/lớp trong áp dụng mọi độ cao
  const altApplied = highAlt && col === 'B2';
  if (altApplied) col = 'B3';

  const clearanceMm = getIpcClearanceMm(v, col);
  const label = (typeof IPC_CLEARANCE_LABELS !== 'undefined' && IPC_CLEARANCE_LABELS[col]) || col;
  const altNote = highAlt && !altApplied
    ? '<div class="text-[11px] text-stone-500 dark:text-olive-300">Độ cao chỉ làm thay đổi cột đồng trần bên ngoài (B2 → B3); cột đang chọn áp dụng cho mọi độ cao.</div>'
    : '';

  const hvNote = v > 500
    ? '<div class="text-[11px] text-amber-800 dark:text-amber-300 font-semibold pt-1">⚠ Dải cao áp (>500 V): giá trị = hàng 301–500 V + phần vượt × hệ số mm/V. Nên tham khảo thêm (không phải yêu cầu của IPC-2221): bo tròn góc đồng, xẻ rãnh PCB, phủ/đổ keo cách điện theo hồ sơ thiết kế được duyệt.</div>'
    : '';

  out.innerHTML = `
    <div class="text-[11px] text-stone-600 dark:text-olive-200">Cột áp dụng: <strong>${label}</strong></div>
    <div>Clearance tối thiểu (khe hở giữa 2 dây dẫn): <strong class="text-olive-900 dark:text-brass-300 text-sm">${clearanceMm.toFixed(2)} mm</strong> (${(clearanceMm / 0.0254).toFixed(1)} mil)${altApplied ? ' <span class="text-[11px] text-amber-700 dark:text-amber-300">[cột B3 &gt; 3.050 m]</span>' : ''}</div>
    ${altNote}
    <div class="text-[11px] text-stone-600 dark:text-olive-200">Creepage (đường rò bề mặt): IPC-2221 <strong>không</strong> quy định — tra IEC 60664-1 theo nhóm vật liệu (CTI) và mức ô nhiễm; khí hậu nóng ẩm thường chọn mức ô nhiễm 3 nếu không phủ bảo vệ.</div>
    ${hvNote}
  `;
}

// 1C. Fixed & Upgraded Cpk / FPY / PPM / True DPMO / Sigma Level Calculator
function calcCpkFpyV12() {
  const out = document.getElementById('cpkResult');
  if (!out) return;
  const readOptNum = id => {
    const raw = (document.getElementById(id)?.value ?? '').trim();
    return raw === '' ? NaN : Number(raw);
  };
  const usl = readOptNum('cpkUsl');
  const lsl = readOptNum('cpkLsl');
  const mean = readOptNum('cpkMean');
  const std = readOptNum('cpkStd');
  const pass = Math.max(0, parseNum(document.getElementById('cpkPass')?.value, 0));
  const total = Math.max(1, parseNum(document.getElementById('cpkTotal')?.value, 1));
  const opp = Math.max(1, parseNum(document.getElementById('cpkOpp')?.value, 100));
  const passWarn = pass > total
    ? '<div class="text-[11px] text-amber-700 dark:text-amber-300 font-semibold">⚠ Số bo đạt vượt tổng số bo kiểm tra — đã tự giới hạn FPY ở 100%.</div>'
    : '';

  const fpyRatio = Math.min(1, pass / total);
  const fpy = fpyRatio * 100;
  const failBoards = Math.max(0, total - pass);
  const ppm = Math.round((failBoards / total) * 1000000);

  // Ước tính DPMO theo mô hình Poisson từ FPY (DPU = -ln(FPY)) để không đánh giá thấp lỗi khi nhiều bo hỏng
  let dpmoExact = 0;
  let dpmo = 0;
  let sigmaStr = '≥ 6,0σ';
  if (fpyRatio <= 0) {
    dpmoExact = 1000000;
    dpmo = 1000000;
    sigmaStr = '0,00σ (0% đạt)';
  } else if (fpyRatio < 1) {
    const dpu = -Math.log(fpyRatio);
    dpmoExact = Math.min(1000000, (dpu / opp) * 1000000);
    dpmo = Math.round(dpmoExact);
    const yieldProb = Math.max(0.0000001, Math.min(0.9999999, 1 - (dpmoExact / 1000000)));
    const q = yieldProb > 0.5 ? 1 - yieldProb : yieldProb;
    const t = Math.sqrt(-2 * Math.log(q));
    let z = t - (2.515517 + 0.802853 * t + 0.010328 * t * t) / (1 + 1.432788 * t + 0.189269 * t * t + 0.001308 * t * t * t);
    if (yieldProb < 0.5) z = -z;
    sigmaStr = `${Math.max(0, (z + 1.5)).toFixed(2)}σ`;
  }

  let cpkHtml = '<div class="text-stone-500">Nhập USL > LSL và Độ lệch chuẩn (σ) > 0 để tính Cpk.</div>';
  if (!isNaN(usl) && !isNaN(lsl) && !isNaN(mean) && !isNaN(std) && usl > lsl && std > 0) {
    const cpu = (usl - mean) / (3 * std);
    const cpl = (mean - lsl) / (3 * std);
    const cpk = Math.min(cpu, cpl);
    let verdict = 'Chưa đạt (< 1,00 — cần hiệu chỉnh ngay)';
    let vCls = 'text-red-700 dark:text-red-300';
    if (cpk >= 1.67) { verdict = 'Rất tốt (≥ 1,67 — mức yêu cầu thường gặp cho đặc tính quan trọng theo thông lệ ngành)'; vCls = 'text-emerald-700 dark:text-emerald-300'; }
    else if (cpk >= 1.33) { verdict = 'Đạt chuẩn công nghiệp (≥ 1,33)'; vCls = 'text-emerald-700 dark:text-emerald-300'; }
    else if (cpk >= 1.0) { verdict = 'Sát biên (1,00–1,32 — cần kiểm soát SPC chặt)'; vCls = 'text-amber-700 dark:text-amber-300'; }
    cpkHtml = `<div>Chỉ số Cpk: <strong class="text-sm text-olive-900 dark:text-brass-300">${cpk.toFixed(2)}</strong> <span class="text-[11px] font-semibold ${vCls}">— ${verdict}</span></div>`;
  }

  out.innerHTML = `
    ${cpkHtml}
    <div class="text-[11px] text-stone-700 dark:text-olive-200">FPY: <strong>${fpy.toFixed(2)}%</strong> · PPM (theo bo): <strong>${ppm.toLocaleString('vi-VN')}</strong></div>
    <div class="text-[11px] text-olive-800 dark:text-brass-300">DPMO ước tính (${opp} cơ hội/bo): <strong>${dpmoExact > 0 && dpmo === 0 ? dpmoExact.toFixed(2) : dpmo.toLocaleString('vi-VN')}</strong> · Mức Sigma: <strong>${sigmaStr}</strong></div>
    ${passWarn}
  `;
}

// 1D. Vietnam PIT — 5 bậc theo Luật Thuế TNCN số 109/2025/QH15 (mặc định, kỳ tính thuế 2026)
//     7 bậc cũ (Luật 2007 sửa đổi) chỉ giữ để đối chiếu.
function calcVietnamPitV12(taxableIncome) {
  if (taxableIncome <= 0) return 0;
  const mode = (state.policy && state.policy.pitMode) || '5tier';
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

// ==================== STAGE 2: ACTIVE-MASTERY MICRO-LIBRARY (18 MODULES + 2 QUIZZES EACH) ====================
function renderMicroLibraryV12() {
  const readMap = state.microRead || {};
  const quizAns = state.microQuizAns || {};
  const filter = state.microFilter || 'all';

  let masteredCount = 0;
  MICRO_LIBRARY.forEach(m => {
    const q = m.quiz || [];
    const allRight = q.length > 0 && q.every((item, qi) => quizAns[`${m.id}_${qi}`] === item.ans);
    if (readMap[m.id] || allRight) masteredCount++;
  });

  const badge = document.getElementById('microReadBadge');
  if (badge) badge.textContent = `${masteredCount}/${MICRO_LIBRARY.length} đã làm chủ`;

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
  const openIds = new Set(Array.from(grid.querySelectorAll('details[data-micro-detail][open]')).map(d => d.dataset.microDetail));
  const items = filter === 'all' ? MICRO_LIBRARY : MICRO_LIBRARY.filter(m => m.tag === filter);
  grid.innerHTML = items.map(m => {
    const isOpen = openIds.has(m.id);
    const qList = m.quiz || [];
    const correctCnt = qList.filter((item, qi) => quizAns[`${m.id}_${qi}`] === item.ans).length;
    const isMastered = !!readMap[m.id] || (qList.length > 0 && correctCnt === qList.length);
    return `
      <div class="p-4 rounded-xl border space-y-2.5 ${isMastered ? 'bg-olive-50 dark:bg-olive-800/40 border-olive-300 dark:border-olive-600' : 'bg-stone-50 dark:bg-olive-950/40 border-stone-200 dark:border-olive-800'}">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-brass-100 dark:bg-brass-500/20 text-brass-800 dark:text-brass-300">${escapeHtml(m.tag)}</span>
            <span class="text-[10px] text-stone-500 dark:text-olive-400">⏱ ${escapeHtml(m.readTime || '4 phút')}</span>
            ${qList.length ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">Quiz ${correctCnt}/${qList.length}</span>` : ''}
          </div>
          <button type="button" data-micro-id="${m.id}" class="text-[11px] font-bold ${isMastered ? 'text-emerald-700 dark:text-emerald-400' : 'text-stone-500 hover:text-olive-800 dark:hover:text-brass-300'}">${isMastered ? '✓ Đã làm chủ' : 'Đánh dấu đã áp dụng'}</button>
        </div>
        <div class="font-bold text-sm text-olive-900 dark:text-white">${escapeHtml(m.title)}</div>
        <p class="text-stone-600 dark:text-olive-200 leading-relaxed">${escapeHtml(m.summary)}</p>
        <details class="group pt-1" data-micro-detail="${m.id}" ${isOpen ? 'open' : ''}>
          <summary class="text-[11px] font-bold text-olive-800 dark:text-brass-300 cursor-pointer select-none flex items-center gap-1">
            <span>Đọc giáo trình &amp; Làm 2 câu kiểm chứng</span>
            <span class="group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <div class="mt-2.5 pt-2.5 border-t border-stone-200 dark:border-olive-700 space-y-2.5 text-[11px] leading-relaxed">
            <div><strong class="text-olive-900 dark:text-brass-300">1. Nguyên lý cốt lõi:</strong> <span class="text-stone-700 dark:text-olive-100">${escapeHtml(m.core)}</span></div>
            <div class="p-2 rounded-lg bg-white dark:bg-olive-900/70 border border-stone-200 dark:border-olive-700"><strong class="text-olive-900 dark:text-brass-300">2. Công thức / Ngưỡng vàng:</strong> <span class="text-stone-700 dark:text-olive-100">${escapeHtml(m.formula)}</span></div>
            <div class="p-2 rounded-lg bg-brass-50/70 dark:bg-brass-500/10 border border-brass-200 dark:border-brass-500/30"><strong class="text-brass-900 dark:text-brass-300">3. Tình huống minh họa (giả định):</strong> <span class="text-stone-700 dark:text-olive-100">${escapeHtml(m.z181Case)}</span></div>
            <div>
              <strong class="text-olive-900 dark:text-brass-300">4. Checklist áp dụng ngay trên chuyền:</strong>
              <ul class="list-disc pl-4 mt-1 space-y-0.5 text-stone-700 dark:text-olive-200">
                ${(m.checklist || []).map(c => `<li>${escapeHtml(c)}</li>`).join('')}
              </ul>
            </div>
            ${qList.length ? `
              <div class="p-2.5 rounded-xl bg-white dark:bg-olive-900/80 border border-olive-200 dark:border-olive-700 space-y-2.5">
                <div class="font-bold text-olive-900 dark:text-brass-300">5. Kiểm chứng nhanh (Trả lời đúng 2/2 để tự động đạt "Đã làm chủ"):</div>
                ${qList.map((qItem, qi) => {
                  const key = `${m.id}_${qi}`;
                  const chosen = quizAns[key];
                  const hasChosen = chosen !== undefined;
                  const isOk = chosen === qItem.ans;
                  return `
                    <div class="space-y-1.5 pb-2 ${qi < qList.length - 1 ? 'border-b border-stone-200 dark:border-olive-800' : ''}">
                      <div class="font-semibold text-stone-800 dark:text-olive-100">Câu ${qi + 1}: ${escapeHtml(qItem.q)}</div>
                      <div class="space-y-1">
                        ${stableShuffleOrder(key, qItem.opts.length).map(oi => {
                          const opt = qItem.opts[oi];
                          let cls = 'bg-stone-50 dark:bg-olive-950/50 border-stone-200 dark:border-olive-700 text-stone-700 dark:text-olive-200 hover:border-olive-500';
                          if (hasChosen) {
                            if (oi === qItem.ans) cls = 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                            else if (oi === chosen) cls = 'bg-red-50 dark:bg-red-900/30 border-red-400 text-red-900 dark:text-red-200';
                          }
                          return `<button type="button" data-mq-key="${key}" data-mq-opt="${oi}" data-mq-mod="${m.id}" class="w-full text-left px-2.5 py-1.5 rounded-lg border transition-colors ${cls}">${escapeHtml(opt)}</button>`;
                        }).join('')}
                      </div>
                      ${hasChosen ? `<div class="p-2 rounded-lg text-[11px] ${isOk ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-900 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-900/20 text-amber-900 dark:text-amber-200'}"><strong>${isOk ? '✓ Chính xác:' : '△ Giải thích:'}</strong> ${escapeHtml(qItem.exp)}</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
        </details>
      </div>
    `;
  }).join('');
}

// ==================== STAGE 3: 120 FLASHCARDS + DATASHEET PHRASEBOOK ====================
function renderDatasheetPhrases() {
  const el = document.getElementById('datasheetPhraseGrid');
  if (!el || typeof DATASHEET_PHRASES === 'undefined') return;
  el.innerHTML = DATASHEET_PHRASES.map(p => `
    <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-1 text-xs">
      <span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-olive-100 dark:bg-olive-800 text-olive-800 dark:text-brass-300">${escapeHtml(p.cat)}</span>
      <div class="font-semibold text-olive-900 dark:text-white leading-snug">"${escapeHtml(p.en)}"</div>
      <div class="text-[11px] text-stone-600 dark:text-olive-200 leading-relaxed">→ ${escapeHtml(p.vi)}</div>
    </div>
  `).join('');
}

// ==================== STAGE 4: GRAY-ZONE SCENARIOS (14 + 6 = 20) & 8 LEADERSHIP PLAYBOOKS ====================
function getAllScenariosV12() {
  const extra = typeof GRAY_ZONE_SCENARIOS !== 'undefined' ? GRAY_ZONE_SCENARIOS : [];
  return [...WORK_SCENARIOS, ...extra];
}

function renderWorkScenariosV12() {
  const allSc = getAllScenariosV12();
  const mode = state.scenarioMode || 'all';
  const filterBar = document.getElementById('scenarioFilterBar');
  if (filterBar) {
    const tabs = [
      { id: 'all', label: `Tất cả (${allSc.length})` },
      { id: 'core', label: `Nền tảng Z181 (${WORK_SCENARIOS.length})` },
      { id: 'gray', label: `Vùng xám Quản lý (${allSc.length - WORK_SCENARIOS.length})` }
    ];
    filterBar.innerHTML = tabs.map(t => `
      <button type="button" data-sc-mode="${t.id}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${mode === t.id ? 'bg-olive-800 text-white border-olive-800' : 'bg-stone-50 dark:bg-olive-950/50 text-stone-600 dark:text-olive-300 border-stone-200 dark:border-olive-700'}">${t.label}</button>
    `).join('');
  }

  const container = document.getElementById('scenarioContainer');
  if (!container) return;

  const answered = state.workScenarioAnswers || {};
  let bestCount = 0;
  allSc.forEach(sc => {
    const ansIdx = answered[sc.id];
    if (ansIdx !== undefined && sc.options[ansIdx] && sc.options[ansIdx].best) bestCount++;
  });
  const badge = document.getElementById('scenarioScoreBadge');
  if (badge) badge.textContent = `Đạt chuẩn: ${bestCount}/${allSc.length}`;

  const pool = mode === 'core' ? WORK_SCENARIOS : (mode === 'gray' ? (typeof GRAY_ZONE_SCENARIOS !== 'undefined' ? GRAY_ZONE_SCENARIOS : []) : allSc);
  container.innerHTML = pool.map(sc => {
    const selectedIdx = answered[sc.id];
    const hasAnswered = selectedIdx !== undefined;
    const chosenOpt = hasAnswered ? sc.options[selectedIdx] : null;
    return `
      <div class="p-4 rounded-xl bg-stone-50 dark:bg-olive-950/50 border ${sc.isGrayZone ? 'border-brass-300 dark:border-brass-500/40' : 'border-stone-200 dark:border-olive-800'} space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div class="font-bold text-sm text-olive-900 dark:text-white leading-snug">${escapeHtml(sc.title)}</div>
          ${sc.isGrayZone ? '<span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-brass-100 dark:bg-brass-500/20 text-brass-800 dark:text-brass-300">Vùng xám · Đánh đổi</span>' : ''}
        </div>
        ${sc.context ? `<p class="text-xs text-stone-600 dark:text-olive-300 italic leading-relaxed">${escapeHtml(sc.context)}</p>` : ''}
        <div class="space-y-1.5">
          ${stableShuffleOrder(sc.id, sc.options.length).map((idx, pos) => {
            const opt = sc.options[idx];
            let btnCls = 'bg-white dark:bg-olive-900 border-stone-200 dark:border-olive-700 text-stone-700 dark:text-olive-200 hover:border-olive-500';
            if (hasAnswered) {
              if (opt.best) btnCls = 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
              else if (idx === selectedIdx) btnCls = 'bg-amber-50 dark:bg-amber-900/30 border-amber-400 text-amber-900 dark:text-amber-200';
            }
            return `
              <button type="button" data-sc-id="${sc.id}" data-opt-idx="${idx}" class="w-full text-left p-2.5 rounded-xl border text-xs leading-relaxed transition-colors ${btnCls}">
                <div>${String.fromCharCode(65 + pos)}. ${escapeHtml(opt.text)}</div>
                ${hasAnswered && opt.tradeoff ? `<div class="mt-1 text-[10px] opacity-85 font-normal">⚖ Đánh đổi: ${escapeHtml(opt.tradeoff)}</div>` : ''}
              </button>
            `;
          }).join('')}
        </div>
        ${hasAnswered && chosenOpt ? `
          <div class="p-3 rounded-xl text-xs leading-relaxed border ${chosenOpt.best ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'}">
            <div><strong>${chosenOpt.best ? '✓ Phân tích phương án tối ưu:' : '△ Điểm cần cân nhắc:'}</strong> ${escapeHtml(chosenOpt.feedback)}</div>
            ${sc.step2 ? `<div class="mt-1.5 pt-1.5 border-t border-current/15"><strong>Bước 2 — Ngăn tái diễn hệ thống:</strong> ${escapeHtml(sc.step2)}</div>` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

// ==================== STAGE 5: DYNAMIC 7-FORM TEMPLATES & UPGRADED IMRaD ====================
const TEMPLATE_CONFIG_V12 = {
  bluf: {
    l1: 'Đối tượng / Lô hàng hoặc Sự cố', p1: 'Lô mạch nguồn SMT-04',
    l2: 'Hiện trạng & Nguyên nhân gốc (số liệu)', p2: 'Tỷ lệ lỗi hàn dán tăng từ 1,2% lên 3,8% ở ca sáng do lệch nhiệt vùng Soak.',
    l3: 'Phương án xử lý ưu tiên', p3: 'Hiệu chuẩn lại profile lò reflow và áp dụng checklist kiểm đầu ca.',
    e1: 'Phương án dự phòng / Tác động tiến độ', pe1: 'Chạy song song 2 bàn test để giữ nguyên mốc bàn giao 16:00 thứ Sáu.',
    e2: 'Mức độ khẩn & Đầu mối phối hợp', pe2: 'Khẩn — Phối hợp Phòng QA/QC và Tổ trưởng phân xưởng SMT.'
  },
  saomai: {
    l1: 'Tên sáng kiến cải tiến kỹ thuật', p1: 'Chế tạo đồ gá bàn kim Pogo Pin kiểm thử tự động bo nguồn',
    l2: 'Hiện trạng & Nút thắt tồn tại tại Z181', p2: 'Đo thủ công mất 6 phút/bo, dễ trượt que đo gây chập cháy, tỷ lệ sai số chép tay 2,5%.',
    l3: 'Nội dung giải pháp kỹ thuật cốt lõi', p3: 'Thiết kế bàn kim 12 điểm chống lắp ngược (Poka-Yoke) kết hợp script Python PyVISA tự xuất biên bản.',
    e1: 'Kết quả đối chứng Trước – Sau & ROI', pe1: 'Giảm thời gian đo từ 6 phút → 45 giây; Cpk = 1,52; làm lợi 85 triệu đ/năm, hoàn vốn sau 3 tháng.',
    e2: 'Khả năng nhân rộng (Quốc phòng & Lưỡng dụng)', pe2: 'Chỉ cần thay mặt nạ định vị (<15% chi phí) để áp dụng cho 3 dòng sản phẩm lưỡng dụng khác.'
  },
  capa8d: {
    l1: 'Sản phẩm / Mã lô phát sinh lỗi', p1: 'Bo mạch điều khiển — Lô [số lô] (200 bo)',
    l2: 'D2 — Mô tả sai lỗi (5W2H) & Tỷ lệ lỗi', p2: 'Phát hiện 6/200 bo (3%) chập chân IC QFN sau lò reflow tại ca sáng 07/12.',
    l3: 'D5–D6 — Hành động khắc phục vĩnh viễn & Kiểm chứng', p3: 'Cài chu kỳ lau mặt dưới stencil tự động sau mỗi 5 bo, đặt ngưỡng cảnh báo SPI; kiểm chứng 100 bo sau sửa đạt 0 lỗi.',
    e1: 'D3 — Khoanh vùng (Số lượng cách ly & Sàng lọc)', pe1: 'Đã cách ly 100% 200 bo trên chuyền và kho, soi X-ray 100% loại 6 bo lỗi trong vòng 12 giờ.',
    e2: 'D4 — Nguyên nhân Occurrence & Escape (Lọt lưới)', pe2: 'Occurrence: Kem hàn bám mặt dưới stencil (+24%). Escape: Chưa bật giới hạn cảnh báo thể tích trên máy SPI.'
  },
  shift: {
    l1: 'Hạng mục / Lô hàng đang triển khai', p1: 'Chạy SMT & test chức năng lô 150 bo nguồn 24V',
    l2: 'Tình trạng máy móc, ESD & Lỗi tồn đọng', p2: 'Máy gắp hoạt động tốt; vòng đeo tay ESD đạt 100%; còn 2 bo lỗi thiếu thiếc đã gắn thẻ đỏ để riêng.',
    l3: 'Việc ưu tiên ca sau cần xử lý tiếp', p3: 'Hoàn tất 40 bo cuối lô trước 14:00 và chạy thử mẫu đầu tiên (FAI) cho mã hàng kế tiếp.',
    e1: 'Số lượng hoàn thành / Còn lại trong ca', pe1: 'Hoàn thành: 110/150 bo (FPY 98,2%) · Còn lại: 40 bo.',
    e2: 'Ghi chú thiết bị đo & An toàn bảo mật', pe2: 'Đã tắt nguồn lò reflow, kiểm tra tem hiệu chuẩn máy hiện sóng, khóa tủ tài liệu kỹ thuật.'
  },
  calib: {
    l1: 'Tên thiết bị cần hiệu chuẩn / Vật tư đề xuất', p1: 'Máy hiện sóng số 200 MHz (mã tài sản theo sổ đơn vị)',
    l2: 'Căn cứ & Tính cấp thiết', p2: 'Tem hiệu chuẩn hiện tại hết hạn ngày 25/12; cần phục vụ nghiệm thu KCS lô khí tài Quý I.',
    l3: 'Phương án kỹ thuật & Biện pháp duy trì tiến độ', p3: 'Gửi hiệu chuẩn tại Trung tâm Đo lường TC CNQP (5 ngày); tạm dùng máy dự phòng còn hạn hiệu chuẩn.',
    e1: 'Số lượng / Mã hiệu & Dự toán kinh phí', pe1: '01 thiết bị · Dự toán: 3,5 triệu đ (Nguồn kinh phí đảm bảo kỹ thuật thường xuyên).',
    e2: 'Thời hạn yêu cầu hoàn thành', pe2: 'Trước ngày 20/12 để kịp lịch nghiệm thu KCS.'
  },
  ttst: {
    l1: 'Tên đề tài / Sáng kiến cấp Tổng cục (TTST)', p1: 'Hệ thống đo kiểm tự động thông số nguồn cao áp & xuất báo cáo SPC',
    l2: 'Tính cấp thiết & Tính mới so với hiện trạng', p2: 'Khắc phục hoàn toàn đo thủ công mất an toàn cao áp và tự chủ 100% phần mềm thay thiết bị nhập ngoại.',
    l3: 'Giải pháp kỹ thuật cốt lõi & Mức độ nội địa hóa', p3: 'Tích hợp khối chia áp chính xác 1000:1, cách ly quang, điều khiển Python/SCPI; nội địa hóa 85% phần cứng & 100% mã nguồn.',
    e1: 'Kết quả thử nghiệm & Hiệu quả quốc phòng – kinh tế', pe1: 'Thử nghiệm đạt trên 300 cụm, đạt chuẩn MIL-STD-810H; tiết kiệm 320 triệu đ/năm so với nhập thiết bị ngoại.',
    e2: 'Định hướng nhân rộng & Công bố khoa học', pe2: 'Áp dụng cho toàn khối Quang điện tử Z181 và gửi 01 bài báo IMRaD đăng Tạp chí CNQP & Kinh tế.'
  },
  review: {
    l1: 'Nhiệm vụ chuyên môn trọng tâm đã chủ trì', p1: 'Phụ trách công nghệ SMT/QA dây chuyền sản phẩm quốc phòng và hàng kinh tế',
    l2: 'Kết quả nổi bật có số liệu định lượng', p2: 'Đảm bảo 100% tiến độ 12 lô nghiệm thu KCS, nâng FPY trung bình từ 95,4% lên 98,6%.',
    l3: 'Sáng kiến, học tập & Phương hướng năm tới', p3: 'Chủ trì 01 sáng kiến Giải thưởng Sao Mai; hoàn thành học phần Cao học và nâng chuẩn tiếng Anh kỹ thuật.',
    e1: 'Phẩm chất chính trị, kỷ luật & Bảo mật', pe1: 'Chấp hành nghiêm kỷ luật Quân đội, 0 vi phạm bảo mật/ATGT; tích cực sinh hoạt Chi bộ và rèn thể lực đạt Giỏi.',
    e2: 'Hạn chế tự nhận diện & Biện pháp khắc phục', pe2: 'Cần nâng cao thêm kỹ năng điều phối liên phòng ban và tốc độ đọc datasheet tiếng Anh chuyên ngành.'
  }
};

window._lastLoadedTpl = null;
function loadTemplateDraftV12(tpl) {
  const drafts = (state.tplDrafts && state.tplDrafts[tpl]) || {};
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
  setVal('tplSubject', drafts.subj);
  setVal('tplFact', drafts.fact);
  setVal('tplProposal', drafts.prop);
  setVal('tplExtra1', drafts.ex1);
  setVal('tplExtra2', drafts.ex2);
  window._lastLoadedTpl = tpl;
}

function saveCurrentTemplateDraftV12() {
  const tpl = state.activeTemplate || 'bluf';
  if (!state.tplDrafts) state.tplDrafts = {};
  const getV = id => (document.getElementById(id)?.value || '');
  state.tplDrafts[tpl] = {
    subj: getV('tplSubject'),
    fact: getV('tplFact'),
    prop: getV('tplProposal'),
    ex1: getV('tplExtra1'),
    ex2: getV('tplExtra2')
  };
  saveState();
}

function syncTemplateFieldsV12() {
  const tpl = state.activeTemplate || 'bluf';
  const cfg = TEMPLATE_CONFIG_V12[tpl] || TEMPLATE_CONFIG_V12.bluf;
  if (window._lastLoadedTpl !== tpl) loadTemplateDraftV12(tpl);
  const setLbl = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  setLbl('lblTplSubject', cfg.l1);
  setLbl('lblTplFact', cfg.l2);
  setLbl('lblTplProposal', cfg.l3);
  setLbl('lblTplExtra1', cfg.e1);
  setLbl('lblTplExtra2', cfg.e2);
  const setPh = (id, ph) => { const el = document.getElementById(id); if (el) el.placeholder = 'Ví dụ: ' + ph; };
  setPh('tplSubject', cfg.p1);
  setPh('tplFact', cfg.p2);
  setPh('tplProposal', cfg.p3);
  setPh('tplExtra1', cfg.pe1);
  setPh('tplExtra2', cfg.pe2);
}

function renderTemplatePreviewV12() {
  const tpl = state.activeTemplate || 'bluf';
  syncTemplateFieldsV12();
  document.querySelectorAll('.tpl-btn').forEach(btn => {
    const active = btn.dataset.tpl === tpl;
    btn.classList.toggle('bg-olive-800', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('text-stone-600', !active);
    btn.classList.toggle('dark:text-olive-300', !active);
  });

  const cfg = TEMPLATE_CONFIG_V12[tpl] || TEMPLATE_CONFIG_V12.bluf;
  // Ô bỏ trống → chèn nhãn [CẦN ĐIỀN: …] thay vì chép số liệu ví dụ (tránh số liệu giả trong văn bản thật)
  let missingCount = 0;
  const val = (id, label) => {
    const el = document.getElementById(id);
    if (el && el.value.trim()) return el.value.trim();
    missingCount++;
    return `[CẦN ĐIỀN: ${label}]`;
  };
  const subj = val('tplSubject', cfg.l1);
  const fact = val('tplFact', cfg.l2);
  const prop = val('tplProposal', cfg.l3);
  const ex1 = val('tplExtra1', cfg.e1);
  const ex2 = val('tplExtra2', cfg.e2);

  const today = getTodayKey();
  const prof = state.profile || DEFAULT_STATE.profile;
  const officerName = prof.name ? prof.name : '[Họ và tên]';
  const officerDept = prof.dept ? prof.dept : 'Nhà máy Z181 (TC CNQP)';
  const officerRole = prof.role ? prof.role : 'Sĩ quan kỹ thuật';
  const officerRank = prof.rank || 'Thượng úy';

  let out = '';
  if (tpl === 'bluf') {
    out = `BÁO CÁO NHANH TIẾN ĐỘ / SỰ CỐ KỸ THUẬT (${today})\nKính gửi: Chỉ huy Phòng / Ban Giám đốc Nhà máy Z181\n\n1. KẾT LUẬN CHÍNH (BLUF):\n- Đối tượng: ${subj}\n- Mức độ & Phối hợp: ${ex2}\n\n2. HIỆN TRẠNG & NGUYÊN NHÂN GỐC:\n- ${fact}\n\n3. ĐỀ XUẤT PHƯƠNG ÁN XỬ LÝ:\n- Phương án ưu tiên: ${prop}\n- Phương án dự phòng: ${ex1}\n\nKính báo cáo Chỉ huy xem xét, cho ý kiến chỉ đạo.\nNgười báo cáo: ${officerRank} ${officerName} (${officerRole} — ${officerDept})`;
  } else if (tpl === 'saomai') {
    out = `ĐỀ CƯƠNG TÓM TẮT SÁNG KIẾN CẢI TIẾN KỸ THUẬT (GIẢI THƯỞNG SAO MAI)\nĐơn vị: Nhà máy Z181 — Tổng cục Công nghiệp Quốc phòng\n\n1. TÊN SÁNG KIẾN: ${subj}\n2. TÁC GIẢ: ${officerRank} ${officerName} — Chức vụ: ${officerRole} — Bộ phận: ${officerDept}\n\n3. HIỆN TRẠNG & VẤN ĐỀ TỒN TẠI:\n- ${fact}\n\n4. NỘI DUNG GIẢI PHÁP CẢI TIẾN:\n- ${prop}\n\n5. HIỆU QUẢ ĐỊNH LƯỢNG & ROI:\n- ${ex1}\n\n6. KHẢ NĂNG NHÂN RỘNG:\n- ${ex2}`;
  } else if (tpl === 'capa8d') {
    out = `BÁO CÁO PHÂN TÍCH & KHẮC PHỤC SAI LỖI CHUẨN 8D / CAPA (${today})\nSản phẩm / Lô hàng: ${subj} | Phụ trách: ${officerRank} ${officerName} (${officerDept})\n\n- D1–D2 (Mô tả sai lỗi 5W2H): ${fact}\n- D3 (Khoanh vùng tạm thời — Containment): ${ex1}\n- D4 (Nguyên nhân gốc — Occurrence & Escape): ${ex2}\n- D5–D6 (Khắc phục vĩnh viễn & Kiểm chứng): ${prop}\n- D7–D8 (Phòng ngừa tái diễn & Đóng hồ sơ): Cập nhật SOP, bổ sung Poka-Yoke/cảnh báo SPC và lưu hồ sơ QA/QC.`;
  } else if (tpl === 'shift') {
    out = `PHIẾU BÀN GIAO CA / TRỰC BAN KỸ THUẬT (${today})\nBộ phận: ${officerDept} | Người bàn giao: ${officerRank} ${officerName}\n\n1. HẠNG MỤC ĐANG TRIỂN KHAI: ${subj}\n2. SẢN LƯỢNG & TIẾN ĐỘ CA: ${ex1}\n3. TÌNH TRẠNG THIẾT BỊ, ESD & LỖI TỒN ĐỌNG:\n- ${fact}\n4. VIỆC ƯU TIÊN CA SAU XỬ LÝ TIẾP:\n- ${prop}\n5. XÁC NHẬN AN TOÀN, ĐO LƯỜNG & BẢO MẬT:\n- ${ex2}`;
  } else if (tpl === 'calib') {
    out = `TỜ TRÌNH ĐỀ XUẤT HIỆU CHUẨN THIẾT BỊ ĐO / VẬT TƯ KỸ THUẬT (${today})\nKính gửi: Chỉ huy ${officerDept} và Phòng Kỹ thuật / Vật tư Z181\n\n1. NỘI DUNG ĐỀ XUẤT: ${subj}\n2. SỐ LƯỢNG & DỰ TOÁN KINH PHÍ: ${ex1}\n3. CĂN CỨ & TÍNH CẤP THIẾT:\n- ${fact}\n4. PHƯƠNG ÁN DUY TRÌ TIẾN ĐỘ:\n- ${prop}\n5. THỜI HẠN YÊU CẦU HOÀN THÀNH: ${ex2}\n\nNgười lập tờ trình: ${officerRank} ${officerName} (${officerRole})`;
  } else if (tpl === 'ttst') {
    out = `ĐỀ CƯƠNG SÁNG KIẾN CẤP TỔNG CỤC / GIẢI THƯỞNG TUỔI TRẺ SÁNG TẠO TOÀN QUÂN\nĐơn vị: Nhà máy Z181 — Tổng cục CNQP | Tác giả: ${officerRank} ${officerName}\n\n1. TÊN ĐỀ TÀI / SÁNG KIẾN: ${subj}\n2. TÍNH CẤP THIẾT & TÍNH MỚI SO VỚI HIỆN TRẠNG:\n- ${fact}\n3. GIẢI PHÁP KỸ THUẬT CỐT LÕI & MỨC ĐỘ NỘI ĐỊA HÓA:\n- ${prop}\n4. KẾT QUẢ THỬ NGHIỆM & HIỆU QUẢ QUỐC PHÒNG – KINH TẾ:\n- ${ex1}\n5. ĐỊNH HƯỚNG NHÂN RỘNG & CÔNG BỐ KHOA HỌC:\n- ${ex2}`;
  } else {
    out = `BẢN TỰ NHẬN XÉT, KIỂM ĐIỂM CÁN BỘ, ĐẢNG VIÊN CUỐI NĂM\nHọ và tên: ${officerRank} ${officerName} · Chức vụ: ${officerRole} · Đơn vị: ${officerDept}\n\n1. PHẨM CHẤT CHÍNH TRỊ, ĐẠO ĐỨC, LỐI SỐNG & KỶ LUẬT:\n- ${ex1}\n\n2. KẾT QUẢ THỰC HIỆN CHỨC TRÁCH, NHIỆM VỤ CHUYÊN MÔN:\n- Nhiệm vụ trọng tâm: ${subj}\n- Kết quả định lượng: ${fact}\n\n3. HẠN CHẾ TỰ NHẬN DIỆN & BIỆN PHÁP KHẮC PHỤC:\n- ${ex2}\n\n4. PHƯƠNG HƯỚNG PHẤN ĐẤU NĂM TỚI:\n- ${prop}`;
  }

  const prev = document.getElementById('templatePreview');
  if (prev) prev.textContent = out;
  const warn = document.getElementById('tplMissingWarn');
  if (warn) {
    warn.classList.toggle('hidden', missingCount === 0);
    warn.textContent = missingCount
      ? `⚠ Còn ${missingCount}/5 mục chưa điền — bản xem trước đang để nhãn [CẦN ĐIỀN]. Chỉ ghi số liệu thật, đã được phép sử dụng.`
      : '';
  }
}

function renderImradGuideV12() {
  const el = document.getElementById('imradGuideList');
  if (!el) return;
  el.innerHTML = IMRAD_GUIDE.map(g => `
    <details class="group p-2.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 text-[11px] leading-relaxed">
      <summary class="font-bold text-olive-900 dark:text-brass-300 cursor-pointer list-none flex items-center justify-between gap-2">
        <span>${escapeHtml(g.sec)}</span>
        <span class="text-[10px] group-open:rotate-180 transition-transform">▼</span>
      </summary>
      <div class="mt-2 pt-2 border-t border-stone-200 dark:border-olive-800 space-y-1.5">
        <div class="text-stone-700 dark:text-olive-200"><strong>Yêu cầu:</strong> ${escapeHtml(g.tip)}</div>
        ${g.phrase ? `<div class="p-2 rounded-lg bg-white dark:bg-olive-900/70 border border-stone-200 dark:border-olive-700 italic text-olive-900 dark:text-olive-100">${escapeHtml(g.phrase)}</div>` : ''}
        ${g.avoid ? `<div class="text-amber-800 dark:text-amber-300"><strong>△ Lỗi hay bị phản biện từ chối:</strong> ${escapeHtml(g.avoid)}</div>` : ''}
      </div>
    </details>
  `).join('') + (typeof IMRAD_PEER_CHECKLIST !== 'undefined' ? `
    <details class="group p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-[11px] leading-relaxed">
      <summary class="font-bold text-emerald-900 dark:text-emerald-300 cursor-pointer list-none flex items-center justify-between gap-2">
        <span>✓ Checklist 8 tiêu chuẩn trước khi gửi Tạp chí CNQP &amp; Kinh tế</span>
        <span class="text-[10px] group-open:rotate-180 transition-transform">▼</span>
      </summary>
      <ul class="mt-2 pt-2 border-t border-emerald-200 dark:border-emerald-800 list-disc pl-4 space-y-1 text-stone-700 dark:text-olive-200">
        ${IMRAD_PEER_CHECKLIST.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
      </ul>
    </details>
  ` : '');
}

// ==================== STAGE 6: LIFE-STAGE PLAYBOOKS, BURNOUT RECOVERY, GRAD CASHFLOW & INVEST JOURNAL ====================
function renderDcaDisciplineCard() {
  const el = document.getElementById('dcaDisciplineBox');
  if (!el || typeof DCA_DISCIPLINE_GUIDE === 'undefined') return;
  const g = DCA_DISCIPLINE_GUIDE;
  el.innerHTML = `
    <div class="p-4 rounded-xl bg-olive-50/80 dark:bg-olive-800/40 border border-olive-200 dark:border-olive-700 space-y-2 text-xs leading-relaxed">
      <div class="font-bold text-sm text-olive-900 dark:text-brass-300">${escapeHtml(g.title)}</div>
      <p class="text-stone-700 dark:text-olive-100">${escapeHtml(g.core)}</p>
      <div class="p-2.5 rounded-lg bg-white dark:bg-olive-900/70 border border-stone-200 dark:border-olive-700"><strong>Nguyên tắc tự động 24h:</strong> ${escapeHtml(g.formula)}</div>
      <div class="p-2.5 rounded-lg bg-brass-50/70 dark:bg-brass-500/10 border border-brass-200 dark:border-brass-500/30"><strong>Ví dụ thực tế:</strong> ${escapeHtml(g.example)}</div>
      <ul class="list-disc pl-4 space-y-1 text-[11px] text-stone-700 dark:text-olive-200">
        ${g.checklist.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
      </ul>
    </div>
  `;
}

function renderBurnoutRecoveryV12() {
  const boVerdict = document.getElementById('burnoutVerdict');
  if (!boVerdict || typeof BURNOUT_RECOVERY_7DAY === 'undefined') return;
  const count = BURNOUT_ITEMS.filter(i => state.burnoutChecks[i.id]).length;
  if (count >= 3) {
    const protoHtml = `
      <div class="mt-2.5 pt-2.5 border-t border-current/20 space-y-1.5">
        <div class="font-bold">Phác đồ hồi phục năng lượng 7 ngày (kích hoạt tự động khi ≥ 3/5):</div>
        ${BURNOUT_RECOVERY_7DAY.map(p => `<div>• <strong>${escapeHtml(p.day)}:</strong> ${escapeHtml(p.action)}</div>`).join('')}
      </div>
    `;
    if (!boVerdict.innerHTML.includes('Phác đồ hồi phục năng lượng 7 ngày')) {
      boVerdict.innerHTML += protoHtml;
    }
  }
}

function calcGradCashflowSim() {
  const out = document.getElementById('gradSimResult');
  if (!out) return;
  const tuitionTr = Math.max(0, parseNum(document.getElementById('gradTuitionTr')?.value, 35));
  const months = Math.max(6, parseNum(document.getElementById('gradMonths')?.value, 24));
  const incomeDropTr = Math.max(0, parseNum(document.getElementById('gradIncomeDrop')?.value, 2));
  const reserveTr = Math.max(0, parseNum(document.getElementById('gradReserveTr')?.value, 60));

  const monthlyTuition = tuitionTr / months;
  const totalMonthlyPressure = monthlyTuition + incomeDropTr;
  const totalExtraNeed = tuitionTr + incomeDropTr * months;
  const coverageMonths = totalMonthlyPressure > 0 ? (reserveTr / totalMonthlyPressure) : 99;
  const gapTr = Math.max(0, totalExtraNeed - reserveTr);

  const statusCls = gapTr === 0
    ? 'text-emerald-700 dark:text-emerald-300'
    : 'text-amber-700 dark:text-amber-300';

  out.innerHTML = `
    <div>Áp lực dòng tiền tăng thêm: <strong class="text-olive-900 dark:text-brass-300">${totalMonthlyPressure.toFixed(2)} tr đ/tháng</strong> (Học phí ${monthlyTuition.toFixed(2)} tr + giảm thu nhập ${incomeDropTr.toFixed(1)} tr)</div>
    <div>Tổng nhu cầu giai đoạn ${months} tháng: <strong>${totalExtraNeed.toFixed(1)} tr đ</strong> · Quỹ đệm hiện có chịu được: <strong>${coverageMonths.toFixed(1)} tháng</strong></div>
    <div class="font-semibold ${statusCls}">${gapTr === 0 ? '✓ Quỹ đệm đủ bao phủ trọn khóa Cao học mà không cần đụng quỹ đầu tư dài hạn.' : `⚠ Nên tích lũy bổ sung khoảng ${gapTr.toFixed(1)} tr đ (hoặc trích ${(gapTr / months).toFixed(2)} tr/tháng từ lương) trước khi nhập học.`}</div>
  `;
}

function renderInvestJournal() {
  const list = document.getElementById('investJournalList');
  if (!list) return;
  const logs = state.investJournal || [];
  if (!logs.length) {
    list.innerHTML = '<div class="text-stone-500 dark:text-olive-400 italic py-2">Chưa có ghi chép nào. Ghi lại luận điểm &amp; tâm trạng trước mỗi lần xuống tiền để chống FOMO!</div>';
    return;
  }
  list.innerHTML = `<div class="text-[10px] text-stone-500 dark:text-olive-400 pb-1">Tổng ${logs.length} ghi chép</div>` + logs.map(item => `
    <div class="p-2.5 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 flex items-start justify-between gap-2">
      <div class="space-y-0.5 flex-1">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="font-bold text-olive-900 dark:text-brass-300">${escapeHtml(item.asset)}</span>
          <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-olive-100 dark:bg-olive-800 text-olive-800 dark:text-olive-200">${escapeHtml(item.action)}</span>
          <span class="text-[10px] px-1.5 py-0.5 rounded ${item.mood === 'FOMO / Vội vàng' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200'}">${escapeHtml(item.mood)}</span>
          <span class="text-[10px] text-stone-400">${escapeHtml(item.date)}</span>
        </div>
        <div class="text-[11px] text-stone-700 dark:text-olive-200 leading-relaxed">${escapeHtml(item.thesis)}</div>
      </div>
      <button type="button" data-del-ij="${item.id}" class="text-stone-400 hover:text-red-500 text-xs px-1" title="Xóa">✕</button>
    </div>
  `).join('');
}

// ==================== WIRE ALL v12 OVERRIDES & EVENTS ====================
function mergeLifePlaybooksExtraOnce() {
  if (typeof LIFE_PLAYBOOKS !== 'undefined' && typeof LIFE_PLAYBOOKS_EXTRA !== 'undefined') {
    const existingIds = new Set(LIFE_PLAYBOOKS.map(p => p.id));
    LIFE_PLAYBOOKS_EXTRA.forEach(p => { if (!existingIds.has(p.id)) LIFE_PLAYBOOKS.push(p); });
  }
}
mergeLifePlaybooksExtraOnce();

function renderV12All() {
  mergeLifePlaybooksExtraOnce();
  renderDatasheetPhrases();
  renderDcaDisciplineCard();
  calcGradCashflowSim();
  renderInvestJournal();
}

// Override global functions immediately BEFORE DOMContentLoaded so app.js & v11_modules.js bind directly to v12 functions (zero duplicate execution)
// v14.0: calcVietnamPit đã hợp nhất 5 bậc/7 bậc trực tiếp trong js/app.js
window.calcPcbTrace = calcPcbTraceV12;
window.calcIpcClearance = calcIpcClearanceV12;
window.calcCpkFpy = calcCpkFpyV12;
window.renderMicroLibraryV11 = renderMicroLibraryV12;
window.renderWorkScenarios = renderWorkScenariosV12;
window.renderTemplatePreview = renderTemplatePreviewV12;
window.renderImradGuide = renderImradGuideV12;

// v13.5: renderV12All() is invoked once from renderModulesV13All() inside renderAll() (no duplicate wrapper)

function initV12Events() {
  // Bind ONLY new v12-specific inputs (existing inputs already call overridden global functions)
  document.getElementById('pcbLength')?.addEventListener('input', calcPcbTraceV12);
  document.getElementById('ipcHighAlt')?.addEventListener('change', calcIpcClearanceV12);
  document.getElementById('cpkOpp')?.addEventListener('input', calcCpkFpyV12);

  // PIT mode selector (7-tier vs 5-tier)
  const pitModeEl = document.getElementById('polPitMode');
  if (pitModeEl) {
    pitModeEl.value = (state.policy && state.policy.pitMode) || '5tier';
    pitModeEl.addEventListener('change', () => {
      if (!state.policy) state.policy = { ...DEFAULT_STATE.policy };
      state.policy.pitMode = pitModeEl.value;
      saveState();
      if (typeof renderBudget === 'function') renderBudget();
      if (typeof updateOverviewKpis === 'function') updateOverviewKpis();
      showToast(`Đã chuyển biểu thuế TNCN: ${pitModeEl.value === '5tier' ? '5 bậc (Luật 109/2025, từ 2026)' : '7 bậc cũ (chỉ để đối chiếu)'}`);
    });
  }

  // Micro-library quiz answers (keep <details> open!)
  document.getElementById('microLibraryGrid')?.addEventListener('click', e => {
    const qBtn = e.target.closest('[data-mq-key]');
    if (!qBtn) return;
    if (!state.microQuizAns) state.microQuizAns = {};
    const key = qBtn.dataset.mqKey;
    const opt = Number(qBtn.dataset.mqOpt);
    const modId = qBtn.dataset.mqMod;
    state.microQuizAns[key] = opt;
    const mod = MICRO_LIBRARY.find(m => m.id === modId);
    if (mod && mod.quiz && mod.quiz.every((it, qi) => state.microQuizAns[`${modId}_${qi}`] === it.ans)) {
      if (!state.microRead) state.microRead = {};
      state.microRead[modId] = true;
      showToast('Xuất sắc! Bạn đã trả lời đúng 2/2 và làm chủ chuyên đề này.');
    }
    saveState();
    if (typeof window.renderMicroLibraryV11 === 'function') window.renderMicroLibraryV11();
    else renderMicroLibraryV12();
  });

  // Scenario filter & clicks (v12 buttons use data-sc-id without .scenario-opt-btn so zero collision with app.js)
  document.getElementById('scenarioFilterBar')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-sc-mode]');
    if (!btn) return;
    state.scenarioMode = btn.dataset.scMode;
    saveState();
    renderWorkScenariosV12();
  });
  document.getElementById('scenarioContainer')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-sc-id]');
    if (!btn) return;
    const scId = btn.dataset.scId;
    const optIdx = Number(btn.dataset.optIdx);
    if (!state.workScenarioAnswers) state.workScenarioAnswers = {};
    state.workScenarioAnswers[scId] = optIdx;
    saveState();
    renderWorkScenariosV12();
  });

  // Dynamic template per-type drafts + extra inputs + reset draft button
  ['tplSubject', 'tplFact', 'tplProposal', 'tplExtra1', 'tplExtra2'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      saveCurrentTemplateDraftV12();
      renderTemplatePreviewV12();
    });
  });
  document.getElementById('resetTplDraftBtn')?.addEventListener('click', () => {
    const tpl = state.activeTemplate || 'bluf';
    if (state.tplDrafts) delete state.tplDrafts[tpl];
    saveState();
    loadTemplateDraftV12(tpl);
    renderTemplatePreviewV12();
    showToast('Đã xóa nháp — các ô đã về trạng thái trống để nhập mới');
  });

  // Grad cashflow simulator
  ['gradTuitionTr', 'gradMonths', 'gradIncomeDrop', 'gradReserveTr'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', calcGradCashflowSim);
  });

  // Investment Journal form & delete
  document.getElementById('investJournalForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const asset = document.getElementById('ijAsset')?.value.trim();
    const action = document.getElementById('ijAction')?.value || 'Mua DCA';
    const mood = document.getElementById('ijMood')?.value || 'Bình tĩnh / Đúng kế hoạch';
    const thesis = document.getElementById('ijThesis')?.value.trim();
    if (!asset || !thesis) return;
    if (!state.investJournal) state.investJournal = [];
    state.investJournal.unshift({
      id: 'ij_' + Date.now(),
      date: getTodayKey(),
      asset, action, mood, thesis
    });
    saveState();
    e.target.reset();
    renderInvestJournal();
    showToast('Đã lưu vào Nhật ký Quyết định Đầu tư');
  });
  document.getElementById('investJournalList')?.addEventListener('click', e => {
    const del = e.target.closest('[data-del-ij]');
    if (!del) return;
    const targetId = del.dataset.delIj;
    const item = (state.investJournal || []).find(i => i.id === targetId);
    askConfirm(`Xóa ghi chép đầu tư «${item ? item.asset : ''}»?`, () => {
      state.investJournal = (state.investJournal || []).filter(i => i.id !== targetId);
      saveState();
      renderInvestJournal();
      showToast('Đã xóa ghi chép đầu tư');
    });
  });
}

// v13.5: initV12Events() is invoked directly from initModulesV13Events()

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
  if (has('goals')) state.bigGoals = (state.bigGoals || []).filter(g => !LEGACY_DEMO.goals.some(d => d.id === g.id && Number(d.targetTr) === Number(g.targetTr) && Number(d.savedTr) === Number(g.savedTr) && Number(d.months) === Number(g.months)));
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
// v13.5: renderV123All() is invoked once from renderModulesV13All() inside renderAll() (no duplicate wrapper)
function renderV123All() {
  renderDemoDataBanner();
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

// v13.5: initV123Events() & initScrollTopButton() are invoked from initModulesV13Events()



// ==================== v13.5: DYNAMIC PROFILE COPY, UNIFIED FINANCE, SPEECH, FIELD TOOLS & HISTORY ====================

function getDynamicProfileContext() {
  const p = (typeof state !== 'undefined' && state.profile) ? state.profile : {};
  const now = new Date();
  const curYear = now.getFullYear();
  const curQuarter = Math.floor(now.getMonth() / 3) + 1;
  const birthYear = Math.max(1970, Math.min(curYear - 18, Number(p.birthYear) || 2000));
  const age = curYear - birthYear;
  const rank = p.rank || 'Thượng úy';
  const meta = (typeof RANK_META !== 'undefined' && RANK_META[rank]) ? RANK_META[rank] : { coeff: 5.0, nextRank: 'Đại úy', nextYears: 3 };
  const promoStr = p.promoMonth || (curYear - 1) + '-06';
  const promoYear = parseInt(String(promoStr).slice(0, 4), 10) || (curYear - 1);
  const nextPromoYear = meta.nextRank ? (promoYear + (meta.nextYears || 3)) : promoYear;
  const ageFloor = Math.max(22, Math.floor(age / 5) * 5);
  const ageSpan5 = `${ageFloor}–${ageFloor + 5}`;
  const ageSpan3 = `${Math.max(22, age - 1)}–${age + 2}`;
  const ageSpanGoal = `${Math.max(22, age - 1)}–${age + 6}`;
  return {
    curYear, curQuarter, quarterLabel: `Q${curQuarter}/${curYear}`,
    birthYear, age, ageSpan5, ageSpan3, ageSpanGoal,
    rank, nextRank: meta.nextRank || 'Cấp cao nhất', nextYears: meta.nextYears || 0,
    promoYear, nextPromoYear,
    careerEndYear: promoYear + 19,
    learnSpan: `${curYear}–${curYear + 2}`,
    manageSpan: `${Math.max(curYear, nextPromoYear - 1)}–${nextPromoYear}`
  };
}

function syncDynamicProfileCopy() {
  const ctx = getDynamicProfileContext();
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt('dynHeroAge', `Tuổi ${ctx.ageSpan5}`);
  setTxt('dynLifeAge', `Tuổi ${ctx.ageSpan3}`);
  setTxt('dynGoalAge', `Tuổi ${ctx.ageSpanGoal}`);
  setTxt('dynCareerSpan', `${ctx.promoYear} → ${ctx.careerEndYear}`);
  setTxt('dynPromoHeader', ctx.nextYears > 0 ? `Lên ${ctx.nextRank} (${ctx.nextPromoYear})` : `Giữ vững ${ctx.rank}`);
  setTxt('dynManageYears', ctx.manageSpan);
  setTxt('dynLearnYears', ctx.learnSpan);
  setTxt('qReviewLabel', ctx.quarterLabel);
  const nwLabel = document.getElementById('nwLabel');
  if (nwLabel) nwLabel.placeholder = `Kỳ ghi nhận (vd: ${ctx.quarterLabel})`;
}

function renderUnifiedFinanceSummary() {
  const box = document.getElementById('financeUnifiedSummary');
  if (!box || typeof state === 'undefined') return;

  let netSalary = 0;
  let savePct = 35;
  try {
    if (typeof computeNetSalary === 'function') {
      const s = computeNetSalary();
      netSalary = Number(s.netTotal) || 0;
    }
    const presetKey = (state.budget && state.budget.preset) || 'accelerate';
    if (typeof BUDGET_PRESETS !== 'undefined' && BUDGET_PRESETS[presetKey]) {
      savePct = Number(BUDGET_PRESETS[presetKey].save) || 35;
    }
  } catch (e) {}

  const nwList = Array.isArray(state.netWorthHistory) ? state.netWorthHistory : [];
  const latestNw = nwList.length ? nwList[nwList.length - 1] : null;
  const nwTr = latestNw ? ((Number(latestNw.assets) || 0) - (Number(latestNw.debt) || 0)) : 0;

  const goals = Array.isArray(state.bigGoals) ? state.bigGoals : [];
  const totalTargetTr = goals.reduce((s, g) => s + (Number(g.targetTr) || 0), 0);
  const totalSavedTr = goals.reduce((s, g) => s + (Number(g.savedTr) || 0), 0);
  const goalPct = totalTargetTr > 0 ? Math.min(100, Math.round((totalSavedTr / totalTargetTr) * 100)) : 0;

  const fmtVnd = (n) => (typeof formatVnd === 'function')
    ? formatVnd(n)
    : (new Intl.NumberFormat('vi-VN').format(Math.round(n || 0)) + ' đ');
  const fmtTr = (tr) => Number(tr || 0).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' tr';

  box.innerHTML = `
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
      <div class="p-3 rounded-xl bg-white dark:bg-olive-900/60 border border-stone-200 dark:border-olive-800">
        <div class="text-[11px] text-stone-500 dark:text-olive-300 font-medium">Lương thực nhận / tháng</div>
        <div class="text-sm sm:text-base font-extrabold text-olive-900 dark:text-brass-300 money-sensitive mt-0.5">${escapeHtml(fmtVnd(netSalary))}</div>
      </div>
      <div class="p-3 rounded-xl bg-white dark:bg-olive-900/60 border border-stone-200 dark:border-olive-800">
        <div class="text-[11px] text-stone-500 dark:text-olive-300 font-medium">Tỷ lệ tích lũy mục tiêu</div>
        <div class="text-sm sm:text-base font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">${savePct}% <span class="text-[11px] font-normal text-stone-500 dark:text-olive-300 money-sensitive">(~${escapeHtml(fmtTr(netSalary * savePct / 100 / 1e6))}/th)</span></div>
      </div>
      <div class="p-3 rounded-xl bg-white dark:bg-olive-900/60 border border-stone-200 dark:border-olive-800">
        <div class="text-[11px] text-stone-500 dark:text-olive-300 font-medium">Tài sản ròng mới nhất</div>
        <div class="text-sm sm:text-base font-extrabold text-olive-900 dark:text-white money-sensitive mt-0.5">${latestNw ? escapeHtml(fmtTr(nwTr)) : 'Chưa ghi mốc'}</div>
      </div>
      <div class="p-3 rounded-xl bg-white dark:bg-olive-900/60 border border-stone-200 dark:border-olive-800">
        <div class="text-[11px] text-stone-500 dark:text-olive-300 font-medium">Tiến độ mục tiêu lớn</div>
        <div class="text-sm sm:text-base font-extrabold text-brass-700 dark:text-brass-300 mt-0.5">${goals.length ? (goalPct + '% (' + goals.length + ' mục tiêu)') : 'Chưa đặt mục tiêu'}</div>
      </div>
    </div>
  `;
}

function jumpToFieldTool(toolAnchorId) {
  if (typeof switchTab === 'function') switchTab('work');
  if (typeof switchWorkSubTab === 'function') switchWorkSubTab('field');
  setTimeout(() => {
    const el = document.getElementById(toolAnchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.classList.add('ring-2', 'ring-brass-500');
      setTimeout(() => el.classList.remove('ring-2', 'ring-brass-500'), 1400);
    }
  }, 80);
}

function speakCurrentFlashcard() {
  if (!('speechSynthesis' in window)) {
    if (typeof showToast === 'function') showToast('Trình duyệt chưa hỗ trợ đọc phát âm ngoại tuyến');
    return;
  }
  const pool = typeof getFilteredFlashcards === 'function' ? getFilteredFlashcards() : [];
  if (!pool.length) return;
  const rawIdx = (state && Number(state.fcIndex)) || 0;
  const idx = ((rawIdx % pool.length) + pool.length) % pool.length;
  const card = pool[idx];
  const text = (card && (card.term || card.en)) || document.getElementById('fcMainText')?.textContent || '';
  if (!text) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  } catch (e) {
    if (typeof showToast === 'function') showToast('Không thể phát âm trên thiết bị này');
  }
}

function saveCalcHistory(toolName, summaryText) {
  if (!state.calcHistory) state.calcHistory = [];
  const now = new Date();
  const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} · ${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}`;
  state.calcHistory.unshift({ id: Date.now(), tool: toolName, summary: summaryText, ts });
  if (state.calcHistory.length > 5) state.calcHistory = state.calcHistory.slice(0, 5);
  saveState();
  renderCalcHistory();
  if (typeof showToast === 'function') showToast(`Đã lưu kết quả ${toolName}`);
}

function renderCalcHistory() {
  const box = document.getElementById('calcHistoryList');
  if (!box) return;
  const list = Array.isArray(state.calcHistory) ? state.calcHistory : [];
  if (!list.length) {
    box.innerHTML = '<div class="text-xs text-stone-500 dark:text-olive-300 italic">Chưa có phép tính nào được lưu. Bấm "Lưu kết quả" ở IPC-2221B hoặc Cpk để lưu nhanh tối đa 5 mốc đối chiếu.</div>';
    return;
  }
  box.innerHTML = list.map(item => `
    <div class="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-olive-950/60 border border-stone-200 dark:border-olive-800 text-xs">
      <div class="min-w-0">
        <div class="font-bold text-olive-900 dark:text-brass-300">${escapeHtml(item.tool)} <span class="font-normal text-[11px] text-stone-400">(${escapeHtml(item.ts)})</span></div>
        <div class="text-stone-700 dark:text-olive-200 mt-0.5 break-words">${escapeHtml(item.summary)}</div>
      </div>
      <button type="button" data-del-calc="${item.id}" class="shrink-0 text-stone-400 hover:text-red-500 px-1 font-bold" aria-label="Xóa phép tính">×</button>
    </div>
  `).join('');
}

function renderSmdPackageAndEsd() {
  const smdEl = document.getElementById('smdPackageTable');
  if (smdEl && typeof SMD_PACKAGES !== 'undefined') {
    const q = (document.getElementById('smdPkgSearch')?.value || '').trim().toLowerCase();
    const rows = SMD_PACKAGES.filter(r => !q || (r.imp + ' ' + r.metric + ' ' + r.power + ' ' + r.note).toLowerCase().includes(q));
    smdEl.innerHTML = `
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-xs">
          <thead>
            <tr class="border-b border-stone-200 dark:border-olive-700 text-stone-500 dark:text-olive-300">
              <th class="py-1.5 pr-2">Imperial</th>
              <th class="py-1.5 pr-2">Metric</th>
              <th class="py-1.5 pr-2">Kích thước (mm)</th>
              <th class="py-1.5 pr-2">Công suất / Vmax</th>
              <th class="py-1.5">Lưu ý xưởng</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200 dark:divide-olive-800">
            ${rows.map(r => `
              <tr>
                <td class="py-1.5 pr-2 font-bold text-olive-900 dark:text-brass-300">${escapeHtml(r.imp)}</td>
                <td class="py-1.5 pr-2 font-mono">${escapeHtml(r.metric)}</td>
                <td class="py-1.5 pr-2 whitespace-nowrap">${escapeHtml(r.sizeMm)}</td>
                <td class="py-1.5 pr-2 whitespace-nowrap">${escapeHtml(r.power)} · ${escapeHtml(r.vmax)}</td>
                <td class="py-1.5 text-stone-600 dark:text-olive-200">${escapeHtml(r.note)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  const esdEl = document.getElementById('esdSpecGrid');
  if (esdEl && typeof ESD_CLEANROOM_SPECS !== 'undefined') {
    esdEl.innerHTML = ESD_CLEANROOM_SPECS.map(s => `
      <div class="p-3 rounded-xl bg-stone-50 dark:bg-olive-950/50 border border-stone-200 dark:border-olive-800 space-y-1">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-olive-900 dark:text-white">${escapeHtml(s.param)}</span>
          <span class="px-2 py-0.5 rounded-md bg-olive-100 dark:bg-olive-800 text-olive-900 dark:text-brass-300 font-bold whitespace-nowrap">${escapeHtml(s.spec)}</span>
        </div>
        <div class="text-[11px] text-brass-700 dark:text-brass-300 font-semibold">Chuẩn: ${escapeHtml(s.std)}</div>
        <div class="text-stone-600 dark:text-olive-200">${escapeHtml(s.action)}</div>
      </div>
    `).join('');
  }
}

function injectMicroCrossLinks() {
  const grid = document.getElementById('microLibraryGrid');
  if (!grid) return;
  const mapLinks = [
    { match: /reflow|hàn|smt|kem hàn/i, label: 'Mở Profile Reflow & Lỗi SMT', target: 'tool-reflow' },
    { match: /msl|ẩm|j-std-033/i, label: 'Mở Tra cứu MSL', target: 'tool-msl' },
    { match: /ipc-2221|cách điện|pcb|đường mạch/i, label: 'Mở Máy tính IPC-2221B', target: 'tool-ipc' },
    { match: /cpk|spc|dpmo|fpy|chất lượng|kcs/i, label: 'Mở Máy tính Cpk / FPY', target: 'tool-cpk' },
    { match: /rf|dbm|sóng|quang/i, label: 'Mở Quy đổi RF dBm', target: 'tool-rf' },
    { match: /esd|tĩnh điện|phòng sạch/i, label: 'Mở Chuẩn ESD S20.20', target: 'tool-esd' }
  ];
  grid.querySelectorAll('details[data-micro-detail]').forEach(det => {
    if (det.querySelector('.v13-cross-link')) return;
    const txt = det.textContent || '';
    const hit = mapLinks.find(m => m.match.test(txt));
    if (!hit) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'v13-cross-link mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brass-500/15 hover:bg-brass-500/25 border border-brass-500/40 text-olive-900 dark:text-brass-300 text-[11px] font-bold transition-colors';
    btn.setAttribute('data-tool-target', hit.target);
    btn.textContent = '↗ ' + hit.label;
    btn.addEventListener('click', () => jumpToFieldTool(hit.target));
    det.appendChild(btn);
  });
}

function showSwUpdateBanner() {
  const banner = document.getElementById('swUpdateBanner');
  if (banner) {
    banner.hidden = false;
    banner.classList.remove('hidden');
  }
}

function renderModulesV13All() {
  renderV11All();
  renderV12All();
  renderV123All();
  syncDynamicProfileCopy();
  renderUnifiedFinanceSummary();
  renderCalcHistory();
  renderSmdPackageAndEsd();
  injectMicroCrossLinks();
}

function initModulesV13Events() {
  initV11Events();
  initV12Events();
  initV123Events();
  initScrollTopButton();

  // Overview 1-tap workshop shortcuts
  document.querySelectorAll('[data-jump-tool]').forEach(btn => {
    btn.addEventListener('click', () => jumpToFieldTool(btn.dataset.jumpTool));
  });

  // Finance unified segmented control
  document.querySelectorAll('[data-finance-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.financeMode;
      if (mode === 'saving' || mode === 'invest') {
        state.lastFinanceTab = mode;
        if (typeof switchTab === 'function') switchTab(mode);
      }
    });
  });

  // Flashcard offline pronunciation
  document.getElementById('fcSpeakBtn')?.addEventListener('click', e => {
    e.stopPropagation();
    speakCurrentFlashcard();
  });

  // Save IPC & Cpk results to history
  document.getElementById('saveIpcHistBtn')?.addEventListener('click', () => {
    const v = document.getElementById('ipcVoltInput')?.value || '';
    const res = document.getElementById('ipcClearanceResult')?.textContent?.replace(/\s+/g, ' ').trim() || '';
    if (res) saveCalcHistory('IPC-2221B (' + v + 'V)', res.slice(0, 140));
  });
  document.getElementById('saveCpkHistBtn')?.addEventListener('click', () => {
    const res = document.getElementById('cpkResult')?.textContent?.replace(/\s+/g, ' ').trim() || '';
    if (res) saveCalcHistory('Cpk / FPY', res.slice(0, 140));
  });
  document.getElementById('calcHistoryList')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-del-calc]');
    if (!btn) return;
    const id = Number(btn.dataset.delCalc);
    state.calcHistory = (state.calcHistory || []).filter(x => x.id !== id);
    saveState();
    renderCalcHistory();
  });

  // SMD package search
  document.getElementById('smdPkgSearch')?.addEventListener('input', renderSmdPackageAndEsd);


  // v13.5: Encrypted Backup Modal buttons (AES-256-GCM)
  document.getElementById('backupExportPlainBtn')?.addEventListener('click', async () => {
    if (typeof closeModal === 'function') closeModal('backupModal');
    if (typeof downloadBackupPayload === 'function') await downloadBackupPayload(state, false);
  });
  document.getElementById('backupExportEncBtn')?.addEventListener('click', async () => {
    const pass = document.getElementById('backupExportPass')?.value || '';
    const errEl = document.getElementById('backupExportErr');
    try {
      if (!window.Z181CryptoBackup || !window.Z181CryptoBackup.hasCryptoSupport()) {
        throw new Error('Mã hóa AES-256 cần mở ứng dụng qua HTTPS hoặc localhost.');
      }
      const env = await window.Z181CryptoBackup.encryptBackupObject(state, pass);
      if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
      const passEl = document.getElementById('backupExportPass');
      if (passEl) { passEl.value = ''; passEl.dispatchEvent(new Event('input')); }
      if (typeof closeModal === 'function') closeModal('backupModal');
      if (typeof downloadBackupPayload === 'function') await downloadBackupPayload(env, true);
    } catch (err) {
      if (errEl) { errEl.textContent = err.message || 'Lỗi mã hóa tệp sao lưu'; errEl.classList.remove('hidden'); }
    }
  });
  document.getElementById('backupDecryptConfirmBtn')?.addEventListener('click', async () => {
    const pass = document.getElementById('backupDecryptPass')?.value || '';
    const errEl = document.getElementById('backupDecryptErr');
    try {
      if (!_pendingEncryptedEnvelope) throw new Error('Không tìm thấy tệp sao lưu cần giải mã.');
      const decoded = await window.Z181CryptoBackup.decryptBackupObject(_pendingEncryptedEnvelope, pass);
      _pendingEncryptedEnvelope = null;
      if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
      const dPassEl = document.getElementById('backupDecryptPass');
      if (dPassEl) dPassEl.value = '';
      if (typeof closeModal === 'function') closeModal('backupModal');
      if (typeof applyRestoredState === 'function') applyRestoredState(decoded);
    } catch (err) {
      if (errEl) { errEl.textContent = err.message || 'Mật khẩu không đúng'; errEl.classList.remove('hidden'); }
    }
  });

  // SW 1-tap update banner
  document.getElementById('swUpdateReloadBtn')?.addEventListener('click', () => {
    if (typeof saveStateImmediate === 'function') saveStateImmediate();
    if (window.__z181WaitingSw) {
      try { window.__z181WaitingSw.postMessage('SKIP_WAITING'); return; } catch (e) {}
    }
    window.location.reload();
  });
  document.getElementById('swUpdateDismissBtn')?.addEventListener('click', () => {
    const b = document.getElementById('swUpdateBanner');
    if (b) { b.hidden = true; b.classList.add('hidden'); }
  });
}

// Re-inject cross-links after micro-library filter/quiz updates
const _origRenderMicroV12 = window.renderMicroLibraryV11;
window.renderMicroLibraryV11 = function () {
  if (typeof _origRenderMicroV12 === 'function') _origRenderMicroV12();
  injectMicroCrossLinks();
};
