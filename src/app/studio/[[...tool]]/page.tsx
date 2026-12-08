import type { Metadata } from "next";
import Link from "next/link";
import StudioClient from "./StudioClient";

export const metadata: Metadata = {
  title: "Управление каталогом · Kristel",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return (
      <main className="studio-setup">
        <Link className="logo" href="/">KRISTEL</Link>
        <p className="eyebrow">Админка каталога</p>
        <h1>Здесь мама будет добавлять товары</h1>
        <p>Для запуска осталось создать бесплатный проект Sanity и добавить его настройки в Vercel. После этого на этой странице появятся вход и форма товара.</p>
        <ol>
          <li>Открыть раздел «Товары».</li>
          <li>Нажать «Создать товар».</li>
          <li>Добавить фотографии и заполнить поля.</li>
          <li>Нажать «Опубликовать».</li>
        </ol>
        <Link className="button button-dark" href="/">Вернуться на сайт</Link>
      </main>
    );
  }

  return <StudioClient />;
}
