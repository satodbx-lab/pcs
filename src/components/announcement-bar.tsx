import { announcement } from "@/lib/site";
import { TrackedLink } from "@/components/tracked-link";

export function VenturesBanner() {
  return (
    <div className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 py-2.5 text-center text-[0.82rem] sm:px-8">
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
          仕事紹介
        </span>
        <span className="font-bold text-ink">
          大手ECサイト特約店募集／業務用ロボット投資／収納代行法人募集
        </span>
        <TrackedLink
          href="/#ventures"
          eventName="ventures_click"
          eventParams={{ location: "banner" }}
          className="font-bold text-brand underline underline-offset-2 hover:opacity-90"
        >
          詳しくはこちら
        </TrackedLink>
      </div>
    </div>
  );
}

export function AnnouncementBar() {
  if (!announcement.active) return null;

  const linkProps = announcement.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <div className="brand-field text-brand-contrast">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 py-2.5 text-center text-[0.82rem] sm:px-8">
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand-contrast/70">
          {announcement.eyebrow}
        </span>
        <span className="font-bold">{announcement.text}</span>
        <span className="hidden text-brand-contrast/85 sm:inline">{announcement.detail}</span>
        <TrackedLink
          href={announcement.href}
          {...linkProps}
          eventName="consultation_click"
          eventParams={{ location: "banner" }}
          className="font-bold underline underline-offset-2 hover:opacity-90"
        >
          {announcement.cta}
        </TrackedLink>
      </div>
    </div>
  );
}
