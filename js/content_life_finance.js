// La Bàn Sĩ Quan Trẻ — Z181 (v12) · Deep Life, Health, Policy, Behavioral Finance & Life-Stage Content
// ==================== TARGETED 8-WEEK FITNESS TRAINING PLANS ====================
const FITNESS_PLANS = {
  run100: {
    name: 'Chạy 100m (Tốc độ bứt phá)',
    goal: 'Hạ thành tích xuống ≤ 13,6s (Giỏi)',
    schedule: '2 buổi/tuần (Thứ 3 & Thứ 6, sau 16:30)',
    weeks: [
      'Tuần 1–2: Khởi động kỹ khớp cổ chân/đùi sau; 6×40m chạy tăng tốc (nghỉ 90s) + 3 hiệp squat bật nhảy.',
      'Tuần 3–5: 6×60m xuất phát thấp/cao tối đa tốc độ (nghỉ 2 phút) + bài tập nâng cao đùi nhanh 3×20m.',
      'Tuần 6–8: 4×100m tốc độ thi đấu (nghỉ 3–4 phút) + chạy biến tốc 150m giữ form không gồng vai.'
    ]
  },
  run3000: {
    name: 'Chạy 3.000m (Sức bền tim mạch)',
    goal: 'Hạ thành tích xuống ≤ 13p30s (Pace 4:30/km — Giỏi)',
    schedule: '3 buổi/tuần (Thứ 2, Thứ 4, Thứ 7)',
    weeks: [
      'Tuần 1–3: 2 buổi chạy nền chậm 4–5 km (Zone 2, nói chuyện được) + 1 buổi chạy biến tốc 6×400m (nghỉ đi bộ 200m).',
      'Tuần 4–6: 1 buổi chạy Tempo 2,5 km giữ pace mục tiêu + 1 buổi 4×800m nhanh hơn pace thi đấu 5–10s + 1 buổi chạy dài 6 km.',
      'Tuần 7–8: Chạy thử 3.000m chia đều nhịp (Negative split: 1km đầu kiểm soát, 1km cuối bung sức), giảm tải 3 ngày trước kiểm tra.'
    ]
  },
  pullups: {
    name: 'Xà đơn (Sức mạnh thân trên)',
    goal: 'Tăng số lần lên ≥ 15 cái chuẩn kỹ thuật (Giỏi)',
    schedule: '3 buổi/tuần (cách ngày để cơ lưng–tay phục hồi)',
    weeks: [
      'Tuần 1–3 (Xây nền): 5 hiệp × (70% sức tối đa, nghỉ 2 phút) + 3 hiệp hạ người chậm (Negative pull-up 5 giây/lần) + treo xà 45s tăng lực nắm.',
      'Tuần 4–6 (Tăng khối lượng): Áp dụng phương pháp Ladder (1–2–3–4–5–4–3–2–1 cái, nghỉ ngắn 30–45s) kết hợp chống đẩy và plank 60s.',
      'Tuần 7–8 (Bứt phá): 3 hiệp kéo tối đa chuẩn cằm qua xà, không đánh lăng chân; nghỉ 48h trước ngày kiểm tra.'
    ]
  },
  swim100: {
    name: 'Bơi 100m (Kỹ thuật & Hô hấp)',
    goal: 'Hạ thành tích xuống ≤ 120s / 2 phút (Giỏi)',
    schedule: '2–3 buổi/tuần (cuối giờ chiều hoặc cuối tuần)',
    weeks: [
      'Tuần 1–3: Sửa kỹ thuật thở đều (thở ra dưới nước, hít nhanh khi nghiêng đầu) — 8×25m tập trung lướt nước dài sải tay.',
      'Tuần 4–6: 6×50m bơi đều tốc độ (nghỉ 45s) + tập đạp chân ếch/sải chắc để không bị chìm hông ở 50m cuối.',
      'Tuần 7–8: 3×100m bấm giờ liên tục, luyện kỹ thuật đạp tường quay đầu dứt khoát giúp tiết kiệm 3–5 giây.'
    ]
  }
};

