// KHỞI TẠO GIỎ HÀNG
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.getElementById("cart-count");
    if (cartCountEl) cartCountEl.textContent = count;
}

updateCartCount();

/* ======================
    SEARCH BOX
====================== */
const searchBtn = document.getElementById("search-btn");
const searchBox = document.getElementById("search-box");
const searchInput = document.getElementById("search-input");

searchBtn?.addEventListener("click", () => {
    if (!searchBox) return;
    searchBox.classList.toggle("active");
    if (searchBox.classList.contains("active")) {
        searchInput?.focus();
    } else if (searchInput) {
        searchInput.value = "";
    }
});

searchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        handleSearch(searchInput.value);
    }
});

function handleSearch(keyword) {
    const value = keyword.trim();
    if (!value) return;
    window.location.href = `products.html?q=${encodeURIComponent(value)}`;
}

/* ======================
    BANNER SLIDER
====================== */
/* ======================
    BANNER SLIDER
====================== */
let slideIndex = 0;

// CHỈ CHẠY SLIDER KHI CÓ BANNER (TRANG CHỦ)
if (document.querySelector(".banner-slide")) {
    showSlides();
}

function showSlides() {
    let slides = document.getElementsByClassName("banner-slide");

    if (slides.length === 0) return; // KHÔNG CÓ SLIDE THÌ THOÁT

    for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 4000);
}


/* ======================
   DỮ LIỆU SẢN PHẨM
====================== */
const PRODUCTS = [
    // BÓNG RỔ
    {cat:"bong-ro", name:"Bóng rổ Geru Star 7", brand:"Geru", price:390000, img:"assets/products/bongro1.jpg", desc:"Bóng thi đấu chuẩn kích thước số 7, độ bền cao, bám tay tốt."},
    {cat:"bong-ro", name:"Bóng rổ Streetball", brand:"Nike", price:520000, img:"assets/products/bongro2.jpg", desc:"Thiết kế tối ưu cho chơi ngoài trời, chống trượt và giữ hơi lâu."},

    // BÓNG ĐÁ
    {cat:"bong-da", name:"Bóng đá Nike Ball V1", brand:"Nike", price:450000, img:"assets/products/bongda1.jpg", desc:"Quả bóng luyện tập bền bỉ, phù hợp sân cỏ nhân tạo."},
    {cat:"bong-da", name:"Bóng đá Động Lực", brand:"Geru", price:380000, img:"assets/products/bongda2.jpg", desc:"Bóng đạt chuẩn thi đấu phong trào, lớp vỏ PU cao cấp."},

    // GIÀY
    {cat:"giay", name:"Giày thể thao Adidas Pro", brand:"Adidas", price:1590000, img:"assets/products/giay1.jpg", desc:"Đệm midsole êm ái, hỗ trợ vận động đa môn."},
    {cat:"giay", name:"Giày Nike ZoomX", brand:"Nike", price:2090000, img:"assets/products/giay2.jpg", desc:"Đế ZoomX nhẹ, hoàn hảo cho chạy bộ tốc độ."},

    // PHỤ KIỆN
    {cat:"phu-kien", name:"Balo thể thao Nike", brand:"Nike", price:320000, img:"assets/products/balo1.jpg", desc:"Ngăn chứa rộng, chất liệu chống nước nhẹ."},
    {cat:"phu-kien", name:"Bình nước Sport", brand:"Puma", price:120000, img:"assets/products/balo1.jpg", desc:"Dung tích 800ml, giữ nước mát lâu."},
    {cat:"phu-kien", name:"Áo Lakers Fan", brand:"Adidas", price:450000, img:"assets/products/ao1.jpg", desc:"Áo jersey cổ điển, thấm hút nhanh."},
    {cat:"phu-kien", name:"Áo Warriors Fan", brand:"Nike", price:470000, img:"assets/products/ao1.jpg", desc:"Phong cách trẻ trung, form rộng thoải mái."},
];

PRODUCTS.forEach((product, index) => {
    product.id = index;
});

