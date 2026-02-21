import { Link } from 'react-router-dom';
import { ROUTES } from '@/shared/config/routes';

export function NotFoundPage() {
  return (
    <section className="section">
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь в каталог.</p>
      <Link className="btn btn--primary" to={ROUTES.catalog}>
        Перейти в каталог
      </Link>
    </section>
  );
}
