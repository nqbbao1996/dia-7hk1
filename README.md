# Luyện tập Địa lí: Châu Âu và Châu Á

Web app trắc nghiệm cho học sinh. Chạy hoàn toàn trên trình duyệt, không cần build, không cần backend.

## Tính năng
- Chọn đáp án là có phản hồi ngay: đáp án chọn đúng/sai, đồng thời hiện đáp án đúng.
- Mỗi lượt làm (kể cả "Làm lại"), thứ tự câu hỏi và thứ tự đáp án A/B/C/D được xáo trộn ngẫu nhiên.
- Thanh tiến độ theo từng câu (xanh = đúng, đỏ = sai), màn hình kết quả liệt kê các câu sai.
- Nút "Chỉ làm lại câu sai".
- Responsive cho điện thoại và laptop; hỗ trợ bàn phím (A–D hoặc 1–4 để chọn, Enter để sang câu tiếp).

## Cấu trúc
```
index.html
css/style.css
js/app.js
data/questions.js   <- ngân hàng câu hỏi
favicon.svg
vercel.json
```

## Chạy thử trên máy
Mở `index.html` bằng trình duyệt, hoặc chạy:
```bash
npx serve .
```

## Sửa / thêm câu hỏi
Mở `data/questions.js`, thêm một mục theo mẫu:
```js
{
  "id": 16,
  "question": "Nội dung câu hỏi?",
  "options": { "A": "...", "B": "...", "C": "...", "D": "..." },
  "answer": "B"
}
```
`id` phải khác nhau. Nếu muốn giữ nguyên thứ tự đáp án của một câu (ví dụ "Cả A và B"), thêm `"shuffleOptions": false`.

## Đẩy lên Git và deploy Vercel
```bash
git init
git add .
git commit -m "Quiz Địa lí châu Âu và châu Á"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/<ten-repo>.git
git push -u origin main
```
Sau đó vào https://vercel.com/new, import repo vừa tạo. Framework Preset chọn **Other**, để trống Build Command và Output Directory, rồi bấm **Deploy**.

Hoặc dùng CLI: `npx vercel --prod`.
