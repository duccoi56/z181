// La Bàn Sĩ Quan Trẻ — Z181 (v12) · Deep Technical, Optoelectronics, RF, Automation & SPC Content
// 18 100%-UNIQUE ENGINEERING MODULES (ml5 finance moved to tab-invest; replaced with MTBF/Derating + 6 new Z181 core modules)
// Every module includes 2 active-mastery quiz questions (quiz).

const MICRO_LIBRARY = [
  {
    id: 'ml1', tag: 'Sản xuất tinh gọn', readTime: '4 phút',
    title: 'Lean & 7 Lãng phí (TIMWOOD) tại xưởng SMT',
    summary: 'Nhận diện và cắt bỏ 7 điểm rò rỉ năng suất trên dây chuyền dán linh kiện mà không cần đầu tư thêm máy móc.',
    core: 'Lean Manufacturing tập trung loại bỏ mọi hoạt động không tạo ra giá trị gia tăng cho sản phẩm. Trong xưởng điện tử Z181, 7 lãng phí (TIMWOOD) gồm: Transport (đẩy xe PCB đi lại giữa các phòng), Inventory (lưu quá nhiều bán thành phẩm chờ test), Motion (thợ phải với tay tìm đồ gá/nhíp), Waiting (máy Pick-and-Place dừng chờ đổi cuộn feeder), Overproduction (chạy dư lô trước khi duyệt FAI), Over-processing (đo lặp lại chỉ tiêu không yêu cầu), và Defects (hàn sửa rework do lỗi kem hàn).',
    formula: 'Chỉ số chuẩn theo dõi: OEE = Availability × Performance × Quality (mục tiêu dây chuyền SMT ≥ 75%) và thời gian chuyển đổi mã hàng (Changeover Time) giảm ít nhất 30% nhờ chuẩn bị feeder ngoại tuyến (SMED).',
    z181Case: 'Một chuyền SMT chạy lô 500 bo điều khiển mất trung bình 45 phút mỗi lần đổi mã hàng vì chờ tìm cuộn linh kiện và căn chỉnh lại chương trình. Khi áp dụng xe đẩy feeder chuẩn bị trước (Offline Kitting) kết hợp bảng bóng dụng cụ 5S, thời gian đổi mã giảm còn 18 phút, tăng thêm 1,5 giờ chạy máy mỗi ngày.',
    checklist: [
      'Đứng quan sát 15 phút tại nút thắt cổ chai (thường là khâu in kem hàn hoặc bàn test ICT) để ghi lại thời gian chờ thực tế.',
      'Chuẩn bị sẵn khay/cuộn linh kiện của mã hàng kế tiếp trước 30 phút (nguyên lý SMED).',
      'Sắp xếp nhíp, kính lúp, dây ESD trong tầm với 40 cm theo chuẩn 5S.'
    ],
    quiz: [
      {
        q: 'Một dây chuyền SMT có Availability = 85%, Performance = 90%, Quality = 96%. Chỉ số OEE thực tế là bao nhiêu?',
        opts: ['73,4% (chưa đạt mục tiêu ≥ 75%)', '85,0% (lấy theo chỉ số thấp nhất)', '90,3% (trung bình cộng 3 chỉ số)'],
        ans: 0,
        exp: 'OEE = 0,85 × 0,90 × 0,96 = 0,7344 (73,4%). Do là tích 3 yếu tố, chỉ cần giảm thời gian chờ đổi mã (Availability) sẽ kéo OEE vượt 75%.'
      },
      {
        q: 'Hành động chuẩn bị sẵn xe đẩy feeder của mã hàng kế tiếp khi máy đang chạy lô hiện tại thuộc nguyên lý nào?',
        opts: ['SMED (Chuyển thao tác nội tuyến sang ngoại tuyến)', 'Overproduction (Sản xuất thừa)', 'Burn-in Test (Chạy rà cưỡng bức)'],
        ans: 0,
        exp: 'SMED tách biệt việc có thể làm bên ngoài máy (External Setup) để rút ngắn tối đa thời gian máy phải dừng.'
      }
    ]
  },
  {
    id: 'ml2', tag: 'Quản lý chất lượng', readTime: '4 phút',
    title: 'FMEA & Chỉ số RPN (Phòng lỗi trước khi sản xuất loạt)',
    summary: 'Phương pháp chấm điểm rủi ro định lượng để chặn đứng lỗi đắt tiền ngay từ khâu thiết kế và lập quy trình.',
    core: 'PFMEA (Process FMEA) phân tích từng công đoạn sản xuất để dự báo lỗi có thể xảy ra trước khi chạy loạt. Mỗi dạng lỗi được chấm 3 chỉ số từ 1 đến 10: Severity (S — mức nghiêm trọng nếu lọt ra đơn vị sử dụng), Occurrence (O — tần suất xuất hiện dự kiến), và Detection (D — mức khó phát hiện của hệ thống kiểm soát hiện tại; 10 là không thể phát hiện).',
    formula: 'RPN = S × O × D (thang 1–1000). Quy tắc hành động: Bắt buộc lập phương án phòng ngừa khi RPN ≥ 100 hoặc bất kỳ mục nào có S ≥ 9 (liên quan an toàn cháy nổ/mất tác dụng khí tài) dù RPN thấp.',
    z181Case: 'Khâu lắp cáp nguồn nội bộ vào bo mạch quang điện tử có S = 9 (cắm ngược cháy cụm nguồn), O = 4, D = 5 → RPN = 180. Thay vì chỉ nhắc thợ "chú ý", kỹ sư đổi sang giắc có ngàm định hướng lệch (Keyed Connector) hạ O xuống 1 → RPN giảm từ 180 xuống 45.',
    checklist: [
      'Liệt kê 5 công đoạn rủi ro cao nhất trước khi chạy lô sản phẩm mới hoặc lô sau ECO.',
      'Chấm điểm S–O–D cùng tổ trưởng phân xưởng và đại diện QA/QC.',
      'Ưu tiên giảm O (bằng Poka-Yoke) trước, sau đó mới tăng khả năng phát hiện D (bằng AOI/Test Jig).'
    ],
    quiz: [
      {
        q: 'Một công đoạn có S = 9 (nguy cơ cháy cụm nguồn), O = 2, D = 3 → RPN = 54. Bạn có cần lập biện pháp phòng ngừa không?',
        opts: ['Có bắt buộc — vì S ≥ 9 liên quan an toàn/mất tác dụng khí tài dù RPN < 100', 'Không cần — vì RPN = 54 còn xa ngưỡng 100', 'Chỉ cần nhắc miệng trong giao ban'],
        ans: 0,
        exp: 'Trong FMEA quân sự và AIAG-VDA, mọi mục có Severity ≥ 9 (an toàn/pháp quy/mất chức năng cốt lõi) đều bắt buộc xử lý ưu tiên bất kể RPN.'
      },
      {
        q: 'Trong 3 chỉ số S, O, D của PFMEA, biện pháp thiết kế chốt chống lắp ngược (Poka-Yoke) tác động mạnh nhất vào chỉ số nào?',
        opts: ['Giảm mạnh Occurrence (O — tần suất xảy ra lỗi)', 'Giảm Severity (S — mức nghiêm trọng)', 'Tăng Detection (D lên 10)'],
        ans: 0,
        exp: 'Poka-Yoke ngăn không cho lỗi xảy ra ngay từ đầu (giảm O về 1–2), hiệu quả hơn nhiều so với chỉ thêm khâu kiểm tra (giảm D).'
      }
    ]
  },
  {
    id: 'ml3', tag: 'Giải quyết sự cố', readTime: '4 phút',
    title: 'Tư duy 8D: Tách biệt Khoanh vùng (D3) & Tận gốc (D4)',
    summary: 'Quy trình xử lý sự cố chất lượng chuẩn công nghiệp giúp báo cáo sắc bén và triệt tiêu lỗi tái diễn.',
    core: 'Kỹ sư mới thường mắc sai lầm nhảy ngay vào sửa triệu chứng hoặc vội kết luận nguyên nhân mà quên cô lập hàng lỗi. Phương pháp 8D chia rạch ròi: D1–D2 (lập nhóm & mô tả lỗi bằng 5W2H), D3 (Containment — hành động khoanh vùng ngay lập tức để 0% hàng lỗi lọt ra ngoài), D4 (Root Cause — dùng 5 Whys/Xương cá tìm nguyên nhân gốc về kỹ thuật lẫn nguyên nhân lọt lưới kiểm soát), D5–D6 (hành động khắc phục vĩnh viễn & kiểm chứng), D7–D8 (cập nhật SOP/FMEA và đóng hồ sơ).',
    formula: 'Nguyên tắc vàng D3: Hoàn thành khoanh vùng trong vòng 24 giờ kể từ khi phát hiện lỗi (kiểm đếm 100% hàng trên chuyền, kho thành phẩm và lô vừa xuất).',
    z181Case: 'Phát hiện 4/50 bo mạch bị chập chân IC QFN sau lò reflow. D3: Dừng chuyền, cách ly toàn bộ 50 bo và soi X-ray 100% để loại bo lỗi. D4: Kiểm tra SPI phát hiện độ dày kem hàn lệch +25% do mặt dưới stencil bị bám kem chưa lau tự động. D5: Cài chu kỳ lau stencil tự động sau mỗi 5 bo và đặt ngưỡng cảnh báo SPI.',
    checklist: [
      'Luôn trả lời câu hỏi D3 đầu tiên khi báo cáo chỉ huy: "Đã cô lập bao nhiêu sản phẩm nghi ngờ?"',
      'Tìm đủ 2 nhánh ở D4: Tại sao lỗi xảy ra (Occurrence) và tại sao chốt kiểm tra không bắt được (Escape)?',
      'Khóa chặt D7 bằng cách cập nhật lại SOP hoặc thông số máy — không chỉ "nhắc nhở rút kinh nghiệm".'
    ],
    quiz: [
      {
        q: 'Khi phát hiện 3 bo lỗi chập chân sau lò reflow, bước D3 (Containment) đúng chuẩn phải làm gì trong 24 giờ đầu?',
        opts: ['Cô lập toàn bộ lô nghi ngờ trên chuyền và kho, sàng lọc 100% để chặn hàng lỗi xuất xưởng', 'Sửa ngay 3 bo lỗi rồi cho chạy tiếp bình thường', 'Chờ phân tích xong nguyên nhân gốc (D4) sau 3 ngày mới kiểm tra lô'],
        ans: 0,
        exp: 'D3 bảo vệ khách hàng/đơn vị sử dụng ngay lập tức trước khi tốn thời gian tìm nguyên nhân sâu ở D4.'
      },
      {
        q: 'Vì sao D4 yêu cầu phân tích cả "Escape Root Cause" (Nguyên nhân lọt lưới)?',
        opts: ['Để bịt lỗ hổng ở khâu kiểm tra (SPI/AOI/Test) khiến lỗi không bị phát hiện sớm', 'Để xác định lỗi do nhà cung cấp hay do công nhân', 'Để tính tiền phạt kỷ luật'],
        ans: 0,
        exp: 'Một sự cố luôn có 2 tầng: nguyên nhân sinh lỗi (Occurrence) và nguyên nhân chốt kiểm soát để lọt lỗi (Escape).'
      }
    ]
  },
  {
    id: 'ml4', tag: 'Lãnh đạo tuyến đầu', readTime: '3 phút',
    title: 'Nghệ thuật dẫn dắt QNCN & Công nhân lớn tuổi',
    summary: 'Xây dựng uy tín thực chất của sĩ quan trẻ với đội ngũ thợ bậc cao bằng sự tôn trọng và dữ liệu.',
    core: 'Thợ quốc phòng lâu năm sở hữu "tri thức ngầm" về tiếng máy bất thường, độ giòn vật liệu và thao tác tay mà sách vở không ghi. Sĩ quan trẻ mạnh về lý thuyết, tiêu chuẩn IPC/MIL, ngoại ngữ và công cụ phân tích dữ liệu. Xung đột chỉ xảy ra khi sĩ quan dùng mệnh lệnh hành chính áp đặt thay vì kết hợp hai thế mạnh này.',
    formula: 'Công thức tạo đồng thuận 3 bước: Tôn trọng kinh nghiệm (Hỏi ý kiến trước) → Thử nghiệm chung (Đo số liệu cùng nhau) → Ghi nhận công khai (Nêu tên đóng góp của tổ trong giao ban).',
    z181Case: 'Khi cần chuẩn hóa lại nhiệt độ mỏ hàn tay từ 380°C xuống 330°C để tránh bong pad đồng trên mạch nhiều lớp, thay vì ra lệnh cắt ngay, kỹ sư mời thợ bậc 6 cùng hàn thử 5 mẫu rồi soi kính hiển vi đo độ thấm ướt thiếc. Nhìn thấy pad không bị cháy nhựa nền, bác thợ tự động ủng hộ và nhắc cả tổ làm theo.',
    checklist: [
      'Xuống trực tiếp vị trí thao tác khi trao đổi cải tiến, tránh gửi văn bản khô cứng từ phòng kỹ thuật.',
      'Phê bình thao tác sai riêng tư (1-1), khen ngợi sáng kiến cải tiến công khai trước toàn tổ.',
      'Luôn hỏi: "Theo kinh nghiệm của chú/anh, bước này có điểm nào gây vướng tay khi làm cả ca không?"'
    ],
    quiz: [
      {
        q: 'Cách tiếp cận nào tạo sự đồng thuận bền vững nhất khi muốn đổi nhiệt độ mỏ hàn của thợ bậc 6 lâu năm?',
        opts: ['Cùng hàn thử mẫu đối chứng và soi kính hiển vi xem số liệu thực tế', 'Ban hành thông báo yêu cầu ký cam kết tuân thủ ngay', 'Nhờ quản đốc nhắc nhở trong cuộc họp toàn xưởng'],
        ans: 0,
        exp: 'Thợ giỏi nể dữ liệu thực tế và sự tôn trọng tay nghề — chứng minh trực quan tại bàn làm việc hiệu quả hơn mệnh lệnh giấy.'
      },
      {
        q: 'Nguyên tắc giao tiếp kỷ luật khi phát hiện thợ lớn tuổi thao tác sai quy trình là gì?',
        opts: ['Góp ý riêng 1-1 tập trung vào quy trình/rủi ro kỹ thuật, không phê bình công khai gây mất mặt', 'Phê bình công khai ngay trước tổ để răn đe', 'Lờ đi để giữ hòa khí trong tổ'],
        ans: 0,
        exp: 'Kiên định tiêu chuẩn kỹ thuật nhưng giữ thể diện cho người lớn tuổi là chìa khóa xây dựng uy tín chỉ huy.'
      }
    ]
  },
  {
    id: 'ml5', tag: 'Độ tin cậy & Vòng đời', readTime: '5 phút',
    title: 'Phân tích Độ tin cậy MTBF (MIL-HDBK-217F) & Derating Khí tài',
    summary: 'Dự báo tuổi thọ khí tài điện tử và áp dụng hệ số giảm tải (Derating) để ngăn hỏng hóc sớm ngoài chiến trường.',
    core: 'Mọi thiết bị điện tử tuân theo Đường cong bồn tắm (Bathtub Curve) gồm 3 giai đoạn: Hỏng sớm (Infant Mortality — loại bỏ bằng Burn-in Test), Hoạt động ổn định (tỷ lệ hỏng hằng số λ → MTBF = 1/λ), và Lão hóa (Wear-out). Theo định luật Arrhenius, cứ nhiệt độ mối nối (Junction Temp) tăng thêm 10°C, tốc độ lão hóa linh kiện tăng xấp xỉ gấp đôi (quy tắc 10°C). Do đó, thiết kế khí tài quân sự tuyệt đối không chạy linh kiện sát thông số tối đa.',
    formula: 'Quy tắc Derating chuẩn khí tài (MIL-STD-975 / NAVMAT): (1) Tụ hóa/Tantalum: điện áp làm việc ≤ 50% V_rated; (2) Điện trở công suất: P_work ≤ 50% P_rated; (3) MOSFET/IC nguồn: nhiệt độ mối nối Tj ≤ 105°C (thấp hơn Tj_max 125–150°C tối thiểu 25°C).',
    z181Case: 'Một bo nguồn điều khiển dùng tụ Tantalum 16V trên đường nguồn 12V (75% điện áp định mức) bị cháy nổ ngẫu nhiên 2% khi đóng mở nguồn đột ngột. Khi tăng cấp Derating lên tụ 25V (chạy ở 48% định mức) và thêm điện trở hạn dòng khởi động, tỷ lệ hỏng tụ giảm về 0% trên 1.000 bo liên tiếp.',
    checklist: [
      'Rà soát toàn bộ tụ Tantalum và tụ hóa trên BOM: điện áp làm việc thực tế không vượt quá 50–60% điện áp ghi trên thân.',
      'Đo nhiệt độ thực tế bằng camera nhiệt (Thermal Camera) trên bo chạy tải tối đa ở 55°C môi trường để kiểm tra điểm nóng.',
      'Tính MTBF sơ bộ cho cụm nguồn/cảm biến trước khi bảo vệ thiết kế hoặc làm hồ sơ nghiệm thu cấp Tổng cục.'
    ],
    quiz: [
      {
        q: 'Đường nguồn 12V DC trên khí tài quân sự cần chọn tụ Tantalum có điện áp định mức (Rated Voltage) tối thiểu bao nhiêu theo chuẩn Derating 50%?',
        opts: ['25V (12V ≤ 50% × 25V)', '16V (dư 4V là đủ an toàn)', '12V (đúng bằng điện áp mạch)'],
        ans: 0,
        exp: 'Tụ Tantalum rất nhạy với xung dòng khởi động; chuẩn quân sự bắt buộc Derating ≤ 50% điện áp định mức nên 12V phải chọn tụ ≥ 25V.'
      },
      {
        q: 'Thử nghiệm Burn-in Test (chạy rà ở nhiệt độ/tải cao trước khi xuất xưởng) nhằm loại bỏ giai đoạn nào của Đường cong bồn tắm?',
        opts: ['Giai đoạn hỏng sớm (Infant Mortality)', 'Giai đoạn hoạt động ổn định (Useful Life)', 'Giai đoạn lão hóa (Wear-out)'],
        ans: 0,
        exp: 'Burn-in ép các linh kiện có khuyết tật tiềm ẩn bộc lộ sớm tại nhà máy trước khi giao khí tài về đơn vị.'
      }
    ]
  },
  {
    id: 'ml6', tag: 'An toàn & Kỷ luật', readTime: '4 phút',
    title: 'Kiểm soát ESD & Quản trị cấu hình (ECO)',
    summary: 'Hai tuyến phòng thủ bảo vệ độ tin cậy dài hạn của khí tài điện tử – quang học quốc phòng.',
    core: 'Phóng tĩnh điện (ESD) từ cơ thể người dù chỉ 100V (mắt không thấy, tay không cảm nhận được — ngưỡng cảm giác người là ~3.000V) đã đủ phá hủy lớp oxit cổng của MOSFET/IC quang điện tử, gây lỗi chết ngầm (Latent defect) sau vài tháng. Song song đó, Quản trị cấu hình (ECO) đảm bảo 100% sản phẩm xuất xưởng khớp tuyệt đối với bản vẽ, BOM và firmware đã phê duyệt.',
    formula: 'Ngưỡng chuẩn khu vực bảo vệ ESD (EPA theo ANSI/ESD S20.20): Điện trở nối đất vòng đeo tay 1 MΩ (dải đạt 0,75–35 MΩ); độ ẩm xưởng khuyến nghị 40–60% RH.',
    z181Case: 'Một lô cảm biến quang hoạt động tốt khi xuất xưởng nhưng hỏng 8% sau 4 tháng lưu kho ở đơn vị. Điều tra phát hiện khâu đóng gói dùng túi nilon thường thay vì túi Shielding ESD màu xám bạc, tạo xung tĩnh điện khi vận chuyển rung xóc.',
    checklist: [
      'Bắt buộc đo kiểm vòng đeo tay ESD đầu ca và ghi sổ nhật ký EPA.',
      'Tuyệt đối không đặt bo mạch trần trực tiếp lên mặt bàn nhựa thường hoặc túi nilon không chống tĩnh điện.',
      'Mọi thay đổi linh kiện thay thế, giá trị điện trở hay bản firmware đều phải có phiếu ECO phê duyệt trước khi chạy chuyền.'
    ],
    quiz: [
      {
        q: 'Vì sao lỗi ESD trên linh kiện bán dẫn đặc biệt nguy hiểm với khí tài quốc phòng?',
        opts: ['Gây lỗi chết ngầm (Latent defect): test xuất xưởng vẫn đạt nhưng hỏng sau vài tháng sử dụng', 'Luôn gây cháy nổ ngay lập tức trên bàn lắp ráp', 'Chỉ ảnh hưởng đến điện trở công suất lớn'],
        ans: 0,
        exp: 'Xung ESD 100–500V làm tổn thương vi mô lớp oxit cổng; bo vẫn chạy qua bài test nhanh nhưng suy thoái nhanh khi gặp nhiệt/ẩm.'
      },
      {
        q: 'Trong vùng bảo vệ EPA theo ANSI/ESD S20.20, dải điện trở nối đất đạt chuẩn của vòng đeo tay ESD là bao nhiêu?',
        opts: ['0,75 MΩ – 35 MΩ (tích hợp điện trở an toàn 1 MΩ)', '0 Ω (nối thẳng dây đồng xuống đất không qua điện trở)', '> 100 MΩ để cách ly hoàn toàn'],
        ans: 0,
        exp: 'Điện trở 1 MΩ vừa xả tĩnh điện an toàn vừa bảo vệ người thợ không bị giật nếu vô tình chạm điện lưới.'
      }
    ]
  },
  {
    id: 'ml7', tag: 'Tiêu chuẩn IPC / MIL', readTime: '5 phút',
    title: 'Đọc & Phân định lỗi mối hàn IPC-A-610 Class 3',
    summary: 'Phân biệt nhanh chuẩn Đạt (Target/Acceptable) và Loại (Defect) cho sản phẩm điện tử quân sự cấp độ tin cậy cao nhất.',
    core: 'IPC-A-610 chia 3 cấp: Class 1 (đồ gia dụng), Class 2 (công nghiệp/lưỡng dụng) và Class 3 (quân sự, hàng không — không được phép gián đoạn hoạt động). Ở Class 3, tiêu chí khắt khe hơn rõ rệt về độ thấm ướt thiếc, độ lệch chân linh kiện và độ điền đầy lỗ xuyên mạch (THT).',
    formula: '3 con số vàng IPC-A-610 Class 3: (1) Lệch ngang chân IC dán (Side Overhang) tối đa ≤ 25% chiều rộng chân (Class 2 cho phép 50%); (2) Độ điền đầy thiếc lỗ THT tối thiểu ≥ 75% chiều dày bo mạch; (3) Không chấp nhận bất kỳ vết nứt mối hàn, bi thiếc rời hay cầu hàn nào.',
    z181Case: 'Khi kiểm tra ngoại quan trước nghiệm thu KCS, một số tụ 0603 bị lệch 35% chiều rộng pad. Ở hàng kinh tế Class 2 có thể châm chước, nhưng với bo khí tài Class 3 bắt buộc phải phân loại lỗi, chỉnh lại tọa độ máy Pick-and-Place và rework chuẩn.',
    checklist: [
      'Dùng kính hiển vi phóng đại 10x–40x soi góc lượn mối hàn (Solder Fillet phải lõm bóng, thấm ướt đều).',
      'Kiểm tra chân IC fine-pitch: không lệch quá 25% bề rộng chân, không có dư lượng flux ăn mòn.',
      'Với lỗ cắm THT chịu lực (giắc nguồn, đầu nối): kiểm tra độ điền đầy ≥ 75% cả 2 mặt bo.'
    ],
    quiz: [
      {
        q: 'Một tụ 0603 trên bo khí tài Class 3 bị lệch ngang 35% chiều rộng chân so với pad đồng. Kết luận theo IPC-A-610 là gì?',
        opts: ['Loại (Defect) — Class 3 chỉ cho phép lệch ngang tối đa ≤ 25%', 'Đạt (Acceptable) — vì dưới 50%', 'Chỉ tính lỗi nếu lệch > 50%'],
        ans: 0,
        exp: 'Ngưỡng 50% là của Class 2 (công nghiệp); Class 3 (quân sự) siết chặt ở mức ≤ 25% để đảm bảo độ bền rung xóc và chu kỳ nhiệt.'
      },
      {
        q: 'Độ điền đầy thiếc tối thiểu trong lỗ xuyên mạch (THT) theo IPC-A-610 Class 3 là bao nhiêu?',
        opts: ['≥ 75% chiều dày bo mạch', '≥ 50% chiều dày bo mạch', '≥ 25% chiều dày bo mạch'],
        ans: 0,
        exp: 'Class 3 yêu cầu thiếc điền đầy tối thiểu 75% chiều dày PCB đối với lỗ mạ xuyên mạch chịu lực.'
      }
    ]
  },
  {
    id: 'ml8', tag: 'SMT / Mạch in', readTime: '4 phút',
    title: 'Quản trị độ nhạy ẩm MSL & Sấy nướng (J-STD-033)',
    summary: 'Ngăn chặn hiện tượng nổ nứt vi mạch (Popcorning) khi chạy lò Reflow do linh kiện hút ẩm.',
    core: 'Vỏ nhựa epoxy của IC dán (QFP, BGA, QFN) có tính hút ẩm từ không khí. Khi đi qua lò reflow ở 220–260°C, hơi nước bên trong hóa hơi đột ngột giãn nở gấp hàng trăm lần, gây bong tách lớp (delamination) hoặc nứt vỡ thân IC (hiệu ứng bỏng ngô — Popcorning). Tiêu chuẩn IPC/JEDEC J-STD-033 phân loại từ MSL 1 (không giới hạn) đến MSL 6 (phải sấy ngay trước khi hàn).',
    formula: 'Quy tắc theo dõi Floor Life (≤30°C / 60% RH): MSL 3 = 168 giờ (7 ngày); MSL 4 = 72 giờ; MSL 5 = 48 giờ. Hết Floor Life hoặc thẻ chỉ thị ẩm (HIC) chuyển màu hồng → Bắt buộc sấy nướng ở 125°C (khay chịu nhiệt) hoặc 90°C (cuộn băng thường) theo bảng J-STD-033.',
    z181Case: 'Một cuộn IC FPGA (MSL 3) được mở túi hút ẩm để chạy thử 20 bo rồi cất tủ thường 2 tuần, sau đó mang ra chạy loạt khiến 15% bo bị lỗi chập chờn khi thử sốc nhiệt. Giải pháp: dán tem ghi giờ mở túi (Open Time) và cất vào tủ chống ẩm <5% RH ngay sau khi kết thúc ca.',
    checklist: [
      'Kiểm tra thẻ chỉ thị ẩm (HIC) ngay khi cắt túi MBB (Moisture Barrier Bag).',
      'Dán nhãn giờ mở túi lên cuộn/khay linh kiện từ MSL 2a trở lên.',
      'Lưu trữ cuộn đang dùng dở trong tủ hút ẩm <5% RH để tạm dừng đồng hồ Floor Life.'
    ],
    quiz: [
      {
        q: 'Một cuộn IC chuẩn MSL 3 được mở túi để ngoài xưởng (28°C / 55% RH). Thời gian Floor Life tối đa trước khi phải sấy nướng là bao lâu?',
        opts: ['168 giờ (7 ngày)', '72 giờ (3 ngày)', 'Không giới hạn'],
        ans: 0,
        exp: 'Theo J-STD-033, MSL 3 có Floor Life 168 giờ ở điều kiện ≤30°C / 60% RH.'
      },
      {
        q: 'Nếu cần sấy nướng lại IC đóng trong cuộn băng nhựa thường (Tape & Reel không chịu nhiệt cao), nên chọn mức nhiệt nào?',
        opts: ['90°C (hoặc 40°C theo nhãn cuộn) — không sấy 125°C vì làm chảy băng nhựa', '125°C trong 24 giờ cho nhanh', '180°C để khử ẩm triệt để'],
        ans: 0,
        exp: 'Sấy 125°C chỉ áp dụng cho khay chịu nhiệt (High-Temp Tray); cuộn băng thường sẽ biến dạng/chảy ở 125°C.'
      }
    ]
  },
  {
    id: 'ml9', tag: 'Mạch nguồn / RF / Nhúng', readTime: '5 phút',
    title: 'Thiết kế chống nhiễu EMI/EMC cho bo nguồn & RF (MIL-STD-461G)',
    summary: 'Nguyên tắc layout PCB thực chiến giúp mạch vượt qua bài test phát xạ và miễn nhiễm điện từ ngay lần đầu.',
    core: 'Nhiễu điện từ (EMI) sinh ra chủ yếu từ hai nguồn: vòng dòng điện biến thiên nhanh (di/dt lớn ở mạch Buck/Boost) và nút điện áp nhảy nhanh (dv/dt lớn ở chân SW của IC nguồn hoặc xung clock tốc độ cao). Để đạt MIL-STD-461G, phải xử lý từ khâu layout PCB thay vì chờ hỏng mới dán băng đồng chắp vá.',
    formula: '3 quy tắc layout bất biến: (1) Giữ diện tích vòng dòng nóng (Hot Loop: tụ đầu vào → MOSFET → diode/cuộn cảm) nhỏ tối đa; (2) Không bao giờ cắt đứt lớp Ground Plane bên dưới đường tín hiệu cao tần/clock; (3) Đặt tụ lọc 100nF sát chân nguồn IC (< 2 mm) và nối thẳng xuống lớp mass bằng via ngắn.',
    z181Case: 'Một bo mạch nguồn xung 24V→5V gây nhiễu sọc ngang lên màn hình khối quang điện tử bên cạnh. Thay vì bọc chì nặng nề, kỹ sư thu gọn vòng hồi tiếp tụ đầu vào từ 18 mm xuống 4 mm, thêm cuộn chặn chế độ chung (Common-Mode Choke) ở đầu vào và hộp chụp EMI Shielding Can — mức nhiễu phát xạ giảm hơn 18 dB.',
    checklist: [
      'Tách rõ vùng mạch nguồn công suất, vùng số tốc độ cao và vùng tương tự/RF nhạy cảm trên PCB.',
      'Bố trí via khâu mass (Stitching Vias) dọc mép bo mạch và xung quanh hộp chụp EMI cách nhau ≤ λ/20.',
      'Đặt linh kiện TVS và lọc LC ngay sát giắc kết nối đầu vào/ra.'
    ],
    quiz: [
      {
        q: 'Khi layout mạch nguồn xung Buck Converter, đường mạch nào bắt buộc phải thu gọn diện tích vòng lặp nhỏ nhất có thể?',
        opts: ['Vòng dòng nóng (Hot Loop: Tụ đầu vào → MOSFET khóa → Diode/MOSFET dưới)', 'Đường LED báo nguồn đầu ra', 'Đường dây nối công tắc vỏ hộp'],
        ans: 0,
        exp: 'Hot Loop mang dòng xung có tốc độ biến thiên di/dt cực lớn, đóng vai trò như một anten vòng phát xạ nhiễu từ trường.'
      },
      {
        q: 'Điều gì xảy ra nếu đường tín hiệu cao tần hoặc xung clock chạy vắt ngang qua một khe cắt trên lớp Ground Plane bên dưới?',
        opts: ['Dòng hồi tiếp phải đi vòng rộng, tạo anten phát xạ EMI mạnh và sai lệch trở kháng', 'Giúp cách ly nhiễu tốt hơn giữa hai vùng', 'Không ảnh hưởng gì ở tần số > 10 MHz'],
        ans: 0,
        exp: 'Ở tần số cao, dòng hồi tiếp luôn chạy ngay dưới đường tín hiệu theo đường trở kháng nhỏ nhất; cắt Ground Plane phá vỡ đường hồi tiếp này.'
      }
    ]
  },
  {
    id: 'ml10', tag: 'Tiêu chuẩn IPC / MIL', readTime: '4 phút',
    title: 'Nhiệt đới hóa & Chống ăn mòn khí tài tại Việt Nam',
    summary: 'Bảo vệ bo mạch và cơ khí chính xác trước khí hậu nóng ẩm, nấm mốc và sương muối ven biển.',
    core: 'Khí hậu Việt Nam có độ ẩm thường xuyên 80–95%, biên độ nhiệt ngày đêm lớn và vùng biển có hơi muối ăn mòn cực mạnh. Bo mạch điện tử không được nhiệt đới hóa đúng quy chuẩn sẽ nhanh chóng xuất hiện dòng rò ký sinh, điện hóa di cư (Dendritic growth) gây chập mạch và nấm mốc phá hỏng lớp phủ quang học.',
    formula: 'Quy trình phủ bảo vệ Conformal Coating chuẩn IPC-CC-830: Rửa sạch dư lượng flux (độ nhiễm ion < 1,56 µg/cm² NaCl tương đương) → Sấy khô bo ở 80°C trong 2 giờ → Che chắn giắc nối/điểm test → Phủ đều độ dày 25–75 µm (Acrylic/Urethane) → Soi đèn UV kiểm tra 100% lỗ kim.',
    z181Case: 'Khí tài thử nghiệm môi trường ẩm nóng 40°C / 95% RH bị sụt áp mạch cao áp do còn vết muối tay và dư lượng flux chưa rửa sạch nằm bên dưới lớp sơn phủ. Bổ sung bước rửa siêu âm bằng dung môi chuyên dụng trước khi phủ đã giải quyết dứt điểm.',
    checklist: [
      'Tuyệt đối không phủ Conformal Coating khi bo chưa rửa sạch flux và chưa sấy khử ẩm.',
      'Dùng đèn UV (365 nm) kiểm tra độ đồng đều và bọt khí sau khi sấy khô lớp phủ.',
      'Tránh ghép trực tiếp 2 kim loại có thế điện hóa chênh lệch lớn (như Nhôm tiếp xúc Đồng trần) ở vỏ khí tài.'
    ],
    quiz: [
      {
        q: 'Tại sao tuyệt đối không được phủ Conformal Coating khi chưa rửa sạch dư lượng flux và dấu vân tay?',
        opts: ['Ion muối/flux bị nhốt dưới lớp phủ sẽ hút ẩm thẩm thấu gây ăn mòn điện hóa và dòng rò chập mạch', 'Lớp phủ sẽ khô nhanh quá mức', 'Không soi thấy dưới đèn UV'],
        ans: 0,
        exp: 'Phủ sơn lên bề mặt bẩn tạo môi trường ăn mòn ngầm (Dendritic growth) còn nguy hiểm hơn cả bo không phủ.'
      },
      {
        q: 'Độ dày tiêu chuẩn của lớp phủ bảo vệ Conformal Coating (Acrylic/Urethane) theo IPC-CC-830 thường nằm trong dải nào?',
        opts: ['25 – 75 µm', '1 – 5 µm', '300 – 500 µm'],
        ans: 0,
        exp: 'Quá mỏng (<25 µm) dễ thủng lỗ kim ở cạnh sắc chân IC; quá dày (>125 µm) dễ nứt khi gặp chu kỳ sốc nhiệt.'
      }
    ]
  },
  {
    id: 'ml11', tag: 'SMT / Mạch in', readTime: '4 phút',
    title: 'Thiết kế Đồ gá kiểm thử (Test Jig) chống sai lỗi',
    summary: 'Rút ngắn 50% thời gian đo kiểm cuối chuyền và tăng độ lặp lại số liệu bằng đồ gá bàn kim (Pogo Pin).',
    core: 'Đo kiểm thủ công bằng que đo đồng hồ vạn năng vừa chậm, vừa dễ trượt tay gây chập mạch cháy bo, lại phụ thuộc kỹ năng từng người. Thiết kế đồ gá kiểm thử bằng kim lò xo (Pogo Pin) kết hợp chốt định vị bất đối xứng giúp thao tác kẹp–đo–nhả chỉ mất vài giây và cực dễ nhân rộng cho công nhân mới.',
    formula: 'Yêu cầu DFT tối thiểu cho bàn kim: Đường kính Test Point ≥ 1,0 mm; khoảng cách tâm giữa 2 Test Point ≥ 2,0 mm (tối ưu 2,54 mm); bố trí đủ 2 lỗ định vị (Tooling Holes) không mạ đồng ở 2 góc chéo bo mạch.',
    z181Case: 'Sáng kiến chế tạo đồ gá đo tự động 12 điểm nguồn và tín hiệu bằng Pogo Pin kết hợp mạch vi điều khiển báo đèn Đạt/Lỗi (Pass/Fail) giúp rút ngắn thời gian test 1 bo từ 6 phút xuống còn 45 giây — đây là dạng đề tài rất dễ đạt giải cao tại Giải thưởng Sao Mai.',
    checklist: [
      'Thiết kế chốt định vị lệch tâm để không thể đặt ngược chiều bo mạch vào đồ gá.',
      'Chọn đúng đầu kim Pogo Pin (đầu vương miện cho pad phẳng, đầu nhọn cho lỗ via) và thay định kỳ sau 50.000 chu kỳ.',
      'Tích hợp mạch bảo vệ quá dòng/ngắn mạch đầu vào nguồn cấp của đồ gá để không cháy máy đo khi bo lỗi.'
    ],
    quiz: [
      {
        q: 'Loại đầu kim Pogo Pin nào phù hợp nhất để tiếp xúc ổn định trên pad phẳng (Test Point) có phủ thiếc?',
        opts: ['Đầu vương miện (Crown tip) nhiều răng nhỏ xuyên qua lớp oxit mỏng', 'Đầu tròn trơn (Spherical)', 'Đầu phẳng hoàn toàn'],
        ans: 0,
        exp: 'Đầu vương miện tạo nhiều điểm tiếp xúc đồng thời, xuyên qua màng oxit nhẹ mà không làm trầy sâu pad hàn.'
      },
      {
        q: 'Bắt buộc phải có tính năng bảo vệ gì trên mạch cấp nguồn của Test Jig trước khi đưa xuống phân xưởng?',
        opts: ['Mạch giới hạn dòng / ngắt ngắn mạch tức thời để bo lỗi không làm cháy bộ nguồn và đồ gá', 'Quạt tản nhiệt công suất lớn', 'Đèn LED trang trí nhiều màu'],
        ans: 0,
        exp: 'Khi gặp bo bị chập nguồn Vcc–GND, mạch bảo vệ quá dòng (eFuse/current limit) sẽ ngắt ngay và báo đỏ an toàn.'
      }
    ]
  },
  {
    id: 'ml12', tag: 'Quản lý sản xuất', readTime: '4 phút',
    title: 'Quản trị linh kiện thay thế & Phát hiện linh kiện giả (Counterfeit)',
    summary: 'Kiểm soát rủi ro chuỗi cung ứng khi IC chuyên dụng khan hiếm hoặc ngưng sản xuất (EOL).',
    core: 'Khi IC rơi vào trạng thái EOL/NRND hoặc đứt gãy nguồn cung, rủi ro mua phải linh kiện tái chế (Remarked/Refurbished) từ kênh thương mại tự do rất cao. Linh kiện giả thường vẫn chạy được lúc test nhanh nhưng chết hàng loạt khi thử nghiệm nhiệt độ cao/thấp hoặc rung xóc.',
    formula: 'Quy trình kiểm tra nhanh linh kiện nghi ngờ (theo AS6081 rút gọn): (1) Soi ký hiệu laser/mực in (dùng tăm bông thấm Acetone lau nhẹ kiểm tra sơn lại bề mặt — Blacktopping); (2) Soi kính hiển vi kiểm tra dấu mài xước, chân hàn lại hoặc lệch màu mạ; (3) Đo đường cong I-V hoặc test nhiệt mẫu đại diện.',
    z181Case: 'Khi tiếp nhận lô IC ổn áp mua gấp từ nhà phân phối phụ, kỹ sư QA phát hiện 2 mã lô (Date Code) khác nhau trong cùng 1 cuộn băng và chân linh kiện có vết xước kẹp nhỏ. Kịp thời từ chối nhập kho đã tránh được thiệt hại hỏng 300 bo mạch.',
    checklist: [
      'Ưu tiên tuyệt đối nhà phân phối ủy quyền (Authorized Distributor) và yêu cầu đầy đủ giấy chứng nhận xuất xứ/chất lượng (CO/CQ).',
      'Luôn chuẩn bị sẵn ít nhất 1 mã linh kiện thay thế tương đương đã phê duyệt trong BOM (AVL).',
      'Kiểm tra ngoại quan dưới kính hiển vi và thử test Acetone với mọi lô IC nhập từ nguồn phụ.'
    ],
    quiz: [
      {
        q: 'Phép thử dùng tăm bông thấm Acetone lau nhẹ lưng IC (theo AS6081) nhằm phát hiện thủ đoạn làm giả nào?',
        opts: ['Blacktopping (mài mã cũ, phủ lớp sơn đen mới rồi in lại mã IC đắt tiền)', 'Kiểm tra độ dẫn điện của chân IC', 'Tẩy sạch độ ẩm MSL'],
        ans: 0,
        exp: 'Lớp sơn phủ lại (blacktopping) sẽ bị hòa tan hoặc bám đen lên tăm bông khi gặp dung môi Acetone, trong khi vỏ epoxy nguyên bản không bị ảnh hưởng.'
      },
      {
        q: 'Dấu hiệu nào trên một cuộn băng IC mới nhập kho cảnh báo nguy cơ rất cao là hàng tái chế/gom lô?',
        opts: ['Xuất hiện nhiều mã Date Code khác nhau trong cùng một cuộn băng và chân có vết xước mạ', 'Mã Date Code đồng nhất toàn cuộn', 'Có đủ CO/CQ từ hãng sản xuất'],
        ans: 0,
        exp: 'Hàng chính hãng nguyên cuộn từ nhà máy luôn đồng nhất Lot/Date Code; trộn nhiều Date Code là dấu hiệu kinh điển của hàng gom/tái chế.'
      }
    ]
  },
  // ==================== 6 NEW v12 Z181 CORE MODULES (OPTOELECTRONICS, HV, RF, AUTOMATION, SPC, OPTO-MECH) ====================
  {
    id: 'ml13', tag: 'Quang điện tử', readTime: '5 phút',
    title: 'Ống Khuếch Đại Ánh Sáng Yếu (EOP 2+/3): FOM, SNR & Kiểm Soát Đốm Đen',
    summary: 'Nắm vững các thông số cốt lõi của trái tim khí tài nhìn đêm và quy trình lắp ráp sạch chống suy giảm chất lượng ảnh.',
    core: 'Ống khuếch đại ánh sáng yếu (Image Intensifier Tube — EOP) chuyển photon ánh sáng sao/trăng cực yếu thành electron tại Photocathode, nhân hàng chục nghìn lần qua tấm vi kênh (MCP — Microchannel Plate) rồi đập lên màn huỳnh quang (Phosphor Screen) tạo ảnh rõ nét. Ba chỉ tiêu quyết định đẳng cấp ống EOP là Độ phân giải (Resolution, đơn vị lp/mm), Tỷ số tín hiệu/nhiễu (SNR), và Halo (vầng sáng quanh nguồn sáng điểm).',
    formula: 'Chỉ số phẩm chất tổng hợp: FOM = Resolution (lp/mm) × SNR (ví dụ: 64 lp/mm × 25 = 1.600). Ngoài ra phải kiểm soát chặt kích thước/vị trí đốm đen (Dark Spots) phân theo 3 vùng tâm (Zone 1–2–3) — Zone 1 (vòng tròn tâm ngắm) gần như không chấp nhận đốm lớn.',
    z181Case: 'Giả định: khi lắp một cụm quang học, một số ống bị mờ nhẹ sau 30 ngày lưu kho. Truy vết phát hiện keo cố định vòng đệm chưa sấy đúng chu kỳ gây thoát khí (Outgassing) bám lên bề mặt thấu kính thị kính. Chuyển sang keo đạt chuẩn Low-Outgassing (ASTM E595) và nạp khí Nitơ khô đã triệt tiêu hoàn toàn hiện tượng này.',
    checklist: [
      'Tuyệt đối không cấp nguồn bật thử ống EOP ngoài môi trường ánh sáng mạnh khi chưa đóng nắp lọc giảm sáng (Pinhole Cap).',
      'Kiểm tra bản đồ đốm đen (Spot Spec Sheet) theo 3 vùng Zone 1–2–3 và thông số FOM trước khi ghép vào thân kính.',
      'Thao tác lắp ghép hệ thấu kính – ống EOP trong tủ sạch (Clean Bench) chống bụi sợi và kiểm tra độ kín khí Nitơ (Purge Test).'
    ],
    quiz: [
      {
        q: 'Một ống EOP có Độ phân giải 64 lp/mm và SNR = 24. Chỉ số FOM (Figure of Merit) của ống là bao nhiêu?',
        opts: ['1.536', '88', '2,67'],
        ans: 0,
        exp: 'FOM = Resolution (lp/mm) × SNR = 64 × 24 = 1.536 — là thước đo tổng hợp quan trọng nhất đánh giá tầm phát hiện mục tiêu ban đêm.'
      },
      {
        q: 'Nguyên nhân nào dễ gây mờ đục bên trong cụm quang kín sau vài tuần dù lúc lắp ráp thấu kính rất sạch?',
        opts: ['Hiện tượng thoát khí (Outgassing) từ keo dán hoặc vật liệu nhựa không đạt chuẩn quang học', 'Thay pin mới có điện áp chuẩn 3V', 'Nạp khí Nitơ khô tinh khiết'],
        ans: 0,
        exp: 'Dung môi và hợp chất dễ bay hơi trong keo thường bốc hơi khi gặp nhiệt và ngưng tụ thành màng mờ trên bề mặt thấu kính phủ AR.'
      }
    ]
  },
  {
    id: 'ml14', tag: 'Mạch nguồn / RF / Nhúng', readTime: '5 phút',
    title: 'Kỹ Thuật Nguồn Cao Áp (kV) & Đổ Keo Potting Chống Phóng Điện',
    summary: 'Thiết kế và thi công cụm nguồn cao áp cho ống EOP/cảm biến ổn định tuyệt đối trong môi trường nóng ẩm 95% RH.',
    core: 'Các khối nguồn cao áp (từ vài trăm Volt đến 6 kV cho MCP/Anode ống EOP) cực kỳ nhạy với phóng điện vầng quang (Corona), phóng điện bề mặt (Tracking) và dòng rò ký sinh. Trên PCB cao áp, ngoài khoảng cách khe hở (Clearance) và bề mặt (Creepage), phải bo tròn mọi góc đồng sắc nhọn (vì điện trường tập trung cực đại tại mũi nhọn) và xẻ rãnh cắt cơ khí (PCB Routing Slot) giữa cực dương cao áp và mass.',
    formula: 'Quy trình Potting (đổ keo cách điện Epoxy/Silicone) chuẩn: Làm sạch bo → Sấy khử ẩm 70°C/2h → Trộn keo 2 thành phần đúng tỷ lệ khối lượng → Hút chân không khử bọt khí (Degassing ≤ 10 mbar trong 5–10 phút) → Đổ chậm từ góc thấp → Hút chân không lần 2 → Đóng rắn theo đường nhiệt chuẩn.',
    z181Case: 'Một lô khối nguồn cao áp 3 kV bị tiếng kêu "tách tách" phóng điện ngầm khi thử ở 40°C / 90% RH. Khi cắt mẫu kiểm tra phát hiện bọt khí siêu nhỏ bị kẹt dưới chân biến áp cao áp do bỏ qua bước hút chân không lần 2 sau khi rót keo. Chuẩn hóa bước Degassing 2 lần giúp tỷ lệ đạt Hi-Pot tăng từ 82% lên 99,5%.',
    checklist: [
      'Bo tròn tất cả góc đường mạch đồng và pad hàn vùng cao áp (>300V), cắt sạch đầu chân linh kiện nhọn sau khi hàn.',
      'Bố trí rãnh cắt không khí (PCB Slot) rộng ≥ 1,5–2 mm giữa vùng cao áp và vùng điều khiển điện áp thấp.',
      'Bắt buộc hút chân không khử bọt khí keo Potting cả trước và sau khi rót, kiểm tra mẫu bằng máy thử cao áp Hi-Pot.'
    ],
    quiz: [
      {
        q: 'Vì sao bọt khí siêu nhỏ mắc kẹt bên trong khối keo Potting cao áp lại cực kỳ nguy hiểm?',
        opts: ['Không khí có hằng số điện môi thấp hơn keo nên chịu cường độ điện trường rất cao, gây phóng điện cục bộ (Partial Discharge) ăn mòn dần cách điện', 'Làm khối nguồn nặng hơn thiết kế', 'Làm keo lâu khô hơn 10 phút'],
        ans: 0,
        exp: 'Phóng điện cục bộ bên trong bọt khí tạo tia lửa vi mô và khí Ozone, phá hủy dần lớp cách điện cho đến khi đánh thủng hoàn toàn.'
      },
      {
        q: 'Mục đích chính của việc xẻ rãnh cắt cơ khí (PCB Slot) giữa hai đường mạch cao áp là gì?',
        opts: ['Tăng mạnh khoảng cách bề mặt (Creepage) chống phóng điện rò khi bề mặt PCB bị ẩm bẩn', 'Giảm trọng lượng bo mạch', 'Tăng tốc độ truyền tín hiệu số'],
        ans: 0,
        exp: 'Rãnh cắt ngắt quãng bề mặt vật liệu FR4, buộc dòng rò bề mặt không thể đi thẳng giữa hai cực điện áp cao.'
      }
    ]
  },
  {
    id: 'ml15', tag: 'Mạch nguồn / RF / Nhúng', readTime: '5 phút',
    title: 'Đo Kiểm RF Thực Chiến: S11, S21, VSWR & An Toàn Máy VNA / Spectrum',
    summary: 'Đọc đúng tham số tán xạ (S-parameters) cho mạch cao tần và bảo vệ tuyệt đối máy đo RF đắt tiền.',
    core: 'Trong thiết kế và nghiệm thu mạch cao tần, bộ lọc hay anten, hai tham số quan trọng nhất là S11 (Return Loss — tổn hao phản xạ, đánh giá mức độ phối hợp trở kháng 50 Ω) và S21 (Insertion Loss / Gain — suy hao chèn hoặc độ lợi truyền qua). S11 càng âm (ví dụ -15 dB, -20 dB) nghĩa là năng lượng phản xạ về nguồn càng ít, mạch phối hợp càng tốt.',
    formula: 'Mốc quy đổi nhanh: S11 = -10 dB → VSWR ≈ 1,92 (phản xạ 10% công suất — ngưỡng tối thiểu); S11 = -14 dB → VSWR ≈ 1,50 (phản xạ 4% — chuẩn tốt); S11 = -20 dB → VSWR ≈ 1,22 (phản xạ 1% — rất tốt). Công thức: VSWR = (1 + |Γ|) / (1 - |Γ|) với |Γ| = 10^(S11/20).',
    z181Case: 'Một kỹ sư mới đo công suất bộ khuếch đại RF 10W (+40 dBm) bằng máy Spectrum Analyzer (ngưỡng chịu tối đa đầu vào +30 dBm) nhưng quên lắp bộ suy hao (Attenuator) và bộ chặn DC (DC Block), suýt làm cháy tầng trộn đầu vào trị giá hàng trăm triệu. Quy chuẩn xưởng: luôn tính toán công suất đỉnh + gắn cố định Attenuator 20–30 dB công suất lớn trước khi bật nguồn phát.',
    checklist: [
      'Luôn hiệu chuẩn VNA bằng bộ chuẩn SOLT (Short–Open–Load–Thru) tại đúng dải tần và đúng sợi cáp đo trước khi lấy số liệu.',
      'Kiểm tra mức công suất tối đa (Max Input Level) và điện áp DC trên cổng RF trước khi nối vào Spectrum Analyzer/VNA.',
      'Vặn đầu nối SMA bằng cờ-lê lực chuẩn (Torque Wrench), chỉ xoay vòng đai ốc ngoài — không xoay thân giắc làm mòn lõi kim.'
    ],
    quiz: [
      {
        q: 'Đo anten/mạch cao tần trên VNA thấy S11 = -14 dB tại tần số làm việc. Tỷ số sóng đứng VSWR xấp xỉ bao nhiêu?',
        opts: ['VSWR ≈ 1,5 (đạt chuẩn phối hợp trở kháng tốt)', 'VSWR ≈ 5,0 (lệch trở kháng nghiêm trọng)', 'VSWR = 0 (không có sóng)'],
        ans: 0,
        exp: '|Γ| = 10^(-14/20) = 0,20 → VSWR = (1 + 0,2) / (1 - 0,2) = 1,50 (96% công suất được truyền đi).'
      },
      {
        q: 'Trước khi đo một bộ khuếch đại công suất RF +37 dBm (5W) bằng máy phân tích phổ có ngưỡng chịu tối đa +30 dBm, bạn bắt buộc phải gắn thêm gì?',
        opts: ['Bộ suy hao (RF Attenuator) công suất ≥ 10W, độ suy hao ≥ 20 dB (và DC Block nếu có áp DC)', 'Chỉ cần đổi dây cáp ngắn hơn', 'Bật chế độ Zoom tần số trên máy'],
        ans: 0,
        exp: '+37 dBm đi qua suy hao 20 dB còn +17 dBm — nằm an toàn sâu dưới ngưỡng +30 dBm của máy đo.'
      }
    ]
  },
  {
    id: 'ml16', tag: 'Tự động hóa & Số hóa', readTime: '5 phút',
    title: 'Tự Động Hóa Bàn Test Bằng Python (PyVISA / SCPI) & Xuất Biên Bản KCS',
    summary: 'Loại bỏ hoàn toàn sai số ghi chép tay và tăng tốc gấp 5 lần quy trình đo kiểm nghiệm thu lô sản phẩm.',
    core: 'Hầu hết máy đo hiện đại (Oscilloscope Keysight/Tektronix/Rigol, nguồn lập trình, DMM) đều hỗ trợ giao thức lệnh văn bản chuẩn SCPI (Standard Commands for Programmable Instruments) qua cổng USB/LAN/GPIB. Chỉ với vài chục dòng Python dùng thư viện PyVISA, kỹ sư có thể tự động quét điện áp đầu vào, đọc dòng tiêu thụ, đo điện áp ra, tự so sánh ngưỡng LSL/USL và xuất thẳng tệp CSV/biên bản nghiệm thu theo số Serial của từng bo.',
    formula: '4 lệnh SCPI kinh điển: `*IDN?` (hỏi tên & serial máy đo để ghi biên bản), `*RST` (đưa máy về mặc định), `APPL 24.0, 1.5` (cài nguồn 24V, giới hạn dòng 1,5A), `MEAS:VOLT:DC?` (đọc điện áp DC chính xác).',
    z181Case: 'Khâu đo kiểm 15 thông số nguồn và độ gợn sóng cho lô 300 bo mất 8 phút/bo khi ghi chép tay vào Excel và thường xuyên nhầm dấu thập phân. Viết script Python PyVISA kết hợp máy quét mã vạch Serial rút thời gian đo còn 70 giây/bo, 0% lỗi chép tay và có sẵn cột tính Cpk tự động trình KCS — là hướng đề tài Sao Mai cực kỳ thuyết phục.',
    checklist: [
      'Luôn đọc `*IDN?` của máy đo và lưu kèm số tem/ngày hết hạn hiệu chuẩn vào đầu file log kết quả.',
      'Thêm độ trễ ổn định (Settling Time 100–300 ms) sau khi đổi mức điện áp nguồn trước khi gửi lệnh `MEAS?`.',
      'Cài khối `try...finally` trong code để dù script lỗi hay bị ngắt, lệnh `OUTP OFF` luôn chạy để tắt nguồn cấp an toàn cho bo.'
    ],
    quiz: [
      {
        q: 'Trong kịch bản đo tự động bằng Python PyVISA, khối `try...finally` nên đặt lệnh gì ở nhánh `finally`?',
        opts: ['Lệnh tắt ngõ ra nguồn cấp (OUTP OFF) và đóng kết nối thiết bị để đảm bảo an toàn khi có ngoại lệ', 'Lệnh tăng điện áp lên mức tối đa', 'Lệnh xóa toàn bộ file dữ liệu'],
        ans: 0,
        exp: 'Đảm bảo nguồn cấp luôn được ngắt an toàn nếu bo đang test bị lỗi hoặc chương trình dừng đột ngột.'
      },
      {
        q: 'Lệnh SCPI chuẩn nào dùng để truy vấn tên model và số serial của thiết bị đo nhằm lưu truy xuất nguồn gốc hồ sơ KCS?',
        opts: ['*IDN?', '*CLS', 'MEAS:CURR?'],
        ans: 0,
        exp: '`*IDN?` (Identification Query) là lệnh IEEE 488.2 bắt buộc trên mọi thiết bị đo hỗ trợ SCPI.'
      }
    ]
  },
  {
    id: 'ml17', tag: 'Quản lý chất lượng', readTime: '4 phút',
    title: 'Kiểm Soát Quy Trình Thống Kê (SPC) & Quy Tắc Cảnh Báo Trôi Thông Số',
    summary: 'Phát hiện sớm dây chuyền đang trôi về phía ngưỡng lỗi (USL/LSL) trước khi sinh ra phế phẩm hàng loạt.',
    core: 'Kiểm tra đạt/loại (Pass/Fail) chỉ cho biết hàng đã hỏng. SPC (Statistical Process Control) dùng biểu đồ X-bar (trung bình mẫu) và R (độ phân tán) với Giới hạn kiểm soát UCL/LCL (±3σ, nằm bên trong giới hạn kỹ thuật USL/LSL) để phát hiện sớm nguyên nhân đặc biệt (như dao gạt mòn dần, nhiệt lò trôi nhẹ, lô linh kiện mới đổi đặc tính).',
    formula: '4 Quy tắc Western Electric báo động dây chuyền mất kiểm soát (dù chưa vượt USL/LSL): (1) 1 điểm vượt ngoài ±3σ; (2) 2 trên 3 điểm liên tiếp vượt ngoài ±2σ cùng phía; (3) 4 trên 5 điểm liên tiếp vượt ngoài ±1σ cùng phía; (4) 8 điểm liên tiếp nằm cùng một phía đường trung tâm (Shift).',
    z181Case: 'Theo dõi điện áp đầu ra 5,00V (±0,15V) trên chuyền lắp ráp nguồn, dù 100% bo vẫn đạt chuẩn (<5,15V), biểu đồ X-bar ghi nhận 8 lô con liên tiếp đều nằm trên 5,06V và tăng dần. Dừng kiểm tra sớm phát hiện lô điện trở hồi tiếp mới có sai số lệch dương +0,8%, tránh được sự cố tràn ngưỡng ở lô kế tiếp.',
    checklist: [
      'Phân biệt rõ USL/LSL (tiếng nói của thiết kế/KCS) với UCL/LCL (tiếng nói thực tế của dây chuyền).',
      'Lập biểu đồ SPC cho 2–3 thông số trọng yếu nhất (CTQ — Critical to Quality) thay vì vẽ tràn lan mọi thông số.',
      'Quy định rõ phản ứng ngay trên chuyền (OCAP — Out-of-Control Action Plan) khi chạm 1 trong 4 quy tắc cảnh báo.'
    ],
    quiz: [
      {
        q: 'Điểm khác nhau cốt lõi giữa Giới hạn kiểm soát (UCL/LCL) và Giới hạn kỹ thuật (USL/LSL) là gì?',
        opts: ['UCL/LCL tính từ dữ liệu biến động thực tế của quy trình (±3σ), còn USL/LSL do bản vẽ thiết kế/KCS quy định', 'UCL/LCL luôn rộng hơn USL/LSL', 'Hai khái niệm hoàn toàn giống nhau'],
        ans: 0,
        exp: 'Một quy trình có năng lực tốt luôn có UCL/LCL nằm gọn bên trong USL/LSL (Cpk ≥ 1,33).'
      },
      {
        q: 'Trên biểu đồ X-bar, 8 điểm đo liên tiếp đều nằm phía trên đường trung tâm dù chưa chạm USL. Theo quy tắc Western Electric, bạn cần làm gì?',
        opts: ['Cảnh báo quy trình đang bị dịch tâm (Shift) và kiểm tra tìm nguyên nhân đặc biệt ngay', 'Bỏ qua vì chưa có sản phẩm nào hỏng', 'Nới rộng USL cho dễ đạt'],
        ans: 0,
        exp: 'Xác suất 8 điểm ngẫu nhiên liên tiếp cùng nằm 1 phía chỉ là (0,5)^8 ≈ 0,39%, chứng tỏ quy trình đã thay đổi thực sự.'
      }
    ]
  },
  {
    id: 'ml18', tag: 'Quang điện tử', readTime: '5 phút',
    title: 'Gốm Áp Điện, Triệt Tiêu Thị Sai & Độ Bền Cơ–Quang (MIL-STD-810H)',
    summary: 'Đảm bảo cụm cơ khí chính xác, thấu kính và cảm biến áp điện giữ vững độ đồng trục sau rung xóc và va đập.',
    core: 'Thiết bị quang–điện tử và cụm cảm biến gốm áp điện (Piezoelectric) phải chịu gia tốc giật, rung xóc vận chuyển (MIL-STD-810H Method 514.8) và va đập cơ học (Method 516.8). Chỉ cần một thấu kính xê dịch 0,02 mm hoặc ren ốc tự nới lỏng sẽ làm lệch trục ngắm (Boresight Shift) hoặc phát sinh sai số thị sai (Parallax Error).',
    formula: '3 nguyên tắc lắp ghép cơ–quang quân sự: (1) Siết ốc theo trình tự chéo đối xứng bằng tô-vít lực (Torque Driver) để không tạo ứng suất làm méo thấu kính; (2) Dùng keo khóa ren chuyên dụng (Threadlocker như Loctite 243/222) và chấm sơn niêm phong (Torque Seal) 100% ốc định vị; (3) Với gốm áp điện, tuyệt đối không gia nhiệt hàn quá điểm Curie (thường 150–300°C) làm mất tính áp điện (Depolarization).',
    z181Case: 'Giả định: một cụm quang học sau thử rung 3 trục bị lệch điểm ngắm 1,2 MOA vượt ngưỡng cho phép. Kiểm tra phát hiện 2 vít hãm vòng giữ thấu kính không được tẩy dầu mỡ trước khi nhỏ keo khóa ren nên keo không bám dính. Bổ sung bước vệ sinh ren bằng IPA + sơn niêm phong giúp 100% mẫu vượt qua bài thử rung MIL-STD-810H.',
    checklist: [
      'Luôn tẩy sạch dầu gia công trên ren vít bằng cồn IPA trước khi tra keo khóa ren và chấm vạch sơn niêm phong kiểm tra lỏng.',
      'Kiểm tra độ lệch trục quang (Boresight) trên ống chuẩn trực (Collimator) cả TRƯỚC và SAU thử nghiệm rung xóc/sốc nhiệt.',
      'Với cảm biến gốm áp điện, kiểm soát nhiệt độ mỏ hàn và thời gian tiếp xúc < 2 giây (hoặc dùng keo dẫn điện) để tránh khử cực.'
    ],
    quiz: [
      {
        q: 'Điều gì xảy ra nếu hàn dây lên điện cực gốm áp điện (Piezoelectric Ceramic) quá lâu làm nhiệt độ vượt quá nhiệt độ Curie?',
        opts: ['Gốm bị mất phân cực (Depolarization), suy giảm mạnh hoặc mất hoàn toàn hiệu ứng áp điện', 'Gốm tăng độ nhạy gấp đôi', 'Chỉ làm đổi màu nhẹ bên ngoài, không ảnh hưởng tính năng'],
        ans: 0,
        exp: 'Vượt điểm Curie phá vỡ cấu trúc lưỡng cực điện trong tinh thể gốm áp điện và không thể tự phục hồi khi nguội.'
      },
      {
        q: 'Mục đích của vạch sơn niêm phong (Torque Seal) chấm ngang đầu ốc và thân vỏ khí tài sau khi siết lực là gì?',
        opts: ['Phát hiện ngay bằng mắt thường nếu ốc bị xoay lỏng sau thử nghiệm rung xóc hoặc có sự tháo mở trái phép', 'Thay thế hoàn toàn keo khóa ren bên trong', 'Chống thấm nước cho cả thân kính'],
        ans: 0,
        exp: 'Sơn niêm phong giòn sẽ nứt gãy ngay khi ốc nhích nhẹ vài độ, giúp KCS và kỹ sư kiểm tra trực quan tức thì.'
      }
    ]
  }
];

