// Import product classes
import { Product } from "./models/Product.js"

import { DigitalProduct } from "./models/DigitalProduct.js"

import { PhysicalProdct } from "./models/PhysicalProduct.js"

// Import the tax calculator utility
import { calculateTax } from "./utils/taxCalculator.js"

// Import product sorting utility
import { sortByPrice, sortByName } from "./utils/productSorter.js";

// Create physical product objects
const physicalProduct1 = new PhysicalProdct(
    "SKU67893", "Table", 1200, 10
)

const physicalProduct2 = new PhysicalProdct(
    "SKU67894", "Laptop", 1000, 2.5
)


// Create digital product objects
const digitalProduct1 = new DigitalProduct(
    "SKU67895", "TypeScript E-book", 50, 25
)

const digitalProduct2 = new DigitalProduct(
    "SKU67896", "Software License", 200, 500
)

// Create an inventory array to store both product types
const inventory: Product[] = [
    physicalProduct1,
    physicalProduct2,
    digitalProduct1,
    digitalProduct2
]

// Display inventory details
console.log("========== INVENTORY TRACKER ==========")

// Loop through the inventory array
inventory.forEach((product, index) => {
    // Display product number
    console.log(`\nProduct ${index + 1}`)

    // Display product details
    console.log(product.displayDetails())

    // Calculate the final price including tax
    const finalPrice: number = calculateTax(product)

    // Display the final price
    console.log(`Final Price with Tax: $${finalPrice.toFixed(2)}`)

    console.log("--------------------------------------------------------------------------------")
})

// ========================================
// Challenge 1: Apply Product Discount
// ========================================

console.log("\n******** PRODUCT DISCOUNT ********");

// Display product details before applying discount
console.log("\nBefore Discount:");

console.log(physicalProduct1.displayDetails());

console.log(
    `Final Price with Tax: $${calculateTax(physicalProduct1).toFixed(2)}`
);

// Apply a 10% discount to the physical product
const discountPercentage: number = 10;

physicalProduct1.applyDiscount(discountPercentage);

// Display product details after applying discount
console.log(`\nAfter Applying ${discountPercentage}% Discount:`);

console.log(physicalProduct1.displayDetails());

// Calculate the final price including tax after discount
console.log(
    `Final Price with Tax: $${calculateTax(physicalProduct1).toFixed(2)}`
);

console.log("----------------------------------------");

// Challenge 2: Sort products by price
console.log("\n******** PRODUCTS SORTED BY PRICE ********");

const sortedByPrice: Product[] = sortByPrice(inventory);

sortedByPrice.forEach((product) => {

    console.log(product.displayDetails());
});


// Challenge 2: Sort products by name
console.log("\n******** PRODUCTS SORTED BY NAME ********");

const sortedByName: Product[] = sortByName(inventory);

sortedByName.forEach((product) => {

    console.log(product.displayDetails());
});






