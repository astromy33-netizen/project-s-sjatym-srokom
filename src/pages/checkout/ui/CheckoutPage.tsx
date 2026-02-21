import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/app/providers/cart-provider';
import { ROUTES } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button/Button';
import { CartSummary } from '@/widgets/cart-summary/ui/CartSummary';

export function CheckoutPage() {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
    clearCart();
  };

  if (isSubmitted) {
    return (
      <section className="section">
        <h1>Заказ успешно оформлен</h1>
        <p>Подтверждение отправлено на email. Спасибо за покупку.</p>
        <Link className="btn btn--primary" to={ROUTES.catalog}>
          Продолжить покупки
        </Link>
      </section>
    );
  }

  if (!items.length) {
    return (
      <section className="section">
        <h1>Оформление заказа</h1>
        <p>В корзине нет товаров.</p>
        <Link className="btn btn--primary" to={ROUTES.catalog}>
          Открыть каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="section checkout-layout">
      <form className="checkout-form" onSubmit={handleSubmit}>
        <h1>Оформление заказа</h1>
        <label className="field">
          <span>Имя</span>
          <input required name="name" placeholder="Иван Иванов" />
        </label>
        <label className="field">
          <span>Телефон</span>
          <input required name="phone" placeholder="+7 900 000 00 00" />
        </label>
        <label className="field">
          <span>Email</span>
          <input required name="email" type="email" placeholder="mail@example.com" />
        </label>
        <label className="field">
          <span>Адрес доставки</span>
          <textarea required name="address" rows={4} placeholder="Город, улица, дом" />
        </label>
        <Button fullWidth type="submit">
          Подтвердить заказ
        </Button>
      </form>
      <CartSummary title="Ваш заказ" totalItems={totalItems} totalPrice={totalPrice} />
    </section>
  );
}
