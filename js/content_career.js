// La Bàn Sĩ Quan Trẻ — Z181 (v12) · Deep Career, Gray-Zone Leadership, Defense Q&A & IMRaD Content
// ==================== 15 TIERED DEFENSE Q&A (GIẢI THƯỞNG SAO MAI / TTST) ====================
const DEFENSE_QA = [
  // Tier 1: Tính mới & Cơ sở khoa học
  {
    tier: 'science', tierLabel: 'Tính mới & Khoa học',
    q: '1. Điểm mới cốt lõi của sáng kiến này so với quy trình hiện tại tại Z181 là gì?',
    script: '"Thưa Hội đồng, điểm mới của giải pháp không nằm ở việc thay thế thiết bị đắt tiền mà ở [cơ chế cải tiến cụ thể]. So với quy trình cũ mất [X phút] với tỷ lệ lỗi [Y%], giải pháp mới chuẩn hóa thao tác bằng [đồ gá/thuật toán], giúp rút ngắn còn [X2 phút] và giảm tỷ lệ lỗi xuống [Y2%], đã được kiểm chứng trên [N mẫu] thực tế."',
    pitfall: 'Tránh kể lể quá dài về lý thuyết nền hoặc nói chung chung "nhanh hơn, tốt hơn" mà không có bảng đối chứng Trước – Sau.'
  },
  {
    tier: 'science', tierLabel: 'Tính mới & Khoa học',
    q: '2. Cơ sở khoa học hoặc tiêu chuẩn kỹ thuật nào chứng minh thông số bạn chọn là tối ưu?',
    script: '"Thưa Hội đồng, các thông số giới hạn được tính toán dựa trên tiêu chuẩn [IPC-A-610 Class 3 / IPC-2221 / MIL-STD-810H], sau đó nhóm tiến hành thực nghiệm ma trận (DoE) với 3 mức thông số trên [N] mẫu để chọn ra vùng làm việc có chỉ số năng lực quy trình Cpk ≥ 1,33."',
    pitfall: 'Tránh trả lời "do kinh nghiệm làm nhiều nên chọn vậy" — Hội đồng khoa học luôn đánh giá cao tính quy chuẩn và thực nghiệm có đối chứng.'
  },
  {
    tier: 'science', tierLabel: 'Tính mới & Khoa học',
    q: '3. Giải pháp này có trùng lặp với các sáng kiến trước đây trong Tổng cục hoặc trên thị trường không?',
    script: '"Thưa Hội đồng, nhóm đã rà soát các thiết bị thương mại và sáng kiến cùng lĩnh vực. Thiết bị nhập ngoại có giá [X trăm triệu] và không tương thích trực tiếp với cụm khí tài đặc thù của Z181. Sáng kiến này tối ưu riêng cho kết cấu/dây chuyền hiện hữu tại Nhà máy, chủ động 100% mã nguồn và đồ gá."',
    pitfall: 'Không phủ nhận giải pháp thương mại; hãy nhấn mạnh yếu tố "tùy biến đặc thù khí tài", "tự chủ làm chủ" và "chi phí chỉ bằng 1/10".'
  },
  {
    tier: 'science', tierLabel: 'Tính mới & Khoa học',
    q: '4. Độ lặp lại và độ chính xác của kết quả đo kiểm có đáng tin cậy về mặt thống kê không?',
    script: '"Thưa Hội đồng, toàn bộ số liệu được đo bằng thiết bị [tên máy] còn hạn hiệu chuẩn, lặp lại trên [30+ mẫu] thuộc [3 ca sản xuất khác nhau] do 2 kỹ thuật viên độc lập thực hiện. Độ lệch chuẩn nằm gọn trong dung sai thiết kế, không phải kết quả ngẫu nhiên trên 1–2 mẫu lẻ."',
    pitfall: 'Đừng chỉ đưa kết quả của 1 mẫu thí nghiệm đẹp nhất (cherry-picking) — rất dễ bị Hội đồng hỏi xoáy về tính ổn định.'
  },
  {
    tier: 'science', tierLabel: 'Tính mới & Khoa học',
    q: '5. Giới hạn áp dụng của giải pháp ở đâu? Trường hợp nào không dùng được?',
    script: '"Thưa Hội đồng, giải pháp hiện tối ưu cho dải sản phẩm [X] với công suất/tần số đến [Y]. Với các bo mạch mật độ siêu cao [Z], cần nâng cấp thêm [bộ phận A] — đây cũng là hướng phát triển giai đoạn 2 của nhóm."',
    pitfall: 'Nhận thức rõ giới hạn kỹ thuật thể hiện sự chín chắn khoa học; đừng bao giờ tuyên bố sáng kiến "dùng được cho mọi loại sản phẩm".'
  },
  // Tier 2: Độ tin cậy, Môi trường & Sản xuất loạt
  {
    tier: 'reliability', tierLabel: 'Độ tin cậy & Sản xuất loạt',
    q: '6. Giải pháp có ảnh hưởng đến độ tin cậy, độ bền môi trường (rung xóc, nhiệt ẩm) của khí tài không?',
    script: '"Thưa Hội đồng, nhóm đã phối hợp QA/QC chạy thử nghiệm mẫu sau cải tiến qua chu kỳ nhiệt [-10°C đến +55°C], thử rung xóc và kiểm tra ngoại quan IPC Class 3. 100% mẫu đạt chỉ tiêu kỹ thuật và không phát sinh suy hao hay ứng suất phụ."',
    pitfall: 'Tuyệt đối không trả lời "chắc là không ảnh hưởng" khi chưa có biên bản kiểm chứng thực tế.'
  },
  {
    tier: 'reliability', tierLabel: 'Độ tin cậy & Sản xuất loạt',
    q: '7. Giải pháp có làm thay đổi cấu hình thiết kế gốc (Configuration) hoặc ảnh hưởng hồ sơ nghiệm thu KCS không?',
    script: '"Thưa Hội đồng, sáng kiến tập trung tối ưu công nghệ chế tạo/kiểm thử (hoặc đã lập đầy đủ hồ sơ ECO trình phê duyệt), giữ nguyên 100% chỉ tiêu chiến-kỹ thuật và giao diện cơ-điện của khí tài gốc, thuận lợi hoàn toàn cho đại diện quân sự KCS nghiệm thu."',
    pitfall: 'Bỏ qua yếu tố KCS và ECO là điểm trừ lớn nhất khi bảo vệ đề tài tại các nhà máy CNQP.'
  },
  {
    tier: 'reliability', tierLabel: 'Độ tin cậy & Sản xuất loạt',
    q: '8. Nếu linh kiện chính trong sáng kiến bị đứt gãy nguồn cung hoặc EOL thì xử lý thế nào?',
    script: '"Thưa Hội đồng, ngay khi thiết kế BOM cho đồ gá/mạch cải tiến, nhóm đã chọn linh kiện phổ thông dễ mua trong nước và chuẩn bị sẵn 02 mã tương đương (AVL) có thể thay thế pin-to-pin trong vòng 48 giờ mà không phải sửa lại mạch in."',
    pitfall: 'Tránh phụ thuộc duy nhất vào 1 module đắt tiền hoặc khó đặt hàng từ nước ngoài.'
  },
  {
    tier: 'reliability', tierLabel: 'Độ tin cậy & Sản xuất loạt',
    q: '9. Công nhân mới ở phân xưởng khác có dễ vận hành, bảo dưỡng và không gây sai lỗi không?',
    script: '"Thưa Hội đồng, nhóm đã thiết kế chốt định vị chống lắp ngược (Poka-Yoke), kèm bảng hướng dẫn thao tác chuẩn 1 trang (SOP có ảnh chụp) và đã chạy thử thực tế với 2 công nhân mới: chỉ cần 15 phút hướng dẫn là thao tác đạt chuẩn 100%."',
    pitfall: 'Sáng kiến mà chỉ có tác giả mới biết cách vận hành sẽ bị Hội đồng đánh giá thấp về tính thực tiễn.'
  },
  {
    tier: 'reliability', tierLabel: 'Độ tin cậy & Sản xuất loạt',
    q: '10. Rủi ro lớn nhất khi đưa vào sản xuất hàng loạt là gì và bạn dự phòng ra sao?',
    script: '"Thưa Hội đồng, rủi ro lớn nhất là hao mòn cơ khí tại [đầu kim Pogo Pin / chốt gá] sau khoảng [50.000] chu kỳ. Nhóm đã thiết kế cụm này dạng module tháo lắp nhanh, chi phí thay thế chỉ [X trăm nghìn] và đã đưa lịch kiểm tra định kỳ vào sổ bảo dưỡng phân xưởng."',
    pitfall: 'Đừng nói "không có rủi ro nào" — chủ động chỉ ra rủi ro nhỏ kèm phương án bảo trì cho thấy tư duy quản trị chuyên nghiệp.'
  },
  // Tier 3: Hiệu quả kinh tế, ROI & Nhân rộng
  {
    tier: 'economics', tierLabel: 'Kinh tế, ROI & Nhân rộng',
    q: '11. Tổng chi phí chế tạo là bao nhiêu và sau bao lâu thì hoàn vốn (ROI)?',
    script: '"Thưa Hội đồng, tổng chi phí vật tư và gia công là [X triệu đ]. Với mức tiết kiệm [Y giờ công] và giảm phế phẩm [Z triệu đ/lô] trên [N lô/năm], giá trị làm lợi năm đầu đạt [M triệu đ] — hoàn vốn ngay sau [K tháng] triển khai."',
    pitfall: 'Quên không tính chi phí giờ công chế tạo hoặc phóng đại sản lượng dự kiến để thổi phồng ROI.'
  },
  {
    tier: 'economics', tierLabel: 'Kinh tế, ROI & Nhân rộng',
    q: '12. Nếu sản lượng đơn hàng năm tới giảm một nửa, sáng kiến có còn hiệu quả không?',
    script: '"Thưa Hội đồng, ngay cả ở kịch bản thận trọng khi sản lượng chỉ đạt 50% kế hoạch, thời gian hoàn vốn vẫn dưới [12 tháng]. Quan trọng hơn, lợi ích về giảm lỗi lặp lại và giảm thời gian sửa chữa bảo hành vẫn mang lại giá trị trực tiếp cho uy tín sản phẩm Z181."',
    pitfall: 'Nên tính sẵn 1 dòng "kịch bản thận trọng 50% sản lượng" trong bảng tính ROI để chủ động trả lời câu này.'
  },
  {
    tier: 'economics', tierLabel: 'Kinh tế, ROI & Nhân rộng',
    q: '13. Có cần mua thêm thiết bị đắt tiền hay dừng chuyền sản xuất để lắp đặt không?',
    script: '"Thưa Hội đồng, giải pháp tận dụng 100% hạ tầng và thiết bị đo sẵn có tại phân xưởng. Việc lắp đặt và chuyển giao thực hiện ngoài giờ chạy chuyền (hoặc trong lúc đổi mã hàng), hoàn toàn không làm gián đoạn tiến độ sản xuất."',
    pitfall: 'Các sáng kiến đòi hỏi đầu tư vốn lớn hoặc dừng chuyền dài ngày rất khó được thông qua ở cấp Nhà máy.'
  },
  {
    tier: 'economics', tierLabel: 'Kinh tế, ROI & Nhân rộng',
    q: '14. Khả năng nhân rộng sang các dây chuyền khác hoặc hàng kinh tế lưỡng dụng ra sao?',
    script: '"Thưa Hội đồng, cấu trúc đồ gá/quy trình được mô-đun hóa. Chỉ cần thay mặt nạ định vị (chi phí dưới 15%) là có thể áp dụng ngay cho [3 dòng sản phẩm lưỡng dụng khác] của Nhà máy, giúp nhân gấp 3 lần giá trị làm lợi."',
    pitfall: 'Nhấn mạnh được tính lưỡng dụng (vừa phục vụ quốc phòng vừa tối ưu giá thành hàng kinh tế) là điểm cộng rất lớn.'
  },
  {
    tier: 'economics', tierLabel: 'Kinh tế, ROI & Nhân rộng',
    q: '15. Có thể phát triển đề tài này thành bài báo khoa học hoặc dự thi Giải thưởng TTST toàn quân không?',
    script: '"Thưa Hội đồng, với bộ số liệu thực nghiệm đối chứng trước–sau đã chuẩn hóa, nhóm đã xây dựng đề cương bài báo chuẩn IMRaD dự kiến gửi Tạp chí CNQP & Kinh tế, đồng thời tiếp tục mở rộng tự động hóa thu thập dữ liệu để hoàn thiện hồ sơ dự thi Tuổi trẻ Sáng tạo cấp Tổng cục."',
    pitfall: 'Thể hiện tầm nhìn kế thừa dài hạn giúp Hội đồng đánh giá cao tiềm năng phát triển của sĩ quan trẻ.'
  }
];

