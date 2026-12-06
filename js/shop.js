// shop.js - Role 2 (Business analyst)
// Pro Shop on shop.html. Keep it simple. Nothing here is written yet.
// Demo only: no real checkout or payment.
//
// Reserved IDs / classes (you add these to shop.html):
//   .chip           - category buttons, each with data-category="all", "bats", "gloves" ...
//   #product-list   - empty <div class="grid"> where product cards go
//   #cart-count     - text like "0 items"
//
// ----------------------------------------------------------------
// STEP 1 - The data
//   - Create a constant array named PRODUCTS; each product has name, category, price
//     (generic product names, not real brand names; at least 6 products)
//
// STEP 2 - Show products
//   - Write renderProducts(category): if category is "all" use every product,
//     otherwise PRODUCTS.filter(...) by category; build a card for each into
//     #product-list (name, category, price, an "Add to cart" button)
//   - Call renderProducts('all') on page load
//
// STEP 3 - Category buttons
//   - Add a click listener to each .chip that calls renderProducts with the
//     button's dataset.category, and moves the "active" class to that button
//
// STEP 4 - Cart counter
//   - Keep a variable itemsInCart = 0
//   - Because the buttons are re-created every time, listen for clicks on
//     #product-list and check event.target.closest('.add-to-cart')
//   - Add 1 and update #cart-count
//
// Check: each category shows the right products, and the counter goes up.


/* ==========================================================
   BRICKYARD CAGES - PRO SHOP
   Role 2: Business Analyst

   Features:
   - Product categories
   - Add to cart
   - View shopping cart
   - Increase/decrease quantities
   - Remove products
   - Automatic subtotal and total

   Demo only. No real checkout or payment.
   ========================================================== */


// STEP 1 - PRODUCT DATA


/* ==========================================================
   BRICKYARD CAGES - PRO SHOP
   Role 2: Business Analyst

   Features:
   - Product categories
   - Add to cart
   - View shopping cart
   - Increase/decrease quantities
   - Remove products
   - Automatic subtotal and total

   Demo only. No real checkout or payment.
   ========================================================== */


// STEP 1 - PRODUCT DATA

const PRODUCTS = [
  {
    id: 1,
    name: "Marucci CATX2 Connect",
    category: "bats",
    categoryLabel: "Bats",
    price: 399.99,
    description: "Balanced alloy construction for confident swings.",
    art: "⚾",
    tone: "gold"
  },
  {
    id: 2,
    name: "A2000 Infield Glove",
    category: "gloves",
    categoryLabel: "Gloves",
    price: 299.95,
    description: "A dependable feel for quick infield plays.",
    art: "🧤",
    tone: "blue"
  },
  {
    id: 3,
    name: "Pro Classic Batting Gloves",
    category: "batting-gloves",
    categoryLabel: "Batting Gloves",
    price: 39.99,
    description: "Lightweight grip and comfort at the plate.",
    art: "✦",
    tone: "rose"
  },
  {
    id: 4,
    name: "Defender Batting Helmet",
    category: "helmets",
    categoryLabel: "Helmets",
    price: 64.99,
    description: "Protective coverage for practice and game day.",
    art: "⛑",
    tone: "blue"
  },
  {
    id: 5,
    name: "Power Hitter Training Tee",
    category: "training-aids",
    categoryLabel: "Training Aids",
    price: 34.99,
    description: "A simple setup for repeatable swing practice.",
    art: "↗",
    tone: "gold"
  },
  {
    id: 6,
    name: "Brickyard Performance Hoodie",
    category: "apparel",
    categoryLabel: "Apparel",
    price: 54.99,
    description: "A comfortable layer before and after training.",
    art: "Ｂ",
    tone: "rose"
  },
  {
    id: 7,
    name: "Select Youth Baseball Bat",
    category: "bats",
    categoryLabel: "Bats",
    price: 89.99,
    description: "A lightweight option for developing hitters.",
    art: "⚾",
    tone: "blue"
  },
  {
    id: 8,
    name: "Practice Fielding Glove",
    category: "gloves",
    categoryLabel: "Gloves",
    price: 49.99,
    description: "A practice-ready glove for everyday reps.",
    art: "🧤",
    tone: "gold"
  }
];


// STEP 2 - PAGE ELEMENTS

const productList = document.getElementById("product-list");
const filterButtons = document.querySelectorAll(".shop-filter");
const cartCount = document.getElementById("cart-count");
const productCount = document.getElementById("product-count");

const viewCartButton = document.getElementById("view-cart");
const closeCartButton = document.getElementById("close-cart");
const cartPanel = document.getElementById("cart-panel");

const cartItemsContainer = document.getElementById("cart-items");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");


// Stop if the required shop HTML is missing.

