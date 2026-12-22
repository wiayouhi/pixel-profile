# Profile Studio

วิดเจ็ต SVG เคลื่อนไหววนลูปสำหรับโปรไฟล์ GitHub พร้อมหน้าปรับแต่ง

![show](examples/show.svg)

## ทำงานอย่างไร
`scripts/build.js` ดึงข้อมูล GitHub และ Discord แล้วให้ `docs/render.js` วาดเป็น SVG ลง `assets/` จากนั้น GitHub Actions จะ commit ตามรอบ (ตั้งไว้ทุก 15 นาที อาจช้ากว่านั้น)

## วิดเจ็ต
`hero` ชื่อและข้อความสลับ, `show` สลับข้อความ ตาราง และกราฟ, `discord` สถานะ, `numbers` ตัวเลข, `log` งานล่าสุด, `stack` เครื่องมือ, `activity` กิจกรรม, `board` ป้ายแบบสนามบิน, `languages` ภาษาที่ใช้

## เริ่มใช้
1. Fork repo (ถ้าจะให้ขึ้นหน้าโปรไฟล์ ตั้งชื่อ repo ให้ตรงกับชื่อผู้ใช้)
2. ทำตาม [คู่มือติดตั้ง](docs/SETUP.md)
3. ปรับค่าตาม [คู่มือปรับแต่ง](docs/CUSTOMIZE.md)

[English](README.md)
