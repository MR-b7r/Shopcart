import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getProduct } from "@/lib/actions/product.actions";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductFeatures from "@/components/product/ProductFeatures";
import ProductInteraction from "@/components/ProductInteraction";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import {
  getProductRatingSummary,
  getProductReviews,
} from "@/lib/actions/review.actions";
import { reviewPageSize } from "@/lib/constants";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
};

const ProductDetailPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ color?: string; size?: string }>;
}) => {
  const { size, color } = await searchParams;
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  const selectedSize = size || (product.sizes[0] as string) || "";
  const selectedColor = color || (product.colors[0] as string) || "";

  const [reviews, ratingSummary] = await Promise.all([
    getProductReviews(id, 1, reviewPageSize),
    getProductRatingSummary(id),
  ]);

  return (
    <main className="mx-auto w-full max-w-7xl space-y-12 px-4 pb-16 pt-4 sm:px-6 md:space-y-16 md:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:text-sm"
      >
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <Link
          href="/products"
          className="transition-colors hover:text-foreground"
        >
          Products
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <span className="line-clamp-1 font-medium text-foreground">
          {product.name}
        </span>
      </nav>

      {/* Main Product Section */}
      <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Gallery - Sticky on Desktop */}
        <div className="lg:sticky lg:top-24 lg:col-span-6 xl:col-span-7">
          <ProductGallery
            images={product.images as Record<string, string>}
            selectedColor={selectedColor}
            productName={product.name}
          />
        </div>

        {/* Info & Purchase Panel */}
        <div className="flex flex-col gap-6 lg:col-span-6 xl:col-span-5">
          <ProductInfo
            name={product.name}
            description={product.description}
            price={product.price}
            rating={ratingSummary.averageRating}
            reviewCount={ratingSummary.totalReviews}
          />

          <ProductInteraction
            product={product}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
          />

          {/* Features */}
          <ProductFeatures />

          {/* Payment Methods */}
          <div className="rounded-2xl border border-border/70 bg-muted/30 p-4 sm:p-5">
            <p className="mb-3 text-xs font-medium text-muted-foreground">
              Accepted payment methods
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <Image
                src="/klarna.png"
                alt="Klarna"
                width={50}
                height={25}
                className="rounded-md border border-border/50 bg-white p-0.5"
              />
              <Image
                src="/cards.png"
                alt="Credit and debit cards"
                width={50}
                height={25}
                className="rounded-md border border-border/50 bg-white p-0.5"
              />
              <Image
                src="/stripe.png"
                alt="Stripe"
                width={50}
                height={25}
                className="rounded-md border border-border/50 bg-white p-0.5"
              />
            </div>
            <p className="mt-3.5 text-xs leading-relaxed text-muted-foreground">
              By completing your purchase, you agree to our Terms &amp;
              Conditions, Privacy Policy, and 30-day Return &amp; Refund
              Policies.
            </p>
          </div>
        </div>
      </section>

      {/* Product Information Accordion */}
      <section className="rounded-2xl border border-border/80 bg-card px-5 py-2 sm:px-8">
        <Accordion
          type="single"
          collapsible
          className="w-full"
          defaultValue="product-info"
        >
          <AccordionItem value="product-info">
            <AccordionTrigger className="text-base font-semibold">
              Product Information
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Crafted for daily comfort and lasting durability, this piece
                balances clean proportions with dependable materials suitable
                for everyday wear.
              </p>
              <p>
                Every item goes through quality checks for stitching, finish,
                and color consistency before shipping.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="shipping-details">
            <AccordionTrigger className="text-base font-semibold">
              Shipping Details
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Orders are processed within 24 hours through trusted delivery
                partners with full shipment tracking.
              </p>
              <p>
                Standard delivery typically arrives within 3–5 business days,
                while express shipping reaches you in 1–2 business days.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="return-policy" className="border-b-0">
            <AccordionTrigger className="text-base font-semibold">
              Return Policy
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                We provide a 30-day return window on all orders. Items in
                original condition are eligible for a full refund or exchange.
              </p>
              <p>
                Initiate a return request directly from your orders page, and
                refunds are processed within 48 hours of inspection.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="w-full scroll-mt-24">
        <ReviewsSection
          productId={id}
          reviews={reviews.reviews}
          summary={ratingSummary}
        />
      </section>
    </main>
  );
};

export default ProductDetailPage;
