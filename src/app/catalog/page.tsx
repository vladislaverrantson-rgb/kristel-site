import type { Metadata } from "next";
import { CatalogGrid } from "@/components/CatalogGrid";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getProducts, isSanityConfigured } from "@/lib/sanity";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Каталог · Kristel",
  description: "Домашний текстиль, купальники и подарки в салоне Kristel в Новосибирске.",
};

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const [{ category }, products] = await Promise.all([searchParams, getProducts()]);

  return (
    <>
      {!isSanityConfigured && <div className="demo-bar">Макет сайта · примеры товаров будут заменены настоящими через админку</div>}
      <Header />
      <main className="catalog-page">
        <div className="catalog-intro">
          <p className="eyebrow">Витрина Kristel</p>
          <h1>Каталог</h1>
          <p>Выберите то, что хочется рассмотреть. Актуальное наличие и размеры уточним в WhatsApp или в салоне.</p>
        </div>
        <CatalogGrid products={products} initialCategory={category} />
      </main>
      <Footer />
    </>
  );
}
