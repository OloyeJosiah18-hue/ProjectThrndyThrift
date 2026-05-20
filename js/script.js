// ===============================
// TrendyThrift Cart System
// ===============================

let cart = JSON.parse(localStorage.getItem('cartItems')) || [];

const cartButtons = document.querySelectorAll('.add-cart');

// ===============================
// CART BADGE
// ===============================

const navContainer = document.querySelector('.navbar .container');

const cartBadge = document.createElement('a');
cartBadge.href = 'cart.html';

cartBadge.classList.add(
    'text-white',
    'fw-bold',
    'ms-3',
    'text-decoration-none'
);

cartBadge.innerHTML = `
    <i class="fa-solid fa-cart-shopping"></i>
    Cart (<span id="cart-count">${cart.length}</span>)
`;

navContainer.appendChild(cartBadge);

// ===============================
// ADD TO CART
// ===============================

cartButtons.forEach(button => { 

    button.addEventListener('click', () => {

        const productCard = button.closest('.product-card');

        const product = {
            name: productCard.querySelector('h5').innerText,
            price: productCard.querySelector('h6').innerText,
            image: productCard.querySelector('img').src
        };

        cart.push(product);

        localStorage.setItem('cartItems', JSON.stringify(cart));

        document.getElementById('cart-count').textContent = cart.length;

        button.innerHTML = 'Added ✓';
        button.classList.remove('btn-dark');
        button.classList.add('btn-success');

        setTimeout(() => {
            window.location.href = 'cart.html';
        }, 700);

    });

});

// ===============================
// DISPLAY CART ITEMS
// ===============================

const cartContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const totalItems = document.getElementById('total-items');

if (cartContainer) {

    cartContainer.innerHTML = '';

    let total = 0;

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="fa-solid fa-cart-shopping display-1 text-warning"></i>
                <h3 class="mt-4">Your cart is empty</h3>
            </div>
        `;

    } else {

        cart.forEach((item, index) => {

            const price = parseInt(item.price.replace(/[^0-9]/g, ''));

            total += price;

            const cartItem = document.createElement('div');

            cartItem.classList.add('col-md-4');

            cartItem.innerHTML = `
                <div class="card product-card h-100 shadow-sm border-0">

                    <img src="${item.image}" class="card-img-top" alt="${item.name}">

                    <div class="card-body text-center">
                        <h5>${item.name}</h5>
                        <h6 class="text-warning">${item.price}</h6>

                        <button class="btn btn-danger remove-item mt-3" data-index="${index}">
                            <i class="fa-solid fa-trash"></i>
                            Remove
                        </button>
                    </div>
                </div>
            `;

            cartContainer.appendChild(cartItem);

        });

        cartTotal.textContent = total.toLocaleString();

        if (totalItems) {
            totalItems.textContent = cart.length;
        }

    }

}

// ===============================
// REMOVE ITEM FROM CART
// ===============================

document.addEventListener('click', (e) => {

    if (e.target.closest('.remove-item')) {

        const button = e.target.closest('.remove-item');

        const index = button.dataset.index;

        cart.splice(index, 1);

        localStorage.setItem('cartItems', JSON.stringify(cart));

        location.reload();

    }

});

// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll('.card, .hero, section');

window.addEventListener('scroll', revealOnScroll);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {

        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add('show');
        }

    });

}

revealOnScroll();

// ===============================
// SEARCH FILTER
// ===============================

const shopSection = document.querySelector('.row.g-4');

if (shopSection) {

    const searchDiv = document.createElement('div');

    searchDiv.classList.add('mb-4');

    searchDiv.innerHTML = `
        <input 
            type="text" 
            id="searchInput" 
            class="form-control form-control-lg" 
            placeholder="Search products..."
        >
    `;

    const container = document.querySelector('.container');
    const heading = container.querySelector('.text-center');

    heading.after(searchDiv);

    const searchInput = document.getElementById('searchInput');

    searchInput.addEventListener('keyup', () => {

        const filter = searchInput.value.toLowerCase();

        const products = document.querySelectorAll('.product-card');

        products.forEach(product => {

            const text = product.innerText.toLowerCase();

            if (text.includes(filter)) {
                product.parentElement.style.display = 'block';
            } else {
                product.parentElement.style.display = 'none';
            }

        });

    });

}

// ===============================
// BACK TO TOP BUTTON
// ===============================

const topButton = document.createElement('button');

 topButton.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
 topButton.id = 'topBtn';

 document.body.appendChild(topButton);

 window.addEventListener('scroll', () => {

    if (window.scrollY > 300) {
        topButton.style.display = 'block';
    } else {
        topButton.style.display = 'none';
    }

 });

 topButton.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

 });

// ===============================
// DARK MODE
// ===============================

const darkModeBtn = document.createElement('button');

 darkModeBtn.classList.add('btn', 'btn-warning', 'ms-3');
 darkModeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

 navContainer.appendChild(darkModeBtn);

 let darkMode = false;

 darkModeBtn.addEventListener('click', () => {

    darkMode = !darkMode;

    if (darkMode) {
        document.body.classList.add('dark-mode');
        darkModeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        document.body.classList.remove('dark-mode');
        darkModeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

 });