// ==================== BHYT REFERRAL & ELDER SCREENING GUIDE ====================
const BHYT_REFERRAL_GUIDE = {
  referralSteps: [
    'Bước 1 — Đúng tuyến ban đầu: Khám tại cơ sở đăng ký KCB ban đầu ghi trên thẻ BHYT/VssID (Bệnh viện Quân y 354, Viện Y học Phòng không, hoặc BV tuyến quận/huyện).',
    'Bước 2 — Xin giấy chuyển tuyến hợp lệ: Nếu vượt khả năng điều trị hoặc cần chuyên khoa sâu, bác sĩ cấp Giấy chuyển tuyến lên Bệnh viện Trung ương Quân đội 108 hoặc Bệnh viện Quân y 103 để hưởng mức quyền lợi BHYT cao nhất.',
    'Bước 3 — Trường hợp cấp cứu & bệnh mạn tính: Cấp cứu được tiếp nhận tại mọi bệnh viện mà vẫn hưởng đúng tuyến. Với bệnh mạn tính/hiểm nghèo trong danh mục quy định, giấy chuyển tuyến có giá trị sử dụng trong cả năm dương lịch.'
  ],
  screen55: [
    '6 tháng/lần: Huyết áp, đường huyết lúc đói & HbA1c, bộ mỡ máu (Cholesterol, Triglyceride, LDL/HDL), chức năng gan–thận (AST, ALT, Creatinine).',
    '1 năm/lần: Điện tâm đồ (ECG), siêu âm ổ bụng tổng quát, siêu âm tuyến giáp, đo mật độ loãng xương và khám mắt (đục thủy tinh thể/tăng nhãn áp).'
  ],
  screen65: [
    'Đầy đủ danh mục tuổi 55+ kèm theo dõi sát nguy cơ đột quỵ (siêu âm Doppler động mạch cảnh, siêu âm tim).',
    'Tầm soát ung thư phổ biến theo khuyến nghị bác sĩ (nội soi dạ dày–đại tràng định kỳ, PSA cho bố, nhũ ảnh/tuyến giáp cho mẹ) và tiêm phòng cúm mùa hằng năm.'
  ]
};

// ==================== PREMARITAL AGREEMENTS WITH SCRIPTS ====================
const PREMARITAL_ITEMS = [
  {
    id: 'pm1',
    text: 'Minh bạch 100% thu nhập thực nhận, tiền tiết kiệm và các khoản nợ hiện có (nếu có) trước khi cưới.',
    script: 'Gợi ý mở lời: "Anh muốn hai đứa mình cùng mở sổ tài chính chung để biết rõ điểm xuất phát của nhau — lương, tiền tiết kiệm hay khoản vay (nếu có) — để lên kế hoạch mua nhà đỡ áp lực."'
  },
  {
    id: 'pm2',
    text: 'Thống nhất ngân sách đám cưới trong khả năng tự có, tuyệt đối không vay nợ tiêu dùng để tổ chức cưới.',
    script: 'Gợi ý mở lời: "Đám cưới là ngày vui, mình chốt ngân sách gọn trong khoản tự có [X triệu] để sau cưới không phải trả nợ tiêu dùng, dành sức lo cho tổ ấm và em bé."'
  },
  {
    id: 'pm3',
    text: 'Chốt mô hình quản lý tiền sau cưới (vd: góp 70% vào quỹ chung gia đình, giữ 30% tự chủ cá nhân có giới hạn).',
    script: 'Gợi ý mở lời: "Mình thử mô hình 3 tài khoản nhé: Quỹ chi tiêu chung, Quỹ tích lũy mua nhà/đầu tư chung, và mỗi người vẫn giữ một khoản nhỏ tự chủ để biếu tặng hoặc mua đồ cá nhân thoải mái."'
  },
  {
    id: 'pm4',
    text: 'Thống nhất nguyên tắc hỗ trợ tài chính hai bên nội – ngoại rõ ràng, công bằng và trong hạn mức ngân sách.',
    script: 'Gợi ý mở lời: "Cả hai bên bố mẹ đều rất quan trọng, mình trích sẵn một hạn mức cố định mỗi tháng/dịp lễ cho nội ngoại và thống nhất báo nhau trước nếu có khoản hỗ trợ lớn đột xuất."'
  },
  {
    id: 'pm5',
    text: 'Cùng lập lộ trình 3–5 năm về quỹ dự phòng sinh con và mua nhà (ưu tiên chính sách NOXH LLVT).',
    script: 'Gợi ý mở lời: "Anh đã tính thử bài toán NOXH Lực lượng vũ trang và quỹ sinh con trên ứng dụng, cuối tuần mình cùng ngồi chọn phương án phù hợp nhất với hai đứa nhé."'
  }
];

