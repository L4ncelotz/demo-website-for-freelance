import { useState } from "react";
import {
  ArrowRight,
  Check,
  Minus,
  Truck,
} from "lucide-react";

function KlongFlowMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path fill="currentColor" d="M52 44H72V212H32V64L52 44Z" />
      <path fill="currentColor" d="M172 44H224L140 128L224 212H172L88 128L172 44Z" />
    </svg>
  );
}
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "cn";

interface BranchStats {
  id: string;
  name: string;
  code: string;
  ordersToday: number;
  packedPct: number;
  accuracy: string;
  leadTime: string;
  shipments: {
    id: string;
    dest: string;
    items: number;
    carrier: string;
    status: string;
  }[];
}

const BRANCHES: BranchStats[] = [
  {
    id: "bangna",
    name: "คลังบางนา (ศูนย์หลัก)",
    code: "BKK-01",
    ordersToday: 214,
    packedPct: 86,
    accuracy: "99.7%",
    leadTime: "18 นาที",
    shipments: [
      { id: "DO-8841", dest: "สาขาสยามพารากอน", items: 24, carrier: "รถห้องเย็น #02", status: "กำลังจัดส่ง" },
      { id: "DO-8842", dest: "บจก. สยามเทรดดิ้ง", items: 120, carrier: "Flash Express", status: "แพ็กเสร็จแล้ว" },
      { id: "DO-8843", dest: "สาขาเอกมัย", items: 16, carrier: "รถคลัง #05", status: "กำลังจัดของ" },
    ],
  },
  {
    id: "rangsit",
    name: "คลังรังสิต (ภาคกลาง)",
    code: "PTM-02",
    ordersToday: 138,
    packedPct: 92,
    accuracy: "99.5%",
    leadTime: "21 นาที",
    shipments: [
      { id: "DO-8901", dest: "ศูนย์กระจายสินค้าอยุธยา", items: 85, carrier: "J&T Cargo", status: "กำลังจัดส่ง" },
      { id: "DO-8902", dest: "ร้านกาแฟอารีย์ โรสต์", items: 32, carrier: "รถคลัง #08", status: "แพ็กเสร็จแล้ว" },
      { id: "DO-8903", dest: "คลังย่อยนนทบุรี", items: 48, carrier: "Kerry Sameday", status: "รอรับพัสดุ" },
    ],
  },
  {
    id: "chiangmai",
    name: "คลังเชียงใหม่ (ภาคเหนือ)",
    code: "CNX-03",
    ordersToday: 89,
    packedPct: 79,
    accuracy: "99.8%",
    leadTime: "16 นาที",
    shipments: [
      { id: "DO-8951", dest: "สาขานิมมานฯ", items: 19, carrier: "รถคลัง #11", status: "กำลังจัดส่ง" },
      { id: "DO-8952", dest: "โรงคั่วดอยช้าง", items: 60, carrier: "NTC ขนส่ง", status: "แพ็กเสร็จแล้ว" },
      { id: "DO-8953", dest: "สาขาลำพูน", items: 28, carrier: "Flash Express", status: "กำลังจัดของ" },
    ],
  },
];

const COMPARISON_ROWS = [
  {
    topic: "การอัปเดตสต็อกหลายสาขา",
    excel: "ส่งไฟล์ไปมา ข้อมูลทับกันและไม่เป็นปัจจุบัน",
    klongflow: "ตัดสต็อกและซิงก์ทุกสาขาอัตโนมัติใน 1.2 วินาที",
  },
  {
    topic: "การแจ้งเตือนสินค้าใกล้หมด",
    excel: "ต้องไล่ตรวจเองทีละบรรทัด มักรู้เมื่อของหมดแล้ว",
    klongflow: "แจ้งเตือนอัตโนมัติพร้อมออกใบสั่งซื้อ (PO) ได้ทันที",
  },
  {
    topic: "สิทธิ์การเข้าถึงข้อมูลต้นทุน",
    excel: "เปิดไฟล์ได้เหมือนกันหมด ควบคุมการแก้ไขยาก",
    klongflow: "แยกสิทธิ์ผู้บริหาร แอดมิน และพนักงานคลังพร้อม Audit Log",
  },
  {
    topic: "การใช้งานผ่านมือถือหน้างาน",
    excel: "หน้าจอเล็ก เลื่อนตารางยาก กดผิดบ่อย",
    klongflow: "ออกแบบ Responsive รองรับสแกนบาร์โค้ดและเช็กยอดผ่านมือถือ",
  },
];

