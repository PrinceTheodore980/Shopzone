// -----------------------------------------------------------
// 1. PRODUCT LIST (Updated with Descriptions)
// -----------------------------------------------------------
const products = [
    // --- ELECTRONICS ---
    {
        id: 1,
        name: "Juice Mixture",
        category: "electronics",
        price: 1499,
        originalPrice: 2499,
        rating: 4.4,
        image: "https://m.media-amazon.com/images/I/71bVKTcMjmL._AC_UF894,1000_QL80_.jpg",
        description: "Experience the power of fresh nutrition with this high-speed Juice Mixture. Featuring stainless steel blades and a powerful motor, it effortlessly blends fruits and vegetables into smooth, healthy drinks in seconds. Perfect for your morning routine."
    },
    {
        id: 2,
        name: "Amazon-Alexa-Echo",
        category: "electronics",
        price: 5399,
        originalPrice: 7999,
        rating: 4.2,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQooHGJ-VcGUh9kYFDZbpuzKDUhfJVHicK3OxF4S0Ha-nRLXgjXWacK5G6ZIvAyF5-afvXoBcy9RDZ6KM-DoSTdbbnlzmnD1-Epe9zS2v_6Pd3eIkBHYDqB940",
        description: "Transform your home with the Amazon Alexa Echo. Control your smart lights, play music, set reminders, and get weather updates just by using your voice. Its premium speaker design delivers crisp vocals and balanced bass."
    },
    {
        id: 3,
        name: "4K Monitor 27-inch",
        category: "electronics",
        price: 12999,
        originalPrice: 18999,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=60",
        description: "Immerse yourself in stunning visuals with this 27-inch 4K Monitor. Perfect for gaming and professional work."
    },
    {
        id: 4,
        name: "Bluetooth Soundbar",
        category: "electronics",
        price: 2499,
        originalPrice: 4499,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=500&q=60",
        description: "Elevate your TV experience with cinema-quality sound. Deep bass and clear treble for movies and music."
    },

    // --- FASHION ---
    {
        id: 5,
        name: "Men's Casual Checkered Shirt",
        category: "fashion",
        price: 799,
        originalPrice: 1499,
        rating: 4.0,
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRIe1v3z8XTaSa0Qq-n8OoXLMPbXOmaFiKpwj5Pvnrzgd4D2XSt-__xinV8u2XJVYhSltYAO8WOeToT6F-nltHL9STX6tBscoKGbwnEzig",
        description: "Upgrade your casual wardrobe with this stylish Checkered Shirt. Made from breathable cotton fabric, it offers a comfortable fit for all-day wear. Pairs perfectly with jeans or chinos for a smart-casual look."
    },
    {
        id: 6,
        name: "Women's Printed Kurti",
        category: "fashion",
        price: 699,
        originalPrice: 1399,
        rating: 4.3,
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQvY61_W2x5O6NPinh5cgc-CXDj78gK7inHNEGDMRN_Al_Rd3mZql-KCXa1PMbzpud8yvvW-2ttAc7JIeNPgUVj6GDKRC8ENXIZhDnTYF2x",
        description: "Embrace elegance with this beautifully Printed Kurti. Crafted with soft, lightweight fabric and intricate designs, it is perfect for festive occasions or daily office wear. A blend of tradition and modern style."
    },
    {
        id: 7,
        name: "Unisex Hooded Sweatshirt",
        category: "fashion",
        price: 999,
        originalPrice: 1899,
        rating: 4.2,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRiqOPJW2HLQEYK9NBsK1v87OGop3TSFCFzTwGqR0i5QlQW9v6knO2CTQz3E9nZ45tMfdUWKsZCZDQsf9aGzVOwUqh1qJ0R9ayDqQLKdAYmZM_yqqcEsw54zQ",
        description: "Stay warm and stylish with this premium fleece Hooded Sweatshirt. Unisex fit with a kangaroo pocket."
    },
    {
        id: 8,
        name: "Men's Slim Fit Jeans",
        category: "fashion",
        price: 1199,
        originalPrice: 1999,
        rating: 4.1,
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSW3jJNUP0DBxOcFMtBY9Y4bTI2l4YloFnBhtp-unsTSkdUiMyHzGaG3iqVkhGoxifdVEubeGaAN0VxrbN2EwdIFfdSsN8kt9E1meAhzWu1nhtAmAcB2YQXBEM",
        description: "Classic blue denim with a modern slim fit. durable and stretchable for maximum comfort."
    },

    // --- HOME & KITCHEN ---
    {
        id: 9,
        name: "Non-Stick Cookware Set",
        category: "home-kitchen",
        price: 1899,
        originalPrice: 2999,
        rating: 4.3,
        image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSkbeswnoSAUNZ1Mxg1EGyMMMzeb1ErmDYHPMnSZgCf3nGvQ0Abq_UBE71rHOiX_GHEweJ9RQw4-2QrTxjpKU3hyDVMdr8VlQaBdEOCxKDtYndHKkA2O_1dEg",
        description: "Cooking made healthy and easy. This 3-piece Non-Stick Cookware Set allows you to cook with minimal oil. The scratch-resistant coating ensures durability, and the ergonomic handles remain cool while cooking."
    },
    {
        id: 10,
        name: "Steel Water Bottle 1L",
        category: "home-kitchen",
        price: 499,
        originalPrice: 899,
        rating: 3.7,
        image: "https://m.media-amazon.com/images/I/61zqW+xSKzL.jpg",
        description: "Stay hydrated with this robust 1L Steel Water Bottle. Designed to keep your water cool for longer, it is leak-proof and rust-free. The sleek design fits easily into gym bags and car holders."
    },
    {
        id: 11,
        name: "Cotton Bedsheet Double",
        category: "home-kitchen",
        price: 999,
        originalPrice: 1899,
        rating: 4.0,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=500&q=60",
        description: "Soft, breathable, and pure cotton bedsheet with two pillow covers. Adds a premium touch to your bedroom."
    },
    {
        id: 12,
        name: "LED String Lights",
        category: "home-kitchen",
        price: 349,
        originalPrice: 699,
        rating: 4.5,
        image: "https://m.media-amazon.com/images/I/81FIwkFAlAL._AC_UF1000,1000_QL80_.jpg",
        description: "Brighten up your room with these warm white LED string lights. Perfect for festivals and home decor."
    },

    // --- BEAUTY ---
    {
        id: 13,
        name: "Vitamin C Face Serum",
        category: "beauty",
        price: 499,
        originalPrice: 999,
        rating: 4.4,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRXBqNOgtR-trElBpqkKkEdyEs3s6Jhv-rQNFgEkbeycLXQLqsMdjHCotSMfRDjWrB3toTBUHGTnh-vFaU4bCwsC-qkB8MCsJVT7bt7lIiRTQO7_espzhNZ",
        description: "Get glowing skin with our concentrated Vitamin C Serum. It helps reduce dark spots, brightens skin tone, and fights signs of aging. Lightweight and non-greasy formula suitable for all skin types."
    },
    {
        id: 14,
        name: "Moisturizing Body Lotion",
        category: "beauty",
        price: 399,
        originalPrice: 799,
        rating: 4.2,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQWJTQdtDF3Vfjvdkgz_HS7y2njaav9W8WNuk-jrpxU-WqrX7I2BILSBEz9MFcaq49CnDsBzITvHqDIdJlw68lftf-81ft4QIQ0YLpr2EyuH2YzES3qCqZQmQ",
        description: "Deep nourishment for dry skin. This Cocoa Butter Body Lotion provides 48-hour moisture, leaving your skin feeling soft, smooth, and smelling divine. Absorbs quickly without stickiness."
    },
    {
        id: 15,
        name: "Matte Lipstick Set",
        category: "beauty",
        price: 599,
        originalPrice: 1199,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=60",
        description: "Long-lasting matte finish lipsticks in 4 vibrant shades. Smudge-proof and water-resistant formula."
    },
    {
        id: 16,
        name: "Hair Fall Shampoo",
        category: "beauty",
        price: 349,
        originalPrice: 699,
        rating: 4.0,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ0j7BaYtOp5jMFZFWsVMjPXFNFugPx9ScXHkBKYA3w3yAzEMNWVfGIoSHiSQtJXKiQphaRyQvYmiHdJY0oqejqIgJL_PEkwLbFaWjdQQODEgLKFh3i5cR9c1k",
        description: "Strengthen your hair from roots to tips. Reduces hair fall and promotes healthy growth with onion extract."
    },

    // --- SPORTS ---
    {
        id: 17,
        name: "Anti-Slip Yoga Mat",
        category: "sports",
        price: 799,
        originalPrice: 1499,
        rating: 4.3,
        image: "https://www.gxmmat.us/cdn/shop/files/3-6-_-_-_3.webp?v=1750144385&width=1800",
        description: "Achieve perfect balance with this premium Anti-Slip Yoga Mat. It provides excellent cushioning for your joints and a textured surface for superior grip. Ideal for Yoga, Pilates, and floor exercises."
    },
    {
        id: 18,
        name: "Adjustable Dumbbell Set",
        category: "sports",
        price: 2499,
        originalPrice: 3999,
        rating: 4.2,
        image: "https://m.media-amazon.com/images/I/614RXLT513L.jpg",
        description: "Build muscle at home with this versatile Adjustable Dumbbell Set. Easily change weights to suit your workout intensity. Compact design saves space and replaces multiple dumbbells."
    },
    {
        id: 19,
        name: "Football (Bold Fit)",
        category: "sports",
        price: 699,
        originalPrice: 1299,
        rating: 4.1,
        image: "https://m.media-amazon.com/images/I/41BlH7crIGL._SR290,290_AC_.jpg",
        description: "Professional quality football with durable stitching. Perfect for practice and tournament play."
    },
    {
        id: 20,
        name: "Running Sports Shoes",
        category: "sports",
        price: 1599,
        originalPrice: 2799,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=60",
        description: "Lightweight running shoes with breathable mesh and shock-absorbing sole for maximum comfort."
    },

    // --- MOBILE ---
    {
        id: 21,
        name: "20W Fast Charger",
        category: "mobile-accessories",
        price: 799,
        originalPrice: 1499,
        rating: 4.2,
        image: "https://m.media-amazon.com/images/I/41938PWtxlL._AC_UF1000,1000_QL80_.jpg",
        description: "Power up your devices in no time with this 20W Fast Charger. Compatible with most smartphones and tablets, it offers over-voltage protection to keep your battery safe. Compact and travel-friendly."
    },
    {
        id: 22,
        name: "Shockproof Phone Case",
        category: "mobile-accessories",
        price: 349,
        originalPrice: 799,
        rating: 4.1,
        image: "https://m.media-amazon.com/images/I/61ZALO6N+qL._AC_UF1000,1000_QL80_.jpg",
        description: "Protect your phone with style using this clear Shockproof Case. Reinforced corners absorb impact from drops, while the raised edges protect the screen and camera. Slim profile fits perfectly in your pocket."
    },
    {
        id: 23,
        name: "Wired Earphones",
        category: "mobile-accessories",
        price: 499,
        originalPrice: 999,
        rating: 4.0,
        image: "https://resource.logitech.com/content/dam/logitech/en/products/video-conferencing/zone-wired-earbuds/zone-wired-earbuds-gallery-1-uc.png",
        description: "Deep bass and noise isolation. Comes with a built-in microphone for clear calls."
    },
    {
        id: 24,
        name: "10000mAh Power Bank",
        category: "mobile-accessories",
        price: 1299,
        originalPrice: 2499,
        rating: 4.3,
        image: "https://rukminim2.flixcart.com/image/480/640/xif0q/power-bank/a/w/u/10000-mah-power-bank-fast-charging-pup-tcpb-10kblk-power-up-original-imahyg8fc3shcjhh.jpeg?q=90",
        description: "High capacity power bank with dual USB output. Charge two devices simultaneously on the go."
    }
];