const BURNOUT_ITEMS = [
  { id: 'bo1', text: 'Thường xuyên ngủ dưới 6 tiếng hoặc tỉnh dậy vẫn thấy mệt mỏi, uể oải khi đến giờ làm 7:30.' },
  { id: 'bo2', text: 'Dễ cáu gắt bất thường với đồng đội, thợ xưởng hoặc người thân vì những lỗi nhỏ.' },
  { id: 'bo3', text: 'Mất hứng thú với cả việc rèn thể lực lẫn 2 giờ tự học buổi tối trong hơn 1 tuần liên tiếp.' },
  { id: 'bo4', text: 'Mỏi mắt, đau cổ vai gáy kéo dài hoặc hay quên đầu việc dù đã ghi chú.' },
  { id: 'bo5', text: 'Cảm thấy kẹt giữa áp lực tiến độ sản xuất ban ngày và bài vở/kỳ vọng cá nhân buổi tối.' }
];

// ==================== 7-DAY BURNOUT RECOVERY PROTOCOL (v12 — AUTO-SHOWN WHEN SCORE >= 3/5) ====================
const BURNOUT_RECOVERY_7DAY = [
  { day: 'Ngày 1–2 (Cắt tải khẩn cấp)', action: 'Tạm dừng toàn bộ 2 giờ tự học buổi tối trong 48 giờ; ngủ bắt buộc trước 22:30; tắt thông báo mạng xã hội sau 20:30.' },
  { day: 'Ngày 3–4 (Phục hồi thể chất)', action: 'Chuyển sang vận động nhẹ (đi bộ nhanh 30 phút hoặc bơi thả lỏng, không ép thành tích); giãn cổ–vai–gáy 10 phút trước khi ngủ.' },
  { day: 'Ngày 5 (Sắp xếp lại danh mục việc)', action: 'Liệt kê mọi đầu việc đang ôm: chọn đúng 2 việc quan trọng nhất giữ lại, bàn giao hoặc lùi hạn các việc phụ (tránh bẫy ôm đồm).' },
  { day: 'Ngày 6–7 (Tái nạp cảm xúc)', action: 'Dành trọn 1 buổi cuối tuần cho gia đình/bạn thân ngoài môi trường công việc; lập lại nhịp tự học nhẹ 30 phút/ngày từ tuần kế tiếp.' }
];

