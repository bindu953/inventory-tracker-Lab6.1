import { Product } from "./Product.js";
import type { DiscountableProduct } from "../interfaces/DiscountableProduct.js";
export declare class PhysicalProdct extends Product implements DiscountableProduct {
    private weight;
    constructor(sku: string, name: string, price: number, weight: number);
    getPriceWithTax(): number;
    getformattedWeight(): string;
    displayDetails(): string;
    applyDiscount(discountPercentage: number): void;
}
//# sourceMappingURL=PhysicalProduct.d.ts.map