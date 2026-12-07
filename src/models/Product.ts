export class Product {

    private sku: string;
    name: string;
    protected price: number;

    constructor(sku: string, name: string, price: number) {

        this.sku = sku
        this.name = name
        this.price = price
    }

    displayDetails(): string {

        return `Product Name: ${this.name}, Product SKU : ${this.sku}, Product Price : ${this.price}`

    }

    getPriceWithTax(taxRate: number = 0): number {
        return this.price + (this.price * (taxRate / 100))
    }

    // Getter to access the product price
    get productPrice(): number {
        return this.price;
    }

}
