import { useEffect, useState } from "react";
import { cn } from "cn";
import { EyeOff, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StockFlowApp } from "@/pages/StockFlowApp";
import { NaraClinicApp } from "@/pages/NaraClinicApp";
import { BusinessSiteApp } from "@/pages/BusinessSiteApp";

type DemoId = "stockflow" | "nara" | "business";

const DEMOS: { id: DemoId; label: string }[] = [
  { id: "stockflow", label: "StockFlow (Admin)" },
  { id: "nara", label: "Nara Clinic (Booking)" },
  { id: "business", label: "KlongFlow (Business)" },
];

function getInitialDemo(): DemoId {
  const hash = window.location.hash.replace("#", "");
  if (hash === "nara" || hash === "business" || hash === "stockflow") {
    return hash;
  }
  return "stockflow";
}

export default function App() {
  const [active, setActive] = useState<DemoId>(getInitialDemo);
  const [isDark, setIsDark] = useState(false);
  const [hideSwitcher, setHideSwitcher] = useState(false);

  useEffect(() => {
    window.location.hash = active;
  }, [active]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.toLowerCase() === "h") {
        setHideSwitcher((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className={cn("min-h-screen w-full", isDark && "dark")}>
      {active === "stockflow" && <StockFlowApp />}
      {active === "nara" && <NaraClinicApp />}
      {active === "business" && <BusinessSiteApp />}

      {/* Minimal floating switcher — press 'H' or click EyeOff to hide cleanly for screenshots */}
      {!hideSwitcher && (
        <div className="fixed right-4 bottom-4 z-50 flex items-center gap-1 rounded-xl border border-border bg-background/95 p-1.5 shadow-lg backdrop-blur">
          {DEMOS.map((demo) => (
            <Button
              key={demo.id}
              size="xs"
              variant={active === demo.id ? "default" : "ghost"}
              onClick={() => setActive(demo.id)}
            >
              {demo.label}
            </Button>
          ))}
          <Button
            size="icon-xs"
            variant="outline"
            aria-label="สลับโหมดมืด/สว่าง"
            onClick={() => setIsDark((prev) => !prev)}
          >
            {isDark ? <Sun /> : <Moon />}
          </Button>
          <Button
            size="icon-xs"
            variant="ghost"
            aria-label="ซ่อนแถบสลับเว็บ (กด H เพื่อแสดงกลับ)"
            title="ซ่อนแถบสลับเว็บ (กด H เพื่อแสดงกลับ)"
            onClick={() => setHideSwitcher(true)}
          >
            <EyeOff />
          </Button>
        </div>
      )}
    </div>
  );
}
