import { useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bookmark,
  Check,
  Headphones,
  Highlighter,
  Palette,
  Search,
  Share2,
  WifiOff,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { GooglePlayButton } from "@/components/wavestash/GooglePlayButton";
import { Header } from "@/components/wavestash/Header";
import { SiteFooter } from "@/components/wavestash/SiteFooter";
import { WaveStashLibraryScreen } from "@/components/wavestash/WaveStashLibraryScreen";

const linkBenefits = [
  {
    icon: Share2,
    title: "Save from Android",
    text: "Open Android’s Share menu and choose WaveStash to save a web page for reading.",
  },
  {
    icon: Search,
    title: "Find what you saved",
    text: "Search your library by title, topic, or source, and use tags and reading status to organize it.",
  },
  {
    icon: WifiOff,
    title: "Read when it suits you",
    text: "Open saved pages in a comfortable reading view, even when you don’t have an internet connection.",
  },
];

const faqs = [
  {
    question: "Is WaveStash connected to Pocket or Mozilla?",
    answer: "No. WaveStash is independent of Pocket and Mozilla.",
  },
  {
    question: "What devices or browsers does WaveStash support?",
    answer: "WaveStash is made for Android. You can save pages using Android’s Share menu and read them in your WaveStash library on your device, including offline.",
  },
  {
    question: "How much does WaveStash cost?",
    answer: "WaveStash is free to download and use, including the offline reader, free ebooks, and most features. Pro costs $19.99 as a one-time purchase—not a subscription—and adds unlimited highlights, notes, and listening, plus 16 premium color themes.",
  },
  {
    question: "Do I need an account?",
    answer: "No. WaveStash does not require an account, and your personal reading library is stored locally on your device.",
  },
];

export default function PocketAlternative() {
  useEffect(() => {
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousTitle = document.title;
    const previousDescription = description?.content;
    const previousCanonical = canonical?.href;

    document.title = "Pocket Alternative | WaveStash";
    description?.setAttribute(
      "content",
      "Looking for a Pocket alternative? See whether WaveStash is a good fit for saving and revisiting links.",
    );
    canonical?.setAttribute("href", "https://getwavestash.com/pocket");
    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
      if (description && previousDescription) {
        description.content = previousDescription;
      }
      if (canonical && previousCanonical) {
        canonical.href = previousCanonical;
      }
    };
  }, []);

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-mist">
          <svg
            className="pointer-events-none absolute -right-40 top-10 h-[540px] w-[700px] text-ocean/10"
            viewBox="0 0 700 540"
            fill="none"
            aria-hidden="true"
          >
            <path d="M-10 114C115 19 212 221 345 113s250-61 377 16" stroke="currentColor" strokeWidth="1.4" />
            <path d="M-26 146C99 51 196 253 329 145s250-61 377 16" stroke="currentColor" strokeWidth="1.4" />
            <path d="M-42 178C83 83 180 285 313 177s250-61 377 16" stroke="currentColor" strokeWidth="1.4" />
          </svg>

          <div className="site-container relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20 lg:py-24">
            <div className="relative z-10 max-w-[680px]">
              <p className="eyebrow text-ocean">Your next read-later home</p>
              <h1 className="mt-5 text-balance font-display text-[clamp(3rem,12vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.05em] text-ocean-dark">
                Looking for a
                <span className="mt-2 block italic text-ocean">Pocket alternative?</span>
              </h1>
              <p className="mt-7 max-w-[570px] text-base leading-7 text-ink/65 sm:text-lg sm:leading-8">
                Pocket shut down on July 8, 2025 — and took years of saved reading with it. WaveStash keeps your library on your phone: no account, no cloud, nothing anyone can delete.
              </p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <GooglePlayButton className="w-full justify-center sm:w-auto" />
                <Button
                  asChild
                  variant="ghost"
                  className="group h-14 rounded-2xl px-5 font-semibold text-ocean-dark hover:bg-white/80"
                >
                  <a href="#comparison">
                    See how it compares
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink/60 sm:text-xs">
                <span className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-ocean" /> Free to download
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-ocean" /> Made for Android
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-ocean" /> No account required
                </span>
              </div>
              <p className="mt-4 text-sm font-semibold text-ocean-dark">
                Free to download — saving, offline reading, search and 75,000 free classics included.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[310px]">
              <div className="absolute -inset-9 rounded-full border border-ocean/15" aria-hidden="true" />
              <div className="absolute -inset-20 rounded-full border border-ocean/10" aria-hidden="true" />
              <div className="relative rounded-[43px] border-[7px] border-[#082c43] bg-[#082c43] p-[3px] shadow-phone">
                <WaveStashLibraryScreen />
              </div>
              <div className="absolute -right-4 top-20 flex items-center gap-2 rounded-2xl border border-ocean/10 bg-white px-3.5 py-3 text-[11px] font-bold text-ocean-dark shadow-lift">
                <WifiOff className="h-4 w-4 text-ocean" />
                Ready offline
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white" aria-labelledby="saved-links-heading">
          <div className="site-container">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <p className="eyebrow text-ocean">A fresh place for your saved links</p>
                <h2 id="saved-links-heading" className="section-title mt-4 max-w-[720px] text-ocean-dark">
                  Keep the things you want to come back to
                </h2>
              </div>
              <p className="max-w-[490px] text-base leading-7 text-ink/60 lg:justify-self-end">
                Articles and useful links can be easy to lose in a crowded browser or inbox. WaveStash gives you a place to keep track of the links you want to revisit.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-7">
              {linkBenefits.map((benefit) => (
                <article key={benefit.title} className="border-t-2 border-ocean/20 pt-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-ocean">
                    <benefit.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ocean-dark">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-ink/60 sm:text-sm sm:leading-6">{benefit.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="comparison" className="section-pad bg-paper" aria-labelledby="comparison-heading">
          <div className="site-container">
            <div className="max-w-[720px]">
              <p className="eyebrow text-ocean">How WaveStash compares</p>
              <h2 id="comparison-heading" className="section-title mt-4 text-ocean-dark">
                A new home for your read-later habit
              </h2>
              <p className="mt-6 max-w-[650px] text-base leading-7 text-ink/60">
                If you used Pocket to hold onto interesting pages, WaveStash supports that same general need with a personal library for saving, organizing, and reading web pages.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-7">
              <article className="rounded-[26px] border border-ocean-dark/10 bg-white p-6 shadow-soft sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-ocean">
                  <Bookmark className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-ocean-dark">What you may be looking for</h3>
                <ul className="mt-6 space-y-4 text-base leading-7 text-ink/65 sm:text-sm sm:leading-6">
                  <li className="flex gap-3"><Bookmark className="mt-1 h-4 w-4 shrink-0 text-ocean" />A place to keep articles and useful links</li>
                  <li className="flex gap-3"><Bookmark className="mt-1 h-4 w-4 shrink-0 text-ocean" />A way to find saved pages again</li>
                  <li className="flex gap-3"><Bookmark className="mt-1 h-4 w-4 shrink-0 text-ocean" />A comfortable reading experience on your device</li>
                </ul>
              </article>

              <article className="rounded-[26px] bg-ocean-dark p-6 text-white shadow-lift sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#73e0d3]">
                  <Check className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold">What WaveStash offers</h3>
                <ul className="mt-6 space-y-4 text-base leading-7 text-white/70 sm:text-sm sm:leading-6">
                  <li className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#73e0d3]" />Saving pages through Android’s Share menu</li>
                  <li className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#73e0d3]" />Library search, tags, and reading status</li>
                  <li className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#73e0d3]" />Clean reading with offline access and no account required</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white" aria-labelledby="moving-heading">
          <div className="site-container grid items-center gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
            <div>
              <p className="eyebrow text-ocean">About moving from Pocket</p>
              <h2 id="moving-heading" className="section-title mt-4 text-ocean-dark">
                Starting fresh with WaveStash
              </h2>
              <p className="mt-6 max-w-[610px] text-base leading-7 text-ink/60">
                WaveStash is independent of Pocket and Mozilla. Check the current product for supported ways to add your links to WaveStash.
              </p>
              <p className="mt-4 max-w-[610px] text-base leading-7 text-ink/60">
                You can begin adding web pages to your personal library through Android’s Share menu.
              </p>
            </div>

            <aside className="rounded-[26px] border border-ocean-dark/10 bg-mist p-6 sm:p-8" aria-label="Pocket shutdown information">
              <p className="eyebrow text-ocean">A note on Pocket</p>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug text-ocean-dark">
                Pocket shut down on July 8, 2025.
              </p>
              <p className="mt-3 text-base leading-7 text-ink/60">
                Mozilla’s export deadline was October 8, 2025.
              </p>
              <a
                href="https://blog.mozilla.org/en/mozilla/building-whats-next/"
                target="_blank"
                rel="noreferrer"
                className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold text-ocean hover:text-ocean-dark"
              >
                Read Mozilla’s announcement
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </aside>
          </div>
        </section>

        <section className="section-pad border-t border-ink/10 bg-white" aria-labelledby="faq-heading">
          <div className="site-container grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="eyebrow text-ocean">Frequently asked questions</p>
              <h2 id="faq-heading" className="section-title mt-4 text-ocean-dark">
                A few things to know first
              </h2>
            </div>

            <Accordion type="single" collapsible className="w-full border-t border-ink/10">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`} className="border-ink/10">
                  <AccordionTrigger className="gap-4 py-5 text-left font-display text-xl font-semibold leading-snug text-ocean-dark hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-[680px] pr-8 text-base leading-7 text-ink/60">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="section-pad bg-paper" aria-labelledby="pocket-pro-heading">
          <div className="site-container">
            <div className="rounded-[28px] border border-ocean-dark/10 bg-white px-5 py-8 shadow-soft sm:rounded-[32px] sm:px-10 sm:py-10 lg:px-14 lg:py-14">
              <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-20">
                <div>
                  <div className="flex items-center gap-2 text-ocean">
                    <BadgeCheck className="h-5 w-5" />
                    <p className="eyebrow">WaveStash Pro</p>
                  </div>
                  <h2 id="pocket-pro-heading" className="section-title mt-4 text-ocean-dark">
                    One upgrade.
                    <span className="block italic text-ocean">Yours for good.</span>
                  </h2>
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
                      <p className="font-display text-xl font-semibold text-ink">Unlimited highlights and notes</p>
                      <p className="mt-0.5 text-xs leading-5 text-ink/50">Free tier includes 30 highlights/notes combined.</p>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-ocean">
                      <Headphones className="h-5 w-5" />
                    </span>
                    <p className="font-display text-xl font-semibold text-ink">Unlimited offline listening</p>
                  </div>
                  <div className="mt-5 flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-ocean">
                      <Palette className="h-5 w-5" />
                    </span>
                    <p className="font-display text-xl font-semibold text-ink">Full theme gallery</p>
                  </div>
                  <GooglePlayButton className="mt-8 w-full justify-center" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-ocean-dark py-16 text-center text-white sm:py-24">
          <svg
            className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full text-white/10"
            viewBox="0 0 1440 400"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path d="M-90 284c190-160 331 105 522-31s312-73 480 28 334-29 576-140" stroke="currentColor" strokeWidth="1.2" />
            <path d="M-90 316c190-160 331 105 522-31s312-73 480 28 334-29 576-140" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <div className="site-container relative">
            <img src={`${import.meta.env.BASE_URL}images/wavestash-icon.png`} alt="" className="mx-auto h-16 w-16 rounded-[20px] shadow-lift" />
            <h2 className="mx-auto mt-7 max-w-[760px] text-balance font-display text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              Ready to give WaveStash a try?
            </h2>
            <p className="mx-auto mt-6 max-w-[570px] text-base leading-7 text-white/65">
              Take a look at WaveStash and see if it fits the way you save links.
            </p>
            <GooglePlayButton className="mt-8 w-full justify-center bg-white text-ocean-dark shadow-lift hover:bg-mist sm:w-auto" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
