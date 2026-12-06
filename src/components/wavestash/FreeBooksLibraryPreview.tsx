import { BookOpen, Check, Search, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";

const books = [
  {
    title: "Pride & Prejudice",
    shortTitle: "Pride & Prejudice",
    author: "Jane Austen",
    coverClass: "bg-[#1c5960] text-[#fff8e8]",
  },
  {
    title: "Jane Eyre",
    shortTitle: "Jane Eyre",
    author: "Charlotte Brontë",
    coverClass: "bg-[#985148] text-[#fff8e8]",
  },
  {
    title: "The Time Machine",
    shortTitle: "The Time Machine",
    author: "H. G. Wells",
    coverClass: "bg-[#d2a34e] text-[#173b4b]",
  },
];

function BookCover({
  title,
  author,
  className,
}: {
  title: string;
  author: string;
  className: string;
}) {
  return (
    <div className={cn("flex aspect-[0.66] flex-col rounded-r-lg border-l-[3px] border-black/20 p-2.5 shadow-md", className)}>
      <div className="flex h-full flex-col border border-current/30 px-1.5 py-2">
        <span className="text-[6px] font-bold uppercase tracking-[0.18em] opacity-75">A classic</span>
        <span className="mt-3 font-display text-[0.9rem] font-semibold leading-[0.95] min-[360px]:text-base">{title}</span>
        <span className="mt-auto text-[6px] font-bold uppercase leading-3 tracking-[0.08em] opacity-80">{author}</span>
      </div>
    </div>
  );
}

export function FreeBooksLibraryPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div className="absolute -inset-8 rounded-full border border-ocean/10" aria-hidden="true" />
      <div className="absolute -inset-16 hidden rounded-full border border-ocean/10 sm:block" aria-hidden="true" />

      <div className="relative rounded-[38px] border-[6px] border-[#082c43] bg-[#082c43] p-1 shadow-phone">
        <div
          role="img"
          aria-label="Preview of the WaveStash free book library on Android, featuring Pride and Prejudice, Jane Eyre, and The Time Machine from Project Gutenberg"
          className="overflow-hidden rounded-[29px] bg-[#f6f8f7] px-5 pb-6 pt-5 text-ink"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-ocean" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-ocean">Free library</span>
            </div>
            <span className="rounded-full bg-[#e0f2ef] px-2.5 py-1 text-[9px] font-bold text-[#216c5e]">$0 for books</span>
          </div>

          <p className="mt-5 font-display text-[2.15rem] font-semibold leading-none tracking-[-0.04em] text-ocean-dark">Find your next classic.</p>
          <p className="mt-2 text-[11px] font-medium text-ink/55">Project Gutenberg · 75,000+ free eBooks</p>

          <div className="mt-5 flex h-11 items-center gap-2 rounded-xl border border-ocean-dark/10 bg-white px-3 text-[11px] text-ink/45 shadow-sm">
            <Search className="h-4 w-4 text-ocean" />
            Search free books and authors
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2.5">
            {books.map((book) => (
              <div key={book.title} className="min-w-0">
                <BookCover title={book.shortTitle} author={book.author} className={book.coverClass} />
                <p className="mt-2 truncate text-[9px] font-bold text-ink">{book.title}</p>
                <p className="mt-0.5 flex items-center gap-1 text-[8px] font-semibold text-ocean">
                  <Check className="h-2.5 w-2.5" /> Free
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-ocean-dark/10 bg-white p-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-ocean">
              <WifiOff className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-ocean-dark">Downloaded books stay ready</p>
              <p className="mt-1 text-[9px] leading-4 text-ink/50">Read your library even when you’re offline.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -right-2 top-24 rounded-2xl border border-ocean/10 bg-white px-3.5 py-3 shadow-lift sm:-right-7">
        <p className="font-display text-2xl font-semibold leading-none text-ocean">75,000+</p>
        <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-ink/50">Free eBooks</p>
      </div>
    </div>
  );
}
