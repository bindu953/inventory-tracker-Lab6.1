# Lab 1: TypeScript and Object-Oriented Programming - Reflection

## 1. How does TypeScript enforce type safety in this object-oriented program?

TypeScript enforces type safety by allowing me to define data types for
class properties, constructor parameters, method parameters, and return
values. For example, I defined SKU and name as strings, while price,
weight, and file size are numbers.

I also used a Product[] array to store both physical and digital product
objects. TypeScript helps identify incorrect data types and method calls
during development, which reduces runtime errors.

Additionally, the DiscountableProduct interface ensures that the
PhysicalProduct class implements the required applyDiscount() method
with the correct parameter and return types.

For Challenge 2, I used Product[] as the parameter and return type
for the sorting functions. This ensures that the sorting functions
work with product objects and helps prevent incorrect data types
from being passed to them.

## 2. How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?

Inheritance helped me reduce code duplication by defining common
properties and methods in the Product base class. Both PhysicalProduct
and DigitalProduct inherit the SKU, name, price, displayDetails(), and
getPriceWithTax() methods from the Product class.

I used super() in the subclass constructors to initialize the inherited
properties instead of repeating the same initialization logic.

I also reused the parent class's getPriceWithTax() method by passing
different tax rates for physical and digital products. Similarly, I
reused displayDetails() to include additional information such as weight
and file size.

This made my code more organized, reusable, and easier to maintain.

## 3. What are the benefits of using encapsulation and access modifiers

Encapsulation helps protect product data and provides controlled access
to class properties.

I used public for SKU and name so they can be accessed outside the class.
I used protected for price so that it can be accessed within the Product
class and its subclasses but cannot be directly modified from outside.

I used private for weight and file size because these properties belong
to their respective subclasses. Getter methods allow me to display the
formatted weight in kilograms and file size in megabytes without directly
accessing these properties.

For Challenge 1, I implemented the applyDiscount() method to validate
the discount percentage before updating the product price.

These access modifiers help prevent unwanted modifications and make
the application more secure, organized, and maintainable.

For Challenge 2, I added a public productPrice getter in the Product
class to access the protected price property. This allowed the sorting
utility to read the product price without directly modifying it.
This helped me understand how getters provide controlled access
to class properties while maintaining encapsulation.

## 4. If you had to add a new type of product (e.g., a SubscriptionProduct),
how would polymorphism make this extension straightforward?

If I wanted to add a SubscriptionProduct, I could create a new class
that extends the Product base class. The new class would inherit the
common properties and methods and could have additional properties,
such as subscription duration or renewal period.

I could override the getPriceWithTax() and displayDetails() methods
according to the subscription product's requirements.

Since the inventory array accepts Product objects, I could add
SubscriptionProduct objects to the existing array without changing
the inventory structure.

The calculateTax() utility would automatically call the appropriate
getPriceWithTax() method based on the actual product object.

Polymorphism makes the application flexible and easier to extend
without making major changes to the existing code.

The sorting utility functions would also work with the new
SubscriptionProduct class because they accept an array of Product
objects. Since the new subclass inherits the common name and price
properties and the productPrice getter, the existing sorting logic
can be reused without additional changes.