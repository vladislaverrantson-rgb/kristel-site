import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import MapEmbed from "@/components/MapEmbed";
import { ReviewsSlider } from "@/components/ReviewsSlider";
import { salon, whatsappUrl } from "@/lib/content";
import { isSanityConfigured } from "@/lib/sanity";

export const dynamic = "force-dynamic";

const homeCategories = [
  { slug: "bedding", title: "Постельное бельё", image: "/images/bedding-red.jpg" },
  { slug: "table", title: "Скатерти для кухни", image: "/images/kitchen-white.jpg" },
  { slug: "living", title: "Плед и декор", image: "/images/hero-bedroom.jpg" },
  { slug: "beach", title: "Купальники", image: "/images/beach.jpg" },
];

export default async function Home() {
  return (
    <>
      {!isSanityConfigured && <div className="demo-bar">Макет сайта · примеры товаров будут заменены настоящими через админку</div>}
      <Header />
      <main>
        <section className="hero">
          <Image src="/images/hero-bedroom.jpg" alt="Спальня с домашним текстилем Kristel" fill priority sizes="100vw" />
          <p className="hero-address">Новосибирск, ул. Кирова, 25,<br />ТЦ «Галерея №1», 2 этаж</p>
          <div className="hero-inner">
            <h1>Одежда и текстиль<br />для дома из Италии</h1>
            <p className="hero-lead">Европейский домашний текстиль и купальники<br />с личным подбором в салоне Kristel</p>
            <div className="hero-actions">
              <Link className="button button-light" href="/catalog">Смотреть витрину <span aria-hidden="true">→</span></Link>
              <a className="button button-outline" href={whatsappUrl()} target="_blank" rel="noreferrer">Написать в WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <span className="hero-flag" aria-hidden="true" />
        </section>

        <section className="categories-section">
          <div className="categories-inner">
            <h2>От спальни<br />до отпуска</h2>
            <div className="category-cards">
              {homeCategories.map((category) => (
                <div className="category-card" key={category.slug}>
                  <Link className="category-card-image" href={`/catalog?category=${category.slug}`}>
                    <Image src={category.image} alt={category.title} fill sizes="(max-width: 760px) 50vw, 320px" />
                    <span className="badge-demo">Пример</span>
                  </Link>
                  <h3>{category.title}</h3>
                  <Link className="card-link" href={`/catalog?category=${category.slug}`}>Смотреть каталог</Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="salon-section" id="salon">
          <div className="salon-image">
            <Image src="/images/salon-bedroom.jpg" alt="Интерьер салона Kristel — полки с текстилем и одеждой" fill sizes="(max-width: 760px) 100vw, 45vw" unoptimized />
          </div>
          <div className="salon-panel">
            <h2>Приходите<br />к нам в салон</h2>
            <p className="salon-lead">В салоне можно рассмотреть рисунок, почувствовать плотность ткани и сравнить оттенки при дневном свете.</p>
            <div className="salon-facts">
              <div><span>01</span><div><h3>Происхождение</h3><p>Европейские производители и понятный состав каждой вещи.</p></div></div>
              <div><span>02</span><div><h3>Личный подбор</h3><p>Поможем с размером, фасоном и сочетанием с вашим интерьером.</p></div></div>
              <div><span>03</span><div><h3>Не только текстиль</h3><p>За одним визитом можно выбрать подарок и собраться к отпуску.</p></div></div>
            </div>
          </div>
        </section>

        <section className="quote-section pattern">
          <ReviewsSlider />
        </section>

        <section className="beach-section">
          <Image src="/images/beach.jpg" alt="Море, лодки и горный берег" fill sizes="100vw" unoptimized />
          <div className="beach-content">
            <p className="beach-label">Купальники и туники</p>
            <h2>Отпуск начинается<br />с хорошей посадки</h2>
            <p>Подберём модель под вашу фигуру и предложим тунику в комплект. Без спешки, с примеркой в салоне.</p>
            <Link className="button button-light" href="/catalog?category=beach">Смотреть категорию <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className="visit-section" id="visit">
          <div className="visit-inner">
            <div className="visit-info">
              <h2>В центре,<br />на Кирова</h2>
              <p className="visit-line">{salon.address}</p>
              <p className="visit-line">{salon.hours}</p>
              <a className="card-link" href={salon.mapUrl} target="_blank" rel="noreferrer">Открыть в 2ГИС <span aria-hidden="true">↗</span></a>
            </div>
            <div className="visit-map">
              <MapEmbed src={salon.mapEmbedUrl} title="Kristel на карте — Новосибирск, Кирова, 25" fallbackHref={salon.mapUrl} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
