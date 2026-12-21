# Inventory Management App

A clean and responsive **Inventory Management App** built using HTML, CSS and JavaScript. It helps a store manager maintain product details, monitor stock levels and view the current inventory value.

## Internship Project Details

- **Intern ID:** CIS1310
- **Name:** KIRUBAKARAN R
- **Internship Domain:** Full Stack Development
- **Project Name:** Inventory Management App
- **Technologies:** HTML5, CSS3, JavaScript

## Project Overview

The Inventory Management App is a browser-based application used to manage products in a store. Users can add new products, update existing product details, delete products, search the inventory and filter products by stock status. The dashboard automatically calculates the total number of products, total units, inventory value and low-stock items.

## Features

- Add a product with name, product code, unit price and quantity.
- Edit product information.
- Delete products after confirmation.
- Search by product name or product code.
- Filter products by all, low, healthy or out-of-stock status.
- Sort products by name, price or quantity.
- Automatically calculate total products, total units and inventory value.
- Display low-stock and out-of-stock labels.
- Export the inventory list as a CSV file.
- Save product data in browser Local Storage.
- Responsive dashboard for desktop, tablet and mobile screens.

## Project Structure

```text
Inventory-Management-App/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Download or clone this repository.
2. Open the `Inventory-Management-App` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the **Live Server** extension and click **Go Live**.
4. The Inventory Management dashboard will open in your browser.
5. Add, edit, search, filter and delete products to test the application.

No database or server setup is required. Product data is stored locally in the browser using Local Storage.

## Sample Products

The application starts with these sample inventory records:

| Product Code | Product Name | Unit Price | Quantity |
|---|---|---:|---:|
| P101 | Laptop | ₹45,000 | 10 |
| P102 | Mouse | ₹500 | 3 |
| P103 | Keyboard | ₹1,200 | 7 |
| P104 | Monitor | ₹12,000 | 2 |
| P105 | Headphone | ₹1,500 | 4 |

## Stock Status Logic

- **In Stock:** Quantity is greater than 5.
- **Low Stock:** Quantity is from 1 to 5.
- **Out of Stock:** Quantity is 0.

## Screenshots

Add your application screenshots in this section after running the project.

Example:
- `screenshots/dashboard.png`
- `screenshots/add-product.png`

## Learning Outcomes

- Practised creating a responsive web interface with HTML and CSS.
- Used JavaScript to implement CRUD operations.
- Worked with arrays, objects, events and DOM manipulation.
- Used Local Storage to preserve data in the browser.
- Implemented search, filtering, sorting and CSV export functionality.

## Future Improvements

- Connect the application to a database.
- Add user login and role-based access.
- Add supplier and category management.
- Add sales and purchase history.

## Author

**KIRUBAKARAN R**  
Full Stack Development Intern  
Intern ID: CIS1310
