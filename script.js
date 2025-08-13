// Shopping Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartCount = cart.length;

// Update cart count display
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// Add item to cart and save to localStorage
function addToCart(item) {
    cart.push(item);
    cartCount = cart.length;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${item.name} added to cart!`);
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    // Style the notification
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = '#C89B3C';
    notification.style.color = 'white';
    notification.style.padding = '1rem 2rem';
    notification.style.borderRadius = '5px';
    notification.style.zIndex = '1000';
    notification.style.animation = 'slideIn 0.5s ease-out';

    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Add click event listeners to all buy buttons
document.addEventListener('DOMContentLoaded', () => {
    const buyButtons = document.querySelectorAll('.buy-button');
    buyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.game-card, .merch-card');
            const item = {
                name: card.querySelector('h3').textContent,
                price: card.querySelector('p').textContent,
                type: card.classList.contains('game-card') ? 'game' : 'merchandise',
                image: card.querySelector('img') ? card.querySelector('img').getAttribute('src') : ''
            };
            addToCart(item);
        });
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Add parallax effect to hero section
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    });

    updateCartCount();

    // If on cart.html, display cart items
    if (window.location.pathname.endsWith('cart.html')) {
        displayCartItems();
    }
});

// Display cart items on cart.html
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }
    let html = '<div class="games-grid">';
    cart.forEach((item, idx) => {
        const cardClass = item.type === 'game' ? 'game-card' : 'merch-card';
        html += `<div class="${cardClass}">
            ${item.image ? `<img src="${item.image}" alt="${item.name}">` : ''}
            <h3>${item.name}</h3>
            <p>${item.price}</p>
        </div>`;
    });
    html += '</div>';
    cartItemsContainer.innerHTML = html;
}

// Add hover effect to game and merchandise cards
const cards = document.querySelectorAll('.game-card, .merch-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
}); 