// INR formatter
function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
}

// -----------------------------------------------------------
// 2. STATE
// -----------------------------------------------------------
let cart = [];
let currentUser = null;
let users = JSON.parse(localStorage.getItem("shopzone_users")) || [];
let currentCategory = "all";

// DOM elements
const productContainer = document.getElementById("product-container");
const cartContainer = document.getElementById("cart-items-container");
const cartTotalElement = document.getElementById("cart-total");
const cartCountElement = document.getElementById("cart-count");

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const searchSuggestions = document.getElementById("search-suggestions");
const categoryButtons = document.querySelectorAll(".category-chip");
const christmasBanner = document.getElementById("christmas-banner");

// Sections
const heroSection = document.getElementById("hero");
const productSection = document.getElementById("product-section");
const cartSection = document.getElementById("cart-section");
const authSection = document.getElementById("auth-section");
const authLinksContainer = document.getElementById("auth-links");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

// -----------------------------------------------------------
// 3. RENDER PRODUCTS (Tailwind enhanced)
// -----------------------------------------------------------
function renderProducts(list) {
    productContainer.innerHTML = "";

    if (!list || list.length === 0) {
        productContainer.innerHTML = `<p class="no-results text-sm text-slate-500 mt-4">No products found.</p>`;
        return;
    }

    list.forEach(product => {
        const discount = Math.round(
            (product.originalPrice - product.price) / product.originalPrice * 100
        );

        const card = document.createElement("div");
        card.className = "product-card flex flex-col gap-2";

        card.innerHTML = `
            <img 
                src="${product.image}" 
                alt="${product.name}"
                onclick="viewSingleProduct(${product.id})"
                class="w-full h-44 object-contain mb-3 rounded-lg bg-slate-50 cursor-pointer hover:scale-105 transition-transform"
            >
            
            <h3 class="text-sm sm:text-base font-semibold text-slate-800 mb-1 line-clamp-2">
                ${product.name}
            </h3>

            <div class="rating-row flex items-center justify-between text-[0.75rem] text-slate-500 mb-1">
                <span class="rating-stars font-semibold">
                    ⭐ ${product.rating.toFixed(1)}/5
                </span>
                <span class="rating-count text-[0.7rem]">
                    Popular choice
                </span>
            </div>

            <div class="price-qty-row flex items-end justify-between gap-2 mt-1">
                <div class="price-row flex flex-wrap items-baseline gap-1">
                    <span class="price-discount text-lg font-bold">
                        ${formatINR(product.price)}
                    </span>
                    <span class="price-original text-xs line-through">
                        ${formatINR(product.originalPrice)}
                    </span>
                    <span class="discount-badge text-[0.7rem] px-2 py-0.5 rounded">
                        ${discount}% off
                    </span>
                </div>

                <input  
                    type="number"
                    id="qty-${product.id}"
                    class="qty-input w-16 text-center text-xs border rounded-md py-1"
                    min="1"
                    value="1"
                >
            </div>

            <p class="delivery-text mt-2 text-[0.75rem] text-emerald-700 font-medium flex items-center gap-1">
                <i class="fa-solid fa-truck-fast text-[0.7rem]"></i>
                Free delivery by Tomorrow
            </p>

            <button 
                class="add-btn mt-3 flex items-center justify-center gap-2 text-sm font-semibold"
                onclick="addToCart(${product.id},
                    document.getElementById('qty-${product.id}').value)"
            >
                <i class="fa-solid fa-cart-plus text-xs"></i>
                <span>Add to Cart</span>
            </button>
        `;

        productContainer.appendChild(card);
    });
}

