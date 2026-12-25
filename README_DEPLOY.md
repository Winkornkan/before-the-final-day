# คู่มือเปิดใช้งานเว็บไซต์ฟรี — ก่อนถึงวันสุดท้าย | Before the Final Day

เว็บไซต์นี้เป็น **Static Website ล้วน (`HTML + CSS + JS`)** ไม่ต้องใช้ Build Step, ไม่ต้องเช่าเซิร์ฟเวอร์ และโหลดเร็วมากบนมือถือ

## โครงสร้างไฟล์

- `index.html` — หน้าเว็บหลัก (รองรับสลับภาษา `TH` / `EN` / `TH+EN` และโหมดอ่านกลางคืน)
- `styles.css` — สไตล์โทน Warm Parchment / Warm Charcoal / Muted Gold
- `data.js` — **ไฟล์เดียวที่ต้องแก้เวลาอัปเดตเนื้อหา** (ใส่ลิงก์ TikTok/YouTube, รหัส `youtubeIdTh`/`youtubeIdEn`, ลิงก์ฟอร์มรับคำถาม `questionFormUrl`, และเพิ่มบทความ Q&A ใหม่)
- `app.js` — ระบบสลับภาษา, ค้นหา Q&A, ตัวกรองตอน, โมดอลดูคลิป/อ่านบท
- `assets/` — โลโก้ `emblem.svg`, `cover.jpg`, `profile.jpg`
- `robots.txt` / `sitemap.xml` — ไฟล์ SEO (แก้ `your-domain.com` หลังผูกโดเมนจริง)

## วิธีเปิดใช้งานฟรี (แนะนำ 2 ทาง)

### ทางที่ 1: Cloudflare Pages (เร็วสุด · ลากวางได้ใน 1 นาที · ฟรี)
1. เข้า [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Upload assets**
2. ตั้งชื่อโปรเจกต์ เช่น `beforethefinalday`
3. ลากทั้งโฟลเดอร์ `website/` เข้าไปอัปโหลด แล้วกด **Deploy site**
4. จะได้ลิงก์ HTTPS ฟรีทันที (`https://beforethefinalday.pages.dev`) และผูกโดเมนตัวเองได้ฟรีภายหลัง

### ทางที่ 2: GitHub Pages (ฟรี · แก้อัปเดตผ่าน Git)
1. สร้าง Repository ใหม่บน GitHub (เช่น `beforethefinalday-web`)
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์ `website/` ขึ้น branch `main`
3. ไปที่ **Settings → Pages → Source: Deploy from a branch → main / (root)**
4. รอ 1–2 นาที เว็บจะออนไลน์ผ่าน HTTPS ฟรีทันที

## วิธีใส่คลิป YouTube Shorts และฟอร์มรับคำถามจริง

เปิดไฟล์ `data.js`:
1. **ลิงก์ช่องทาง:** ใส่ URL ใน `tiktokThUrl`, `tiktokEnUrl`, `youtubeThUrl`, `youtubeEnUrl`
2. **ฝังคลิป YouTube:** นำรหัส 11 ตัวท้าย URL (เช่นจาก `youtube.com/shorts/ABC123xyz_-` → ใช้ `ABC123xyz_-`) มาวางใน `youtubeIdTh` หรือ `youtubeIdEn` ของแต่ละตอน — หน้าเว็บจะเปลี่ยนปุ่มเป็นการฝังเครื่องเล่น YouTube อัตโนมัติ (แบบ `youtube-nocookie.com`)
3. **รับคำถามเข้าอีเมล/Google Sheet:** สมัคร [Formspree](https://formspree.io/) ฟรี แล้ววาง endpoint ใน `questionFormUrl` (ถ้าเว้นว่าง ปุ่มจะคัดลอกข้อความให้ผู้ใช้ส่งเข้ากล่องข้อความเพจ Facebook โดยตรง)