// ==================== 12 DATASHEET & TECHNICAL REPORT ENGLISH PHRASES (v12) ====================
const DATASHEET_PHRASES = [
  { cat: 'Đọc Datasheet', en: 'Stresses beyond those listed under Absolute Maximum Ratings may cause permanent damage.', vi: 'Vượt quá giới hạn tối đa tuyệt đối có thể gây hỏng vĩnh viễn linh kiện — tuyệt đối không thiết kế sát ngưỡng này.' },
  { cat: 'Đọc Datasheet', en: 'Derate linearly above 25°C ambient temperature at 12 mW/°C.', vi: 'Giảm tải tuyến tính công suất cho phép khi nhiệt độ môi trường vượt 25°C (mỗi 1°C giảm 12 mW).' },
  { cat: 'Đọc Datasheet', en: 'Not Recommended for New Designs (NRND) / Last Time Buy (LTB).', vi: 'Không khuyến nghị cho thiết kế mới / Hạn chót đặt mua trước khi hãng ngưng sản xuất (EOL).' },
  { cat: 'Đọc Datasheet', en: 'Place a 0.1 µF ceramic bypass capacitor as close as possible to the VCC pin.', vi: 'Đặt tụ gốm lọc nhiễu 0,1 µF sát chân nguồn VCC nhất có thể (< 2 mm) để chặn nhiễu cao tần.' },
  { cat: 'Đọc Datasheet', en: 'Typical values are measured at TA = 25°C and are not guaranteed by production test.', vi: 'Thông số Typical chỉ đo ở 25°C và không được đảm bảo; tính biên độ khí tài phải dùng cột Min/Max.' },
  { cat: 'Đọc Datasheet', en: 'Moisture Sensitivity Level 3 — 168 hours floor life at ≤30°C / 60% RH.', vi: 'Độ nhạy ẩm cấp 3 — thời gian phơi ngoài không khí tối đa 168 giờ trước khi phải sấy nướng lại.' },
  { cat: 'Báo lỗi / QA', en: 'Root cause was traced to excessive solder paste volume (+22%) caused by stencil under-wipe interval.', vi: 'Nguyên nhân gốc được truy ra là thể tích kem hàn thừa (+22%) do chu kỳ lau mặt dưới stencil quá thưa.' },
  { cat: 'Báo lỗi / QA', en: '100% of suspect lot #2026-04 has been quarantined for X-ray screening (D3 Containment).', vi: '100% lô hàng nghi ngờ #2026-04 đã được cách ly để sàng lọc bằng X-ray (Khoanh vùng D3).' },
  { cat: 'Báo lỗi / QA', en: 'No anomaly observed after 10 thermal cycles (-10°C to +55°C) per the approved test procedure.', vi: 'Không phát hiện bất thường sau 10 chu kỳ nhiệt (-10°C đến +55°C) theo quy trình thử nghiệm đã được phê duyệt.' },
  { cat: 'Báo lỗi / QA', en: 'Please provide CoC/CoA and lot traceability data for the incoming IC shipment.', vi: 'Đề nghị cung cấp giấy chứng nhận hợp chuẩn (CoC/CoA) và dữ liệu truy xuất lô cho đợt nhập IC.' },
  { cat: 'Quang / RF', en: 'Measured return loss (S11) is better than -16 dB across the operating band (VSWR < 1.38).', vi: 'Tổn hao phản xạ S11 đo được tốt hơn -16 dB trên toàn băng tần làm việc (VSWR < 1,38).' },
  { cat: 'Quang / RF', en: 'Optical assembly passed nitrogen purge leak test with zero condensation at -10°C.', vi: 'Cụm quang học đã vượt qua bài thử độ kín nạp khí Nitơ, không đọng sương ở -10°C.' }
];

