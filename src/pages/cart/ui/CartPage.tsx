import { Link } from 'react-router-dom';
import { useCart } from '@/app/providers/cart-provider';
import { ROUTES, productPath } from '@/shared/config/routes';
import { formatPrice } from '@/shared/lib/currency';
import { Button } from '@/shared/ui/button/Button';
import { CartSummary } from '@/widgets/cart-summary/ui/CartSummary';

export function CartPage() {
  const { items, totalItems, totalPrice, removeItem, clearCart } = useCart();

  if (!items.length) {
    return (
      <section className="section">
        <h1>Корзина пуста</h1>
        <p>Добавьте товары из каталога, чтобы оформить заказ.</p>
        <Link className="btn btn--primary" to={ROUTES.catalog}>
          Перейти в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="section cart-layout">
      <div>
        <h1>Корзина</h1>
        <ul className="cart-list">
          {items.map((item) => (
            <li className="cart-list__item" key={item.product.id}>
              <img
                className="cart-list__image"
                src={item.product.imageUrl}
                alt={item.product.title}
              />
              <div className="cart-list__content">
                <Link to={productPath(item.product.id)}>{item.product.title}</Link>
                <p>{formatPrice(item.product.price)}</p>
                <p>Количество: {item.quantity}</p>
              </div>
              <Button variant="ghost" onClick={() => removeItem(item.product.id)}>
                Удалить 1
              </Button>
            </li>
          ))}
        </ul>
      </div>
      <CartSummary totalItems={totalItems} totalPrice={totalPrice}>
        <Link className="btn btn--primary btn--full" to={ROUTES.checkout}>
          К оформлению
        </Link>
        <Button fullWidth variant="danger" onClick={clearCart}>
          Очистить корзину
        </Button>
      </CartSummary>
    </section>
  );
}
