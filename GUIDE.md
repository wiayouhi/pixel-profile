# วิธีใช้ Pixel Profile

## ไฟล์ทั้งหมด
| ไฟล์ | หน้าที่ |
|---|---|
| `docs/render.js` | วาด widget และตัวละคร |
| `docs/index.html` | หน้าเว็บปรับแต่ง |
| `docs/config.json` | ค่าที่ตั้งไว้ (สี, widget, ลำดับ) |
| `scripts/build.js` | ดึงข้อมูล GitHub แล้วสร้าง `assets/` และ `README.md` |
| `.github/workflows/update.yml` | สั่งอัปเดตอัตโนมัติทุก 6 ชั่วโมง |
| `counter/worker.js` | ตัวนับผู้เข้าชม (ไม่บังคับ) |

## 1. อัปโหลด
1. เปิด repo `wiayouhi/wiayouhi` (ต้องเป็น Public) และสำรอง `README.md` เดิมไว้
2. แตก zip แล้วกด Add file → Upload files ลากโฟลเดอร์ `docs`, `scripts`, `counter` ขึ้นไป แล้ว Commit ที่ `main`
3. กด Add file → Create new file ตั้งชื่อ `.github/workflows/update.yml` แล้ววางเนื้อหาจากไฟล์นั้น (โฟลเดอร์ `.github` มักถูกซ่อนในเครื่อง)

## 2. สร้างโปรไฟล์
1. Settings → Actions → General → Workflow permissions → Read and write permissions → Save
2. Actions → Update profile → Run workflow
3. รอจนขึ้นเครื่องหมายถูก แล้วเปิด https://github.com/wiayouhi

## 3. หน้าปรับแต่ง
1. Settings → Pages → Deploy from a branch → `main` และ `/docs` → Save
2. รอสักครู่ แล้วเปิด https://wiayouhi.github.io/wiayouhi/
3. ปรับสี เปิดปิด หรือสลับ widget แล้วกดดาวน์โหลด `config.json`
4. อัปโหลดทับ `docs/config.json` ระบบจะสร้างโปรไฟล์ใหม่ให้เอง

หน้าเว็บนี้ไม่ได้บันทึกขึ้น GitHub ให้ ต้องอัปโหลดไฟล์เอง

## 4. ตัวนับผู้เข้าชม (ไม่บังคับ)
1. สมัคร Cloudflare → Workers & Pages → สร้าง Worker (แบบ Hello World) → Deploy
2. Edit code → วางเนื้อหาจาก `counter/worker.js` → Deploy
3. สร้าง KV namespace ใหม่ แล้วเพิ่ม Binding ใน Worker โดยตั้งชื่อตัวแปร `COUNTER`
4. คัดลอก URL ของ Worker ไปใส่ในหน้าปรับแต่ง ดาวน์โหลด `config.json` แล้วอัปโหลดทับ

การเปิด URL ของ Worker แต่ละครั้งจะนับเพิ่มด้วย ตัวเลขจึงเป็นค่าประมาณ

## ถ้ามีปัญหา
- Workflow ขึ้นสีแดง: กดเข้าไปดูขั้นตอนที่ผิด แล้วคัดลอกข้อความ error
- push ไม่ได้ (403): ตรวจข้อ 2.1
- หน้าปรับแต่งขึ้น 404: ตรวจว่าเลือกโฟลเดอร์ `/docs` แล้วรอสักครู่
- รูปยังเป็นของเก่า: รีเฟรชแบบ Ctrl+F5
