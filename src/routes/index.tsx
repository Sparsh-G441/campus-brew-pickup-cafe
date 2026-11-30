import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ShoppingBag, Plus, MapPin, Clock, Instagram, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartSheet, type Cart } from "@/components/CartSheet";
import { MENU } from "@/lib/menu";
import latte from "@/assets/latte-pour.jpg";
import night from "@/assets/cafe-night.jpg";
import table from "@/assets/table-coffee.jpg";
import barista from "@/assets/barista.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Third Space — Late-night study cafe, open till 1 AM" },
      { name: "description", content: "Honest coffee from ₹60, fast Wi-Fi and a plug at every seat. Order ahead for pickup." },
      { property: "og:title", content: "Third Space — Late-night study cafe" },
      { property: "og:description", content: "Honest coffee from ₹60, open till 1 AM. Order ahead for pickup." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CATS = ["All", "Coffee", "Cold", "Bites"] as const;

function useOpenNow() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const check = () => {
      const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date()));
      setOpen(h >= 8 || h < 3);
    };
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, []);
  return open;
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3">
      <img src="/favicon.svg" alt="" width={40} height={40} className="size-10" />
      <span className="font-display text-2xl">Third Space<span className="text-primary">.</span></span>
    </a>
  );
}

function OpenBadge({ open }: { open: boolean | null }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 font-mono text-xs tracking-[0.2em] uppercase">
      <span className={`size-2 rounded-full ${open === false ? "bg-destructive" : "bg-success"}`} />
      {open === false ? "Closed · opens 12:00 PM" : "OPEN NOW · UNTIL 1:00 AM"}
    </span>
  );
}

