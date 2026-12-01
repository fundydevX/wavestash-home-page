import { useEffect } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  LibraryBig,
  Search,
  Share2,
  WalletCards,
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
import { OfflineReaderComparisonTable } from "@/components/wavestash/OfflineReaderComparisonTable";
import { SiteFooter } from "@/components/wavestash/SiteFooter";
import { WaveStashLibraryScreen } from "@/components/wavestash/WaveStashLibraryScreen";

const comparisonFactors = [
  {
    icon: WifiOff,
    title: "Offline access",
    text: "Check which apps let you open saved reading without a connection, and whether offline access works on the devices you use.",
  },
  {
    icon: WalletCards,
    title: "Cost over time",
    text: "A free tier, a subscription and a one-time purchase can lead to very different costs over several years of reading.",
  },
  {
    icon: LibraryBig,
    title: "Your library",
    text: "Consider whether you want an account and cloud sync, or a personal library stored locally on your own device.",
  },
];

const waveStashBenefits = [
  {
    icon: Share2,
    title: "Save from Android",
    text: "Use Android’s Share menu to add web pages to your WaveStash reading library.",
  },
  {
    icon: Search,
    title: "Find saved reading",
    text: "Search by title, topic or source, then organize your library with tags and reading status.",
  },
  {
    icon: WifiOff,
    title: "Read without a connection",
    text: "Open saved pages in a comfortable reading view, even when you do not have internet access.",
  },
];

const faqs = [
  {
    question: "What is an offline web reader?",
    answer: "An offline web reader saves web pages so you can open them later without an active internet connection. You still need internet access to save or download the content first.",
  },
  {
    question: "How is the three-year cost calculated?",
    answer: "For a subscription, multiply the current annual price by 3 or the monthly price by 36. WaveStash Pro is a $19.99 one-time purchase, so its three-year cost remains $19.99 before any applicable taxes.",
  },
  {
    question: "Is WaveStash free to use?",
    answer: "Yes. Saving, offline reading, search and 75,000 free classics are included. Pro costs $19.99 once and adds unlimited highlights, notes and listening, plus the full theme gallery.",
  },
  {
    question: "Does WaveStash require an account?",
    answer: "No. WaveStash does not require an account, and your personal reading library is stored locally on your Android device.",
  },
];

