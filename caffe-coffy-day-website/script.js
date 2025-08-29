document.addEventListener('DOMContentLoaded', () => {

    const menuItemsData = [
        { id: 1, name: 'Espresso', category: 'hot', price: 200, img: '../image blast/espresso.jpeg' },
        { id: 2, name: 'Latte', category: 'hot', price: 280, img: '../image blast/Latte-recipe.jpg' },
        { id: 3, name: 'Cappuccino', category: 'hot', price: 280, img: '../image blast/960px-Cappuccino_at_Sightglass_Coffee.jpg' },
        { id: 4, name: 'Iced Coffee', category: 'cold', price: 240, img: 'https://images.unsplash.com/photo-1598679253544-2c97992403ea?q=80&w=1974&auto=format&fit=crop' },
        { id: 5, name: 'Cold Brew', category: 'cold', price: 320, img: '../image blast/cold brew.jpeg' },
        { id: 6, name: 'Frappe', category: 'cold', price: 360, img: '../image blast/frappy.webp' },
        { id: 7, name: 'Croissant', category: 'snack', price: 220, img: '../image blast/cro.jpg' },
        { id: 8, name: 'Muffin', category: 'snack', price: 180, img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1964&auto=format&fit=crop' },
        { id: 9, name: 'Brownie', category: 'snack', price: 240, img: '../image blast/Brownie-Recipe-with-Cocoa-Powder.jpg' },
    ];

    const menuContainer = document.getElementById('menu-items');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cartButton = document.getElementById('cart-button');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = new bootstrap.Modal(document.getElementById('checkout-modal'));
    const checkoutForm = document.getElementById('checkout-form');
    const receiptModal = new bootstrap.Modal(document.getElementById('receipt-modal'));
    const receiptContent = document.getElementById('receipt-content');

    let cart = [];

    const renderMenu = (filter = 'all') => {
        menuContainer.innerHTML = '';
        const filteredItems = filter === 'all' ? menuItemsData : menuItemsData.filter(item => item.category === filter);

        filteredItems.forEach(item => {
            const menuItem = `
                <div class="col-md-6 col-lg-4 mb-4">
                    <div class="card menu-card h-100">
                        <img src="${item.img}" class="card-img-top" alt="${item.name}">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${item.name}</h5>
                            <p class="card-text price">₹${item.price.toFixed(2)}</p>
                            <button class="btn btn-primary mt-auto" onclick="addToCart(${item.id})">Add to Order</button>
                        </div>
                    </div>
                </div>
            `;
            menuContainer.innerHTML += menuItem;
        });
    };

    window.addToCart = (itemId) => {
        const item = menuItemsData.find(i => i.id === itemId);
        const cartItem = cart.find(i => i.id === itemId);

        if (cartItem) {
            cartItem.quantity++;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        updateCart();
    };

    const updateCart = () => {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let totalItems = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = 'Your cart is empty.';
            checkoutBtn.disabled = true;
        } else {
            cart.forEach(item => {
                total += item.price * item.quantity;
                totalItems += item.quantity;
                const cartItemEl = `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <span>${item.name} (x${item.quantity})</span>
                            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <div class="cart-item-actions">
                            <button class="btn btn-sm btn-danger" onclick="removeFromCart(${item.id})"><i class="fas fa-minus"></i></button>
                        </div>
                    </div>
                `;
                cartItemsContainer.innerHTML += cartItemEl;
            });
            checkoutBtn.disabled = false;
        }

        cartCount.textContent = totalItems;
        cartTotal.textContent = total.toFixed(2);
    };

    window.removeFromCart = (itemId) => {
        const cartItem = cart.find(i => i.id === itemId);
        if (cartItem) {
            cartItem.quantity--;
            if (cartItem.quantity === 0) {
                cart = cart.filter(i => i.id !== itemId);
            }
        }
        updateCart();
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.filter);
        });
    });

    cartButton.addEventListener('click', (e) => {
        e.preventDefault();
        cartSidebar.style.width = '350px';
    });

    closeCartBtn.addEventListener('click', () => {
        cartSidebar.style.width = '0';
    });

    checkoutBtn.addEventListener('click', () => {
        checkoutModal.show();
    });

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const customerName = document.getElementById('customer-name').value;
        generateReceipt(customerName);
        checkoutModal.hide();
        receiptModal.show();
        cart = [];
        updateCart();
        cartSidebar.style.width = '0';
    });

    const generateReceipt = (customerName) => {
        const now = new Date();
        let receiptHTML = `
            <h6>Receipt for ${customerName}</h6>
            <p>Date: ${now.toLocaleDateString()} ${now.toLocaleTimeString()}</p>
            <hr>
            <ul class="list-unstyled">
        `;
        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            receiptHTML += `<li>${item.name} x${item.quantity} - ₹${itemTotal.toFixed(2)}</li>`;
        });
        receiptHTML += `
            </ul>
            <hr>
            <h5>Total: ₹${total.toFixed(2)}</h5>
            <p class="text-center mt-3">Thank you for your purchase!</p>
        `;
        receiptContent.innerHTML = receiptHTML;
    };

    // Initial Render
    renderMenu();
});