function Index() {
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const open = useOpenNow();
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const setQty = (id: string, q: number) => setCart((c) => { const n = { ...c }; if (q <= 0) delete n[id]; else n[id] = Math.min(q, 20); return n; });
  const items = MENU.filter((i) => cat === "All" || i.category === cat);

  return (
    <div id="top" className="min-h-screen">
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <Logo />
          <nav className="hidden gap-10 md:flex">
            {["Menu", "Story", "Gallery", "Visit"].map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="font-medium hover:text-primary">{n}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <Button className="hidden rounded-full px-6 sm:inline-flex" onClick={() => document.getElementById("menu")?.scrollIntoView()}>Order pickup</Button>
            <button aria-label="Open cart" onClick={() => setCartOpen(true)} className="relative grid size-11 place-items-center rounded-full border bg-card">
              <ShoppingBag className="size-5" />
              {count > 0 && <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground">{count}</span>}
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <OpenBadge open={open} />
          <h1 className="mt-8 font-display text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
            <span className="block animate-rise">Between the</span>
            <span className="block animate-rise [animation-delay:120ms]">lecture hall</span>
            <span className="block animate-rise [animation-delay:240ms]"><em className="text-primary">&amp;</em> lights out.</span>
          </h1>
          <p className="mt-8 max-w-lg text-lg text-muted-foreground">Third Space is the late-night study cafe for people with deadlines. Honest coffee from ₹60, fast Wi-Fi, a plug at every seat, and nobody asking you to leave until 1 AM.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" className="h-14 rounded-full px-8 text-base" onClick={() => document.getElementById("menu")?.scrollIntoView()}>Order for pickup <ArrowRight /></Button>
            <Button size="lg" variant="outline" className="h-14 rounded-full px-8 text-base" onClick={() => document.getElementById("story")?.scrollIntoView()}>Why Third Space</Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -top-8 -left-8 z-10 grid size-32 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg">
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow" aria-hidden="true">
              <defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <text className="fill-current font-mono text-[10px] tracking-[3px]"><textPath href="#c">STUDY · SIP · REPEAT · OPEN LATE ·</textPath></text>
            </svg>
            <span className="font-display text-3xl italic">1am</span>
          </div>
          <div className="relative overflow-hidden rounded-t-full rounded-b-2xl shadow-2xl">
            <img src={latte} alt="Milk being poured into a flat white" width={896} height={1152} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-ink/80 to-transparent p-6 text-ink-foreground">
              <div><p className="font-mono text-xs tracking-[0.3em] uppercase opacity-80">Tonight's pour</p><p className="font-display text-2xl">Chikmagalur Flat White</p></div>
              <span className="font-mono">₹180</span>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden bg-ink py-5 text-ink-foreground" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 font-display text-3xl italic">
          {Array.from({ length: 2 }).flatMap((_, k) => ["Fast Wi-Fi", "✦", "Plugs everywhere", "✦", "Open till 1 AM", "✦", "15% student discount", "✦", "Filter coffee ₹60", "✦"].map((t, i) => <span key={`${k}-${i}`} className={t === "✦" ? "text-primary" : ""}>{t}</span>))}
        </div>
      </div>

      <section id="menu" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">The menu</p><h2 className="mt-3 font-display text-5xl">Fuel for the all-nighter.</h2></div>
          <div className="flex flex-wrap gap-2" role="tablist">
            {CATS.map((c) => <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-5 py-2 font-medium transition ${cat === c ? "border-ink bg-ink text-ink-foreground" : "bg-card hover:border-foreground"}`}>{c}</button>)}
          </div>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <article key={i.id} className="flex flex-col rounded-3xl border bg-card p-6">
              <div className="flex items-start justify-between gap-4"><h3 className="font-display text-2xl">{i.name}</h3><span className="font-mono text-lg">₹{i.price}</span></div>
              <p className="mt-2 flex-1 text-muted-foreground">{i.desc}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{i.category}</span>
                <Button size="sm" className="rounded-full" onClick={() => setQty(i.id, (cart[i.id] ?? 0) + 1)} aria-label={`Add ${i.name}`}><Plus /> {cart[i.id] ? `Added (${cart[i.id]})` : "Add"}</Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="story" className="scroll-mt-24 bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:items-center">
          <img src={night} alt="Students studying late at Third Space" width={1280} height={896} loading="lazy" className="rounded-3xl object-cover" />
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">Our story</p>
            <h2 className="mt-3 font-display text-5xl">Built by students who ran out of places to study.</h2>
            <p className="mt-6 text-lg opacity-80">The library closed at 10. The hostel was loud. The 24-hour places charged ₹300 for a coffee. So in 2022 we opened the cafe we wanted: warm lamps, long tables, a socket under every seat and coffee priced for a student budget.</p>
            <p className="mt-4 text-lg opacity-80">We roast with small farms in Chikmagalur, bake every evening and keep the lights on until 1 AM, because the best ideas show up late.</p>
          </div>
        </div>
      </section>

      <section id="gallery" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24">
        <p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">Gallery</p>
        <h2 className="mt-3 font-display text-5xl">A seat is waiting.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <img src={table} alt="Cold brew and croissant on a table" width={1024} height={1024} loading="lazy" className="aspect-square w-full rounded-3xl object-cover" />
          <img src={barista} alt="Barista grinding coffee" width={1024} height={1024} loading="lazy" className="aspect-square w-full rounded-3xl object-cover md:translate-y-10" />
          <img src={latte} alt="Latte art" width={896} height={1152} loading="lazy" className="aspect-square w-full rounded-3xl object-cover" />
        </div>
      </section>

      <section id="visit" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24">
        <div className="grid gap-6 rounded-[2rem] border bg-card p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">Visit</p>
            <h2 className="mt-3 font-display text-5xl">Come by, stay late.</h2>
            <div className="mt-6"><OpenBadge open={open} /></div>
            <ul className="mt-8 space-y-4 text-lg">
              <li className="flex gap-3"><Clock className="mt-1 size-5 shrink-0 text-primary" /> Every day, 12:00 PM – 1:00 AM</li>
              <li className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-primary" /> 12, Near UPES Bidholi Campus, Dehradun, Uttarakhand,&nbsp; 248007</li>
            </ul>
            <Button asChild size="lg" className="mt-8 rounded-full"><a href="https://www.google.com/maps/search/?api=1&query=12+College+Road" target="_blank" rel="noreferrer">Get directions <ArrowRight /></a></Button>
          </div>
          <iframe title="Map to Third Space" src="https://www.google.com/maps?q=12+College+Road&output=embed" loading="lazy" className="h-80 w-full rounded-3xl border md:h-full" />
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <p className="font-display text-4xl sm:text-6xl">Show your student ID, get <em>15% off.</em></p>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-primary-foreground/30 pt-8">
            <span className="font-display text-2xl">Third Space.</span>
            <div className="flex flex-wrap gap-6">
              <a href="tel:+919990101010" className="flex items-center gap-2"><Phone className="size-4" /> +91 99901 01010</a>
              <a href="mailto:hello@thirdspace.cafe" className="flex items-center gap-2"><Mail className="size-4" /> hello@thirdspace.cafe</a>
              <a href="https://instagram.com/thirdspace.cafe" target="_blank" rel="noreferrer" className="flex items-center gap-2"><Instagram className="size-4" /> @thirdspace.cafe</a>
            </div>
          </div>
        </div>
      </footer>

      <CartSheet open={cartOpen} onOpenChange={setCartOpen} cart={cart} setQty={setQty} clear={() => setCart({})} />
    </div>
  );
}
