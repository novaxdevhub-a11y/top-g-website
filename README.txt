TOP-G DEMO SHOP
================
Open index.html in Chrome/Edge to view it (internet is needed for the 3D wheel library and fonts).

FILES
  index.html        page structure, loading screen, header, footer, hidden product views
  styles.css        all colours, layout, mobile rules (yellow is --yl at the top), loading screen styles
  app.js            products, cart, checkout, product pages, 3D wheel, photo slideshow
  logo.png          Top-G logo (transparent background)
  images/bike-*.jpg 20 hero slideshow photos, in play order
  images/parts/     product photos (part-01.jpg to part-15.jpg)

LOADING SCREEN
  Checkered flag, rev gauge and progress bar show while the page loads, then a flag sweep reveals the shop.
  The tips are in the "tips" list inside the small script near the top of index.html.

ACCOUNTS
  Visitors must sign up or log in after the loading screen. Each account gets its own user ID (TGU plus 5 digits).
  This is a DEMO: accounts, carts and orders are saved in the visitor's own browser only (localStorage), not on a server,
  so they do not sync across devices and passwords are not truly secure. For real customers, connect a backend
  (for example Netlify Identity, Firebase or Supabase) and replace the functions doLogin and doSignup in app.js.

ADD OR CHANGE A PRODUCT
  Open app.js. The product list is the array "P" at the very top.
  Each line is: [name, category, fitment, price in rupees, picture type]
  Product photos are listed in "PH": the number on the left is the product's position in "P" (first product is 0),
  the file names on the right are its photos. A product with 2 or more photos shows them as thumbnails.
  A product with no entry in PH shows a drawn picture instead.
  Best photo: part on a plain white background, square, 1000 px or larger.

CHANGE THE HERO PHOTOS
  Replace files in images/ (keep the names bike-01.jpg to bike-20.jpg), or edit the list "IM" in app.js.

PUT IT ONLINE (Netlify)
  Drag this whole folder onto https://app.netlify.com/drop

NOTES
  Payments are a demo only. No real payment is taken.
  Phone, address and email in the footer are placeholders.
  Check you have the rights to every photo before using them on a live shop.
