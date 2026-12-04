export interface StudioConfig {
  sellerName: string;
  headline: string;
  subheadline: string;
  startingPrice: string;
  ctaText: string;
  coverTheme: "dark" | "light";
}

export const DEFAULT_STUDIO_CONFIG: StudioConfig = {
  sellerName: "DevCraft Studio",
  headline: "รับพัฒนาเว็บไซต์ & Web Application พร้อมระบบหลังบ้าน",
  subheadline:
    "สำหรับธุรกิจ ร้านค้า และระบบจัดการข้อมูลแทน Excel ใช้งานได้จริงทั้งคอมและมือถือ โครงสร้างโค้ดดูแลต่อยอดง่าย",
  startingPrice: "เริ่มต้น ฿3,500",
  ctaText: "ทักแชทส่งรายละเอียดเพื่อประเมินราคาฟรี",
  coverTheme: "dark",
};

export const TECH_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "Rust",
  "PostgreSQL",
  "SQLite",
] as const;

export const SERVICES_LIST = [
  {
    title: "เว็บไซต์ธุรกิจ & Landing Page",
    desc: "หน้าเว็บองค์กร โปรไฟล์บริษัท หรือหน้าขายสินค้าที่โหลดไวและรองรับมือถือ",
  },
  {
    title: "Web Application & Admin Panel",
    desc: "ระบบหลังบ้านและ Dashboard สรุปยอดแบบเรียลไทม์ ออกแบบตามหน้างานจริง",
  },
  {
    title: "ระบบจัดการข้อมูลแทน Excel",
    desc: "จัดการสต็อกสินค้า รายชื่อลูกค้า บันทึกยอดขาย พร้อม Import / Export ไฟล์ CSV",
  },
  {
    title: "ระบบสมาชิก & กำหนดสิทธิ์ผู้ใช้",
    desc: "Login / Register พร้อมแบ่งสิทธิ์ Admin, พนักงาน และลูกค้าอย่างปลอดภัย",
  },
  {
    title: "เชื่อมต่อ API & ออกแบบฐานข้อมูล",
    desc: "เชื่อมระบบภายนอก (LINE, Payment, ERP) และวางโครงสร้าง SQL ให้ขยายต่อได้",
  },
  {
    title: "ปรับปรุงเว็บเดิม & แก้ไข Bug",
    desc: "อัปเกรด UI ให้ทันสมัย เพิ่มฟีเจอร์ใหม่ และแก้ปัญหาโค้ดเดิมอย่างเป็นระบบ",
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "พูดคุยขอบเขตงานและฟีเจอร์",
    desc: "รับฟังความต้องการและสรุปหน้าจอการทำงานที่ต้องใช้จริง",
  },
  {
    step: "02",
    title: "ประเมินราคาและระยะเวลาชัดเจน",
    desc: "แจ้งงบประมาณและไทม์ไลน์ตรงไปตรงมาก่อนเริ่มพัฒนา",
  },
  {
    step: "03",
    title: "ออกแบบโครงสร้างและเริ่มพัฒนา",
    desc: "อัปเดตงานพร้อมส่งลิงก์ให้ลองใช้งานจริงเป็นระยะ",
  },
  {
    step: "04",
    title: "ทดสอบระบบและปรับแก้",
    desc: "ตรวจสอบความถูกต้องทั้ง Desktop และ Mobile ตามข้อตกลง",
  },
  {
    step: "05",
    title: "ส่งมอบ Source Code & Deploy",
    desc: "ส่งโค้ดครบชุดพร้อมช่วยตั้งค่านำขึ้นใช้งานจริง + ดูแลแก้ Bug ฟรี 3 วัน",
  },
] as const;

export interface InventoryItem {
  sku: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  price: number;
  status: "พร้อมขาย" | "สต็อกต่ำ" | "รอนำเข้า";
  updatedAt: string;
}

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    sku: "SF-1042",
    name: "เมล็ดกาแฟคั่วกลาง ดอยช้าง 500g",
    category: "วัตถุดิบ",
    stock: 84,
    minStock: 20,
    price: 420,
    status: "พร้อมขาย",
    updatedAt: "วันนี้ 09:40",
  },
  {
    sku: "SF-1048",
    name: "แก้วเซรามิกทรงมัค Matte 12oz",
    category: "อุปกรณ์",
    stock: 9,
    minStock: 15,
    price: 290,
    status: "สต็อกต่ำ",
    updatedAt: "วันนี้ 09:15",
  },
  {
    sku: "SF-1053",
    name: "ไซรัปวานิลลาออร์แกนิก 750ml",
    category: "วัตถุดิบ",
    stock: 42,
    minStock: 12,
    price: 350,
    status: "พร้อมขาย",
    updatedAt: "เมื่อวาน 18:20",
  },
  {
    sku: "SF-1061",
    name: "เครื่องชั่งดริปดิจิทัล 0.1g",
    category: "อุปกรณ์",
    stock: 3,
    minStock: 10,
    price: 1290,
    status: "รอนำเข้า",
    updatedAt: "เมื่อวาน 16:05",
  },
  {
    sku: "SF-1069",
    name: "ผงมัทฉะพรีเมียม Uji 100g",
    category: "วัตถุดิบ",
    stock: 31,
    minStock: 10,
    price: 680,
    status: "พร้อมขาย",
    updatedAt: "เมื่อวาน 14:10",
  },
];

export interface BookingItem {
  id: string;
  customer: string;
  initials: string;
  service: string;
  date: string;
  time: string;
  staff: string;
  price: number;
  status: "ยืนยันแล้ว" | "รอยืนยัน" | "เสร็จสิ้น";
}

export const INITIAL_BOOKINGS: BookingItem[] = [
  {
    id: "BK-2041",
    customer: "คุณปณิดา วงศ์สุวรรณ",
    initials: "ปว",
    service: "Facial Glow Treatment",
    date: "วันนี้",
    time: "10:30",
    staff: "พญ.ณัฐชา",
    price: 2400,
    status: "ยืนยันแล้ว",
  },
  {
    id: "BK-2042",
    customer: "คุณธนกฤต ศรีสวัสดิ์",
    initials: "ธศ",
    service: "ปรึกษาโปรแกรมดูแลผิว",
    date: "วันนี้",
    time: "13:00",
    staff: "พญ.ณัฐชา",
    price: 900,
    status: "รอยืนยัน",
  },
  {
    id: "BK-2043",
    customer: "คุณศิริพร รัตนกุล",
    initials: "ศร",
    service: "Deep Hydration Spa",
    date: "วันนี้",
    time: "15:30",
    staff: "คุณเมธาวี",
    price: 1850,
    status: "ยืนยันแล้ว",
  },
  {
    id: "BK-2044",
    customer: "คุณกฤตภาส เจริญสุข",
    initials: "กจ",
    service: "Laser Rejuvenation",
    date: "พรุ่งนี้",
    time: "11:00",
    staff: "นพ.ภาคิน",
    price: 3900,
    status: "เสร็จสิ้น",
  },
];
