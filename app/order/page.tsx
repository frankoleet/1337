import type { Metadata } from "next";
import Link from "next/link";
import { BrushStroke } from "@/components/BrushStroke";
import { EditorialTitle } from "@/components/EditorialTitle";
import { Arrow, Telegram } from "@/components/Icons";
import { PencilSketch } from "@/components/PencilSketch";
import { SITE } from "@/data/artworks";

export const metadata: Metadata = {
  title: "Как заказать",
  description:
    "Как купить готовую картину маслом на холсте или заказать цифровую иллюстрацию у Artbufin.",
};

export default function OrderPage() {
  return (
    <main id="main">
      <section className="shell editorial-page order-page">
        <div className="order-head">
          <EditorialTitle
            title="Как заказать"
            titleLines={["Как", "заказать"]}
            as="h1"
            variant="detail"
            showFlick
          />
        </div>

        <div className="order-columns">
          <article className="order-col">
            <div className="order-col-head">
              <div>
                <h2 className="order-col-title">Цифровая работа</h2>
                <p className="order-col-subtitle">
                  Портреты, персонажи и иллюстрации на заказ
                </p>
                <BrushStroke variant="short" className="order-col-brush" />
              </div>
              <div className="order-col-sketch sketch-stylus">
                <PencilSketch sketch="stylus" animate />
              </div>
            </div>

            <div className="order-points">
              <div className="order-point">
                <h3>Выбрать ориентир</h3>
                <p>
                  Посмотрите примеры стиля в{" "}
                  <Link href="/digital" className="inline-art-link">
                    Цифровом искусстве
                  </Link>{" "}
                  или опишите свою идею словами.
                </p>
              </div>
              <div className="order-point">
                <h3>Описать задачу</h3>
                <p>
                  Напишите в Telegram — приложите референсы и расскажите, какая
                  иллюстрация вам нужна.
                </p>
              </div>
              <div className="order-point">
                <h3>Готовый файл</h3>
                <p>
                  Согласуем стоимость и сроки. Готовая работа передаётся в
                  электронном формате.
                </p>
              </div>
            </div>

            <div className="order-col-action">
              <Link href="/digital" className="editorial-underline-link">
                <span>Открыть цифровое портфолио</span>
                <Arrow direction="right" />
                <BrushStroke variant="underline" className="link-brush" />
              </Link>
            </div>
          </article>

          <article className="order-col">
            <div className="order-col-head">
              <div>
                <h2 className="order-col-title">Купить картину</h2>
                <p className="order-col-subtitle">
                  Готовые оригиналы маслом на холсте
                </p>
                <BrushStroke variant="short" className="order-col-brush" />
              </div>
              <div className="order-col-sketch sketch-frame">
                <PencilSketch sketch="frame" animate />
              </div>
            </div>

            <div className="order-points">
              <div className="order-point">
                <h3>Выбрать работу</h3>
                <p>
                  Откройте понравившуюся картину в разделе{" "}
                  <Link href="/painting" className="inline-art-link">
                    Живопись
                  </Link>{" "}
                  — там указаны размеры и цена.
                </p>
              </div>
              <div className="order-point">
                <h3>Забронировать</h3>
                <p>
                  Нажмите «Забронировать в Telegram» — в черновик сообщения
                  сразу подставятся название, размер и ссылка на работу.
                </p>
              </div>
              <div className="order-point">
                <h3>Оплата и передача</h3>
                <p>
                  В переписке уточним способ оплаты, упаковку и доставку
                  оригинала.
                </p>
              </div>
            </div>

            <div className="order-col-action">
              <Link href="/work?category=Живопись" className="editorial-underline-link">
                <span>Открыть каталог картин</span>
                <Arrow direction="right" />
                <BrushStroke variant="underline" className="link-brush" />
              </Link>
            </div>
          </article>
        </div>

        <div className="order-tg-footer">
          <a
            href={SITE.telegramContact}
            target="_blank"
            rel="noopener noreferrer"
            className="detail-cta-link order-cta-link"
          >
            <span className="detail-cta-inner">
              <span>Написать в Telegram ({SITE.telegramHandle})</span>
              <Telegram />
            </span>
            <span className="detail-cta-rule" aria-hidden="true" />
            <BrushStroke variant="underline" className="detail-cta-brush" />
          </a>
        </div>
      </section>
    </main>
  );
}