// Only 8 products on home page
function renderFeaturedHome() {
    const featured = products.slice(0, 10);
    renderProducts(featured);
}

// -----------------------------------------------------------
// 4. CATEGORY FILTER
// -----------------------------------------------------------
categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        categoryButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const cat = btn.dataset.category;
        currentCategory = cat;

        if (cat === "all") {
            renderFeaturedHome();
        } else {
            const filtered = products.filter(p => p.category === cat);
            renderProducts(filtered);
        }
    });
});

// -----------------------------------------------------------
// 5. CART FUNCTIONS (Tailwind enhanced cart UI)
// -----------------------------------------------------------
function addToCart(productId, qty) {
    qty = Number(qty);
    if (qty < 1 || isNaN(qty)) qty = 1;

    const p = products.find(x => x.id === productId);
    if (!p) return;

    const exists = cart.find(x => x.id === productId);

    if (exists) {
        exists.quantity += qty;
    } else {
        cart.push({ ...p, quantity: qty });
    }

    updateCartUI();
    saveCartToStorage();

    // small visual feedback on button
    const btn = window.event?.target;
    if (btn) {
        const oldText = btn.innerText;
        btn.innerText = "Added!";
        btn.style.backgroundColor = "#22c55e";
        setTimeout(() => {
            btn.innerText = oldText;
            btn.style.backgroundColor = "";
        }, 900);
    }
}
// -----------------------------------------------------------
// NEW: CART PERSISTENCE HELPERS
// -----------------------------------------------------------
function saveCartToStorage() {
    if (currentUser) {
        // Save cart specifically for this user (using their email as a key)
        localStorage.setItem(`shopzone_cart_${currentUser.email}`, JSON.stringify(cart));
    } else {
        // Optional: Save a guest cart if no one is logged in
        localStorage.setItem("shopzone_guest_cart", JSON.stringify(cart));
    }
}

function loadCartFromStorage() {
    if (currentUser) {
        const savedCart = localStorage.getItem(`shopzone_cart_${currentUser.email}`);
        cart = savedCart ? JSON.parse(savedCart) : [];
    } else {
        const guestCart = localStorage.getItem("shopzone_guest_cart");
        cart = guestCart ? JSON.parse(guestCart) : [];
    }
    updateCartUI(); // Refresh the visual cart
}
function updateCartUI() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p class='text-sm text-slate-500'>Your cart is empty.</p>";
        cartCountElement.innerText = "0";
        cartTotalElement.innerText = formatINR(0);
        return;
    }

    let total = 0;
    let count = 0;

    cart.forEach((item, i) => {
        total += item.price * item.quantity;
        count += item.quantity;

        const row = document.createElement("div");
        // base cart-item + Tailwind layout
        row.className = "cart-item flex items-start justify-between gap-4";

        row.innerHTML = `
            <div class="flex gap-4">
                <div 
                    class="w-16 h-16 shrink-0 cursor-pointer border border-slate-200 rounded-md overflow-hidden"
                    onclick="viewSingleProduct(${item.id})"
                >
                    <img 
                        src="${item.image}" 
                        alt="${item.name}" 
                        class="w-full h-full object-contain bg-white"
                    >
                </div>

                <div class="space-y-1">
                    <h4 
                        class="font-semibold text-slate-800 text-sm sm:text-base cursor-pointer hover:text-sky-500 transition-colors"
                        onclick="viewSingleProduct(${item.id})"
                    >
                        ${item.name}
                    </h4>
                    <p class="text-xs text-slate-600">
                        Price: <span class="font-medium">${formatINR(item.price)}</span>
                    </p>
                    
                    <div class="cart-qty-row flex items-center gap-2 mt-1">
                        <button class="cart-qty-btn" onclick="changeCartQty(${i},-1)">-</button>
                        <span class="text-xs sm:text-sm font-medium w-4 text-center">${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="changeCartQty(${i},1)">+</button>
                    </div>
                    
                    <p class="text-xs text-slate-700">
                        Subtotal: <span class="font-semibold">${formatINR(item.price * item.quantity)}</span>
                    </p>
                </div>
            </div>

            <button 
                class="remove-btn text-xs sm:text-sm"
                onclick="removeFromCart(${i})"
            >
                Remove
            </button>
        `;

        cartContainer.appendChild(row);
    });

    cartCountElement.innerText = count;
    cartTotalElement.innerText = formatINR(total);
}

