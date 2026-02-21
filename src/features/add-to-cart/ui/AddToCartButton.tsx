import { useCart } from '@/app/providers/cart-provider';
import type { Product } from '@/entities/product/model/types';
import { Button } from '@/shared/ui/button/Button';

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart();

  return <Button onClick={() => addItem(product)}>В корзину</Button>;
}
