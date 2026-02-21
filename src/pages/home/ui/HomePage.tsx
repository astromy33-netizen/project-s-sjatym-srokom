import { Link } from 'react-router-dom';
import { ROUTES } from '@/shared/config/routes';

export function HomePage() {
  return (
    <section className="hero">
      <p className="hero__eyebrow">React + Vite</p>
      <h1 className="hero__title">Шаблон интернет-магазина</h1>
      <p className="hero__text">
        Структура уже разложена по слоям: pages, widgets, features, entities и shared.
      </p>
      <div className="hero__actions">
        <Link className="btn btn--primary" to={ROUTES.catalog}>
          Открыть каталог
        </Link>
        <Link className="btn btn--ghost" to={ROUTES.cart}>
          Перейти в корзину
        </Link>
      </div>
    </section>
  );
}
