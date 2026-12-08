"use client";

import { useState } from "react";
import { categories, type Product } from "@/lib/content";
import { ProductCard } from "./ProductCard";

export function CatalogGrid({ products, initialCategory = "all" }: { products: Product[]; initialCategory?: string }) {
  const [active, setActive] = useState(categories.some((category) => category.slug === initialCategory) ? initialCategory : "all");
  const visible = active === "all" ? products : products.filter((product) => product.category === active);

  return (
    <>
      <div className="catalog-filters" role="group" aria-label="Фильтр по категориям">
        <button className={active === "all" ? "active" : ""} onClick={() => setActive("all")} aria-pressed={active === "all"}>Все товары <span>{products.length}</span></button>
        {categories.map((category) => {
          const count = products.filter((product) => product.category === category.slug).length;
          return <button key={category.slug} className={active === category.slug ? "active" : ""} onClick={() => setActive(category.slug)} aria-pressed={active === category.slug}>{category.shortTitle} <span>{count}</span></button>;
        })}
      </div>
      {visible.length > 0 ? (
        <div className="product-grid catalog-grid">
          {visible.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h2>В этой категории пока пусто</h2>
          <p>Напишите нам — расскажем, что есть в салоне, или предложим альтернативу.</p>
        </div>
      )}
    </>
  );
}