// ==================== SMT FAULTS & REFLOW PROFILES ====================
const SMT_FAULTS = [
  { name: 'Tombstoning (Dựng bia mộ)', cause: 'Chênh lệch lực căng bề mặt 2 đầu pad do lệch nhiệt lò hoặc lệch vị trí in kem hàn.', fix: 'Giảm tốc độ tăng nhiệt (Ramp rate ≤ 2°C/s), kéo dài vùng Soak 60–90s để 2 pad nóng đều, cân chỉnh lại vị trí gắp.' },
  { name: 'Solder Bridging (Cầu hàn / Chập chân)', cause: 'In kem hàn quá dày, độ nhớt kem thấp hoặc đầu gắp ép linh kiện quá mạnh làm tràn thiếc.', fix: 'Giảm độ dày stencil hoặc thu nhỏ lỗ mở (aperture) 10%, vệ sinh mặt dưới stencil định kỳ, giảm lực ép Z của máy gắp.' },
  { name: 'Cold Solder Joint (Mối hàn nguội)', cause: 'Nhiệt đỉnh (Peak Temp) quá thấp hoặc thời gian trên điểm nóng chảy (TAL) quá ngắn.', fix: 'Tăng nhiệt vùng Peak lên đúng chuẩn (SnPb: 210–220°C; SAC305: 235–245°C), giữ TAL trong khoảng 45–75 giây.' },
  { name: 'Solder Balling (Bi thiếc văng)', cause: 'Kem hàn bị ẩm (hút ẩm), gia nhiệt quá nhanh làm dung môi sôi bắn hoặc mặt nạ hàn bị dính kem.', fix: 'Giữ kem hàn đủ thời gian rã đông (4h) trước khi mở nắp, giảm tốc độ gia nhiệt vùng Pre-heat, vệ sinh stencil sạch.' },
  { name: 'Voiding (Bọt khí trong mối hàn BGA/QFN)', cause: 'Khí flux không thoát kịp ra ngoài trước khi thiếc đông đặc trên pad tản nhiệt lớn.', fix: 'Chia nhỏ lỗ mở stencil trên pad mass lớn dạng cửa sổ (Window Pane, phủ 50–70% diện tích), tối ưu vùng Soak.' },
  { name: 'Head-in-Pillow (Gối đầu BGA)', cause: 'Cong vênh bo mạch hoặc chip BGA ở nhiệt độ cao làm bi thiếc tách khỏi kem hàn rồi mới chạm lại.', fix: 'Sấy khử ẩm BGA theo chuẩn MSL, giảm chênh lệch nhiệt trên/dưới lò, dùng kem hàn hoạt tính flux mạnh hơn.' },
  { name: 'Insufficient Solder (Thiếu thiếc)', cause: 'Tắc lỗ stencil, dao gạt mòn hoặc tỷ lệ diện tích mở lỗ (Area Ratio) < 0,66.', fix: 'Vệ sinh siêu âm stencil, tăng tốc độ/áp lực dao gạt vừa phải, kiểm tra lại thông số độ dày stencil so với kích thước pad.' },
  { name: 'IC Lead Coplanarity (Chân IC hở/kênh)', cause: 'Chân IC bị cong trong quá trình vận chuyển hoặc lực đặt quá nhẹ.', fix: 'Kiểm tra khay Tray đầu vào, bật chế độ kiểm tra độ phẳng chân (Coplanarity Check) bằng camera trên máy gắp.' },
  { name: 'Flux Residue (Dư lượng nhựa thông/ăn mòn)', cause: 'Vùng Soak quá ngắn hoặc rửa bo không sạch sau hàn sửa tay.', fix: 'Tối ưu profile nhiệt để kích hoạt hết flux, dùng kem No-Clean đạt chuẩn hoặc rửa siêu âm kỹ trước khi phủ Conformal Coating.' },
  { name: 'PCB Warpage (Cong vênh bo mạch)', cause: 'Phân bố đồng 2 mặt mất cân đối hoặc nhiệt độ lò vượt quá Tg của vật liệu FR4.', fix: 'Dùng thanh đỡ giữa băng tải lò (Center Support) hoặc khay gá chống cong (Reflow Pallet), cân bằng mật độ đồng khi thiết kế.' }
];