// -----------------------------------------------------------
// NEW: SINGLE PRODUCT VIEW (From Cart/Search)
// -----------------------------------------------------------
// -----------------------------------------------------------
// SINGLE PRODUCT VIEW (Standard Layout)
// -----------------------------------------------------------
function viewSingleProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    // 1. Hide ALL other sections (Hero, Cart, Auth, AND Orders)
    hideAllSections(); 

    // 2. Show Product Section
    productSection.classList.remove("hidden");
    
    // Remove grid layout to allow full width description
    productContainer.classList.remove("product-grid");

    // Update Headers
    const titleEl = productSection.querySelector("h2");
    if (titleEl) titleEl.innerText = "Product Details";
    const subtitleEl = productSection.querySelector("span.text-slate-500");
    if (subtitleEl) subtitleEl.innerText = "Viewing selected item";

    // 3. GENERATE LAYOUT (Same as Cart View)
    productContainer.innerHTML = ""; 
    
    const discount = Math.round((product.originalPrice - product.price) / product.originalPrice * 100);
    const descText = product.description || "Premium quality product from ShopZone. Enjoy the best features and durability.";

    const singleView = document.createElement("div");
    singleView.className = "flex flex-col md:flex-row gap-8 bg-white p-6 rounded-xl shadow-sm border-t-4 border-yellow-400";

    singleView.innerHTML = `
        <div class="w-full md:w-1/2 flex items-center justify-center bg-slate-50 rounded-lg p-4">
            <img 
                src="${product.image}" 
                alt="${product.name}" 
                class="max-h-[400px] object-contain hover:scale-105 transition-transform duration-300"
            >
        </div>

        <div class="w-full md:w-1/2 flex flex-col gap-4">
            <h1 class="text-2xl sm:text-3xl font-bold text-slate-800">${product.name}</h1>

            <div class="description-box bg-slate-50 p-4 rounded-lg border border-slate-100">
                <h3 class="text-sm font-bold text-slate-700 mb-1">About this item:</h3>
                <p class="text-slate-600 text-sm sm:text-base leading-relaxed">${descText}</p>
            </div>

            <div class="flex items-center gap-2">
                <span class="bg-emerald-600 text-white text-sm font-bold px-2 py-0.5 rounded">
                    ${product.rating.toFixed(1)} <i class="fa-solid fa-star text-xs"></i>
                </span>
                <span class="text-slate-500 text-sm font-medium">(Verified Purchase)</span>
            </div>

            <hr class="border-slate-200">

            <div>
                <div class="flex items-baseline gap-3">
                    <span class="text-rose-600 text-3xl font-bold">${formatINR(product.price)}</span>
                    <span class="text-slate-400 text-lg line-through">${formatINR(product.originalPrice)}</span>
                    <span class="text-emerald-600 font-bold text-sm">${discount}% OFF</span>
                </div>
                <p class="text-xs text-slate-500 mt-1">Inclusive of all taxes</p>
            </div>

            <div class="flex items-center gap-4 mt-2">
                <label class="font-medium text-slate-700">Quantity:</label>
                <input type="number" id="qty-single-${product.id}" value="1" min="1" class="border border-slate-300 rounded px-2 py-1 w-16 text-center font-bold">
            </div>

            <div class="flex flex-col sm:flex-row gap-3 mt-4">
                <button onclick="addToCart(${product.id}, document.getElementById('qty-single-${product.id}').value)" class="flex-1 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold py-3 rounded-full shadow-md transition-transform transform active:scale-95 flex items-center justify-center gap-2">
                    <i class="fa-solid fa-cart-plus"></i> Add to Cart
                </button>
                <button onclick="showHome()" class="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold py-3 rounded-full transition-colors flex items-center justify-center gap-2">
                    <i class="fa-solid fa-arrow-left"></i> Back to Shop
                </button>
            </div>
            
            <p class="text-sm text-slate-500 mt-2">
                <i class="fa-solid fa-truck text-emerald-600 mr-1"></i> Free Delivery by <strong>Tomorrow, 8 PM</strong>
            </p>
        </div>
    `;

    productContainer.appendChild(singleView);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function changeCartQty(i, change) {
    if (!cart[i]) return;
    cart[i].quantity += change;
    if (cart[i].quantity <= 0) cart.splice(i, 1);
    updateCartUI();
    saveCartToStorage();
}

function removeFromCart(i) {
    cart.splice(i, 1);
    updateCartUI();
    saveCartToStorage();
}

// Checkout
// OPEN PAYMENT MODAL
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    if (!currentUser) {
        alert("Please Sign In to proceed to checkout.");
        showLogin();
        return;
    }

    // Calculate Total
    const total = cart.reduce((s, it) => s + it.price * it.quantity, 0);
    
    // Update UI inside the modal
    document.getElementById("payment-total-display").innerText = formatINR(total);
    document.getElementById("pay-btn-text").innerText = `Pay ${formatINR(total)}`;
    
    // Show Modal
    document.getElementById("payment-modal").classList.remove("hidden");
}
// -----------------------------------------------------------
// 6. SEARCH + AUTOCOMPLETE (on all products)
// -----------------------------------------------------------
function getMatches(text) {
    text = text.toLowerCase();
    return products
        .filter(p => p.name.toLowerCase().includes(text))
        .slice(0, 8);
}

if (searchInput && searchButton && searchSuggestions) {

    // helper: build suggestion list for given text
    function openSuggestionsFor(text) {
        const query = text.trim();
        const list = query ? getMatches(query) : products.slice(0, 8);

        searchSuggestions.innerHTML = "";

        if (!list.length) {
            searchSuggestions.classList.remove("visible");
            return;
        }

        list.forEach(p => {
            const div = document.createElement("div");
            // base class + Tailwind utilities
            div.className = "search-suggestion-item flex justify-between items-center text-xs sm:text-sm";

            div.innerHTML = `
                <span class="search-suggestion-name flex-1 mr-2 truncate">
                    ${p.name}
                </span>
                <span class="search-suggestion-price font-semibold text-rose-600">
                    ${formatINR(p.price)}
                </span>
            `;

            div.addEventListener("mousedown", () => {
                searchInput.value = p.name;
                runSearch(p.name);
            });

            searchSuggestions.appendChild(div);
        });

        searchSuggestions.classList.add("visible");
    }

    // typing -> filter suggestions
    searchInput.addEventListener("input", () => {
        openSuggestionsFor(searchInput.value);
    });

    // clicking / focus -> show default suggestions (top products)
    searchInput.addEventListener("focus", () => {
        openSuggestionsFor(searchInput.value);
    });

    // hide a bit after blur so click works
    searchInput.addEventListener("blur", () => {
        setTimeout(() => {
            searchSuggestions.classList.remove("visible");
        }, 150);
    });

    searchButton.addEventListener("click", () => runSearch(searchInput.value));

    searchInput.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            e.preventDefault();
            runSearch(searchInput.value);
        }
    });
}

