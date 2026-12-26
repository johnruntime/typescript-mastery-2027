export type Product = { name: string; cents: number };

export const describe = (product: Product) =>
  `${product.name}: ${(product.cents / 100).toFixed(2)}`;
