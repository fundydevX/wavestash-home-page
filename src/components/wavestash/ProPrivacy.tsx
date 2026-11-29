import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  CloudOff,
  EyeOff,
  Headphones,
  Highlighter,
  NotebookPen,
  Palette,
  ShieldCheck,
  UserRoundX,
  Wifi,
} from "lucide-react";
import { GooglePlayButton } from "./GooglePlayButton";

const privacyPoints = [
  {
    icon: UserRoundX,
    title: "No account required",
    text: "Start building your reading library without signing up.",
  },
  {
    icon: EyeOff,
    title: "No advertisements",
    text: "A clean reading experience without ads competing for attention.",
  },
  {
    icon: CloudOff,
    title: "Your library stays local",
    text: "Your personal reading library is stored locally on your device.",
  },
  {
    icon: ShieldCheck,
    title: "Reading, not tracking",
    text: "WaveStash is designed around personal reading rather than tracking users.",
  },
];

export function ProPrivacy() {
  return (
    <>
      <section id="pro" className="section-pad bg-paper">
        <div className="site-container">
          <div className="rounded-[28px] border border-ocean-dark/10 bg-white px-5 py-8 shadow-soft sm:rounded-[32px] sm:px-10 sm:py-10 lg:px-14 lg:py-14">
            <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-20">
              <div>
                <div className="flex items-center gap-2 text-ocean">
                  <BadgeCheck className="h-5 w-5" />
                  <p className="eyebrow">WaveStash Pro</p>
                </div>
                <h2 className="section-title mt-4 text-ocean-dark">
                  One upgrade.
                  <span className="block italic text-ocean">Yours for good.</span>
                </h2>
                <p className="mt-6 max-w-[540px] text-base leading-7 text-ink/60">
                  WaveStash is free to download and use — the offline reader, free ebooks, and most features are completely free. When you want unlimited highlights, notes, and listening, Pro is available as a simple one-time purchase—not a subscription.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-ocean-dark">$19.99</p>
                  <p className="border-l border-ink/15 pl-4 text-sm font-bold leading-5 text-ink/55">
                    One-time purchase
                    <span className="block text-xs font-medium text-ink/45">Pro for good</span>
                  </p>
                </div>
                <div className="mt-7 inline-flex w-full max-w-full items-start gap-2 rounded-2xl bg-mist px-4 py-3 text-base font-bold leading-6 text-ocean-dark sm:w-auto sm:items-center sm:rounded-full sm:py-2 sm:text-xs">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-ocean sm:mt-0" />
                  No subscription. No recurring bill.
                </div>
              </div>

              <div className="border-t border-ink/10 pt-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/45">Pro unlocks</p>
                <div className="mt-5 flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-ocean">
                    <Highlighter className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold text-ink">Unlimited highlighting</p>
                    <p className="mt-0.5 hidden text-xs text-ink/50 sm:block">Keep every passage that matters.</p>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-ocean">
                    <NotebookPen className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold text-ink">Unlimited notes</p>
                    <p className="mt-0.5 hidden text-xs text-ink/50 sm:block">Make room for every thought.</p>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-ocean">
                    <Headphones className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold text-ink">Unlimited listening</p>
                    <p className="mt-0.5 hidden text-xs text-ink/50 sm:block">Listen to supported reading content without limits.</p>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-ocean">
                    <Palette className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold text-ink">16 premium color themes</p>
                    <p className="mt-0.5 hidden text-xs text-ink/50 sm:block">Personalize your reading experience.</p>
                  </div>
                </div>
                <GooglePlayButton className="mt-8 w-full justify-center" label="Download WaveStash free" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="privacy" className="section-pad border-t border-ink/10 bg-white">
        <div className="site-container">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow text-ocean">Privacy by design</p>
              <h2 className="section-title mt-4 max-w-[680px] text-ocean-dark">
                Your reading belongs to you.
              </h2>
            </div>
            <p className="max-w-[450px] text-base leading-7 text-ink/60 lg:justify-self-end">
              WaveStash is built to be a personal reading place, not another account to manage or feed to keep scrolling.
            </p>
          </div>

          <div className="mt-10 grid gap-6 border-y border-ink/10 py-8 sm:mt-12 sm:grid-cols-2 sm:gap-8 sm:py-9 lg:grid-cols-4">
            {privacyPoints.map((point) => (
              <div key={point.title} className="flex gap-4 sm:block">
                <point.icon className="mt-1 h-6 w-6 shrink-0 text-ocean sm:mt-0" strokeWidth={1.7} />
                <div>
                  <h3 className="text-base font-bold text-ink sm:mt-4 sm:text-sm">{point.title}</h3>
                  <p className="mt-2 text-base leading-7 text-ink/55 sm:text-sm sm:leading-6">{point.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 text-base leading-7 text-ink/50 sm:flex-row sm:items-center sm:justify-between sm:text-xs sm:leading-5">
            <p className="flex max-w-[780px] items-start gap-2">
              <Wifi className="mt-1 h-4 w-4 shrink-0 text-ocean sm:mt-0.5" />
              Saving webpages, downloading content or book covers, and optional online text-to-speech require internet access. Your saved library is then ready offline.
            </p>
            <a
              href="https://fundydevx.github.io/wavestashprivacypolicy/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg font-bold text-ocean hover:text-ocean-dark sm:min-h-0"
            >
              Read the privacy policy
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
