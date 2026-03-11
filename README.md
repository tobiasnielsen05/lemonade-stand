# Lemonade Stand React App 🍋

## Description

This project is a React application built as part of a web development assignment.
The application simulates a small lemonade stand where users can manage profit and purchase lemon drinks.

The project is divided into three parts:

* **Part 1:** State management using React `useState`
* **Part 2:** Global state management using **Redux Toolkit**
* **Part 3:** Routing with **React Router** and API integration

---

## Features

* Sell lemonade and increase profit
* Buy lemons and decrease profit
* Global state management using Redux
* Navigation using React Router
* Fetch drinks from an external API
* Add drinks to cart
* Increase or decrease quantity in cart
* Remove items from cart
* Checkout summary showing total items and total price

---

## Technologies Used

* React
* Redux Toolkit
* React Router
* JavaScript (ES6)
* CSS
* Vite

---

## API Used

Drink data is fetched from:

https://www.thecocktaildb.com/api/json/v1/1/search.php?s=lemon

---

## Installation

Clone the repository:

```
git clone https://github.com/YOUR_USERNAME/lemonade-stand.git
```

Navigate to the project folder:

```
cd lemonade-stand
```

Install dependencies:

```
npm install
```

Run the development server:

```
npm run dev
```

---

## Project Structure

```
src
 ├ components
 │   └ Navbar.jsx
 ├ pages
 │   ├ Home.jsx
 │   ├ Shop.jsx
 │   └ Cart.jsx
 ├ redux
 │   ├ cartSlice.js
 │   ├ profitSlice.js
 │   └ store.js
 ├ App.jsx
 └ main.jsx
```

---

## Author

Created as part of a web development assignment.