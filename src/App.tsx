import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  Database,
  Check,
  Landmark,
  Languages,
  Library,
  Mail,
  Menu,
  Plug,
  RefreshCw,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react"

import { Logo, LogoMark } from "@/components/logo"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  CAPABILITIES,
  FAQS,
  JOURNEY,
  MODES,
  NAV,
  PROMISES,
  SECTORS,
  SECTOR_STRIP,
  SITE,
} from "@/content"
import { cn } from "@/lib/utils"

const ICONS: Record<string, LucideIcon> = {
  plug: Plug,
  sliders: SlidersHorizontal,
  refresh: RefreshCw,
  sparkles: Sparkles,
  bot: Bot,
  library: Library,
  languages: Languages,
  shield: ShieldCheck,
  server: Server,
  activity: Activity,
  database: Database,
}

const ctaHref = `mailto:${SITE.email}?subject=${encodeURIComponent("Discovery call — mindsintheloop")}`

function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  center = false,
}: {
  eyebrow: string
  title: React.ReactNode
  intro?: string
  id: string
  center?: boolean
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <p className="mb-3 text-xs font-bold tracking-[0.2em] text-primary uppercase">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-extrabold tracking-tight text-sky-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#top" aria-label="mindsintheloop home">
          <Logo />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-sky-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className={cn(buttonVariants({ size: "lg" }), "hidden rounded-full px-5 shadow-lg shadow-primary/25 sm:inline-flex")}>
            Talk to an engineer
          </a>
          <Sheet>
            <SheetTrigger
              className={cn(buttonVariants({ variant: "outline", size: "icon-lg" }), "rounded-full lg:hidden")}
              aria-label="Open menu"
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-6">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo className="mb-8" />
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {NAV.map((n) => (
                  <SheetClose
                    key={n.href}
                    render={<a href={n.href} />}
                    nativeButton={false}
                    className="rounded-lg px-3 py-2.5 text-base font-medium text-sky-ink hover:bg-secondary"
                  >
                    {n.label}
                  </SheetClose>
                ))}
              </nav>
              <a href="#contact" className={cn(buttonVariants({ size: "lg" }), "mt-6 w-full rounded-full")}>
                Talk to an engineer
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function LoopVisual() {
  const nodes = [
    { label: "Idea", cls: "top-[6%] left-1/2 -translate-x-1/2" },
    { label: "Prototype", cls: "top-1/2 right-[-2%] -translate-y-1/2" },
    { label: "Production", cls: "bottom-[6%] left-1/2 -translate-x-1/2" },
    { label: "Human review", cls: "top-1/2 left-[-4%] -translate-y-1/2" },
  ]
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]" aria-hidden>
      <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-sky-200/70 via-white to-cyan-100/70 shadow-[0_30px_80px_-20px] shadow-primary/30" />
      <div className="absolute inset-[8%] animate-orbit rounded-full border-2 border-dashed border-primary/30" />
      <div className="absolute inset-[22%] animate-orbit-rev rounded-full border border-iris/30">
        <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-sand shadow-[0_0_0_6px] shadow-sand/25" />
        <span className="absolute -bottom-1.5 left-1/2 size-3 rounded-full bg-lagoon shadow-[0_0_0_6px] shadow-lagoon/25" />
      </div>
      <div className="absolute inset-[34%] grid place-items-center rounded-full bg-white shadow-xl shadow-primary/20">
        <LogoMark className="w-3/4" />
      </div>
      {nodes.map((n) => (
        <span
          key={n.label}
          className={cn(
            "absolute rounded-full border border-white bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-sky-ink shadow-md shadow-primary/15 backdrop-blur sm:text-sm",
            n.cls,
          )}
        >
          {n.label}
        </span>
      ))}
      <div className="absolute right-[2%] top-[14%] hidden animate-float rounded-2xl border border-white bg-white/95 p-3 text-left shadow-lg shadow-primary/15 sm:block">
        <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">MCP</p>
        <p className="flex items-center gap-1.5 text-sm font-bold text-sky-ink">
          <span className="size-2 rounded-full bg-emerald-500" /> Tools connected
        </p>
      </div>
      <div className="absolute bottom-[14%] left-[0%] hidden animate-float rounded-2xl border border-white bg-white/95 p-3 text-left shadow-lg shadow-primary/15 [animation-delay:1.5s] sm:block">
        <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Language</p>
        <p className="text-sm font-bold text-sky-ink">
          Multilingual · RTL ready
        </p>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 -right-32 size-[520px] rounded-full bg-sky-300/40 blur-3xl" />
      <div className="absolute top-40 -left-40 size-[420px] rounded-full bg-cyan-200/50 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-16 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pt-24 lg:pb-28">
        <div>
          <Badge variant="outline" className="mb-6 h-auto gap-2 rounded-full border-primary/25 bg-white/80 px-3 py-1.5 text-xs font-semibold text-sky-ink">
            <span className="size-1.5 rounded-full bg-sand" />
            Humans in the loop · AI in production
          </Badge>
          <h1 id="hero-title" className="text-4xl leading-[1.05] font-extrabold tracking-tight text-sky-ink sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            AI engineers who join your mission and <span className="text-gradient">ship it to production.</span>
          </h1>
          <p className="hero-summary mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            mindsintheloop provides senior AI and software engineers to government and enterprise teams around the
            world — across North America, Europe, the Middle East, Africa and Asia-Pacific. They build alongside your
            hiring team, or take the work end-to-end on their own.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-7 text-base shadow-xl shadow-primary/30")}>
              Book a discovery call <ArrowRight data-icon="inline-end" />
            </a>
            <a href="#engage" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full bg-white/70 px-7 text-base")}>
              See how we engage
            </a>
          </div>
          <ul className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 text-sm font-medium text-sky-ink/80">
            {["Embedded or independent", "Public & private sector", "Remote-first, every time zone", "Cloud, private or on-prem"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-primary/12 text-primary">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <LoopVisual />
      </div>
    </section>
  )
}

function SectorMarquee() {
  const items = [...SECTOR_STRIP, ...SECTOR_STRIP]
  return (
    <section aria-label="Industries we serve" className="border-y border-primary/10 bg-white/70 py-5">
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max animate-marquee gap-10">
          {items.map((s, i) => (
            <li key={i} aria-hidden={i >= SECTOR_STRIP.length} className="flex items-center gap-10 text-sm font-semibold whitespace-nowrap text-sky-ink/60">
              {s}
              <span className="size-1.5 rotate-45 bg-primary/40" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Promises() {
  return (
    <section aria-label="Why mindsintheloop" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PROMISES.map((p, i) => (
          <div key={p.title} className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
            <span className="text-sm font-extrabold text-primary/50">0{i + 1}</span>
            <h3 className="mt-3 text-lg font-bold text-sky-ink">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Engage() {
  return (
    <section aria-labelledby="engage-title" id="engage" className="relative bg-gradient-to-b from-secondary/70 to-background py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          id="engage-title"
          eyebrow="How we engage"
          title={
            <>
              Inside your team, or <span className="text-gradient">out ahead of it.</span>
            </>
          }
          intro="Every mindsintheloop engagement is staffed by engineers. Choose how closely they work with your people — and switch as your organisation grows."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {MODES.map((m, i) => (
            <Card
              key={m.id}
              id={m.id}
              className={cn(
                "relative gap-0 overflow-hidden rounded-3xl border-0 py-0 shadow-xl ring-0",
                i === 1 ? "bg-sky-ink text-white shadow-sky-ink/25" : "bg-white shadow-primary/10",
              )}
            >
              {i === 1 && <div className="geo-pattern absolute inset-0 opacity-70" />}
              <CardHeader className="relative px-7 pt-8">
                <p className={cn("text-xs font-bold tracking-[0.2em] uppercase", i === 1 ? "text-sky-300" : "text-primary")}>{m.kicker}</p>
                <CardTitle className={cn("mt-2 text-2xl font-extrabold", i === 1 ? "text-white" : "text-sky-ink")}>
                  <h3>{m.title}</h3>
                </CardTitle>
                <CardDescription className={cn("mt-2 text-base leading-relaxed", i === 1 ? "text-white/75" : "")}>
                  {m.summary}
                </CardDescription>
              </CardHeader>
              <CardContent className="relative px-7 pt-6 pb-8">
                <Separator className={i === 1 ? "bg-white/15" : ""} />
                <ul className="mt-6 space-y-3.5">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed">
                      <Check className={cn("mt-0.5 size-4 shrink-0", i === 1 ? "text-sand" : "text-primary")} strokeWidth={3} />
                      <span className={i === 1 ? "text-white/90" : "text-sky-ink/85"}>{p}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function Capabilities() {
  const featured = CAPABILITIES.filter((c) => c.featured)
  const rest = CAPABILITIES.filter((c) => !c.featured)
  return (
    <section aria-labelledby="cap-title" id="capabilities" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeading
        id="cap-title"
        eyebrow="Capabilities"
        title={
          <>
            Everything it takes to move AI <span className="text-gradient">from whiteboard to workload.</span>
          </>
        }
        intro="We don't sell tools. We bring the engineering capability to design, build, secure and run AI systems that your organisation can trust — whatever stack you choose."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {featured.map((c) => {
          const Icon = ICONS[c.icon]
          return (
            <article
              key={c.title}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[oklch(0.58_0.19_258)] to-iris p-[1.5px] shadow-xl shadow-primary/20"
            >
              <div className="relative h-full rounded-[calc(1.5rem-1.5px)] bg-white p-7">
                <div className="absolute -top-16 -right-16 size-40 rounded-full bg-sky-100 transition-transform duration-500 group-hover:scale-125" />
                <span className="relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-iris text-white shadow-lg shadow-primary/30">
                  <Icon className="size-6" />
                </span>
                <h3 className="relative mt-6 text-xl font-extrabold text-sky-ink">{c.title}</h3>
                <p className="relative mt-3 text-[15px] leading-relaxed text-muted-foreground">{c.text}</p>
                <div className="relative mt-5 flex flex-wrap gap-2">
                  {c.tags?.map((t) => (
                    <Badge key={t} variant="secondary" className="rounded-full px-2.5 font-semibold">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <div className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-primary/10 bg-primary/10 sm:grid-cols-2 lg:grid-cols-4">
        {rest.map((c) => {
          const Icon = ICONS[c.icon]
          return (
            <article key={c.title} className="bg-white p-6 transition-colors hover:bg-sky-50/80">
              <Icon className="size-6 text-primary" />
              <h3 className="mt-4 font-bold text-sky-ink">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section aria-labelledby="journey-title" id="journey" className="relative overflow-hidden bg-sky-ink py-24 text-white">
      <div className="geo-pattern absolute inset-0 opacity-60" />
      <div className="absolute -top-32 left-1/3 size-[480px] rounded-full bg-primary/40 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-bold tracking-[0.2em] text-sky-300 uppercase">Idea to production</p>
          <h2 id="journey-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Five deliberate steps. <span className="text-sand">One accountable team.</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            A clear route from first conversation to a system your people rely on — with human review built into every
            stage, not bolted on at the end.
          </p>
        </div>
        <ol className="mt-14 grid gap-4 md:grid-cols-5">
          {JOURNEY.map((j) => (
            <li key={j.step} className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur">
              <span className="text-4xl font-extrabold text-sky-300/80">{j.step}</span>
              <h3 className="mt-4 text-xl font-bold">{j.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{j.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Sectors() {
  const cols = [
    { ...SECTORS.public, Icon: Landmark, accent: "from-primary to-iris" },
    { ...SECTORS.private, Icon: Building2, accent: "from-lagoon to-primary" },
  ]
  return (
    <section aria-labelledby="sectors-title" id="sectors" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeading
        id="sectors-title"
        eyebrow="Who we serve"
        title={
          <>
            Built for <span className="text-gradient">ambitious programmes, anywhere.</span>
          </>
        }
        intro="From national transformation initiatives to fast-moving private companies, we serve organisations worldwide — wherever your teams, users and data happen to be."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {cols.map(({ title, intro, points, Icon, accent }) => (
          <div key={title} className="rounded-3xl border border-primary/10 bg-white p-8 shadow-lg shadow-primary/5 lg:p-10">
            <span className={cn("grid size-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg shadow-primary/25", accent)}>
              <Icon className="size-7" />
            </span>
            <h3 className="mt-6 text-2xl font-extrabold text-sky-ink">{title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{intro}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex gap-2.5 rounded-2xl bg-secondary/70 px-4 py-3 text-sm font-medium text-sky-ink">
                  <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section aria-labelledby="faq-title" id="faq" className="bg-gradient-to-b from-background to-secondary/70 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            title="Questions leaders ask us first."
            intro="Straight answers about our engineers, how we work and what we build. Can't find yours? Ask an engineer directly."
          />
          <a href={ctaHref} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-8 h-11 rounded-full bg-white px-6")}>
            <Mail data-icon="inline-start" /> {SITE.email}
          </a>
        </div>
        <Accordion className="rounded-3xl border border-primary/10 bg-white px-6 py-2 shadow-lg shadow-primary/5 sm:px-8">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="faq-item">
              <AccordionTrigger className="py-5 text-base font-bold text-sky-ink hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                <p>{f.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section aria-labelledby="contact-title" id="contact" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-[oklch(0.55_0.19_258)] to-iris px-8 py-16 text-white shadow-2xl shadow-primary/30 sm:px-14 lg:py-20">
        <div className="geo-pattern absolute inset-0" />
        <div className="absolute -right-24 -bottom-24 size-96 rounded-full bg-lagoon/40 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 id="contact-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Have an AI idea that deserves to be real?
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              Tell us what you want to build and how your team works today. An engineer — not a salesperson — will reply
              with a practical next step, usually within one business day.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={ctaHref} className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "h-12 rounded-full bg-white px-7 text-base text-sky-ink")}>
                Book a discovery call <ArrowRight data-icon="inline-end" />
              </a>
              <a href={`mailto:${SITE.email}`} className="inline-flex h-12 items-center gap-2 rounded-full px-4 font-semibold text-white/90 hover:text-white">
                <Mail className="size-4" /> {SITE.email}
              </a>
            </div>
          </div>
          <div className="hidden justify-center lg:flex">
            <div className="grid size-56 animate-float place-items-center rounded-full bg-white/95 shadow-2xl">
              <LogoMark className="w-36" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            AI and software engineers for government and enterprise teams worldwide. Embedded with your people or
            delivering independently — always with humans in the loop.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-bold text-sky-ink">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-primary">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-bold text-sky-ink">Serving</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            North America · Europe · Middle East · Africa · Asia-Pacific — remote-first, worldwide
          </p>
          <a href={`mailto:${SITE.email}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
            {SITE.email}
          </a>
        </div>
      </div>
      <div className="border-t border-primary/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} mindsintheloop. All rights reserved.</p>
          <p>{SITE.domain} — minds in the loop, humans in the loop.</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <SectorMarquee />
        <Promises />
        <Engage />
        <Capabilities />
        <Journey />
        <Sectors />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
