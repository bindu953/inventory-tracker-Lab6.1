export declare class Product {
    private sku;
    name: string;
    protected price: number;
    constructor(sku: string, name: string, price: number);
    displayDetails(): string;
    getPriceWithTax(taxRate?: number): number;
    get productPrice(): number;
}
//# sourceMappingURL=Product.d.ts.map