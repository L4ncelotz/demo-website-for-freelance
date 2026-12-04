import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Download,
  LayoutDashboard,
  Package,
  Search,
  ShieldCheck,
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
import { INITIAL_INVENTORY, type InventoryItem } from "@/data/portfolioData";

interface StockFlowDemoProps {
  compact?: boolean;
}

const MONTHLY_BARS = [
  { label: "พ.ค.", value: 54 },
  { label: "มิ.ย.", value: 68 },
  { label: "ก.ค.", value: 62 },
  { label: "ส.ค.", value: 79 },
  { label: "ก.ย.", value: 86 },
  { label: "ต.ค.", value: 96 },
];

export function StockFlowDemo({ compact = false }: StockFlowDemoProps) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("ทั้งหมด");
  const [exportedNote, setExportedNote] = useState(false);

  const filteredItems = useMemo(() => {
    return INITIAL_INVENTORY.filter((item) => {
      const matchesCategory =
        categoryFilter === "ทั้งหมด" || item.category === categoryFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, categoryFilter]);

  const handleExportCsv = () => {
    const header = ["SKU", "ชื่อสินค้า", "หมวดหมู่", "คงเหลือ", "ราคา", "สถานะ"];
    const rows = filteredItems.map((i) => [
      i.sku,
      `"${i.name}"`,
      i.category,
      String(i.stock),
      String(i.price),
      i.status,
    ]);
    const csv = "\uFEFF" + [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "stockflow-inventory.csv";
    link.click();
    URL.revokeObjectURL(url);
    setExportedNote(true);
    setTimeout(() => setExportedNote(false), 2000);
  };

  const getBadgeVariant = (status: InventoryItem["status"]) => {
    if (status === "พร้อมขาย") return "secondary" as const;
    if (status === "สต็อกต่ำ") return "outline" as const;
    return "destructive" as const;
  };

  const displayItems = compact ? filteredItems.slice(0, 4) : filteredItems;

  return (
    <div className="flex h-full w-full overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-sm">
      {/* Sidebar */}
      <aside className="hidden w-48 shrink-0 flex-col justify-between border-r border-border bg-muted/40 p-3 sm:flex">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 px-1">
            <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Package className="size-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold tracking-tight">StockFlow</span>
              <span className="text-[10px] text-muted-foreground">Admin Panel</span>
            </div>
          </div>

          <Separator />

          <nav className="flex flex-col gap-1">
            <div className="flex items-center gap-2 rounded-md bg-primary/10 px-2.5 py-1.5 text-xs font-medium text-primary">
              <LayoutDashboard className="size-3.5" />
              <span>ภาพรวมสต็อก</span>
            </div>
            <div className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground">
              <Package className="size-3.5" />
              <span>รายการสินค้า</span>
            </div>
            <div className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground">
              <Users className="size-3.5" />
              <span>รายชื่อลูกค้า</span>
            </div>
            <div className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="size-3.5" />
              <span>สิทธิ์ผู้ใช้งาน</span>
            </div>
          </nav>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-border bg-card p-2">
          <Avatar className="size-7">
            <AvatarFallback className="text-[10px] font-semibold">AD</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-[11px] font-medium">คุณต้น (Admin)</span>
            <span className="truncate text-[10px] text-muted-foreground">Full Access</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold tracking-tight">
                ระบบจัดการสต็อก & บันทึกยอดขาย
              </h3>
              <Badge variant="secondary">PostgreSQL Live</Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              แทนไฟล์ Excel ด้วยข้อมูลกลางแบบเรียลไทม์ พร้อมส่งออก CSV
            </p>
          </div>
          <Button size="sm" onClick={handleExportCsv}>
            <Download data-icon="inline-start" />
            {exportedNote ? "ดาวน์โหลด CSV แล้ว" : "Export CSV"}
          </Button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-3 gap-2.5">
          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription className="text-[11px]">ยอดขายเดือนนี้</CardDescription>
              <CardTitle className="font-mono text-base font-bold tabular-nums">
                ฿248,900
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center gap-1 text-[11px] font-medium text-primary">
                <TrendingUp className="size-3" />
                <span>+18.4% จากเดือนก่อน</span>
              </div>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription className="text-[11px]">สินค้าพร้อมขาย</CardDescription>
              <CardTitle className="font-mono text-base font-bold tabular-nums">
                169 ชิ้น
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <Progress value={78} className="gap-1.5" />
            </CardContent>
          </Card>

          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription className="text-[11px]">แจ้งเตือนสต็อกต่ำ</CardDescription>
              <CardTitle className="font-mono text-base font-bold tabular-nums">
                2 รายการ
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <AlertTriangle className="size-3 text-destructive" />
                <span>ควรสั่งเติมภายใน 3 วัน</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chart + Table */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-12">
          <Card size="sm" className="lg:col-span-4">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs">แนวโน้มยอดขาย 6 เดือน</CardTitle>
                <ArrowUpRight className="size-3.5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent className="flex h-32 items-end justify-between gap-2 pt-2">
              {MONTHLY_BARS.map((bar) => (
                <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="flex h-24 w-full items-end">
                    <div
                      className="w-full rounded-t-sm bg-primary/85 transition-all"
                      style={{ height: `${bar.value}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-muted-foreground">{bar.label}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card size="sm" className="flex min-w-0 flex-col lg:col-span-8">
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-xs">คลังสินค้าล่าสุด</CardTitle>
                {!compact && (
                  <div className="flex items-center gap-2">
                    <div className="relative w-44">
                      <Search className="pointer-events-none absolute top-2 left-2.5 size-3.5 text-muted-foreground" />
                      <Input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="ค้นหา SKU / ชื่อสินค้า"
                        className="h-7 pl-8 text-xs"
                      />
                    </div>
                    <Button
                      size="xs"
                      variant={categoryFilter === "ทั้งหมด" ? "default" : "outline"}
                      onClick={() =>
                        setCategoryFilter(categoryFilter === "ทั้งหมด" ? "วัตถุดิบ" : "ทั้งหมด")
                      }
                    >
                      {categoryFilter}
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="min-w-0 overflow-hidden pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="h-7 text-[11px]">SKU</TableHead>
                    <TableHead className="h-7 text-[11px]">สินค้า</TableHead>
                    <TableHead className="h-7 text-right text-[11px]">คงเหลือ</TableHead>
                    <TableHead className="h-7 text-right text-[11px]">ราคา</TableHead>
                    <TableHead className="h-7 text-right text-[11px]">สถานะ</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {displayItems.map((item) => (
                    <TableRow key={item.sku}>
                      <TableCell className="py-1.5 font-mono text-[11px] text-muted-foreground">
                        {item.sku}
                      </TableCell>
                      <TableCell className="max-w-44 truncate py-1.5 text-xs font-medium">
                        {item.name}
                      </TableCell>
                      <TableCell className="py-1.5 text-right font-mono text-xs tabular-nums">
                        {item.stock}
                      </TableCell>
                      <TableCell className="py-1.5 text-right font-mono text-xs tabular-nums">
                        ฿{item.price.toLocaleString()}
                      </TableCell>
                      <TableCell className="py-1.5 text-right">
                        <Badge variant={getBadgeVariant(item.status)}>{item.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
