import { Basket, search, Product, Cart } from './dist/shop.js';
const phone = {id:1,title:'Phone',price:500};
test('add and total', () => { const b = new Basket(); b.add(phone); b.add(phone); expect(b.total).toBe(1000); });
test('remove', () => { const b = new Basket([phone]); b.remove(0); expect(b.total).toBe(0); });
test('clear', () => { const b = new Basket([phone]); b.clear(); expect(b.products).toEqual([]); });
test('search ignores case', () => { expect(search([phone], 'PHONE')).toEqual([phone]); expect(search([phone], 'abc')).toEqual([]); });
test('overridden label', () => { expect(new Cart(1,'Phone',500).label()).toBe('Cart: '+new Product(1,'Phone',500).label()); });