const featuredIds = [0, 4, 8, 6];

function productCardTemplate(product, id) {
    return `
        <a class="product-card" href="product.html?id=${id}">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="price">${product.price.toLocaleString()}đ</div>
        </a>
    `;
}

function loadFeatured() {
    const container = document.getElementById("featured-products");
    if (!container) return;

    container.innerHTML = featuredIds
        .map(id => productCardTemplate(PRODUCTS[id], id))
        .join("");
}

loadFeatured();

/* ========================
    LOAD SẢN PHẨM THEO DANH MỤC
======================== */
function loadProducts() {
    if (!document.getElementById("product-container")) return;

    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get("cat");
    const keywordRaw = urlParams.get("q");
    const keyword = keywordRaw ? keywordRaw.toLowerCase() : "";

    let list = PRODUCTS;

    if (cat) {
        list = PRODUCTS.filter(p => p.cat === cat);
    }

    if (keyword) {
        list = list.filter(p =>
            p.name.toLowerCase().includes(keyword) ||
            p.brand.toLowerCase().includes(keyword)
        );
    }

    const title =
        cat === "bong-ro" ? "Bóng rổ"
      : cat === "bong-da" ? "Bóng đá"
      : cat === "giay" ? "Giày thể thao"
      : cat === "phu-kien" ? "Phụ kiện"
      : keyword ? `Kết quả cho "${keywordRaw}"` : "Tất cả sản phẩm";

    document.getElementById("category-title").textContent = title;
    document.getElementById("breadcrumb-name").textContent = title;

    if (searchInput && keywordRaw) {
        searchBox?.classList.add("active");
        searchInput.value = keywordRaw;
    }

    displayProducts(list);
}

function displayProducts(list) {
    const container = document.getElementById("product-container");
    container.innerHTML = list.map(p => productCardTemplate(p, p.id)).join("");
}

/* ========================
       LỌC THEO GIÁ
======================== */
document.querySelectorAll("input[name='price']").forEach(radio => {
    radio.addEventListener("change", filterAll);
});

document.querySelectorAll(".brand-check").forEach(chk => {
    chk.addEventListener("change", filterAll);
});

function filterAll() {
    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get("cat");
    const keyword = urlParams.get("q") ? urlParams.get("q").toLowerCase() : "";

    let list = cat ? PRODUCTS.filter(p => p.cat === cat) : [...PRODUCTS];

    if (keyword) {
        list = list.filter(p =>
            p.name.toLowerCase().includes(keyword) ||
            p.brand.toLowerCase().includes(keyword)
        );
    }

    // Lọc giá
    const price = document.querySelector("input[name='price']:checked");
    if (price) {
        const [min, max] = price.value.split("-").map(Number);
        list = list.filter(p => p.price >= min && p.price <= max);
    }

    // Lọc brand
    const brands = [...document.querySelectorAll(".brand-check:checked")].map(b => b.value);
    if (brands.length > 0) {
        list = list.filter(p => brands.includes(p.brand));
    }

    displayProducts(list);
}

function resetFilters() {
    document.querySelectorAll("input[name='price']").forEach(r => (r.checked = false));
    document.querySelectorAll(".brand-check").forEach(c => (c.checked = false));
    loadProducts();
}

