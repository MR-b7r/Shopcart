import Link from "next/link";
import Image from "next/image";
import * as motion from "framer-motion/client"; // or "motion/react-client" if using the `motion` package

// import { motion } from "framer-motion";
import {
  ArrowRight,
  Headset,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ProductList from "@/components/ProductList";
import Categories from "@/components/Categories";
import HeroBg from "@/public/tshirt-outfit-landing.jpg";

const trustHighlights = [
  {
    label: "Logistics",
    title: "Fast Delivery",
    description: "Free express shipping on all orders over $150.",
    icon: Truck,
  },
  {
    label: "Safety",
    title: "Secure Payment",
    description: "100% encrypted checkout with Stripe protection.",
    icon: ShieldCheck,
  },
  {
    label: "Policy",
    title: "Easy Returns",
    description: "30-day no-questions-asked return guarantee.",
    icon: RotateCcw,
  },
  {
    label: "Contact",
    title: "24/7 Support",
    description: "Round-the-clock assistance from our gear specialists.",
    icon: Headset,
  },
];

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 20, stiffness: 100 },
  },
};
const HomepageContent = ({ category }: { category: string }) => {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };
  return (
    <main className="min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-2 pt-4 sm:px-6 md:pt-6">
        <div className="relative isolate overflow-hidden rounded-2xl border border-neutral-950/10 bg-gradient-to-br from-[#89C12A] via-[#9FD03C] to-[#BDE65C] shadow-xl shadow-black/5 md:min-h-[600px] md:rounded-3xl lg:min-h-[640px]">
          <div className="relative aspect-[16/10] w-full md:aspect-auto md:absolute md:inset-0 md:z-0">
            <motion.div
              initial={{ x: 0, y: 0, scale: 0.9 }}
              animate={{ x: 1, y: 0, scale: 1 }}
              transition={{
                duration: 3,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror",
              }}
              className="relative h-full w-full"
            >
              <Image
                src={HeroBg}
                alt="White t-shirt on model in studio setting"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1280px"
                className="object-cover object-[76%_center] md:object-[68%_center] lg:object-right"
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#A2D23F] to-transparent md:hidden" />
          </div>

          {/* Subtle left-side scrim on desktop so copy stays razor-sharp without muting the t-shirt */}
          <div className="pointer-events-none hidden md:block md:absolute md:inset-0 md:-z-10 md:bg-gradient-to-r md:from-[#95C734]/80 md:via-[#A4D343]/25 md:to-transparent" />

          <motion.div
            initial="hidden"
            animate="visible"
            variants={variants}
            className="relative z-10 flex flex-col justify-between px-6 pb-8 pt-2 sm:px-10 sm:pb-10 md:min-h-[600px] md:justify-center md:px-14 md:py-16 lg:min-h-[640px] lg:px-16"
          >
            <div className="max-w-xl">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={variants}
                transition={{ delay: 0.1 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-neutral-950/15 bg-neutral-950/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-950 backdrop-blur-sm"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#F97316]"
                />
                New Season Drop · Studio Series
              </motion.div>

              <motion.h1
                initial="hidden"
                animate="visible"
                variants={variants}
                transition={{ delay: 0.2 }}
                className="mb-5 text-4xl font-extrabold leading-[0.98] tracking-[-0.035em] text-neutral-950 sm:text-6xl lg:text-[4.5rem]"
              >
                Style That
                <br />
                Moves
                <br />
                <span className="mt-1.5 inline-block rounded-xl bg-neutral-950 px-3.5 py-1 text-[#B9E558] shadow-sm">
                  With You.
                </span>
              </motion.h1>

              <motion.p
                initial="hidden"
                animate="visible"
                variants={variants}
                transition={{ delay: 0.3 }}
                className="mb-8 max-w-md text-base font-medium leading-relaxed text-neutral-950/80 md:text-lg"
              >
                Premium fabrics, effortless fits, and bold everyday
                colors—designed for comfort, movement, and everything in
                between.
              </motion.p>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={variants}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap items-center gap-3.5"
              >
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-neutral-950 px-7 text-sm font-semibold text-white shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5 hover:bg-neutral-800 group-hover:scale-105"
                >
                  <Link href="/products">
                    Shop Collection
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-neutral-950/20 bg-white/55 px-7 text-sm font-semibold text-neutral-950 backdrop-blur-md transition-all hover:border-neutral-950/35 hover:bg-white/85 group-hover:scale-105"
                >
                  <Link href="/products?category=all">Explore Categories</Link>
                </Button>
              </motion.div>

              <motion.dl
                initial="hidden"
                animate="visible"
                variants={variants}
                transition={{ delay: 0.5 }}
                className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-neutral-950/15 pt-5 text-neutral-950"
              >
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-neutral-950/65">
                    Fit
                  </dt>
                  <dd className="font-mono text-sm font-bold">Relaxed</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-neutral-950/65">
                    Fabric
                  </dt>
                  <dd className="font-mono text-sm font-bold">
                    Organic Cotton
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-neutral-950/65">
                    Colors
                  </dt>
                  <dd className="font-mono text-sm font-bold">8 Shades</dd>
                </div>
              </motion.dl>
            </div>
          </motion.div>
        </div>
      </section>

      <Categories />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={variants}
          className="mb-10 flex items-end justify-between gap-4"
        >
          <div>
            <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">
              Products
            </div>
            <h2 className="text-3xl font-bold tracking-tight">New Arrivals</h2>
          </div>
          <Link
            href={category ? `/products/?category=${category}` : "/products"}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            View all products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <ProductList category={""} params="homepage" />
      </section>

      {/* Deals Banner */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={variants}
          className="relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-2xl bg-neutral-950 p-10 text-white shadow-xl md:flex-row md:items-center md:rounded-3xl md:p-16"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-40 h-56 w-56 rounded-full bg-[#F97316]/15 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#F97316]"
              />
              Limited Time Offer
            </div>
            <h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Summer Speed Sale
            </h2>
            <p className="max-w-lg text-base text-white/75 md:text-lg">
              Get up to 40% off on all selected apparel. Fast delivery
              guaranteed.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            className="relative z-10 h-12 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
          >
            <Link href="/products">
              Get the Deal
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </section>

      {/* Trust Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {trustHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-border bg-card p-7 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-md"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-foreground">
                    {item.label}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground group-hover:scale-110 transition-transform duration-200">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h4 className="mb-2 text-lg font-semibold">{item.title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={variants}
          className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
        >
          Updates
        </motion.div>
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={variants}
          transition={{ delay: 0.1 }}
          className="mb-4 text-3xl font-bold tracking-tight"
        >
          Stay in the Loop
        </motion.h2>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={variants}
          transition={{ delay: 0.2 }}
          className="mx-auto mb-8 max-w-md text-muted-foreground"
        >
          Subscribe to receive first access to new drops and exclusive
          member-only deals.
        </motion.p>
        <motion.form
          initial="hidden"
          animate="visible"
          variants={variants}
          transition={{ delay: 0.3 }}
          className="mx-auto flex w-full max-w-lg flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
        >
          <Input
            type="email"
            placeholder="email@example.com"
            aria-label="Email address"
            className="h-11 flex-1 rounded-full px-5"
          />
          <Button
            type="submit"
            className="h-11 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground hover:bg-primary/90 group-hover:scale-105"
          >
            Subscribe
          </Button>
        </motion.form>
      </section>
    </main>
  );
};

export default HomepageContent;