const REFLOW_PROFILES = [
  { zone: '1. Gia nhiệt (Pre-heat)', snpb: '25°C → 100°C (1,5–2,5°C/s)', sac305: '25°C → 150°C (1,5–2,5°C/s)', note: 'Tránh tăng > 3°C/s gây sốc nhiệt tụ gốm MLCC và bắn bi thiếc.' },
  { zone: '2. Ngâm nhiệt (Soak)', snpb: '100°C → 150°C (60–120 giây)', sac305: '150°C → 200°C (60–120 giây)', note: 'Cân bằng nhiệt giữa IC lớn và linh kiện nhỏ, kích hoạt flux làm sạch oxit. Mốc theo J-STD-020; profile thực tế lấy theo datasheet kem hàn.' },
  { zone: '3. Nhiệt đỉnh (Peak Temp)', snpb: '210°C – 225°C (Điểm chảy 183°C)', sac305: '235°C – 248°C (Điểm chảy 217°C)', note: 'Ưu tiên Sn63/Pb37 cho khí tài quân sự để chống râu thiếc (Tin Whiskers).' },
  { zone: '4. Thời gian chảy (TAL)', snpb: '45 – 75 giây (>183°C)', sac305: '45 – 75 giây (>217°C)', note: 'Quá ngắn gây hàn nguội; quá dài làm dày lớp liên kim IMC giòn mối hàn.' },
  { zone: '5. Làm nguội (Cooling)', snpb: '2 – 4°C/giây', sac305: '2 – 4°C/giây', note: 'Làm nguội nhanh vừa phải tạo cấu trúc hạt mịn, mối hàn sáng bóng.' }
];

