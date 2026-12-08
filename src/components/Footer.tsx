import Link from "next/link";
import { salon, whatsappUrl } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="footer-main">
        <div className="footer-brand">
          <span className="footer-logo"><img src="/images/logo-light.svg" alt="Kristel" width="158" height="37" /></span>
          <span className="footer-flag" aria-hidden="true" />
          <a className="footer-wa" href={whatsappUrl()} target="_blank" rel="noreferrer">
            <span className="wa-icon wa-icon-cream"><img src="/images/whatsapp-olive.svg" alt="" /></span>
            Написать в WhatsApp
          </a>
          <div className="footer-contacts">
            <p>{salon.hours}</p>
            <p>{salon.address}</p>
          </div>
        </div>
        <div className="footer-links">
          <div className="footer-social">
            <a className="social-icon" href={salon.telegramUrl} target="_blank" rel="noreferrer" aria-label="Telegram"><img src="/images/telegram-olive.svg" alt="" /></a>
            <a className="social-icon" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="WhatsApp"><img src="/images/whatsapp-olive.svg" alt="" /></a>
          </div>
          <nav className="footer-nav" aria-label="Навигация в подвале">
            <Link href="/catalog">Каталог</Link>
            <Link href="/#salon">О салоне</Link>
            <a href={whatsappUrl("Здравствуйте! Я дизайнер интерьера, хочу обсудить подбор текстиля для проекта.")} target="_blank" rel="noreferrer">Дизайнерам</a>
            <Link href="/#contacts">Контакты</Link>
          </nav>
          <a className="footer-phone" href={salon.phoneHref}>{salon.phoneDisplay}</a>
        </div>
      </div>
    </footer>
  );
}
