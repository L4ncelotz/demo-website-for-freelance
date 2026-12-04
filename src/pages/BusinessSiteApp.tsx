import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Database,
  Globe,
  Layers,
  Lock,
  Play,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const FEATURES = [
  {
    icon: Database,
    title: "รวมข้อมูลทุกสาขาไว้ที่เดียว",
    desc: "ซิงก์สต็อก คำสั่งซื้อ และเอกสารบัญชีแบบเรียลไทม์ ไม่ต้องส่งไฟล์ Excel ข้ามไปมาให้สับสน",
  },
  {
    icon: ShieldCheck,
    title: "กำหนดสิทธิ์ทีมงานละเอียด",
    desc: "แยกบทบาทผู้บริหาร แอดมิน และพนักงานคลัง พร้อมบันทึก Audit Log ทุกการแก้ไข",
  },
  {
    icon: Zap,
    title: "เชื่อมต่อ API ภายนอกได้ทันที",
    desc: "รองรับการเชื่อมต่อขนส่ง ระบบออกใบกำกับภาษี และการแจ้งเตือนอัตโนมัติผ่าน LINE OA",
  },
];

export function BusinessSiteApp() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers className="size-4" />
            </div>
            <span className="font-heading text-base font-extrabold tracking-tight">
              KlongFlow
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">
              ความสามารถระบบ
            </a>
            <a href="#solutions" className="transition-colors hover:text-foreground">
              โซลูชันธุรกิจ
            </a>
            <a href="#pricing" className="transition-colors hover:text-foreground">
              แพ็กเกจราคา
            </a>
            <a href="#contact" className="transition-colors hover:text-foreground">
              ติดต่อทีมงาน
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              เข้าสู่ระบบ
            </Button>
            <Button size="sm">
              ทดลองใช้ฟรี 14 วัน
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-6 py-14 lg:grid-cols-12 lg:py-20">
        {/* Left Copy */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <Badge variant="secondary" className="w-fit gap-1.5 px-3 py-1">
            <Globe className="size-3.5 text-primary" />
            แพลตฟอร์มบริหารคลังและออเดอร์สำหรับธุรกิจ SME ไทย
          </Badge>

          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-4xl leading-[1.16] font-extrabold tracking-tight sm:text-5xl">
              บริหารสต็อก ออเดอร์ และยอดขาย ครบจบในหน้าเดียว
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
              เปลี่ยนงานเอกสารที่ซ้ำซ้อนให้เป็นระบบอัตโนมัติ ติดตามสินค้าคงเหลือทุกสาขาแบบเรียลไทม์
              ใช้งานง่ายทั้งบนคอมพิวเตอร์และมือถือของทีมงาน
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg">
              เริ่มใช้งานฟรีวันนี้
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button size="lg" variant="outline">
              <Play data-icon="inline-start" />
              ดูตัวอย่างการทำงาน
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-primary" />
              ไม่ต้องผูกบัตรเครดิต
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-primary" />
              นำเข้าข้อมูลจาก Excel ได้ทันที
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-primary" />
              ทีมซัพพอร์ตคนไทยดูแลตลอด
            </span>
          </div>
        </div>

        {/* Right Live Product Preview */}
        <div className="lg:col-span-6">
          <Card className="overflow-hidden border-border shadow-xl">
            <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <Lock className="size-3" />
                app.klongflow.co.th/dashboard
              </span>
              <Badge variant="outline" className="text-[10px]">
                Live Sync
              </Badge>
            </div>

            <CardContent className="flex flex-col gap-4 p-5">
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-border bg-muted/25 p-3">
                  <span className="text-[11px] text-muted-foreground">
                    ยอดขายวันนี้
                  </span>
                  <div className="mt-1 font-mono text-lg font-bold tabular-nums">
                    ฿128,400
                  </div>
                  <span className="text-[11px] font-medium text-primary">
                    +24.2%
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-muted/25 p-3">
                  <span className="text-[11px] text-muted-foreground">
                    พัสดุรอจัดส่ง
                  </span>
                  <div className="mt-1 font-mono text-lg font-bold tabular-nums">
                    42 กล่อง
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    ตัดรอบ 15:00 น.
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-muted/25 p-3">
                  <span className="text-[11px] text-muted-foreground">
                    ความแม่นยำสต็อก
                  </span>
                  <div className="mt-1 font-mono text-lg font-bold tabular-nums">
                    99.6%
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    3 สาขาซิงก์แล้ว
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="size-4 text-primary" />
                    <span className="text-xs font-semibold">
                      ปริมาณคำสั่งซื้อรายช่องทาง
                    </span>
                  </div>
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    Q4 2026
                  </Badge>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between text-xs">
                      <span>เว็บไซต์หน้าร้าน (Direct Web)</span>
                      <span className="font-mono font-medium">54%</span>
                    </div>
                    <Progress value={54} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between text-xs">
                      <span>LINE OA & แชทปิดการขาย</span>
                      <span className="font-mono font-medium">31%</span>
                    </div>
                    <Progress value={31} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between text-xs">
                      <span>ตัวแทนจำหน่าย / B2B</span>
                      <span className="font-mono font-medium">15%</span>
                    </div>
                    <Progress value={15} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-[1280px] px-6 py-14">
        <div className="mb-8 flex flex-col gap-2">
          <h2 className="font-heading text-2xl font-bold tracking-tight">
            ออกแบบมาเพื่อลดเวลาทำงานหลังบ้านของทีมคุณ
          </h2>
          <p className="text-sm text-muted-foreground">
            ฟีเจอร์หลักที่ธุรกิจเติบโตเร็วเลือกใช้ตั้งแต่เริ่มต้น
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title}>
                <CardHeader>
                  <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <CardDescription className="leading-relaxed">
                    {item.desc}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