export function BusinessSiteApp() {
  const [branchId, setBranchId] = useState<string>("bangna");
  const activeBranch =
    BRANCHES.find((b) => b.id === branchId) ?? BRANCHES[0];

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      {/* Dark Architectural Hero Band */}
      <div className="dark bg-background text-foreground">
        {/* Quiet Navigation */}
        <header className="border-b border-border/80">
          <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
                <KlongFlowMark className="size-5" />
              </div>
              <span className="text-base font-semibold tracking-tight">
                KlongFlow
              </span>
            </div>

            <nav
              aria-label="เมนูเว็บไซต์"
              className="hidden items-center gap-7 text-sm text-muted-foreground md:flex"
            >
              <a href="#compare" className="transition-colors hover:text-foreground">
                เปรียบเทียบกับ Excel
              </a>
              <a href="#architecture" className="transition-colors hover:text-foreground">
                โครงสร้างระบบ
              </a>
              <a href="#plans" className="transition-colors hover:text-foreground">
                แพ็กเกจองค์กร
              </a>
            </nav>

            <div className="flex items-center gap-4">
              <a
                href="#plans"
                className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline"
              >
                เข้าสู่ระบบ
              </a>
              <Button size="sm">
                ขอทดลองใช้ฟรี
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </div>
        </header>

        {/* Hero Composition */}
        <section className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-20">
          {/* Left Copy (5 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <h1 className="text-4xl leading-[1.2] font-semibold tracking-tight sm:text-[42px]">
                ระบบคลังสินค้าและจัดส่งสำหรับธุรกิจที่มีหลายสาขา
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground">
                รวมยอดสต็อก ใบจัดส่ง และการตัดรอบขนส่งทุกสาขาไว้ในหน้าจอเดียว
                ลดเวลาปิดยอดรายวันและนำเข้าข้อมูลเดิมจาก Excel ได้ทันที
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg">
                เริ่มทดลองใช้ฟรี 14 วัน
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button size="lg" variant="outline">
                นัดสาธิตระบบ 15 นาที
              </Button>
            </div>

            <Separator className="my-1" />

            <div className="grid grid-cols-3 gap-4 text-xs">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                  50,000+
                </span>
                <span className="text-muted-foreground">SKU ต่อคลัง</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                  1.2 วินาที
                </span>
                <span className="text-muted-foreground">ซิงก์ข้ามสาขา</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                  CSV / API
                </span>
                <span className="text-muted-foreground">เชื่อมบัญชี-ขนส่ง</span>
              </div>
            </div>
          </div>

          {/* Right Moment: Interactive Multi-Branch Control Frame (7 cols) */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
              {/* Frame Header + Branch Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-primary" />
                  <span className="font-mono text-xs font-medium text-foreground">
                    Live Dispatch Control
                  </span>
                </div>

                <div className="flex items-center gap-1 rounded-lg border border-border bg-background/60 p-0.5">
                  {BRANCHES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBranchId(b.id)}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                        branchId === b.id
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {b.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Branch Live Metrics */}
              <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
                <div className="flex flex-col gap-0.5 p-4">
                  <span className="text-xs text-muted-foreground">
                    {activeBranch.name}
                  </span>
                  <span className="font-mono text-xl font-semibold tabular-nums">
                    {activeBranch.ordersToday} ออเดอร์
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 p-4">
                  <span className="text-xs text-muted-foreground">
                    ความแม่นยำสต็อก
                  </span>
                  <span className="font-mono text-xl font-semibold tabular-nums text-primary">
                    {activeBranch.accuracy}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 p-4">
                  <span className="text-xs text-muted-foreground">
                    เวลาจัดของเฉลี่ย
                  </span>
                  <span className="font-mono text-xl font-semibold tabular-nums">
                    {activeBranch.leadTime}
                  </span>
                </div>
              </div>

              {/* SVG Route Diagram + Live Dispatch Feed */}
              <div className="flex flex-col gap-4 p-5">
                {/* Hub-to-Branch SVG Diagram */}
                <div className="rounded-xl border border-border bg-background/50 p-4">
                  <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span>สถานะการเชื่อมต่อคลังและขนส่ง</span>
                    <span className="font-mono text-foreground">
                      แพ็กแล้ว {activeBranch.packedPct}% ของรอบบ่าย
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 560 76"
                    className="h-16 w-full"
                    role="img"
                    aria-label="แผนผังการซิงก์ข้อมูลระหว่างคลังหลักและขนส่ง"
                  >
                    {/* Connecting lines */}
                    <line
                      x1="120"
                      y1="38"
                      x2="280"
                      y2="38"
                      stroke="var(--primary)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="280"
                      y1="38"
                      x2="440"
                      y2="38"
                      stroke="var(--border)"
                      strokeWidth="1.5"
                    />
                    {/* Node 1: Branch */}
                    <rect
                      x="12"
                      y="18"
                      width="116"
                      height="40"
                      rx="8"
                      fill="var(--card)"
                      stroke="var(--primary)"
                      strokeWidth="1.25"
                    />
                    <text
                      x="70"
                      y="42"
                      textAnchor="middle"
                      fill="var(--foreground)"
                      fontSize="11"
                      fontFamily="var(--font-mono)"
                    >
                      {activeBranch.code} Hub
                    </text>

                    {/* Node 2: Sync Core */}
                    <rect
                      x="216"
                      y="18"
                      width="128"
                      height="40"
                      rx="8"
                      fill="var(--secondary)"
                      stroke="var(--border)"
                      strokeWidth="1.25"
                    />
                    <text
                      x="280"
                      y="42"
                      textAnchor="middle"
                      fill="var(--foreground)"
                      fontSize="11"
                      fontFamily="var(--font-sans)"
                    >
                      PostgreSQL Sync
                    </text>

                    {/* Node 3: Carrier */}
                    <rect
                      x="432"
                      y="18"
                      width="116"
                      height="40"
                      rx="8"
                      fill="var(--card)"
                      stroke="var(--border)"
                      strokeWidth="1.25"
                    />
                    <text
                      x="490"
                      y="42"
                      textAnchor="middle"
                      fill="var(--muted-foreground)"
                      fontSize="11"
                      fontFamily="var(--font-sans)"
                    >
                      ขนส่ง / LINE OA
                    </text>
                  </svg>
                </div>

                {/* Live Dispatch Rows */}
                <div className="flex flex-col divide-y divide-border rounded-xl border border-border bg-background/40">
                  {activeBranch.shipments.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-muted-foreground">
                          {s.id}
                        </span>
                        <span className="font-medium text-foreground">
                          {s.dest}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="hidden font-mono text-muted-foreground sm:inline">
                          {s.items} ชิ้น • {s.carrier}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                          <Truck className="size-3.5" />
                          {s.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Light Content Band: Excel vs KlongFlow Comparison */}
      <section id="compare" className="mx-auto max-w-[1320px] px-6 py-20">
        <div className="mb-10 flex flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            ทำไมทีมคลังและฝ่ายขายจึงย้ายจาก Excel มาใช้ระบบกลาง
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            เปรียบเทียบการทำงานจริงในแต่ละวันระหว่างไฟล์สเปรดชีตเดิมกับระบบจัดการคลังแบบเรียลไทม์
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="grid grid-cols-1 border-b border-border bg-muted/40 px-6 py-3.5 text-xs font-medium text-muted-foreground md:grid-cols-12">
            <span className="md:col-span-3">หัวข้อการทำงาน</span>
            <span className="md:col-span-4">จัดการด้วย Excel เดิม</span>
            <span className="text-foreground md:col-span-5">ระบบ KlongFlow</span>
          </div>
          <div className="divide-y divide-border">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.topic}
                className="grid grid-cols-1 gap-3 px-6 py-4 text-sm md:grid-cols-12 md:items-center"
              >
                <span className="font-medium md:col-span-3">{row.topic}</span>
                <span className="flex items-start gap-2 text-muted-foreground md:col-span-4">
                  <Minus className="mt-1 size-3.5 shrink-0" />
                  <span>{row.excel}</span>
                </span>
                <span className="flex items-start gap-2 font-medium text-foreground md:col-span-5">
                  <Check className="mt-1 size-4 shrink-0 text-primary" />
                  <span>{row.klongflow}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* Quiet Footer */}
      <footer id="plans" className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-6 py-10 text-xs text-muted-foreground">
        <div className="flex items-center gap-2 text-foreground">
          <KlongFlowMark className="size-4 text-primary" />
          <span className="font-semibold">KlongFlow</span>
          <span className="text-muted-foreground">
            • ระบบบริหารคลังสินค้าและจัดส่งสำหรับธุรกิจ SME
          </span>
        </div>
        <span>สาทร, กรุงเทพมหานคร • contact@klongflow.example</span>
      </footer>
    </div>
  );
}