export default function CompareOfflineReaders() {
  useEffect(() => {
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousTitle = document.title;
    const previousDescription = description?.content;
    const previousCanonical = canonical?.href;

    document.title = "Compare Offline Web Readers | WaveStash";
    description?.setAttribute(
      "content",
      "Compare WaveStash, Instapaper and Readwise Reader by offline access, Android support, pricing, three-year cost and library storage.",
    );
    canonical?.setAttribute("href", "https://getwavestash.com/compare-offline-readers");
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
            <div className="relative z-10 max-w-[700px]">
              <p className="eyebrow text-ocean">A practical reader comparison</p>
              <h1 className="mt-5 text-balance font-display text-[clamp(3rem,12vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.05em] text-ocean-dark">
                Compare offline
                <span className="mt-2 block italic text-ocean">web readers.</span>
              </h1>
              <p className="mt-7 max-w-[610px] text-base leading-7 text-ink/65 sm:text-lg sm:leading-8">
                See how WaveStash, Instapaper and Readwise Reader approach offline reading on Android, long-term cost and your reading library.
              </p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="group h-14 rounded-2xl bg-ocean-dark px-6 font-semibold text-white shadow-lift hover:bg-[#0a4565]"
                >
                  <a href="#reader-comparison">
                    Compare the readers
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </Button>
                <GooglePlayButton className="w-full justify-center border border-ocean-dark/10 bg-white text-ocean-dark shadow-none hover:bg-white/80 sm:w-auto" />
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink/60 sm:text-xs">
                <span className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-ocean" /> Three Android-compatible readers
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-ocean" /> Five practical criteria
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-ocean" /> Official product links
                </span>
              </div>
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

        <section className="section-pad bg-white" aria-labelledby="factors-heading">
          <div className="site-container">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <p className="eyebrow text-ocean">Choose for the way you read</p>
                <h2 id="factors-heading" className="section-title mt-4 max-w-[760px] text-ocean-dark">
                  What matters in an offline reader
                </h2>
              </div>
              <p className="max-w-[490px] text-base leading-7 text-ink/60 lg:justify-self-end">
                The best choice depends on more than a feature list. Start with where you read, how you want to pay and where you want your library to live.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-7">
              {comparisonFactors.map((factor) => (
                <article key={factor.title} className="border-t-2 border-ocean/20 pt-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-ocean">
                    <factor.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ocean-dark">
                    {factor.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-ink/60 sm:text-sm sm:leading-6">{factor.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reader-comparison" className="section-pad bg-paper" aria-labelledby="reader-comparison-heading">
          <div className="site-container">
            <div className="max-w-[850px]">
              <p className="eyebrow text-ocean">Offline reader comparison</p>
              <h2 id="reader-comparison-heading" className="section-title mt-4 text-ocean-dark">
                Three readers, side by side
              </h2>
              <p className="mt-6 max-w-[680px] text-base leading-7 text-ink/60">
                Compare the essentials at a glance, then follow the official product links to confirm current features and subscription rates before choosing.
              </p>
            </div>

            <div className="mt-10">
              <OfflineReaderComparisonTable />
            </div>

            <div className="mt-8 overflow-hidden rounded-[28px] bg-ocean-dark text-white shadow-lift" aria-labelledby="savings-heading">
              <div className="p-6 sm:p-8 lg:p-10">
                <p className="eyebrow text-[#73e0d3]">Three-year savings</p>
                <h3 id="savings-heading" className="mt-4 max-w-[680px] font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  WaveStash Pro vs monthly subscriptions
                </h3>
                <p className="mt-4 max-w-[700px] text-base leading-7 text-white/70">
                  WaveStash Pro costs $19.99 USD once. Here is how that compares with paying either competitor’s listed monthly plan for three years.
                </p>
              </div>

              <div className="grid border-t border-white/15 md:grid-cols-2">
                <article className="p-6 sm:p-8 lg:px-10">
                  <p className="text-sm font-bold text-white/65">WaveStash Pro vs Instapaper</p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-[#73e0d3]">$195.65</p>
                    <p className="text-sm font-bold text-white/70">USD saved</p>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-white/65">
                    $215.64 USD − $19.99 USD = <strong className="text-white">$195.65 USD</strong>
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/50">Instapaper: 36 months × $5.99 USD/month</p>
                </article>

                <article className="border-t border-white/15 p-6 sm:p-8 md:border-l md:border-t-0 lg:px-10">
                  <p className="text-sm font-bold text-white/65">WaveStash Pro vs Readwise Reader</p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-[#73e0d3]">$339.65</p>
                    <p className="text-sm font-bold text-white/70">USD saved</p>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-white/65">
                    $359.64 USD − $19.99 USD = <strong className="text-white">$339.65 USD</strong>
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/50">Readwise Reader: 36 months × $9.99 USD/month</p>
                </article>
              </div>

              <p className="border-t border-white/15 px-6 py-4 text-xs leading-5 text-white/50 sm:px-8 lg:px-10">
                Savings compare WaveStash Pro’s one-time price with 36 months of each listed subscription. Taxes, discounts and future price changes are not included.
              </p>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white" aria-labelledby="wavestash-fit-heading">
          <div className="site-container">
            <div className="max-w-[760px]">
              <p className="eyebrow text-ocean">Where WaveStash fits</p>
              <h2 id="wavestash-fit-heading" className="section-title mt-4 text-ocean-dark">
                Local, offline reading made for Android
              </h2>
              <p className="mt-6 max-w-[650px] text-base leading-7 text-ink/60">
                WaveStash is designed for readers who want to save webpages on Android, find them easily and read offline without creating an account.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-7">
              {waveStashBenefits.map((benefit) => (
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

            <div className="mt-12 rounded-[28px] bg-ocean-dark p-6 text-white shadow-lift sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10">
              <div className="max-w-[650px]">
                <div className="flex items-center gap-2 text-[#73e0d3]">
                  <BadgeCheck className="h-5 w-5" />
                  <p className="eyebrow">Free core. One optional upgrade.</p>
                </div>
                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  Keep reading without a recurring bill.
                </h3>
                <p className="mt-4 text-base leading-7 text-white/70">
                  Saving, offline reading, search and 75,000 free classics are included. WaveStash Pro is $19.99 once for unlimited highlights, notes and listening, plus the full theme gallery.
                </p>
              </div>
              <div className="mt-7 shrink-0 lg:mt-0 lg:text-right">
                <p className="font-display text-5xl font-semibold tracking-[-0.04em]">$19.99</p>
                <p className="mt-1 text-sm font-semibold text-white/60">One-time Pro purchase</p>
                <GooglePlayButton className="mt-5 w-full justify-center bg-white text-ocean-dark shadow-none hover:bg-mist sm:w-auto" />
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad border-t border-ink/10 bg-white" aria-labelledby="compare-faq-heading">
          <div className="site-container grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="eyebrow text-ocean">Comparison questions</p>
              <h2 id="compare-faq-heading" className="section-title mt-4 text-ocean-dark">
                A few things to know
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
              Make room for reading, wherever you are.
            </h2>
            <p className="mx-auto mt-6 max-w-[570px] text-base leading-7 text-white/65">
              Try WaveStash free on Android and build a personal library that is ready when you go offline.
            </p>
            <GooglePlayButton className="mt-8 w-full justify-center bg-white text-ocean-dark shadow-lift hover:bg-mist sm:w-auto" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
