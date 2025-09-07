"use client";

import React from "react";
import Script from "next/script";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Paintbrush2,
  Car,
  ShieldCheck,
  Sparkles,
  Wrench,
  Instagram,
  Phone,
  MapPin,
  Mail,
  ChevronRight,
  Star,
  BadgeCheck,
  ArrowRight,
  Image as ImageIcon,
} from "lucide-react";
import { motion } from "framer-motion";

// shadcn/ui imports (already installed)
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

/**
 * Crown Customs • Mobile-First Website Foundation (App Router compatible)
 * - Modern hero with fast CTAs
 * - Services tabs + before/after placeholder
 * - UGC/Spotlights
 * - Crown Forged sub-brand block
 * - Brands/materials marquee
 * - GEO/contact
 * - Quote form
 * - FAQ
 * - JSON-LD via next/script (keeps App Router happy)
 */

const services = [
  {
    key: "wraps",
    label: "Vehicle Wraps",
    icon: Paintbrush2,
    bullets: [
      "Full & partial color change",
      "Commercial & fleet graphics",
      "Chrome deletes",
      "In-house design & install",
    ],
  },
  {
    key: "ppf",
    label: "Paint Protection Film",
    icon: ShieldCheck,
    bullets: [
      "Front-end & full-body PPF",
      "Self-healing topcoats",
      "Track packages",
      "Pattern or bulk install",
    ],
  },
  {
    key: "ceramic",
    label: "Ceramic Coating",
    icon: Sparkles,
    bullets: [
      "3–7 year protection",
      "Hydrophobic gloss",
      "Maintenance plans",
      "Interior & glass options",
    ],
  },
  {
    key: "wheels",
    label: "Wheels & Powder Coating",
    icon: Car,
    bullets: [
      "Crown Forged custom wheels",
      "Refinish & repair",
      "2/3-piece specialists",
      "Mount/balance & TPMS",
    ],
  },
  {
    key: "tint",
    label: "Window Tinting",
    icon: ImageIcon,
    bullets: [
      "Carbon & ceramic films",
      "Lifetime warranty",
      "Heat & UV rejection",
      "Windshield strip",
    ],
  },
  {
    key: "fab",
    label: "Aero & Fabrication",
    icon: Wrench,
    bullets: ["Body kits & aero", "Splitters, canards, lips", "Custom mounts", "Paint correction add-ons"],
  },
];

const brands = ["3M", "Avery Dennison", "XPEL", "Ceramic Pro", "Gtechniq", "PPG", "BBS", "Michelin", "HRE", "Brembo"];

const faqs = [
  {
    q: "How long does a full color-change wrap take?",
    a: "Typically 3–5 days depending on vehicle size, panel complexity, and any bodywork or de-badging requested.",
  },
  {
    q: "What’s the difference between PPF and ceramic coating?",
    a: "PPF is a clear protective film that absorbs impacts and swirl marks; ceramic is a liquid coating that adds gloss and hydrophobics but does not stop rock chips like PPF.",
  },
  {
    q: "Can you repair or refinish my wheels?",
    a: "Yes—Crown Forged handles bends, curb rash, crack repair, and powder coating with color-matched finishes and 2/3-piece expertise.",
  },
  {
    q: "Do you offer warranties?",
    a: "Yes—warranty terms vary by service and brand (e.g., film manufacturer). We register eligible installs and provide care guides.",
  },
];

