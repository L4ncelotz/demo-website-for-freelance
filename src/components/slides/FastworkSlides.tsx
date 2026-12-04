import { cn } from "cn";
import {
  CheckCircle2,
  Code2,
  Database,
  FileSpreadsheet,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Terminal,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { StockFlowDemo } from "@/components/demos/StockFlowDemo";
import { NaraBookingDemo } from "@/components/demos/NaraBookingDemo";
import {
  SERVICES_LIST,
  TECH_STACK,
  WORKFLOW_STEPS,
  type StudioConfig,
} from "@/data/portfolioData";

interface SlideProps {
  config: StudioConfig;
}

const SERVICE_ICONS = [
  Globe,
  Layers,
  FileSpreadsheet,
  ShieldCheck,
  Database,
  Wrench,
] as const;

/**
 * Slide 1: ปกหลัก Fastwork (1280x720 / 16:9)
 */
export function CoverHeroSlide({ config }: SlideProps) {
  const isDark = config.coverTheme === "dark";

  return (
    <div
      className={cn(
        "relative flex h-[720px] w-[1280px] flex-col justify-between overflow-hidden bg-background p-12 text-foreground",
        isDark && "dark"
      )}
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Top Row: Brand & Price */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Code2 className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight">
              {config.sellerName}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              Full-Stack Web & Back-Office Specialist
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Badge variant="outline" className="px-3 py-1 text-xs">
            ส่งมอบ Source Code ครบชุด
          </Badge>
          <Badge className="px-3.5 py-1 text-sm font-semibold">
            {config.startingPrice}
          </Badge>
        </div>
      </div>

      {/* Main Split Content */}
      <div className="relative z-10 grid flex-1 grid-cols-12 items-center gap-8 py-6">
        {/* Left Copy Column */}
        <div className="col-span-5 flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-[38px] leading-[1.18] font-extrabold tracking-tight">
              {config.headline}
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              {config.subheadline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card/80 px-3 py-2 text-xs font-medium">
              <FileSpreadsheet className="size-4 shrink-0 text-primary" />
              <span>ระบบจัดการแทน Excel</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card/80 px-3 py-2 text-xs font-medium">
              <Smartphone className="size-4 shrink-0 text-primary" />
              <span>รองรับคอม & มือถือ</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card/80 px-3 py-2 text-xs font-medium">
              <ShieldCheck className="size-4 shrink-0 text-primary" />
              <span>ระบบสมาชิก & สิทธิ์ผู้ใช้</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card/80 px-3 py-2 text-xs font-medium">
              <Database className="size-4 shrink-0 text-primary" />
              <span>เชื่อมต่อ API & SQL</span>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-col gap-2 pt-1">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted-foreground">
              <Terminal className="size-3.5" />
              <span>Tech Stack ที่ใช้พัฒนาจริง</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TECH_STACK.map((tech) => (
                <Badge key={tech} variant="secondary" className="font-mono text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Right Showcase Preview Column */}
        <div className="col-span-7 flex h-[470px] flex-col">
          <div className="flex items-center justify-between rounded-t-xl border border-b-0 border-border bg-card px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-muted-foreground/30" />
              <span className="size-2.5 rounded-full bg-muted-foreground/30" />
              <span className="size-2.5 rounded-full bg-muted-foreground/30" />
            </div>
            <span className="font-mono text-[11px] text-muted-foreground">
              app.stockflow-demo.th / admin-dashboard
            </span>
            <Badge variant="outline" className="text-[10px]">
              Live Preview
            </Badge>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden rounded-b-xl border border-border bg-background shadow-2xl">
            <StockFlowDemo compact />
          </div>
        </div>
      </div>

      {/* Bottom Trust Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="size-4 text-primary" />
            <span>อัปเดตลิงก์ให้ลองใช้งานจริงเป็นระยะ</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="size-4 text-primary" />
            <span>ดูแลแก้ไข Bug ฟรี 3 วันหลังส่งมอบ</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="size-4 text-primary" />
            <span>แนะนำการ Deploy ขึ้นระบบจริง</span>
          </div>
        </div>
        <span className="font-semibold text-foreground">{config.ctaText}</span>
      </div>
    </div>
  );
}

/**
 * Slide 2: ตัวอย่างผลงาน 1 — ระบบจัดการสต็อก & ยอดขายแทน Excel (StockFlow)
 */
export function StockFlowSlide({ config }: SlideProps) {
  return (
    <div className="flex h-[720px] w-[1280px] flex-col justify-between overflow-hidden bg-muted/35 p-10 text-foreground">
      <div className="flex items-end justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <Badge>ตัวอย่างผลงาน #01</Badge>
            <Badge variant="outline">Admin Panel & ระบบแทน Excel</Badge>
          </div>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight">
            ระบบจัดการสต็อก สินค้า และบันทึกยอดขายแบบเรียลไทม์
          </h2>
          <p className="text-sm text-muted-foreground">
            ลดความผิดพลาดจากไฟล์ Excel ซ้ำซ้อน พร้อม Import / Export CSV และแบ่งสิทธิ์ Admin / พนักงาน
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
          <Badge variant="secondary" className="font-mono">
            React + TypeScript
          </Badge>
          <Badge variant="secondary" className="font-mono">
            Node.js / PostgreSQL
          </Badge>
          <Badge variant="secondary" className="font-mono">
            CSV Export
          </Badge>
        </div>
      </div>

      {/* Browser Frame */}
      <div className="my-5 flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-xl">
        <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-muted-foreground/35" />
            <span className="size-2.5 rounded-full bg-muted-foreground/35" />
            <span className="size-2.5 rounded-full bg-muted-foreground/35" />
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            https://stockflow.client-portal.app/inventory
          </span>
          <span className="text-xs font-medium text-muted-foreground">
            {config.sellerName}
          </span>
        </div>
        <div className="min-h-0 flex-1 p-3">
          <StockFlowDemo />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>ปรับโครงสร้างตาราง ฟิลด์ข้อมูล และรายงานสรุปให้ตรงกับหน้างานจริงของธุรกิจคุณได้ 100%</span>
        <span className="font-mono font-medium text-foreground">
          Desktop & Tablet Optimized
        </span>
      </div>
    </div>
  );
}

/**
 * Slide 3: ตัวอย่างผลงาน 2 — เว็บไซต์ธุรกิจ & ระบบจองคิว/สมาชิก (Nara Studio)
 */
export function NaraBookingSlide({ config }: SlideProps) {
  return (
    <div className="flex h-[720px] w-[1280px] flex-col justify-between overflow-hidden bg-background p-10 text-foreground">
      <div className="flex items-end justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <Badge>ตัวอย่างผลงาน #02</Badge>
            <Badge variant="outline">เว็บไซต์ธุรกิจ + ระบบจองคิว & สมาชิก</Badge>
          </div>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight">
            ระบบจองคิวออนไลน์ & จัดการรายชื่อลูกค้า (Desktop + Mobile)
          </h2>
          <p className="text-sm text-muted-foreground">
            ลูกค้าจองคิวผ่านมือถือได้ตลอด 24 ชม. เชื่อมข้อมูลเข้าหลังบ้านทันที พร้อมรองรับการต่อยอด API แจ้งเตือน
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
          <Badge variant="secondary" className="font-mono">
            Next.js + SQL
          </Badge>
          <Badge variant="secondary" className="font-mono">
            Member Auth
          </Badge>
          <Badge variant="secondary" className="font-mono">
            Mobile First
          </Badge>
        </div>
      </div>

      <div className="my-5 flex min-h-0 flex-1 flex-col rounded-2xl border border-border bg-muted/30 p-4 shadow-inner">
        <NaraBookingDemo />
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>เหมาะสำหรับคลินิก ร้านบริการ สตูดิโอ โรงแรม หรือธุรกิจที่ต้องการระบบนัดหมายและเก็บฐานลูกค้า</span>
        <span className="font-medium text-foreground">{config.sellerName}</span>
      </div>
    </div>
  );
}

/**
 * Slide 4: บริการที่รับทำ + ขั้นตอนการทำงาน 5 ขั้น (1280x720 / 16:9)
 */
export function ServicesWorkflowSlide({ config }: SlideProps) {
  return (
    <div className="dark flex h-[720px] w-[1280px] flex-col justify-between overflow-hidden bg-background p-10 text-foreground">
      {/* Header */}
      <div className="flex items-end justify-between border-b border-border pb-5">
        <div className="flex flex-col gap-1">
          <Badge variant="secondary" className="w-fit font-mono">
            Services & Process
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight">
            ขอบเขตบริการที่รับทำ & ขั้นตอนการทำงานชัดเจนทุกขั้น
          </h2>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-sm font-bold">{config.sellerName}</span>
          <span className="font-mono text-xs text-muted-foreground">
            {config.startingPrice} • ประเมินราคาตามขอบเขตงานจริง
          </span>
        </div>
      </div>

      {/* 2-Column Content */}
      <div className="grid flex-1 grid-cols-12 gap-7 py-6">
        {/* Left: 6 Services */}
        <div className="col-span-7 flex flex-col gap-3">
          <span className="text-sm font-bold text-foreground">
            บริการที่รับทำ (ครอบคลุมหน้าบ้านถึงฐานข้อมูล)
          </span>
          <div className="grid flex-1 grid-cols-2 gap-3">
            {SERVICES_LIST.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] ?? Globe;
              return (
                <Card key={service.title} size="sm" className="justify-center">
                  <CardHeader className="pb-1">
                    <div className="flex items-center gap-2">
                      <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                        <Icon className="size-4" />
                      </div>
                      <CardTitle className="text-xs font-bold leading-snug">
                        {service.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-[11px] leading-relaxed">
                      {service.desc}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right: 5 Workflow Steps */}
        <div className="col-span-5 flex flex-col gap-3">
          <span className="text-sm font-bold text-foreground">
            ขั้นตอนการทำงาน 5 ขั้นตอน
          </span>
          <Card className="flex flex-1 flex-col justify-between p-4">
            <div className="flex flex-col gap-3">
              {WORKFLOW_STEPS.map((item, i) => (
                <div key={item.step} className="flex flex-col gap-2.5">
                  <div className="flex items-start gap-3">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-xs font-bold text-primary-foreground">
                      {item.step}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-bold">{item.title}</span>
                      <span className="text-[11px] text-muted-foreground">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                  {i < WORKFLOW_STEPS.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Footer Note */}
      <div className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-3">
        <div className="flex items-center gap-4 text-xs">
          <Badge>ฟรี! ดูแลแก้ Bug 3 วันหลังส่งมอบ</Badge>
          <span className="text-muted-foreground">
            ส่งรายละเอียดหรือตัวอย่างระบบที่ต้องการเพื่อประเมินราคาก่อนกดจ้างได้ทุกครั้ง
          </span>
        </div>
        <span className="text-xs font-bold text-primary">{config.ctaText}</span>
      </div>
    </div>
  );
}
