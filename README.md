# Inventory Tracker - TypeScript and OOP

## Project Overview

This project is a simple inventory tracker developed using TypeScript
and Object-Oriented Programming (OOP). It manages physical and digital
products, displays product details, and calculates the final price
based on the applicable tax rate.

The project also includes a discount feature for physical products
using an interface and utility functions to sort products by price
or name.

## Features

- Create and manage physical and digital product objects.
- Display product details such as SKU, name, and price.
- Calculate 10% tax for physical products.
- Apply 0% tax for digital products.
- Display formatted weight in kilograms for physical products.
- Display formatted file size in megabytes for digital products.
- Apply percentage discounts to physical products.
- Validate discount percentages.
- Use polymorphism to display products and calculate prices with tax.
- Organize classes and utility functions into separate modules.
- Sort products by price in ascending order.
- Sort products alphabetically by name.

## Technologies Used

- TypeScript
- Node.js
- npm
- ES Modules
- Git and GitHub

## Project Structure

```
inventory-tracker/
├── src/
│   ├── models/
│   │   ├── Product.ts
│   │   ├── PhysicalProduct.ts
│   │   └── DigitalProduct.ts
│   ├── interfaces/
│   │   └── DiscountableProduct.ts
│   ├── utils/
│   │   ├── taxCalculator.ts
│   │   └── productSorter.ts
│   └── main.ts
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── reflections.md
└── README.md
```

## OOP Concepts Used

- **Inheritance:** PhysicalProduct and DigitalProduct extend the
  Product base class to reuse common properties and methods.

- **Encapsulation:** Access modifiers such as public, private, and
  protected are used to control access to class properties.

- **Abstraction:** The tax calculator utility hides the internal
  details of product-specific tax calculations.

- **Polymorphism:** Physical and digital products provide different
  implementations of the same methods.

- **Interfaces:** The DiscountableProduct interface defines the
  applyDiscount() method implemented by PhysicalProduct.

- **Method Overriding:** Subclasses override getPriceWithTax() and
  displayDetails() based on their specific requirements.

- **Getters:** Getter methods return formatted weight, file size,
  and provide controlled access to the product price for sorting.

- **Modularity:** Tax calculation and product sorting are organized
  into separate utility modules for better code reusability and
  maintainability.

## Challenges Implemented

### Challenge 1: DiscountableProduct Interface

Created a DiscountableProduct interface and implemented it in the
PhysicalProduct class.

The applyDiscount() method validates the discount percentage,
calculates the discount amount, and updates the product price.
Tax is then calculated based on the discounted price.

### Challenge 2: Product Sorting

Created a separate productSorter.ts utility module with two functions:

- `sortByPrice()` - Sorts products by price in ascending order.
- `sortByName()` - Sorts products alphabetically by name.

I used the built-in sort() method and localeCompare() to implement
the sorting functionality. A getter in the Product class provides
access to the protected price property.

## Installation and Setup

1. Clone or download the repository.

2. Navigate to the project directory.

3. Install the required dependencies:

   ```bash
   npm install
   ```

4. Compile the TypeScript files:

   ```bash
   npx tsc
   ```

5. Run the compiled JavaScript file:

   ```bash
   node dist/main.js
   ```

## Sample Output

```text
******** INVENTORY TRACKER ********

Product 1
Product Name: Table, Product SKU: SKU67893,
Product Price: $1200.00, Weight: 10 kg
Final Price with Tax: $1320.00
----------------------------------------

Product 2
Product Name: Laptop, Product SKU: SKU67894,
Product Price: $1000.00, Weight: 2.5 kg
Final Price with Tax: $1100.00
----------------------------------------
```

### Discount Calculation Example

| Description | Amount |
|-------------|--------|
| Original Price | $1200.00 |
| Discount (10%) | $120.00 |
| Discounted Price | $1080.00 |
| Tax (10%) | $108.00 |
| Final Price | $1188.00 |

## Learning Outcomes

Through this lab, I gained a better understanding of TypeScript
and Object-Oriented Programming concepts. I learned how to create
reusable classes, implement inheritance, override methods, use
access modifiers, and work with interfaces.

I also learned how to organize code into separate modules and use
polymorphism to handle different product types without repeating
the same logic.

I also learned how to create reusable sorting functions using the
built-in sort() and localeCompare() methods. This helped me understand
how to compare numeric and string values while keeping utility
functions separate from the main program.

## Reflection

The answers to the critical thinking questions are available in
[reflections.md](./reflections.md).

