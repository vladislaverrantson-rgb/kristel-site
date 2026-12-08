import Image from "next/image";
import Link from "next/link";
import { categoryTitle, formatPrice, type Product } from "@/lib/content";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link className="product-image" href={`/catalog/${product.slug}`} aria-label={`Открыть: ${product.title}`}>
        {product.images[0] ? (
          <Image src={product.images[0]} alt={product.title} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
        ) : (
          <span className="image-placeholder">Фотография товара</span>
        )}
        {product.isDemo && <span className="demo-badge">Пример</span>}
      </Link>
      <div className="product-meta">
        <p className="product-category">{product.brand || categoryTitle(product.category)}</p>
        <h3><Link href={`/catalog/${product.slug}`}>{product.title}</Link></h3>
        <p className="product-detail">{product.composition || product.size || "Подробности — в карточке товара"}</p>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
