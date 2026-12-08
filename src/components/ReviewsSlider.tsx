"use client";

import { useState } from "react";
import { salon } from "@/lib/content";

const reviews = [
  {
    quote: "«Хочется трогать и любоваться»",
    note: "Именно поэтому показываем фактуру крупно и приглашаем за покупкой в салон.",
  },
  {
    quote: "«Подобрали бельё за десять минут»",
    note: "Поможем с размером, фасоном и сочетанием с вашим интерьером — без спешки.",
  },
  {
    quote: "«Купальник сел идеально»",
    note: "Подберём модель под фигуру и предложим тунику в комплект к отпуску.",
  },
];

export function ReviewsSlider() {
  const [index, setIndex] = useState(0);
  const total = reviews.length;
  const review = reviews[index];

  return (
    <>
      <button className="quote-arrow quote-arrow-prev" onClick={() => setIndex((index - 1 + total) % total)} aria-label="Предыдущий отзыв">←</button>
      <button className="quote-arrow quote-arrow-next" onClick={() => setIndex((index + 1) % total)} aria-label="Следующий отзыв">→</button>
      <p className="quote-kicker">Из отзывов покупателей</p>
      <blockquote>{review.quote}</blockquote>
      <p className="quote-sub">{review.note}</p>
      <a className="button button-outline-olive" href={salon.mapUrl} target="_blank" rel="noreferrer">Читать все отзывы в 2ГИС <span aria-hidden="true">↗</span></a>
      <div className="quote-progress" aria-hidden="true">
        <span className="quote-progress-fill" style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>
    </>
  );
}
