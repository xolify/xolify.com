import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  FileSearch,
  Gauge,
  Hammer,
  Network,
  ShieldCheck,
} from "lucide-react"

import { Cube, Logo } from "@/components/logo"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const CONTACT = "mailto:hello@xolify.com"

const products = [
  {
    icon: FileSearch,
    name: "Xolify Docs",
    status: "Available",
    body: "Private document intelligence. Extraction, classification and search over your documents, with models that run where your data already lives.",
  },
  {
    icon: Network,
    name: "Xolify Agents",
    status: "Private beta",
    body: "Agents for the operational work no one wants to do, with the guardrails, audit trails and approvals the work actually needs.",
  },
  {
    icon: Gauge,
    name: "Xolify Evals",
    status: "Coming soon",
    body: "Continuous evaluation for LLM systems. Know when quality slips before your customers tell you.",
  },
]

const services = [
  {
    icon: Compass,
    title: "Strategy",
    body: "Where AI earns its keep in your business, and where it doesn't. A short, candid engagement that ends in a plan.",
  },
  {
    icon: Hammer,
    title: "Build",
    body: "Production LLM applications, retrieval systems and agents, built by engineers who have shipped them before.",
  },
  {
    icon: ShieldCheck,
    title: "Operate",
    body: "Evaluation, monitoring, cost control and governance, so the system you launched is still the one you trust a year later.",
  },
]

const approach = [
  ["Assess", "We start with the problem, the data and the constraints. Not with the model."],
  ["Prototype", "A working system against real inputs within weeks, measured from day one."],
  ["Harden", "Security, evaluation, failure modes and cost. The unglamorous part, done properly."],
  ["Hand over", "Documented, observable and yours. We stay on only if you want us to."],
]

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs tracking-widest text-brand uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {body && <p className="mt-4 text-muted-foreground text-balance">{body}</p>}
    </div>
  )
}

export default function Home() {
  return (
    <>
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <a href="#" aria-label="Xolify home">
            <Logo />
          </a>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#products" className="transition-colors hover:text-foreground">Products</a>
            <a href="#services" className="transition-colors hover:text-foreground">Services</a>
            <a href="#approach" className="transition-colors hover:text-foreground">Approach</a>
          </nav>
          <a href={CONTACT} className={cn(buttonVariants({ size: "sm" }), "px-3")}>
            Get in touch
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
          <Cube className="pointer-events-none absolute -right-24 top-16 hidden size-[420px] text-brand/[0.07] lg:block" />

          <div className="relative mx-auto max-w-6xl px-5 pt-24 pb-28 sm:pt-32 sm:pb-36">
            <Badge variant="outline" className="h-6 gap-2 border-brand/30 bg-brand/5 px-3 text-muted-foreground">
              <span className="size-1.5 rounded-full bg-brand" />
              Applied AI · products &amp; engineering
            </Badge>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tighter text-balance sm:text-7xl">
              Intelligence, engineered.{" "}
              <span className="text-muted-foreground">Not improvised.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground text-balance">
              Xolify builds AI products and delivers AI engineering for organisations that would rather
              get it right than get it first.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href={CONTACT} className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}>
                Start a conversation <ArrowRight data-icon="inline-end" />
              </a>
              <a href="#products" className={cn(buttonVariants({ size: "lg", variant: "ghost" }), "h-10 px-4")}>
                See the products
              </a>
            </div>

            <dl className="mt-20 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
              {[
                ["Production, not pilots", "We measure success in systems running, not slides shown."],
                ["Your data stays yours", "Private and on-premise deployments by default."],
                ["Measured, not hyped", "Every system ships with evaluations."],
              ].map(([t, d]) => (
                <div key={t} className="bg-background/80 p-5">
                  <dt className="text-sm font-medium">{t}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Separator />

        {/* Products */}
        <section id="products" className="mx-auto max-w-6xl scroll-mt-14 px-5 py-24 sm:py-32">
          <SectionHeading
            eyebrow="Products"
            title="Software we built because nothing else was good enough."
            body="A small set of focused products, built on the same standards we hold our client work to."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {products.map(({ icon: Icon, name, status, body }) => (
              <Card
                key={name}
                className="group relative bg-card/50 transition-colors hover:bg-card hover:ring-brand/30"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg border bg-background text-brand">
                      <Icon className="size-4" />
                    </span>
                    <Badge
                      variant="outline"
                      className={cn(status === "Available" && "border-brand/40 text-brand")}
                    >
                      {status}
                    </Badge>
                  </div>
                  <CardTitle className="mt-6 text-lg">{name}</CardTitle>
                  <CardDescription className="leading-relaxed">{body}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <a
                    href={CONTACT}
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors group-hover:text-foreground"
                  >
                    Request access <ArrowUpRight className="size-3.5" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl scroll-mt-14 px-5 py-24 sm:py-32">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
            <SectionHeading
              eyebrow="Services"
              title="For the work that can't be a demo."
              body="We take on a small number of engagements at a time, and staff each one with senior engineers. No hand-offs to a junior bench."
            />
            <div className="divide-y rounded-xl border">
              {services.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex gap-5 p-6">
                  <Icon className="mt-0.5 size-5 shrink-0 text-brand" />
                  <div>
                    <h3 className="font-medium">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Separator />

        {/* Approach */}
        <section id="approach" className="mx-auto max-w-6xl scroll-mt-14 px-5 py-24 sm:py-32">
          <SectionHeading eyebrow="Approach" title="Four steps. None of them optional." />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {approach.map(([title, body], i) => (
              <li key={title} className="bg-background p-6">
                <span className="font-mono text-xs text-brand">0{i + 1}</span>
                <h3 className="mt-6 font-medium">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-5 pb-24 sm:pb-32">
          <div className="relative overflow-hidden rounded-2xl border bg-card/50 px-6 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-brand/25 blur-[100px]" />
            <h2 className="relative text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Have a problem worth solving properly?
            </h2>
            <p className="relative mx-auto mt-4 max-w-md text-muted-foreground text-balance">
              Tell us what you&apos;re working on. If we&apos;re the right fit, you&apos;ll hear back
              within two working days. If we&apos;re not, we&apos;ll say so.
            </p>
            <a href={CONTACT} className={cn(buttonVariants({ size: "lg" }), "relative mt-8 h-10 px-4")}>
              hello@xolify.com <ArrowRight data-icon="inline-end" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <Logo className="text-foreground" />
          <div className="flex items-center gap-6">
            <a href="https://x.com/xolifyltd" className="hover:text-foreground">X</a>
            <a href={CONTACT} className="hover:text-foreground">Contact</a>
            <span>© {new Date().getFullYear()} Xolify Ltd</span>
          </div>
        </div>
      </footer>
    </>
  )
}