// ==================== 4 DEEP LIFE-STAGE PLAYBOOKS (v12 — ADDED TO LIFE_PLAYBOOKS) ====================
const LIFE_PLAYBOOKS_EXTRA = [
  {
    id: 'lp5', category: 'relation', badge: 'Gia đình con nhỏ (0–3 tuổi)',
    title: 'Vượt qua "vùng áp lực kép" khi vợ sinh con đầu lòng',
    summary: 'Giai đoạn con dưới 3 tuổi là lúc sĩ quan trẻ dễ kiệt sức nhất vì đồng thời chịu áp lực sản xuất Z181, thiếu ngủ ban đêm và chi phí tăng đột biến.',
    actions: [
      'Thống nhất ca trực đêm với vợ rõ ràng (ví dụ: mình nhận phần việc cố định 21:00–23:30 và pha sữa/vệ sinh đồ dùng để vợ được ngủ sâu 1 mạch).',
      'Tạm giảm mục tiêu tự học buổi tối xuống chế độ "Duy trì tối thiểu" (20 phút flashcard/đọc nhanh) thay vì bỏ hẳn hoặc tự dằn vặt.',
      'Chủ động kích hoạt Quỹ dự phòng sinh con và làm thẻ BHYT thân nhân cho bé ngay trong tháng đầu tiên.'
    ]
  },
  {
    id: 'lp6', category: 'time', badge: 'Bản lĩnh & Quan hệ đơn vị',
    title: 'Xây dựng uy tín với Cấp trên & Đồng đội không xu nịnh',
    summary: 'Trong môi trường quân đội, sự tin cậy lâu dài đến từ tính nhất quán: báo cáo trung thực, giữ lời hứa tiến độ và không đùn đẩy trách nhiệm.',
    actions: [
      'Áp dụng quy tắc "Báo xấu trước, kèm giải pháp": Khi có sự cố kỹ thuật, báo cáo sớm hơn người khác phát hiện kèm 2 phương án xử lý.',
      'Giữ ranh giới văn minh trong giao lưu: nhiệt tình, chân thành nhưng không uống rượu bia quá ngưỡng ảnh hưởng kỷ luật và an toàn giao thông.',
      'Tránh tham gia bàn tán nội bộ sau lưng; mọi góp ý chuyên môn đều nêu thẳng thắn, có số liệu và trên tinh thần xây dựng.'
    ]
  },
  {
    id: 'lp7', category: 'health', badge: 'Sức khỏe nghề nghiệp Z181',
    title: 'Bảo vệ thị lực, cột sống & hệ hô hấp kỹ sư điện tử – quang học',
    summary: 'Đặc thù soi kính hiển vi SMT/quang học, tiếp xúc khói thiếc hàn và dung môi IPA/Acetone cần phòng ngừa bệnh nghề nghiệp ngay từ tuổi 25.',
    actions: [
      'Bắt buộc bật máy hút khói thiếc (Fume Extractor) khi hàn sửa tay và đeo găng tay Nitrile khi rửa bo bằng dung môi/phủ Conformal Coating.',
      'Áp dụng quy tắc 20-20-20 khi soi kính hiển vi/vẽ PCB (mỗi 20 phút nhìn xa 6 m trong 20 giây) và khám mắt định kỳ 6 tháng/lần.',
      'Duy trì nhóm bài tập kéo lưng – xà đơn – bơi lội tối thiểu 2 buổi/tuần để chống thoái hóa đốt sống cổ do cúi thao tác.'
    ]
  },
  {
    id: 'lp8', category: 'time', badge: 'Độc thân tích lũy (25–27 tuổi)',
    title: 'Tận dụng "3 Năm Vàng" độc thân để tạo bước nhảy tài sản & học vị',
    summary: 'Khi chưa vướng bận gia đình nhỏ, chi phí cố định thấp nhất cuộc đời là thời điểm vàng để hoàn thành Thạc sĩ, ngoại ngữ và tích lũy 300–500 triệu vốn đầu tiên.',
    actions: [
      'Khóa cứng tỷ lệ tiết kiệm/DCA ≥ 35–45% thu nhập ngay ngày nhận lương trước khi nâng cấp lối sống (tránh bẫy mua xe/đồ công nghệ trả góp).',
      'Hoàn tất chứng chỉ tiếng Anh B2/IELTS và học phần Cao học ngay trong giai đoạn 25–28 tuổi trước khi áp lực gia đình tăng cao.',
      'Xây dựng 1 hồ sơ thành tích cá nhân (Sáng kiến Sao Mai, bài báo IMRaD, chứng chỉ chuyên môn) làm bệ phóng quy hoạch cán bộ.'
    ]
  }
];

const BHYT_STEPS = [
  { id: 'bh1', text: 'Thu thập CCCD/Giấy khai sinh của thân nhân đủ điều kiện (bố mẹ đẻ, bố mẹ vợ/chồng, vợ/chồng, con dưới 18 tuổi chưa có BHYT bắt buộc khác).' },
  { id: 'bh2', text: 'Kê khai Tờ khai tham gia BHYT (mẫu TK1-TS) nộp qua Ban Chính trị / Cơ quan Quân lực Nhà máy Z181.' },
  { id: 'bh3', text: 'Kiểm tra đăng ký nơi KCB ban đầu thuận tiện cho gia đình (bệnh viện quân y 108/354 hoặc tuyến quận/huyện gần nhà).' },
  { id: 'bh4', text: 'Cài đặt ứng dụng VssID cho người thân và tích hợp thẻ BHYT vào VNeID để đi khám không cần thẻ giấy.' }
];

