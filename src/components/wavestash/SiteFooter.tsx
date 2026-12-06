import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="bg-ocean-dark text-white">
      <div className="site-container border-t border-white/15 py-9">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <a href="/#top" className="flex w-fit items-center gap-3 rounded-xl">
            <img src={`${import.meta.env.BASE_URL}images/wavestash-icon.png`} alt="" className="h-10 w-10 rounded-xl" />
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight">WaveStash</p>
              <p className="text-[10px] text-white/50">Your private read-it-later library.</p>
            </div>
          </a>
          <nav className="flex flex-wrap gap-x-5 gap-y-1 text-base font-semibold text-white/60 sm:gap-x-6 sm:gap-y-3 sm:text-xs" aria-label="Footer navigation">
            <a href="/#how-it-works" className="flex min-h-11 items-center rounded hover:text-white sm:min-h-0">How it works</a>
            <a href="/#reading" className="flex min-h-11 items-center rounded hover:text-white sm:min-h-0">Reading</a>
            <a href="/#more-than-articles" className="flex min-h-11 items-center rounded hover:text-white sm:min-h-0">More than articles</a>
            <a href="/#pro" className="flex min-h-11 items-center rounded hover:text-white sm:min-h-0">Pro</a>
            <Link to="/free-books-android" className="flex min-h-11 items-center rounded hover:text-white sm:min-h-0">
              Free books for Android
            </Link>
            <Link to="/pocket" className="flex min-h-11 items-center rounded hover:text-white sm:min-h-0">
              Pocket alternative
            </Link>
            <Link to="/compare-offline-readers" className="flex min-h-11 items-center rounded hover:text-white sm:min-h-0">
              Compare offline readers
            </Link>
            <a
              href="https://fundydevx.github.io/wavestashprivacypolicy/"
              target="_blank"
              rel="noreferrer"
              className="group flex min-h-11 items-center gap-1 rounded hover:text-white sm:min-h-0"
            >
              Privacy <ArrowUpRight className="h-3 w-3" />
            </a>
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-[10px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} WaveStash. Save something worth reading.</p>
          <p>Offline web reading, thoughtfully made for Android.</p>
        </div>
      </div>
    </footer>
  );
}