// ==================== MSL LOOKUP TABLE (IPC/JEDEC J-STD-033) ====================
const MSL_TABLE = {
  '1':  { floor: 'Không giới hạn (≤30°C / 85% RH)', bake125: 'Không cần sấy', bake90: 'Không cần sấy', rule: 'Linh kiện không nhạy ẩm, bảo quản kho tiêu chuẩn.' },
  '2':  { floor: '1 năm (≤30°C / 60% RH)', bake125: '4–8 giờ (tùy độ dày thân)', bake90: '16–24 giờ', rule: 'Đóng túi hút ẩm (MBB) khi lưu kho dài hạn.' },
  '2a': { floor: '4 tuần (≤30°C / 60% RH)', bake125: '8–24 giờ', bake90: '24–48 giờ', rule: 'Dán tem ngày mở túi; cất tủ <5% RH nếu chưa dùng hết.' },
  '3':  { floor: '168 giờ / 7 ngày (≤30°C / 60% RH)', bake125: '24 giờ (thân ≤2mm) · 48 giờ (>2mm)', bake90: '48–96 giờ', rule: 'Rất phổ biến ở IC QFP/BGA. Bắt buộc ghi giờ mở túi và kiểm tra thẻ HIC.' },
  '4':  { floor: '72 giờ / 3 ngày (≤30°C / 60% RH)', bake125: '24–48 giờ', bake90: '72–144 giờ', rule: 'Chỉ mở túi ngay trước ca chạy SMT; trả tủ <5% RH ngay khi dừng chuyền.' },
  '5':  { floor: '48 giờ / 2 ngày (≤30°C / 60% RH)', bake125: '48 giờ', bake90: '96–192 giờ', rule: 'Nhạy ẩm cao. Kiểm soát chặt thời gian từ lúc mở túi đến lúc qua lò Reflow.' },
  '5a': { floor: '24 giờ / 1 ngày (≤30°C / 60% RH)', bake125: '48–72 giờ', bake90: 'Không khuyến nghị (dùng khay 125°C)', rule: 'Phải hàn trong vòng 24 giờ sau khi mở túi hoặc sau khi sấy.' },
  '6':  { floor: 'Bắt buộc sấy trước khi hàn (TOL ghi trên nhãn)', bake125: 'Theo nhãn hãng (thường 24–48 giờ)', bake90: 'Theo nhãn hãng', rule: 'Không dùng trực tiếp từ túi — luôn sấy nướng xong mới đưa lên máy gắp.' }
};

