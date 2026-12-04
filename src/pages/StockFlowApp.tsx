import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Check,
  Download,
  FileSpreadsheet,
  LayoutDashboard,
  MapPin,
  Minus,
  Package,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "cn";

interface Movement {
  time: string;
  type: "in" | "out";
  qty: number;
  note: string;
}

interface ProductItem {
  sku: string;
  name: string;
  category: "วัตถุดิบ" | "อุปกรณ์" | "บรรจุภัณฑ์";
  stock: number;
  minStock: number;
  maxStock: number;
  price: number;
  cost: number;
  shelf: string;
  batch: string;
  supplier: string;
  updatedAt: string;
  movements: Movement[];
}

const INITIAL_PRODUCTS: ProductItem[] = [
  {
    sku: "SF-1042",
    name: "เมล็ดกาแฟคั่วกลาง ดอยช้าง 500g",
    category: "วัตถุดิบ",
    stock: 84,
    minStock: 25,
    maxStock: 120,
    price: 420,
    cost: 265,
    shelf: "A-02-01",
    batch: "LOT-2611-A",
    supplier: "ดอยช้าง คอฟฟี่ โรสเตอร์",
    updatedAt: "วันนี้ 09:42",
    movements: [
      { time: "09:42", type: "out", qty: 12, note: "ส่งสาขาสยาม" },
      { time: "เมื่อวาน", type: "in", qty: 40, note: "รับเข้าจากโรงคั่ว" },
    ],
  },
  {
    sku: "SF-1048",
    name: "แก้วเซรามิกทรงมัค Matte 12oz",
    category: "อุปกรณ์",
    stock: 9,
    minStock: 20,
    maxStock: 80,
    price: 290,
    cost: 145,
    shelf: "B-04-03",
    batch: "LOT-2610-C",
    supplier: "ลำปาง เซรามิก เวิร์กส์",
    updatedAt: "วันนี้ 09:15",
    movements: [
      { time: "09:15", type: "out", qty: 6, note: "ออเดอร์ #PO-882" },
      { time: "2 วันก่อน", type: "out", qty: 10, note: "ส่งสาขาอารีย์" },
    ],
  },
  {
    sku: "SF-1053",
    name: "ไซรัปวานิลลาออร์แกนิก 750ml",
    category: "วัตถุดิบ",
    stock: 42,
    minStock: 15,
    maxStock: 60,
    price: 350,
    cost: 210,
    shelf: "A-03-04",
    batch: "LOT-2611-B",
    supplier: "สยาม บอตานิคอล ซัพพลาย",
    updatedAt: "เมื่อวาน 18:20",
    movements: [
      { time: "เมื่อวาน", type: "in", qty: 24, note: "รับเข้าคลังหลัก" },
      { time: "3 วันก่อน", type: "out", qty: 8, note: "เบิกหน้าร้าน" },
    ],
  },
  {
    sku: "SF-1061",
    name: "เครื่องชั่งดริปดิจิทัล 0.1g",
    category: "อุปกรณ์",
    stock: 3,
    minStock: 10,
    maxStock: 30,
    price: 1290,
    cost: 780,
    shelf: "C-01-02",
    batch: "LOT-2609-E",
    supplier: "บาริสต้า ทูลส์ ไทยแลนด์",
    updatedAt: "เมื่อวาน 16:05",
    movements: [
      { time: "เมื่อวาน", type: "out", qty: 2, note: "ลูกค้าส่งด่วน Grab" },
      { time: "4 วันก่อน", type: "out", qty: 3, note: "ออเดอร์ #PO-871" },
    ],
  },
  {
    sku: "SF-1069",
    name: "ผงมัทฉะพรีเมียม Uji 100g",
    category: "วัตถุดิบ",
    stock: 31,
    minStock: 12,
    maxStock: 50,
    price: 680,
    cost: 440,
    shelf: "A-01-05",
    batch: "LOT-2611-M",
    supplier: "เกียวโต ที อิมพอร์ต",
    updatedAt: "เมื่อวาน 14:10",
    movements: [
      { time: "เมื่อวาน", type: "out", qty: 5, note: "ส่งสาขาทองหล่อ" },
      { time: "5 วันก่อน", type: "in", qty: 20, note: "นำเข้าล็อตใหม่" },
    ],
  },
  {
    sku: "SF-1074",
    name: "กล่องคราฟต์เบเกอรี่ 6 ชิ้น (แพ็ก 50)",
    category: "บรรจุภัณฑ์",
    stock: 11,
    minStock: 18,
    maxStock: 60,
    price: 240,
    cost: 130,
    shelf: "D-02-01",
    batch: "LOT-2610-P",
    supplier: "ไทยคราฟต์ แพ็กเกจจิ้ง",
    updatedAt: "2 วันก่อน",
    movements: [
      { time: "2 วันก่อน", type: "out", qty: 7, note: "เบิกแผนกจัดส่ง" },
    ],
  },
  {
    sku: "SF-1081",
    name: "นมโอ๊ตบาริสต้า 1 ลิตร (ลัง 12 กล่อง)",
    category: "วัตถุดิบ",
    stock: 56,
    minStock: 20,
    maxStock: 80,
    price: 1140,
    cost: 860,
    shelf: "A-04-01",
    batch: "LOT-2611-O",
    supplier: "นอร์ดิก แพลนต์ ฟู้ดส์",
    updatedAt: "วันนี้ 08:50",
    movements: [
      { time: "08:50", type: "in", qty: 30, note: "รับเข้าประจำสัปดาห์" },
    ],
  },
];