// -----------------------------------------------------------
// SEARCH FUNCTION (Updated with Auto-Scroll & View Reset)
// -----------------------------------------------------------
function runSearch(text) {
    const q = text.trim().toLowerCase();
    
    // 1. RESET VIEW (In case user was on Single Product or Cart page)
    // Bring back Hero & Categories so the page looks normal
    heroSection.classList.remove("hidden"); 
    const categorySection = document.getElementById("category-section");
    if (categorySection) categorySection.classList.remove("hidden");
    
    // Ensure Product Section is visible and in Grid Mode
    productSection.classList.remove("hidden");
    productContainer.classList.add("product-grid"); // Fixes layout if coming from single view
    
    // Hide Cart & Auth if open
    cartSection.classList.add("hidden");
    authSection.classList.add("hidden");

    // Update Title based on search
    const titleEl = productSection.querySelector("h2");
    const subtitleEl = productSection.querySelector("span.text-slate-500");
    
    if (titleEl) titleEl.innerText = q ? `Search Results for "${text}"` : "Featured Products";
    if (subtitleEl) subtitleEl.innerText = q ? `Showing matches for your search` : "Showing best picks for you ✨";

    // 2. FILTER & RENDER
    if (!q) {
        renderFeaturedHome();
    } else {
        const result = products.filter(p =>
            p.name.toLowerCase().includes(q) || 
            p.category.toLowerCase().includes(q)
        );
        renderProducts(result);
    }

    // 3. AUTO-SCROLL TO RESULTS (The Feature You Asked For)
    setTimeout(() => {
        productSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}
// -----------------------------------------------------------
// 7. CHRISTMAS BANNER (always on home page)
// -----------------------------------------------------------
function showChristmasBanner() {
    if (christmasBanner) {
        christmasBanner.classList.remove("hidden");
    }
}
function hideChristmasBanner() {
    if (christmasBanner) {
        christmasBanner.classList.add("hidden");
    }
}

// -----------------------------------------------------------
// 8. AUTH (Login/Signup) – with slightly nicer nav text
// -----------------------------------------------------------
function toggleAuthMode(mode) {
    if (mode === "login") {
        loginForm.classList.remove("hidden");
        signupForm.classList.add("hidden");
    } else {
        loginForm.classList.add("hidden");
        signupForm.classList.remove("hidden");
    }
}

function handleRegister(e) {
    e.preventDefault();

    const name = document.getElementById("reg-name").value.trim();
    const mail = document.getElementById("reg-email").value.trim();
    const phone = document.getElementById("reg-phone").value.trim(); // NEW
    const address = document.getElementById("reg-address").value.trim(); // NEW
    const pass = document.getElementById("reg-pass").value;

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(mail)) {
        alert("Enter a valid email address.");
        return;
    }

    // Phone Validation (Simple check for length)
    if (phone.length < 10) {
        alert("Please enter a valid 10-digit contact number.");
        return;
    }

    // Password Validation (like Amazon)
    if (pass.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }
    if (!/[A-Z]/i.test(pass)) {
        alert("Password must contain at least 1 letter.");
        return;
    }
    if (!/[0-9]/.test(pass)) {
        alert("Password must contain at least 1 number.");
        return;
    }

    // Check if exists
    if (users.find(u => u.email === mail)) {
        alert("Account already exists! Please sign in.");
        return;
    }

    users.push({ name, email: mail, phone: phone,address: address, pass });
    localStorage.setItem("shopzone_users", JSON.stringify(users));

    toggleAuthMode("login");
    showToast("Account created successfully! Please Sign in.");
}


function handleLogin(e) {
    e.preventDefault();

    const mail = document.getElementById("login-email").value.trim();
    const pass = document.getElementById("login-pass").value;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(mail)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Password empty check
    if (pass.length === 0) {
        alert("Password cannot be empty.");
        return;
    }

    const user = users.find(u => u.email === mail && u.pass === pass);

    if (!user) {
        alert("Wrong email or password");
        return;
    }

    currentUser = user;
    // ✅ ADD THIS: Remember the user is logged in (Session Persistence)
    localStorage.setItem("shopzone_current_session", JSON.stringify(currentUser));
   // ✅ ADD THIS: Load this specific user's cart
    loadCartFromStorage();

    updateNavForUser();
    showHome();
    closeAuth(); // Close the modal
}


function updateNavForUser() {
    if (!authLinksContainer) return;

    if (!currentUser) {
        authLinksContainer.innerHTML = `
            <a href="#" onclick="showLogin()" class="text-sm hover:text-sky-300">
                Sign In
            </a>
        `;
    } else {
        authLinksContainer.innerHTML = `
            <div class="group relative inline-block text-left">
                <button class="flex items-center gap-2 text-slate-700 hover:text-emerald-600 font-medium text-xs sm:text-sm">
                    <i class="fa-solid fa-user-circle text-lg"></i>
                    <span>${currentUser.name.split(" ")[0]}</span>
                    <i class="fa-solid fa-caret-down text-xs"></i>
                </button>

                <div class="absolute right-0 top-full pt-2 w-48 hidden group-hover:block z-50">
                    
                    <div class="bg-white shadow-xl rounded-lg border border-slate-100 py-2">
                        <div class="px-4 py-2 border-b border-slate-100">
                            <p class="text-xs text-slate-500">Signed in as</p>
                            <p class="text-sm font-bold text-slate-800 truncate">${currentUser.name}</p>
                        </div>
                        
                        <a href="#" onclick="showOrders()" class="block px-4 py-2 text-sm !text-slate-700 hover:bg-slate-50 transition-colors">
                            <i class="fa-solid fa-box mr-2 text-slate-400"></i> My Orders
                        </a>
                        
                        <a href="#" onclick="logout()" class="block px-4 py-2 text-sm !text-rose-600 hover:bg-rose-50 transition-colors">
                            <i class="fa-solid fa-right-from-bracket mr-2"></i> Logout
                        </a>
                    </div>
                </div>
            </div>
        `;
    }
}

function logout() {
    currentUser = null;
    
    // ✅ ADD THIS: Clear session
    localStorage.removeItem("shopzone_current_session");
    
    // ✅ ADD THIS: Clear cart variable (but we don't delete from storage, so it's saved for next time)
    cart = [];
    updateCartUI();
    
    updateNavForUser();
    showHome();
}

// -----------------------------------------------------------
// 9. NAVIGATION
// -----------------------------------------------------------
function hideAllSections() {
    heroSection.classList.add("hidden");
    productSection.classList.add("hidden");
    cartSection.classList.add("hidden");
    authSection.classList.add("hidden");
    
    // Hide Christmas Banner
    hideChristmasBanner();

    // Hide Orders Section
    const ordersSection = document.getElementById("orders-section");
    if (ordersSection) ordersSection.classList.add("hidden");

    // ✅ NEW: Explicitly hide the Category Section
    const categorySection = document.getElementById("category-section");
    if (categorySection) categorySection.classList.add("hidden");
}

function showHome() {
    hideAllSections();
    
    // Ensure Hero & Categories are visible
    heroSection.classList.remove("hidden");
    const categorySection = document.getElementById("category-section");
    if (categorySection) categorySection.classList.remove("hidden");

    // Show Products Section
    productSection.classList.remove("hidden");

    // ✅ FIX: Add the 'product-grid' class back so cards display correctly
    productContainer.classList.add("product-grid");

    // Reset Title
    const titleEl = productSection.querySelector("h2");
    if (titleEl) titleEl.innerText = "Featured Products";
    const subtitleEl = productSection.querySelector("span.text-slate-500");
    if (subtitleEl) subtitleEl.innerText = "Showing best picks for you ✨";

    // Reset Category
    currentCategory = "all";
    categoryButtons.forEach(btn => {
        if (btn.dataset.category === "all") btn.classList.add("active");
        else btn.classList.remove("active");
    });

    renderFeaturedHome();
    showChristmasBanner();
}


function toggleCart() {
    hideAllSections();
    cartSection.classList.remove("hidden");
    updateCartUI();
}

// OPEN the Login Modal
function showLogin() {
    // We do NOT hide the hero/product sections anymore.
    // We just show the overlay.
    const authSection = document.getElementById("auth-section");
    authSection.classList.remove("hidden"); // Show modal
    
    // Default to login view
    toggleAuthMode("login");
}

// CLOSE the Login Modal
function closeAuth() {
    const authSection = document.getElementById("auth-section");
    authSection.classList.add("hidden"); // Hide modal
}
// const categorySection = document.getElementById("category-section");
// if (categorySection) categorySection.classList.add("hidden");

// For "Explore Collection" button
function scrollToProducts() {
    showHome();
    setTimeout(() => {
        productSection.scrollIntoView({ behavior: "smooth" });
    }, 100);
}
// -----------------------------------------------------------
// 10. INITIALIZE (Run on Page Load)
// -----------------------------------------------------------

// 1. Check if user is already logged in from previous session
const savedSession = localStorage.getItem("shopzone_current_session");
if (savedSession) {
    currentUser = JSON.parse(savedSession);
}

// 2. Load Cart (For user or guest)
loadCartFromStorage();

// 3. Setup UI
updateNavForUser();
showHome(); // Starts at home
// ==========================================
// SHOPZONE LOGO INTRO – SHOW ONCE PER DAY
// ==========================================
(function setupLogoIntroOncePerDay() {
    const loader = document.getElementById("logo-loader");
    if (!loader) return;

    // today's date string, e.g., "2025-12-06"
    const today = new Date().toISOString().slice(0, 10);
    const KEY = "shopzone_logo_intro_seen";

    const lastSeen = localStorage.getItem(KEY);

    // if already seen today, hide instantly
    // if (lastSeen === today) {
    //     loader.classList.add("logo-loader-hidden");
    //     return;
    // }

    // otherwise, play the 3-second intro
    // total time: 3s animation + 0.3s buffer
    const INTRO_DURATION_MS = 3300;

    setTimeout(() => {
        loader.classList.add("logo-loader-hidden");
        // mark as seen for today
        localStorage.setItem(KEY, today);
    }, INTRO_DURATION_MS);
})();

// -----------------------------------------------------------
// HERO ANIMATION CONTROL (Runs on Reload, Stops after finish)
// -----------------------------------------------------------
(function handleHeroAnimation() {
    const hero = document.getElementById('hero');
    if (!hero) return;

    // 1. Always start fresh (remove class if it exists)
    hero.classList.remove('run-animation');

    // 2. Trigger Reflow (This ensures the browser sees the 'reset' before adding it back)
    void hero.offsetWidth; 

    // 3. Add the class to START the animation
    hero.classList.add('run-animation');

    // 4. Remove the class after 6 seconds (When animation is definitely done)
    // This "freezes" the state. So when you go to Cart and come back, 
    // there is no animation class, so it stays still.
    setTimeout(() => {
        hero.classList.remove('run-animation');
    }, 6000); 
})();
// -----------------------------------------------------------
// PAYMENT & ORDER LOGIC
// -----------------------------------------------------------

function closePayment() {
    document.getElementById("payment-modal").classList.add("hidden");
}

// Switch between Card, UPI, COD views
function togglePayment(method) {
    // 1. Update Buttons Styling
    const options = document.querySelectorAll(".payment-option");
    options.forEach(opt => {
        if (opt.querySelector("input").value === method) {
            opt.classList.add("active");
        } else {
            opt.classList.remove("active");
        }
    });

    // 2. Show/Hide Forms
    document.getElementById("pay-card-fields").classList.add("hidden");
    document.getElementById("pay-upi-fields").classList.add("hidden");
    document.getElementById("pay-cod-fields").classList.add("hidden");

    if (method === 'card') document.getElementById("pay-card-fields").classList.remove("hidden");
    if (method === 'upi') document.getElementById("pay-upi-fields").classList.remove("hidden");
    if (method === 'cod') document.getElementById("pay-cod-fields").classList.remove("hidden");
}

// -----------------------------------------------------------
// PAYMENT & ORDER LOGIC
// -----------------------------------------------------------

// HELPER: Show inline error
function showInputError(inputId, errorMsgId, message) {
    const input = document.getElementById(inputId);
    const errorSpan = document.getElementById(errorMsgId);
    
    // Add red border
    input.classList.add("input-error");
    
    // Show error text
    if (message) errorSpan.innerText = message;
    errorSpan.classList.remove("hidden");
}

// HELPER: Clear all errors
function clearPaymentErrors() {
    const inputs = document.querySelectorAll("#payment-modal input");
    const spans = document.querySelectorAll("#payment-modal span[id^='err-']");
    
    inputs.forEach(i => i.classList.remove("input-error"));
    spans.forEach(s => s.classList.add("hidden"));
}

// VALIDATE & CONFIRM ORDER (Saves to History)
function confirmOrder() {
    clearPaymentErrors();

    const method = document.querySelector('input[name="pay-method"]:checked').value;
    let isValid = true;

    // --- Validation Checks ---
    if (method === 'card') {
        const num = document.getElementById("card-num").value.replace(/\s/g, "");
        if (num.length !== 16 || isNaN(num)) { showInputError("card-num", "err-card-num", "Invalid Number"); isValid = false; }
        
        const exp = document.getElementById("card-exp").value;
        if (!exp.includes("/") || exp.length !== 5) { showInputError("card-exp", "err-card-exp", "Use MM/YY"); isValid = false; }
        
        const cvv = document.getElementById("card-cvv").value;
        if (cvv.length !== 3 || isNaN(cvv)) { showInputError("card-cvv", "err-card-cvv", "3 digits"); isValid = false; }
        
        const name = document.getElementById("card-name").value;
        if (name.trim() === "") { showInputError("card-name", "err-card-name", "Name required"); isValid = false; }

    } else if (method === 'upi') {
        const upiId = document.getElementById("upi-id").value;
        if (!upiId.includes("@")) { showInputError("upi-id", "err-upi-id", "Invalid UPI ID"); isValid = false; }
    }

    if (!isValid) return;

    // --- PROCESSING & SAVING ---
    const btn = window.event.currentTarget;
    const originalText = btn.innerHTML;
    btn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...`;
    btn.disabled = true;

    setTimeout(() => {
        const total = cart.reduce((s, it) => s + it.price * it.quantity, 0);
        const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
        
        // 1. SAVE THE ORDER TO LOCAL STORAGE
        const newOrder = {
            id: orderId,
            date: new Date().toLocaleDateString(),
            total: total,
            items: [...cart], // Save a copy of items
            status: "Arriving Tomorrow"
        };
        
        const orderKey = `shopzone_orders_${currentUser.email}`;
        const userOrders = JSON.parse(localStorage.getItem(orderKey) || "[]");
        userOrders.unshift(newOrder); // Add to top of list
        localStorage.setItem(orderKey, JSON.stringify(userOrders));

        // 2. Show Success Screen
        closePayment();
        document.getElementById("success-order-id").innerText = orderId;
        document.getElementById("success-customer").innerText = currentUser.name;
        document.getElementById("success-amount").innerText = formatINR(total);
        document.getElementById("success-method").innerText = method.toUpperCase();
        document.getElementById("success-modal").classList.remove("hidden");

        // 3. Clear Cart
        cart = [];
        updateCartUI();
        saveCartToStorage();

        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 2000);
}

// Auto-format Card Number (0000 0000 0000 0000)
document.getElementById('card-num').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    value = value.match(/.{1,4}/g)?.join(' ') || value; // Add space every 4 digits
    e.target.value = value;
});

// Auto-format Expiry (MM/YY)
document.getElementById('card-exp').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
});

function closeSuccessModal() {
    document.getElementById("success-modal").classList.add("hidden");
    showHome(); // Go back to home page
}

// -----------------------------------------------------------
// ORDER HISTORY & TRACKING FUNCTIONS
// -----------------------------------------------------------

// 1. Show Orders (Full Screen Enhanced Version)
function showOrders() {
    if (!currentUser) return;

    // Show Header/Footer
    document.querySelector('header').classList.remove('hidden');
    document.querySelector('footer').classList.remove('hidden');
    
    hideAllSections();
    document.getElementById("orders-section").classList.remove("hidden");
    
    const container = document.getElementById("orders-container");
    const orderKey = `shopzone_orders_${currentUser.email}`;
    const orders = JSON.parse(localStorage.getItem(orderKey) || "[]");

    // Filter Logic
    const searchText = document.getElementById("order-search")?.value.toLowerCase() || "";
    const filterStatus = document.getElementById("order-filter")?.value || "all";

    container.innerHTML = "";
    
    if (orders.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-sm border border-slate-200">
                <div class="bg-slate-100 p-6 rounded-full mb-4">
                    <i class="fa-solid fa-box-open text-4xl text-slate-400"></i>
                </div>
                <h3 class="text-lg font-bold text-slate-700">No orders placed yet</h3>
                <p class="text-slate-500 text-sm mb-6">Looks like you haven't bought anything yet.</p>
                <button onclick="showHome()" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded-full transition-transform transform active:scale-95 shadow-lg shadow-emerald-200">
                    Start Shopping
                </button>
            </div>`;
        return;
    }

    orders.forEach(order => {
        // Search & Filter Matching
        const matchesSearch = order.items.some(item => item.name.toLowerCase().includes(searchText)) || order.id.toLowerCase().includes(searchText);
        const isCancelled = order.status === "Cancelled";
        let matchesFilter = true;
        if (filterStatus === "active" && isCancelled) matchesFilter = false;
        if (filterStatus === "cancelled" && !isCancelled) matchesFilter = false;

        if (!matchesSearch || !matchesFilter) return; 

        let itemsHtml = order.items.map((item, index) => {
            const isItemCancelled = item.status === 'Cancelled';
            const isOrderCancelled = order.status === 'Cancelled'; 
            let actionButtons = "";

            if (isItemCancelled || isOrderCancelled) {
                actionButtons = `
                    <div class="flex items-center gap-3 mt-2">
                        <span class="inline-flex items-center gap-1 text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
                            <i class="fa-solid fa-ban"></i> Cancelled
                        </span>
                        <button onclick="buyAgain(${item.id})" class="text-xs font-bold text-emerald-600 hover:text-emerald-800 hover:underline">
                            Buy Again
                        </button>
                    </div>`;
            } else {
                actionButtons = `
                    <div class="flex flex-wrap gap-2 mt-3">
                        <button onclick="cancelOrderItem('${order.id}', ${index})" class="text-xs font-bold text-rose-600 border border-rose-200 bg-white hover:bg-rose-50 px-4 py-1.5 rounded-lg transition-colors">
                            Cancel Item
                        </button>
                        <button onclick="openTracking('${item.name.replace(/'/g, "\\'")}', '${item.image}', ${item.quantity})" class="text-xs font-bold text-slate-700 bg-yellow-400 hover:bg-yellow-500 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
                            Track Package
                        </button>
                        <button onclick="buyAgain(${item.id})" class="text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-4 py-1.5 rounded-lg transition-colors">
                            Buy Again
                        </button>
                    </div>`;
            }

            return `
            <div class="flex flex-col sm:flex-row gap-6 mt-4 border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                <div class="relative group">
                    <img src="${item.image}" class="w-24 h-24 object-contain bg-slate-50 rounded-lg p-2 border border-slate-200 cursor-pointer group-hover:scale-105 transition-transform" onclick="viewSingleProduct(${item.id})">
                </div>
                
                <div class="flex-1">
                    <h4 class="text-lg font-bold text-slate-800 hover:text-emerald-600 cursor-pointer mb-1" onclick="viewSingleProduct(${item.id})">
                        ${item.name}
                    </h4>
                    <p class="text-sm text-slate-500 mb-2">Quantity: <span class="font-semibold text-slate-700">${item.quantity}</span> &bull; Price: <span class="font-semibold text-slate-700">${formatINR(item.price)}</span></p>
                    
                    ${actionButtons}
                </div>
            </div>`;
        }).join("");

        const invoiceBtn = `
            <button onclick="downloadInvoice('${order.id}')" class="text-sm font-medium text-slate-500 hover:text-sky-600 flex items-center gap-2 transition-colors">
                <i class="fa-solid fa-file-invoice"></i> <span class="hidden sm:inline">Invoice</span>
            </button>
        `;

        // Card Container - Full width, white background
        const card = document.createElement("div");
        card.className = "bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden";
        
        card.innerHTML = `
            <div class="bg-slate-50/80 px-6 py-4 flex flex-wrap justify-between items-center gap-4 border-b border-slate-200">
                <div class="flex flex-wrap gap-6 text-sm">
                    <div>
                        <span class="block text-xs font-bold text-slate-400 uppercase tracking-wider">Order Placed</span>
                        <span class="font-semibold text-slate-700">${order.date}</span>
                    </div>
                    <div>
                        <span class="block text-xs font-bold text-slate-400 uppercase tracking-wider">Total</span>
                        <span class="font-semibold text-slate-700">${formatINR(order.total)}</span>
                    </div>
                    <div>
                        <span class="block text-xs font-bold text-slate-400 uppercase tracking-wider">Order ID</span>
                        <span class="font-mono text-slate-600">#${order.id}</span>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    ${invoiceBtn}
                </div>
            </div>

            <div class="p-6">
                ${itemsHtml}
            </div>
        `;
        container.appendChild(card);
    });
}
// 2. Open Tracking Modal
function openTracking(name, img, qty) {
    document.getElementById("track-name").innerText = name;
    document.getElementById("track-img").src = img;
    document.getElementById("track-qty").innerText = qty;
    document.getElementById("track-date-1").innerText = new Date().toLocaleDateString();
    
    document.getElementById("tracking-modal").classList.remove("hidden");
}