// ==================== IPC-2221B CLEARANCE TABLE (mm, Table 6-1 Electrical Conductor Spacing) ====================
// Cột: B1 lớp trong · B2 ngoài trần ≤3050 m · B3 ngoài trần >3050 m · B4 ngoài phủ polymer vĩnh viễn (bo trần, mọi độ cao)
//      A5 ngoài phủ conformal trên bo đã lắp ráp · A6 chân/đầu cực linh kiện trần · A7 chân/đầu cực linh kiện có phủ conformal
// >500 V: giá trị hàng 301–500 V + (V − 500) × hệ số mm/V của hàng cuối (perV).
const IPC_CLEARANCE_TABLE = [
  { maxV: 15,  B1: 0.05, B2: 0.10, B3: 0.10, B4: 0.05, A5: 0.13, A6: 0.13, A7: 0.13 },
  { maxV: 30,  B1: 0.05, B2: 0.10, B3: 0.10, B4: 0.05, A5: 0.13, A6: 0.25, A7: 0.13 },
  { maxV: 50,  B1: 0.10, B2: 0.60, B3: 0.60, B4: 0.13, A5: 0.13, A6: 0.40, A7: 0.13 },
  { maxV: 100, B1: 0.10, B2: 0.60, B3: 1.50, B4: 0.13, A5: 0.13, A6: 0.50, A7: 0.13 },
  { maxV: 150, B1: 0.20, B2: 0.60, B3: 3.20, B4: 0.40, A5: 0.40, A6: 0.80, A7: 0.40 },
  { maxV: 170, B1: 0.20, B2: 1.25, B3: 3.20, B4: 0.40, A5: 0.40, A6: 0.80, A7: 0.40 },
  { maxV: 250, B1: 0.20, B2: 1.25, B3: 6.40, B4: 0.40, A5: 0.40, A6: 0.80, A7: 0.40 },
  { maxV: 300, B1: 0.20, B2: 1.25, B3: 12.50, B4: 0.40, A5: 0.40, A6: 0.80, A7: 0.80 },
  { maxV: 500, B1: 0.25, B2: 2.50, B3: 12.50, B4: 0.80, A5: 0.80, A6: 1.50, A7: 0.80 }
];
const IPC_CLEARANCE_PER_V = { B1: 0.0025, B2: 0.005, B3: 0.025, B4: 0.00305, A5: 0.00305, A6: 0.00305, A7: 0.00305 };
const IPC_CLEARANCE_LABELS = {
  B1: 'B1 — Lớp trong (Internal)',
  B2: 'B2 — Ngoài, đồng trần, ≤ 3.050 m',
  B3: 'B3 — Ngoài, đồng trần, > 3.050 m',
  B4: 'B4 — Ngoài, phủ polymer vĩnh viễn (bo trần)',
  A5: 'A5 — Ngoài, phủ Conformal trên bo đã lắp',
  A6: 'A6 — Chân/đầu cực linh kiện, không phủ',
  A7: 'A7 — Chân/đầu cực linh kiện, có phủ Conformal'
};

