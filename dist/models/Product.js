export class Product {
    sku;
    name;
    price;
    constructor(sku, name, price) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
    displayDetails() {
        return `Product Name: ${this.name}, Product SKU : ${this.sku}, Product Price : ${this.price}`;
    }
    getPriceWithTax(taxRate = 0) {
        return this.price + (this.price * (taxRate / 100));
    }
}
//# sourceMappingURL=Product.js.map