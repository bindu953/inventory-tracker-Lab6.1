// Import the Product base class
import { Product } from "./Product.js";
// PhysicalProduct subclass inherits from Product
export class PhysicalProdct extends Product {
    weight;
    // Constructor to initialize physical product properties
    constructor(sku, name, price, weight) {
        // Call the parent class constructor
        super(sku, name, price);
        this.weight = weight;
    }
    // Override the parent method to apply 10% tax
    getPriceWithTax() {
        const taxRate = 10;
        return super.getPriceWithTax(taxRate);
    }
    // Getter to return formatted weight in kilograms
    getformattedWeight() {
        return `${this.weight} kg`;
    }
    // Override the parent method to include weight
    displayDetails() {
        return `${super.displayDetails()}, Weight: ${this.getformattedWeight()}`;
    }
    // Challenge 1: Apply a percentage discount
    applyDiscount(discountPercentage) {
        // Validate the discount percentage
        if (!Number.isFinite(discountPercentage) ||
            discountPercentage < 0 ||
            discountPercentage > 100) {
            throw new Error("Discount percentage must be between 0 and 100.");
        }
        // Calculate the discount amount
        const discountAmount = this.price * (discountPercentage / 100);
        // Update the product price
        this.price = this.price - discountAmount;
    }
}
//# sourceMappingURL=PhysicalProduct.js.map