// 3. Close Tracking Modal
function closeTracking() {
    document.getElementById("tracking-modal").classList.add("hidden");
}

// -----------------------------------------------------------
// NEW FANTASTIC CANCEL FLOW
// -----------------------------------------------------------

let orderIdToCancel = null; // Stores ID temporarily

// 1. Triggered when user clicks "Cancel Order" button
function cancelOrder(orderId) {
    // Save the ID for later
    orderIdToCancel = orderId;
    
    // Show the "Are you sure?" Modal
    document.getElementById("confirm-modal").classList.remove("hidden");
}

// 2. Triggered when user clicks "Yes, Cancel" inside the modal
function processCancellation() {
    if (!orderIdToCancel) return;

    const orderKey = `shopzone_orders_${currentUser.email}`;
    const orders = JSON.parse(localStorage.getItem(orderKey) || "[]");

    const orderIndex = orders.findIndex(o => o.id === orderIdToCancel);

    if (orderIndex > -1) {
        // Update Status
        orders[orderIndex].status = "Cancelled";
        localStorage.setItem(orderKey, JSON.stringify(orders));

        // Close Confirm Modal
        closeConfirmModal();

        // Refresh List (Background)
        showOrders();

        // Show Success Modal
        setTimeout(() => {
            document.getElementById("cancel-success-modal").classList.remove("hidden");
        }, 300); // Small delay for smooth transition
    }
}

