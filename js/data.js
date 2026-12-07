// La Bàn Sĩ Quan Trẻ — Z181 (v11) · Core State, Config & Primary Datasets
// ==================== STATE & CONSTANTS ====================
    const STORAGE_KEY = 'z181_officer_compass_v12';
    const BASE_SALARY_UNIT_DEFAULT = 2530000; // Nghị định 161/2026/NĐ-CP từ 01/07/2026
    const PIT_SELF_DEFAULT = 15500000;        // Nghị quyết 110/2025/UBTVQH15 từ 01/01/2026
    const PIT_DEP_DEFAULT = 6200000;          // Nghị quyết 110/2025/UBTVQH15 từ 01/01/2026

    const RANK_META = {
      'Thiếu úy': { coeff: 4.20, stars: '★', nextRank: 'Trung úy', nextYears: 2 },
      'Trung úy': { coeff: 4.60, stars: '★★', nextRank: 'Thượng úy', nextYears: 3 },
      'Thượng úy': { coeff: 5.00, stars: '★★★', nextRank: 'Đại úy', nextYears: 3 },
      'Đại úy': { coeff: 5.40, stars: '★★★★', nextRank: 'Thiếu tá', nextYears: 4 },
      'Thiếu tá': { coeff: 6.00, stars: '★ (1 gạch lớn)', nextRank: 'Trung tá', nextYears: 4 },
      'Trung tá': { coeff: 6.60, stars: '★★ (1 gạch lớn)', nextRank: 'Thượng tá', nextYears: 4 },
      'Thượng tá': { coeff: 7.30, stars: '★★★ (1 gạch lớn)', nextRank: 'Đại tá', nextYears: 4 },
      'Đại tá': { coeff: 8.00, stars: '★★★★ (1 gạch lớn)', nextRank: null, nextYears: 0 }
    };

    const DEFAULT_STATE = {
      activeTab: 'overview',
      workSubTab: 'skills',
      savingSubTab: 'salary',
      darkMode: false,
      privacyMode: false,
      lastHabitDate: '',
      selectedExpenseMonth: '',
      fcSrs: {},
      fitnessLogs: [],
      bhytChecks: {},
      noxhChecks: {},
      microRead: {},
      microFilter: 'all',
      defenseFilter: 'all',
      innoRubric: { novelty: 15, feasibility: 16, reliability: 16, roi: 14, presentation: 15 },
      kcsChecks: {},
      gradChecks: {},
      elderChecks: {},
      rbShockDelta: 3,
      lifeStage: 'prep',
      policy: { baseSalaryUnit: BASE_SALARY_UNIT_DEFAULT, bhxhRate: 8, pitSelf: PIT_SELF_DEFAULT, pitDep: PIT_DEP_DEFAULT, pitMode: '7tier' },
      microQuizAns: {},
      scenarioMode: 'all',
      investJournal: [],
      tplDrafts: {},
      dualIncome: { spouseInc: 12, sharedExp: 14, savePct: 35 },
      familyPlan: { weddingTr: 150, babyTr: 100, savedTr: 40, months: 24 },
      deposits: [],
      dcaLogs: [],
      evidences: [
        { id: 'ev1', year: 2025, type: 'Đánh giá Đảng viên', title: 'Đảng viên hoàn thành tốt nhiệm vụ năm 2025', ref: 'Chi bộ Phân xưởng' }
      ],
      habits: [
        { id: 'h1', title: 'Rèn thể lực 30–45 phút (chạy bộ, xà đơn, chống đẩy)', tag: 'Thể lực', done: false },
        { id: 'h2', title: 'Đọc 30 phút tài liệu kỹ thuật (điện tử, quang học, SMT) hoặc tiếng Anh chuyên ngành', tag: 'Chuyên môn', done: false },
        { id: 'h3', title: 'Ghi chép sổ tay công việc & lập 3 việc ưu tiên cho ngày hôm sau', tag: 'Công việc', done: false },
        { id: 'h4', title: 'Ghi lại toàn bộ chi tiêu phát sinh trong ngày (dưới 2 phút)', tag: 'Tài chính', done: false },
        { id: 'h5', title: 'Gọi điện/trò chuyện chất lượng với gia đình, người thân (không lướt điện thoại)', tag: 'Gia đình', done: false },
        { id: 'h6', title: 'Ngủ trước 23:00 để giữ tinh thần tỉnh táo giờ hành chính 7:30 tại Z181', tag: 'Kỷ luật', done: false }
      ],
      habitHistory: {},
      lifeFilter: 'all',
      lifeChecks: {},
      radarScores: { physical: 7, discipline: 8, communication: 7, tech: 8, finance: 6 },
      workScenarioAnswers: {},
      innovations: [
        { id: 'in1', title: 'Chuẩn hóa checklist kiểm lỗi hàn dán SMT đầu ca', area: 'SMT / Mạch in', impact: 'Giảm 15% lỗi hở chân linh kiện', status: 'Thử nghiệm', date: '2026-03' }
      ],
      activeTemplate: 'bluf',
      fcIndex: 0,
      fcFlipped: false,
      fcKnown: {},
      fcCatFilter: 'all',
      fcOnlyUnknown: false,
      customFlashcards: [],
      rentBuy: { price: 1200, down: 350, rate: 6.5, years: 15, rent: 4.5, oppRate: 8 },
      holdings: { cash: 45, gold: 25, etf: 40, stock: 10 },
      netWorthHistory: [
        { label: 'Q1/2026', assets: 85, debt: 0 },
        { label: 'Q2/2026', assets: 102, debt: 0 },
        { label: 'Q3/2026', assets: 118, debt: 0 },
        { label: 'Q4/2026', assets: 135, debt: 0 }
      ],
      profile: { name: '', dept: 'Nhà máy Z181 — TC CNQP', role: 'Sĩ quan kỹ thuật', rank: 'Thượng úy', birthYear: 2000, promoMonth: '2025-06' },
      weeklyReviews: [],
      activeQuarter: 'q1',
      quarterChecks: {},
      activeTrack: 'tech',
      learningChecks: {},
      premaritalChecks: {},
      burnoutChecks: {},
      roiCalc: { cost: 15, hours: 12, hourlyRate: 150, scrap: 2.5, batches: 12 },
      lumpSum: { amountTr: 25, mode: 'strict' },
      earlyPromotion: false,
      careerChecklist: { c1: true, c2: true, c3: false, c4: false, c5: false, c6: false, c7: false, c8: false },
      budget: {
        rankCoeff: 5.00,
        baseSalary: 12650000,
        serviceYears: 5,
        positionAllowance: 0,
        allowances: 2000000,
        bonus: 2000000,
        deductBhxh: true,
        deductPit: false,
        dependents: 0,
        preset: 'accelerate',
        currentEmergency: 30000000
      },
      expenses: [],
      bigGoals: [
        { id: 'g1', title: 'Trả trước căn hộ / Nhà ở xã hội LLVT', targetTr: 500, savedTr: 50, months: 60 },
        { id: 'g2', title: 'Quỹ lập gia đình / Kết hôn', targetTr: 150, savedTr: 30, months: 24 }
      ],
      invest: {
        initialVnd: 50,
        monthlyVnd: 6,
        annualRate: 10,
        inflationRate: 3.5,
        years: 10,
        stressTest: false,
        includeFees: true,
        annualFeePct: 0.8,
        riskProfile: 'balanced'
      },
      scamChecks: {}
    };

    const BUDGET_PRESETS = {
      balanced: { label: 'Cân bằng', need: 50, want: 30, save: 20 },
      accelerate: { label: 'Tăng tốc', need: 45, want: 20, save: 35 },
      home: { label: 'Tích lũy mua nhà', need: 40, want: 15, save: 45 }
    };

    const LIFE_PLAYBOOKS = [
      {
        id: 'lp1', category: 'health', badge: 'Thể lực & Sức khỏe',
        title: 'Duy trì thể lực bền bỉ ngoài giờ hành chính',
        summary: 'Làm việc trong nhà máy kỹ thuật dễ ngồi lâu hoặc đứng tập trung cao độ. Duy trì 4 buổi tập/tuần giúp vượt chuẩn kiểm tra thể lực quân đội nhẹ nhàng.',
        actions: [
          'Chạy bộ 3–5km hoặc tập sức mạnh 30–45 phút ngay sau 16:30.',
          'Khám sức khỏe định kỳ, chú ý thị lực (nếu làm việc với mạch điện tử, kính hiển vi/quang học).',
          'Hạn chế rượu bia giao lưu quá mức — luôn chủ động giữ ngưỡng an toàn và lái xe an toàn.'
        ]
      },
      {
        id: 'lp2', category: 'relation', badge: 'Gia đình & Giao tiếp',
        title: 'Xây nền tảng gia đình & mở rộng quan hệ lành mạnh tuổi 25–30',
        summary: 'Giai đoạn 25–28 tuổi là lúc định hình tổ ấm và mạng lưới đồng đội, kỹ sư, bạn bè tích cực.',
        actions: [
          'Luyện kỹ năng lắng nghe chủ động, không mang áp lực công việc phân xưởng về nhà.',
          'Minh bạch tài chính và kế hoạch 3–5 năm với người yêu/vợ trước khi quyết định lớn (mua nhà, kết hôn).',
          'Duy trì 1–2 nhóm bạn tích cực (thể thao, kỹ thuật, đọc sách) ngoài phạm vi đơn vị.'
        ]
      },
      {
        id: 'lp3', category: 'time', badge: 'Thời gian & Tâm lý',
        title: 'Quy tắc "2 Giờ Vàng" buổi tối & quản trị cảm xúc',
        summary: 'Sự khác biệt giữa hai sĩ quan cùng xuất phát điểm sau 5 năm nằm ở cách sử dụng khoảng thời gian 19:30–21:30 mỗi tối.',
        actions: [
          'Dành 1 giờ tối thứ 2–4–6 cho tự học chuyên sâu (CAD/PCB, tiếng Anh kỹ thuật, quản trị sản xuất).',
          'Cắt giảm thời gian lướt video ngắn vô thức xuống dưới 30 phút/ngày.',
          'Thực hành nguyên tắc "dừng 10 giây" khi nóng giận để luôn giữ tác phong điềm tĩnh của người chỉ huy.'
        ]
      },
      {
        id: 'lp4', category: 'security', badge: 'Kỷ luật không gian mạng',
        title: 'An toàn thông tin & hình ảnh sĩ quan thời số hóa',
        summary: 'Công tác tại đơn vị công nghiệp quốc phòng đòi hỏi ý thức bảo mật tuyệt đối cả trong đời sống thường ngày.',
        actions: [
          'Không chụp ảnh, check-in dây chuyền sản xuất, khu vực kỹ thuật, sản phẩm quốc phòng lên mạng xã hội.',
          'Bật xác thực 2 lớp (2FA) cho tài khoản ngân hàng, email, mạng xã hội; cảnh giác tuyệt đối với cuộc gọi giả danh.',
          'Giữ phát ngôn chuẩn mực, không bình luận cảm tính vào các luồng tin chưa kiểm chứng.'
        ]
      }
    ];

    const WORK_SCENARIOS = [
      {
        id: 'sc1',
        title: 'Tình huống 1: Lô mạch SMT có nguy cơ trễ tiến độ 2 ngày do lỗi linh kiện đầu vào',
        step2: 'Sau 24h: Mở phiếu NCR cho nhà cung cấp, bổ sung bước kiểm tra mẫu đầu vào (IQC) theo bảng AQL trước khi cấp phát xuống dây chuyền.',
        options: [
          { text: 'Tự xử lý âm thầm, hy vọng kịp tiến độ rồi mới báo cáo chỉ huy.', best: false, feedback: 'Rủi ro cao: Nếu không kịp, lãnh đạo bị động hoàn toàn trong điều phối sản xuất và kế hoạch bàn giao.' },
          { text: 'Báo cáo ngay cho chỉ huy theo chuẩn BLUF: nêu rõ mức trễ, nguyên nhân gốc và đề xuất 2 phương án (tăng ca có kiểm soát hoặc điều chuyển lô linh kiện dự phòng).', best: true, feedback: 'Chuẩn tác phong sĩ quan kỹ thuật: Minh bạch sớm, có số liệu và luôn đi kèm phương án giải quyết.' },
          { text: 'Đổ lỗi ngay cho bộ phận cung ứng vật tư trong cuộc họp giao ban.', best: false, feedback: 'Phản tác dụng: Gây căng thẳng nội bộ giữa các phòng ban và không giải quyết được nút thắt tiến độ.' }
        ]
      },
      {
        id: 'sc2',
        title: 'Tình huống 2: Một công nhân quốc phòng lớn tuổi phản đối quy trình kiểm tra mới bạn đề xuất',
        step2: 'Sau 24h: Ghi nhận đóng góp của thợ lâu năm vào biên bản hiệu chỉnh SOP và mời bác làm người hướng dẫn thí điểm cho tổ để tăng đồng thuận.',
        options: [
          { text: 'Dùng quân hàm và quyền quản lý yêu cầu làm theo đúng văn bản, không bàn cãi.', best: false, feedback: 'Dễ gây chống đối ngầm. Thợ lâu năm nắm rất rõ đặc tính thực tế của máy móc và thao tác xưởng.' },
          { text: 'Xuống trực tiếp xưởng cùng thao tác thử, lắng nghe điểm bất cập bác ấy chỉ ra rồi tinh chỉnh lại bước trung gian mà vẫn giữ nguyên chuẩn chất lượng.', best: true, feedback: 'Xuất sắc: Tôn trọng kinh nghiệm thực tế nhưng kiên định tiêu chuẩn kỹ thuật, xây dựng uy tín thật với tổ sản xuất.' },
          { text: 'Bỏ qua quy trình mới để giữ hòa khí.', best: false, feedback: 'Thiếu kiên định: Đánh đổi chất lượng sản phẩm quốc phòng để lấy sự dễ dãi ngắn hạn.' }
        ]
      },
      {
        id: 'sc3',
        title: 'Tình huống 3: Bạn nảy ra ý tưởng cải tiến đồ gá/quy trình kiểm tra giúp giảm 20% thời gian thao tác',
        step2: 'Sau 24h: Lập hồ sơ sáng kiến 5 chặng, tính giá trị làm lợi (ROI) và đăng ký vào kế hoạch Giải thưởng Sao Mai của đơn vị ngay từ đầu quý.',
        options: [
          { text: 'Chỉ nói miệng trong giờ nghỉ trưa xem mọi người phản ứng sao.', best: false, feedback: 'Dễ bị trôi mất ý tưởng hoặc không có cơ sở kỹ thuật để cấp trên phê duyệt.' },
          { text: 'Đo đạc số liệu hiện trạng, làm mô hình/thử nghiệm nhỏ có so sánh trước–sau, rồi viết hồ sơ đăng ký sáng kiến cải tiến kỹ thuật hướng tới Giải thưởng Sao Mai.', best: true, feedback: 'Tư duy bài bản: Biến ý tưởng thành thành tích được ghi nhận chính thức, vừa ích cho Z181 vừa tạo điểm sáng thăng tiến.' },
          { text: 'Giữ riêng làm bí quyết cá nhân để mình làm nhanh hơn người khác.', best: false, feedback: 'Tư duy nhỏ: Sĩ quan muốn thăng tiến lên vị trí quản lý phải biết chuẩn hóa và nhân rộng hiệu quả cho tập thể.' }
        ]
      },
      {
        id: 'sc4',
        title: 'Tình huống 4: Đồng nghiệp nhờ gửi nhanh file bản vẽ kỹ thuật qua nhóm chat cá nhân để xem trên điện thoại',
        step2: 'Sau 24h: Rà soát lại phân quyền thư mục mạng nội bộ để đồng nghiệp có thể tra cứu hợp lệ tại máy trạm được cấp phép mà không cần gửi chéo.',
        options: [
          { text: 'Gửi nhanh rồi thu hồi ngay sau khi đồng nghiệp xem xong.', best: false, feedback: 'Vi phạm nghiêm trọng quy định bảo mật quân sự và an toàn thông tin (dữ liệu đã đi qua máy chủ bên ngoài).' },
          { text: 'Từ chối lịch sự, nhắc lại quy định bảo mật của đơn vị và hẹn cùng xem trực tiếp trên máy tính nội bộ tại phòng kỹ thuật.', best: true, feedback: 'Tuyệt đối chính xác: Kỷ luật bảo mật tại nhà máy CNQP là ranh giới đỏ không bao giờ được thỏa hiệp.' },
          { text: 'Chụp ảnh màn hình mờ mờ gửi đi cho đỡ lộ thông số.', best: false, feedback: 'Vẫn vi phạm quy định bảo mật tài liệu kỹ thuật quốc phòng.' }
        ]
      },
      {
        id: 'sc5',
        title: 'Tình huống 5: Kỹ sư/thợ trẻ mới về tổ hay căng thẳng khi chạy đơn hàng gấp và mắc lỗi thao tác lặp lại',
        step2: 'Sau 24h: Xây dựng Ma trận kỹ năng (Skill Matrix) của tổ để phân công kèm cặp chéo và thiết kế đồ gá Poka-Yoke tại công đoạn hay sai.',
        options: [
          { text: 'Phê bình gay gắt trước toàn tổ để răn đe người khác.', best: false, feedback: 'Phê bình công khai dễ làm nhân sự trẻ mất tự tin, che giấu lỗi và tăng tỷ lệ sai sót ngầm.' },
          { text: 'Gặp riêng, phân tích lỗi bằng checklist trực quan (poka-yoke), kèm cặp 2–3 ca đầu rồi giao việc tăng dần độ khó.', best: true, feedback: 'Tác phong chỉ huy trưởng thành: Kèm cặp đúng phương pháp giúp nhân sự mới trưởng thành nhanh và gắn bó.' },
          { text: 'Tự làm thay phần khó cho nhanh khỏi mất công hướng dẫn.', best: false, feedback: 'Bạn sẽ bị quá tải còn nhân sự trẻ không trưởng thành được — đây là bẫy lớn nhất của kỹ sư mới lên quản lý.' }
        ]
      },
      {
        id: 'sc6',
        title: 'Tình huống 6: Phòng Kinh doanh muốn rút gọn một bước kiểm tra độ bền để kịp giao đơn hàng kinh tế',
        step2: 'Sau 24h: Thống nhất tiêu chuẩn chất lượng tối thiểu (Quality Gate) giữa Phòng Kỹ thuật và Phòng Kinh doanh ngay từ khâu chốt hợp đồng.',
        options: [
          { text: 'Đồng ý rút gọn cho xong để giữ quan hệ giữa hai phòng.', best: false, feedback: 'Nếu hàng lỗi ngoài thị trường, uy tín thương hiệu Điện tử Sao Mai (Z181) và chi phí bảo hành sẽ thiệt hại gấp nhiều lần.' },
          { text: 'Đối chiếu tiêu chuẩn nghiệm thu, đề xuất giải pháp song song hóa kiểm thử (chọn mẫu thống kê hoặc chạy 2 bàn test) thay vì bỏ bước kiểm tra cốt lõi.', best: true, feedback: 'Tư duy công nghệ lưỡng dụng xuất sắc: Vừa giữ vững chất lượng, vừa linh hoạt hỗ trợ tiến độ kinh doanh.' },
          { text: 'Từ chối thẳng thừng qua tin nhắn mà không đưa phương án hỗ trợ.', best: false, feedback: 'Đúng về nguyên tắc nhưng thiếu tinh thần phối hợp liên phòng ban.' }
        ]
      },
      {
        id: 'ws7',
        title: 'Tình huống 7 (Quản lý): Đại diện quân sự (KCS) nghi ngờ độ ổn định nhiệt của lô sản phẩm khi nghiệm thu',
        context: 'Lô khí tài đã qua test phòng thí nghiệm ở 25°C nhưng đại diện quân sự yêu cầu bổ sung bằng chứng thử nghiệm chu kỳ nhiệt -10°C đến +55°C trước khi ký.',
        step2: 'Sau 24h: Đưa sẵn bộ hồ sơ Type Test + nhật ký hiệu chuẩn tủ nhiệt vào Checklist nghiệm thu KCS cố định cho mọi lô hàng sau.',
        options: [
          { text: 'Tranh luận gay gắt rằng hợp đồng chỉ ghi kiểm tra ở nhiệt độ phòng.', best: false, feedback: 'Dễ gây căng thẳng không cần thiết với cơ quan nghiệm thu và kéo dài thời gian giao hàng.' },
          { text: 'Cung cấp hồ sơ thử nghiệm mẫu điển hình (Type Test) kèm nhật ký hiệu chuẩn tủ nhiệt, đồng thời chủ động đề xuất lấy mẫu đại diện thử nhanh bổ sung trước mặt KCS.', best: true, feedback: 'Bản lĩnh & chuyên nghiệp: Thuyết phục KCS bằng dữ liệu đo đạc minh bạch thay vì cảm tính.' },
          { text: 'Hứa miệng sẽ bổ sung biên bản sau khi ký nghiệm thu.', best: false, feedback: 'Vi phạm nguyên tắc kiểm soát chất lượng quốc phòng và tạo rủi ro pháp lý nghiêm trọng.' }
        ]
      },
      {
        id: 'ws8',
        title: 'Tình huống 8 (Quản lý): IC chuyên dụng trong BOM bị hãng thông báo ngưng sản xuất (EOL)',
        context: 'Dây chuyền chuẩn bị chạy loạt sản phẩm quý III thì nhà cung cấp báo mã IC nguồn chính đã EOL, thời gian đặt hàng tồn kho kéo dài 16 tuần.',
        step2: 'Sau 24h: Thực hiện BOM Scrubbing định kỳ 6 tháng/lần để phê duyệt sẵn tối thiểu 2 nguồn thay thế (Approved Vendor List — AVL) cho mọi IC trọng yếu.',
        options: [
          { text: 'Chờ phòng Vật tư tự xoay xở tìm hàng trôi nổi trên thị trường tự do.', best: false, feedback: 'Linh kiện không rõ nguồn gốc (counterfeit) cực kỳ nguy hiểm cho độ tin cậy khí tài quân sự.' },
          { text: 'Lập bảng so sánh 2 mã IC tương đương pin-to-pin (hoặc thiết kế lại mạch chuyển đổi nhỏ), chạy thử nghiệm nhiệt/EMI mẫu và phát hành Lệnh thay đổi kỹ thuật (ECO).', best: true, feedback: 'Chuẩn quy trình Quản trị cấu hình (Configuration Management) trong công nghiệp quốc phòng.' },
          { text: 'Tự ý thay mã IC tương tự trên dây chuyền mà không cần cập nhật bản vẽ.', best: false, feedback: 'Mất đồng bộ hồ sơ thiết kế (Configuration Drift), gây thảm họa khi bảo hành hoặc nghiệm thu KCS.' }
        ]
      },
      {
        id: 'ws9',
        title: 'Tình huống 9 (Quản lý): Phân công tổ QNCN/CNQP làm thêm giờ nhưng một số người so bì khối lượng',
        context: 'Đơn hàng gấp cần tăng ca cuối tuần; 2 thợ lành nghề than phiền mình luôn phải gánh công đoạn khó nhất trong khi thu nhập chênh lệch không rõ.',
        step2: 'Sau 24h: Chuẩn hóa bảng hệ số độ khó công đoạn (Skill-based Matrix) và báo cáo Chỉ huy phân xưởng gắn trực tiếp vào điểm ABC hằng tháng.',
        options: [
          { text: 'Dùng mệnh lệnh hành chính ép mọi người chấp hành, không giải thích.', best: false, feedback: 'Giải quyết được 1 buổi nhưng làm giảm động lực dài hạn và tạo bất mãn ngầm trong phân xưởng.' },
          { text: 'Công khai bảng định mức giờ công theo độ phức tạp công đoạn, xoay vòng nhiệm vụ kèm cặp thợ mới và đề xuất ghi nhận điểm thưởng thi đua/năng suất minh bạch.', best: true, feedback: 'Công bằng & minh bạch: Giữ chân thợ giỏi bằng sự ghi nhận xứng đáng và cơ hội phát triển đội ngũ.' },
          { text: 'Đưa việc khó cho thợ mới làm thử để đỡ bị so bì.', best: false, feedback: 'Rủi ro hỏng hàng loạt khí tài đắt tiền khi chưa có kèm cặp.' }
        ]
      },
      {
        id: 'ws10',
        title: 'Tình huống 10 (Quản lý): Máy hiện sóng / thiết bị đo chuẩn quá hạn hiệu chuẩn 5 ngày giữa đợt giao hàng',
        context: 'Khi rà soát hồ sơ test, bạn phát hiện tem hiệu chuẩn của máy đo công suất quang vừa hết hạn 5 ngày trước, trong khi lô hàng cần giao trong 48 giờ.',
        step2: 'Sau 24h: Lập lịch cảnh báo hiệu chuẩn trước 30 ngày cho toàn bộ danh mục máy đo của tổ để không bao giờ bị động sát ngày giao hàng.',
        options: [
          { text: 'Vẫn tiếp tục đo tạm vì máy mới dùng rất ổn định, xong lô này rồi đi hiệu chuẩn.', best: false, feedback: 'Toàn bộ kết quả đo không có giá trị pháp lý; nếu KCS phát hiện sẽ phải đo lại cả lô và bị lập biên bản.' },
          { text: 'Tạm dừng dùng máy hết hạn, chuyển sang thiết bị dự phòng còn hạn hiệu chuẩn (hoặc mượn chéo phòng đo lường chuẩn), đồng thời lập phiếu hiệu chuẩn khẩn.', best: true, feedback: 'Tuyệt đối chuẩn ISO/IEC 17025 và kỷ luật đo lường quân đội: Không bao giờ dùng thiết bị hết hạn tem hiệu chuẩn.' },
          { text: 'Xóa ngày hết hạn trên bảng theo dõi nội bộ để khỏi bị hỏi.', best: false, feedback: 'Vi phạm nghiêm trọng đạo đức nghề nghiệp và kỷ luật quân đội.' }
        ]
      },
      {
        id: 'ws11',
        title: 'Tình huống 11 (Quản lý): Phát hiện công nhân thao tác không đeo vòng chống tĩnh điện (ESD) khi lắp bo nhạy cảm',
        context: 'Trong lúc đi kiểm tra hiện trường, bạn thấy một công nhân tháo vòng đeo tay ESD vì vướng khi thao tác lắp cụm cảm biến quang điện tử đắt tiền.',
        step2: 'Sau 24h: Kiểm tra lại công thái học bàn thao tác, thay dây đeo ESD lò xo dài/mềm phù hợp và bổ sung trạm kiểm tra vòng ESD đầu ca (Wrist Strap Tester).',
        options: [
          { text: 'Lập biên bản kỷ luật ngay giữa xưởng trước mặt toàn bộ tổ.', best: false, feedback: 'Dễ gây tâm lý đối phó; nên chỉnh ngay thao tác an toàn nhưng tìm hiểu nguyên nhân gốc (dây vướng) để khắc phục triệt để.' },
          { text: 'Dừng thao tác ngay lập tức, cách ly các bo vừa chạm để kiểm tra chức năng, kiểm tra lại dây đeo/ghế thao tác xem có gây vướng bất hợp lý không và nhắc chuẩn ESD.', best: true, feedback: 'Kết hợp hoàn hảo giữa kỷ luật chất lượng (khoanh vùng lỗi ẩn ESD) và tư duy cải tiến công thái học.' },
          { text: 'Nhắc nhẹ một câu rồi đi tiếp vì thấy bo vẫn chưa có dấu hiệu cháy nổ.', best: false, feedback: 'Lỗi phóng tĩnh điện (Latent ESD defect) thường làm linh kiện chết ngầm sau 3–6 tháng sử dụng ngoài chiến trường.' }
        ]
      },
      {
        id: 'ws12',
        title: 'Tình huống 12 (Quản lý): Được giao chủ trì chuyển giao dây chuyền mới nhưng tài liệu gốc tiếng Anh thiếu chi tiết',
        context: 'Nhà máy tiếp nhận module thiết bị mới kèm tài liệu tiếng Anh sơ sài; công nhân phân xưởng lúng túng không biết căn chỉnh thông số.',
        step2: 'Sau 24h: Lưu trữ bộ SOP ảnh chụp kèm bảng mã lỗi thường gặp (Troubleshooting Matrix) vào thư viện kỹ thuật nội bộ để đào tạo nhân sự mới.',
        options: [
          { text: 'Tự mình trực tiếp vận hành hết để đỡ mất công hướng dẫn người khác.', best: false, feedback: 'Tạo nút thắt cổ chai phụ thuộc cá nhân, không thể nhân rộng quy mô sản xuất.' },
          { text: 'Dịch và chuẩn hóa thành bộ SOP 1 trang có ảnh chụp trực quan (Visual Work Instruction), tổ chức chạy thử 3 mẫu cùng tổ trưởng rồi bàn giao theo checklist.', best: true, feedback: 'Đỉnh cao năng lực kỹ sư công nghệ: Chuẩn hóa tri thức phức tạp thành hướng dẫn trực quan ai cũng làm đúng.' },
          { text: 'Giao tài liệu tiếng Anh cho công nhân tự dùng phần mềm dịch.', best: false, feedback: 'Dịch máy sai thuật ngữ kỹ thuật dễ dẫn đến thao tác sai, hỏng thiết bị đắt tiền.' }
        ]
      },
      {
        id: 'ws13',
        title: 'Tình huống 13 (Lưỡng dụng): Đơn hàng điện tử dân sự bị đối thủ chào giá thấp hơn 12%, lãnh đạo hỏi phương án tối ưu giá thành',
        context: 'Khách hàng dân sự đánh giá cao độ bền sản phẩm của Z181 nhưng giá thành cao hơn đối thủ 12% do dùng nhiều linh kiện dải nhiệt độ quân sự (-40°C đến +125°C) không cần thiết.',
        step2: 'Sau 24h: Xây dựng 2 nhánh BOM chuẩn hóa (BOM Quốc phòng — Grade Mil/Auto vs BOM Kinh tế — Grade Industrial) để rút ngắn thời gian chào giá đơn hàng dân sự.',
        options: [
          { text: 'Cắt giảm toàn bộ quy trình kiểm tra AOI và burn-in để hạ giá thành ngay.', best: false, feedback: 'Rủi ro bảo hành cực lớn, làm mất lợi thế cạnh tranh cốt lõi về độ bền của thương hiệu Điện tử Sao Mai.' },
          { text: 'Phân tích lại BOM theo yêu cầu môi trường dân sự (0–70°C), thay thế linh kiện cấp công nghiệp tương đương tại vị trí không xung yếu và tối ưu panel hóa PCB để giảm 10–14% giá thành mà vẫn giữ độ tin cậy.', best: true, feedback: 'Chuẩn tư duy Value Engineering (Kỹ thuật giá trị): Tối ưu chi phí bằng thiết kế thông minh thay vì cắt xén chất lượng.' },
          { text: 'Báo cáo rằng giá thành không thể giảm thêm vì tiêu chuẩn nhà máy cố định.', best: false, feedback: 'Thiếu tư duy kinh tế lưỡng dụng, dễ làm đơn vị mất đơn hàng thương mại tiềm năng.' }
        ]
      },
      {
        id: 'ws14',
        title: 'Tình huống 14 (Lưỡng dụng): Khách hàng thương mại yêu cầu vào tham quan dây chuyền SMT tại Z181 để đánh giá năng lực',
        context: 'Đối tác dân sự muốn khảo sát thực tế dây chuyền SMT và chụp ảnh thiết bị làm hồ sơ năng lực nhà cung cấp trước khi ký hợp đồng lớn.',
        step2: 'Sau 24h: Phối hợp Phòng Chính trị/Bảo vệ xây dựng bộ hồ sơ năng lực (Capability Deck) đã kiểm duyệt bảo mật sẵn để gửi đối tác thương mại.',
        options: [
          { text: 'Tự ý dẫn đối tác vào xưởng và cho chụp ảnh tự do cho thoải mái.', best: false, feedback: 'Vi phạm nghiêm trọng quy định bảo vệ bí mật quân sự và quy chế ra vào khu vực sản xuất quốc phòng.' },
          { text: 'Báo cáo chỉ huy và cơ quan Bảo vệ xin chủ trương, bố trí khu vực/khung giờ chạy hàng dân sự riêng biệt, che chắn tuyệt đối sản phẩm quốc phòng và tuân thủ quy định không quay phim/chụp ảnh.', best: true, feedback: 'Vừa bảo đảm tuyệt đối an ninh quốc phòng, vừa thể hiện sự chuyên nghiệp, minh bạch với đối tác kinh tế.' },
          { text: 'Từ chối tiếp khách luôn để tránh rắc rối thủ tục.', best: false, feedback: 'Bỏ lỡ cơ hội hợp tác kinh tế chính đáng khi hoàn toàn có thể tổ chức đúng quy định bảo mật.' }
        ]
      }
    ];

    // 120 100%-UNIQUE, DEDUPLICATED Z181 ENGINEERING FLASHCARDS (v12 upgraded)
    const FLASHCARDS = [
      { id: 'f1', cat: 'SMT / Mạch in', term: 'Reflow Soldering', meaning: 'Hàn nóng chảy (hàn lò reflow)', ctx: 'Công đoạn làm nóng chảy kem hàn trên dây chuyền SMT theo biểu đồ nhiệt độ chuẩn.' },
      { id: 'f2', cat: 'SMT / Mạch in', term: 'Solder Mask', meaning: 'Lớp phủ xanh chống hàn', ctx: 'Lớp phủ bảo vệ mạch đồng trên PCB khỏi oxy hóa và tránh cầu hàn giữa các pad.' },
      { id: 'f3', cat: 'SMT / Mạch in', term: 'Impedance Matching', meaning: 'Phối hợp trở kháng', ctx: 'Kỹ thuật cốt lõi trên mạch in cao tần (4/6/8 lớp) để giảm phản xạ tín hiệu RF (thường 50 Ω).' },
      { id: 'f4', cat: 'SMT / Mạch in', term: 'Tombstoning', meaning: 'Lỗi dựng bia linh kiện', ctx: 'Lỗi một đầu tụ/điện trở SMD bị nhấc đứng lên khỏi pad hàn do lệch lực căng bề mặt khi qua lò reflow.' },
      { id: 'f5', cat: 'SMT / Mạch in', term: 'AOI (Automated Optical Inspection)', meaning: 'Kiểm tra quang học tự động', ctx: 'Hệ thống camera tự động phát hiện lệch linh kiện, thiếu thiếc, cầu hàn sau lò reflow.' },
      { id: 'f6', cat: 'Quang điện tử', term: 'Image Intensifier Tube (EOP)', meaning: 'Ống khuếch đại ánh sáng yếu', ctx: 'Linh kiện lõi trong khí tài nhìn đêm thế hệ 2+ / 3 (kính nhìn đêm, kính ngắm đêm).' },
      { id: 'f7', cat: 'Quang điện tử', term: 'Signal-to-Noise Ratio (SNR)', meaning: 'Tỷ số tín hiệu trên nhiễu', ctx: 'Thông số quyết định độ rõ nét của ống khuếch đại ánh sáng yếu và mạch thu RF trong điều kiện yếu.' },
      { id: 'f8', cat: 'Quang điện tử', term: 'Anti-Reflective (AR) Coating', meaning: 'Lớp phủ chống phản xạ quang học', ctx: 'Giảm tổn hao ánh sáng qua bề mặt thấu kính quang học, tăng độ truyền qua.' },
      { id: 'f9', cat: 'Quang điện tử', term: 'Piezoelectric Ceramic', meaning: 'Vật liệu gốm áp điện', ctx: 'Vật liệu chuyển đổi giữa năng lượng cơ học và điện năng, ứng dụng trong cảm biến và cơ cấu chấp hành.' },
      { id: 'f10', cat: 'QA / QC & ESD', term: 'Electrostatic Discharge (ESD)', meaning: 'Phóng tĩnh điện', ctx: 'Nguyên nhân hàng đầu làm hỏng âm thầm linh kiện bán dẫn nhạy cảm (Latent defect) nếu không nối đất đúng chuẩn.' },
      { id: 'f11', cat: 'QA / QC & ESD', term: 'Moisture Sensitivity Level (MSL)', meaning: 'Cấp độ nhạy ẩm của linh kiện', ctx: 'Quy định thời gian tối đa linh kiện được phơi ngoài không khí (Floor Life) trước khi phải sấy nướng chống nứt popcorn.' },
      { id: 'f12', cat: 'QA / QC & ESD', term: 'First Pass Yield (FPY)', meaning: 'Tỷ lệ đạt ngay từ lần đầu', ctx: 'Tỷ lệ sản phẩm đạt chuẩn chất lượng ngay lần chạy đầu tiên mà không cần sửa chữa (rework).' },
      { id: 'f13', cat: 'QA / QC & ESD', term: 'Root Cause Analysis (RCA)', meaning: 'Phân tích nguyên nhân gốc', ctx: 'Tìm tận gốc lý do gây lỗi (5 Whys, Ishikawa) thay vì chỉ sửa triệu chứng tạm thời.' },
      { id: 'f14', cat: 'QA / QC & ESD', term: 'Thermal Shock Test', meaning: 'Thử nghiệm sốc nhiệt', ctx: 'Kiểm tra độ bền mối hàn và khí tài quốc phòng khi thay đổi nhiệt độ đột ngột giữa nóng và lạnh.' },
      { id: 'f15', cat: 'QA / QC & ESD', term: 'Burn-in Test', meaning: 'Chạy rà / thử lão hóa cưỡng bức', ctx: 'Cho mạch điện tử chạy liên tục ở tải/nhiệt độ cao để loại bỏ sớm linh kiện lỗi giai đoạn đầu (Infant Mortality).' },
      { id: 'f16', cat: 'Quản lý sản xuất', term: 'Bill of Materials (BOM)', meaning: 'Định mức vật tư / danh mục linh kiện', ctx: 'Bảng kê đầy đủ mã linh kiện, số lượng, vị trí (Designator) và nhà sản xuất cho một bo mạch.' },
      { id: 'f17', cat: 'Quản lý sản xuất', term: 'Poka-Yoke', meaning: 'Cơ chế chống sai lỗi (Mistake-proofing)', ctx: 'Thiết kế đồ gá có chốt định vị lệch tâm hoặc cảm biến sao cho công nhân không thể lắp ngược.' },
      { id: 'f18', cat: 'Quản lý sản xuất', term: 'Localization Rate', meaning: 'Tỷ lệ nội địa hóa', ctx: 'Tỷ lệ linh kiện, vật liệu tự chủ sản xuất trong nước — chỉ tiêu chiến lược của công nghiệp quốc phòng.' },
      { id: 'f19', cat: 'SMT / Mạch in', term: 'Pick-and-Place Machine', meaning: 'Máy gắp dán linh kiện tự động', ctx: 'Thiết bị cốt lõi trên dây chuyền SMT gắp linh kiện từ băng/khay đặt chính xác lên pad kem hàn.' },
      { id: 'f20', cat: 'SMT / Mạch in', term: 'Solder Paste Inspection (SPI)', meaning: 'Kiểm tra kem hàn 3D', ctx: 'Đo độ dày, diện tích và thể tích kem hàn ngay sau máy in stencil — chặn hơn 60% lỗi SMT từ gốc.' },
      { id: 'f21', cat: 'SMT / Mạch in', term: 'Conformal Coating', meaning: 'Lớp phủ bảo vệ bo mạch', ctx: 'Lớp sơn/nhựa mỏng (Acrylic, Silicone, Urethane) chống ẩm, nấm mốc, sương muối cho bo mạch khí tài.' },
      { id: 'f22', cat: 'SMT / Mạch in', term: 'Through-Hole Technology (THT)', meaning: 'Công nghệ linh kiện cắm xuyên lỗ', ctx: 'Thường dùng cho đầu nối chịu lực cơ học, biến áp hoặc linh kiện công suất lớn trên khí tài.' },
      { id: 'f23', cat: 'SMT / Mạch in', term: 'Via-in-Pad', meaning: 'Lỗ thông mạch nằm ngay trên pad hàn', ctx: 'Kỹ thuật mật độ cao cho mạch in 6–8 lớp và BGA pitch nhỏ; bắt buộc mạ phẳng (POFV) để tránh hút thiếc.' },
      { id: 'f24', cat: 'Quang điện tử', term: 'Photocathode', meaning: 'Ca-tốt quang điện', ctx: 'Lớp vật liệu chuyển đổi photon ánh sáng yếu thành electron bên trong ống khuếch đại ánh sáng (EOP).' },
      { id: 'f25', cat: 'Quang điện tử', term: 'Microchannel Plate (MCP)', meaning: 'Tấm vi kênh khuếch đại electron', ctx: 'Bộ phận nhân hàng nghìn lần dòng electron để tạo ảnh sáng rõ trên màn huỳnh quang.' },
      { id: 'f26', cat: 'Quang điện tử', term: 'Parallax Error', meaning: 'Sai số thị sai', ctx: 'Hiện tượng điểm ngắm lệch khi mắt người bắn dịch chuyển; cần triệt tiêu khi căn chỉnh kính ngắm.' },
      { id: 'f27', cat: 'Quang điện tử', term: 'Field of View (FOV)', meaning: 'Trường nhìn quang học', ctx: 'Góc quan sát tối đa qua hệ thấu kính của kính ngắm hoặc khí tài trinh sát.' },
      { id: 'f28', cat: 'Quang điện tử', term: 'RF Jamming / Suppression', meaning: 'Gây nhiễu / chế áp vô tuyến', ctx: 'Cơ chế cốt lõi của thiết bị chế áp phương tiện bay không người lái (Anti-UAV).' },
      { id: 'f29', cat: 'Tiêu chuẩn IPC / MIL', term: 'IPC-A-610 Class 3', meaning: 'Tiêu chuẩn chấp nhận lắp ráp điện tử cấp cao nhất', ctx: 'Cấp tiêu chuẩn khắt khe nhất dành cho thiết bị quân sự, hàng không không được phép ngừng hoạt động.' },
      { id: 'f30', cat: 'Tiêu chuẩn IPC / MIL', term: 'MIL-STD-810H', meaning: 'Tiêu chuẩn thử nghiệm môi trường quân sự (Bản H)', ctx: 'Bộ quy trình thử rung xóc, nhiệt độ khắc nghiệt, ẩm mốc, sương muối và va đập cho khí tài.' },
      { id: 'f31', cat: 'Tiêu chuẩn IPC / MIL', term: 'MTBF (Mean Time Between Failures)', meaning: 'Thời gian hoạt động trung bình giữa hai lần hỏng', ctx: 'Chỉ số đo độ tin cậy cốt lõi của thiết bị điện tử có thể sửa chữa (tính bằng giờ).' },
      { id: 'f32', cat: 'Tiêu chuẩn IPC / MIL', term: 'IP67 / IP68 Rating', meaning: 'Cấp bảo vệ chống bụi & nước', ctx: 'Số 6: chống bụi tuyệt đối; Số 7/8: chịu ngâm nước ở độ sâu 1m trở lên cho vỏ khí tài dã chiến.' },
      { id: 'f33', cat: 'Tiêu chuẩn IPC / MIL', term: 'EMC / EMI Compliance', meaning: 'Tương thích & chống nhiễu điện từ', ctx: 'Đảm bảo mạch cao tần không phát xạ gây nhiễu thiết bị khác và chịu được nhiễu từ bên ngoài.' },
      { id: 'f34', cat: 'QA / QC & ESD', term: 'Non-Conformance Report (NCR)', meaning: 'Báo cáo sản phẩm không phù hợp', ctx: 'Biểu mẫu ghi nhận lô lỗi, cô lập hàng hỏng và yêu cầu biện pháp xử lý chính thức.' },
      { id: 'f35', cat: 'QA / QC & ESD', term: 'CAPA (Corrective & Preventive Action)', meaning: 'Hành động khắc phục và phòng ngừa', ctx: 'Quy trình chuẩn QA/QC để triệt tiêu nguyên nhân gốc và ngăn lỗi tái diễn trên lô sản xuất sau.' },
      { id: 'f36', cat: 'QA / QC & ESD', term: 'In-Circuit Test (ICT)', meaning: 'Kiểm tra mạch bằng bàn kim (Bed of Nails)', ctx: 'Kiểm tra nhanh hở mạch, chập mạch và giá trị linh kiện thụ động trước khi cấp nguồn cho bo.' },
      { id: 'f37', cat: 'QA / QC & ESD', term: 'Calibration Certificate', meaning: 'Giấy chứng nhận hiệu chuẩn thiết bị đo', ctx: 'Bắt buộc còn hạn cho máy hiện sóng, nguồn chuẩn, máy đo quang trước khi nghiệm thu KCS.' },
      { id: 'f38', cat: 'Quản lý sản xuất', term: 'Standard Operating Procedure (SOP)', meaning: 'Quy trình thao tác chuẩn', ctx: 'Tài liệu từng bước kèm hình ảnh giúp mọi công nhân ở mọi ca thao tác đồng nhất.' },
      { id: 'f39', cat: 'Quản lý sản xuất', term: 'Lead Time', meaning: 'Tổng thời gian từ đặt hàng đến giao hàng', ctx: 'Chỉ tiêu sống còn khi lập kế hoạch nhập IC chuyên dụng và sắp lịch sản xuất theo quý.' },
      { id: 'f40', cat: 'Quản lý sản xuất', term: 'Engineering Change Order (ECO)', meaning: 'Lệnh thay đổi kỹ thuật', ctx: 'Quy trình phê duyệt chính thức bắt buộc khi thay mã linh kiện, sửa mạch hoặc đổi phiên bản firmware.' },
      { id: 'f41', cat: 'SMT / Mạch in', term: 'DFM / DFT (Design for Mfg / Test)', meaning: 'Thiết kế tối ưu cho sản xuất và đo kiểm', ctx: 'Bố trí điểm test (Test Point), khoảng cách linh kiện và panel PCB ngay từ khâu vẽ mạch để dễ chạy SMT.' },
      { id: 'f42', cat: 'Tiêu chuẩn IPC / MIL', term: 'J-STD-001', meaning: 'Tiêu chuẩn yêu cầu quy trình hàn điện – điện tử', ctx: 'Quy định chặt chẽ vật liệu thiếc, flux, nhiệt độ và quy trình kiểm soát mối hàn cấp độ quân sự.' },
      { id: 'f43', cat: 'Tiêu chuẩn IPC / MIL', term: 'HALT / HASS', meaning: 'Thử nghiệm lão hóa gia tốc cực hạn', ctx: 'Đẩy nhiệt độ và rung xóc vượt biên thiết kế để tìm ra điểm yếu kết cấu sớm ngay từ giai đoạn mẫu thử.' },
      { id: 'f44', cat: 'Tiêu chuẩn IPC / MIL', term: 'MIL-STD-461G', meaning: 'Tiêu chuẩn tương thích điện từ (EMI/EMC) quân sự', ctx: 'Đảm bảo thiết bị điện tử không phát xạ vượt ngưỡng và hoạt động ổn định trong môi trường tác chiến điện tử.' },
      { id: 'f45', cat: 'Tiêu chuẩn IPC / MIL', term: 'IPC-2221', meaning: 'Tiêu chuẩn chung về thiết kế mạch in (PCB)', ctx: 'Quy định độ rộng đường đồng theo dòng điện và khoảng cách cách điện (Clearance/Creepage) theo điện áp.' },
      { id: 'f46', cat: 'Tiêu chuẩn IPC / MIL', term: 'Solder Fillet', meaning: 'Góc lượn / chân mối hàn', ctx: 'Hình dạng lõm bóng mượt đạt chuẩn IPC chứng tỏ thiếc thấm ướt tốt cả pad đồng và chân linh kiện.' },
      { id: 'f47', cat: 'Tiêu chuẩn IPC / MIL', term: 'Cold Solder Joint', meaning: 'Mối hàn nguội (hàn giả)', ctx: 'Bề mặt xỉn, sần sùi do nhiệt đỉnh chưa đủ hoặc bị rung khi thiếc đông đặc, dễ nứt khi gặp rung xóc.' },
      { id: 'f48', cat: 'SMT / Mạch in', term: 'Solderability', meaning: 'Khả năng bám thiếc của chân linh kiện', ctx: 'Linh kiện lưu kho lâu bị oxy hóa chân sẽ giảm độ bám thiếc (non-wetting), cần kiểm tra trước khi chạy loạt.' },
      { id: 'f49', cat: 'Tiêu chuẩn IPC / MIL', term: 'Solder Bridging', meaning: 'Lỗi cầu hàn (chập chân)', ctx: 'Thiếc dính nối tắt giữa 2 chân IC sát nhau (fine-pitch) do in kem quá dày hoặc stencil bẩn.' },
      { id: 'f50', cat: 'Tiêu chuẩn IPC / MIL', term: 'Head-in-Pillow (HiP)', meaning: 'Lỗi gối đầu trên chân BGA', ctx: 'Bi thiếc BGA và kem hàn không hòa làm một do bo mạch cong vênh khi gia nhiệt — chỉ phát hiện rõ bằng X-ray.' },
      { id: 'f51', cat: 'Quang điện tử', term: 'Outgassing', meaning: 'Hiện tượng thoát khí vật liệu', ctx: 'Keo dán hoặc lớp phủ bốc hơi trong buồng quang kín/nhiệt cao tạo màng mờ trên thấu kính — phải chọn keo đạt chuẩn.' },
      { id: 'f52', cat: 'Tiêu chuẩn IPC / MIL', term: 'Tin Whiskers', meaning: 'Râu thiếc (tinh thể thiếc mọc tự phát)', ctx: 'Vi sợi thiếc tự mọc từ lớp mạ thiếc nguyên chất gây chập mạch; khí tài quân sự thường ưu tiên hợp kim có chì hoặc phủ bảo vệ.' },
      { id: 'f53', cat: 'Tiêu chuẩn IPC / MIL', term: 'Creepage & Clearance', meaning: 'Khoảng cách bề mặt & khe hở không khí', ctx: 'Khoảng cách cách điện bắt buộc giữa 2 đường mạch cao áp (như nguồn cao áp EOP) để chống phóng điện bề mặt.' },
      { id: 'f54', cat: 'QA / QC & ESD', term: 'MTTR (Mean Time To Repair)', meaning: 'Thời gian trung bình để sửa chữa/khôi phục', ctx: 'Chỉ số đo tính dễ bảo dưỡng của khí tài; thiết kế dạng module giúp rút ngắn MTTR ngoài đơn vị chiến đấu.' },
      { id: 'f55', cat: 'Quản lý sản xuất', term: 'Configuration Baseline', meaning: 'Đường cơ sở cấu hình sản phẩm', ctx: 'Bộ hồ sơ thiết kế, BOM, firmware đã đóng băng và phê duyệt — mọi thay đổi sau đó đều phải qua ECO.' },
      { id: 'f56', cat: 'Mạch nguồn / RF / Nhúng', term: 'Buck / Boost Converter', meaning: 'Mạch nguồn xung hạ áp / tăng áp', ctx: 'Cấp nguồn hiệu suất cao (>85%) nhưng tạo nhiễu chuyển mạch, cần layout vòng dòng ngắn gọn.' },
      { id: 'f57', cat: 'Mạch nguồn / RF / Nhúng', term: 'LDO (Low-Dropout Regulator)', meaning: 'IC ổn áp tuyến tính sụt áp thấp', ctx: 'Dùng cấp nguồn siêu sạch (ít nhiễu ripple) cho tầng RF, ADC và cảm biến quang học nhạy cảm.' },
      { id: 'f58', cat: 'Mạch nguồn / RF / Nhúng', term: 'Ripple Voltage', meaning: 'Điện áp gợn sóng đầu ra nguồn', ctx: 'Đo bằng máy hiện sóng chế độ AC coupling với dây mass lò xo ngắn để đánh giá chất lượng mạch nguồn.' },
      { id: 'f59', cat: 'Mạch nguồn / RF / Nhúng', term: 'VSWR (Voltage Standing Wave Ratio)', meaning: 'Tỷ số sóng đứng điện áp', ctx: 'Đánh giá mức độ phối hợp trở kháng giữa mạch phát RF và anten; VSWR < 1.5 là tốt.' },
      { id: 'f60', cat: 'Mạch nguồn / RF / Nhúng', term: 'Insertion Loss', meaning: 'Suy hao chèn', ctx: 'Mức suy giảm công suất tín hiệu (dB) khi đi qua bộ lọc, giắc nối SMA hoặc đường truyền PCB.' },
      { id: 'f61', cat: 'Mạch nguồn / RF / Nhúng', term: 'EMI Shielding Can', meaning: 'Hộp chụp chống nhiễu điện từ', ctx: 'Khung kim loại hàn nối mass bao quanh khối RF/CPU để chặn phát xạ và bức xạ nhiễu chéo.' },
      { id: 'f62', cat: 'Mạch nguồn / RF / Nhúng', term: 'Watchdog Timer (WDT)', meaning: 'Bộ định thời giám sát treo vi điều khiển', ctx: 'Tự động reset vi điều khiển nếu phần mềm bị treo do nhiễu điện từ mạnh ngoài hiện trường.' },
      { id: 'f63', cat: 'Mạch nguồn / RF / Nhúng', term: 'SPI / I2C / CAN Bus', meaning: 'Các chuẩn giao tiếp nối tiếp trong hệ thống nhúng', ctx: 'SPI tốc độ cao nội bo; I2C gọn 2 dây cho cảm biến; CAN Bus vi sai chống nhiễu tốt cho khí tài cơ giới.' },
      { id: 'f64', cat: 'Mạch nguồn / RF / Nhúng', term: 'Decoupling Capacitor', meaning: 'Tụ lọc nhiễu nguồn (tụ tách ghép)', ctx: 'Đặt sát chân nguồn VCC–GND của IC (thường 100nF + 10µF) để cấp dòng xung tức thời và lọc nhiễu cao tần.' },
      { id: 'f65', cat: 'Mạch nguồn / RF / Nhúng', term: 'Thermal Via', meaning: 'Lỗ xuyên tản nhiệt trên PCB', ctx: 'Cụm lỗ mạ đồng dưới bụng IC công suất dẫn nhiệt xuống lớp đồng mặt dưới hoặc tản nhiệt vỏ.' },
      { id: 'f66', cat: 'Mạch nguồn / RF / Nhúng', term: 'Ground Plane', meaning: 'Mặt phẳng nối đất (lớp Mass)', ctx: 'Lớp đồng liền mạch trên PCB nhiều lớp giúp giảm vòng lặp dòng hồi tiếp và chống nhiễu EMI cực tốt.' },
      { id: 'f67', cat: 'Mạch nguồn / RF / Nhúng', term: 'Oscilloscope Trigger', meaning: 'Chế độ kích đồng bộ máy hiện sóng', ctx: 'Cố định dạng sóng lặp lại hoặc bắt xung nhiễu đơn lẻ (Single-shot trigger) khi gỡ lỗi mạch số.' },
      { id: 'f68', cat: 'Mạch nguồn / RF / Nhúng', term: 'Logic Analyzer', meaning: 'Máy phân tích logic số', ctx: 'Giải mã trực tiếp gói tin SPI, I2C, UART từ nhiều chân song song khi debug firmware nhúng.' },
      { id: 'f69', cat: 'Mạch nguồn / RF / Nhúng', term: 'Pull-up / Pull-down Resistor', meaning: 'Điện trở kéo lên / kéo xuống', ctx: 'Xác định mức logic mặc định (0 hoặc 1) tránh trạng thái chân thả nổi (floating) gây nhiễu.' },
      { id: 'f70', cat: 'Mạch nguồn / RF / Nhúng', term: 'ESD Protection Diode (TVS)', meaning: 'Diode triệt xung quá áp / tĩnh điện', ctx: 'Đặt ngay sát cổng kết nối ngoài (USB, RS485, anten) để xả xung tĩnh điện xuống đất trước khi vào IC.' },
      { id: 'f71', cat: 'Quản lý sản xuất', term: 'Absolute Maximum Ratings', meaning: 'Giới hạn chịu đựng tối đa tuyệt đối (Datasheet)', ctx: 'Ngưỡng không bao giờ được vượt qua dù chỉ thoáng qua — thiết kế khí tài luôn phải giữ biên độ an toàn (Derating).' },
      { id: 'f72', cat: 'Quản lý sản xuất', term: 'Derating Curve', meaning: 'Đường cong suy giảm công suất theo nhiệt độ', ctx: 'Ở 70°C linh kiện chỉ chịu được một phần công suất định mức so với 25°C — bắt buộc tính khi thiết kế mạch nguồn.' },
      { id: 'f73', cat: 'Quản lý sản xuất', term: 'EOL / NRND', meaning: 'Ngưng sản xuất / Không khuyến nghị cho thiết kế mới', ctx: 'Phải kiểm tra trạng thái vòng đời IC ngay khi lập BOM để tránh đứt gãy chuỗi cung ứng sau 1–2 năm.' },
      { id: 'f74', cat: 'Quản lý sản xuất', term: 'BOM Scrubbing', meaning: 'Rà soát & làm sạch danh mục vật tư', ctx: 'Kiểm tra mã linh kiện lỗi thời, tồn kho, nguồn thay thế (AVL) và giá trước khi đặt mua sản xuất loạt.' },
      { id: 'f75', cat: 'Quản lý sản xuất', term: 'FMEA & RPN', meaning: 'Phân tích dạng lỗi – tác động & Chỉ số ưu tiên rủi ro', ctx: 'RPN = Mức nghiêm trọng (S) × Tần suất (O) × Khả năng phát hiện (D); ưu tiên xử lý mục RPN ≥ 100.' },
      { id: 'f76', cat: 'SMT / Mạch in', term: 'Thermal Relief Pad', meaning: 'Pad giảm tản nhiệt khi hàn', ctx: 'Tạo 4 cầu đồng mỏng nối chân linh kiện với mặt phẳng mass lớn để tránh hút nhiệt gây mối hàn nguội.' },
      { id: 'f77', cat: 'Quản lý sản xuất', term: 'First Article Inspection (FAI)', meaning: 'Kiểm tra sản phẩm đầu tiên của lô', ctx: 'Đo kiểm 100% chỉ tiêu mẫu đầu tiên ngay khi khởi chạy chuyền để phát hiện sai lệch trước khi chạy hàng loạt.' },
      { id: 'f78', cat: 'Quản lý sản xuất', term: 'OEE (Overall Equipment Effectiveness)', meaning: 'Hiệu suất thiết bị tổng thể', ctx: 'OEE = Tính sẵn sàng × Hiệu suất tốc độ × Tỷ lệ chất lượng — thước đo chuẩn của dây chuyền SMT.' },
      { id: 'f79', cat: 'Quản lý sản xuất', term: 'Typical vs. Min/Max Spec', meaning: 'Thông số điển hình so với giới hạn Min/Max', ctx: 'Khi tính toán biên độ thiết kế khí tài (Worst-case analysis), luôn dùng giá trị Min/Max thay vì Typical.' },
      { id: 'f80', cat: 'Quản lý sản xuất', term: 'Root Cause vs. Containment', meaning: 'Nguyên nhân gốc so với hành động khoanh vùng tạm thời', ctx: 'Trong báo cáo 8D: D3 là chặn ngay lô lỗi (Containment), còn D4/D5 mới là xử lý tận gốc (Root Cause).' },
      { id: 'f81', cat: 'Quang điện tử', term: 'Figure of Merit (FOM)', meaning: 'Chỉ số phẩm chất tổng hợp ống EOP', ctx: 'FOM = Độ phân giải (lp/mm) × SNR — thông số then chốt đánh giá tầm nhìn đêm của khí tài EOP 2+/3.', usage: 'Minimum acceptable FOM for Gen 2+ night vision tube is 1600.' },
      { id: 'f82', cat: 'Quang điện tử', term: 'Halo Effect', meaning: 'Hiệu ứng vầng sáng quanh nguồn sáng điểm', ctx: 'Vòng sáng lan quanh đèn pha hoặc nguồn sáng mạnh trong ống nhìn đêm; giá trị Halo (mm) càng nhỏ càng tốt.', usage: 'Tube halo diameter shall not exceed 0.9 mm under standard test.' },
      { id: 'f83', cat: 'Quang điện tử', term: 'Modulation Transfer Function (MTF)', meaning: 'Hàm truyền điều chế quang học', ctx: 'Đo khả năng giữ độ tương phản của hệ thấu kính theo tần số không gian (lp/mm).', usage: 'Lens MTF remains above 45% at 50 lp/mm on-axis.' },
      { id: 'f84', cat: 'Quang điện tử', term: 'Collimator', meaning: 'Ống chuẩn trực quang học', ctx: 'Thiết bị tạo chùm tia sáng song song chuẩn để kiểm tra độ phân giải, thị sai và đồng trục kính ngắm.', usage: 'Align the optical reticle using a calibrated infinity collimator.' },
      { id: 'f85', cat: 'Quang điện tử', term: 'Boresight Alignment', meaning: 'Căn chỉnh đồng trục quang – cơ', ctx: 'Đảm bảo trục ngắm quang học trùng khớp với trục chuẩn cơ khí và không bị lệch sau thử rung xóc.', usage: 'Boresight shift must stay within ±0.5 MOA after shock testing.' },
      { id: 'f86', cat: 'Quang điện tử', term: 'Phosphor Screen (P43 / P45)', meaning: 'Màn huỳnh quang (xanh lá / trắng)', ctx: 'Lớp phát quang chuyển dòng electron nhân từ MCP thành hình ảnh nhìn thấy trong ống khuếch đại.', usage: 'P45 white phosphor reduces eye fatigue during extended night operation.' },
      { id: 'f87', cat: 'Quang điện tử', term: 'Nitrogen Purge', meaning: 'Nạp khí Nitơ khô chống đọng sương', ctx: 'Thay thế không khí ẩm bên trong thân kính bằng khí Nitơ khô tinh khiết để chống mờ thấu kính ở -10°C.', usage: 'Perform dry nitrogen purge and verify zero leakage at 0.3 bar.' },
      { id: 'f88', cat: 'Quang điện tử', term: 'Clean Bench (Class 100 / ISO 5)', meaning: 'Tủ thổi khí sạch dòng tầng', ctx: 'Khu vực thao tác lắp ghép thấu kính và ống EOP nhằm ngăn bụi sợi lọt vào vùng ngắm Zone 1.', usage: 'All optical sub-assemblies must be mated inside an ISO 5 clean bench.' },
      { id: 'f89', cat: 'Quang điện tử', term: 'Curie Temperature', meaning: 'Nhiệt độ Curie (mất tính áp điện)', ctx: 'Ngưỡng nhiệt độ mà vật liệu gốm áp điện mất phân cực vĩnh viễn; bắt buộc kiểm soát khi hàn điện cực.', usage: 'Keep soldering iron contact below 2 s to avoid exceeding Curie temperature.' },
      { id: 'f90', cat: 'Quang điện tử', term: 'Autogating Power Supply', meaning: 'Nguồn cao áp tự động đóng mở xung cho EOP', ctx: 'Điều biến nhanh điện áp Photocathode giúp ống nhìn đêm giữ độ nét cao ngay cả khi có ánh sáng chói đột ngột.', usage: 'Autogating protects the photocathode from sudden bright muzzle flashes.' },
      { id: 'f91', cat: 'Mạch nguồn / RF / Nhúng', term: 'Return Loss (S11)', meaning: 'Tổn hao phản xạ đầu vào RF', ctx: 'Đo phần công suất phản xạ ngược về nguồn (dB); S11 ≤ -14 dB tương đương VSWR ≤ 1,5.', usage: 'Measured S11 is -18 dB across 2.4–2.5 GHz band.' },
      { id: 'f92', cat: 'Mạch nguồn / RF / Nhúng', term: 'S-Parameters (S11, S21)', meaning: 'Tham số tán xạ mạng cao tần', ctx: 'Bộ thông số đo trên máy VNA mô tả phản xạ (S11/S22) và truyền qua/độ lợi (S21/S12) của mạch RF.', usage: 'Export S21 gain curve from the VNA for KCS acceptance report.' },
      { id: 'f93', cat: 'Mạch nguồn / RF / Nhúng', term: 'Noise Figure (NF)', meaning: 'Hệ số tạp âm tầng thu RF', ctx: 'Mức suy giảm tỷ số SNR khi tín hiệu đi qua tầng khuếch đại đầu vào (LNA); càng nhỏ độ nhạy thu càng cao.', usage: 'Front-end LNA achieves 1.1 dB noise figure at 1.5 GHz.' },
      { id: 'f94', cat: 'Mạch nguồn / RF / Nhúng', term: 'Phase Noise', meaning: 'Nhiễu pha bộ dao động cao tần', ctx: 'Độ bất ổn định ngắn hạn về tần số của bộ dao động nội (LO/VCO), đo bằng dBc/Hz tại độ lệch tần.', usage: 'Low phase noise VCO is critical for narrowband RF receivers.' },
      { id: 'f95', cat: 'Mạch nguồn / RF / Nhúng', term: 'RF Attenuator', meaning: 'Bộ suy hao công suất cao tần', ctx: 'Giảm mức tín hiệu RF theo bước dB cố định để bảo vệ đầu vào máy Spectrum Analyzer / VNA.', usage: 'Always insert a 20 dB power attenuator before measuring a 5 W PA.' },
      { id: 'f96', cat: 'Mạch nguồn / RF / Nhúng', term: 'DC Block', meaning: 'Bộ chặn thành phần một chiều trên đường RF', ctx: 'Tụ nối tiếp cao tần cho sóng RF đi qua nhưng chặn áp DC gây cháy cổng vào máy đo cao tần.', usage: 'Install an inline DC block when probing biased RF amplifier stages.' },
      { id: 'f97', cat: 'Mạch nguồn / RF / Nhúng', term: 'SOLT Calibration', meaning: 'Hiệu chuẩn 4 chuẩn Short–Open–Load–Thru', ctx: 'Quy trình hiệu chuẩn bắt buộc cho máy VNA để loại bỏ suy hao và lệch pha của cáp đo.', usage: 'Perform full 2-port SOLT calibration after changing RF test cables.' },
      { id: 'f98', cat: 'Mạch nguồn / RF / Nhúng', term: 'Smith Chart', meaning: 'Biểu đồ Smith phối hợp trở kháng', ctx: 'Công cụ đồ họa trên VNA giúp tính nhanh giá trị cuộn cảm/tụ điện cho mạch phối hợp trở kháng 50 Ω.', usage: 'Use the Smith chart to design an L-section matching network.' },
      { id: 'f99', cat: 'Mạch nguồn / RF / Nhúng', term: 'Harmonic Distortion', meaning: 'Méo hài bậc cao (2f, 3f)', ctx: 'Tín hiệu bội tần không mong muốn sinh ra do mạch khuếch đại chạy gần vùng bão hòa; cần lọc thông thấp.', usage: 'Second harmonic suppression must exceed 45 dBc at rated output.' },
      { id: 'f100', cat: 'Mạch nguồn / RF / Nhúng', term: 'Common-Mode Choke', meaning: 'Cuộn chặn nhiễu chế độ chung', ctx: 'Linh kiện lọc EMI đặt ngay đầu vào nguồn/cáp tín hiệu để triệt dòng nhiễu chạy cùng chiều trên 2 dây.', usage: 'Adding a common-mode choke reduced conducted EMI by 16 dB.' },
      { id: 'f101', cat: 'Tự động hóa & Số hóa', term: 'SCPI Commands', meaning: 'Bộ lệnh chuẩn điều khiển thiết bị đo lập trình', ctx: 'Giao thức văn bản chuẩn (vd: *IDN?, MEAS:VOLT:DC?) giúp máy tính điều khiển Oscilloscope, PSU, DMM.', usage: 'Send *IDN? via SCPI to log instrument model and serial automatically.' },
      { id: 'f102', cat: 'Tự động hóa & Số hóa', term: 'PyVISA', meaning: 'Thư viện Python giao tiếp thiết bị đo VISA', ctx: 'Công cụ phổ biến nhất để tự động hóa bàn test KCS qua USB/LAN/GPIB và xuất biên bản CSV.', usage: 'PyVISA script reduced per-board test time from 6 minutes to 45 seconds.' },
      { id: 'f103', cat: 'Tự động hóa & Số hóa', term: 'Settling Time', meaning: 'Thời gian ổn định tín hiệu/nguồn', ctx: 'Khoảng thời gian chờ sau khi đổi mức nguồn hoặc chuyển kênh relay trước khi đọc giá trị đo chính xác.', usage: 'Insert a 200 ms settling delay before sampling ADC output.' },
      { id: 'f104', cat: 'Tự động hóa & Số hóa', term: 'ADC Resolution (ENOB)', meaning: 'Độ phân giải & Số bit hiệu dụng bộ chuyển đổi tương tự–số', ctx: 'ENOB phản ánh độ chính xác thực tế của ADC sau khi đã tính nhiễu và méo hài mạch thực.', usage: 'A 12-bit ADC typically delivers 10.5 ENOB under real PCB noise.' },
      { id: 'f105', cat: 'Tự động hóa & Số hóa', term: 'PWM (Pulse Width Modulation)', meaning: 'Điều chế độ rộng xung', ctx: 'Kỹ thuật điều khiển công suất nguồn xung, độ sáng đèn hồng ngoại hoặc tốc độ quạt bằng tỷ số chu kỳ (Duty Cycle).', usage: 'Adjust PWM duty cycle to regulate IR illuminator intensity.' },
      { id: 'f106', cat: 'Tự động hóa & Số hóa', term: 'CRC Checksum', meaning: 'Mã kiểm tra dư vòng chống lỗi dữ liệu', ctx: 'Thuật toán kiểm tra toàn vẹn gói tin truyền thông và bộ nhớ firmware trước khi thực thi.', usage: 'Firmware verifies CRC-32 checksum on boot before entering normal mode.' },
      { id: 'f107', cat: 'Tự động hóa & Số hóa', term: 'Direct Memory Access (DMA)', meaning: 'Truy cập bộ nhớ trực tiếp không qua CPU', ctx: 'Cho phép ngoại vi ADC/UART/SPI truyền dữ liệu tốc độ cao mà không làm nghẽn vi điều khiển.', usage: 'Use DMA circular buffer to sample sensor data at 100 kSPS.' },
      { id: 'f108', cat: 'Tự động hóa & Số hóa', term: 'Firmware Checksum / Version Lock', meaning: 'Khóa phiên bản & mã băm phần mềm nhúng', ctx: 'Ghi nhận mã phiên bản firmware cố định trong đường cơ sở cấu hình (Baseline) phục vụ nghiệm thu KCS.', usage: 'Record SHA-256 firmware hash in the ECO release package.' },
      { id: 'f109', cat: 'Tự động hóa & Số hóa', term: 'Hardware-in-the-Loop (HIL)', meaning: 'Kiểm thử vòng kín phần cứng thực', ctx: 'Mô phỏng tín hiệu cảm biến/môi trường cấp vào bo điều khiển thật để kiểm tra phần mềm nhúng an toàn.', usage: 'HIL bench validates fault recovery without risking live hardware.' },
      { id: 'f110', cat: 'Tự động hóa & Số hóa', term: 'Test Coverage', meaning: 'Độ phủ kiểm thử mạch điện', ctx: 'Tỷ lệ phần trăm nút mạch và chức năng được kiểm tra thực sự bởi bàn test ICT/FCT.', usage: 'Adding 8 test points increased ICT fault coverage from 76% to 94%.' },
      { id: 'f111', cat: 'QA / QC & ESD', term: 'Statistical Process Control (SPC)', meaning: 'Kiểm soát quy trình bằng thống kê', ctx: 'Theo dõi biểu đồ X-bar/R để phát hiện xu hướng trôi thông số sớm trước khi phát sinh hàng lỗi.', usage: 'SPC chart flagged a solder volume drift 2 hours before defects occurred.' },
      { id: 'f112', cat: 'QA / QC & ESD', term: 'Western Electric Rules', meaning: 'Bộ quy tắc phát hiện mất kiểm soát trên biểu đồ SPC', ctx: '4 quy tắc thống kê (như 8 điểm liên tiếp cùng 1 phía) cảnh báo nguyên nhân đặc biệt trên chuyền.', usage: 'Eight consecutive points above centerline triggered an OCAP inspection.' },
      { id: 'f113', cat: 'QA / QC & ESD', term: 'Guardbanding', meaning: 'Đặt ngưỡng kiểm tra nội bộ chặt hơn hợp đồng', ctx: 'Thu hẹp biên độ Đạt nội bộ để bù sai số máy đo và trôi nhiệt, đảm bảo 100% hàng xuất xưởng đạt chuẩn KCS.', usage: 'Apply a 10% guardband on ripple voltage to account for meter uncertainty.' },
      { id: 'f114', cat: 'QA / QC & ESD', term: 'Gage R&R', meaning: 'Đánh giá độ lặp lại & tái lập của hệ thống đo', ctx: 'Xác minh sai số đo đến từ dụng cụ/người đo chiếm dưới 10% dung sai trước khi tin vào số liệu Cpk.', usage: 'Gage R&R study confirmed operator variation is below 8% of tolerance.' },
      { id: 'f115', cat: 'Tiêu chuẩn IPC / MIL', term: 'Bathtub Curve', meaning: 'Đường cong bồn tắm về độ tin cậy', ctx: 'Mô hình 3 giai đoạn hỏng hóc thiết bị: Hỏng sớm (Infant Mortality), Ổn định (Useful Life) và Lão hóa (Wear-out).', usage: '24-hour burn-in screens out infant mortality failures on the bathtub curve.' },
      { id: 'f116', cat: 'Tiêu chuẩn IPC / MIL', term: 'Hi-Pot Test (Dielectric Withstanding)', meaning: 'Thử nghiệm chịu điện áp cao cách điện', ctx: 'Đặt điện áp cao kiểm tra dòng rò và độ bền điện môi giữa khối cao áp/nguồn lưới và vỏ máy.', usage: 'Unit withstood 1.5 kV DC Hi-Pot test for 60 s with leakage < 50 µA.' },
      { id: 'f117', cat: 'Tiêu chuẩn IPC / MIL', term: 'Potting & Vacuum Degassing', meaning: 'Đổ keo cách điện & Hút chân không khử bọt khí', ctx: 'Bọc kín cụm cao áp bằng Epoxy/Silicone và hút chân không để loại bỏ bọt khí gây phóng điện cục bộ.', usage: 'Vacuum degas potting compound at 10 mbar to prevent partial discharge.' },
      { id: 'f118', cat: 'Tiêu chuẩn IPC / MIL', term: 'Partial Discharge (Corona)', meaning: 'Phóng điện cục bộ / Vầng quang cao áp', ctx: 'Tia lửa vi mô bên trong khe khí hoặc góc đồng sắc nhọn làm suy thoái dần lớp cách điện nguồn kV.', usage: 'Rounding high-voltage copper corners eliminated corona inception.' },
      { id: 'f119', cat: 'Tiêu chuẩn IPC / MIL', term: 'Torque Seal (Tamper-Evident Paint)', meaning: 'Sơn niêm phong đầu ốc kiểm tra chống lỏng', ctx: 'Chấm vạch sơn giòn lên ốc cơ–quang sau khi siết lực để phát hiện ngay nếu ốc xoay lỏng sau rung xóc.', usage: 'Apply torque seal stripe to all optical mount screws after final alignment.' },
      { id: 'f120', cat: 'Quản lý sản xuất', term: 'Approved Vendor List (AVL)', meaning: 'Danh mục nhà cung cấp & mã linh kiện đã phê duyệt', ctx: 'Danh sách các mã thay thế tương đương đã qua thử nghiệm độ tin cậy, giúp xử lý nhanh khi IC bị EOL.', usage: 'Maintain at least two qualified alternates per critical IC on the AVL.' }
    ];

    const RANK_LADDER = [
      { rank: 'Thượng úy', stars: '★★★', year: 2025, age: 25, coeff: 5.00, salary: 12650000, yearsToNext: 3, current: true, note: 'Cấp bậc nền tảng — tập trung làm chủ công nghệ lõi Z181 và có sáng kiến Sao Mai.' },
      { rank: 'Đại úy', stars: '★★★★', year: 2028, age: 28, coeff: 5.40, salary: 13662000, yearsToNext: 4, current: false, note: 'Niên hạn 3 năm từ Thượng úy — cột mốc hoàn thành Thạc sĩ & vào quy hoạch chức vụ cơ sở.' },
      { rank: 'Thiếu tá', stars: '★ (1 gạch lớn)', year: 2032, age: 32, coeff: 6.00, salary: 15180000, yearsToNext: 4, current: false, note: 'Niên hạn 4 năm — bước ngoặt cán bộ quản lý cấp Phân xưởng / Phòng kỹ thuật.' },
      { rank: 'Trung tá', stars: '★★ (1 gạch lớn)', year: 2036, age: 36, coeff: 6.60, salary: 16698000, yearsToNext: 4, current: false, note: 'Niên hạn 4 năm — chủ trì đề tài cấp Tổng cục, điều hành dự án lưỡng dụng trọng điểm.' },
      { rank: 'Thượng tá', stars: '★★★ (1 gạch lớn)', year: 2040, age: 40, coeff: 7.30, salary: 18469000, yearsToNext: 4, current: false, note: 'Niên hạn 4 năm — cán bộ chủ chốt cấp Nhà máy / Cơ quan Tổng cục.' },
      { rank: 'Đại tá', stars: '★★★★ (1 gạch lớn)', year: 2044, age: 44, coeff: 8.00, salary: 20240000, yearsToNext: null, current: false, note: 'Niên hạn 4 năm — đỉnh cao sự nghiệp sĩ quan chỉ huy/kỹ thuật.' }
    ];

    const CAREER_MILESTONES = [
      { id: 'c1', pillar: 'Chính trị & Đảng', title: 'Đảng viên hoàn thành tốt/xuất sắc nhiệm vụ hằng năm, giữ vững bản lĩnh chính trị' },
      { id: 'c2', pillar: 'Chính trị & Đảng', title: 'Không vi phạm kỷ luật quân đội, an toàn giao thông và quy định bảo mật thông tin' },
      { id: 'c3', pillar: 'Chuyên môn & Sáng kiến', title: 'Chủ trì hoặc đồng tác giả tối thiểu 1 sáng kiến cải tiến kỹ thuật/năm (hướng tới Giải thưởng Sao Mai / TTST)' },
      { id: 'c4', pillar: 'Chuyên môn & Sáng kiến', title: 'Làm chủ công nghệ lõi tại đơn vị (SMT, mạch cao tần, quang điện tử EOP 2+, QA/QC)' },
      { id: 'c5', pillar: 'Quản lý & Chức vụ', title: 'Phấn đấu vào quy hoạch chức vụ có trần quân hàm cao hơn (Trưởng/Phó bộ phận, Quản đốc...)' },
      { id: 'c6', pillar: 'Quản lý & Chức vụ', title: 'Đạt danh hiệu Chiến sĩ thi đua cơ sở (tạo lợi thế lớn xét thăng quân hàm trước thời hạn)' },
      { id: 'c7', pillar: 'Học vấn & Chuyển đổi số', title: 'Học nâng cao trình độ (Thạc sĩ kỹ thuật/Quản lý công nghiệp hoặc chứng chỉ chuyên sâu)' },
      { id: 'c8', pillar: 'Học vấn & Chuyển đổi số', title: 'Đọc hiểu thành thạo tài liệu kỹ thuật/datasheet tiếng Anh và ứng dụng công cụ số hóa sản xuất' }
    ];

    const RISK_PROFILES = {
      conservative: [
        { name: 'Tiền gửi tiết kiệm ngân hàng', pct: 55, color: 'bg-olive-700', desc: 'An toàn cao, thanh khoản nhanh, chia nhiều sổ kỳ hạn 6–12 tháng.' },
        { name: 'Vàng nhẫn 9999 tích sản', pct: 25, color: 'bg-brass-500', desc: 'Phòng ngừa lạm phát dài hạn, mua đều định kỳ không lướt sóng.' },
        { name: 'Chứng chỉ quỹ mở / ETF VN30', pct: 15, color: 'bg-emerald-600', desc: 'Tăng trưởng theo nền kinh tế Việt Nam, không cần tự chọn cổ phiếu.' },
        { name: 'Cổ phiếu blue-chip cổ tức', pct: 5, color: 'bg-sky-600', desc: 'Tỷ trọng nhỏ các doanh nghiệp đầu ngành trả cổ tức tiền mặt đều.' }
      ],
      balanced: [
        { name: 'Tiền gửi tiết kiệm ngân hàng', pct: 30, color: 'bg-olive-700', desc: 'Giữ lớp đệm an toàn và sẵn sàng cơ hội giải ngân khi thị trường điều chỉnh sâu.' },
        { name: 'Vàng nhẫn 9999 tích sản', pct: 20, color: 'bg-brass-500', desc: 'Cân bằng rủi ro vĩ mô và tỷ giá trong dài hạn.' },
        { name: 'Chứng chỉ quỹ mở / ETF VN30', pct: 35, color: 'bg-emerald-600', desc: 'Trụ cột sinh lời chính bằng DCA tự động hàng tháng, rất hợp người bận việc đơn vị.' },
        { name: 'Cổ phiếu blue-chip cổ tức', pct: 15, color: 'bg-sky-600', desc: 'Tích sản 3–5 mã cơ bản tốt (ngân hàng, công nghệ, tiêu dùng thiết yếu).' }
      ],
      growth: [
        { name: 'Tiền gửi tiết kiệm ngân hàng', pct: 15, color: 'bg-olive-700', desc: 'Chỉ giữ phần thanh khoản tối thiểu ngoài quỹ dự phòng 6 tháng.' },
        { name: 'Vàng nhẫn 9999 tích sản', pct: 15, color: 'bg-brass-500', desc: 'Tài sản phòng thủ giảm rung lắc cho danh mục.' },
        { name: 'Chứng chỉ quỹ mở / ETF VN30', pct: 45, color: 'bg-emerald-600', desc: 'Tối đa hóa hiệu ứng lãi kép trong khung thời gian 10–15 năm của tuổi 25–30.' },
        { name: 'Cổ phiếu blue-chip cổ tức', pct: 25, color: 'bg-sky-600', desc: 'Đòi hỏi tự đọc báo cáo tài chính cơ bản vào cuối tuần, kiên định nắm giữ dài hạn.' }
      ]
    };

    const SCAM_CHECKS = [
      { id: 's1', text: 'Được cấp phép hợp pháp bởi cơ quan quản lý Việt Nam (Ngân hàng Nhà nước, Ủy ban Chứng khoán Nhà nước).' },
      { id: 's2', text: 'Không cam kết "lãi suất chắc chắn 20–30%/năm" hoặc "không bao giờ lỗ" và không yêu cầu lôi kéo người mới.' },
      { id: 's3', text: 'Tiền nằm trên tài khoản chính chủ của mình, có thể rút thanh khoản rõ ràng mà không phải nạp thêm "phí mở khóa".' },
      { id: 's4', text: 'Sử dụng 100% tiền nhàn rỗi (sau khi đã có đủ quỹ dự phòng 6 tháng), tuyệt đối không vay mượn hay dùng margin.' },
      { id: 's5', text: 'Không tốn thời gian canh bảng trong giờ hành chính, không vi phạm quy định kỷ luật của Quân đội.' }
    ];