loadProducts();
/* ==========================
    TRANG CHI TIẾT SẢN PHẨM
========================== */
function loadProductDetail() {
    if (!window.location.href.includes("product.html")) return;

    const urlParams = new URLSearchParams(window.location.search);
    const id = Number(urlParams.get("id")); // id sản phẩm

    const p = PRODUCTS[id];
    if (!p) {
        document.getElementById("p-name").textContent = "Không tìm thấy sản phẩm";
        return;
    }

    // breadcrumb
    document.getElementById("breadcrumb-cat").textContent = p.cat;
    document.getElementById("breadcrumb-cat").href = "products.html?cat=" + p.cat;
    document.getElementById("breadcrumb-name").textContent = p.name;

    // hiển thị thông tin
    document.getElementById("p-name").textContent = p.name;
    document.getElementById("p-brand").textContent = p.brand;
    document.getElementById("p-price").textContent = p.price.toLocaleString() + "đ";
    document.getElementById("p-desc").textContent = p.desc || "Sản phẩm chính hãng, chất lượng cao, phù hợp nhu cầu thể thao.";

    document.getElementById("main-img").src = p.img;

    // thumbnails (ảnh phụ → ở đây dùng ảnh chính lặp lại 3 lần)
    document.getElementById("thumbs").innerHTML = `
        <img src="${p.img}" onclick="swapImg('${p.img}')">
        <img src="${p.img}" onclick="swapImg('${p.img}')">
        <img src="${p.img}" onclick="swapImg('${p.img}')">
    `;

    // thêm vào giỏ
    document.getElementById("add-cart").addEventListener("click", () => {
        addToCart(p);
    });
}

function swapImg(src) {
    document.getElementById("main-img").src = src;
}

loadProductDetail();
/* ==========================
      GIỎ HÀNG (LOCALSTORAGE)
========================== */

let cartSidebar = document.getElementById("cart-sidebar");
let cartItemsBox = document.getElementById("cart-items");
let cartTotalBox = document.getElementById("cart-total");

// Mở sidebar
document.getElementById("cart-btn")?.addEventListener("click", () => {
    if (!cartSidebar) return;
    cartSidebar.classList.add("active");
    renderCart();
});

// Đóng sidebar
document.getElementById("close-cart")?.addEventListener("click", () => {
    cartSidebar?.classList.remove("active");
});

// Lưu giỏ hàng
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Thêm vào giỏ
function addToCart(product) {
    let item = cart.find(i => i.name === product.name);

    if (item) item.quantity++;
    else cart.push({...product, quantity: 1});

    saveCart();
    renderCart();
    cartSidebar?.classList.add("active");
}

// Render giỏ hàng
function renderCart() {
    if (!cartItemsBox || !cartTotalBox) return;
    cartItemsBox.innerHTML = "";

    let total = 0;

    cart.forEach((p, index) => {
        total += p.price * p.quantity;

        cartItemsBox.innerHTML += `
            <div class="cart-item">
                <img src="${p.img}">
                <div class="cart-info">
                    <h4>${p.name}</h4>
                    <div class="cart-qty">
                        <button onclick="changeQty(${index}, -1)">-</button>
                        <span>${p.quantity}</span>
                        <button onclick="changeQty(${index}, 1)">+</button>
                    </div>
                    <p>${(p.price * p.quantity).toLocaleString()}đ</p>
                </div>
            </div>
        `;
    });

    cartTotalBox.textContent = total.toLocaleString() + "đ";
}

// Thay đổi số lượng
function changeQty(index, value) {
    cart[index].quantity += value;

    if (cart[index].quantity <= 0) cart.splice(index, 1);

    saveCart();
    renderCart();
}

/* ==========================
      CHECKOUT PAGE
========================== */

function goCheckout() {
    window.location.href = "checkout.html";
}

function loadCheckout() {
    if (!window.location.pathname.includes("checkout.html")) return;

    const listBox = document.getElementById("checkout-list");
    const totalBox = document.getElementById("checkout-total");

    if (!listBox || !totalBox) return;

    let total = 0;

    listBox.innerHTML = cart.map(item => {
        total += item.price * item.quantity;

        return `
            <p>
                ${item.name} x ${item.quantity}
                — <strong>${(item.price * item.quantity).toLocaleString()}đ</strong>
            </p>
        `;
    }).join("");

    totalBox.textContent = total.toLocaleString() + "đ";
}

function finishOrder() {
    const name = document.getElementById("name")?.value.trim();
    const phone = document.getElementById("phone")?.value.trim();
    const address = document.getElementById("address")?.value.trim();

    if (!name || !phone || !address) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    alert("Đặt hàng thành công!\nCảm ơn bạn " + name);

    cart = [];
    saveCart();

    window.location.href = "checkout.html";
}

loadCheckout();
