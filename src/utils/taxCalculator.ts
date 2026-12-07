// Import the Product type
import type { Product } from "../models/Product.js";

// Calculate the final product price including applicable tax
export function calculateTax(product: Product) {

    return product.getPriceWithTax()

}