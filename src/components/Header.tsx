import Link from "next/link";
import { salon, whatsappUrl } from "@/lib/content";

export function Header() {
  return (
    <header className="site-header">
      <Link className="logo" href="/" aria-label="Kristel — на главную"><img src="/images/logo.svg" alt="" width="158" height="37" /></Link>
      <nav className="main-nav" aria-label="Основная навигация">
        <Link href="/catalog">Каталог</Link>
        <Link href="/#salon">О салоне</Link>
        <a href={whatsappUrl("Здравствуйте! Я дизайнер интерьера, хочу обсудить подбор текстиля для проекта.")} target="_blank" rel="noreferrer">Дизайнерам</a>
        <Link href="/#contacts">Контакты</Link>
      </nav>
      <a className="header-contact" href={whatsappUrl()} target="_blank" rel="noreferrer">
        <span className="wa-icon"><img src="/images/whatsapp.svg" alt="" /></span>
        WhatsApp
      </a>
      <a className="header-phone" href={salon.phoneHref} aria-label={`Позвонить ${salon.phoneDisplay}`}>Позвонить</a>
    </header>
  );
}
