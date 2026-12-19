import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Snowflake, Sparkles, TreePine, X } from "lucide-react";
import { useLanguage } from "./language-provider";

const HolidayContext = createContext({ enabled: false, toggle: () => {}, bannerHidden: false, hideBanner: () => {} });

// Only a local display preference; never used for business data or calculations.
export function HolidayProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [bannerHidden, setBannerHidden] = useState(false);
  useEffect(() => {
    try {
      setEnabled(localStorage.getItem("mealsafe-holiday") !== "off");
      setBannerHidden(localStorage.getItem("mealsafe-holiday-banner") === "hidden");
    } catch { setEnabled(true); }
  }, []);
  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    try { localStorage.setItem("mealsafe-holiday", next ? "on" : "off"); } catch { /* Storage can be disabled. */ }
  };
  const hideBanner = () => {
    setBannerHidden(true);
    try { localStorage.setItem("mealsafe-holiday-banner", "hidden"); } catch { /* Still dismiss for this visit. */ }
  };
  return (
    <HolidayContext.Provider value={{ enabled, toggle, bannerHidden, hideBanner }}>
      <div className={enabled ? "holiday-theme" : undefined} data-testid="holiday-theme" data-mode={enabled ? "christmas" : "classic"}>
        {children}
      </div>
    </HolidayContext.Provider>
  );
}

export const useHoliday = () => useContext(HolidayContext);

export function HolidaySwitch() {
  const { enabled, toggle } = useHoliday();
  const { t } = useLanguage();
  const label = t("圣诞模式", "Christmas mode");
  return (
    <button type="button" role="switch" aria-checked={enabled} aria-label={label}
      title={enabled ? t("关闭圣诞模式，恢复正常界面", "Turn off Christmas mode and restore the classic interface") : t("开启圣诞模式", "Turn on Christmas mode")}
      onClick={toggle} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-border bg-card/70 px-2.5 text-xs text-primary focus-visible:outline-2 focus-visible:outline-ring">
      <Snowflake className="size-4" aria-hidden="true" />
      <span className="hidden xl:inline">{label}</span>
      <span aria-hidden="true" className={`relative h-3.5 w-6 rounded-full ${enabled ? "bg-primary" : "bg-input"}`}>
        <span className={`absolute top-0.5 size-2.5 rounded-full bg-card ${enabled ? "right-0.5" : "left-0.5"}`} />
      </span>
    </button>
  );
}

export function SantaHat({ className = "" }: { className?: string }) {
  const { enabled } = useHoliday();
  if (!enabled) return null;
  return <svg aria-hidden="true" viewBox="0 0 40 32" className={`pointer-events-none absolute text-holiday-berry ${className}`}>
    <path d="M5 25C8 13 17 3 23 4c7 1 9 9 12 12l-6 3c-3-4-4-7-6-7l2 13Z" fill="currentColor" />
    <rect x="3" y="23" width="26" height="7" rx="3.5" fill="var(--card)" stroke="var(--border)" />
    <circle cx="34" cy="18" r="4" fill="var(--card)" stroke="var(--border)" />
  </svg>;
}

export function HollySprig() {
  const { enabled } = useHoliday();
  if (!enabled) return null;
  return <svg aria-hidden="true" viewBox="0 0 32 20" className="pointer-events-none size-6 shrink-0 text-primary">
    <path d="M15 13C5 15 2 8 3 3c7 0 13 3 12 10ZM17 13C18 4 23 1 30 3c-1 7-5 12-13 10Z" fill="currentColor" opacity=".65" />
    <g fill="var(--holiday-berry)"><circle cx="14" cy="14" r="2.5" /><circle cx="19" cy="14" r="2.5" /><circle cx="16.5" cy="17" r="2.5" /></g>
  </svg>;
}

export function SnowFall() {
  const { enabled } = useHoliday();
  if (!enabled) return null;
  return <div aria-hidden="true" data-testid="holiday-snow" className="holiday-snow no-print pointer-events-none fixed inset-0 z-20 overflow-hidden">
    {Array.from({ length: 20 }, (_, i) => <span key={i} className="holiday-flake absolute" style={{
      left: `${(i * 37 + 7) % 100}%`, width: `${3 + i % 3}px`, height: `${3 + i % 3}px`,
      animationDuration: `${18 + i % 9}s`, animationDelay: `${-i * 1.7}s`,
      "--snow-drift": `${(i % 2 ? 1 : -1) * 35}px`,
    } as CSSProperties} />)}
  </div>;
}

export function HolidayBanner() {
  const { enabled, bannerHidden, hideBanner } = useHoliday();
  const { t } = useLanguage();
  if (!enabled || bannerHidden) return null;
  return <section aria-label={t("冬日寄语", "Winter greeting")} className="holiday-banner no-print mb-6 flex items-center gap-3 rounded-2xl border border-holiday-gold/30 px-4 py-4 sm:px-5">
    <TreePine aria-hidden="true" className="size-8 shrink-0 text-primary" />
    <div className="min-w-0 flex-1">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-primary">MEALSAFE · {t("温暖圣诞", "A WARM CHRISTMAS")}</p>
      <p className="mt-1 text-sm font-medium">{t("守护冬日校园每一餐", "Guarding every campus meal this winter")}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{t("愿每位师生吃得踏实温暖", "Wishing every student and teacher a safe, warm meal")}</p>
    </div>
    <Sparkles aria-hidden="true" className="hidden size-5 text-holiday-gold sm:block" />
    <button type="button" onClick={hideBanner} aria-label={t("收起冬日寄语", "Dismiss winter greeting")} className="shrink-0 rounded-full p-2 text-muted-foreground hover:bg-card focus-visible:outline-2 focus-visible:outline-ring"><X className="size-4" /></button>
  </section>;
}

export function HolidayAssistantLabel() {
  const { enabled } = useHoliday();
  const { t } = useLanguage();
  return enabled ? <p className="mx-2 mt-1 flex items-center gap-2 border-b border-holiday-gold/30 px-2 py-2 text-xs font-medium text-primary"><Snowflake aria-hidden="true" className="size-4" />{t("冬日温暖护航 · MealSafe AI", "Winter care · MealSafe AI")}</p> : null;
}