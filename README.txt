# Top-G

Performance parts, workshop tools and riding gear for your bike. A black and yellow, racing-themed online shop built as a demo storefront.

Live demo: https://novaxdevhub-a11y.github.io/TOP-G/ (works once GitHub Pages is switched on for this repository)

## Overview

Top-G is a single-page shop for motorcycle parts, tools and riding gear. It runs entirely in the browser with plain HTML, CSS and JavaScript, so there is nothing to install and no build step. Open index.html and it works.

This is a demo. Sign-up, cart, checkout and payment are all simulated so the full customer journey can be shown without a server.

## Features

Look and feel
- Racing-style loading screen with a waving checkered flag, a rev gauge that climbs as the page loads, rotating tips and a checkered-flag sweep that reveals the shop.
- Hero section with an auto-advancing slideshow of 20 bike photos.
- A 3D spinning Top-G logo built with Three.js. Drag it to spin it.
- Black and yellow theme, fully responsive for phones, tablets and desktops.

Shopping
- 14 sample products across five categories: Powertrain, Ignition, Brakes, Tools and Gear.
- Category filters and search by part name or bike model.
- Product pages with a photo gallery, fitment details, information tabs and a "Frequently bought together" row.
- Cart with quantity controls. Delivery is free above Rs. 5,000, otherwise Rs. 199.
- Checkout with address validation and four payment options: UPI, card, net banking and cash on delivery (simulated).
- Order confirmation with an order number.

Accounts
- Login and sign-up screen shown right after the loading screen.
- Every new account gets its own user ID (TGU followed by five digits). Customers can log in with their user ID, email or mobile number.
- Each user has their own saved cart, order history and a My account page.

## Project structure

- index.html: page structure, loading screen, header and footer
- styles.css: all styling
- app.js: products, cart, checkout, accounts, 3D logo and slideshow
- logo.png: Top-G logo
- images/: 20 hero photos (bike-01.jpg to bike-20.jpg)
- images/parts/: product photos (part-01.jpg to part-15.jpg)

## Getting started

1. Download or clone this repository.
2. Open index.html in a modern browser such as Chrome, Edge, Firefox or Safari.

An internet connection is needed for the 3D library and the Google Fonts.

## Customising

Add or change a product: open app.js. The catalogue is the list P at the top. Each line is one product with its name, category, fitment, price in rupees and picture type.

Add product photos: photos are listed in PH in app.js. The number on the left is the product's position in the list P (the first product is 0). Use a part on a plain white background, square, 1000 px or larger.

Change the hero photos: replace the files in the images folder and keep the names bike-01.jpg to bike-20.jpg.

Change colours: edit the variables at the top of styles.css. The brand yellow is --yl.

Footer details: the address, phone number and email in the footer are placeholders. Replace them in index.html.

## Deploying

GitHub Pages: push the files to the root of the repository. Go to Settings, then Pages. Choose Deploy from a branch, select main and / (root), then save. Your site appears at https://novaxdevhub-a11y.github.io/repository/

Netlify: drag the project folder onto https://app.netlify.com/drop

## Demo limitations

- Accounts are stored in the visitor's own browser only. They do not sync between devices, and the password hashing is not real security.
- Payments are simulated. No money moves and no card details are collected.
- Orders are saved in the browser and shown only on the account page.
- Products are a fixed list in app.js, with no admin screen.

## Roadmap

- Real user accounts with a backend
- Online payments
- Owner-only Add product form with photo upload
- Order tracking and email confirmations
- Shop by bike (make, model, year)

## Photos and licence

The bike and product photos are sample images for demonstration. Make sure you have the right to use every photo before running a live shop. No software licence has been chosen yet, so all rights remain with the author until one is added.
