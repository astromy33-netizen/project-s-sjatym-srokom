import { Link, useParams } from 'react-router-dom';
import { mockProducts } from '@/entities/product/model/mock-products';
import { AddToCartButton } from '@/features/add-to-cart/ui/AddToCartButton';
import { ROUTES } from '@/shared/config/routes';
import { formatPrice } from '@/shared/lib/currency';

export function ProductPage() {
  const { productId } = useParams();
  const product = mockProducts.find((item) => item.id === productId);

  if (!product) {
    return (
      <section className="section">
        <h1>Товар не найден</h1>
        <Link className="btn btn--ghost" to={ROUTES.catalog}>
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="section">
      <article className="product-detail">
        <img
          className="product-detail__image"
          src={product.imageUrl}
          alt={product.title}
        />
        <div className="product-detail__body">
          <span className="product-card__category">{product.category}</span>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p className="product-card__price">{formatPrice(product.price)}</p>
          <div className="product-detail__actions">
            <AddToCartButton product={product} />
            <Link className="btn btn--ghost" to={ROUTES.catalog}>
              Назад в каталог
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}