const KCS_STEPS = [
  { id: 'kcs1', text: 'Kiểm tra 100% tem & giấy chứng nhận hiệu chuẩn còn hạn của máy đo (Oscilloscope, nguồn chuẩn, đo công suất quang).' },
  { id: 'kcs2', text: 'Rà soát đầy đủ hồ sơ FAI (First Article Inspection) và bảng đối chiếu linh kiện BOM khớp phiên bản ECO mới nhất.' },
  { id: 'kcs3', text: 'Chuẩn bị sẵn biên bản thử nghiệm môi trường (nhiệt ẩm, rung xóc, burn-in) và bảng thông số dung sai Min/Max (Cpk).' },
  { id: 'kcs4', text: 'Kiểm tra ngoại quan mối hàn theo chuẩn IPC-A-610 Class 3, lớp phủ Conformal Coating (soi UV) và tem niêm phong/số serial.' },
  { id: 'kcs5', text: 'Chạy thử trước kịch bản đo kiểm (Dry-run) toàn bộ các bài test nghiệm thu trên bàn đo để loại bỏ lỗi cáp/giắc nối.' },
  { id: 'kcs6', text: 'Đảm bảo tài liệu kỹ thuật trình KCS đã đóng dấu kiểm soát phiên bản, tuân thủ chặt quy định bảo mật.' }
];


