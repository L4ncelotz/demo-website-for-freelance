import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Bell,
  Boxes,
  Download,
  FileSpreadsheet,
  LayoutDashboard,
  Minus,
  Package,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

interface ProductRow {
  sku: string;
  name: string;
  category: "วัตถุดิบ" | "อุปกรณ์" | "บรรจุภัณฑ์";
  stock: number;
  minStock: number;
  price: number;
  soldMonth: number;
  updatedAt: string;
}

const INITIAL_PRODUCTS: ProductRow[] = [
  {
    sku: "SF-1042",
    name: "เมล็ดกาแฟคั่วกลาง ดอยช้าง 500g",
    category: "วัตถุดิบ",
    stock: 84,
    minStock: 20,
    price: 420,
    soldMonth: 196,
    updatedAt: "วันนี้ 09:42",
  },
  {
    sku: "SF-1048",
    name: "แก้วเซรามิกทรงมัค Matte 12oz",
    category: "อุปกรณ์",
    stock: 9,
    minStock: 15,
    price: 290,
    soldMonth: 74,
    updatedAt: "วันนี้ 09:15",
  },
  {
    sku: "SF-1053",
    name: "ไซรัปวานิลลาออร์แกนิก 750ml",
    category: "วัตถุดิบ",
    stock: 42,
    minStock: 12,
    price: 350,
    soldMonth: 118,
    updatedAt: "เมื่อวาน 18:20",
  },
  {
    sku: "SF-1061",
    name: "เครื่องชั่งดริปดิจิทัล 0.1g",
    category: "อุปกรณ์",
    stock: 3,
    minStock: 10,
    price: 1290,
    soldMonth: 28,
    updatedAt: "เมื่อวาน 16:05",
  },
  {
    sku: "SF-1069",
    name: "ผงมัทฉะพรีเมียม Uji 100g",
    category: "วัตถุดิบ",
    stock: 31,
    minStock: 10,
    price: 680,
    soldMonth: 89,
    updatedAt: "เมื่อวาน 14:10",
  },
  {
    sku: "SF-1074",
    name: "กล่องคราฟต์ใส่เบเกอรี่ 6 ชิ้น (แพ็ก 50)",
    category: "บรรจุภัณฑ์",
    stock: 6,
    minStock: 15,
    price: 240,
    soldMonth: 142,
    updatedAt: "2 วันที่แล้ว",
  },
];

const MONTHLY_REVENUE = [
  { month: "พ.ค.", pct: 52, amount: "฿312K" },
  { month: "มิ.ย.", pct: 64, amount: "฿365K" },
  { month: "ก.ค.", pct: 59, amount: "฿342K" },
  { month: "ส.ค.", pct: 76, amount: "฿418K" },
  { month: "ก.ย.", pct: 84, amount: "฿449K" },
  { month: "ต.ค.", pct: 95, amount: "฿483K" },
];

