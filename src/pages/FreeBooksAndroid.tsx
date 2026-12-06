import { useEffect } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Check,
  Download,
  Headphones,
  Highlighter,
  LibraryBig,
  NotebookPen,
  Palette,
  Search,
  Smartphone,
  Sparkles,
  WifiOff,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FreeBooksLibraryPreview } from "@/components/wavestash/FreeBooksLibraryPreview";
import { GOOGLE_PLAY_URL, GooglePlayButton } from "@/components/wavestash/GooglePlayButton";
import { Header } from "@/components/wavestash/Header";
import { SiteFooter } from "@/components/wavestash/SiteFooter";

const PAGE_URL = "https://getwavestash.com/free-books-android";
const PAGE_TITLE = "75,000+ Free Books for Android | WaveStash";
const PAGE_DESCRIPTION =
  "Read 75,000+ free books on Android with WaveStash and Project Gutenberg. Optional Pro adds unlimited offline listening in realistic on-device AI voices.";

const freeLibraryBenefits = [
  {
    icon: Search,
    title: "Discover something worth reading",
    text: "Explore Project Gutenberg’s collection from WaveStash and search for classic novels, authors, and enduring works.",
  },
  {
    icon: LibraryBig,
    title: "Build your own free library",
    text: "Keep downloaded books in your personal Android reading library, alongside your EPUBs and saved web pages.",
  },
  {
    icon: WifiOff,
    title: "Read beyond the signal",
    text: "Once a book is downloaded, you can open and read it without an internet connection—wherever the day takes you.",
  },
];

const steps = [
  {
    icon: Smartphone,
    number: "01",
    title: "Get WaveStash free",
    text: "Download the Android app from Google Play. No account is required to start your library.",
  },
  {
    icon: Search,
    number: "02",
    title: "Find a free book",
    text: "Browse the built-in Project Gutenberg collection and choose from more than 75,000 free eBooks.",
  },
  {
    icon: Download,
    number: "03",
    title: "Download and read",
    text: "Use internet access to download your book, then enjoy it in WaveStash online or offline.",
  },
];

const proExtras = [
  {
    icon: Highlighter,
    title: "Unlimited highlights",
    text: "Keep every passage that matters.",
  },
  {
    icon: NotebookPen,
    title: "Unlimited notes",
    text: "Make room for every thought.",
  },
  {
    icon: Palette,
    title: "16 premium color themes",
    text: "Personalize your reading space.",
  },
];