// ==================== 100-POINT INNOVATION SELF-ASSESSMENT RUBRIC ====================
const INNO_RUBRIC_ITEMS = [
  { key: 'novelty', label: '1. Tính mới & Sáng tạo kỹ thuật', max: 20, hint: 'Giải quyết nút thắt thực tế tại Z181, không sao chép nguyên bản, có yếu tố tự chủ công nghệ.' },
  { key: 'feasibility', label: '2. Tính khả thi & Khả năng áp dụng', max: 20, hint: 'Đã chế thử mẫu thành công, có SOP 1 trang, công nhân mới vận hành được ngay không cần thiết bị đắt tiền.' },
  { key: 'reliability', label: '3. Độ tin cậy, An toàn & Chuẩn QA/KCS', max: 20, hint: 'Có biên bản đo kiểm bằng thiết bị còn hạn hiệu chuẩn, không ảnh hưởng độ bền môi trường/bảo mật.' },
  { key: 'roi', label: '4. Giá trị làm lợi (ROI) & Khả năng nhân rộng', max: 20, hint: 'Bảng tính giờ công/phế phẩm minh bạch, hoàn vốn < 12 tháng, nhân rộng được sang sản phẩm lưỡng dụng.' },
  { key: 'presentation', label: '5. Hồ sơ thuyết minh & Kỹ năng bảo vệ 10 phút', max: 20, hint: 'Có bảng đối chứng Trước–Sau, ảnh chụp/video mẫu thật, tập dượt đủ 15 câu hỏi phản biện.' }
];

