// Import the Product base class
import { Product } from "./Product.js"

// DigitalProduct subclass inherits from Product
export class DigitalProduct extends Product{

   private fileSize: number

     // Constructor to initialize digital product properties
    constructor(sku: string,name: string,price:number,fileSize: number){
        
         // Call the parent class constructor
        super(sku,name,price)

        this.fileSize = fileSize
    }

    // Override the parent method to apply 0% tax
    override getPriceWithTax(): number {

        return super.getPriceWithTax(0)
        
    }

      // Getter to return formatted file size in megabytes
    getFormattedFileSize():string{

        return `${this.fileSize} MB`
    }

    // Override the parent method to include file size
    override displayDetails(): string {

        return `${super.displayDetails()}, File Size: ${this.getFormattedFileSize()}`;
    }
}

