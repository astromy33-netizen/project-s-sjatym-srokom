import { Route, Routes } from 'react-router-dom';
import { CartPage } from '@/pages/cart/ui/CartPage';
import { CatalogPage } from '@/pages/catalog/ui/CatalogPage';
import { CheckoutPage } from '@/pages/checkout/ui/CheckoutPage';
import { HomePage } from '@/pages/home/ui/HomePage';
import { NotFoundPage } from '@/pages/not-found/ui/NotFoundPage';
import { ProductPage } from '@/pages/product/ui/ProductPage';
import { ROUTES } from '@/shared/config/routes';

export function AppRouter() {
  return (
    <Routes>
      <Route path={ROUTES.home} element={<HomePage />} />
      <Route path={ROUTES.catalog} element={<CatalogPage />} />
      <Route path={ROUTES.product} element={<ProductPage />} />
      <Route path={ROUTES.cart} element={<CartPage />} />
      <Route path={ROUTES.checkout} element={<CheckoutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