// ==================== 8 LEADERSHIP PLAYBOOKS (4 CORE + 4 VERBATIM DIALOGUE SCRIPTS v12) ====================
const LEADERSHIP_PLAYBOOK = [
  {
    id: 'lp_m1',
    title: '1. Họp giao ban đầu ca 15 phút (Stand-up 3 Câu hỏi)',
    summary: 'Giữ nhịp phân xưởng gọn, nhanh, tập trung tháo gỡ nút thắt thay vì báo cáo dài dòng.',
    steps: [
      'Phút 0–4 (Nhìn lại ca trước): Chốt đúng 2 số liệu: % hoàn thành kế hoạch và tỷ lệ lỗi FPY (lỗi gì chiếm cao nhất?).',
      'Phút 4–10 (Chốt mục tiêu hôm nay): Phân công rõ mã hàng, số lượng, người chịu trách nhiệm từng bàn/máy (4 Rõ).',
      'Phút 10–15 (Tháo gỡ vướng mắc): Chốt ngay các điểm nghẽn về vật tư, thiết bị đo, tem hiệu chuẩn hoặc cần hỗ trợ từ Phòng Kỹ thuật.'
    ],
    antiPattern: 'Tránh biến giao ban đầu ca thành buổi phê bình cá nhân kéo dài 40 phút làm tụt năng lượng cả tổ.'
  },
  {
    id: 'lp_m2',
    title: '2. Dẫn dắt QNCN & Công nhân bậc cao (Uy tín bằng chuyên môn)',
    summary: 'Chuyển từ "quản lý bằng quân hàm" sang "dẫn dắt bằng sự công bằng, minh bạch và giải quyết vấn đề".',
    steps: [
      'Công khai bảng định mức và độ phức tạp công đoạn để thợ giỏi thấy sự ghi nhận công bằng khi gánh việc khó.',
      'Áp dụng chu trình kèm cặp 4 bước cho thợ trẻ: Làm mẫu → Làm cùng → Quan sát họ làm → Giao độc lập & hậu kiểm.',
      'Biến kinh nghiệm tay nghề của thợ lâu năm thành SOP ảnh chụp (ghi tên người đóng góp) để tập thể cùng hưởng lợi.'
    ],
    antiPattern: 'Tránh tự ôm việc khó làm thay cho nhanh — điều này khiến bạn kiệt sức và tổ không bao giờ tự vận hành được.'
  },
  {
    id: 'lp_m3',
    title: '3. Bảo dưỡng phòng ngừa (TPM) & Kiểm soát thiết bị đo',
    summary: 'Chặn đứng sự cố dừng máy đột ngột giữa đợt cao điểm giao hàng.',
    steps: [
      'Lập checklist vệ sinh & kiểm tra đầu ca 5 phút cho máy in kem, máy gắp SMT, lò reflow và trạm kiểm tra ESD.',
      'Theo dõi bảng hạn hiệu chuẩn (Calibration) của toàn bộ máy đo với cảnh báo đỏ trước 30 ngày.',
      'Ghi nhật ký mọi sự cố nhỏ (như kẹt feeder, lệch camera) để bảo dưỡng định kỳ cuối tuần thay vì đợi hỏng hẳn.'
    ],
    antiPattern: 'Tránh tư duy "chạy cố cho xong lô này rồi sửa" — chi phí dừng chuyền khẩn cấp luôn gấp 5 lần bảo dưỡng định kỳ.'
  },
  {
    id: 'lp_m4',
    title: '4. Cân bằng Tiến độ & Chất lượng hàng Lưỡng dụng',
    summary: 'Đáp ứng áp lực tiến độ của cả nhiệm vụ quốc phòng lẫn đơn hàng thương mại mà không đánh đổi chuẩn mực.',
    steps: [
      'Khi gấp tiến độ, chỉ tối ưu phần không làm giảm chất lượng: chạy song song 2 bàn test, chuẩn bị kitting ngoại tuyến, tăng ca có kiểm soát mệt mỏi.',
      'Giữ cứng các chốt chất lượng (Quality Gates): SPI, AOI, hiệu chuẩn thiết bị đo và thử nghiệm môi trường bắt buộc.',
      'Báo cáo sớm theo chuẩn BLUF kèm 2 phương án đánh đổi rõ ràng (Thời gian vs Chi phí) để Chỉ huy ra quyết định kịp thời.'
    ],
    antiPattern: 'Tuyệt đối không cắt bỏ bước kiểm tra độ bền môi trường hoặc tự ý thay linh kiện chưa qua ECO để chạy kịp tiến độ.'
  },
  {
    id: 'lp_m5',
    title: '5. Kịch bản hội thoại: Góp ý thợ bậc cao không gây tự ái',
    summary: 'Giữ vững chuẩn kỹ thuật IPC/ESD khi thợ lớn tuổi bỏ qua một bước thao tác theo thói quen cũ.',
    steps: [
      'Bước 1 (Mở lời riêng, tôn trọng): "Chú/Anh ơi, cháu nhờ chú xem giúp lô mạch mới này chút — tay nghề hàn của chú rất chắc, nhưng mạch 6 lớp lần này pad mỏng hơn lô cũ nhiều."',
      'Bước 2 (Chuyển trọng tâm sang dữ liệu): "Cháu vừa soi kính hiển vi thấy nhiệt 380°C làm lớp keo pad hơi sẫm, nếu đi qua bài thử sốc nhiệt KCS dễ bị bong. Chú cháu mình thử hạ 330°C trên 2 bo xem độ bám thiếc thế nào ạ?"',
      'Bước 3 (Chốt đồng thuận): "May có chú thử trực tiếp nên cả tổ yên tâm làm theo. Cháu xin phép ghi chú ý này vào hướng dẫn ca để mấy em mới không làm cháy pad."'
    ],
    antiPattern: 'Không nói "Chú làm sai quy trình rồi, phải làm đúng văn bản" trước mặt thợ trẻ.'
  },
  {
    id: 'lp_m6',
    title: '6. Kịch bản hội thoại: Đàm phán tiến độ với Phòng Kinh doanh',
    summary: 'Bảo vệ chốt chất lượng mà vẫn thể hiện tinh thần đồng hành cùng đơn hàng kinh tế của Nhà máy.',
    steps: [
      'Bước 1 (Ghi nhận mục tiêu chung): "Bên kỹ thuật rất hiểu đơn hàng này cần giao đúng thứ Sáu để giữ uy tín với đối tác."',
      'Bước 2 (Nêu rủi ro bằng con số): "Nếu bỏ bước chạy rà nhiệt 4 giờ, xác suất lỗi bảo hành ngoài thực địa tăng từ 0,5% lên 4% — chi phí cử người đi đổi trả sẽ ăn hết biên lợi nhuận của đơn hàng."',
      'Bước 3 (Đưa phương án thay thế): "Thay vì bỏ test, tổ kỹ thuật sẽ chia 2 ca chạy song song 2 tủ nhiệt ngay tối nay để sáng thứ Sáu vẫn kịp xuất đủ 100% hàng đạt chuẩn."'
    ],
    antiPattern: 'Tránh trả lời cộc lốc "Quy trình quy định thế, không kịp thì chịu" gây chia rẽ giữa khối Kỹ thuật và Kinh doanh.'
  },
  {
    id: 'lp_m7',
    title: '7. Kịch bản hội thoại: Bảo vệ phương án kỹ thuật khi Chỉ huy nghi ngại',
    summary: 'Thuyết phục cấp trên bằng dữ liệu đối chứng và phương án kiểm soát rủi ro khi đề xuất giải pháp mới.',
    steps: [
      'Bước 1 (Lắng nghe trọn vẹn lo ngại): "Báo cáo Thủ trưởng, băn khoăn của Thủ trưởng về độ bền đầu kim đồ gá khi chạy loạt là hoàn toàn xác đáng."',
      'Bước 2 (Đưa bằng chứng định lượng): "Nhóm đã chạy thử 100 bo đối chứng, độ lặp lại Cpk đạt 1,45 và chi phí thay thế cụm đầu kim sau 50.000 chu kỳ chỉ 600 nghìn đồng."',
      'Bước 3 (Đề xuất thí điểm an toàn): "Đề nghị Thủ trưởng cho phép áp dụng song song trên 1 lô 50 bo đầu tiên, giữ nguyên bàn đo cũ làm dự phòng; nếu đạt 100% mới chuyển sang áp dụng chính thức."'
    ],
    antiPattern: 'Không tranh luận hơn thua trực diện hoặc tỏ thái độ phòng thủ khi bị Chỉ huy chất vấn.'
  },
  {
    id: 'lp_m8',
    title: '8. Kịch bản bàn giao công việc gọn gàng khi đi học Cao học / Công tác',
    summary: 'Đảm bảo dây chuyền chạy trơn tru khi vắng mặt — thước đo trưởng thành của cán bộ quy hoạch.',
    steps: [
      'Lập Bảng bàn giao 1 trang gồm: 3 việc đang mở (trạng thái + hạn chốt), danh sách đầu mối liên hệ, và vị trí file SOP/ECO trên máy nội bộ.',
      'Chạy thử bàn giao trước 2 ngày cùng người nhận thay (kỹ sư trẻ hoặc tổ trưởng) để xử lý mọi điểm chưa rõ.',
      'Báo cáo Chỉ huy phòng xác nhận danh mục đã bàn giao và khung giờ có thể liên hệ khẩn ngoài giờ học.'
    ],
    antiPattern: 'Tránh để công việc tồn đọng chỉ nằm trong đầu hoặc laptop cá nhân khiến tổ bị động khi bạn vắng mặt.'
  }
];

