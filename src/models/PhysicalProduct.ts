// Import the Product base class
import { Product } from "./Product.js";


// Import the DiscountableProduct interface
import type { DiscountableProduct } from "../interfaces/DiscountableProduct.js"

// PhysicalProduct subclass inherits from Product
export class PhysicalProdct extends Product implements DiscountableProduct {

    private weight: number

    // Constructor to initialize physical product properties
    constructor(sku: string, name: string, price: number, weight: number) {

        // Call the parent class constructor
        super(sku, name, price)

        this.weight = weight
    }

    // Override the parent method to apply 10% tax
    override getPriceWithTax(): number {
        const taxRate = 10
        return super.getPriceWithTax(taxRate)
    }

    // Getter to return formatted weight in kilograms
    getformattedWeight(): string {
        return `${this.weight} kg`
    }

    // Override the parent method to include weight
    override displayDetails(): string {

        return `${super.displayDetails()}, Weight: ${this.getformattedWeight()}`;
    }

    // Challenge 1: Apply a percentage discount
    applyDiscount(discountPercentage: number): void {

        // Validate the discount percentage
        if (!Number.isFinite(discountPercentage) ||
            discountPercentage < 0 ||
            discountPercentage > 100) {

            throw new Error("Discount percentage must be between 0 and 100.");
        }

        // Calculate the discount amount
        const discountAmount: number =
            this.price * (discountPercentage / 100);

        // Update the product price
        this.price = this.price - discountAmount;
    }

}

