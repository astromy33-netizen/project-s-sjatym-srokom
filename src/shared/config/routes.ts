export const ROUTES = {
  home: '/',
  catalog: '/catalog',
  product: '/product/:productId',
  cart: '/cart',
  checkout: '/checkout',
} as const;

export const productPath = (productId: string) => `/product/${productId}`;
