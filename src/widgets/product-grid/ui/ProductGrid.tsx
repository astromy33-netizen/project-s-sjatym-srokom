import { Link } from 'react-router-dom';
import type { Product } from '@/entities/product/model/types';
import { AddToCartButton } from '@/features/add-to-cart/ui/AddToCartButton';
import { productPath } from '@/shared/config/routes';
import { formatPrice } from '@/shared/lib/currency';

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <img
            className="product-card__image"
            src={product.imageUrl}
            alt={product.title}
            loading="lazy"
          />
          <div className="product-card__body">
            <span className="product-card__category">{product.category}</span>
            <h3 className="product-card__title">{product.title}</h3>
            <p className="product-card__description">{product.description}</p>
            <p className="product-card__price">{formatPrice(product.price)}</p>
            <div className="product-card__actions">
              <Link className="btn btn--ghost" to={productPath(product.id)}>
                Подробнее
              </Link>
              <AddToCartButton product={product} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