const SERIES_14D = [
  { day: "21 พ.ย.", revenue: 31200, target: 32000, orders: 24 },
  { day: "22 พ.ย.", revenue: 35800, target: 32000, orders: 29 },
  { day: "23 พ.ย.", revenue: 29400, target: 32000, orders: 22 },
  { day: "24 พ.ย.", revenue: 38900, target: 34000, orders: 31 },
  { day: "25 พ.ย.", revenue: 41200, target: 34000, orders: 34 },
  { day: "26 พ.ย.", revenue: 36500, target: 34000, orders: 28 },
  { day: "27 พ.ย.", revenue: 44800, target: 36000, orders: 38 },
  { day: "28 พ.ย.", revenue: 42100, target: 36000, orders: 35 },
  { day: "29 พ.ย.", revenue: 47600, target: 38000, orders: 41 },
  { day: "30 พ.ย.", revenue: 45900, target: 38000, orders: 39 },
  { day: "1 ธ.ค.", revenue: 51400, target: 40000, orders: 44 },
  { day: "2 ธ.ค.", revenue: 49200, target: 40000, orders: 42 },
  { day: "3 ธ.ค.", revenue: 54800, target: 42000, orders: 47 },
  { day: "4 ธ.ค.", revenue: 58300, target: 42000, orders: 51 },
];