export function StockFlowApp() {
  const [products, setProducts] = useState<ProductRow[]>(INITIAL_PRODUCTS);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("ทั้งหมด");
  const [exported, setExported] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = category === "ทั้งหมด" || p.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [products, query, category]);

  const lowStockCount = products.filter((p) => p.stock < p.minStock).length;
  const totalUnits = products.reduce((sum, p) => sum + p.stock, 0);

  const adjustStock = (sku: string, delta: number) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.sku === sku
          ? {
              ...item,
              stock: Math.max(0, item.stock + delta),
              updatedAt: "เมื่อสักครู่",
            }
          : item
      )
    );
  };

  const handleExportCsv = () => {
    const header = ["SKU", "ชื่อสินค้า", "หมวดหมู่", "คงเหลือ", "ราคา", "สถานะ"];
    const rows = filtered.map((i) => {
      const status =
        i.stock === 0
          ? "หมดสต็อก"
          : i.stock < i.minStock
            ? "สต็อกต่ำ"
            : "พร้อมขาย";
      return [
        i.sku,
        `"${i.name}"`,
        i.category,
        String(i.stock),
        String(i.price),
        status,
      ];
    });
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

  return (
    <div className="flex min-h-screen w-full bg-muted/30 text-foreground">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-border bg-card p-4 lg:flex">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2.5 px-1">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Boxes className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-sm font-bold tracking-tight">
                StockFlow
              </span>
              <span className="text-[11px] text-muted-foreground">
                Warehouse & Sales ERP
              </span>
            </div>
          </div>

          <Separator />

          <nav className="flex flex-col gap-1">
            <span className="px-2.5 pb-1 text-[11px] font-medium text-muted-foreground">
              เมนูหลัก
            </span>
            <Button variant="secondary" className="justify-start font-medium">
              <LayoutDashboard data-icon="inline-start" />
              ภาพรวมคลังสินค้า
            </Button>
            <Button variant="ghost" className="justify-start text-muted-foreground">
              <ShoppingCart data-icon="inline-start" />
              คำสั่งซื้อวันนี้
              <Badge variant="outline" className="ml-auto font-mono text-[10px]">
                18
              </Badge>
            </Button>
            <Button variant="ghost" className="justify-start text-muted-foreground">
              <Package data-icon="inline-start" />
              รายการสินค้าทั้งหมด
            </Button>
            <Button variant="ghost" className="justify-start text-muted-foreground">
              <FileSpreadsheet data-icon="inline-start" />
              นำเข้า / ส่งออก CSV
            </Button>
            <Button variant="ghost" className="justify-start text-muted-foreground">
              <BarChart3 data-icon="inline-start" />
              รายงานยอดขาย
            </Button>
          </nav>

          <Separator />

          <nav className="flex flex-col gap-1">
            <span className="px-2.5 pb-1 text-[11px] font-medium text-muted-foreground">
              ระบบจัดการ
            </span>
            <Button variant="ghost" className="justify-start text-muted-foreground">
              <Users data-icon="inline-start" />
              รายชื่อลูกค้า (CRM)
            </Button>
            <Button variant="ghost" className="justify-start text-muted-foreground">
              <ShieldCheck data-icon="inline-start" />
              สิทธิ์พนักงาน
            </Button>
            <Button variant="ghost" className="justify-start text-muted-foreground">
              <Settings data-icon="inline-start" />
              ตั้งค่าร้านค้า
            </Button>
          </nav>
        </div>

        <Card size="sm" className="bg-muted/40">
          <CardContent className="flex items-center gap-2.5 p-2.5">
            <Avatar className="size-8">
              <AvatarFallback className="text-xs font-semibold">ธน</AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-xs font-semibold">ธนพล วัฒนากูล</span>
              <span className="truncate text-[11px] text-muted-foreground">
                ผู้ดูแลระบบ • สาขาหลัก
              </span>
            </div>
          </CardContent>
        </Card>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/95 px-6 backdrop-blur">
          <div className="flex items-center gap-3">
            <h1 className="font-heading text-lg font-bold tracking-tight">
              ภาพรวมคลังสินค้าและยอดขาย
            </h1>
            <Badge variant="secondary" className="font-mono text-[11px]">
              สาขากรุงเทพฯ • อัปเดตอัตโนมัติ
            </Badge>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative hidden w-64 md:block">
              <Search className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหารหัส SKU หรือชื่อสินค้า..."
                className="pl-9"
              />
            </div>
            <Button variant="outline" size="icon" aria-label="การแจ้งเตือน">
              <Bell />
            </Button>
            <Button onClick={handleExportCsv}>
              <Download data-icon="inline-start" />
              {exported ? "ส่งออก CSV แล้ว" : "Export CSV"}
            </Button>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-6 p-6">
          {/* KPI Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>ยอดขายประจำเดือนนี้</CardDescription>
                <CardTitle className="font-mono text-2xl font-bold tabular-nums">
                  ฿482,950
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-1.5 text-xs font-medium text-primary">
                <TrendingUp className="size-3.5" />
                <span>+18.4% เทียบกับเดือนที่ผ่านมา</span>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>คำสั่งซื้อที่ดำเนินการแล้ว</CardDescription>
                <CardTitle className="font-mono text-2xl font-bold tabular-nums">
                  348 รายการ
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between text-xs text-muted-foreground">
                <span>จัดส่งแล้ว 330 รายการ</span>
                <Badge variant="secondary">94.8%</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>จำนวนสินค้าคงเหลือรวม</CardDescription>
                <CardTitle className="font-mono text-2xl font-bold tabular-nums">
                  {totalUnits.toLocaleString()} ชิ้น
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={82} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>แจ้งเตือนสต็อกต่ำกว่าเกณฑ์</CardDescription>
                <CardTitle className="font-mono text-2xl font-bold tabular-nums">
                  {lowStockCount} รายการ
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-1.5 text-xs text-destructive">
                <AlertTriangle className="size-3.5" />
                <span>ควรออกใบสั่งซื้อภายใน 3 วัน</span>
              </CardContent>
            </Card>
          </div>

          {/* Main Grid: Inventory Table + Analytics */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
            {/* Table Column */}
            <Card className="xl:col-span-8">
              <CardHeader className="flex-row flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <CardTitle>รายการสินค้าในคลัง</CardTitle>
                  <CardDescription>
                    ปรับจำนวนสต็อกได้ทันทีแบบเรียลไทม์ พร้อมบันทึกประวัติอัตโนมัติ
                  </CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {["ทั้งหมด", "วัตถุดิบ", "อุปกรณ์", "บรรจุภัณฑ์"].map((cat) => (
                    <Button
                      key={cat}
                      size="xs"
                      variant={category === cat ? "default" : "outline"}
                      onClick={() => setCategory(cat)}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>SKU</TableHead>
                      <TableHead>ชื่อสินค้า</TableHead>
                      <TableHead>หมวดหมู่</TableHead>
                      <TableHead className="text-right">ราคา</TableHead>
                      <TableHead className="text-center">คงเหลือ</TableHead>
                      <TableHead className="text-right">สถานะ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((item) => {
                      const isLow = item.stock < item.minStock;
                      return (
                        <TableRow key={item.sku}>
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            {item.sku}
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-medium">{item.name}</span>
                              <span className="text-[11px] text-muted-foreground">
                                อัปเดต {item.updatedAt}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{item.category}</Badge>
                          </TableCell>
                          <TableCell className="text-right font-mono tabular-nums">
                            ฿{item.price.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center justify-center gap-1.5">
                              <Button
                                size="icon-xs"
                                variant="outline"
                                aria-label="ลดสต็อก"
                                onClick={() => adjustStock(item.sku, -1)}
                              >
                                <Minus />
                              </Button>
                              <span className="w-8 text-center font-mono text-sm font-semibold tabular-nums">
                                {item.stock}
                              </span>
                              <Button
                                size="icon-xs"
                                variant="outline"
                                aria-label="เพิ่มสต็อก"
                                onClick={() => adjustStock(item.sku, 1)}
                              >
                                <Plus />
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <Badge variant={isLow ? "destructive" : "secondary"}>
                              {isLow ? "สต็อกต่ำ" : "พร้อมขาย"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Right Analytics Column */}
            <div className="flex flex-col gap-6 xl:col-span-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <CardTitle>สรุปยอดขาย 6 เดือนล่าสุด</CardTitle>
                      <CardDescription>เติบโตต่อเนื่องทุกไตรมาส</CardDescription>
                    </div>
                    <ArrowUpRight className="size-4 text-primary" />
                  </div>
                </CardHeader>
                <CardContent className="flex h-48 items-end justify-between gap-3 pt-2">
                  {MONTHLY_REVENUE.map((item) => (
                    <div
                      key={item.month}
                      className="flex flex-1 flex-col items-center gap-2"
                    >
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {item.amount}
                      </span>
                      <div className="flex h-32 w-full items-end">
                        <div
                          className="w-full rounded-t-md bg-primary/85 transition-all"
                          style={{ height: `${item.pct}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground">
                        {item.month}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>สัดส่วนคลังตามหมวดหมู่</CardTitle>
                  <CardDescription>พื้นที่จัดเก็บใช้งานไป 78% ของความจุ</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium">วัตถุดิบเครื่องดื่ม</span>
                      <span className="font-mono text-muted-foreground">62%</span>
                    </div>
                    <Progress value={62} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium">อุปกรณ์ชงและแก้ว</span>
                      <span className="font-mono text-muted-foreground">24%</span>
                    </div>
                    <Progress value={24} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium">บรรจุภัณฑ์</span>
                      <span className="font-mono text-muted-foreground">14%</span>
                    </div>
                    <Progress value={14} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
