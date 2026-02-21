import { useMemo, useState } from 'react';
import { mockProducts } from '@/entities/product/model/mock-products';
import { CatalogFilter } from '@/features/catalog-filter/ui/CatalogFilter';
import { ProductGrid } from '@/widgets/product-grid/ui/ProductGrid';

export function CatalogPage() {
  const [query, setQuery] = useState('');

  const products = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return mockProducts;
    }

    return mockProducts.filter((product) =>
      [product.title, product.description, product.category].some((field) =>
        field.toLowerCase().includes(normalizedQuery),
      ),
    );
  }, [query]);

  return (
    <section className="section">
      <div className="section__header">
        <h1>Каталог</h1>
        <p>Поиск и карточки товаров готовы для подключения реального API.</p>
      </div>
      <CatalogFilter value={query} onChange={setQuery} />
      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <p className="empty-state">По вашему запросу ничего не найдено.</p>
      )}
    </section>
  );
}
