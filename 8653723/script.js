/* =========================================
   CHOPRITE — Interactive Behaviors
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');

    const showToast = (msg) => {
        toastText.textContent = msg;
        toast.classList.add('show');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
    };

    // ===== STICKY NAVBAR & BACK TO TOP =====
    const onScroll = () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 450) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // Active section tracking
        const scrollPos = window.scrollY + 130;
        document.querySelectorAll('section[id]').forEach((sec) => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinkItems.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== MOBILE MENU =====
    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinkItems.forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // ===== HERO DISH SHOWCASE ROTATION =====
    const heroDishes = [
        {
            img: 'images/jollof-rice.jpg',
            name: 'Jollof Rice & Plantain',
            sub: 'Smoky party-style Jollof with ripe plantain',
            price: 'GH₵ 150'
        },
        {
            img: 'images/light-soup.jpg',
            name: 'Light Soup with Chicken',
            sub: 'Spicy tomato broth with tender chicken',
            price: 'GH₵ 170'
        },
        {
            img: 'images/fufu-soup.jpg',
            name: 'Fufu & Palm Nut Soup',
            sub: 'Rich velvety palm nut soup & fresh fufu',
            price: 'GH₵ 180'
        }
    ];

    const heroShowcaseImg = document.getElementById('heroShowcaseImg');
    const heroDishName = document.getElementById('heroDishName');
    const heroDishSub = document.getElementById('heroDishSub');
    const heroDishPrice = document.getElementById('heroDishPrice');
    const thumbButtons = document.querySelectorAll('.hero-thumb');
    let currentDishIndex = 0;

    const setHeroDish = (index) => {
        const dish = heroDishes[index];
        if (!dish || !heroShowcaseImg) return;
        currentDishIndex = index;
        heroShowcaseImg.src = dish.img;
        heroShowcaseImg.alt = dish.name;
        heroDishName.textContent = dish.name;
        heroDishSub.textContent = dish.sub;
        heroDishPrice.textContent = dish.price;
        thumbButtons.forEach((btn, i) => btn.classList.toggle('active', i === index));
    };

    thumbButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-dish'));
            setHeroDish(idx);
        });
    });

    setHeroDish(0);
    setInterval(() => {
        setHeroDish((currentDishIndex + 1) % heroDishes.length);
    }, 4500);

    // ===== MENU CATEGORY FILTERING =====
    const filterPills = document.querySelectorAll('.filter-pill');
    const menuCards = document.querySelectorAll('.menu-card');

    filterPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            filterPills.forEach((p) => {
                p.classList.remove('active');
                p.setAttribute('aria-selected', 'false');
            });
            pill.classList.add('active');
            pill.setAttribute('aria-selected', 'true');

            const filter = pill.getAttribute('data-filter');
            menuCards.forEach((card) => {
                const match = filter === 'all' || card.getAttribute('data-category') === filter;
                card.classList.toggle('hidden', !match);
            });
        });
    });

    // ===== INTERACTIVE ORDER CART =====
    const cart = new Map();
    const cartDrawer = document.getElementById('cartDrawer');
    const cartBackdrop = document.getElementById('cartBackdrop');
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const openOrderFromMenu = document.getElementById('openOrderFromMenu');
    const cartItemsEl = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');
    const cartCountEl = document.getElementById('cartCount');
    const checkoutBtn = document.getElementById('checkoutBtn');

    const openCart = () => {
        cartDrawer.classList.add('open');
        cartBackdrop.classList.add('open');
        cartDrawer.setAttribute('aria-hidden', 'false');
    };

    const closeCart = () => {
        cartDrawer.classList.remove('open');
        cartBackdrop.classList.remove('open');
        cartDrawer.setAttribute('aria-hidden', 'true');
    };

    cartToggleBtn.addEventListener('click', openCart);
    openOrderFromMenu.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartBackdrop.addEventListener('click', closeCart);

    const renderCart = () => {
        let total = 0;
        let count = 0;

        if (cart.size === 0) {
            cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty. Add your favourite Ghanaian dishes from the menu!</p>';
            cartTotalEl.textContent = 'GH₵ 0.00';
            cartCountEl.textContent = '0';
            return;
        }

        cartItemsEl.innerHTML = '';
        cart.forEach((item, id) => {
            total += item.price * item.qty;
            count += item.qty;

            const row = document.createElement('div');
            row.className = 'cart-item';

            const imgEl = document.createElement('img');
            imgEl.src = item.img;
            imgEl.alt = item.name;

            const infoEl = document.createElement('div');
            infoEl.className = 'cart-item-info';
            const titleEl = document.createElement('h4');
            titleEl.textContent = item.name;
            const priceEl = document.createElement('span');
            priceEl.textContent = `GH₵ ${(item.price * item.qty).toFixed(2)}`;
            infoEl.append(titleEl, priceEl);

            const qtyEl = document.createElement('div');
            qtyEl.className = 'cart-qty';
            const decBtn = document.createElement('button');
            decBtn.type = 'button';
            decBtn.dataset.action = 'dec';
            decBtn.dataset.id = id;
            decBtn.setAttribute('aria-label', 'Decrease quantity');
            decBtn.textContent = '-';

            const countSpan = document.createElement('span');
            countSpan.textContent = String(item.qty);

            const incBtn = document.createElement('button');
            incBtn.type = 'button';
            incBtn.dataset.action = 'inc';
            incBtn.dataset.id = id;
            incBtn.setAttribute('aria-label', 'Increase quantity');
            incBtn.textContent = '+';

            qtyEl.append(decBtn, countSpan, incBtn);
            row.append(imgEl, infoEl, qtyEl);
            cartItemsEl.appendChild(row);
        });

        cartTotalEl.textContent = `GH₵ ${total.toFixed(2)}`;
        cartCountEl.textContent = String(count);
    };

    document.querySelectorAll('.btn-add-cart').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = Number(btn.getAttribute('data-price'));
            const img = btn.getAttribute('data-img');

            const existing = cart.get(id);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.set(id, { name, price, img, qty: 1 });
            }
            renderCart();
            showToast(`${name} added to your order!`);
        });
    });

    cartItemsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;
        const id = btn.getAttribute('data-id');
        const action = btn.getAttribute('data-action');
        const item = cart.get(id);
        if (!item) return;

        if (action === 'inc') {
            item.qty += 1;
        } else if (action === 'dec') {
            item.qty -= 1;
            if (item.qty <= 0) cart.delete(id);
        }
        renderCart();
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.size === 0) {
            showToast('Add a dish from the menu first!');
            return;
        }
        cart.clear();
        renderCart();
        closeCart();
        showToast('Order received! Our kitchen is preparing your meal.');
    });

    // ===== RESERVATION & NEWSLETTER FORMS =====
    const resDate = document.getElementById('resDate');
    if (resDate) {
        resDate.setAttribute('min', new Date().toISOString().split('T')[0]);
    }

    const reservationForm = document.getElementById('reservationForm');
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const branch = document.getElementById('resBranch').value;
        reservationForm.reset();
        showToast(`Table reserved at Choprite ${branch}!`);
    });

    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsletterForm.reset();
        showToast('Subscribed! Watch your inbox for Choprite offers.');
    });
});