// Updated for Luật Nhà ở 2023 & Nghị định 100/2024/NĐ-CP + LLVT policy
const NOXH_STEPS = [
  { id: 'nx1', text: 'Kiểm tra điều kiện nhà ở (Luật Nhà ở 2023 & NĐ 100/2024): chưa có nhà ở thuộc sở hữu tại Hà Nội hoặc diện tích bình quân dưới 15 m² sàn/người.' },
  { id: 'nx2', text: 'Đối chiếu điều kiện thu nhập LLVT (NĐ 100/2024/NĐ-CP): tổng thu nhập từ lương & phụ cấp không vượt quá tổng thu nhập của sĩ quan cấp bậc Đại tá (độc thân) hoặc khung quy định cặp vợ chồng theo hướng dẫn của BQP.' },
  { id: 'nx3', text: 'Xin Giấy xác nhận đối tượng sĩ quan tại ngũ và xác nhận thu nhập/thực trạng nhà ở có đóng dấu của Chỉ huy Nhà máy Z181.' },
  { id: 'nx4', text: 'Chuẩn bị bảng sao kê lương 12 tháng liền kề & CCCD/giấy xác nhận tình trạng hôn nhân (hoặc giấy đăng ký kết hôn).' },
  { id: 'nx5', text: 'Theo dõi thông báo mở bán dự án NOXH Bộ Quốc phòng / LLVT tại Hà Nội để nộp hồ sơ đúng đợt xét duyệt ưu tiên.' },
  { id: 'nx6', text: 'Đối chiếu gói vay ưu đãi NHCSXH (lãi suất ổn định dài hạn) và giữ vốn tự có tối thiểu 25–30% + quỹ dự phòng 6 tháng riêng.' }
];

const ELDER_CARE_STEPS = [
  { id: 'el1', text: 'Rà soát hạn thẻ BHYT thân nhân quân nhân (100% ngân sách theo TT 98/2025/TT-BQP, thời hạn tới 60 tháng) cho cả bố mẹ đẻ và bố mẹ vợ/chồng.' },
  { id: 'el2', text: 'Đặt lịch khám sức khỏe tổng quát & tầm soát bệnh mạn tính (tim mạch, tiểu đường, huyết áp) cho bố mẹ 6 tháng/lần.' },
  { id: 'el3', text: 'Tách riêng 1 khoản dự phòng y tế gia đình (tối thiểu 20–30 triệu gửi tiết kiệm thanh khoản nhanh) phòng tình huống đột xuất.' },
  { id: 'el4', text: 'Lưu ảnh đơn thuốc, kết quả xét nghiệm và lịch sử dị ứng thuốc của bố mẹ trên điện thoại/VssID để mang theo khi khám.' },
  { id: 'el5', text: 'Trang bị máy đo huyết áp điện tử tại nhà và duy trì thói quen gọi hỏi thăm sức khỏe bố mẹ đều đặn mỗi tuần.' }
];

// ==================== BEHAVIORAL FINANCE: DCA & ANTI-FOMO (MOVED FROM ml5 TO TAB-INVEST v12) ====================
const DCA_DISCIPLINE_GUIDE = {
  title: 'Kỷ Luật DCA & Chống Hiệu Ứng FOMO Tuổi 25–30',
  summary: 'Hệ thống hóa đầu tư thụ động để giữ vững tâm lý, tập trung toàn lực cho sự nghiệp kỹ thuật tại Z181.',
  core: '90% nhà đầu tư cá nhân thua lỗ không phải vì chọn sai hoàn toàn tài sản, mà vì mua đuổi khi thị trường hưng phấn (FOMO) và bán tháo vì sợ hãi khi giảm sâu. Với sĩ quan kỹ thuật làm việc giờ hành chính chặt chẽ, chiến lược Trung bình giá định kỳ (DCA) vào ETF/Quỹ mở và Vàng nhẫn 9999 giúp loại bỏ hoàn toàn quyết định cảm tính.',
  formula: 'Quy tắc tự động 24h: Ngay trong ngày nhận lương, chuyển tự động 30–35% vào tài khoản tích lũy/DCA trước khi chi tiêu. Giữ quỹ dự phòng 6 tháng chi phí thiết yếu ở sổ tiết kiệm riêng để không bao giờ phải bán lỗ tài sản khi có việc đột xuất.',
  example: 'Nếu trích đều 6 triệu đ/tháng mua ETF VN30/Quỹ mở suốt 10 năm với lợi suất ròng 9,2%/năm (đã trừ phí), tổng vốn gốc 720 triệu đ có thể tăng lên khoảng 1,18 tỷ đ — hoàn toàn không cần xem bảng điện trong giờ làm việc.',
  checklist: [
    'Cài lệnh chuyển khoản tự động vào ngày nhận lương hằng tháng.',
    'Xóa các nhóm hô hào lướt sóng ngắn hạn, chỉ xem danh mục đúng 1 lần/tháng vào cuối tuần.',
    'Tái cân bằng danh mục định kỳ 6 tháng/lần khi bất kỳ kênh nào lệch quá ±5% và ghi lại lý do vào Nhật ký Quyết định Đầu tư.'
  ]
};