// ==================== 6 GRAY-ZONE LEADERSHIP DILEMMAS (v12 — MULTI-AXIS TRADE-OFFS) ====================
const GRAY_ZONE_SCENARIOS = [
  {
    id: 'gz1',
    isGrayZone: true,
    title: 'Vùng xám 1: Lô hàng kinh tế gấp giao lúc 17h nhưng 1 thông số phụ nằm sát ngưỡng trên (Cpk = 1,05)',
    context: 'Toàn bộ 200 bo dân sự đều nằm trong ngưỡng USL/LSL (100% Pass), nhưng điện áp gợn sóng (Ripple) có xu hướng tiệm cận sát biên trên 48 mV (ngưỡng 50 mV). Khách hàng cần giao gấp chiều nay để kịp lắp ráp.',
    step2: 'Sau 24h: Mở phiếu phân tích SPC kiểm tra lô tụ lọc đầu ra vừa nhập và đặt ngưỡng cảnh báo nội bộ (Guardband) tại 42 mV để không bao giờ sát biên mới phát hiện.',
    options: [
      {
        text: 'Cho xuất lô hàng đúng hẹn vì 100% vẫn nằm trong giới hạn hợp đồng, đồng thời ghi chú theo dõi nội bộ cho lô sau.',
        best: false,
        tradeoff: 'Tiến độ: Cao | Chất lượng dài hạn: Rủi ro (trôi nhiệt sẽ vượt 50 mV) | Uy tín: Nguy cơ bảo hành',
        feedback: 'Đúng về mặt giấy tờ hợp đồng nhưng rủi ro cao khi sản phẩm chạy thực tế ở nhiệt độ cao hơn phòng thí nghiệm (tụ tăng ESR → Ripple vượt 50 mV).'
      },
      {
        text: 'Đề xuất Chỉ huy tách lô: xuất trước 120 bo có Ripple ≤ 42 mV để khách kịp lắp dây chuyền, giữ lại 80 bo sát biên kiểm tra tụ lọc & thử nhiệt nhanh trong đêm rồi giao bổ sung sáng mai.',
        best: true,
        tradeoff: 'Tiến độ: Đáp ứng 80% | Chất lượng: An toàn cao | Uy tín đối tác: Rất tốt nhờ minh bạch',
        feedback: 'Tư duy quản trị rủi ro sắc bén (Partial Shipment + Guardbanding): Vừa cứu tiến độ đối tác, vừa chặn đứng rủi ro hỏng hàng loạt ngoài hiện trường.'
      },
      {
        text: 'Giữ lại toàn bộ 200 bo để tìm nguyên nhân gốc xong mới giao dù trễ hợp đồng 3 ngày.',
        best: false,
        tradeoff: 'Tiến độ: Chậm nặng | Chất lượng: Tuyệt đối | Uy tín kinh doanh: Bị phạt hợp đồng',
        feedback: 'An toàn tuyệt đối nhưng cứng nhắc — 120 bo có biên độ dự trữ lớn hoàn toàn đủ điều kiện giao trước để giảm thiệt hại cho Nhà máy.'
      }
    ]
  },
  {
    id: 'gz2',
    isGrayZone: true,
    title: 'Vùng xám 2: Hai thợ giỏi trong tổ bất đồng kịch liệt về cách căn chỉnh đồ gá quang học',
    context: 'Bác A (thợ bậc 6, kinh nghiệm 20 năm) và anh B (kỹ sư trẻ mới về, giỏi phần mềm đo) cãi nhau căng thẳng vì mỗi người tin cách căn chỉnh của mình nhanh và chuẩn hơn, làm chậm tiến độ cả tổ.',
    step2: 'Sau 24h: Chuẩn hóa quy trình kết hợp (thao tác tay nhanh của bác A + bước kiểm chứng số liệu tự động của anh B) thành SOP chính thức có ghi tên đồng tác giả cả hai.',
    options: [
      {
        text: 'Đứng về phía kỹ sư trẻ vì cách đo bằng phần mềm hiện đại và có số liệu rõ ràng hơn.',
        best: false,
        tradeoff: 'Tiến độ: Trung bình | Chất lượng: Tốt | Uy tín đội ngũ: Mất lòng thợ lâu năm',
        feedback: 'Dễ chia rẽ thế hệ trong phân xưởng; bỏ phí kinh nghiệm xử lý cơ khí tinh tế của thợ bậc cao.'
      },
      {
        text: 'Tạm dừng tranh luận, cho cả hai chạy thử nghiệm đối chứng (Gage R&R rút gọn) trên cùng 10 mẫu giống nhau để đo thời gian và độ lệch thực tế, rồi ghép ưu điểm của cả hai vào SOP.',
        best: true,
        tradeoff: 'Tiến độ: Tốn 2 giờ test | Chất lượng: Tối ưu nhất | Uy tín đội ngũ: Đoàn kết & nể phục',
        feedback: 'Đỉnh cao lãnh đạo kỹ thuật: Dùng thực nghiệm khách quan hóa giải xung đột cái tôi và chuyển thành tài sản quy trình của tập thể.'
      },
      {
        text: 'Chia đôi lô hàng: ai thích làm theo cách của mình thì tự làm miễn ra sản phẩm đạt.',
        best: false,
        tradeoff: 'Tiến độ: Nhanh trước mắt | Chất lượng: Mất đồng nhất lô | Uy tín đội ngũ: Tạm yên bề mặt',
        feedback: 'Vi phạm nguyên tắc chuẩn hóa sản xuất (Standard Work); gây biến động độ lệch chuẩn lớn giữa các sản phẩm trong cùng lô.'
      }
    ]
  },
  {
    id: 'gz3',
    isGrayZone: true,
    title: 'Vùng xám 3: Đề xuất sáng kiến của bạn bị trùng một phần ý tưởng với đề tài năm trước của cán bộ phòng bạn',
    context: 'Bạn đã làm xong 70% mẫu thử đồ gá kiểm tra tự động thì biết Phó phòng bên cạnh từng nộp một sáng kiến tương tự năm ngoái (nhưng hiện ít dùng vì thao tác chậm).',
    step2: 'Sau 24h: Lưu hồ sơ đối chứng thông số rõ ràng giữa Phiên bản 1 (tiền nhiệm) và Phiên bản 2 (cải tiến nâng cấp) để Hội đồng thấy rõ tính kế thừa và giá trị gia tăng.',
    options: [
      {
        text: 'Âm thầm nộp riêng hồ sơ của mình và nhấn mạnh phiên bản cũ bị lỗi, chậm để nổi bật hơn.',
        best: false,
        tradeoff: 'Tiến độ: Nhanh | Chất lượng: Tốt | Uy tín nội bộ: Xung đột lãnh đạo phòng bạn',
        feedback: 'Rất dễ tạo mâu thuẫn nội bộ không đáng có và bị Hội đồng Khoa học đánh giá thiếu tính kế thừa, đoàn kết.'
      },
      {
        text: 'Chủ động sang trao đổi trực tiếp với anh ấy, trân trọng nền tảng cũ, trình bày phần nâng cấp tự động hóa của mình và đề xuất đứng tên đồng tác giả hoặc ghi rõ kế thừa phát triển giai đoạn 2.',
        best: true,
        tradeoff: 'Tiến độ: Rất thuận lợi | Chất lượng: Kế thừa sâu | Uy tín nội bộ: Ghi điểm cực lớn',
        feedback: 'Bản lĩnh sĩ quan trưởng thành: Vừa giữ được tính mới thực chất, vừa có thêm người ủng hộ uy tín trong Hội đồng Khoa học.'
      },
      {
        text: 'Hủy bỏ toàn bộ công sức 70% để chuyển sang nghĩ một đề tài hoàn toàn khác cho an toàn.',
        best: false,
        tradeoff: 'Tiến độ: Lãng phí lớn | Chất lượng: Mất giải pháp hay | Uy tín: An toàn thụ động',
        feedback: 'Lãng phí nguồn lực thực tế của đơn vị trong khi hoàn toàn có thể nâng cấp thành giải pháp thế hệ 2 hiệu quả hơn.'
      }
    ]
  },
  {
    id: 'gz4',
    isGrayZone: true,
    title: 'Vùng xám 4: Tổ sản xuất đã tăng ca 4 tối liên tiếp, Chỉ huy hỏi có thể chạy thêm Chủ nhật để về đích sớm 2 ngày không',
    context: 'Nhiệm vụ quốc phòng vẫn đang đúng tiến độ (không bị chậm), nhưng nếu tăng ca thêm Chủ nhật sẽ vượt tiến độ 2 ngày để lập thành tích thi đua. Tuy nhiên tỷ lệ lỗi hàn tay chiều thứ Sáu vừa tăng nhẹ từ 0,8% lên 1,9%.',
    step2: 'Sau 24h: Đưa biểu đồ tương quan Giờ tăng ca vs. Tỷ lệ lỗi FPY vào báo cáo tuần để chuẩn hóa ngưỡng tăng ca an toàn của phân xưởng.',
    options: [
      {
        text: 'Nhận lệnh chạy Chủ nhật ngay để thể hiện quyết tâm và lấy điểm thi đua với cấp trên.',
        best: false,
        tradeoff: 'Tiến độ: Sớm 2 ngày | Chất lượng: Nguy cơ lỗi mệt mỏi tăng vọt | Uy tín đội ngũ: Kiệt sức',
        feedback: 'Tỷ lệ lỗi tăng gấp đôi vào chiều thứ Sáu là tín hiệu mệt mỏi rõ rệt; ép chạy Chủ nhật rất dễ phát sinh lỗi rework ăn hết cả 2 ngày vượt tiến độ.'
      },
      {
        text: 'Báo cáo Chỉ huy bằng số liệu: lô vẫn đảm bảo đúng hạn, nhưng lỗi thao tác chiều thứ Sáu tăng lên 1,9% do mệt mỏi; đề xuất cho tổ nghỉ Chủ nhật hồi sức và áp dụng chuẩn bị kitting ngoại tuyến sáng thứ Hai để vẫn đảm bảo tiến độ với 0% lỗi.',
        best: true,
        tradeoff: 'Tiến độ: Đúng hạn vững chắc | Chất lượng: Bảo toàn tuyệt đối | Uy tín đội ngũ: Rất cao',
        feedback: 'Bản lĩnh người chỉ huy thực thụ: Dám báo cáo trung thực bằng dữ liệu để bảo vệ chất lượng khí tài và sức bền bộ đội.'
      },
      {
        text: 'Tự ý cho tổ nghỉ mà không trao đổi rõ số liệu với Chỉ huy.',
        best: false,
        tradeoff: 'Tiến độ: Rủi ro hiểu nhầm | Chất lượng: Ổn | Uy tín với cấp trên: Kém kỷ luật',
        feedback: 'Thiếu tác phong báo cáo thỉnh thị trong quân đội.'
      }
    ]
  },
  {
    id: 'gz5',
    isGrayZone: true,
    title: 'Vùng xám 5: Nhà cung cấp quen giao lô linh kiện đúng chuẩn kỹ thuật nhưng thiếu CO/CQ bản gốc (hứa bổ sung sau 10 ngày)',
    context: 'Đo kiểm mẫu đầu vào (IQC) 20 con IC đều đạt 100% thông số điện. Nếu chờ đủ CO/CQ bản gốc sau 10 ngày mới chạy chuyền thì lô hàng có nguy cơ trễ mốc giao.',
    step2: 'Sau 24h: Ràng buộc điều khoản hợp đồng yêu cầu gửi bản scan CO/CQ trước khi giao hàng 48 giờ và chỉ nghiệm thu thanh toán khi đủ bản gốc.',
    options: [
      {
        text: 'Cho nhập kho và chạy chuyền bình thường vì test IQC đã đạt 100% và nhà cung cấp rất uy tín.',
        best: false,
        tradeoff: 'Tiến độ: Nhanh | Chất lượng/Pháp lý: Rủi ro bị KCS bác toàn bộ lô | Uy tín: Nguy hiểm',
        feedback: 'Nếu sau 10 ngày nhà cung cấp không xuất được CO/CQ hợp lệ (hoặc sai mã lô), toàn bộ lô mạch đã hàn sẽ không thể nghiệm thu KCS.'
      },
      {
        text: 'Yêu cầu bản scan CO/CQ có dấu số/xác nhận hãng gửi ngay trong ngày để đối chiếu Lot/Date Code; trình Chỉ huy phê duyệt "Nhập kho có điều kiện (Conditional Release)" kèm cách ly số serial thành phẩm — chỉ xuất xưởng sau khi nhận đủ bản gốc.',
        best: true,
        tradeoff: 'Tiến độ: Không bị dừng chuyền | Chất lượng/Pháp lý: Kiểm soát chặt | Uy tín: Chuyên nghiệp',
        feedback: 'Xử lý linh hoạt đúng chuẩn ISO 9001/AS9100: Tách biệt rủi ro tiến độ với rủi ro pháp lý bằng cơ chế truy xuất lô và khóa xuất xưởng.'
      },
      {
        text: 'Trả thẳng hàng về ngay lập tức và đề nghị hủy hợp đồng nhà cung cấp.',
        best: false,
        tradeoff: 'Tiến độ: Trễ nghiêm trọng | Chất lượng: An toàn | Uy tín chuỗi cung ứng: Đứt gãy',
        feedback: 'Quá cực đoan khi hoàn toàn có thể xác minh bản điện tử trong ngày để không làm đứt nhịp sản xuất.'
      }
    ]
  },
  {
    id: 'gz6',
    isGrayZone: true,
    title: 'Vùng xám 6: Lịch bảo vệ đề cương Cao học trùng đúng tuần cao điểm nghiệm thu KCS tại phân xưởng',
    context: 'Bạn đang theo học Thạc sĩ ngoài giờ (đã có chủ trương đơn vị). Đúng tuần KCS nghiệm thu lô khí tài bạn phụ trách kỹ thuật, Khoa tại HV KTQS ấn định lịch bảo vệ đề cương vào sáng thứ Tư.',
    step2: 'Sau 24h: Lập lịch đồng bộ 2 trục (Lịch sản xuất Quý của Z181 + Lịch học vụ Cao học) ngay từ đầu học kỳ để luôn có phương án dự phòng trước 3 tuần.',
    options: [
      {
        text: 'Xin nghỉ phép đột xuất sáng thứ Tư mà chưa kịp bàn giao hết hồ sơ đo kiểm KCS.',
        best: false,
        tradeoff: 'Học tập: Đạt | Công việc đơn vị: Bị động nặng | Uy tín cá nhân: Mất điểm quy hoạch',
        feedback: 'Để công việc đơn vị bị động sẽ khiến lãnh đạo đánh giá việc học ảnh hưởng xấu đến nhiệm vụ chính trị trung tâm.'
      },
      {
        text: 'Chủ động chạy thử nghiệm thu (Dry-run) hoàn tất toàn bộ hồ sơ KCS trước thứ Ba, bàn giao chi tiết từng đầu mục cho kỹ sư dự bị, đồng thời báo cáo Chỉ huy sớm 10 ngày để bố trí đổi ca hoặc xin Khoa xếp lịch bảo vệ đầu giờ sáng thứ Tư rồi về ngay đơn vị.',
        best: true,
        tradeoff: 'Học tập: Hoàn thành | Công việc đơn vị: Ổn định 100% | Uy tín cá nhân: Rất cao',
        feedback: 'Bản lĩnh quản trị kép: Hoàn thành trọn vẹn cả nhiệm vụ trọng tâm Z181 lẫn mục tiêu học thuật nhờ chuẩn bị sớm và chủ động bàn giao.'
      },
      {
        text: 'Bỏ buổi bảo vệ đề cương đợt này và chấp nhận lùi tiến độ học Thạc sĩ thêm 6 tháng.',
        best: false,
        tradeoff: 'Học tập: Chậm 6 tháng | Công việc: Đảm bảo | Uy tín: Ổn nhưng thiếu tối ưu',
        feedback: 'Không cần phải đánh đổi cực đoan như vậy nếu bạn chủ động chuẩn bị trước 10 ngày và làm tốt công tác bàn giao.'
      }
    ]
  }
  ,{
    id: 'gz7',
    isGrayZone: true,
    title: 'Vùng xám 7: Chậm linh kiện ngoại nhập sát hạn nghiệm thu — Đề xuất thay thế tương đương',
    context: 'Còn 5 ngày đến hạn giao lô bo mạch nhưng IC ổn áp LDO chuẩn bị kẹt hải quan. Phòng Vật tư tìm được mã LDO khác hãng có cùng chân (pin-to-pin) nhưng dải nhiệt độ thương mại (0–70°C thay vì -40 đến +85°C).',
    step2: 'Sau 24h: Lập bảng BOM linh kiện thay thế (AVL) được duyệt sẵn từ đầu năm cho các mã dài hạn (long lead-time) để không rơi vào thế bị động.',
    options: [
      {
        text: 'Cho hàn thử ngay linh kiện thương mại để kịp tiến độ, sau đó báo cáo miệng khi giao hàng.',
        best: false,
        tradeoff: 'Tiến độ: Nhanh | Độ tin cậy: Nguy cơ hỏng khi thử nhiệt -40°C/+70°C | Kỷ luật: Vi phạm quy trình ECO',
        feedback: 'Tuyệt đối tránh thay đổi linh kiện không qua phiếu ECO và đánh giá môi trường — chỉ cần trượt bài test buồng nhiệt là phải tháo sửa toàn lô.'
      },
      {
        text: 'Lập phiếu đánh giá kỹ thuật (ECO) ngắn gọn: đo kiểm chứng 5 mẫu qua chu trình nhiệt, trình Chỉ huy & KCS duyệt điều kiện tạm thời hoặc xin lùi hạn bàn giao minh bạch.',
        best: true,
        tradeoff: 'Tiến độ: Kiểm soát có điều kiện | Chất lượng: Đảm bảo | Trách nhiệm: Minh bạch, đúng quy trình',
        feedback: 'Chuẩn mực sĩ quan kỹ thuật: mọi thay thế BOM đều phải có dữ liệu đo kiểm chứng và phê duyệt bằng văn bản (ECO/Deviation).'
      },
      {
        text: 'Dừng toàn bộ dây chuyền chờ hàng về, không báo cáo sớm để tránh gây lo lắng.',
        best: false,
        tradeoff: 'Tiến độ: Trễ bị động | Uy tín: Cấp trên bất ngờ vào phút chót',
        feedback: 'Giữ im lặng khi có rủi ro tiến độ là lỗi quản lý nặng. Báo cáo sớm chuẩn BLUF giúp cấp trên điều phối phương án dự phòng.'
      }
    ]
  },
  {
    id: 'gz8',
    isGrayZone: true,
    title: 'Vùng xám 8: Lệnh thay đổi kỹ thuật khẩn (ECO) ngay giữa ca chạy loạt SMT',
    context: 'Dây chuyền SMT đã chạy được 120/300 bo thì Phòng Thiết kế gửi email báo cần đổi giá trị 2 điện trở hồi tiếp để tối ưu độ lợi. Nếu dừng máy ngay sẽ lỡ định mức ca, còn chạy tiếp sẽ phải hàn sửa tay 180 bo.',
    step2: 'Sau 24h: Thiết lập quy tắc "Cutoff Serial Number" — mọi ECO phải ghi rõ áp dụng từ số serial nào và cách đánh dấu vật lý trên bo.',
    options: [
      {
        text: 'Dừng dây chuyền ngay tại điểm cắt (Cutoff), cách ly 120 bo cũ dán nhãn "Chờ Rework ECO", nạp lại feeder đúng trị số mới rồi chạy tiếp 180 bo còn lại.',
        best: true,
        tradeoff: 'Hiệu suất: Giảm 60% công sửa tay | Truy xuất nguồn gốc: Rõ ràng 100% | Kỷ luật: Chuẩn cấu hình',
        feedback: 'Quyết định tối ưu: cắt lô rõ ràng ngay lập tức giúp tránh làm tăng số bo lỗi và bảo toàn truy xuất cấu hình (Configuration Management).'
      },
      {
        text: 'Chạy nốt 180 bo cho đủ định mức ca rồi giao tổ hàn tay sửa đồng loạt 300 bo vào ngày mai.',
        best: false,
        tradeoff: 'Định mức ca: Đạt ảo | Chất lượng: Tăng rủi ro bong pad do hàn tay 300 bo | Chi phí: Đội giờ công gấp đôi',
        feedback: 'Tối ưu cục bộ (định mức ca) nhưng phá hủy tối ưu toàn cục (chất lượng mối hàn Class 3 và tổng công lao động).'
      },
      {
        text: 'Sửa tay lặng lẽ trên dây chuyền mà không cần ghi nhận vào phiếu theo dõi lô.',
        best: false,
        tradeoff: 'Tốc độ: Nhanh | Truy xuất: Mất dấu khi xảy ra lỗi hiện trường',
        feedback: 'Không ghi nhận lịch sử sửa đổi (Rework log) vi phạm nguyên tắc kiểm soát cấu hình công nghiệp quốc phòng.'
      }
    ]
  },
  {
    id: 'gz9',
    isGrayZone: true,
    title: 'Vùng xám 9: Tranh cãi giữa Kỹ thuật – KCS – Phân xưởng về tiêu chí ngoại quan IPC Class 3',
    context: 'KCS giữ lại 15 bo mạch vì mối hàn chân linh kiện dán hơi ít thiếc hơn mức đẹp mắt, trong khi tổ trưởng phân xưởng khẳng định vẫn đạt dẫn điện tốt và muốn xuất xưởng gấp.',
    step2: 'Sau 24h: Treo bộ ảnh chuẩn trực quan (Visual Aid — Đạt / Biên / Hỏng theo IPC-A-610 Class 3) ngay tại bàn kiểm tra cuối chuyền để thống nhất một thước đo.',
    options: [
      {
        text: 'Đứng về phía phân xưởng vì mình phụ trách sản xuất, đề nghị KCS châm chước cho qua.',
        best: false,
        tradeoff: 'Quan hệ tổ sản xuất: Tốt ngắn hạn | Rủi ro: Tạo tiền lệ xem nhẹ tiêu chuẩn KCS',
        feedback: 'Thỏa hiệp tiêu chuẩn bằng cảm tính sẽ làm suy yếu tuyến phòng thủ chất lượng và đẩy rủi ro về phía bạn khi khí tài ra hiện trường.'
      },
      {
        text: 'Đưa cả 3 bên soi kính hiển vi đối chiếu trực tiếp điều khoản IPC-A-610 Class 3 (chiều cao góc thấm thiếc ≥ 25% hoặc theo tiêu chuẩn cơ sở), phân loại rõ bo nào Đạt / bo nào cần chạm lại.',
        best: true,
        tradeoff: 'Khách quan: 100% theo chuẩn | Văn hóa: Xây dựng sự tôn trọng dữ liệu giữa Kỹ thuật – KCS – Xưởng',
        feedback: 'Cách giải quyết chuyên nghiệp nhất: không tranh luận cảm tính, dùng tiêu chuẩn kỹ thuật và hình ảnh phóng đại làm trọng tài chung.'
      },
      {
        text: 'Yêu cầu phân xưởng hàn lại toàn bộ 15 bo dù chưa kiểm tra kỹ bo nào thực sự lỗi.',
        best: false,
        tradeoff: 'An toàn: Cao | Tác dụng phụ: Sốc nhiệt bo đạt chuẩn & gây bức xúc tâm lý công nhân',
        feedback: 'Hàn lại (rework) không cần thiết làm lão hóa lớp đồng IMC và dễ gây bong pad. Chỉ sửa đúng vị trí không đạt tiêu chuẩn.'
      }
    ]
  },
  {
    id: 'gz10',
    isGrayZone: true,
    title: 'Vùng xám 10: Tăng ca liên tiếp cuối quý — Cân bằng tiến độ và an toàn, tránh burnout tổ sản xuất',
    context: 'Tổ lắp ráp đã tăng ca 4 buổi tối liên tiếp để kịp mốc giao hàng cuối quý. Đến tối thứ 5, tỷ lệ lỗi lắp ngược cực và quên siết vít bắt đầu tăng gấp 3 lần bình thường.',
    step2: 'Sau 24h: Thiết lập giới hạn giờ làm an toàn và bố trí luân phiên công đoạn đòi hỏi tập trung cao (soi kính, hàn tay, thử cao áp) mỗi 2 giờ.',
    options: [
      {
        text: 'Động viên anh em cố thêm 3 tiếng nữa cho xong dứt điểm rồi cuối tuần nghỉ bù.',
        best: false,
        tradeoff: 'Sản lượng ảo: Có | Tỷ lệ lỗi & Tai nạn: Rất cao (mất thêm thời gian sửa lỗi gấp đôi)',
        feedback: 'Khi tỷ lệ lỗi tăng vọt do mệt mỏi, làm tiếp chỉ tạo ra "nợ sửa lỗi" và nguy cơ mất an toàn điện/cơ khí.'
      },
      {
        text: 'Cho tổ nghỉ đúng giờ lúc 19h30 để phục hồi, đồng thời báo cáo Chỉ huy phương án đảo ca/bổ sung 2 thợ hỗ trợ công đoạn cổ chai vào sáng hôm sau kèm kiểm soát lỗi 100% lô tối qua.',
        best: true,
        tradeoff: 'An toàn & Chất lượng: Bảo toàn | Hiệu suất ngày hôm sau: Tăng mạnh | Uy tín chỉ huy: Được anh em tin phục',
        feedback: 'Tư duy quản lý trưởng thành: bảo vệ năng lực con người và chặn ngay đà phát sinh lỗi hệ thống.'
      },
      {
        text: 'Phê bình gay gắt công nhân làm sai trước toàn tổ để siết lại kỷ luật ngay trong đêm.',
        best: false,
        tradeoff: 'Tâm lý: Căng thẳng, dễ che giấu lỗi | Nguyên nhân gốc (mệt mỏi): Không được giải quyết',
        feedback: 'Trách mắng khi nguyên nhân gốc là kiệt sức chỉ làm tăng áp lực và khiến người lao động sợ báo lỗi.'
      }
    ]
  },
  {
    id: 'gz11',
    isGrayZone: true,
    title: 'Vùng xám 11: Phát hiện máy đo VNA / Oscilloscope quá hạn tem hiệu chuẩn 3 ngày ngay lúc đang đo nghiệm thu',
    context: 'Đang đo thông số RF cho lô sản phẩm thì bạn phát hiện tem hiệu chuẩn của máy VNA vừa hết hạn cách đây 3 ngày. Máy vẫn hoạt động bình thường và đã tự chạy chuẩn hóa (Calibration Kit) đầu ca.',
    step2: 'Sau 24h: Đưa lịch nhắc hạn kiểm định toàn bộ thiết bị đo của tổ vào sổ theo dõi trước 30 ngày để chủ động gửi Trung tâm Đo lường.',
    options: [
      {
        text: 'Tạm dừng lập biên bản nghiệm thu trên máy đó, chuyển sang máy dự phòng còn hạn kiểm định (hoặc đo đối chứng chéo), đồng thời lập phiếu gửi hiệu chuẩn lại ngay.',
        best: true,
        tradeoff: 'Tính pháp lý hồ sơ KCS: Tuyệt đối | Tiến độ: Chậm nhẹ 1–2 giờ | Kỷ luật đo lường: Chuẩn ISO/QS',
        feedback: 'Số liệu từ thiết bị quá hạn kiểm định không có giá trị pháp lý trong hồ sơ KCS. Chuyển máy còn hạn và gửi kiểm định là bước bắt buộc.'
      },
      {
        text: 'Tiếp tục đo nốt vì mới quá hạn 3 ngày và máy vẫn cho kết quả ổn định, sang tuần mới gửi kiểm định.',
        best: false,
        tradeoff: 'Tiến độ: Nhanh | Rủi ro pháp lý: Toàn bộ biên bản nghiệm thu có thể bị bác bỏ khi thanh tra chất lượng',
        feedback: 'Rất nguy hiểm về mặt hồ sơ chất lượng: chỉ cần kiểm tra chéo ngày ký biên bản và ngày hết hạn tem là lộ ngay vi phạm.'
      },
      {
        text: 'Bóc tạm tem cũ đi để khỏi gây chú ý rồi đo xong mới báo.',
        best: false,
        tradeoff: 'Kỷ luật: Vi phạm nghiêm trọng quy chế quản lý đo lường',
        feedback: 'Tuyệt đối không được che giấu tình trạng đo lường — trung thực kỹ thuật là ranh giới đỏ của sĩ quan CNQP.'
      }
    ]
  },
  {
    id: 'gz12',
    isGrayZone: true,
    title: 'Vùng xám 12: Xung đột ưu tiên giữa nhiệm vụ quốc phòng đột xuất và đơn hàng kinh tế lưỡng dụng đã ký phạt trễ',
    context: 'Phân xưởng đang chạy gấp đơn hàng dân sự (hợp đồng có điều khoản phạt 2%/tuần nếu giao chậm) thì nhận lệnh ưu tiên sửa chữa gấp 1 tổ hợp khí tài quốc phòng trong 48 giờ.',
    step2: 'Sau 24h: Luôn giữ tỷ lệ công suất dự phòng (10–15% hoặc máy test thứ cấp) cho các lệnh quốc phòng đột xuất trong kế hoạch sản xuất tháng.',
    options: [
      {
        text: 'Ưu tiên tuyệt đối nhiệm vụ quốc phòng bằng nhóm tinh nhuệ nhất, đồng thời lập phương án chạy gối ca/điều phối bàn đo phụ cho đơn hàng kinh tế và thông báo sớm cho đầu mối khách hàng nếu cần gia hạn 1–2 ngày.',
        best: true,
        tradeoff: 'Nhiệm vụ chính trị: Hoàn thành 100% | Kinh tế: Giảm thiểu tối đa rủi ro phạt hợp đồng | Năng lực điều hành: Toàn diện',
        feedback: 'Đúng nguyên tắc CNQP lưỡng dụng: nhiệm vụ quốc phòng luôn là ưu tiên số 1, nhưng xử lý bài bản bằng điều phối nguồn lực và truyền thông minh bạch sẽ bảo vệ cả uy tín kinh tế.'
      },
      {
        text: 'Cố chạy xong đơn hàng kinh tế trong ngày rồi mới chuyển sang làm nhiệm vụ quốc phòng để khỏi bị phạt tiền.',
        best: false,
        tradeoff: 'Kinh tế: Kịp | Kỷ luật quân đội: Chậm trễ mệnh lệnh quốc phòng',
        feedback: 'Sai thứ tự ưu tiên cốt lõi của đơn vị Công nghiệp Quốc phòng.'
      },
      {
        text: 'Dừng toàn bộ đơn hàng kinh tế, không báo cho bộ phận kinh doanh để tập trung 100% làm khí tài.',
        best: false,
        tradeoff: 'Quốc phòng: Đạt | Kinh tế: Mất uy tín và chịu phạt hợp đồng không cần thiết',
        feedback: 'Phối hợp thông tin sớm với phòng Kế hoạch – Kinh doanh luôn giúp đàm phán giãn tiến độ êm đẹp thay vì để khách hàng bị động.'
      }
    ]
  }
];

