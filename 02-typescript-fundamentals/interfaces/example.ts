import assert from "node:assert/strict";

interface Entity {
  id: number;
}
interface Product extends Entity {
  name: string;
  price: number;
}
interface Priced {
  total(quantity: number): number;
}

class CartLine implements Priced {
  private readonly product: Product;
  constructor(product: Product) {
    this.product = product;
  }
  total(quantity: number): number {
    return this.product.price * quantity;
  }
}

assert.equal(new CartLine({ id: 1, name: "Pen", price: 2 }).total(3), 6);
console.log("interfaces: ok");