// 3. Close Helper Functions
function closeConfirmModal() {
    document.getElementById("confirm-modal").classList.add("hidden");
    orderIdToCancel = null; // Reset ID
}

function closeSuccessCancelModal() {
    document.getElementById("cancel-success-modal").classList.add("hidden");
}
// -----------------------------------------------------------
// TOAST NOTIFICATION SYSTEM (Normal Floating Version)
// -----------------------------------------------------------
let toastTimer;

function showToast(message) {
    const box = document.getElementById("toast-box");
    const text = document.getElementById("toast-text");

    if (!box || !text) return;

    // 1. Set Content
    text.innerText = message;

    // 2. Show (Remove hidden, then animate in)
    box.classList.remove("hidden");
    
    // Small timeout to allow the browser to process the 'hidden' removal before animating
    setTimeout(() => {
        box.classList.remove("translate-x-10", "opacity-0");
    }, 10);

    // 3. Reset Timer if one is already running (so it doesn't close early)
    if (toastTimer) clearTimeout(toastTimer);

    // 4. Auto Hide after 5 seconds
    toastTimer = setTimeout(() => {
        box.classList.add("translate-x-10", "opacity-0"); // Animate out
        
        // Wait for animation to finish before hiding completely
        setTimeout(() => {
            box.classList.add("hidden");
        }, 500); 
    }, 5000);
}
// Function to go from Success Modal -> My Orders
function viewMyOrdersFromSuccess() {
    // 1. Close the success popup
    document.getElementById("success-modal").classList.add("hidden");
    
    // 2. Open the Orders page (Newest order will be at the top)
    showOrders();
}
// -----------------------------------------------------------
// CANCEL INDIVIDUAL ITEM LOGIC
// -----------------------------------------------------------
let cancelTarget = null; // { orderId, itemIndex }

