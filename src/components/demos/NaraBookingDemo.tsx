import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Smartphone,
  Sparkles,
  UserCheck,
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
import { Separator } from "@/components/ui/separator";
import { INITIAL_BOOKINGS, type BookingItem } from "@/data/portfolioData";

interface NaraBookingDemoProps {
  compact?: boolean;
}

const TIME_SLOTS = ["10:00", "11:30", "13:30", "15:00", "16:30"] as const;

export function NaraBookingDemo({ compact = false }: NaraBookingDemoProps) {
  const [selectedSlot, setSelectedSlot] = useState<string>("13:30");
  const [bookings, setBookings] = useState<BookingItem[]>(INITIAL_BOOKINGS);
  const [bookedToast, setBookedToast] = useState(false);

  const handleQuickBook = () => {
    const newBooking: BookingItem = {
      id: `BK-${2045 + bookings.length}`,
      customer: "คุณลูกค้าใหม่ (จองออนไลน์)",
      initials: "ลค",
      service: "Facial Glow Treatment",
      date: "วันนี้",
      time: selectedSlot,
      staff: "พญ.ณัฐชา",
      price: 2400,
      status: "ยืนยันแล้ว",
    };
    setBookings([newBooking, ...bookings]);
    setBookedToast(true);
    setTimeout(() => setBookedToast(false), 2000);
  };

  const displayBookings = compact ? bookings.slice(0, 3) : bookings;

  return (
    <div className="grid h-full w-full grid-cols-1 gap-3 lg:grid-cols-12">
      {/* Desktop Admin & Customer Schedule */}
      <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-sm lg:col-span-8">
        <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Sparkles className="size-3.5" />
            </div>
            <span className="text-xs font-bold">Nara Aesthetic Studio</span>
            <Badge variant="outline">Booking & CRM</Badge>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <UserCheck className="size-3.5 text-primary" />
            <span>Member Login Active</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="grid grid-cols-3 gap-2.5">
            <Card size="sm">
              <CardHeader className="pb-1">
                <CardDescription className="text-[11px]">คิววันนี้</CardDescription>
                <CardTitle className="font-mono text-base font-bold tabular-nums">
                  {bookings.length} นัดหมาย
                </CardTitle>
              </CardHeader>
            </Card>
            <Card size="sm">
              <CardHeader className="pb-1">
                <CardDescription className="text-[11px]">สมาชิกทั้งหมด</CardDescription>
                <CardTitle className="font-mono text-base font-bold tabular-nums">
                  1,284 คน
                </CardTitle>
              </CardHeader>
            </Card>
            <Card size="sm">
              <CardHeader className="pb-1">
                <CardDescription className="text-[11px]">รายได้วันนี้</CardDescription>
                <CardTitle className="font-mono text-base font-bold tabular-nums">
                  ฿9,050
                </CardTitle>
              </CardHeader>
            </Card>
          </div>

          <Card size="sm" className="flex-1">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs">ตารางนัดหมายลูกค้าล่าสุด</CardTitle>
                <Badge variant="secondary">แจ้งเตือนผ่าน LINE API</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 pt-0">
              {displayBookings.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/20 px-3 py-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar className="size-8">
                      <AvatarFallback className="text-[11px] font-semibold">
                        {b.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-xs font-semibold">{b.customer}</span>
                      <span className="truncate text-[11px] text-muted-foreground">
                        {b.service} • {b.staff}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <div className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                      <Clock className="size-3" />
                      <span>
                        {b.date} {b.time}
                      </span>
                    </div>
                    <Badge
                      variant={
                        b.status === "ยืนยันแล้ว"
                          ? "default"
                          : b.status === "เสร็จสิ้น"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {b.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Mobile Companion Booking Card */}
      <div className="flex flex-col overflow-hidden rounded-2xl border-2 border-border bg-card text-card-foreground shadow-sm lg:col-span-4">
        <div className="flex items-center justify-between border-b border-border bg-muted/40 px-3.5 py-2">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
            <Smartphone className="size-3.5 text-primary" />
            <span>Mobile View</span>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">9:41</span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col gap-0.5">
              <Badge variant="secondary" className="w-fit">
                จองคิวออนไลน์ 24 ชม.
              </Badge>
              <h4 className="text-sm font-bold">Facial Glow Treatment</h4>
              <p className="text-[11px] text-muted-foreground">
                60 นาที • พญ.ณัฐชา • ฿2,400
              </p>
            </div>

            <Separator />

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-medium">
                <Calendar className="size-3.5 text-primary" />
                <span>เลือกเวลาว่างวันนี้</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {TIME_SLOTS.map((slot) => (
                  <Button
                    key={slot}
                    size="xs"
                    variant={selectedSlot === slot ? "default" : "outline"}
                    onClick={() => setSelectedSlot(slot)}
                    className="font-mono"
                  >
                    {slot}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <Button size="sm" className="w-full" onClick={handleQuickBook}>
            <CheckCircle2 data-icon="inline-start" />
            {bookedToast ? "จองคิวสำเร็จแล้ว!" : `ยืนยันจองเวลา ${selectedSlot}`}
          </Button>
        </div>
      </div>
    </div>
  );
}
