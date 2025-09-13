// Cart functionality
let cartCount = 0;

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.toggle('open');
}

function toggleSearch() {
    const overlay = document.getElementById('search-overlay');
    overlay.style.display = overlay.style.display === 'flex' ? 'none' : 'flex';
    if (overlay.style.display === 'flex') {
        document.getElementById('search-input').focus();
    }
}

function toggleAccount() {
    alert('Account menu - Login/Register options would appear here');
}

// Close search on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.getElementById('search-overlay').style.display = 'none';
    }
});

// Filter collections
function filterCollection(category, event) {
    const tabs = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('.collection-card');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
}

// Quick view
function quickView(productId) {
    alert(`Quick view for ${productId} - Product details modal would open here`);
}

// Newsletter subscription
function subscribe() {
    const email = document.getElementById('newsletter-email').value;
    if (email) {
        alert('Thank you for subscribing! Welcome to LUXE.');
        document.getElementById('newsletter-email').value = '';
    } else {
        alert('Please enter a valid email address.');
    }
}

// Scroll animations
function handleScroll() {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);