// ==================== DETAILED IMRaD WRITING GUIDE (v12 UPGRADED) ====================
const IMRAD_GUIDE = [
  {
    sec: 'Tiêu đề & Tóm tắt (Abstract — 150–200 từ)',
    tip: 'Nêu gói gọn 4 ý trong 1 đoạn: Bối cảnh bài toán tại Z181 → Phương pháp tiếp cận → Kết quả định lượng nổi bật (% giảm lỗi/tăng năng suất) → Ý nghĩa ứng dụng.',
    phrase: 'Mẫu câu: "Bài báo trình bày giải pháp [X] nhằm khắc phục [lỗi Y] trên dây chuyền [Z]. Thực nghiệm trên [N] mẫu đối chứng cho thấy tỷ lệ đạt lần đầu (FPY) tăng từ [A%] lên [B%], chỉ số Cpk đạt [C], góp phần nâng cao độ tin cậy khí tài."',
    avoid: 'Không trích dẫn tài liệu tham khảo, không viết tắt chưa giải thích và không kể dài dòng lịch sử ngành trong Abstract.'
  },
  {
    sec: '1. Đặt vấn đề (Introduction)',
    tip: 'Trình bày yêu cầu thực tế của sản phẩm/dây chuyền, chỉ ra hạn chế của phương pháp hiện tại bằng số liệu cụ thể, tổng quan 3–5 công trình liên quan và chốt rõ mục tiêu bài báo.',
    phrase: 'Mẫu câu: "Mặc dù các nghiên cứu [1–3] đã đề xuất phương pháp..., nhưng khi áp dụng với khí tài mật độ cao và khí hậu nhiệt đới ẩm tại Việt Nam vẫn tồn tại hạn chế... Do đó, nghiên cứu này tập trung vào..."',
    avoid: 'Tránh viết như báo cáo hành chính hoặc tuyên bố "chưa từng có ai nghiên cứu" khi chưa rà soát tài liệu.'
  },
  {
    sec: '2. Phương pháp & Thực nghiệm (Methods)',
    tip: 'Mô tả sơ đồ khối, cơ sở tính toán (công thức/tiêu chuẩn IPC/MIL), thiết bị đo kiểm đã dùng (ghi rõ model, độ chính xác) và cỡ mẫu thực nghiệm đối chứng (ví dụ: 100 mẫu cũ vs 100 mẫu mới).',
    phrase: 'Mẫu câu: "Thử nghiệm được thực hiện trong điều kiện phòng chuẩn (25±2°C, 50±5% RH) sử dụng máy [Model, độ chính xác ±X% còn hạn hiệu chuẩn]. Dữ liệu được xử lý thống kê theo mô hình ANOVA / Cpk."',
    avoid: 'Thiếu cỡ mẫu (N), thiếu điều kiện môi trường đo hoặc không ghi rõ phương pháp đánh giá là lý do số 1 bị phản biện yêu cầu sửa lớn.'
  },
  {
    sec: '3. Kết quả & Thảo luận (Results & Discussion)',
    tip: 'Trình bày bằng bảng so sánh Trước–Sau, biểu đồ phân bố hoặc chỉ số Cpk/FPY. Giải thích *tại sao* giải pháp đạt hiệu quả đó (cơ chế vật lý/kỹ thuật) và nêu thẳng giới hạn còn tồn tại.',
    phrase: 'Mẫu câu: "Bảng 2 cho thấy độ lệch chuẩn giảm 42%, chủ yếu do cơ chế [X] đã triệt tiêu biến động nhiệt cục bộ. Tuy nhiên, giải pháp hiện còn giới hạn ở dải tần > [Y] và sẽ được tối ưu ở nghiên cứu tiếp theo."',
    avoid: 'Chỉ liệt kê số liệu bảng biểu mà không phân tích nguyên nhân vật lý và không so sánh với kết quả của nghiên cứu trước.'
  },
  {
    sec: '4. Kết luận & Tài liệu tham khảo (IEEE / TCVN)',
    tip: 'Tóm tắt 2–3 đóng góp chính bằng số liệu thực nghiệm và hướng mở rộng. Trích dẫn tối thiểu 6–10 tài liệu uy tín (tiêu chuẩn IPC/MIL, giáo trình HV KTQS, bài báo Tạp chí CNQP & Kinh tế, IEEE).',
    phrase: 'Mẫu trích dẫn IEEE: [1] IPC-A-610H, "Acceptability of Electronic Assemblies," IPC, 2020. | [2] Nguyễn Văn A, "Tối ưu profile nhiệt reflow cho mạch đa lớp," Tạp chí CNQP & Kinh tế, số 4, tr. 45–52, 2025.',
    avoid: 'Không đưa số liệu mới chưa xuất hiện ở mục Kết quả vào phần Kết luận; không trích dẫn Wikipedia hay blog không kiểm chứng.'
  }
];

