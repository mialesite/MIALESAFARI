import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { MEDIA } from "@/lib/media";

export const metadata: Metadata = {
  title: "Photo credits",
  description:
    "Every photograph on this site and where it came from. Frames supplied by Miale are recorded as the company's own; Wikimedia Commons images are credited to their authors under the terms each licence requires.",
};

const commons = MEDIA.filter((a) => a.kind === "wikimedia-commons");
const operator = MEDIA.filter((a) => a.kind === "operator-photography");
const published = MEDIA.filter((a) => a.kind === "miale-original");
const heldBack = MEDIA.filter((a) => a.kind === "miale-team");

function commonsUrl(file: string) {
  return `https://commons.wikimedia.org/wiki/${encodeURIComponent(file)}`;
}

export default function PhotoCreditsPage() {
  return (
    <main className="min-h-screen bg-safari-white">
      <Navbar />

      <header className="pt-40 pb-16 px-6 md:px-12 lg:px-24 border-b border-safari-sand/40">
        <div className="max-w-[1400px] mx-auto">
          <span className="text-[10px] font-space font-bold uppercase tracking-[0.4em] text-secondary mb-4 block">
            Attribution
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-primary leading-[0.95] tracking-tighter mb-6">
            Photo <span className="italic font-light">Credits</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-3xl">
            Wildlife and landscape photography carries the name of the person who waited for it. Most frames on this
            site were supplied by Miale itself. Where an image is borrowed from somewhere else, that photographer is
            credited below with the licence the file carries, and linked back to the original page so anyone can
            verify it.
          </p>
        </div>
      </header>

      <section className="py-16 md:py-20 px-6 md:px-12 lg:px-24 bg-safari-charcoal text-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-12">
            <span className="text-[10px] font-space font-bold uppercase tracking-[0.4em] text-secondary mb-4 block">
              The company&rsquo;s own
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white">
              Miale originals <span className="italic font-light text-white/55">({published.length})</span>
            </h2>
            <p className="text-sm text-white/60 font-light leading-relaxed mt-3 max-w-3xl">
              These frames were handed over by Miale on 1 and 2 December 2026 and are used on the opening screen, on
              the expedition cards and in the archive band above the enquiry form. There is no licence between the
              company and this site for them, and no third party needs to be credited. A byline for whoever shot them
              can be added as soon as the desk confirms it.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {published.map((asset) => (
              <figure
                key={asset.id}
                className="group rounded-[1.25rem] md:rounded-[1.5rem] overflow-hidden bg-white/[0.04] ring-1 ring-white/10"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    loading="lazy"
                    quality={70}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) min(25vw - 60px, 338px), (min-width: 768px) calc(33.333vw - 43px), (min-width: 640px) calc(50vw - 32px), calc(50vw - 30px)"
                  />
                </div>
                <figcaption className="p-4 text-[11px] md:text-xs text-white/55 font-light leading-snug">
                  {asset.alt}
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="text-sm text-white/50 font-light leading-relaxed mt-10 max-w-3xl border-t border-white/10 pt-6">
            A further {heldBack.length} frames from the same two batches show the people behind the camera. They are
            registered in the library so the archive stays whole, and are deliberately not published anywhere on this
            site.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-primary">
                Wikimedia Commons <span className="italic font-light">({commons.length})</span>
              </h2>
              <p className="text-sm text-muted-foreground font-light mt-2 max-w-2xl">
                Each file below is reused under its own free licence. Follow the link to the source page for the
                full licence text and any share-alike obligations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* The phone branch stops at 340px, not the honest 342: at DPR 3 the
                extra two pixels push the request from the 1024 rung to 1280,
                which is 30% more bytes for 6% more detail. */}
            {commons.map((asset) => (
              <article
                key={asset.id}
                className="group bg-white rounded-[1.75rem] border border-safari-sand/40 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    loading="lazy"
                    quality={70}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) min(33.333vw - 80px, 451px), (min-width: 768px) calc(50vw - 60px), (min-width: 640px) calc(50vw - 36px), min(calc(100vw - 48px), 340px)"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-safari-green/75 border border-white/15 backdrop-blur-md text-white text-[9px] font-space font-bold uppercase tracking-widest">
                    {asset.license}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-light text-muted-foreground leading-relaxed mb-4">{asset.alt}</p>
                  <div className="mt-auto space-y-1.5">
                    <p className="text-[10px] font-space font-bold uppercase tracking-[0.2em] text-primary">
                      {asset.author}
                    </p>
                    <Link
                      href={commonsUrl(asset.wikimediaFile!)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] text-secondary hover:text-accent transition-colors underline underline-offset-4 decoration-secondary/40"
                    >
                      {asset.wikimediaFile}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 md:px-12 lg:px-24 bg-white border-y border-safari-sand/30">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">
            The earlier archive <span className="italic font-light">({operator.length})</span>
          </h2>
          <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-3xl mb-10">
            The earlier frames in the archive reached us without a record of who shot them or where. They are served
            from our own storage, are not separately licensed, and are used here to describe the places and animals
            Miale itineraries visit. Names will be added to this list as the desk confirms them.
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-2">
            {operator.map((asset) => (
              <div key={asset.id} className="relative aspect-square rounded-xl overflow-hidden bg-safari-sand/20" title={asset.alt}>
                {/*
                  Sixty-plus of these sit on one page, so the hint is worth
                  writing against the measured box: nine columns inside lg:px-24
                  leave 132px at 1440, while the old 16vw asked for 230 and put
                  every thumbnail on the 640 rung for pixels nobody displays.
                  The 148px ceiling is where the 1400px container stops growing.
                  On a phone the honest box is 109px, and 109 x 3 lands just past
                  the 320 rung, so 72 tiles would step up to 420 and cost 452 KB
                  for pixels a thumbnail this small cannot show. The last branch
                  is capped at 105px to keep them on 320.
                */}
                <Image
                  src={asset.src}
                  alt={asset.alt}
                  fill
                  loading="lazy"
                  quality={70}
                  className="object-cover"
                  sizes="(min-width: 1024px) min(11.111vw - 28px, 148px), (min-width: 768px) calc(16.667vw - 23px), (min-width: 640px) calc(25vw - 18px), min(calc(33.333vw - 21px), 105px)"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-12 lg:px-24">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-2xl font-serif text-primary mb-4">Marks and identity</h2>
          <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-3xl">
            The Miale wordmark is the company&rsquo;s own artwork. Nothing on this page grants a licence to the
            Miale name, logo or trade dress. Questions about an image can go to the Arusha desk at{" "}
            <a
              href="mailto:hello@mialesafari.com"
              className="text-secondary underline underline-offset-4 decoration-secondary/40"
            >
              hello@mialesafari.com
            </a>
            .
          </p>
          <Link
            href="/"
            className="inline-block mt-10 text-[10px] font-space font-bold uppercase tracking-[0.3em] text-primary border-b border-secondary pb-1 hover:text-secondary transition-colors"
          >
            Back to the beginning
          </Link>
        </div>
      </section>
    </main>
  );
}
