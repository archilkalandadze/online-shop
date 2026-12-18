export interface ProductData { id: number; title: string; price: number; }
export class Product implements ProductData {
  constructor(public id: number, public title: string, public price: number) {}
  label(): string { return `${this.title} - $${this.price}`; }
}
export class Cart extends Product {
  // This subclass represents a product selected for the cart.
  override label(): string { return `Cart: ${super.label()}`; }
}
export class Basket {
  private items: ProductData[] = [];
  constructor(items: ProductData[] = []) { this.items = items; }
  get products(): ProductData[] { return [...this.items]; }
  add(product: ProductData): void { this.items.push(product); }
  remove(index: number): void { this.items.splice(index, 1); }
  clear(): void { this.items = []; }
  get total(): number { return this.items.reduce((sum, p) => sum + p.price, 0); }
}
export function search(products: ProductData[], text: string): ProductData[] {
  return products.filter(p => p.title.toLowerCase().includes(text.toLowerCase()));
}