const IMRAD_PEER_CHECKLIST = [
  'Đã kiểm duyệt bảo mật: tuyệt đối không lộ tên mã khí tài mật, sơ đồ nguyên lý tuyệt mật hoặc thông số chiến–kỹ thuật cấm công bố.',
  'Tiêu đề ≤ 22 từ, thể hiện rõ đối tượng, phương pháp và mục tiêu cải tiến.',
  'Mọi bảng biểu và hình vẽ đều có số thứ tự, chú thích rõ ràng, đơn vị đo chuẩn SI và được nhắc tới trong bài.',
  'Có ít nhất 1 bảng đối chứng định lượng Trước–Sau với cỡ mẫu đủ lớn (N ≥ 30) và thiết bị đo còn hạn hiệu chuẩn.',
  'Đã tách bạch phần trình bày số liệu khách quan (Results) với phần phân tích nguyên nhân & giới hạn (Discussion).',
  '100% tài liệu trong danh mục Tham khảo đều được trích dẫn đúng số thứ tự trong nội dung bài.',
  'Kiểm tra lỗi chính tả, thống nhất ký hiệu toán học/đơn vị (dấu phẩy thập phân theo chuẩn tiếng Việt hoặc chuẩn tạp chí yêu cầu).',
  'Đã nhờ 1 đồng nghiệp kỹ sư hoặc giảng viên hướng dẫn đọc phản biện thử trước khi gửi tòa soạn.'
];

