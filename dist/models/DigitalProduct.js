// Import the Product base class
import { Product } from "./Product.js";
// DigitalProduct subclass inherits from Product
export class DigitalProduct extends Product {
    fileSize;
    // Constructor to initialize digital product properties
    constructor(sku, name, price, fileSize) {
        // Call the parent class constructor
        super(sku, name, price);
        this.fileSize = fileSize;
    }
    // Override the parent method to apply 0% tax
    getPriceWithTax() {
        return super.getPriceWithTax(0);
    }
    // Getter to return formatted file size in megabytes
    getFormattedFileSize() {
        return `${this.fileSize} MB`;
    }
    // Override the parent method to include file size
    displayDetails() {
        return `${super.displayDetails()}, File Size: ${this.getFormattedFileSize()}`;
    }
}
//# sourceMappingURL=DigitalProduct.js.map