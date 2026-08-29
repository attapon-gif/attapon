# เว็บไซต์ส่วนตัว นายอรรถพล ฉาไธสง (Attaphol Chathaisong - Personal Portfolio)

เว็บไซต์ส่วนตัวและพอร์ตโฟลิโอระดับมืออาชีพ ดีไซน์ทันสมัย (Modern Minimalist & Glassmorphism) พร้อมระบบสลับโหมด Dark/Light Mode และรองรับ Responsive ครบทุกอุปกรณ์

---

## 🌟 จุดเด่นของเว็บไซต์ (Features)

1. **ดีไซน์สวยงามและทันสมัย (Modern & Responsive UI)**
   - ออกแบบด้วยแนวคิด Glassmorphism, Gradient Glow และ Micro-interactions
   - รองรับการแสดงผลทุกหน้าจอ: มือถือ (Mobile), แท็บเล็ต (Tablet) และ คอมพิวเตอร์ (Desktop)
2. **ระบบสลับโหมด Dark Mode / Light Mode**
   - สามารถคลิกปุ่มพระจันทร์/พระอาทิตย์ที่แถบเมนูด้านบนเพื่อเปลี่ยนธีม
   - บันทึกสถานะธีมที่ผู้ใช้เลือกไว้ลงใน `localStorage` อัตโนมัติ
3. **ลูกเล่นแอนิเมชัน (Interactive Animations)**
   - Typing Animation ข้อความแนะนำตัวใน Hero Section
   - Animated Pulse Indicator และ Floating Badges
   - Smooth Scrolling นำทางไปยังแต่ละส่วนอย่างนุ่มนวล
4. **ส่วนผลงานและโปรเจกต์ (Project Portfolio Showcase)**
   - ตัวกรองหมวดหมู่ผลงาน (All, Web, System, UI/UX)
   - ป๊อปอัป Modal แสดงรายละเอียดโปรเจกต์เชิงลึกและเทคโนโลยีที่ใช้ (Tech Stack)
5. **แบบฟอร์มติดต่อ (Contact Form & Actions)**
   - ตรวจสอบความถูกต้องของข้อมูล (Form Validation) แบบ Real-time
   - การแจ้งเตือนแบบ Toast Message สวยงาม
   - ปุ่มคลิกเพื่อคัดลอกอีเมลและเบอร์โทรศัพท์ลง Clipboard ทันที

---

## 📁 โครงสร้างไฟล์ (Project Structure)

```text
อรรถพล/
├── index.html       # โครงสร้างหน้าเว็บหลัก (Semantic HTML5)
├── style.css        # สไตล์ชีท ตกแต่งดีไซน์ Dark/Light Mode และ Responsive
├── script.js        # สคริปต์ควบคุมการทำงานโต้ตอบ แอนิเมชัน และฟอร์ม
└── README.md        # คู่มือการใช้งานและคำแนะนำ
```

---

## 🚀 วิธีการเปิดใช้งาน (How to Run)

1. **เปิดด้วยเว็บเบราว์เซอร์โดยตรง:**
   - ดับเบิ้ลคลิกที่ไฟล์ `index.html` เพื่อเปิดดูผ่าน Google Chrome, Microsoft Edge หรือ Safari ได้ทันที
2. **เปิดผ่าน Live Server (ถ้าใช้ VS Code):**
   - คลิกขวาที่ไฟล์ `index.html` แล้วเลือก **Open with Live Server**

---

## 🛠️ วิธีการปรับแต่งข้อมูลส่วนตัว (Customization)

- **แก้ไขชื่อ / ข้อมูลแนะนำตัว / ลิงก์ Social Media:**
  - เปิดไฟล์ `index.html` และค้นหาคำว่า `นายอรรถพล ฉาไธสง` หรืออีเมล `attaphol.ch@email.com` เพื่อเปลี่ยนเป็นข้อมูลจริงของคุณ
- **เพิ่มหรือแก้ไขผลงานใน Portfolio:**
  - เพิ่มการ์ดโปรเจกต์ใน `index.html` (ค้นหา `<div class="projects-grid">`)
  - อัปเดตข้อมูลรายละเอียดเชิงลึกในตัวแปร `projectData` ภายในไฟล์ `script.js`
- **ปรับเปลี่ยนสีหรือธีม:**
  - สามารถปรับค่าสีหลัก (`--primary`, `--secondary`, `--bg-main`) ได้ที่ด้านบนสุดของไฟล์ `style.css`

---

© 2026 นายอรรถพล ฉาไธสง (Attaphol Chathaisong). All rights reserved.
