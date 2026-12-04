import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Plus,
  Sparkles,
  UserCheck,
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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface Appointment {
  id: string;
  customer: string;
  phone: string;
  initials: string;
  service: string;
  doctor: string;
  date: string;
  time: string;
  price: number;
  status: "ยืนยันแล้ว" | "รอยืนยัน" | "เสร็จสิ้น";
}

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "NR-2041",
    customer: "คุณปณิดา วงศ์สุวรรณ",
    phone: "089-412-8821",
    initials: "ปว",
    service: "Facial Glow Treatment",
    doctor: "พญ.ณัฐชา",
    date: "วันนี้",
    time: "10:30",
    price: 2400,
    status: "ยืนยันแล้ว",
  },
  {
    id: "NR-2042",
    customer: "คุณธนกฤต ศรีสวัสดิ์",
    phone: "081-994-2031",
    initials: "ธศ",
    service: "ปรึกษาโปรแกรมดูแลผิว",
    doctor: "พญ.ณัฐชา",
    date: "วันนี้",
    time: "11:30",
    price: 900,
    status: "รอยืนยัน",
  },
  {
    id: "NR-2043",
    customer: "คุณศิริพร รัตนกุล",
    phone: "092-510-7712",
    initials: "ศร",
    service: "Deep Hydration Spa",
    doctor: "คุณเมธาวี",
    date: "วันนี้",
    time: "14:00",
    price: 1850,
    status: "ยืนยันแล้ว",
  },
  {
    id: "NR-2044",
    customer: "คุณกฤตภาส เจริญสุข",
    phone: "086-702-4490",
    initials: "กจ",
    service: "Laser Rejuvenation",
    doctor: "นพ.ภาคิน",
    date: "วันนี้",
    time: "16:00",
    price: 3900,
    status: "เสร็จสิ้น",
  },
];

const SERVICES = [
  { name: "Facial Glow Treatment", price: 2400, duration: "60 นาที" },
  { name: "Deep Hydration Spa", price: 1850, duration: "45 นาที" },
  { name: "Laser Rejuvenation", price: 3900, duration: "45 นาที" },
];

const SLOTS = ["10:00", "11:30", "13:30", "15:00", "16:30", "18:00"];