// ==================== QUARTER PLANS, LEARNING TRACKS & GRAD STEPS ====================
const QUARTER_PLANS = {
  q1: [
    { id: 'qt1_1', text: 'Đăng ký giao ước thi đua năm & chốt tên đề tài/sáng kiến cải tiến kỹ thuật với chỉ huy phòng/xưởng.' },
    { id: 'qt1_2', text: 'Đăng ký kế hoạch nghỉ phép hằng năm (20 ngày theo TT 56/2025/TT-BQP) hài hòa với tiến độ sản xuất.' },
    { id: 'qt1_3', text: 'Cập nhật lại bảng lương thực nhận (nếu tăng thâm niên/lương cơ sở) và thiết lập hạn mức DCA đầu tư tự động cả năm.' },
    { id: 'qt1_4', text: 'Chọn 1 chứng chỉ/môn học trọng tâm của năm (tiếng Anh kỹ thuật, PCB/CAD, Python đo kiểm hoặc ôn thi Thạc sĩ).' }
  ],
  q2: [
    { id: 'qt2_1', text: 'Chế tạo mẫu thử đồ gá/quy trình cải tiến và đo đạc bộ số liệu định lượng trước–sau (Cpk/FPY/DPMO).' },
    { id: 'qt2_2', text: 'Hoàn thành tốt kỳ kiểm tra thể lực, điều lệnh và học tập chính trị 6 tháng đầu năm.' },
    { id: 'qt2_3', text: 'Tái cân bằng danh mục đầu tư kỳ 1 (Tháng 6) nếu tỷ trọng bất kỳ kênh nào lệch quá 5%.' },
    { id: 'qt2_4', text: 'Lưu mốc Tài sản ròng Quý 2 và rà soát sổ chi tiêu để điều chỉnh các khoản rò rỉ.' }
  ],
  q3: [
    { id: 'qt3_1', text: 'Áp dụng thử nghiệm sáng kiến trên lô sản xuất thực tế và xin xác nhận số liệu từ QA/QC.' },
    { id: 'qt3_2', text: 'Hoàn thành tối thiểu 70% mục tiêu 120 Flashcard tiếng Anh kỹ thuật và kiểm tra tiến độ học tập ngoài giờ.' },
    { id: 'qt3_3', text: 'Chủ động nhận thêm vai trò điều phối nhỏ (kèm thợ mới, chủ trì họp kỹ thuật nhóm) để tích lũy uy tín quản lý.' },
    { id: 'qt3_4', text: 'Rà soát quỹ dự phòng 6 tháng và cập nhật tiến độ mục tiêu mua nhà ở xã hội / lập gia đình.' }
  ],
  q4: [
    { id: 'qt4_1', text: 'Hoàn thiện hồ sơ thuyết minh, bảng tính ROI, tự chấm Rubric 100 điểm và bảo vệ sáng kiến Giải thưởng Sao Mai.' },
    { id: 'qt4_2', text: 'Xuất Hồ sơ Tổng kết Năm phục vụ bình xét Đảng viên hoàn thành xuất sắc & Chiến sĩ thi đua cơ sở.' },
    { id: 'qt4_3', text: 'Lập kế hoạch chia tiền thưởng Tết/sáng kiến bằng Bộ chia thưởng cục (khóa 50–70% vào tích lũy).' },
    { id: 'qt4_4', text: 'Tái cân bằng danh mục kỳ 2 (Tháng 12) và chốt mốc Tài sản ròng cuối năm.' }
  ]
};

