export declare class Product {
    private sku;
    private name;
    protected price: number;
    constructor(sku: string, name: string, price: number);
    displayDetails(): string;
    getPriceWithTax(taxRate?: number): number;
}
//# sourceMappingURL=Product.d.ts.map