if (
  !productList ||
  !cartCount ||
  !viewCartButton ||
  !closeCartButton ||
  !cartPanel ||
  !cartItemsContainer ||
  !cartSubtotal ||
  !cartTotal
) {
  console.error("Shop error: One or more required HTML elements are missing.");
} else {

  // STEP 3 - CART STORAGE

  const cart = new Map();


  // STEP 4 - FORMAT PRICES

  function formatPrice(price) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(price);
  }


  // STEP 5 - CREATE PRODUCT CARDS

  function createProductCard(product) {
    return `
      <article class="shop-product-card">

        <div class="shop-product-art ${product.tone}" aria-hidden="true">
          <span>${product.art}</span>
          <small>BRICKYARD<br>PRO SHOP</small>
        </div>

        <div class="shop-product-info">

          <p class="shop-product-category">${product.categoryLabel}</p>

          <h3>${product.name}</h3>

          <p class="shop-product-description">
            ${product.description}
          </p>

          <div class="shop-product-bottom">

            <strong>${formatPrice(product.price)}</strong>

            <button
              class="shop-add-button"
              type="button"
              data-add-to-cart="${product.id}">
              Add to cart <span aria-hidden="true">＋</span>
            </button>

          </div>
        </div>

      </article>
    `;
  }


  // STEP 6 - DISPLAY PRODUCTS

  function renderProducts(category = "all") {

    const visibleProducts = category === "all"
      ? PRODUCTS
      : PRODUCTS.filter(product => product.category === category);

    productList.innerHTML = visibleProducts
      .map(createProductCard)
      .join("");

    productCount.textContent =
      `Showing ${visibleProducts.length} product${visibleProducts.length === 1 ? "" : "s"}`;
  }


  // STEP 7 - CATEGORY FILTERS

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const selectedCategory = button.dataset.category;

      filterButtons.forEach(filter => {

        const active = filter === button;

        filter.classList.toggle("active", active);
        filter.setAttribute("aria-pressed", String(active));

      });

      renderProducts(selectedCategory);

    });

  });


  // STEP 8 - ADD PRODUCTS TO CART

  productList.addEventListener("click", event => {

    const addButton = event.target.closest("[data-add-to-cart]");

    if (!addButton) return;

    const productId = Number(addButton.dataset.addToCart);

    const product = PRODUCTS.find(item => item.id === productId);

    if (!product) return;

    if (cart.has(productId)) {

      cart.get(productId).quantity += 1;

    } else {

      cart.set(productId, {
        product: product,
        quantity: 1
      });

    }

    renderCart();

    addButton.innerHTML = 'Added <span aria-hidden="true">✓</span>';
    addButton.classList.add("added");

    window.setTimeout(() => {

      if (addButton.isConnected) {
        addButton.innerHTML = 'Add to cart <span aria-hidden="true">＋</span>';
        addButton.classList.remove("added");
      }

    }, 900);

  });


  // STEP 9 - DISPLAY CART

  function renderCart() {

    let totalItems = 0;
    let subtotal = 0;

    if (cart.size === 0) {

      cartItemsContainer.innerHTML =
        "<p>Your cart is empty. Add some gear to get started!</p>";

    } else {

      cartItemsContainer.innerHTML = Array.from(cart.entries())
        .map(([id, item]) => {

          const product = item.product;
          const quantity = item.quantity;
          const itemTotal = product.price * quantity;

          totalItems += quantity;
          subtotal += itemTotal;

          return `
            <div class="shop-cart-item">

              <div class="shop-cart-product">

                <h3>${product.name}</h3>

                <p>${formatPrice(product.price)} each</p>

                <strong>${formatPrice(itemTotal)}</strong>

              </div>

              <div class="shop-cart-controls">

                <button
                  type="button"
                  data-cart-action="decrease"
                  data-product-id="${id}"
                  aria-label="Decrease quantity">
                  −
                </button>

                <span>${quantity}</span>

                <button
                  type="button"
                  data-cart-action="increase"
                  data-product-id="${id}"
                  aria-label="Increase quantity">
                  +
                </button>

                <button
                  type="button"
                  data-cart-action="remove"
                  data-product-id="${id}">
                  Remove
                </button>

              </div>

            </div>
          `;

        }).join("");

    }

    // Update item counter and totals.

    cartCount.textContent = totalItems;

    cartSubtotal.textContent = formatPrice(subtotal);

    cartTotal.textContent = formatPrice(subtotal);

  }


  // STEP 10 - CART BUTTONS

  cartItemsContainer.addEventListener("click", event => {

    const button = event.target.closest("[data-cart-action]");

    if (!button) return;

    const productId = Number(button.dataset.productId);

    const action = button.dataset.cartAction;

    const item = cart.get(productId);

    if (!item) return;

    if (action === "increase") {

      item.quantity += 1;

    }

    if (action === "decrease") {

      item.quantity -= 1;

      if (item.quantity <= 0) {
        cart.delete(productId);
      }

    }

    if (action === "remove") {

      cart.delete(productId);

    }

    renderCart();

  });


  // STEP 11 - OPEN CART

  viewCartButton.addEventListener("click", () => {

    cartPanel.hidden = false;

    cartPanel.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

  });


  // STEP 12 - CLOSE CART

  closeCartButton.addEventListener("click", () => {

    cartPanel.hidden = true;

  });


  // STEP 13 - INITIAL PAGE LOAD

  renderProducts("all");

  renderCart();

}
