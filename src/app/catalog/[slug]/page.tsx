import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { categoryTitle, formatPrice, whatsappUrl } from "@/lib/content";
import { getProduct, isSanityConfigured } from "@/lib/sanity";

export const dynamic = "force-dynamic";

type ProductPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  return { title: product ? `${product.title} · Kristel` : "Товар · Kristel" };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const details = [
    { label: "Категория", value: categoryTitle(product.category) },
    { label: "Бренд", value: product.brand },
    { label: "Страна", value: product.country },
    { label: "Состав и ткань", value: product.composition },
    { label: "Размер / комплектация", value: product.size },
  ].filter((detail) => detail.value);

  return (
    <>
      {!isSanityConfigured && <div className="demo-bar">Макет сайта · это пример карточки, а не предложение конкретного товара</div>}
      <Header />
      <main className="product-page">
        <Link className="back-link" href="/catalog">← Вернуться в каталог</Link>
        <div className="product-layout">
          <div className="product-gallery">
            {product.images.length > 0 ? product.images.map((image, index) => (
              <div className="product-gallery-image" key={image}>
                <Image src={image} alt={`${product.title} — фотография ${index + 1}`} fill priority={index === 0} sizes="(max-width: 800px) 100vw, 58vw" />
              </div>
            )) : <div className="product-gallery-image image-placeholder">Фотография появится позже</div>}
          </div>
          <div className="product-info">
            <p className="eyebrow">{product.brand || categoryTitle(product.category)}</p>
            <h1>{product.title}</h1>
            <p className="product-page-price">{formatPrice(product.price)}</p>
            {product.description && <p className="product-description">{product.description}</p>}
            <dl className="product-specs">
              {details.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}
            </dl>
            <a className="button button-dark" href={whatsappUrl(`Здравствуйте! Интересует «${product.title}» из каталога Kristel. Подскажите, пожалуйста, наличие.`)} target="_blank" rel="noreferrer">Уточнить наличие в WhatsApp <span aria-hidden="true">↗</span></a>
            <p className="product-note">Можно посмотреть товар в салоне: Кирова, 25, 2 этаж, ежедневно 11:00–20:00.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
