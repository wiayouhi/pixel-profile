# Profile Studio v2 (คู่มือภาษาไทย)

วิดเจ็ต **SVG เคลื่อนไหววนลูปแบบมีแสงวาว (Glossy Sheen)** สำหรับหน้าโปรไฟล์ GitHub พร้อมหน้าเว็บปรับแต่ง (Visual Editor) ที่มี **28 วิดเจ็ต**, **12 ธีม**, **รูปโปรไฟล์อนิเมชันสลับสี่เหลี่ยม ⇄ อักษรพิเศษ**, **โลโก้ภาษาโปรแกรมมิ่งกว่า 26+ โลโก้**, **เลย์เอาต์สุ่มแถว 1/2 คอลัมน์แบบเท่ากันไม่ล้น**, และ **ตัวสร้างไฟล์ `.md` พร้อมคัดลอกไปวางใช้ได้ทันที**

[English README](README.md) · [คู่มือติดตั้ง](docs/SETUP.md) · [คู่มือปรับแต่ง](docs/CUSTOMIZE.md)

<div align="center">

<img src="./examples/hero.svg" width="100%" alt="hero" />

<table width="100%" cellspacing="0" cellpadding="4"><tr>
  <td width="50%" align="center" valign="middle"><img src="./examples/portrait.svg" width="100%" alt="portrait" /></td>
  <td width="50%" align="center" valign="middle"><img src="./examples/langs_grid.svg" width="100%" alt="langs_grid" /></td>
</tr></table>

<table width="100%" cellspacing="0" cellpadding="4"><tr>
  <td width="50%" align="center" valign="middle"><img src="./examples/repos_cards.svg" width="100%" alt="repos_cards" /></td>
  <td width="50%" align="center" valign="middle"><img src="./examples/donut.svg" width="100%" alt="donut" /></td>
</tr></table>

<img src="./examples/footer.svg" width="100%" alt="footer" />

</div>

---

## จุดเด่นใหม่ใน v2

- **28 วิดเจ็ตครบทุกแนว** แบ่งเป็น 6 หมวด (`identity`, `langs`, `code`, `stats`, `social`, `visual`)
- **อนิเมชันลูปแบบวาว (Glossy Sheen)**: แสงสะท้อนเฉียงพาดผ่านการ์ด เส้นแสงวิ่งตามขอบบน และปรับความเร็วได้ (`slow` / `normal` / `fast`)
- **รูปคน / Portrait Studio**: อัปโหลดรูปตัวเองหรือใช้อวตารที่ออกแบบไว้ สลับอนิเมชันวนลูประหว่าง **สี่เหลี่ยมโค้งมน (Rounded Squares)** กับ **อักษรพิเศษ Unicode** (`symbols`, `blocks`, `braille`, `cyber`) พร้อมกรอบมุมและแสงสแกน
- **โลโก้ภาษา & เครื่องมือ 26+ รายการ**: แสดงโลโก้ SVG สีจริงใน `stack`, `languages`, `langs_grid`, `donut`, `repos_cards` และ `hero`
- **สุ่มคอลัมน์แถวแบบสมดุล (1 / 2 คอลัมน์เท่ากันเป๊ะ)**: กด **🔀 Shuffle Rows** เพื่อสุ่มจัดแถว เช่น `1 • 2 • 1 • 2` ทุกแถวกว้างเต็ม 100% เท่ากัน ไม่เด้งไม่ล้นขอบ
- **อนิเมชันตอนสลับเชื่อมองค์ประกอบกัน (FLIP + Theme Wave)**: เวลาเปลี่ยนธีม สลับเลย์เอาต์ หรือเรียงวิดเจ็ตใหม่ การ์ดจะเลื่อนและปรับขนาดต่อเนื่องกันอย่างสมูท
- **สร้าง `.md` จากหน้าเว็บได้ทันที**: กดปุ่ม **📄 Generate .md** เพื่อคัดลอกหรือดาวน์โหลดไฟล์ `README.md` ไปวางใช้งานได้เลย
- **12 ธีม** + **Presets** (`Bento`, `Cyber`, `Minimal`, `All 28`) + ปุ่มสุ่มทั้งชุด **🎲 Surprise Me**

---

## วิธีใช้งานหน้าเว็บปรับแต่ง (Local)

```bash
cd docs
python3 -m http.server 8000
```