const spotlights = [
  {
    name: "@m3_midwest",
    quote: "Crown dialed in my front PPF + full ceramic. Beads for days and ZERO edges showing.",
    car: "BMW M3",
    stars: 5,
  },
  {
    name: "@chicityr8",
    quote: "New forged wheels + satin wrap totally transformed the car. Ride feels brand new.",
    car: "Audi R8",
    stars: 5,
  },
  {
    name: "@fleet_elkgrove",
    quote: "They handled our delivery van graphics start to finish. Fast and on brand.",
    car: "Transit 350 Fleet",
    stars: 5,
  },
];

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} star rating`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
  );
}

function MarqueeBrands() {
  return (
    <div className="w-full overflow-hidden">
      <div className="flex gap-6 animate-scroll whitespace-nowrap will-change-transform">
        {[...brands, ...brands].map((b, i) => (
          <Badge key={i} variant="outline" className="text-sm py-2 px-4 rounded-2xl">
            {b}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function BeforeAfterPlaceholder() {
  return (
    <div className="relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 grid place-content-center text-center text-slate-200">
      <div>
        <p className="text-sm uppercase tracking-widest opacity-80">Before / After</p>
        <p className="text-lg font-medium">Add a slider (e.g., react-compare-image)</p>
      </div>
    </div>
  );
}

function SpotlightCard({ s }: { s: (typeof spotlightMedia)[number] }) {
  return (
    <Card className="rounded-2xl shadow-sm overflow-hidden">
      <div className="relative w-full aspect-[4/3]">
        <Image
          src={s.image}
          alt={`${s.car} by ${s.name}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{s.name}</CardTitle>
          <Stars count={s.stars ?? 5} />
        </div>
        <p className="text-sm text-muted-foreground">{s.car}</p>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed">“{s.quote}”</p>
      </CardContent>
    </Card>
  );
}

// --- ASSET MANIFEST (edit paths as needed) ---
const heroMedia = {
  image: "/hero/hero.jpg",      // /public/hero/hero.jpg
  video: "/video/hero.mp4",     // /public/video/hero.mp4 (or "" to disable video)
};

const galleryImages: string[] = [
  "/gallery/gallery-1.jpg",
  "/gallery/gallery-2.jpg",
  "/gallery/gallery-3.jpg",
  "/gallery/gallery-4.jpg",
  "/gallery/gallery-5.jpg",
  "/gallery/gallery-6.jpg",
  "/gallery/gallery-7.jpg",
  "/gallery/gallery-8.jpg",
];

const spotlightMedia = [
  {
    name: "@m3_midwest",
    car: "BMW M3",
    stars: 5,
    image: "/spotlights/spotlight-1.jpg",
    quote: "Crown dialed in my front PPF + full ceramic. Beads for days.",
  },
  {
    name: "@chicityr8",
    car: "Audi R8",
    stars: 5,
    image: "/spotlights/spotlight-2.jpg",
    quote: "New forged wheels + satin wrap totally transformed the car.",
  },
  {
    name: "@fleet_elkgrove",
    car: "Transit 350 Fleet",
    stars: 5,
    image: "/spotlights/spotlight-3.jpg",
    quote: "Delivery van graphics start to finish. Fast and on brand.",
  },
];

const forgedImages: string[] = [
  "/forged/forged-1.jpg", // DSC03747.jpg
  "/forged/forged-2.jpg", // DSC03820.jpg
  "/forged/forged-3.jpg", // DSC05001.jpg
];

function QuoteDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Request a Quote</DialogTitle>
          <DialogDescription>
            Fill out your details and we’ll get back to you with a custom estimate.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4 mt-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input placeholder="Full name" required />
            <Input placeholder="Email" type="email" required />
          </div>
          <Input placeholder="Phone" type="tel" />
          <div className="grid sm:grid-cols-3 gap-4">
            <Input placeholder="Year" />
            <Input placeholder="Make" />
            <Input placeholder="Model" />
          </div>
          <Textarea placeholder="Tell us about your build, finishes, timelines…" rows={4} />
          <Button type="submit" className="w-full">Submit</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* JSON-LD & SEO injections */}
      <SEOJsonLd />

      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
<Image
  src="/brands/crown-logo.png"
  alt="Crown Customs & Coatings"
  width={96}
  height={96}
  className="h-12 w-12 sm:h-16 sm:w-16 lg:h-20 lg:w-20 object-contain mb-2"
  priority