export function StockFlowApp() {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [selectedSku, setSelectedSku] = useState<string>(INITIAL_PRODUCTS[1].sku);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("ทั้งหมด");
  const [range, setRange] = useState<"7d" | "14d">("14d");
  const [hoveredIdx, setHoveredIdx] = useState<number>(SERIES_14D.length - 1);
  const [poOrdered, setPoOrdered] = useState<Record<string, boolean>>({});
  const [exported, setExported] = useState(false);

  const chartData = range === "7d" ? SERIES_14D.slice(-7) : SERIES_14D;
  const activePoint = chartData[Math.min(hoveredIdx, chartData.length - 1)];

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = category === "ทั้งหมด" || p.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.shelf.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [products, query, category]);

  const selectedProduct =
    products.find((p) => p.sku === selectedSku) ?? products[0];

  const lowStockCount = products.filter((p) => p.stock < p.minStock).length;
  const totalValue = products.reduce((sum, p) => sum + p.stock * p.price, 0);
  const totalUnits = products.reduce((sum, p) => sum + p.stock, 0);

  const adjustStock = (sku: string, delta: number) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.sku !== sku) return item;
        const nextStock = Math.max(0, item.stock + delta);
        const movement: Movement = {
          time: "เมื่อสักครู่",
          type: delta >= 0 ? "in" : "out",
          qty: Math.abs(delta),
          note: delta >= 0 ? "ปรับรับเข้าคลัง" : "ปรับเบิกจ่าย",
        };
        return {
          ...item,
          stock: nextStock,
          updatedAt: "เมื่อสักครู่",
          movements: [movement, ...item.movements].slice(0, 4),
        };
      })
    );
  };

  const handleExportCsv = () => {
    const header = ["SKU", "ชื่อสินค้า", "หมวดหมู่", "ชั้นวาง", "คงเหลือ", "ราคา"];
    const rows = filtered.map((i) => [
      i.sku,
      `"${i.name}"`,
      i.category,
      i.shelf,
      String(i.stock),
      String(i.price),
    ]);
    const csv =
      "\uFEFF" + [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "stockflow-inventory.csv";
    link.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  // Build SVG polyline & area paths
  const svgW = 680;
  const svgH = 188;
  const padX = 16;
  const padY = 16;
  const maxVal = 65000;
  const minVal = 20000;
  const getX = (i: number) =>
    padX + (i / Math.max(1, chartData.length - 1)) * (svgW - padX * 2);
  const getY = (v: number) =>
    svgH - padY - ((v - minVal) / (maxVal - minVal)) * (svgH - padY * 2);

  const revenuePoints = chartData
    .map((d, i) => `${getX(i).toFixed(1)},${getY(d.revenue).toFixed(1)}`)
    .join(" ");
  const targetPoints = chartData
    .map((d, i) => `${getX(i).toFixed(1)},${getY(d.target).toFixed(1)}`)
    .join(" ");
  const areaPath = `M ${getX(0).toFixed(1)},${svgH - padY} L ${revenuePoints
    .split(" ")
    .join(" L ")} L ${getX(chartData.length - 1).toFixed(1)},${svgH - padY} Z`;

  return (
    <div className="theme-stockflow flex min-h-screen w-full bg-background text-foreground">
      {/* Sidebar — tight 4px spacing scale, aligned icon column */}
      <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-border bg-card p-4 lg:flex">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5 px-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Boxes className="size-4" strokeWidth={1.75} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight">
                StockFlow
              </span>
              <span className="text-xs text-muted-foreground">
                คลังสินค้าหลัก กทม.
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <nav aria-label="เมนูหลัก" className="flex flex-col gap-1">
              <span className="px-2 pb-1 text-xs font-medium text-muted-foreground">
                ปฏิบัติการคลัง
              </span>
              <button
                type="button"
                className="flex h-9 items-center gap-2.5 rounded-lg bg-secondary px-2.5 text-sm font-medium text-foreground transition-colors"
              >
                <LayoutDashboard className="size-4 text-primary" strokeWidth={1.6} />
                <span>ภาพรวมคลังสินค้า</span>
              </button>
              <button
                type="button"
                className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              >
                <ShoppingCart className="size-4" strokeWidth={1.6} />
                <span>คำสั่งซื้อรอจัดส่ง</span>
                <span className="ml-auto font-mono text-xs tabular-nums text-muted-foreground">
                  18
                </span>
              </button>
              <button
                type="button"
                className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              >
                <Package className="size-4" strokeWidth={1.6} />
                <span>รับเข้า-เบิกจ่าย</span>
              </button>
              <button
                type="button"
                className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              >
                <FileSpreadsheet className="size-4" strokeWidth={1.6} />
                <span>นำเข้าข้อมูล CSV</span>
              </button>
              <button
                type="button"
                className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              >
                <BarChart3 className="size-4" strokeWidth={1.6} />
                <span>รายงานต้นทุน-กำไร</span>
              </button>
            </nav>

            <nav aria-label="การตั้งค่า" className="flex flex-col gap-1">
              <span className="px-2 pb-1 text-xs font-medium text-muted-foreground">
                ระบบและทีมงาน
              </span>
              <button
                type="button"
                className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              >
                <Users className="size-4" strokeWidth={1.6} />
                <span>คู่ค้าและซัพพลายเออร์</span>
              </button>
              <button
                type="button"
                className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              >
                <ShieldCheck className="size-4" strokeWidth={1.6} />
                <span>สิทธิ์ผู้ใช้งาน</span>
              </button>
              <button
                type="button"
                className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              >
                <Settings className="size-4" strokeWidth={1.6} />
                <span>ตั้งค่าคลัง</span>
              </button>
            </nav>
          </div>
        </div>

        <div className="flex items-center gap-2.5 border-t border-border pt-4">
          <Avatar className="size-8">
            <AvatarFallback className="text-xs font-medium">ธน</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-xs font-medium">ธนพล วัฒนากูล</span>
            <span className="truncate text-xs text-muted-foreground">
              ผู้จัดการคลัง
            </span>
          </div>
        </div>
      </aside>

      {/* Workspace Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/95 px-6 backdrop-blur">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-semibold tracking-tight">
              คลังสินค้าและยอดเบิกจ่าย
            </h1>
            <span className="text-sm text-muted-foreground">ธันวาคม 2026</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden w-64 md:block">
              <Search
                className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground"
                strokeWidth={1.6}
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหา SKU, สินค้า, ชั้นวาง"
                aria-label="ค้นหาสินค้า"
                className="h-9 pl-9 pr-12 text-sm"
              />
              <kbd className="pointer-events-none absolute top-2 right-2.5 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ⌘K
              </kbd>
            </div>
            <Button variant="outline" size="sm" onClick={handleExportCsv}>
              <Download data-icon="inline-start" />
              {exported ? "ส่งออกแล้ว" : "ส่งออก CSV"}
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 p-6">
          {/* Unified Stat Strip (no identical boxed card slop) */}
          <section
            aria-label="ตัวเลขสำคัญ"
            className="grid grid-cols-2 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card sm:grid-cols-4 sm:divide-x sm:divide-y-0"
          >
            <div className="flex flex-col gap-1 p-5">
              <span className="text-xs text-muted-foreground">ยอดขาย 14 วันล่าสุด</span>
              <span className="font-mono text-2xl font-semibold tabular-nums">
                ฿607,100
              </span>
              <span className="text-xs font-medium text-primary">
                +14.2% เทียบ 14 วันก่อน
              </span>
            </div>
            <div className="flex flex-col gap-1 p-5">
              <span className="text-xs text-muted-foreground">มูลค่าสต็อกคงเหลือ</span>
              <span className="font-mono text-2xl font-semibold tabular-nums">
                ฿{totalValue.toLocaleString()}
              </span>
              <span className="text-xs text-muted-foreground">
                {totalUnits.toLocaleString()} หน่วย จาก {products.length} รายการ
              </span>
            </div>
            <div className="flex flex-col gap-1 p-5">
              <span className="text-xs text-muted-foreground">อัตราจัดส่งตรงเวลา</span>
              <span className="font-mono text-2xl font-semibold tabular-nums">
                98.4%
              </span>
              <span className="text-xs text-muted-foreground">
                492 จาก 500 ออเดอร์
              </span>
            </div>
            <div className="flex flex-col gap-1 p-5">
              <span className="text-xs text-muted-foreground">รายการต่ำกว่าจุดสั่งซื้อ</span>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-semibold tabular-nums">
                  {lowStockCount} รายการ
                </span>
                <span className="size-2 rounded-full bg-destructive" />
              </div>
              <span className="text-xs text-muted-foreground">
                คลิกแถวด้านล่างเพื่อออก PO
              </span>
            </div>
          </section>

          {/* THE MOMENT: Interactive 14-Day SVG Revenue Chart */}
          <section className="rounded-xl border border-border bg-card p-6">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">
                  แนวโน้มยอดขายรายวันเทียบเป้าหมาย
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-2xl font-semibold tabular-nums">
                    ฿{activePoint.revenue.toLocaleString()}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {activePoint.day} • {activePoint.orders} ออเดอร์
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="hidden items-center gap-4 text-xs text-muted-foreground sm:flex">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-primary" />
                    ยอดขายจริง
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-0.5 w-3 border-t border-dashed border-muted-foreground" />
                    เป้าหมายรายวัน
                  </span>
                </div>
                <div className="flex rounded-lg border border-border bg-muted/50 p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setRange("7d");
                      setHoveredIdx(6);
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                      range === "7d"
                        ? "bg-background text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    7 วัน
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRange("14d");
                      setHoveredIdx(13);
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                      range === "14d"
                        ? "bg-background text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    14 วัน
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH + 22}`}
                className="h-52 w-full min-w-[540px]"
                role="img"
                aria-label="กราฟยอดขายรายวัน"
              >
                <defs>
                  <linearGradient id="sfAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines */}
                {[30000, 45000, 60000].map((v) => (
                  <g key={v}>
                    <line
                      x1={padX}
                      y1={getY(v)}
                      x2={svgW - padX}
                      y2={getY(v)}
                      stroke="var(--border)"
                      strokeWidth="1"
                    />
                    <text
                      x={padX}
                      y={getY(v) - 5}
                      fill="var(--muted-foreground)"
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                    >
                      ฿{(v / 1000).toFixed(0)}k
                    </text>
                  </g>
                ))}

                {/* Area Fill */}
                <path d={areaPath} fill="url(#sfAreaGrad)" />

                {/* Target Dashed Line */}
                <polyline
                  fill="none"
                  stroke="var(--muted-foreground)"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                  opacity="0.55"
                  points={targetPoints}
                />

                {/* Main Revenue Line */}
                <polyline
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2.25"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  points={revenuePoints}
                />

                {/* Interactive Data Points & X-axis labels */}
                {chartData.map((d, i) => {
                  const cx = getX(i);
                  const cy = getY(d.revenue);
                  const isActive = i === Math.min(hoveredIdx, chartData.length - 1);
                  const showLabel =
                    range === "7d" || i === 0 || i === chartData.length - 1 || i % 3 === 0;
                  return (
                    <g
                      key={d.day}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(i)}
                      onClick={() => setHoveredIdx(i)}
                    >
                      {isActive && (
                        <line
                          x1={cx}
                          y1={padY}
                          x2={cx}
                          y2={svgH - padY}
                          stroke="var(--primary)"
                          strokeWidth="1"
                          strokeDasharray="2 3"
                          opacity="0.45"
                        />
                      )}
                      <circle cx={cx} cy={cy} r="12" fill="transparent" />
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isActive ? 4.5 : 2.5}
                        fill={isActive ? "var(--primary)" : "var(--card)"}
                        stroke="var(--primary)"
                        strokeWidth="2"
                      />
                      {showLabel && (
                        <text
                          x={cx}
                          y={svgH + 10}
                          textAnchor="middle"
                          fill={isActive ? "var(--foreground)" : "var(--muted-foreground)"}
                          fontSize="10"
                          fontFamily="var(--font-mono)"
                        >
                          {d.day}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>

          {/* Master-Detail Split: Inventory Table (8) + Live SKU Inspector (4) */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
            {/* Inventory Table */}
            <section className="flex flex-col overflow-hidden rounded-xl border border-border bg-card xl:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold">รายการสินค้าในคลัง</h2>
                  <span className="font-mono text-xs text-muted-foreground">
                    {filtered.length} รายการ
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {["ทั้งหมด", "วัตถุดิบ", "อุปกรณ์", "บรรจุภัณฑ์"].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={cn(
                        "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors",
                        category === cat
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="pl-5 text-xs">รหัสสินค้า</TableHead>
                      <TableHead className="text-xs">ชื่อสินค้า</TableHead>
                      <TableHead className="text-xs">ชั้นวาง</TableHead>
                      <TableHead className="text-right text-xs">ราคาขาย</TableHead>
                      <TableHead className="text-right text-xs">คงเหลือ</TableHead>
                      <TableHead className="pr-5 text-right text-xs">สถานะ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((item) => {
                      const isLow = item.stock < item.minStock;
                      const isSelected = item.sku === selectedProduct.sku;
                      return (
                        <TableRow
                          key={item.sku}
                          onClick={() => setSelectedSku(item.sku)}
                          className={cn(
                            "cursor-pointer transition-colors",
                            isSelected && "bg-primary/8 hover:bg-primary/10"
                          )}
                        >
                          <TableCell className="pl-5 font-mono text-xs text-muted-foreground">
                            {item.sku}
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="text-sm font-medium">{item.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {item.category} • อัปเดต {item.updatedAt}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            {item.shelf}
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm tabular-nums">
                            ฿{item.price.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm font-medium tabular-nums">
                            {item.stock}
                          </TableCell>
                          <TableCell className="pr-5 text-right">
                            <span className="inline-flex items-center gap-1.5 text-xs">
                              <span
                                className={cn(
                                  "size-2 rounded-full",
                                  isLow ? "bg-destructive" : "bg-primary"
                                )}
                              />
                              <span
                                className={
                                  isLow
                                    ? "font-medium text-destructive"
                                    : "text-muted-foreground"
                                }
                              >
                                {isLow ? "ต่ำกว่าเกณฑ์" : "ปกติ"}
                              </span>
                            </span>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </section>

            {/* SKU Inspector Panel */}
            <aside className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card p-5 xl:col-span-4">
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-xs text-muted-foreground">
                      {selectedProduct.sku} • {selectedProduct.batch}
                    </span>
                    <h3 className="text-base font-semibold leading-snug">
                      {selectedProduct.name}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 rounded-lg bg-muted/50 p-3 text-xs">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-muted-foreground">ตำแหน่งจัดเก็บ</span>
                    <span className="flex items-center gap-1 font-mono font-medium">
                      <MapPin className="size-3.5 text-primary" />
                      {selectedProduct.shelf}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-muted-foreground">ต้นทุน / กำไรต่อหน่วย</span>
                    <span className="font-mono font-medium tabular-nums">
                      ฿{selectedProduct.cost} (+฿{selectedProduct.price - selectedProduct.cost})
                    </span>
                  </div>
                </div>

                {/* Stock Level Bar + Quick Adjust */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      ระดับสต็อก (จุดสั่งซื้อ {selectedProduct.minStock} หน่วย)
                    </span>
                    <span className="font-mono font-semibold tabular-nums">
                      {selectedProduct.stock} / {selectedProduct.maxStock}
                    </span>
                  </div>
                  <Progress
                    value={Math.min(
                      100,
                      Math.round((selectedProduct.stock / selectedProduct.maxStock) * 100)
                    )}
                  />
                  <div className="flex items-center gap-2 pt-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => adjustStock(selectedProduct.sku, -1)}
                    >
                      <Minus data-icon="inline-start" />
                      เบิกออก 1
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => adjustStock(selectedProduct.sku, 5)}
                    >
                      <Plus data-icon="inline-start" />
                      รับเข้า 5
                    </Button>
                  </div>
                </div>

                <Separator />

                {/* Supplier & Recent Ledger */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">ซัพพลายเออร์หลัก</span>
                    <span className="font-medium">{selectedProduct.supplier}</span>
                  </div>

                  <span className="pt-1 text-xs font-medium text-muted-foreground">
                    ความเคลื่อนไหวล่าสุด
                  </span>
                  <div className="flex flex-col gap-2">
                    {selectedProduct.movements.map((m, idx) => (
                      <div
                        key={`${m.time}-${idx}`}
                        className="flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2">
                          {m.type === "in" ? (
                            <ArrowDownLeft className="size-3.5 text-primary" />
                          ) : (
                            <ArrowUpRight className="size-3.5 text-muted-foreground" />
                          )}
                          <span>{m.note}</span>
                        </div>
                        <div className="flex items-center gap-2 font-mono tabular-nums">
                          <span
                            className={
                              m.type === "in"
                                ? "font-medium text-primary"
                                : "text-foreground"
                            }
                          >
                            {m.type === "in" ? `+${m.qty}` : `-${m.qty}`}
                          </span>
                          <span className="text-muted-foreground">{m.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Button
                className="w-full"
                onClick={() =>
                  setPoOrdered((prev) => ({ ...prev, [selectedProduct.sku]: true }))
                }
              >
                {poOrdered[selectedProduct.sku] ? (
                  <>
                    <Check data-icon="inline-start" />
                    ส่งใบสั่งซื้อไปยังซัพพลายเออร์แล้ว
                  </>
                ) : (
                  <>
                    <Truck data-icon="inline-start" />
                    ออกใบสั่งซื้อเติมสต็อก (PO)
                  </>
                )}
              </Button>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