เปิดเบราว์เซอร์ไปที่ **http://localhost:8000** แล้วทำตามขั้นตอน:
1. กรอกข้อมูลโปรไฟล์ (`GitHub username`, `Display name`, `Tagline`, `Location`, `Tech stack`)
2. เลือก **ธีม** หรือกด **🎲 Surprise Me**
3. ปรับ **Portrait Studio** เลือกรูปแบบ `Squares ⇄ Glyphs` และชุดอักษรพิเศษ หรืออัปโหลดรูปตัวเอง
4. เลือกเลย์เอาต์แถว (`Mixed`, `Random Balanced`, `Strict 2 Columns`, `Single Column`) และกด **🔀 Shuffle Rows**
5. ค้นหา/กรองหมวด และเลือกเปิด-ปิด หรือสลับลำดับวิดเจ็ตทั้ง **28 แบบ**
6. ใน **Profile** กรอกชื่อผู้ใช้ GitHub หรือกด **Fill profile from GitHub** เพื่อดึงข้อมูลสาธารณะ แล้วแก้ไขได้ตามต้องการ
7. กด **Generate README .md** เพื่อดูข้อความล่าสุดและเลือกดูตัวอย่างแต่ละรูป ค่าเริ่มต้น **Published project** จะลิงก์ไปยังรีโพที่เปิดตัวแก้ไข
   - หากต้องการเผยแพร่ค่าที่แก้ในโปรเจ็กต์ ให้เปิด **Publish settings to the project** กด **Copy project settings** แล้วเปิด `config.json` บน GitHub วางค่าและกด Commit ลง `main` ระบบ Actions จะสร้างรูปใหม่จากค่าเหล่านั้น
   - ต้องการลิงก์รูปโดยตรง ให้เลือกรูปแล้วกด **Copy project image link** ลิงก์นี้ชี้ไปยัง SVG ที่เผยแพร่แล้ว
   - หากนำไปใช้กับโปรไฟล์ตัวเอง ให้กด **Download configured profile (.zip)** แตกไฟล์แล้วอัปโหลดไปยังรีโพสาธารณะชื่อ `USERNAME/USERNAME` หรือเลือก **Custom GitHub repository** เพื่อระบุรีโพที่มีรูป
   - ZIP มี `README.md`, รูปใน `assets/` และ `docs/config.json` ให้ตรวจไฟล์เดิมก่อนแทนที่
   - ถ้าเลือก **Include GitHub Actions automatic updates** จะมีไฟล์สำหรับอัปเดตสถิติอัตโนมัติด้วย เปิดสิทธิ์ Read and write ใน Settings → Actions → General แล้วรัน **Update pixel profile** ในแท็บ Actions
   - หากใช้ Raw GitHub ให้เลือกรีโพ Public และสาขาที่อัปโหลดรูปแล้ว ส่วน **Relative (./assets)** ใช้เมื่อ README อยู่ข้างโฟลเดอร์รูป

การคัดลอก Markdown อย่างเดียวจะยังไม่เผยแพร่รูป ให้ใช้ ZIP เพื่ออัปโหลดรูปที่ตรงกับการตั้งค่าด้วย หากแก้ภายหลังให้ส่งออก ZIP ใหม่ หรือเปลี่ยน `docs/config.json` แล้วรัน workflow ที่ติดตั้งไว้

เมื่ออัปโหลดรูปใน **Portrait Studio** จะเห็นภาพตัวอย่างทันที และระบบจะเลือกโหมด **Clear Photo Only** ให้อัตโนมัติ เปลี่ยนเป็นโหมด Glyphs ได้ภายหลัง หากต้องการเผยแพร่รูปใหม่ ให้ดาวน์โหลด **configured profile (.zip)** จากหน้า Generate README แล้วนำ `assets/` และ `docs/config.json` ไปอัปโหลดในรีโพ

หากค่าบนรีโพเปลี่ยน หน้าเว็บจะโหลดค่าล่าสุดและเก็บฉบับเดิมไว้ที่ **Restore previous browser draft**

---

## วิธีติดตั้งบน GitHub Profile (อัตโนมัติ)

1. **Fork repo นี้** โดยตั้งชื่อให้ **ตรงกับชื่อผู้ใช้ GitHub ของคุณ** (และตั้งเป็น Public)
2. เข้า **Settings → Actions → General → Workflow permissions** เลือก **Read and write**
3. นำไฟล์ `config.json` จากหน้าเว็บมาแทนที่ `docs/config.json`
4. เข้าแท็บ **Actions → Update profile → Run workflow**
   - ไฟล์ SVG จะถูกสร้างไว้ใน `assets/`
   - โค้ดหน้าโปรไฟล์จะถูกเขียนลง `README.md` อัตโนมัติ (อัปเดตทุก 15 นาทีตามรอบ)
5. *(ตัวเลือก)* เปิด GitHub Pages ที่ **Settings → Pages → Deploy from a branch → `main` / `/docs`** เพื่อเปิดหน้าเว็บปรับแต่งออนไลน์
