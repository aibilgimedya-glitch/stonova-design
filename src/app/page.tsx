import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { ProductGrid } from "@/components/product-grid";
import { Collection } from "@/components/collection";
import { SafForm } from "@/components/saf-form";
import { Categories } from "@/components/categories";
import { HotelProjects } from "@/components/hotel-projects";
import { AtelierStory } from "@/components/atelier-story";
import { Craft } from "@/components/craft";
import { BrandQuote } from "@/components/brand-quote";
import { Values } from "@/components/values";
import { ContactCta } from "@/components/contact-cta";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Collection />
        <SafForm />
        <ProductGrid />
        <Categories />
        <HotelProjects />
        <AtelierStory />
        <Craft />
        <BrandQuote />
        <Values />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}
