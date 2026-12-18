// Ngân hàng câu hỏi môn Toán (tạo từ toan.json).
window.QUESTIONS_TOAN = [
  {
    "id": 1,
    "question": "Trong các số sau, số nào viết được dưới dạng số thập phân vô hạn tuần hoàn?",
    "options": {
      "A": "1/4",
      "B": "1/3",
      "C": "√2",
      "D": "3,14"
    },
    "answer": "B",
    "explanation": "Vì 1/3 = 0,333... = 0,(3) là số thập phân vô hạn tuần hoàn (còn 1/4 = 0,25 và 3,14 là hữu hạn; √2 là vô hạn không tuần hoàn)."
  },
  {
    "id": 2,
    "question": "Số nào sau đây là số vô tỉ (I)?",
    "options": {
      "A": "−5/7",
      "B": "√16",
      "C": "√7",
      "D": "0,15"
    },
    "answer": "C",
    "explanation": "√7 là số thập phân vô hạn không tuần hoàn nên là số vô tỉ (còn −5/7, √16 = 4 và 0,15 đều là số hữu tỉ)."
  },
  {
    "id": 3,
    "question": "Kết quả của phép tính căn bậc hai số học √121 là:",
    "options": {
      "A": "11",
      "B": "−11",
      "C": "121",
      "D": "11 và −11"
    },
    "answer": "A",
    "explanation": "Căn bậc hai số học của 121 là số không âm có bình phương bằng 121, nên √121 = 11."
  },
  {
    "id": 4,
    "question": "Khẳng định nào sau đây là ĐÚNG?",
    "options": {
      "A": "|−3,5| = −3,5",
      "B": "|−7,5| = 5",
      "C": "|−2,5| = 0",
      "D": "|−9,5| = 9,5"
    },
    "answer": "D",
    "explanation": "Giá trị tuyệt đối của một số luôn không âm, do đó |−9,5| = 9,5."
  },
  {
    "id": 5,
    "question": "Khẳng định nào sau đây là SAI về tập hợp số thực ℝ?",
    "options": {
      "A": "Số 0 là số thực.",
      "B": "Số vô tỉ không phải là số thực.",
      "C": "Số đối của √5 là −√5.",
      "D": "Mọi số hữu tỉ đều là số thực."
    },
    "answer": "B",
    "explanation": "Tập hợp số thực ℝ bao gồm cả số hữu tỉ và số vô tỉ, nên nói số vô tỉ không phải là số thực là sai."
  },
  {
    "id": 6,
    "question": "Giá trị của biểu thức M = √36 − |−4| bằng:",
    "options": {
      "A": "10",
      "B": "2",
      "C": "−2",
      "D": "32"
    },
    "answer": "B",
    "explanation": "Ta có M = √36 − |−4| = 6 − 4 = 2."
  },
  {
    "id": 7,
    "question": "Cho biết |x| = 4,5. Giá trị của x là:",
    "options": {
      "A": "x = 4,5",
      "B": "x = −4,5",
      "C": "x = 4,5 hoặc x = −4,5",
      "D": "x = 0"
    },
    "answer": "C",
    "explanation": "Vì |4,5| = 4,5 và |−4,5| = 4,5 nên x = 4,5 hoặc x = −4,5."
  },
  {
    "id": 8,
    "question": "Làm tròn số a = 15,3784 đến chữ số thập phân thứ hai ta được kết quả là:",
    "options": {
      "A": "15,37",
      "B": "15,38",
      "C": "15,40",
      "D": "15,378"
    },
    "answer": "B",
    "explanation": "Chữ số thập phân thứ hai là 7, chữ số đứng ngay sau là 8 (≥ 5) nên cộng thêm 1 vào 7, được 15,38."
  },
  {
    "id": 9,
    "question": "Làm tròn số π = 3,14159265... đến độ chính xác d = 0,005 ta được:",
    "options": {
      "A": "3,14",
      "B": "3,15",
      "C": "3,142",
      "D": "3,1"
    },
    "answer": "A",
    "explanation": "Độ chính xác d = 0,005 (hàng phần nghìn) nên ta làm tròn đến hàng phần trăm: π ≈ 3,14."
  },
  {
    "id": 10,
    "question": "Cho số thực x không âm thỏa mãn x² − 1 = 8. Giá trị của x là:",
    "options": {
      "A": "3",
      "B": "−3",
      "C": "9",
      "D": "3 và −3"
    },
    "answer": "A",
    "explanation": "x² − 1 = 8 ⇒ x² = 9. Vì x không âm (x ≥ 0) nên x = 3."
  },
  {
    "id": 11,
    "question": "Cô giáo thu thập dữ liệu về phương tiện đi học của học sinh lớp 7A: {Xe đạp, Xe máy điện, Đi bộ, Xe buýt}. Dữ liệu thu được thuộc loại nào?",
    "options": {
      "A": "Dữ liệu định lượng (dạng số)",
      "B": "Dữ liệu định tính (không là số)",
      "C": "Dữ liệu số nguyên",
      "D": "Dữ liệu không hợp lý"
    },
    "answer": "B",
    "explanation": "Các giá trị {Xe đạp, Xe máy điện, Đi bộ, Xe buýt} không phải là số nên thuộc dữ liệu định tính."
  },
  {
    "id": 12,
    "question": "Dữ liệu nào sau đây là dữ liệu định lượng?",
    "options": {
      "A": "Tên các loài hoa trồng trong vườn trường.",
      "B": "Quốc tịch của các du khách quốc tế.",
      "C": "Chiều cao (tính bằng cm) của các học sinh lớp 7B.",
      "D": "Mức độ hài lòng của khách hàng (Rất tốt, Tốt, Trung bình)."
    },
    "answer": "C",
    "explanation": "Chiều cao (tính bằng cm) được biểu diễn bằng số nên là dữ liệu định lượng."
  },
  {
    "id": 13,
    "question": "Để khảo sát thời lượng sử dụng Internet trung bình mỗi ngày của học sinh toàn trường, phương pháp thu thập dữ liệu nào bảo đảm tính đại diện nhất?",
    "options": {
      "A": "Chỉ khảo sát học sinh lớp 7A.",
      "B": "Chỉ khảo sát các bạn trong CLB Tin học.",
      "C": "Chọn ngẫu nhiên 15 học sinh ở mỗi lớp thuộc tất cả các khối 6, 7, 8, 9.",
      "D": "Chỉ khảo sát các bạn nam khối 9."
    },
    "answer": "C",
    "explanation": "Chọn ngẫu nhiên học sinh ở mỗi lớp thuộc tất cả các khối giúp mẫu khảo sát đại diện cho toàn trường."
  },
  {
    "id": 14,
    "question": "Quan sát biểu đồ hình quạt tròn, tổng tỉ lệ phần trăm của các quạt tròn thành phần luôn bằng:",
    "options": {
      "A": "50%",
      "B": "90%",
      "C": "100%",
      "D": "360%"
    },
    "answer": "C",
    "explanation": "Tổng tỉ lệ phần trăm của tất cả các thành phần trong biểu đồ hình quạt tròn luôn bằng 100%."
  },
  {
    "id": 15,
    "question": "Trường THCS có 800 học sinh. Biết tỉ lệ học sinh tham gia CLB Bóng đá là 35%. Số học sinh tham gia CLB Bóng đá là:",
    "options": {
      "A": "280 học sinh",
      "B": "350 học sinh",
      "C": "240 học sinh",
      "D": "400 học sinh"
    },
    "answer": "A",
    "explanation": "Số học sinh tham gia CLB Bóng đá là: 800 × 35% = 280 (học sinh)."
  },
  {
    "id": 16,
    "question": "Quan sát biểu đồ tròn biểu diễn kết quả rèn luyện của học sinh lớp 7C (Tổng số: 40 học sinh; Tốt: 60%, Khá: 30%, Đạt: 10%). Số học sinh xếp loại Tốt nhiều hơn số học sinh xếp loại Khá là:",
    "options": {
      "A": "12 học sinh",
      "B": "24 học sinh",
      "C": "8 học sinh",
      "D": "4 học sinh"
    },
    "answer": "A",
    "explanation": "Tỉ lệ loại Tốt nhiều hơn loại Khá là: 60% - 30% = 30%, tương ứng 40 × 30% = 12 (học sinh)."
  },
  {
    "id": 17,
    "question": "Cho ΔABC ≅ ΔDEF. Khẳng định nào sau đây là ĐÚNG?",
    "options": {
      "A": "AB = DE và góc B = góc E",
      "B": "AC = EF và góc A = góc D",
      "C": "BC = DE và góc C = góc F",
      "D": "AB = DF và góc B = góc F"
    },
    "answer": "A",
    "explanation": "Vì ΔABC ≅ ΔDEF nên các cạnh và góc tương ứng bằng nhau: AB = DE và góc B = góc E."
  },
  {
    "id": 18,
    "question": "Cho ΔABC ≅ ΔMNP. Biết AB = 6 cm, BC = 8 cm, AC = 10 cm. Độ dài cạnh MP tương ứng là:",
    "options": {
      "A": "6 cm",
      "B": "8 cm",
      "C": "10 cm",
      "D": "14 cm"
    },
    "answer": "C",
    "explanation": "Vì ΔABC ≅ ΔMNP nên cạnh MP tương ứng bằng cạnh AC = 10 cm."
  },
  {
    "id": 19,
    "question": "Cho ΔABC và ΔMNP có AB = MN, góc B = góc N. Cần thêm điều kiện nào để ΔABC ≅ ΔMNP theo trường hợp (c.g.c)?",
    "options": {
      "A": "AC = MP",
      "B": "Góc C = góc P",
      "C": "Góc A = góc M",
      "D": "BC = NP"
    },
    "answer": "D",
    "explanation": "Để hai tam giác bằng nhau theo trường hợp (c.g.c) với AB = MN và góc B = góc N, cần thêm cặp cạnh kề còn lại bằng nhau là BC = NP."
  },
  {
    "id": 20,
    "question": "Cho ΔABC vuông tại A và ΔDEF vuông tại D có BC = EF, góc B = góc E. Hai tam giác bằng nhau theo trường hợp nào?",
    "options": {
      "A": "Cạnh góc vuông – góc nhọn kề",
      "B": "Cạnh huyền – góc nhọn",
      "C": "Cạnh huyền – cạnh góc vuông",
      "D": "Hai cạnh góc vuông"
    },
    "answer": "B",
    "explanation": "Hai tam giác vuông có cạnh huyền BC = EF và góc nhọn B = góc E nên bằng nhau theo trường hợp cạnh huyền – góc nhọn."
  },
  {
    "id": 21,
    "question": "Cho tam giác MNP cân tại M. Biết góc ở đáy P = 70°. Số đo góc N ở đáy còn lại là:",
    "options": {
      "A": "70°",
      "B": "110°",
      "C": "55°",
      "D": "40°"
    },
    "answer": "A",
    "explanation": "Trong tam giác cân tại M, hai góc ở đáy bằng nhau nên góc N = góc P = 70°."
  },
  {
    "id": 22,
    "question": "Cho tam giác ABC cân tại A có góc A = 50°. Số đo góc ở đáy B là:",
    "options": {
      "A": "130°",
      "B": "65°",
      "C": "50°",
      "D": "80°"
    },
    "answer": "B",
    "explanation": "Vì ΔABC cân tại A nên góc B = góc C = (180° − 50°) / 2 = 65°."
  },
  {
    "id": 23,
    "question": "Đường trung trực của đoạn thẳng AB là:",
    "options": {
      "A": "Đường thẳng đi qua trung điểm của đoạn thẳng AB.",
      "B": "Đường thẳng vuông góc với đoạn thẳng AB.",
      "C": "Đường thẳng vuông góc với đoạn thẳng AB tại trung điểm của AB.",
      "D": "Đường thẳng song song với đoạn thẳng AB."
    },
    "answer": "C",
    "explanation": "Đường trung trực của đoạn thẳng AB là đường thẳng vuông góc với AB tại trung điểm của AB."
  },
  {
    "id": 24,
    "question": "Cho đoạn thẳng AB = 8 cm. Đường trung trực d của AB cắt AB tại I. Trên d lấy M sao cho MA = 5 cm. Độ dài đoạn MB và IA lần lượt là:",
    "options": {
      "A": "MB = 5 cm, IA = 4 cm",
      "B": "MB = 4 cm, IA = 5 cm",
      "C": "MB = 5 cm, IA = 8 cm",
      "D": "MB = 8 cm, IA = 4 cm"
    },
    "answer": "A",
    "explanation": "M nằm trên đường trung trực của AB nên MB = MA = 5 cm; I là trung điểm AB nên IA = 8 / 2 = 4 cm."
  },
  {
    "id": 25,
    "question": "Cho đoạn thẳng AB và điểm M không thuộc đường thẳng AB sao cho MA = MB. Phát biểu nào ĐÚNG NHẤT về vị trí điểm M?",
    "options": {
      "A": "M là trung điểm của đoạn thẳng AB.",
      "B": "M nằm trên đường trung trực của đoạn thẳng AB.",
      "C": "M thuộc đoạn thẳng AB.",
      "D": "M trùng với điểm A."
    },
    "answer": "B",
    "explanation": "Điểm cách đều hai đầu mút của một đoạn thẳng (MA = MB) thì nằm trên đường trung trực của đoạn thẳng đó."
  },
  {
    "id": 26,
    "question": "Giá trị tuyệt đối của số thực √5 là:",
    "options": {
      "A": "−5",
      "B": "5",
      "C": "√5",
      "D": "−√5"
    },
    "answer": "C",
    "explanation": "Vì √5 > 0 nên giá trị tuyệt đối của √5 là chính nó: |√5| = √5."
  },
  {
    "id": 27,
    "question": "Cô giáo muốn tìm hiểu về môn thể thao yêu thích của các bạn học sinh trong lớp 7A. Phương pháp thu thập dữ liệu phù hợp nhất là:",
    "options": {
      "A": "Lập phiếu hỏi (phỏng vấn).",
      "B": "Làm thí nghiệm.",
      "C": "Đo đạc trực tiếp.",
      "D": "Tra cứu trên internet."
    },
    "answer": "A",
    "explanation": "Để tìm hiểu sở thích của học sinh trong lớp, phương pháp lập phiếu hỏi (phỏng vấn) là phù hợp nhất."
  },
  {
    "id": 28,
    "question": "Dữ liệu nào sau đây là dữ liệu số?",
    "options": {
      "A": "Tên các câu lạc bộ ngoại khóa của trường.",
      "B": "Cân nặng (tính theo kg) của các bạn học sinh tổ 1.",
      "C": "Xếp loại học lực của học sinh (Tốt, Khá, Đạt).",
      "D": "Màu sắc yêu thích của các thành viên trong gia đình."
    },
    "answer": "B",
    "explanation": "Cân nặng (tính theo kg) được biểu diễn bằng các con số nên là dữ liệu số."
  },
  {
    "id": 29,
    "question": "Cho hai tam giác vuông ΔABC (góc A = 90°) và ΔDEF (góc D = 90°) có cạnh huyền BC = EF và cạnh góc vuông AB = DE. Hai tam giác này bằng nhau theo trường hợp nào?",
    "options": {
      "A": "Cạnh huyền – góc nhọn.",
      "B": "Hai cạnh góc vuông.",
      "C": "Cạnh huyền – cạnh góc vuông.",
      "D": "Cạnh góc vuông – góc nhọn kề."
    },
    "answer": "C",
    "explanation": "Hai tam giác vuông có cạnh huyền BC = EF và cạnh góc vuông AB = DE nên bằng nhau theo trường hợp cạnh huyền – cạnh góc vuông."
  },
  {
    "id": 30,
    "question": "Tam giác MNP cân tại M có góc N = 65°. Số đo của góc P bằng:",
    "options": {
      "A": "50°",
      "B": "130°",
      "C": "115°",
      "D": "65°"
    },
    "answer": "D",
    "explanation": "Vì ΔMNP cân tại M nên hai góc ở đáy bằng nhau: góc P = góc N = 65°."
  }
];
