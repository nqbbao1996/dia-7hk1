// Ngân hàng câu hỏi. Thêm câu mới bằng cách copy một mục và đổi nội dung.
// Tuỳ chọn: thêm "shuffleOptions": false vào câu nào muốn giữ nguyên thứ tự đáp án.
window.QUESTIONS = [
  {
    "id": 1,
    "question": "Địa hình Châu Âu chia thành mấy dạng chính?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "B"
  },
  {
    "id": 2,
    "question": "Sông nào có chiều dài lớn nhất ở châu Âu?",
    "options": {
      "A": "Sông Đa-nuýp.",
      "B": "Sông Vôn-ga.",
      "C": "Sông Rai-nơ.",
      "D": "Sông Don."
    },
    "answer": "B"
  },
  {
    "id": 3,
    "question": "Quy mô dân số châu Âu năm 2020 là",
    "options": {
      "A": "747 triệu người.",
      "B": "748 triệu người.",
      "C": "749 triệu người.",
      "D": "750 triệu người."
    },
    "answer": "A"
  },
  {
    "id": 4,
    "question": "Châu lục nào có diện tích lớn nhất thế giới (44,4 triệu km², kể cả đảo)?",
    "options": {
      "A": "Châu Âu.",
      "B": "Châu Phi.",
      "C": "Châu Mỹ.",
      "D": "Châu Á."
    },
    "answer": "D"
  },
  {
    "id": 5,
    "question": "Ấn Độ giáo ra đời khi nào ở châu Á?",
    "options": {
      "A": "Hơn một nghìn năm trước Công nguyên.",
      "B": "Thế kỉ VI trước Công nguyên.",
      "C": "Thế kỉ VII trước Công nguyên.",
      "D": "250 trước Công nguyên."
    },
    "answer": "A"
  },
  {
    "id": 6,
    "question": "Hiện nay châu Á có bao nhiêu quốc gia và vùng lãnh thổ?",
    "options": {
      "A": "47 quốc gia và vùng lãnh thổ.",
      "B": "48 quốc gia và vùng lãnh thổ.",
      "C": "49 quốc gia và vùng lãnh thổ.",
      "D": "50 quốc gia và vùng lãnh thổ."
    },
    "answer": "C"
  },
  {
    "id": 7,
    "question": "Dãy núi nào là ranh giới tự nhiên giữa châu Âu và châu Á?",
    "options": {
      "A": "Dãy An-pơ",
      "B": "Dãy U-ran",
      "C": "Dãy Hi-ma-lay-a",
      "D": "Dãy Cáp-ca"
    },
    "answer": "B"
  },
  {
    "id": 8,
    "question": "Phần lớn diện tích châu Âu thuộc đới thiên nhiên nào?",
    "options": {
      "A": "Đới lạnh",
      "B": "Đới nóng",
      "C": "Đới ôn hòa",
      "D": "Đới cận nhiệt"
    },
    "answer": "C"
  },
  {
    "id": 9,
    "question": "Đặc điểm nổi bật của cơ cấu dân số châu Âu hiện nay là",
    "options": {
      "A": "dân số già, tỉ lệ người cao tuổi lớn.",
      "B": "dân số trẻ, tỉ lệ trẻ em rất cao.",
      "C": "tỉ lệ thanh niên chiếm đa số.",
      "D": "dân số tăng nhanh do sinh nhiều con."
    },
    "answer": "A"
  },
  {
    "id": 10,
    "question": "Ở phía bắc, châu Á tiếp giáp với đại dương nào?",
    "options": {
      "A": "Ấn Độ Dương",
      "B": "Thái Bình Dương",
      "C": "Đại Tây Dương",
      "D": "Bắc Băng Dương"
    },
    "answer": "D"
  },
  {
    "id": 11,
    "question": "Dân cư châu Á tập trung đông nhất ở khu vực nào?",
    "options": {
      "A": "Nam Á và Đông Á",
      "B": "Bắc Á",
      "C": "Trung Á",
      "D": "Tây Nam Á"
    },
    "answer": "A"
  },
  {
    "id": 12,
    "question": "Việt Nam thuộc khu vực nào của châu Á?",
    "options": {
      "A": "Đông Á",
      "B": "Nam Á",
      "C": "Đông Nam Á",
      "D": "Tây Nam Á"
    },
    "answer": "C"
  },
  {
    "id": 13,
    "question": "Đỉnh núi cao nhất thế giới nằm ở châu Á là đỉnh nào?",
    "options": {
      "A": "Đỉnh Phan-xi-păng",
      "B": "Đỉnh Ê-vơ-rét (Everest)",
      "C": "Đỉnh Phú Sĩ",
      "D": "Đỉnh Mông Blăng"
    },
    "answer": "B"
  },
  {
    "id": 14,
    "question": "Liên minh châu Âu (EU) sử dụng đồng tiền chung nào sau đây?",
    "options": {
      "A": "Đô la Mỹ (USD)",
      "B": "Bảng Anh (GBP)",
      "C": "Ơ-rô (Euro)",
      "D": "Yên Nhật (JPY)"
    },
    "answer": "C"
  },
  {
    "id": 15,
    "question": "Phật giáo ra đời tại quốc gia nào ở châu Á?",
    "options": {
      "A": "Trung Quốc",
      "B": "Ấn Độ",
      "C": "Ả-rập Xê-út",
      "D": "Nhật Bản"
    },
    "answer": "B"
  }
];
