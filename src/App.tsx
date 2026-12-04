import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import {
  Download,
  Image as ImageIcon,
  Layers,
  Monitor,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Sun,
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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { StockFlowDemo } from "@/components/demos/StockFlowDemo";
import { NaraBookingDemo } from "@/components/demos/NaraBookingDemo";
import {
  CoverHeroSlide,
  NaraBookingSlide,
  ServicesWorkflowSlide,
  StockFlowSlide,
} from "@/components/slides/FastworkSlides";
import {
  DEFAULT_STUDIO_CONFIG,
  type StudioConfig,
} from "@/data/portfolioData";

const SLIDE_META = [
  { id: "slide-1-cover", label: "1. ปกหลัก Fastwork", desc: "Hero + Tech Stack + Preview" },
  { id: "slide-2-stockflow", label: "2. งานระบบสต็อก", desc: "StockFlow Admin & CSV" },
  { id: "slide-3-nara", label: "3. งานระบบจองคิว", desc: "Nara Booking + Mobile" },
  { id: "slide-4-services", label: "4. บริการ & ขั้นตอน", desc: "6 บริการ + 5 ขั้นตอนทำงาน" },
] as const;

type SlideId = (typeof SLIDE_META)[number]["id"];

export default function App() {
  const [config, setConfig] = useState<StudioConfig>(DEFAULT_STUDIO_CONFIG);
  const [activeSlide, setActiveSlide] = useState<SlideId>("slide-1-cover");
  const [exportingId, setExportingId] = useState<string | null>(null);
  const [scale, setScale] = useState(0.75);

  const stageRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Record<SlideId, HTMLDivElement | null>>({
    "slide-1-cover": null,
    "slide-2-stockflow": null,
    "slide-3-nara": null,
    "slide-4-services": null,
  });

  useEffect(() => {
    const updateScale = () => {
      if (!stageRef.current) return;
      const availableWidth = stageRef.current.clientWidth - 32;
      const nextScale = Math.min(1, Math.max(0.32, availableWidth / 1280));
      setScale(nextScale);
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  const exportSlidePng = async (id: SlideId) => {
    const node = slideRefs.current[id];
    if (!node) return;
    setExportingId(id);
    try {
      const dataUrl = await toPng(node, {
        cacheBust: true,
        width: 1280,
        height: 720,
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      link.download = `fastwork-${id}-2560x1440.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setExportingId(null);
    }
  };

  const exportAllSlides = async () => {
    for (const slide of SLIDE_META) {
      await exportSlidePng(slide.id);
      await new Promise((r) => setTimeout(r, 250));
    }
  };

  const renderSlideById = (id: SlideId) => {
    switch (id) {
      case "slide-1-cover":
        return <CoverHeroSlide config={config} />;
      case "slide-2-stockflow":
        return <StockFlowSlide config={config} />;
      case "slide-3-nara":
        return <NaraBookingSlide config={config} />;
      case "slide-4-services":
        return <ServicesWorkflowSlide config={config} />;
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 text-foreground">
      {/* Studio Top Bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ImageIcon className="size-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight">
                Fastwork Cover & Portfolio Studio
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                16:9 Canvas (1280×720 → Export 2560×1440 PNG @2x)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setConfig(DEFAULT_STUDIO_CONFIG)}
            >
              <RotateCcw data-icon="inline-start" />
              รีเซ็ตข้อความ
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={exportingId !== null}
              onClick={exportAllSlides}
            >
              <Layers data-icon="inline-start" />
              ดาวน์โหลดครบทั้ง 4 รูป
            </Button>
            <Button
              size="sm"
              disabled={exportingId !== null}
              onClick={() => exportSlidePng(activeSlide)}
            >
              <Download data-icon="inline-start" />
              {exportingId === activeSlide
                ? "กำลังสร้างไฟล์ PNG..."
                : "ดาวน์โหลดรูปนี้ (PNG)"}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 py-6">
        <Tabs defaultValue="studio" className="gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TabsList>
              <TabsTrigger value="studio">
                <ImageIcon className="size-3.5" />
                Fastwork 16:9 Slides (4 รูป)
              </TabsTrigger>
              <TabsTrigger value="live-demos">
                <Monitor className="size-3.5" />
                ทดลองกด Live Demo เต็มจอ
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline">Fastwork Spec: 1280×720 / 16:9</Badge>
              <Badge variant="secondary">Export: 2560×1440 PNG (&lt; 2MB)</Badge>
            </div>
          </div>

          {/* TAB 1: Fastwork 16:9 Slide Studio */}
          <TabsContent value="studio" className="grid grid-cols-1 gap-6 xl:grid-cols-12">
            {/* Left Sidebar Controls */}
            <div className="flex flex-col gap-4 xl:col-span-3">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">เลือกสไลด์สำหรับ Fastwork</CardTitle>
                  <CardDescription className="text-xs">
                    กดเลือกทีละรูปเพื่อตรวจความสวยหรือ Export เป็น PNG
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  {SLIDE_META.map((slide) => (
                    <Button
                      key={slide.id}
                      variant={activeSlide === slide.id ? "default" : "outline"}
                      className="h-auto w-full justify-start px-3 py-2 text-left"
                      onClick={() => setActiveSlide(slide.id)}
                    >
                      <div className="flex flex-col items-start gap-0.5">
                        <span className="text-xs font-semibold">{slide.label}</span>
                        <span className="text-[11px] opacity-80">{slide.desc}</span>
                      </div>
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="size-4 text-primary" />
                    <CardTitle className="text-sm">ปรับแต่งข้อความบนปก</CardTitle>
                  </div>
                  <CardDescription className="text-xs">
                    แก้แล้วเห็นผลทันทีบนสไลด์ 16:9
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <FieldGroup className="gap-3">
                    <Field>
                      <FieldLabel htmlFor="seller-name">ชื่อแบรนด์ / ชื่อฟรีแลนซ์</FieldLabel>
                      <Input
                        id="seller-name"
                        value={config.sellerName}
                        onChange={(e) =>
                          setConfig((prev) => ({ ...prev, sellerName: e.target.value }))
                        }
                      />
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="starting-price">ป้ายราคาเริ่มต้น</FieldLabel>
                      <Input
                        id="starting-price"
                        value={config.startingPrice}
                        onChange={(e) =>
                          setConfig((prev) => ({ ...prev, startingPrice: e.target.value }))
                        }
                      />
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="headline">พาดหัวปกหลัก</FieldLabel>
                      <Input
                        id="headline"
                        value={config.headline}
                        onChange={(e) =>
                          setConfig((prev) => ({ ...prev, headline: e.target.value }))
                        }
                      />
                    </Field>

                    <Field>
                      <FieldLabel>ธีมสไลด์ปกหลัก (Slide 1)</FieldLabel>
                      <ToggleGroup
                        value={[config.coverTheme]}
                        onValueChange={(val) => {
                          const next = val[0];
                          if (next === "dark" || next === "light") {
                            setConfig((prev) => ({ ...prev, coverTheme: next }));
                          }
                        }}
                        variant="outline"
                        size="sm"
                      >
                        <ToggleGroupItem value="dark">
                          <Moon className="size-3.5" />
                          Dark Pro
                        </ToggleGroupItem>
                        <ToggleGroupItem value="light">
                          <Sun className="size-3.5" />
                          Light Clean
                        </ToggleGroupItem>
                      </ToggleGroup>
                    </Field>
                  </FieldGroup>
                </CardContent>
              </Card>
            </div>

            {/* Right Main 16:9 Preview Stage */}
            <div ref={stageRef} className="flex flex-col gap-4 xl:col-span-9">
              <Card className="overflow-hidden">
                <CardHeader className="flex-row items-center justify-between border-b border-border py-3">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm">
                      {SLIDE_META.find((s) => s.id === activeSlide)?.label}
                    </CardTitle>
                    <Badge variant="outline" className="font-mono text-[11px]">
                      1280 × 720 px ({Math.round(scale * 100)}% zoom)
                    </Badge>
                  </div>
                  <Button
                    size="sm"
                    disabled={exportingId !== null}
                    onClick={() => exportSlidePng(activeSlide)}
                  >
                    <Download data-icon="inline-start" />
                    Export PNG รูปนี้
                  </Button>
                </CardHeader>
                <CardContent className="flex items-center justify-center bg-muted/40 p-4">
                  <div
                    style={{
                      width: 1280 * scale,
                      height: 720 * scale,
                    }}
                    className="relative overflow-hidden rounded-lg border border-border shadow-2xl"
                  >
                    <div
                      style={{
                        width: 1280,
                        height: 720,
                        transform: `scale(${scale})`,
                        transformOrigin: "top left",
                      }}
                    >
                      {renderSlideById(activeSlide)}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Offscreen 1:1 exact 1280x720 render nodes for lossless PNG export */}
              <div
                aria-hidden
                className="pointer-events-none fixed -left-[9999px] top-0 flex flex-col gap-4"
              >
                {SLIDE_META.map((slide) => (
                  <div
                    key={slide.id}
                    ref={(el) => {
                      slideRefs.current[slide.id] = el;
                    }}
                  >
                    {renderSlideById(slide.id)}
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* TAB 2: Full-Size Live Interactive Demos */}
          <TabsContent value="live-demos" className="flex flex-col gap-8">
            <section className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <h2 className="text-lg font-bold">
                    Demo #1: StockFlow — ระบบจัดการสต็อกและยอดขายแทน Excel
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    ลองพิมพ์ค้นหา SKU, กรองหมวดหมู่ หรือกดปุ่ม Export CSV เพื่อดาวน์โหลดไฟล์จริงได้เลย
                  </p>
                </div>
                <Badge variant="secondary">Interactive Demo</Badge>
              </div>
              <div className="min-h-[520px]">
                <StockFlowDemo />
              </div>
            </section>

            <Separator />

            <section className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <h2 className="text-lg font-bold">
                    Demo #2: Nara Aesthetic Studio — ระบบจองคิวออนไลน์ & CRM ลูกค้า
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    ลองเลือกเวลาว่างบนหน้าจอมือถือฝั่งขวา แล้วกดยืนยันการจองเพื่อเพิ่มคิวเข้าตารางจริง
                  </p>
                </div>
                <Badge variant="secondary">Interactive Demo</Badge>
              </div>
              <div className="min-h-[440px]">
                <NaraBookingDemo />
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