export function NaraClinicApp() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [filterStatus, setFilterStatus] = useState<string>("ทั้งหมด");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);
  const [selectedSlot, setSelectedSlot] = useState("13:30");

  const visibleAppointments = appointments.filter(
    (a) => filterStatus === "ทั้งหมด" || a.status === filterStatus
  );

  const confirmAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "ยืนยันแล้ว" } : a))
    );
  };

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = customerName.trim() || "คุณลูกค้าใหม่";
    const serviceObj =
      SERVICES.find((s) => s.name === selectedService) ?? SERVICES[0];
    const next: Appointment = {
      id: `NR-${2045 + appointments.length}`,
      customer: cleanName,
      phone: phone.trim() || "08x-xxx-xxxx",
      initials: cleanName.slice(0, 2),
      service: serviceObj.name,
      doctor: "พญ.ณัฐชา",
      date: "วันนี้",
      time: selectedSlot,
      price: serviceObj.price,
      status: "ยืนยันแล้ว",
    };
    setAppointments([next, ...appointments]);
    setCustomerName("");
    setPhone("");
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Sparkles className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-base font-bold tracking-tight">
                Nara Aesthetic Studio
              </span>
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <MapPin className="size-3" />
                สาขาทองหล่อ • ระบบจองคิวและดูแลสมาชิก
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="hidden sm:inline-flex">
              LINE OA Notification เชื่อมต่อแล้ว
            </Badge>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-1.5">
              <Avatar className="size-6">
                <AvatarFallback className="text-[10px] font-bold">ณช</AvatarFallback>
              </Avatar>
              <span className="text-xs font-medium">พญ.ณัฐชา (Staff)</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto flex max-w-[1360px] flex-col gap-6 p-6">
        {/* Top Summary Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>ตารางนัดหมายวันนี้</CardDescription>
              <CardTitle className="font-mono text-2xl font-bold tabular-nums">
                {appointments.length} คิว
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar className="size-3.5 text-primary" />
              <span>ห้องทรีตเมนต์ว่างอีก 4 ช่วงเวลา</span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>สมาชิกในระบบ CRM</CardDescription>
              <CardTitle className="font-mono text-2xl font-bold tabular-nums">
                1,284 คน
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Users className="size-3.5 text-primary" />
              <span>สมาชิกใหม่เดือนนี้ +64 คน</span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>ประมาณการรายได้วันนี้</CardDescription>
              <CardTitle className="font-mono text-2xl font-bold tabular-nums">
                ฿
                {appointments
                  .reduce((sum, a) => sum + a.price, 0)
                  .toLocaleString()}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-1.5 text-xs text-primary">
              <UserCheck className="size-3.5" />
              <span>ยืนยันคิวแล้ว 100% ตรงเวลา</span>
            </CardContent>
          </Card>
        </div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Schedule List */}
          <Card className="lg:col-span-8">
            <CardHeader className="flex-row flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col gap-1">
                <CardTitle>ตารางนัดหมายลูกค้าวันนี้</CardTitle>
                <CardDescription>
                  จัดการสถานะคิวและดูประวัติการเข้ารับบริการของสมาชิก
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["ทั้งหมด", "ยืนยันแล้ว", "รอยืนยัน", "เสร็จสิ้น"].map((st) => (
                  <Button
                    key={st}
                    size="xs"
                    variant={filterStatus === st ? "default" : "outline"}
                    onClick={() => setFilterStatus(st)}
                  >
                    {st}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {visibleAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-muted/20 p-4"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Avatar className="size-10">
                      <AvatarFallback className="text-xs font-bold">
                        {apt.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold">
                          {apt.customer}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {apt.id}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {apt.service} • ผู้ดูแล: {apt.doctor}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                        <Phone className="size-3" />
                        {apt.phone}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end gap-0.5">
                      <span className="flex items-center gap-1 font-mono text-sm font-semibold">
                        <Clock className="size-3.5 text-primary" />
                        {apt.time} น.
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        ฿{apt.price.toLocaleString()}
                      </span>
                    </div>

                    {apt.status === "รอยืนยัน" ? (
                      <Button
                        size="sm"
                        onClick={() => confirmAppointment(apt.id)}
                      >
                        <CheckCircle2 data-icon="inline-start" />
                        ยืนยันคิว
                      </Button>
                    ) : (
                      <Badge
                        variant={
                          apt.status === "ยืนยันแล้ว" ? "default" : "secondary"
                        }
                      >
                        {apt.status}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Booking Form */}
          <Card className="h-fit lg:col-span-4">
            <CardHeader>
              <CardTitle>เพิ่มการจองคิวใหม่</CardTitle>
              <CardDescription>
                บันทึกนัดหมายลูกค้าใหม่เข้าตารางทันที
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateBooking} className="flex flex-col gap-4">
                <FieldGroup className="gap-3.5">
                  <Field>
                    <FieldLabel htmlFor="cust-name">ชื่อลูกค้า</FieldLabel>
                    <Input
                      id="cust-name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="เช่น คุณกานดา สุขใจ"
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="cust-phone">เบอร์โทรศัพท์</FieldLabel>
                    <Input
                      id="cust-phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08x-xxx-xxxx"
                    />
                  </Field>

                  <Field>
                    <FieldLabel>เลือกบริการ</FieldLabel>
                    <div className="flex flex-col gap-2">
                      {SERVICES.map((svc) => (
                        <Button
                          key={svc.name}
                          type="button"
                          variant={
                            selectedService === svc.name ? "default" : "outline"
                          }
                          className="h-auto justify-between px-3 py-2 text-left"
                          onClick={() => setSelectedService(svc.name)}
                        >
                          <div className="flex flex-col items-start">
                            <span className="text-xs font-semibold">
                              {svc.name}
                            </span>
                            <span className="text-[10px] opacity-80">
                              {svc.duration}
                            </span>
                          </div>
                          <span className="font-mono text-xs font-bold">
                            ฿{svc.price.toLocaleString()}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </Field>

                  <Separator />

                  <Field>
                    <FieldLabel>เลือกเวลาว่างวันนี้</FieldLabel>
                    <ToggleGroup
                      value={[selectedSlot]}
                      onValueChange={(val) => {
                        if (val[0]) setSelectedSlot(val[0]);
                      }}
                      variant="outline"
                      size="sm"
                      className="flex-wrap"
                    >
                      {SLOTS.map((slot) => (
                        <ToggleGroupItem
                          key={slot}
                          value={slot}
                          className="font-mono"
                        >
                          {slot}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </Field>
                </FieldGroup>

                <Button type="submit" className="w-full">
                  <Plus data-icon="inline-start" />
                  บันทึกนัดหมายเวลา {selectedSlot} น.
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
