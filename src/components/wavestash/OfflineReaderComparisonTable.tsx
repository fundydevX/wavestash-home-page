import { ArrowUpRight, Info } from "lucide-react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const products = [
  {
    name: "WaveStash",
    platform: "Android",
    offline: "Saved pages and books on your device",
    pricing: "Free core; Pro is $19.99 once",
    threeYearCost: "Free: $0 · Pro: $19.99 × 1 = $19.99",
    account: "No account; your library stays on your device",
  },
  {
    name: "Stiva",
    href: "https://stiva.app/",
    platform: "Apple devices",
    offline: "Offline article reading",
    pricing: "See Stiva’s current pricing",
    threeYearCost: "Current plan price × 3 years",
    account: "See current sync and storage details",
  },
  {
    name: "Instapaper",
    href: "https://www.instapaper.com/",
    platform: "Web, iOS and Android",
    offline: "Offline reading in mobile apps",
    pricing: "Free and Premium options",
    threeYearCost: "Free: $0 · Premium: current price × 3 years",
    account: "Account-based library",
  },
  {
    name: "Readwise Reader",
    href: "https://readwise.io/read",
    platform: "Web, iOS and Android",
    offline: "Offline reading in mobile apps",
    pricing: "Readwise subscription",
    threeYearCost: "Current subscription price × 3 years",
    account: "Readwise account and synced library",
  },
  {
    name: "Matter",
    href: "https://getmatter.com/",
    platform: "Apple devices and web",
    offline: "Offline reading in mobile apps",
    pricing: "Free and Premium options",
    threeYearCost: "Free: $0 · Premium: current price × 3 years",
    account: "Matter account and synced library",
  },
];

const rows = [
  { label: "Platforms", key: "platform" },
  { label: "Offline reading", key: "offline" },
  { label: "Pricing", key: "pricing" },
  { label: "Three-year cost", key: "threeYearCost" },
  { label: "Account & library", key: "account" },
] as const;

export function OfflineReaderComparisonTable() {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink/50 sm:hidden">
        Swipe to compare all five readers
      </p>
      <div className="overflow-hidden rounded-[24px] border border-ocean-dark/10 bg-white shadow-soft">
        <Table className="min-w-[1040px] table-fixed">
          <TableCaption className="bg-white px-5 pb-5 pt-4 text-left text-xs leading-5 text-ink/55">
            For subscriptions, multiply the current annual price by 3 or the monthly price by 36. Taxes, discounts and future price changes are not included. Features and plans can change; visit each provider’s official site for current details.
          </TableCaption>
          <TableHeader className="bg-ocean-dark">
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="w-[150px] px-5 py-5 text-xs font-bold uppercase tracking-[0.14em] text-white/65">
                Reader feature
              </TableHead>
              {products.map((product, index) => (
                <TableHead
                  key={product.name}
                  scope="col"
                  className={cn(
                    "px-5 py-5 font-display text-xl font-semibold text-white",
                    index === 0 && "bg-ocean",
                  )}
                >
                  {product.href ? (
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-md hover:text-[#9cf3e9]"
                    >
                      {product.name}
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      <span className="sr-only">(official site, opens in a new tab)</span>
                    </a>
                  ) : (
                    product.name
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.key} className="border-ink/10 hover:bg-paper/70">
                <TableHead scope="row" className="px-5 py-5 align-top text-sm font-bold leading-6 text-ocean-dark">
                  {row.label}
                </TableHead>
                {products.map((product, index) => (
                  <TableCell
                    key={product.name}
                    className={cn(
                      "px-5 py-5 align-top text-sm leading-6 text-ink/65",
                      index === 0 && "bg-mist font-semibold text-ocean-dark",
                    )}
                  >
                    {product[row.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-ocean/15 bg-mist px-5 py-4 text-sm leading-6 text-ink/65">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-ocean" />
        <p>
          Save or download your reading before going offline. With WaveStash, saving webpages and downloading content requires internet access; your saved library is then ready offline.
        </p>
      </div>
    </div>
  );
}
