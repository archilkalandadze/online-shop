export class Product {
    id;
    title;
    price;
    constructor(id, title, price) {
        this.id = id;
        this.title = title;
        this.price = price;
    }
    label() { return `${this.title} - $${this.price}`; }
}
export class Cart extends Product {
    // This subclass represents a product selected for the cart.
    label() { return `Cart: ${super.label()}`; }
}
export class Basket {
    items = [];
    constructor(items = []) { this.items = items; }
    get products() { return [...this.items]; }
    add(product) { this.items.push(product); }
    remove(index) { this.items.splice(index, 1); }
    clear() { this.items = []; }
    get total() { return this.items.reduce((sum, p) => sum + p.price, 0); }
}
export function search(products, text) {
    return products.filter(p => p.title.toLowerCase().includes(text.toLowerCase()));
}