function getDynamicLearningTracks(baseYear) {
  const y1 = baseYear || new Date().getFullYear();
  const y2 = y1 + 1;
  const y3 = y1 + 2;
  return {
    tech: [
      { year: `Năm ${y1} (Nền tảng lõi Z181)`, items: [
        { id: 'lt1', text: 'Thành thạo đọc datasheet & tiêu chuẩn IPC-A-610 Class 3, J-STD-033 (MSL), ESD và thông số linh kiện quang điện tử.' },
        { id: 'lt2', text: 'Hoàn thành 120 thuật ngữ tiếng Anh kỹ thuật SMT/Quang điện tử/RF và đọc báo cáo lỗi bằng tiếng Anh.' }
      ]},
      { year: `Năm ${y2} (Chuyên sâu & Tự động hóa)`, items: [
        { id: 'lt3', text: 'Nâng cao kỹ năng thiết kế/mô phỏng mạch nhiều lớp cao tần (EMI/EMC, cao áp) và tự động hóa bàn test (Python PyVISA/SCPI).' },
        { id: 'lt4', text: 'Chủ trì 01 sáng kiến cải tiến có số liệu Cpk/DPMO/ROI rõ ràng dự thi Giải thưởng Sao Mai / TTST.' }
      ]},
      { year: `Năm ${y3} (Chuẩn hóa mốc nâng bậc)`, items: [
        { id: 'lt5', text: 'Hoàn thành bậc Thạc sĩ kỹ thuật điện tử/viễn thông/quang học hoặc chứng chỉ chuyên môn cấp Tổng cục.' },
        { id: 'lt6', text: 'Công bố 01 bài báo chuẩn IMRaD & đứng lớp đào tạo nội bộ / viết SOP chuẩn cho kỹ sư và QNCN trẻ.' }
      ]}
    ],
    mgmt: [
      { year: `Năm ${y1} (Quản lý công việc & 5S)`, items: [
        { id: 'lm1', text: 'Nắm vững 5S, Poka-Yoke, phân tích lỗi 8D/5 Whys, SPC và tổ chức họp giao ban đầu ca 15 phút.' },
        { id: 'lm2', text: 'Đọc hiểu bảng định mức vật tư (BOM), Lead Time, OEE và tỷ lệ đạt lần đầu (FPY) của dây chuyền.' }
      ]},
      { year: `Năm ${y2} (Quản trị sản xuất & Dự án)`, items: [
        { id: 'lm3', text: 'Học kiến thức Lean Manufacturing / Six Sigma cơ bản (Yellow/Green Belt) để tối ưu quy trình lưỡng dụng.' },
        { id: 'lm4', text: 'Chủ trì điều phối 01 dự án cải tiến năng suất/chất lượng liên phòng ban tại Z181.' }
      ]},
      { year: `Năm ${y3} (Quy hoạch cán bộ quản lý)`, items: [
        { id: 'lm5', text: 'Hoàn thành Thạc sĩ Quản lý công nghiệp / Quản trị kinh doanh hoặc lớp bồi dưỡng cán bộ nguồn.' },
        { id: 'lm6', text: 'Đáp ứng đầy đủ tiêu chuẩn chính trị, uy tín tập thể và trần chức vụ xét thăng quân hàm kế tiếp.' }
      ]}
    ]
  };
}

const GRAD_STEPS = [
  { id: 'gr1', text: 'Chốt chuyên ngành Cao học gắn với công việc Z181 (Kỹ thuật Điện tử / Quang điện tử / Quản lý công nghiệp tại HV KTQS).' },
  { id: 'gr2', text: 'Đạt chuẩn ngoại ngữ đầu vào (Chứng chỉ B1/B2 khung 6 bậc hoặc IELTS ≥ 5.5) bằng quỹ 30 phút tiếng Anh mỗi tối.' },
  { id: 'gr3', text: 'Báo cáo xin chủ trương và giấy giới thiệu đi học ngoài giờ/tập trung của Chỉ huy Nhà máy Z181.' },
  { id: 'gr4', text: 'Chuẩn bị trước 1 hướng đề tài luận văn bám sát bài toán thực tế tại phân xưởng (vừa làm việc vừa làm luận văn).' },
  { id: 'gr5', text: 'Công bố ít nhất 01 bài báo khoa học chuẩn IMRaD trên Tạp chí CNQP & Kinh tế hoặc kỷ yếu hội nghị khoa học trẻ.' }
];
