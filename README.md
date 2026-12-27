# Coffee Shop (273372)

ชื่อ ณัฏฐกรณ์ โพธิ์หา 67311918

คำอธิบาย: API ร้านกาแฟด้วย Hono และ TypeScript แยกโครงสร้างแบบ MVC

how to start: cd server แล้ว npm install และ npm start (http://localhost:8081)

## โครงสร้างโปรเจกต์

```
.
├── server/src/             # Coffee API แบบ MVC (Lab 4-5)
├── docs/coffees.http       # ตัวอย่าง request
├── data/menu.json          # ข้อมูลเมนูตัวอย่าง (มีบางรายการที่รูปแบบผิด)
├── src/
│   ├── app.ts              # จุดเริ่มโปรแกรม
│   ├── coffee.ts           # type Coffee, CoffeeType และ initialMenu
│   ├── menu-functions.ts   # ฟังก์ชันจัดการเมนู (ส่วนที่ 1)
│   ├── coffee-menu.ts      # คลาส CoffeeMenu (ส่วนที่ 2)
│   └── load-menu.ts        # โหลดและตรวจสอบเมนูจากไฟล์ JSON
├── package.json
└── tsconfig.json
```

## ความต้องการของระบบ

- Node.js 24 ขึ้นไป (รันไฟล์ `.ts` ได้โดยตรง)

## วิธีใช้งาน

```bash
npm install         # ติดตั้ง dependencies
npm run typecheck   # ตรวจ type ด้วย tsc (ต้องไม่มี error)
npm start           # รันโปรแกรม
```

## ความสามารถ

- แสดงเมนูที่พร้อมขาย และกรองตามประเภท (hot / iced / frappe)
- ค้นหาเมนูตาม id
- คำนวณราคารวมของออร์เดอร์ พร้อมแจ้งเมื่อเมนูหมดหรือไม่มีในระบบ
- เพิ่ม/ลบเมนู (ป้องกัน id ซ้ำ)
- คำนวณราคาเฉลี่ย
- คลาส `CoffeeMenu` เก็บข้อมูลแบบ private (`#items`) และทำสำเนา ทำให้ `initialMenu` ไม่ถูกแก้ไข