/>
            <div>
              <p className="font-semibold leading-tight">Crown Customs & Coatings</p>
              <p className="text-xs text-muted-foreground">Elk Grove Village • Chicago Metro</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Button asChild size="sm" variant="outline">
              <a href="tel:+18476080999">
                <Phone className="h-4 w-4 mr-1" />
                Call
              </a>
            </Button>
<QuoteDialog>
  <Button size="sm" variant="default">Get a Quote</Button>
</QuoteDialog>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight"
              >
                Transform your car. Protect your finish. <span className="text-slate-500">Drive different.</span>
              </motion.h1>
              <p className="mt-4 text-muted-foreground max-w-prose">
                Wraps, PPF, ceramic, wheels, tint, aero, and more—installed by specialists in Elk Grove Village. Proudly
                serving Chicago and beyond.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="#quote">Get instant estimate</a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="#gallery">See recent builds</a>
                </Button>
              </div>
              <div className="mt-6 flex items-center gap-3 text-sm">
                <Badge variant="secondary" className="gap-1">
                  <BadgeCheck className="h-4 w-4" />
                  Insured
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <Sparkles className="h-4 w-4" />
                  OEM-safe methods
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <Star className="h-4 w-4" />
                  5-Star local shop
                </Badge>
              </div>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              {/* Optional video (desktop only) */}
              {heroMedia.video ? (
                <video
                  className="hidden md:block h-full w-full object-cover"
                  autoPlay
                  muted
                  playsInline
                  loop
                  poster={heroMedia.image || undefined}
                >
                  <source src={heroMedia.video} type="video/mp4" />
                </video>
              ) : null}

              {/* Image fallback (mobile + if no video) */}
              {heroMedia.image ? (
                <Image
                  src={heroMedia.image}
                  alt="Crown Customs hero"
                  fill
                  priority
                  className={`object-cover ${heroMedia.video ? "md:hidden" : ""}`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Brands / Materials */}
      <section className="py-10 border-t">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Trusted brands & materials</p>
          <MarqueeBrands />
        </div>
      </section>

      {/* Services */}
      <section className="py-12 sm:py-16" id="services">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold">Services</h2>
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <a href="#quote">
                Request quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <Tabs defaultValue="wraps" className="w-full">
            <TabsList className="w-full overflow-x-auto justify-start">
              {services.map((s) => (
                <TabsTrigger key={s.key} value={s.key} className="whitespace-nowrap">
                  {s.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {services.map((s) => (
              <TabsContent key={s.key} value={s.key} className="mt-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="rounded-2xl">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <s.icon className="h-6 w-6" />
                        <CardTitle>{s.label}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm list-disc pl-5 space-y-2">
                        {s.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Badge variant="outline">Free Consult</Badge>
                        <Badge variant="outline">OEM-safe</Badge>
                        <Badge variant="outline">Warranty</Badge>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <Button asChild size="sm">
                          <a href="#quote">Get Quote</a>
                        </Button>
                        <Button asChild size="sm" variant="outline">
                          <a href="#faq">FAQ</a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Before/After + Gallery callout */}
                  <div className="sm:col-span-1 lg:col-span-2 grid gap-4">
                    <BeforeAfterPlaceholder />
                    <div className="grid grid-cols-3 gap-2">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="aspect-square rounded-xl bg-muted" />
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Customer Spotlights / UGC */}
      <section id="spotlights" className="py-12 sm:py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold">Customer Spotlights</h2>
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <a href="#gallery">View gallery</a>
            </Button>
          </div>
            <div className="grid md:grid-cols-3 gap-4">
              {spotlightMedia.map((s, i) => (
                <SpotlightCard s={s} key={i} />
              ))}
            </div>
          <div className="mt-6 text-sm text-muted-foreground">
            Tag <span className="font-medium">@crowncustoms</span> and <span className="font-medium">#CrownBuilt</span>{" "}
            on Instagram for a chance to be featured.
          </div>
        </div>
      </section>

      {/* Crown Forged Sub-Brand */}
      <section id="crown-forged" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Crown Forged — Custom Wheels</h2>
              <p className="mt-3 text-muted-foreground">
                Designed in Chicago, engineered for performance. Two- and three-piece specialists with bespoke finishes
                to match your build.
              </p>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-sm">
                <li>Wheel design consultation & fitment verification</li>
                <li>Powder coating, refinishing, and repair</li>
                <li>Mount, balance, TPMS, and road-force services</li>
              </ul>
              <div className="mt-5 flex gap-2">
                <Button asChild>
                  <a href="#quote">Start a wheel quote</a>
                </Button>
                <Button asChild variant="outline">
                  <a href="#guides">See finish guide</a>
                </Button>
              </div>
            </div>
           <div className="grid gap-3">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted">
                <Image
                  src={forgedImages[0]}
                  alt="Crown Forged feature"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {forgedImages.slice(1).map((src, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-muted">
                    <Image
                      src={src}
                      alt={`Crown Forged ${i + 2}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 33vw, 16vw"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Guides for SEO */}
      <section id="guides" className="py-12 sm:py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">News & Guides</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg">How to Prep Your Car for a Full Wrap</CardTitle>
                  <p className="text-sm text-muted-foreground">Checklist to save time and ensure a perfect install.</p>
                </CardHeader>
                <CardContent>
                  <Button variant="link" className="px-0">
                    Read more
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Anchor */}
      <section id="gallery" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold">Recent Builds</h2>
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <a href="#spotlights">
                <Instagram className="h-4 w-4 mr-2" />
                Follow for more
              </a>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
            {galleryImages.map((src, i) => (
              <div
                key={i}
                className="relative aspect-square rounded-xl overflow-hidden bg-muted"
              >
                <Image
                  src={src}
                  alt={`Build ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area & Local GEO */}
      <section id="geo" className="py-12 sm:py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">Service Area</h2>
          <p className="text-muted-foreground">
            Elk Grove Village HQ • Serving Chicago, Schaumburg, Naperville, North Shore, and nationwide wheel shipping.
          </p>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <Card className="md:col-span-2 rounded-2xl">
              <CardContent className="p-0">
                <div className="aspect-video rounded-2xl bg-muted" />
              </CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-base">Visit & Contact</CardTitle>
                <p className="text-sm text-muted-foreground">Mon–Fri 9–6 • Sat by appt</p>
              </CardHeader>
              <CardContent className="text-sm space-y-3">
                <p className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5" /> 1234 Touhy Ave, Elk Grove Village, IL
                </p>
                <p className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5" />{" "}
                  <a href="tel:+18476080999" className="underline">
                    (847) 608-0999
                  </a>
                </p>
                <p className="flex items-start gap-2">
                  <Mail className="h-4 w-4 mt-0.5" />{" "}
                  <a href="mailto:hello@crowncustoms.net" className="underline">
                    hello@crowncustoms.net
                  </a>
                </p>
                <Separator />
                <div className="space-y-2">
                  <Button asChild className="w-full">
                    <a href="#quote">Book consultation</a>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <a href="#faq">Read FAQs</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quote / Lead Form */}
      <section id="quote" className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Get a Quote</h2>
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Full name" required />
                  <Input placeholder="Email" type="email" required />
                  <Input placeholder="Phone" type="tel" className="sm:col-span-2" />
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Input placeholder="Year" />
                  <Input placeholder="Make" />
                  <Input placeholder="Model" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="svc-wrap" />
                    <label htmlFor="svc-wrap" className="text-sm">
                      Wrap
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="svc-ppf" />
                    <label htmlFor="svc-ppf" className="text-sm">
                      PPF
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="svc-cer" />
                    <label htmlFor="svc-cer" className="text-sm">
                      Ceramic
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="svc-wheel" />
                    <label htmlFor="svc-wheel" className="text-sm">
                      Wheels
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="svc-tint" />
                    <label htmlFor="svc-tint" className="text-sm">
                      Tint
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="svc-fab" />
                    <label htmlFor="svc-fab" className="text-sm">
                      Aero/Fab
                    </label>
                  </div>
                </div>
                <Textarea placeholder="Tell us about your build, finishes, timelines…" rows={5} />
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span>By submitting, you agree to our terms and to be contacted.</span>
                </div>
                <div className="flex gap-2">
                  <Button type="submit">Request estimate</Button>
                  <Button asChild variant="outline">
                    <a href="sms:+18476080999">Text us</a>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 sm:py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
<Image
  src="/brands/crown-logo.png"
  alt="Crown Customs & Coatings"
  width={96}
  height={96}
  className="h-12 w-12 sm:h-16 sm:w-16 lg:h-20 lg:w-20 object-contain mb-2"
  priority
/>
            <p className="text-sm text-muted-foreground max-w-xs">
              Full-service automotive customization for Chicago. Wraps, PPF, ceramic coatings, wheels, tint, aero, and
              more.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Services</h4>
            <ul className="text-sm space-y-2 text-muted-foreground">
              {services.map((s) => (
                <li key={s.key}>
                  <a href="#services" className="hover:underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Company</h4>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>
                <a className="hover:underline" href="#guides">
                  News & Guides
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#geo">
                  Service Area
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#quote">
                  Contact & Quotes
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Get in Touch</h4>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li className="flex gap-2 items-start">
                <Phone className="h-4 w-4" />{" "}
                <a href="tel:+18476080999" className="hover:underline">
                  (847) 608-0999
                </a>
              </li>
              <li className="flex gap-2 items-start">
                <Mail className="h-4 w-4" />{" "}
                <a href="mailto:hello@crowncustoms.net" className="hover:underline">
                  hello@crowncustoms.net
                </a>
              </li>
              <li className="flex gap-2 items-start">
                <Instagram className="h-4 w-4" /> <a href="#" className="hover:underline">@crowncustoms</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t py-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Crown Customs & Coatings • Elk Grove Village, IL
        </div>
      </footer>
    </main>
  );
}

/** JSON-LD + OG tags (App Router friendly via next/script)
 * Replace placeholders with real address/phone/URLs when ready.
 */
function SEOJsonLd() {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Crown Customs & Coatings",
    url: "https://www.crowncustoms.net/",
    logo: "https://www.crowncustoms.net/logo.png",
    sameAs: ["https://www.instagram.com/crowncustoms", "https://www.facebook.com/crowncustoms"],
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "AutoBodyShop",
    name: "Crown Customs & Coatings",
    telephone: "+1-847-608-0999",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1234 Touhy Ave",
      addressLocality: "Elk Grove Village",
      addressRegion: "IL",
      postalCode: "60007",
      addressCountry: "US",
    },
    areaServed: ["Chicago", "Schaumburg", "Naperville", "North Shore", "USA"],
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "10:00", closes: "14:00" },
    ],
    image: ["https://www.crowncustoms.net/og-1.jpg", "https://www.crowncustoms.net/og-2.jpg"],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Vehicle Wraps, PPF, Ceramic Coating, Wheels, Window Tint",
    provider: { "@type": "Organization", name: "Crown Customs & Coatings" },
    areaServed: "Chicago Metropolitan Area",
    serviceType: ["Vehicle Wraps", "Paint Protection Film", "Ceramic Coating", "Custom Wheels", "Window Tinting"],
  };

  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Crown Forged Custom Wheels",
    brand: "Crown Forged",
    category: "Automotive > Wheels",
    offers: {
      "@type": "Offer",
      url: "https://www.crowncustoms.net/crown-forged",
      priceCurrency: "USD",
      availability: "https://schema.org/PreOrder",
    },
  };

  return (
    <>
      {/* Minimal OG/SEO tags — full metadata lives in layout.tsx below */}
      <Script id="ld-org" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(org)}
      </Script>
      <Script id="ld-local" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(localBusiness)}
      </Script>
      <Script id="ld-faq" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faq)}
      </Script>
      <Script id="ld-service" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(service)}
      </Script>
      <Script id="ld-product" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(product)}
      </Script>
    </>
  );
}