// ==================== v13.0: QUY ĐỔI VỎ SMD & PHÒNG SẠCH ESD ====================
const SMD_PACKAGES = [
  { imp: '0201', metric: '0603', sizeMm: '0.6 × 0.3', power: '1/20 W (0.05 W)', vmax: '25 V', note: 'Mật độ cực cao (RF/module); cần kính hiển vi & mũi hàn siêu nhỏ.' },
  { imp: '0402', metric: '1005', sizeMm: '1.0 × 0.5', power: '1/16 W (0.063 W)', vmax: '50 V', note: 'Phổ biến trên mạch số/RF; tránh gió khò quá mạnh gây bay linh kiện (tombstone).' },
  { imp: '0603', metric: '1608', sizeMm: '1.6 × 0.8', power: '1/10 W (0.1 W)', vmax: '50–75 V', note: 'Chuẩn cân bằng nhất cho sản xuất SMT lẫn hàn tay sửa chữa tại xưởng.' },
  { imp: '0805', metric: '2012', sizeMm: '2.0 × 1.25', power: '1/8 W (0.125 W)', vmax: '150 V', note: 'Dễ kiểm tra mắt thường, chịu xung tốt; hay dùng mạch nguồn phụ & kéo trở.' },
  { imp: '1206', metric: '3216', sizeMm: '3.2 × 1.6', power: '1/4 W (0.25 W)', vmax: '200 V', note: 'Dùng cho trở chia áp cao áp, trở dòng LED, mạch lọc nguồn.' },
  { imp: '1210', metric: '3225', sizeMm: '3.2 × 2.5', power: '1/2 W (0.5 W)', vmax: '200 V', note: 'Tụ gốm dung lượng lớn (MLCC) hoặc trở công suất trung bình.' },
  { imp: '2010', metric: '5025', sizeMm: '5.0 × 2.5', power: '3/4 W (0.75 W)', vmax: '200 V', note: 'Trở shunt đo dòng, mạch công suất; chú ý gia nhiệt đủ để tránh mối hàn lạnh.' },
  { imp: '2512', metric: '6332', sizeMm: '6.3 × 3.2', power: '1 W – 2 W', vmax: '200–250 V', note: 'Trở công suất lớn/shunt; cần pad tản nhiệt rộng theo khuyến nghị datasheet.' }
];

const ESD_CLEANROOM_SPECS = [
  { param: 'Nhiệt độ khu vực SMT / lắp ráp', spec: '20 °C – 26 °C', std: 'IPC-A-610 / J-STD-001', action: 'Ổn định độ nhớt kem hàn, tránh khô kem trên stencil.' },
  { param: 'Độ ẩm tương đối (RH%)', spec: '40% – 60% RH', std: 'ANSI/ESD S20.20', action: '<30% tăng nguy cơ phóng tĩnh điện ESD; >65% làm tăng hút ẩm linh kiện MSL.' },
  { param: 'Điện trở vòng đeo tay ESD', spec: '0.75 MΩ – 35 MΩ', std: 'ANSI/ESD S1.1', action: 'Đo kiểm đầu ca mỗi ngày trước khi chạm vào bo mạch hoặc IC nhạy tĩnh điện.' },
  { param: 'Điện trở bề mặt thảm / bàn ESD', spec: '10⁶ Ω – 10⁹ Ω', std: 'ANSI/ESD S4.1', action: 'Tiêu tán điện tích có kiểm soát; không dùng cồn/chất tẩy phá lớp dẫn điện.' },
  { param: 'Điện áp tĩnh điện tối đa (HBM)', spec: '< 100 V tại vùng EPA', std: 'ANSI/ESD S20.20', action: 'Dùng khử tĩnh điện ionizer nếu có vật liệu cách điện cách bo mạch < 30 cm.' },
  { param: 'Bảo quản linh kiện nhạy ẩm (MSL)', spec: 'Tủ khô < 5% RH hoặc túi hút chân không + HIC', std: 'IPC/JEDEC J-STD-033', action: 'Kiểm tra thẻ chỉ thị ẩm (HIC) trước khi nạp feeder; quá Floor Life phải sấy (bake).' }
];
