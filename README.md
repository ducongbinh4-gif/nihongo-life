# Nihongo Life - Next.js App

Đây là bản chuyển từ demo HTML sang app thật bằng:

- Next.js App Router
- TypeScript
- TailwindCSS
- Component layout
- Supabase-ready
- AI Voice-ready

## Cách chạy

```bash
npm install
npm run dev
```

Sau đó mở:

```text
http://localhost:3000
```

## Cấu trúc

```text
app/              Các trang route
components/       Component dùng chung
lib/data.ts       Dữ liệu mẫu
lib/supabase.ts   Kết nối Supabase sau này
.env.example      Biến môi trường mẫu
```

## Bước tiếp theo để thành app thật hoàn chỉnh

1. Tạo project Supabase
2. Copy `.env.example` thành `.env.local`
3. Điền `NEXT_PUBLIC_SUPABASE_URL`
4. Điền `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Tạo database tables: courses, lessons, vocabulary, kanji, quiz, user_progress
6. Thay dữ liệu trong `lib/data.ts` bằng query Supabase
7. Thêm login/register
8. Thêm admin upload khóa học/video
9. Gắn ElevenLabs/ADAM qua server route