// ==================== PHASE 4: BEAR MARKET PLAYBOOK & VN INVEST FEES ====================
const BEAR_MARKET_PLAYBOOK = [
  { drop: '-10% (Điều chỉnh bình thường)', action: 'Giữ nguyên lịch DCA hằng tháng. Tuyệt đối không bán tháo vì nhịp điều chỉnh 10% xảy ra gần như mỗi năm.', mood: 'Bình tĩnh — không cần làm gì thêm.' },
  { drop: '-20% (Thị trường gấu / Bear Market)', action: 'Tiếp tục DCA đều + xem xét tái cân bằng (chuyển 20–30% phần tiền gửi cơ hội sang ETF/Quỹ mở đang chiết khấu).', mood: 'Kỷ luật — tắt các diễn đàn bi quan, chỉ nhìn vào chu kỳ 5–10 năm.' },
  { drop: '-30% (Hoảng loạn diện rộng)', action: 'Giải ngân thêm 30–40% lớp đệm tiền gửi cơ hội vào ETF VN30/Quỹ cổ phiếu uy tín theo từng đợt cách nhau 1 tháng.', mood: 'Bản lĩnh — đây là giai đoạn tạo ra biên lợi nhuận lớn nhất cho tuổi 25–35.' },
  { drop: '-40% trở lên (Khủng hoảng hiếm gặp)', action: 'Chỉ giữ nguyên quỹ dự phòng 6 tháng bất khả xâm phạm; toàn bộ dòng tiền thặng dư hằng tháng ưu tiên gom tài sản chất lượng.', mood: 'Kiên định tuyệt đối — không bao giờ dùng vay nợ hay margin.' }
];

const VN_INVEST_FEES = [
  { channel: 'ETF nội (VN30 / Diamond)', buySellFee: 'Phí GD ~0,15%/lượt + Thuế bán 0,1%', holdFee: 'Phí quản lý ~0,6%–0,8%/năm (trừ sẵn vào NAV)', note: 'Chi phí thấp nhất, thanh khoản T+2, rất hợp DCA dài hạn.' },
  { channel: 'Chứng chỉ quỹ mở cổ phiếu', buySellFee: 'Phí mua 0–0,5% · Phí bán 0% (nắm >12–24 tháng) + Thuế bán 0,1%', holdFee: 'Phí quản lý ~1,5%–2,0%/năm (trừ sẵn vào NAV)', note: 'Phù hợp người hoàn toàn không muốn tự đặt lệnh sàn.' },
  { channel: 'Cổ phiếu Blue-chip cổ tức', buySellFee: 'Phí GD ~0,15%/lượt + Thuế bán 0,1% + Thuế cổ tức tiền mặt 5%', holdFee: 'Phí lưu ký rất nhỏ (~0,27 đ/cp/tháng)', note: 'Cần tự đọc báo cáo tài chính định kỳ hằng quý.' },
  { channel: 'Vàng nhẫn 9999 tích sản', buySellFee: 'Chênh lệch mua–bán (Spread) thường 1,5%–3,0%', holdFee: '0%/năm (tự bảo quản an toàn)', note: 'Chỉ nên nắm giữ ≥ 2–3 năm để vượt qua biên độ chênh mua–bán.' },
  { channel: 'Tiền gửi tiết kiệm ngân hàng', buySellFee: '0% phí, miễn thuế TNCN với tiền lãi tiết kiệm', holdFee: '0%/năm', note: 'Mất sức mua nhẹ nếu lạm phát tăng, dùng cho Quỹ dự phòng & vốn mua nhà ngắn hạn.' }
];
