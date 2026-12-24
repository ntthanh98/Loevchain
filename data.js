// =========================================================================
// FILE DỮ LIỆU LOVECHAIN (Nối Từ + Rút Gỗ 3D)
// Bạn có thể mở riêng file này trên GitHub bằng điện thoại để thêm/sửa từ
// hoặc câu hỏi thử thách theo ý hai bạn mà không cần đụng tới code game!
// =========================================================================

window.LOVECHAIN_DATA = {
  // Từ mở màn mỗi ván Nối Từ (đúng 2 tiếng)
  STARTERS: [
    "tình yêu", "nụ hôn", "hạnh phúc", "ngọt ngào", "ấm áp",
    "rung động", "thương nhớ", "yêu thương", "gắn bó", "đắm say",
    "lãng mạn", "trái tim", "hoa quả"
  ],

  // Kho từ kiểm tra Nối Từ (đúng 2 tiếng)
  DICT: [
    "tình yêu","yêu thương","thương nhớ","nhớ nhung","nhung lụa","lụa là","an ủi",
    "yêu đời","đời người","người yêu","yêu dấu","dấu ấn","ấn tượng","nụ hôn","hôn môi",
    "môi hồng","hồng hào","hào quang","môi mềm","mềm mại","hạnh phúc","kỷ niệm","ngọt ngào",
    "ấm áp","áp sát","nắm tay","tay trong","trong sáng","rung động","động lòng","lòng tin",
    "tin tưởng","ước mơ","mơ màng","đắm say","say mê","mê mẩn","say đắm","lãng mạn",
    "trái tim","tim đập","tan chảy","tình cảm","cảm xúc","xúc động","bên nhau","tâm sự",
    "sự thật","thật thà","hoa hồng","tâm trí","trí nhớ","gắn bó","bó hoa","ánh mắt",
    "mắt cười","cười duyên","duyên dáng","đẹp đôi","đôi lứa","đôi môi","bờ vai","hơi thở",
    "vuốt ve","riêng tư","ôm chặt","ôm ấp","gần gũi","thân mật","mật ngọt","quyến rũ",
    "hẹn hò","cảm giác","quan tâm","ôm hôn","hôn nhẹ","nhẹ nhàng","dịu dàng","em yêu",
    "anh yêu","yêu em","yêu anh","nhớ em","nhớ anh","đêm nay","bình yên","yên bình",
    "chạm nhẹ","tình tứ","tình bạn","bạn đời","nồng nàn","cháy bỏng","cưng chiều",
    "chiều chuộng","mộng mơ","bối rối","ngại ngùng","e ấp","thẹn thùng","đỏ mặt","má hồng",
    "hôn má","đồng điệu","mặn nồng","nồng cháy","con tim","thân thương","thiết tha",
    "dịu êm","êm ái","ái ân","mãi mãi","chung thủy","thủy chung","tình đầu","lời hứa",
    "hứa hẹn","ngọn lửa","nước hoa","tình cờ","thì thầm","thầm yêu","ngủ ngon","sưởi ấm",
    "ấm lòng","đồng hành","bày tỏ","tỏ tình","nhắn tin","tin nhắn","mùa xuân","cà phê",
    "du lịch","hoa quả","quả ngọt","ngọt lịm"
  ],

  // Phần thưởng cho người thắng (dùng chung Nối Từ & Rút Gỗ 3D)
  REWARDS: {
    sweet: [
      "Một cái ôm thật chặt từ phía sau trong 30 giây và thì thầm lý do bạn thích người ấy.",
      "Hôn nhẹ lên trán và má đối phương, khen 3 điều khiến bạn thấy ấm áp nhất.",
      "Nhìn thẳng vào mắt nhau không chớp trong 45 giây; ai cười trước hôn má người kia.",
      "Đổi cách xưng hô ngọt ngào suốt ván tiếp theo (bé yêu / chồng yêu)."
    ],
    spicy: [
      "Một nụ hôn chậm kiểu Pháp trong 15 giây, không dùng tay để tăng cảm giác.",
      "Thì thầm sát tai người ấy một câu tán tỉnh hoặc điều bạn muốn làm tối nay.",
      "Người thắng chọn 1 vị trí (cổ, xương quai xanh, tai, mu bàn tay) để hôn chậm 10 giây.",
      "Massage vai và cổ cho người thắng trong 2 phút với ánh đèn dịu nhẹ.",
      "Người thua bịt mắt 30 giây để người thắng chạm nhẹ bằng môi hoặc ngón tay đoán vị trí."
    ],
    bold: [
      "Một nụ hôn sâu 30 giây sát cổ hoặc tai kèm hơi thở chậm để trêu chọc đối phương.",
      "Người thắng nhận 1 đặc quyền riêng tư tối nay (trong giới hạn cả hai thoải mái).",
      "Ngồi sát bên nhau trong 1 phút, giữ ánh mắt thật gần không rời.",
      "Dùng môi lần theo đường từ mu bàn tay lên đến vai đối phương thật chậm."
    ]
  },

  // Hình phạt cho người thua (tỷ lệ: 50% AI chọn, 30% Nhảy 2p, 20% Theo yêu cầu)
  PENALTIES: {
    sweet: [
      "Gửi voice hoặc nói trực tiếp 'Nhớ người ấy lắm' bằng giọng dễ thương nhất.",
      "Tạo dáng trái tim lầy lội để đối phương chụp làm kỷ niệm.",
      "Hát 1 đoạn điệp khúc bài hát tình yêu mà bạn nhớ nhất."
    ],
    spicy: [
      "Nhìn sâu vào mắt đối phương và nói 3 câu thả thính 'nguy hiểm' liên tiếp.",
      "Để người thắng trêu nhẹ bên hông hoặc cổ trong 20 giây không được chạy.",
      "Cởi bỏ 1 phụ kiện bất kỳ (đồng hồ, dây buộc tóc, áo khoác...) thật chậm.",
      "Nhảy 1 điệu chậm gợi cảm trong 2 phút trước mặt người thắng."
    ],
    bold: [
      "Hôn nhẹ lên 3 vị trí do người thắng chỉ định (mặt / cổ / tay).",
      "Nhảy theo nhạc quyến rũ trong 2 phút, mắt không rời đối phương.",
      "Nói thật 1 bí mật thầm kín về gu riêng tư của bạn khi ở bên nhau."
    ]
  },

  // Nội dung ẩn bên trong các thanh gỗ Rút Gỗ 3D (ban đầu màu gỗ giống hệt nhau!)
  // Tỷ lệ mặc định: 35% trống | 25% câu hỏi/thử thách | 20% 18+ táo bạo | 20% đặc quyền
  JENGA_CARDS: {
    question: [
      "Khoảnh khắc nào gần đây khiến bạn bỗng thấy thương người ấy nhiều hơn?",
      "Kể 1 thói quen nhỏ của người ấy mà bạn cực kỳ thích nhưng chưa từng nói.",
      "Nếu tối nay hai đứa có 2 tiếng hoàn toàn rảnh, bạn muốn làm gì cùng nhau nhất?",
      "Ấn tượng đầu tiên khiến bạn để ý tới đối phương là gì?",
      "Điều gì ở người ấy dễ làm bạn ghen nhẹ nhưng không muốn thừa nhận?"
    ],
    // Thử thách cho mức "Ngọt ngào" (không có nội dung 18+)
    sweet: [
      "Nắm tay người ấy và kể một kỷ niệm khiến bạn vẫn cười khi nhớ lại.",
      "Khen người ấy 3 điều mà hôm nay bạn để ý thấy.",
      "Hát một câu tặng người ấy, hát sai cũng được.",
      "Ôm người ấy 20 giây và nói điều bạn biết ơn về họ.",
      "Cùng chụp một tấm ảnh mặt xấu nhất có thể để làm kỷ niệm."
    ],
    spicy: [
      "Vị trí nào trên cơ thể người ấy khiến bạn dễ rung động và mất tập trung nhất?",
      "Nói thật: lần gần nhất bạn nghĩ đến cảnh táo bạo với người ấy là khi nào?",
      "Thì thầm sát tai người ấy 1 câu rủ rê thật hư hỏng nhẹ cho tối nay.",
      "Hôn chậm lên cổ hoặc mu bàn tay đối phương trong 10 giây (hoặc miêu tả chi tiết cách bạn sẽ làm).",
      "Kể 1 kiểu hẹn hò riêng tư táo bạo mà hai bạn chưa từng thử."
    ],
    power: [
      { key: "skip", text: "Đặc quyền BỎ QUA LƯỢT: bạn được an toàn, chuyển lượt ngay sang đối phương!" },
      { key: "double", text: "Đặc quyền RÚT TIẾP: đối phương phải rút liền tay 1 thanh gỗ mới!" }
    ]
  }
};