const faqs = [
  {
    question: "Can I really read free books on Android with WaveStash?",
    answer: "Yes. WaveStash is free to download and includes built-in access to Project Gutenberg’s collection of more than 75,000 free eBooks. You can discover, download, and read those books without buying WaveStash Pro.",
  },
  {
    question: "What is Project Gutenberg?",
    answer: "Project Gutenberg is a library of free eBooks, largely older works for which U.S. copyright has expired. Its collection includes classic novels, poetry, history, philosophy, and more. WaveStash is an independent app and is not affiliated with Project Gutenberg.",
  },
  {
    question: "Do I need WaveStash Pro to access the free books?",
    answer: "No. The Project Gutenberg library and the ability to read your downloaded books are included in the free app. Pro is an optional upgrade for additional features, including unlimited listening.",
  },
  {
    question: "How much does WaveStash Pro cost?",
    answer: "WaveStash Pro costs $19.99 USD as a one-time purchase, not a subscription. It adds unlimited listening, unlimited highlights and notes, and 16 premium color themes. The free book library remains free.",
  },
  {
    question: "How does unlimited offline listening work?",
    answer: "Pro lets you listen to supported books and reading content without listening limits in realistic-sounding, on-device AI voices. Download the voice engine once while connected to the internet. After that one-time download, the voices run on your device, so no internet connection is needed for unlimited listening.",
  },
  {
    question: "Do I need internet access to read or listen offline?",
    answer: "You need internet access to browse and download books and to download the optional Pro voice engine. Once your books and the voice engine are on your device, you can read and enjoy Pro’s unlimited listening without an internet connection.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      about: { "@id": `${PAGE_URL}#app` },
    },
    {
      "@type": "MobileApplication",
      "@id": `${PAGE_URL}#app`,
      name: "WaveStash",
      operatingSystem: "Android",
      applicationCategory: "LifestyleApplication",
      installUrl: GOOGLE_PLAY_URL,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "More than 75,000 free eBooks from Project Gutenberg",
        "Offline book reading on Android",
        "Optional one-time Pro upgrade",
        "Unlimited offline listening with on-device AI voices in Pro",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function FreeBooksAndroid() {
  useEffect(() => {
    const previousTitle = document.title;
    const metadata = [
      { selector: 'meta[name="description"]', content: PAGE_DESCRIPTION },
      { selector: 'link[rel="canonical"]', attribute: "href", content: PAGE_URL },
      { selector: 'meta[property="og:url"]', content: PAGE_URL },
      { selector: 'meta[property="og:title"]', content: PAGE_TITLE },
      { selector: 'meta[property="og:description"]', content: PAGE_DESCRIPTION },
      { selector: 'meta[property="og:image:alt"]', content: "WaveStash free books on Android" },
      { selector: 'meta[name="twitter:title"]', content: PAGE_TITLE },
      { selector: 'meta[name="twitter:description"]', content: PAGE_DESCRIPTION },
    ];
    const previous = metadata.map(({ selector, attribute = "content" }) => {
      const element = document.querySelector<HTMLElement>(selector);
      return { element, attribute, value: element?.getAttribute(attribute) };
    });

    document.title = PAGE_TITLE;
    metadata.forEach(({ selector, attribute = "content", content }) => {
      document.querySelector<HTMLElement>(selector)?.setAttribute(attribute, content);
    });

    const schemaId = "free-books-structured-data";
    document.getElementById(schemaId)?.remove();
    const schema = document.createElement("script");
    schema.id = schemaId;
    schema.type = "application/ld+json";
    schema.text = JSON.stringify(structuredData);
    document.head.appendChild(schema);
    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
      previous.forEach(({ element, attribute, value }) => {
        if (value === null || value === undefined) {
          element?.removeAttribute(attribute);
        } else {
          element?.setAttribute(attribute, value);
        }
      });
      schema.remove();
    };
  }, []);

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-mist">
          <svg
            className="pointer-events-none absolute -right-48 top-4 h-[560px] w-[740px] text-ocean/10"
            viewBox="0 0 700 540"
            fill="none"
            aria-hidden="true"
          >
            <path d="M-10 114C115 19 212 221 345 113s250-61 377 16" stroke="currentColor" strokeWidth="1.4" />
            <path d="M-26 146C99 51 196 253 329 145s250-61 377 16" stroke="currentColor" strokeWidth="1.4" />
            <path d="M-42 178C83 83 180 285 313 177s250-61 377 16" stroke="currentColor" strokeWidth="1.4" />
          </svg>

          <div className="site-container relative grid items-center gap-16 py-14 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20 lg:py-24">
            <div className="relative z-10 max-w-[690px]">
              <div className="hero-enter flex items-center gap-2.5 text-ocean">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm">
                  <BookOpen className="h-4 w-4" />
                </span>
                <p className="eyebrow">Free books for Android</p>
              </div>
              <h1 className="hero-enter hero-enter-delay-1 mt-6 text-balance font-display text-[clamp(3rem,12vw,4.85rem)] font-medium leading-[0.96] tracking-[-0.05em] text-ocean-dark">
                Read 75,000+ free books
                <span className="mt-2 block italic text-ocean">on Android.</span>
              </h1>
              <p className="hero-enter hero-enter-delay-2 mt-7 max-w-[600px] text-base leading-7 text-ink/70 sm:text-lg sm:leading-8">
                WaveStash brings Project Gutenberg’s library of more than 75,000 free eBooks to your Android phone. Find a classic, download it, and start reading—no subscription and no Pro upgrade required.
              </p>
              <div className="hero-enter hero-enter-delay-2 mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <GooglePlayButton label="Download WaveStash free" className="w-full justify-center sm:w-auto" />
                <Button
                  asChild
                  variant="ghost"
                  className="group h-14 rounded-2xl px-5 font-semibold text-ocean-dark hover:bg-white/80"
                >
                  <a href="#free-library">
                    Explore the free library
                    <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                  </a>
                </Button>
              </div>
              <div className="hero-enter hero-enter-delay-3 mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink/60 sm:text-xs">
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-ocean" /> Free to download</span>
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-ocean" /> No account required</span>
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-ocean" /> Offline reading</span>
              </div>
            </div>

            <div className="hero-enter hero-enter-delay-2 relative z-10 px-1 sm:px-8 lg:px-0">
              <FreeBooksLibraryPreview />
            </div>
          </div>
        </section>

        <section id="free-library" className="section-pad bg-white" aria-labelledby="free-library-heading">
          <div className="site-container">
            <div className="grid gap-7 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <p className="eyebrow text-ocean">Project Gutenberg, built in</p>
                <h2 id="free-library-heading" className="section-title mt-4 max-w-[760px] text-ocean-dark">
                  A world of free books. <span className="italic text-ocean">Zero cost for the library.</span>
                </h2>
              </div>
              <div className="lg:justify-self-end">
                <p className="max-w-[490px] text-base leading-7 text-ink/60">
                  From beloved novels to poetry, history, and philosophy, Project Gutenberg offers a remarkable collection of free eBooks. WaveStash gives you a comfortable Android home for discovering and reading them.
                </p>
                <a
                  href="https://www.gutenberg.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold text-ocean hover:text-ocean-dark"
                >
                  Visit Project Gutenberg
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            <div className="mt-11 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-7">
              {freeLibraryBenefits.map((benefit) => (
                <article key={benefit.title} className="border-t-2 border-ocean/20 pt-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-ocean">
                    <benefit.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight text-ocean-dark">{benefit.title}</h3>
                  <p className="mt-3 text-base leading-7 text-ink/60 sm:text-sm sm:leading-6">{benefit.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-9 text-xs leading-5 text-ink/45">WaveStash is an independent app and is not affiliated with Project Gutenberg.</p>
          </div>
        </section>

        <section className="section-pad bg-paper" aria-labelledby="how-free-books-work-heading">
          <div className="site-container">
            <div className="max-w-[760px]">
              <p className="eyebrow text-ocean">From Google Play to your next chapter</p>
              <h2 id="how-free-books-work-heading" className="section-title mt-4 text-ocean-dark">Start reading free in three simple steps</h2>
            </div>
            <ol className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-7">
              {steps.map((step) => (
                <li key={step.number} className="relative rounded-[26px] border border-ocean-dark/10 bg-white p-6 shadow-soft sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-ocean">
                      <step.icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-3xl font-medium text-ocean/30">{step.number}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-ocean-dark">{step.title}</h3>
                  <p className="mt-3 text-base leading-7 text-ink/60 sm:text-sm sm:leading-6">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="pro" className="section-pad bg-white" aria-labelledby="android-pro-heading">
          <div className="site-container">
            <div className="overflow-hidden rounded-[30px] bg-ocean-dark text-white shadow-lift sm:rounded-[36px]">
              <div className="grid lg:grid-cols-[1.12fr_0.88fr]">
                <div className="p-6 sm:p-10 lg:p-12 xl:p-14">
                  <div className="flex items-center gap-2 text-[#73e0d3]">
                    <BadgeCheck className="h-5 w-5" />
                    <p className="eyebrow">Optional WaveStash Pro</p>
                  </div>
                  <h2 id="android-pro-heading" className="mt-5 text-balance font-display text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[3.5rem]">
                    Unlimited listening in realistic, on-device AI voices.
                  </h2>
                  <p className="mt-6 max-w-[650px] text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
                    Give your eyes a rest. Pro turns supported books and reading content into unlimited listening with natural-sounding AI voices that run directly on your Android device.
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                      <Download className="h-6 w-6 text-[#73e0d3]" />
                      <h3 className="mt-4 font-display text-xl font-semibold">Download the voice engine once</h3>
                      <p className="mt-2 text-sm leading-6 text-white/60">Connect to the internet for a single voice-engine download during setup.</p>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                      <WifiOff className="h-6 w-6 text-[#73e0d3]" />
                      <h3 className="mt-4 font-display text-xl font-semibold">Then listen offline, without limits</h3>
                      <p className="mt-2 text-sm leading-6 text-white/60">No internet is needed after setup. Listen as much as you want, wherever you are.</p>
                    </div>
                  </div>

                  <div className="mt-7 flex items-start gap-3 rounded-2xl bg-[#073f59] p-4 text-sm leading-6 text-white/75">
                    <BookOpen className="mt-1 h-5 w-5 shrink-0 text-[#73e0d3]" />
                    <p><strong className="text-white">The books stay free.</strong> Pro is never required to browse, download, or read your Project Gutenberg books.</p>
                  </div>
                </div>

                <div className="bg-[#f2f8f8] p-6 text-ink sm:p-10 lg:p-10 xl:p-12">
                  <div className="flex items-center gap-2 text-ocean">
                    <Sparkles className="h-5 w-5" />
                    <p className="eyebrow">One upgrade. Yours for good.</p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
                    <p className="font-display text-6xl font-semibold leading-none tracking-[-0.05em] text-ocean-dark">$19.99</p>
                    <p className="pb-1 text-sm font-bold text-ink/55">USD, one time</p>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-ocean">No subscription. No recurring bill.</p>

                  <div className="mt-8 border-y border-ink/10 py-6">
                    <div className="flex gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-ocean shadow-sm">
                        <Headphones className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-semibold leading-tight text-ocean-dark">Unlimited offline listening</h3>
                        <p className="mt-1 text-sm leading-6 text-ink/55">Realistic on-device AI voices, with no internet needed after the voice-engine download.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-5">
                    {proExtras.map((extra) => (
                      <div key={extra.title} className="flex items-center gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-ocean shadow-sm">
                          <extra.icon className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-ocean-dark">{extra.title}</h3>
                          <p className="mt-0.5 text-xs leading-5 text-ink/50">{extra.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <GooglePlayButton label="Get WaveStash and explore Pro" className="mt-8 w-full justify-center px-3 text-xs min-[360px]:px-3 min-[360px]:text-xs" />
                  <p className="mt-3 text-center text-[11px] leading-5 text-ink/45">Download free first. The optional Pro upgrade is available in the app.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad border-t border-ink/10 bg-white" aria-labelledby="free-books-faq-heading">
          <div className="site-container grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="eyebrow text-ocean">Free books on Android: FAQs</p>
              <h2 id="free-books-faq-heading" className="section-title mt-4 text-ocean-dark">A few things to know before you read</h2>
              <p className="mt-5 max-w-[400px] text-base leading-7 text-ink/60">Clear answers about the free library, offline reading, and the optional Pro upgrade.</p>
            </div>

            <Accordion type="single" collapsible className="w-full border-t border-ink/10">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`} className="border-ink/10">
                  <AccordionTrigger className="gap-4 py-5 text-left font-display text-xl font-semibold leading-snug text-ocean-dark hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-[680px] pr-8 text-base leading-7 text-ink/60">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="relative overflow-hidden bg-ocean-dark py-16 text-center text-white sm:py-24">
          <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full text-white/10" viewBox="0 0 1440 400" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M-90 284c190-160 331 105 522-31s312-73 480 28 334-29 576-140" stroke="currentColor" strokeWidth="1.2" />
            <path d="M-90 316c190-160 331 105 522-31s312-73 480 28 334-29 576-140" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <div className="site-container relative">
            <BookOpen className="mx-auto h-12 w-12 text-[#73e0d3]" strokeWidth={1.5} />
            <h2 className="mx-auto mt-7 max-w-[790px] text-balance font-display text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">Your next favorite book could be free.</h2>
            <p className="mx-auto mt-6 max-w-[600px] text-base leading-7 text-white/70">Get WaveStash on Android and explore more than 75,000 free eBooks from Project Gutenberg. No Pro upgrade required.</p>
            <GooglePlayButton label="Download WaveStash free" className="mt-8 w-full justify-center bg-white text-ocean-dark shadow-lift hover:bg-mist sm:w-auto" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
