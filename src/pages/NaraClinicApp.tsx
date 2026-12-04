import { useState } from "react";
import {
  Calendar,
  Check,
  Clock,
  FileText,
  MapPin,
  Phone,
  Plus,
  Search,
  UserCheck,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "cn";

interface ClinicAppointment {
  id: string;
  customer: string;
  initials: string;
  phone: string;
  memberTier: "สมาชิกประจำ" | "สมาชิกใหม่" | "คอร์ส 10 ครั้ง";
  visits: number;
  service: string;
  room: "room-1" | "room-2" | "room-3";
  doctor: string;
  startHour: number; // 10 to 16
  durationHrs: number; // 1 or 2
  timeLabel: string;
  price: number;
  status: "กำลังรับบริการ" | "ยืนยันแล้ว" | "รอยืนยัน" | "เสร็จสิ้น";
  note: string;
}

const ROOMS = [
  { id: "room-1" as const, name: "ห้องทรีตเมนต์ 1", doctor: "พญ.ณัฐชา วงศ์ดี" },
  { id: "room-2" as const, name: "ห้องเลเซอร์ 2", doctor: "นพ.ภาคิน อัครเดช" },
  { id: "room-3" as const, name: "ห้องสปาผิว 3", doctor: "คุณเมธาวี ศรีใส" },
];

const HOURS = [10, 11, 12, 13, 14, 15, 16, 17];

const INITIAL_APPOINTMENTS: ClinicAppointment[] = [
  {
    id: "NR-2041",
    customer: "คุณปณิดา วงศ์สุวรรณ",
    initials: "ปว",
    phone: "089-412-8821",
    memberTier: "คอร์ส 10 ครั้ง",
    visits: 7,
    service: "Facial Glow Treatment",
    room: "room-1",
    doctor: "พญ.ณัฐชา วงศ์ดี",
    startHour: 10,
    durationHrs: 1,
    timeLabel: "10:00 – 11:00",
    price: 2400,
    status: "เสร็จสิ้น",
    note: "ผิวแพ้ง่าย หลีกเลี่ยงกรด AHA ความเข้มข้นสูง",
  },
  {
    id: "NR-2042",
    customer: "คุณธนกฤต ศรีสวัสดิ์",
    initials: "ธศ",
    phone: "081-994-2031",
    memberTier: "สมาชิกใหม่",
    visits: 1,
    service: "ปรึกษาและประเมินสภาพผิว",
    room: "room-1",
    doctor: "พญ.ณัฐชา วงศ์ดี",
    startHour: 11,
    durationHrs: 1,
    timeLabel: "11:00 – 12:00",
    price: 900,
    status: "กำลังรับบริการ",
    note: "สนใจโปรแกรมลดรอยสิวและกระชับรูขุมขน",
  },
  {
    id: "NR-2043",
    customer: "คุณพิมพ์ชนก อรุณรุ่ง",
    initials: "พอ",
    phone: "094-228-1150",
    memberTier: "สมาชิกประจำ",
    visits: 12,
    service: "Pico Brightening Laser",
    room: "room-2",
    doctor: "นพ.ภาคิน อัครเดช",
    startHour: 11,
    durationHrs: 2,
    timeLabel: "11:00 – 13:00",
    price: 4500,
    status: "ยืนยันแล้ว",
    note: "แปะยาชาก่อนทำ 30 นาที • ครั้งที่ 4 ของคอร์ส",
  },
  {
    id: "NR-2044",
    customer: "คุณศิริพร รัตนกุล",
    initials: "ศร",
    phone: "092-510-7712",
    memberTier: "คอร์ส 10 ครั้ง",
    visits: 5,
    service: "Deep Hydration Therapy",
    room: "room-3",
    doctor: "คุณเมธาวี ศรีใส",
    startHour: 10,
    durationHrs: 2,
    timeLabel: "10:00 – 12:00",
    price: 1850,
    status: "กำลังรับบริการ",
    note: "มาสก์เย็นเพิ่มความชุ่มชื้นหลังทำ",
  },
  {
    id: "NR-2045",
    customer: "คุณกฤตภาส เจริญสุข",
    initials: "กจ",
    phone: "086-702-4490",
    memberTier: "สมาชิกประจำ",
    visits: 4,
    service: "Ultraformer Lifting",
    room: "room-2",
    doctor: "นพ.ภาคิน อัครเดช",
    startHour: 14,
    durationHrs: 2,
    timeLabel: "14:00 – 16:00",
    price: 6900,
    status: "รอยืนยัน",
    note: "นัดติดตามผลรอบ 6 เดือน (300 ช็อต)",
  },
  {
    id: "NR-2046",
    customer: "คุณนลินี ชัยวัฒน์",
    initials: "นช",
    phone: "085-331-9042",
    memberTier: "สมาชิกประจำ",
    visits: 9,
    service: "Vitamin Drip Aura",
    room: "room-3",
    doctor: "คุณเมธาวี ศรีใส",
    startHour: 13,
    durationHrs: 1,
    timeLabel: "13:00 – 14:00",
    price: 1900,
    status: "ยืนยันแล้ว",
    note: "แพ้ยาเพนิซิลลิน (บันทึกในเวชระเบียนแล้ว)",
  },
  {
    id: "NR-2047",
    customer: "คุณวรินทร กิตติพงศ์",
    initials: "วก",
    phone: "098-112-4500",
    memberTier: "สมาชิกใหม่",
    visits: 1,
    service: "Acne Clear Program",
    room: "room-1",
    doctor: "พญ.ณัฐชา วงศ์ดี",
    startHour: 15,
    durationHrs: 1,
    timeLabel: "15:00 – 16:00",
    price: 1500,
    status: "รอยืนยัน",
    note: "จองผ่าน LINE OA • ขอใบเสร็จในนามบริษัท",
  },
];

export function NaraClinicApp() {
  const [appointments, setAppointments] =
    useState<ClinicAppointment[]>(INITIAL_APPOINTMENTS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_APPOINTMENTS[2].id);
  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // New booking fields
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newRoom, setNewRoom] = useState<"room-1" | "room-2" | "room-3">("room-1");
  const [newHour, setNewHour] = useState<number>(13);

  const selected =
    appointments.find((a) => a.id === selectedId) ?? appointments[0];

  const totalRevenue = appointments.reduce((s, a) => s + a.price, 0);
  const pendingCount = appointments.filter((a) => a.status === "รอยืนยัน").length;

  const updateStatus = (
    id: string,
    nextStatus: ClinicAppointment["status"]
  ) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: nextStatus } : a))
    );
  };

  const handleAddBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const roomObj = ROOMS.find((r) => r.id === newRoom) ?? ROOMS[0];
    const cleanName = newName.trim() || "คุณลูกค้าใหม่";
    const created: ClinicAppointment = {
      id: `NR-${2048 + appointments.length}`,
      customer: cleanName,
      initials: cleanName.slice(0, 2),
      phone: newPhone.trim() || "08x-xxx-xxxx",
      memberTier: "สมาชิกใหม่",
      visits: 1,
      service: "Facial Glow Treatment",
      room: newRoom,
      doctor: roomObj.doctor,
      startHour: newHour,
      durationHrs: 1,
      timeLabel: `${newHour}:00 – ${newHour + 1}:00`,
      price: 2400,
      status: "ยืนยันแล้ว",
      note: "บันทึกคิวใหม่จากหน้าเคาน์เตอร์",
    };
    setAppointments((prev) => [...prev, created]);
    setSelectedId(created.id);
    setNewName("");
    setNewPhone("");
    setShowAddForm(false);
  };

  return (
    <div className="theme-nara flex min-h-screen w-full flex-col bg-background text-foreground">
      {/* Top Reception Header */}
      <header className="sticky top-0 z-20 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-base font-semibold tracking-tight">
                Nara Aesthetic
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="size-3" />
                สาขาทองหล่อ • ตารางนัดหมายแพทย์
              </span>
            </div>

            <Separator orientation="vertical" className="hidden h-7 md:block" />

            <div className="hidden items-center gap-6 text-xs md:flex">
              <div className="flex flex-col">
                <span className="text-muted-foreground">คิววันนี้</span>
                <span className="font-mono text-sm font-semibold tabular-nums">
                  {appointments.length} นัดหมาย
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">รอยืนยัน</span>
                <span className="font-mono text-sm font-semibold tabular-nums">
                  {pendingCount} คิว
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">ยอดนัดหมายวันนี้</span>
                <span className="font-mono text-sm font-semibold tabular-nums">
                  ฿{totalRevenue.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden w-56 sm:block">
              <Search
                className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground"
                strokeWidth={1.6}
              />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ค้นหาชื่อคนไข้"
                aria-label="ค้นหาชื่อคนไข้"
                className="h-9 pl-9 text-sm"
              />
            </div>
            <Button
              size="sm"
              onClick={() => setShowAddForm((prev) => !prev)}
            >
              <Plus data-icon="inline-start" />
              {showAddForm ? "ดูข้อมูลคนไข้" : "เพิ่มนัดหมาย"}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-6 p-6 xl:grid-cols-12">
        {/* Left: Visual Room & Doctor Timeline Board (8 cols) */}
        <section className="flex flex-col overflow-hidden rounded-xl border border-border bg-card xl:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div className="flex items-center gap-2.5">
              <Calendar className="size-4 text-primary" strokeWidth={1.6} />
              <h1 className="text-sm font-semibold">
                วันศุกร์ที่ 4 ธันวาคม 2026
              </h1>
              <span className="rounded-md bg-secondary px-2 py-0.5 font-mono text-xs text-muted-foreground">
                10:00 – 18:00
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-primary" />
                กำลังรับบริการ / ยืนยันแล้ว
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full border border-muted-foreground bg-transparent" />
                รอยืนยัน
              </span>
            </div>
          </div>

          {/* Timeline Grid */}
          <div className="overflow-x-auto p-5">
            <div className="min-w-[680px]">
              {/* Time Header Row */}
              <div className="grid grid-cols-[164px_1fr] border-b border-border pb-3">
                <span className="text-xs font-medium text-muted-foreground">
                  ห้องตรวจ / แพทย์
                </span>
                <div className="grid grid-cols-8 text-xs font-mono text-muted-foreground">
                  {HOURS.map((h) => (
                    <span key={h}>{h}:00</span>
                  ))}
                </div>
              </div>

              {/* Room Rows with Current-Time Signature Line */}
              <div className="relative flex flex-col divide-y divide-border">
                {/* Current Time Indicator at 11:45 (approx 22% across 8 hours) */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute top-0 bottom-0 z-10 w-px bg-primary/60"
                  style={{ left: "calc(164px + (100% - 164px) * 0.22)" }}
                >
                  <span className="absolute -top-2.5 -left-5 rounded bg-primary px-1.5 py-0.5 font-mono text-[10px] text-primary-foreground">
                    11:45
                  </span>
                </div>

                {ROOMS.map((room) => {
                  const roomApts = appointments.filter((a) => {
                    const matchRoom = a.room === room.id;
                    const q = search.trim().toLowerCase();
                    const matchSearch =
                      !q ||
                      a.customer.toLowerCase().includes(q) ||
                      a.service.toLowerCase().includes(q);
                    return matchRoom && matchSearch;
                  });

                  return (
                    <div
                      key={room.id}
                      className="grid min-h-[104px] grid-cols-[164px_1fr] items-center py-3"
                    >
                      <div className="flex flex-col gap-0.5 pr-4">
                        <span className="text-sm font-medium">{room.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {room.doctor}
                        </span>
                      </div>

                      <div className="relative grid h-20 grid-cols-8 items-center gap-1.5 rounded-lg bg-muted/35 p-1.5">
                        {/* Subtle hour dividers */}
                        {HOURS.map((h) => (
                          <div
                            key={h}
                            className="h-full border-r border-border/50 last:border-r-0"
                          />
                        ))}

                        {/* Positioned Appointment Blocks */}
                        {roomApts.map((apt) => {
                          const startCol = apt.startHour - 10;
                          const leftPct = (startCol / 8) * 100;
                          const widthPct = (apt.durationHrs / 8) * 100;
                          const isSelected = apt.id === selected.id && !showAddForm;
                          const isPending = apt.status === "รอยืนยัน";
                          const isDone = apt.status === "เสร็จสิ้น";

                          return (
                            <button
                              key={apt.id}
                              type="button"
                              onClick={() => {
                                setSelectedId(apt.id);
                                setShowAddForm(false);
                              }}
                              style={{
                                left: `calc(${leftPct}% + 4px)`,
                                width: `calc(${widthPct}% - 8px)`,
                              }}
                              className={cn(
                                "absolute top-1.5 bottom-1.5 z-20 flex flex-col justify-between overflow-hidden rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                                isSelected
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : isPending
                                    ? "border-dashed border-muted-foreground/60 bg-card text-foreground hover:border-primary"
                                    : isDone
                                      ? "border-border bg-secondary/80 text-muted-foreground hover:text-foreground"
                                      : "border-primary/30 bg-card text-foreground hover:border-primary"
                              )}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="truncate text-xs font-semibold">
                                  {apt.customer}
                                </span>
                              </div>
                              <span
                                className={cn(
                                  "truncate text-[11px]",
                                  isSelected
                                    ? "text-primary-foreground/85"
                                    : "text-muted-foreground"
                                )}
                              >
                                {apt.service}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quiet Upcoming List Footer */}
          <div className="border-t border-border bg-muted/25 px-5 py-3 text-xs text-muted-foreground">
            คลิกที่บล็อกเวลาในตารางเพื่อดูเวชระเบียนและกดยืนยันคิว หรือกดปุ่ม
            &ldquo;เพิ่มนัดหมาย&rdquo; เพื่อลงคิวใหม่
          </div>
        </section>

        {/* Right: Patient Treatment Detail OR New Booking Form (4 cols) */}
        <aside className="flex flex-col rounded-xl border border-border bg-card p-6 xl:col-span-4">
          {showAddForm ? (
            <form onSubmit={handleAddBooking} className="flex flex-1 flex-col justify-between gap-5">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="text-base font-semibold">บันทึกนัดหมายใหม่</h2>
                  <p className="text-xs text-muted-foreground">
                    เพิ่มคิวลงตารางห้องตรวจทันทีและส่งแจ้งเตือนอัตโนมัติ
                  </p>
                </div>

                <FieldGroup className="gap-4">
                  <Field>
                    <FieldLabel htmlFor="nara-name">ชื่อ-นามสกุลคนไข้</FieldLabel>
                    <Input
                      id="nara-name"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="เช่น คุณกานดา สุขใจ"
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="nara-phone">เบอร์โทรศัพท์</FieldLabel>
                    <Input
                      id="nara-phone"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="08x-xxx-xxxx"
                    />
                  </Field>

                  <Field>
                    <FieldLabel>เลือกห้องตรวจ</FieldLabel>
                    <div className="flex flex-col gap-1.5">
                      {ROOMS.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setNewRoom(r.id)}
                          className={cn(
                            "flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors",
                            newRoom === r.id
                              ? "border-primary bg-primary/10 font-medium text-foreground"
                              : "border-border text-muted-foreground hover:text-foreground"
                          )}
                        >
                          <span>{r.name}</span>
                          <span>{r.doctor}</span>
                        </button>
                      ))}
                    </div>
                  </Field>

                  <Field>
                    <FieldLabel>เลือกช่วงเวลา</FieldLabel>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[10, 11, 12, 13, 14, 15, 16, 17].map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => setNewHour(h)}
                          className={cn(
                            "rounded-lg border py-1.5 font-mono text-xs transition-colors",
                            newHour === h
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {h}:00
                        </button>
                      ))}
                    </div>
                  </Field>
                </FieldGroup>
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowAddForm(false)}
                >
                  ยกเลิก
                </Button>
                <Button type="submit" className="flex-1">
                  บันทึกคิว
                </Button>
              </div>
            </form>
          ) : (
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                {/* Patient Identity */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-11">
                      <AvatarFallback className="text-sm font-medium">
                        {selected.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-0.5">
                      <h2 className="text-base font-semibold">
                        {selected.customer}
                      </h2>
                      <span className="font-mono text-xs text-muted-foreground">
                        {selected.id} • {selected.memberTier} ({selected.visits} ครั้ง)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="flex flex-col gap-3 rounded-xl bg-muted/45 p-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">รายการบริการ</span>
                    <span className="font-medium">{selected.service}</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">แพทย์ผู้ดูแล</span>
                    <span className="text-xs font-medium">{selected.doctor}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">เวลานัดหมาย</span>
                    <span className="flex items-center gap-1 font-mono text-xs font-medium">
                      <Clock className="size-3.5 text-primary" />
                      {selected.timeLabel} น.
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">เบอร์ติดต่อ</span>
                    <span className="flex items-center gap-1 font-mono text-xs">
                      <Phone className="size-3 text-muted-foreground" />
                      {selected.phone}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">ค่าบริการ</span>
                    <span className="font-mono text-sm font-semibold tabular-nums">
                      ฿{selected.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Clinical Note */}
                <div className="flex flex-col gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <FileText className="size-3.5" />
                    บันทึกเวชระเบียน / ข้อควรระวัง
                  </span>
                  <p className="rounded-lg border border-border p-3 text-xs leading-relaxed text-foreground">
                    {selected.note}
                  </p>
                </div>
              </div>

              {/* Status Actions */}
              <div className="flex flex-col gap-2 border-t border-border pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">สถานะปัจจุบัน</span>
                  <span className="font-medium text-primary">
                    {selected.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  {selected.status === "รอยืนยัน" && (
                    <Button
                      className="flex-1"
                      onClick={() => updateStatus(selected.id, "ยืนยันแล้ว")}
                    >
                      <Check data-icon="inline-start" />
                      ยืนยันนัดหมาย
                    </Button>
                  )}
                  {selected.status === "ยืนยันแล้ว" && (
                    <Button
                      className="flex-1"
                      onClick={() => updateStatus(selected.id, "กำลังรับบริการ")}
                    >
                      <UserCheck data-icon="inline-start" />
                      เช็กอินเข้าห้องตรวจ
                    </Button>
                  )}
                  {selected.status === "กำลังรับบริการ" && (
                    <Button
                      className="flex-1"
                      onClick={() => updateStatus(selected.id, "เสร็จสิ้น")}
                    >
                      <Check data-icon="inline-start" />
                      ปิดการรักษา
                    </Button>
                  )}
                  {selected.status === "เสร็จสิ้น" && (
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setShowAddForm(true)}
                    >
                      <Plus data-icon="inline-start" />
                      นัดติดตามผลครั้งถัดไป
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </aside>
      </main>
    </div>
  );
}
