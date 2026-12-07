import { Product } from "../models/Product.js";
// Function to sort products by price in ascending order
export function sortByPrice(products) {
    return products.sort((a, b) => a.productPrice - b.productPrice);
}
// Function to sort products alphabetically by name
export function sortByName(products) {
    return products.sort((a, b) => a.name.localeCompare(b.name));
}
//# sourceMappingURL=productSorter.js.map