function cancelOrderItem(orderId, itemIndex) {
    cancelTarget = { orderId, itemIndex };
    // Show the "Are you sure?" Modal
    document.getElementById("confirm-modal").classList.remove("hidden");
}

function processCancellation() {
    if (!cancelTarget) return;

    const { orderId, itemIndex } = cancelTarget;
    const orderKey = `shopzone_orders_${currentUser.email}`;
    const orders = JSON.parse(localStorage.getItem(orderKey) || "[]");

    const orderIndex = orders.findIndex(o => o.id === orderId);

    if (orderIndex > -1) {
        // Mark specific item as cancelled
        if (!orders[orderIndex].items[itemIndex].status) {
            orders[orderIndex].items[itemIndex].status = "Cancelled";
        }
        
        // Save
        localStorage.setItem(orderKey, JSON.stringify(orders));

        // Refresh
        closeConfirmModal();
        showOrders();

        // Show Success Modal
        setTimeout(() => {
            document.getElementById("cancel-success-modal").classList.remove("hidden");
        }, 300);
    }
}
// -----------------------------------------------------------
// PASSWORD VISIBILITY TOGGLE
// -----------------------------------------------------------
function togglePassword(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);

    if (input.type === "password") {
        // Show Password
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash"); // Switch to 'slash' icon
    } else {
        // Hide Password
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye"); // Switch back to normal eye
    }
}
// -----------------------------------------------------------
// NEW: ENHANCEMENT HELPERS
// -----------------------------------------------------------

// 1. Buy Again: Instantly adds item to cart and opens cart
function buyAgain(productId) {
    addToCart(productId, 1);
    showToast("Added to Cart!");
    setTimeout(() => {
        toggleCart(); // Open cart to show the user
    }, 500);
}

// 2. Download Invoice: Simulates a download
function downloadInvoice(orderId) {
    // In a real app, this would download a PDF.
    // Here we just show a toast for effect.
    showToast(`Downloading Invoice for ${orderId}...`);
    
    // Simulate delay
    setTimeout(() => {
        alert("📄 Invoice downloaded successfully! (Simulation)");
    }, 1500);
}