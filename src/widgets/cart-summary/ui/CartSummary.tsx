import type { ReactNode } from 'react';
import { formatPrice } from '@/shared/lib/currency';

interface CartSummaryProps {
  totalItems: number;
  totalPrice: number;
  title?: string;
  children?: ReactNode;
}

export function CartSummary({
  totalItems,
  totalPrice,
  title = 'Итого',
  children,
}: CartSummaryProps) {
  return (
    <aside className="summary">
      <h2 className="summary__title">{title}</h2>
      <div className="summary__row">
        <span>Товаров</span>
        <strong>{totalItems}</strong>
      </div>
      <div className="summary__row">
        <span>Сумма</span>
        <strong>{formatPrice(totalPrice)}</strong>
      </div>
      {children ? <div className="summary__actions">{children}</div> : null}
    </aside>
  );
}
