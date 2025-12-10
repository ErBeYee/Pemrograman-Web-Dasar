// Data Kamar
const rooms = [
    {
        id: 1,
        name: 'Deluxe Ocean View Suite',
        description: 'Suite mewah dengan pemandangan laut panorama, tempat tidur king-size, dan balkon pribadi',
        price: 2500000,
        image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80',
        capacity: 2,
        amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Ocean View'],
        rating: 4.8
    },
    {
        id: 2,
        name: 'Premium Pool Villa',
        description: 'Villa pribadi dengan kolam renang infinity, pemandangan taman, dan fasilitas modern',
        price: 4200000,
        image: 'https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?w=600&q=80',
        capacity: 4,
        amenities: ['WiFi', 'AC', 'TV', 'Private Pool', 'Kitchen'],
        rating: 4.9
    },
    {
        id: 3,
        name: 'Classic Comfort Room',
        description: 'Kamar nyaman dengan tempat tidur queen-size, cocok untuk pasangan atau solo traveler',
        price: 950000,
        image: 'https://images.pexels.com/photos/1838554/pexels-photo-1838554.jpeg?w=600&q=80',
        capacity: 2,
        amenities: ['WiFi', 'AC', 'TV', 'Coffee Maker'],
        rating: 4.5
    },
    {
        id: 4,
        name: 'Family Suite',
        description: 'Suite luas dengan dua kamar tidur, ideal untuk keluarga',
        price: 3200000,
        image: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=600&q=80',
        capacity: 5,
        amenities: ['WiFi', 'AC', 'TV', 'Kitchen', 'Living Room'],
        rating: 4.7
    }
];

// Data Review
const reviews = [
    {
        id: 1,
        name: 'Sarah Johnson',
        room: 'Deluxe Ocean View Suite',
        rating: 5,
        comment: 'Pengalaman yang luar biasa! Kamarnya bersih dan pemandangannya menakjubkan. Staff sangat membantu.',
        date: '2025-01-15'
    },
    {
        id: 2,
        name: 'Michael Chen',
        room: 'Premium Pool Villa',
        rating: 5,
        comment: 'Liburan terbaik! Villa dengan kolam renang pribadi melebihi ekspektasi. Sangat direkomendasikan!',
        date: '2025-01-10'
    },
    {
        id: 3,
        name: 'Emma Williams',
        room: 'Classic Comfort Room',
        rating: 4,
        comment: 'Value yang bagus. Bersih, nyaman, dan lokasi sempurna.',
        date: '2025-01-05'
    }
];

// User State
let currentUser = null;
let isLoginMode = true;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderRooms();
    renderReviews();
    populateRoomSelect();
    setupStarRating();
    setupDateInputs();
    
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        updateUIForLoggedInUser();
    }
});

// Render Rooms
function renderRooms() {
    const roomsGrid = document.getElementById('roomsGrid');
    roomsGrid.innerHTML = rooms.map(room => `
        <div class="room-card">
            <img src="${room.image}" alt="${room.name}" class="room-image">
            <div class="room-content">
                <div class="room-header">
                    <h3 class="room-title">${room.name}</h3>
                    <div class="room-rating">⭐ ${room.rating}</div>
                </div>
                <p class="room-description">${room.description}</p>
                <div class="room-amenities">
                    ${room.amenities.map(amenity => `<span class="amenity-badge">${amenity}</span>`).join('')}
                </div>
                <div class="room-footer">
                    <div>
                        <div class="room-price">Rp ${room.price.toLocaleString('id-ID')}<span>/malam</span></div>
                        <div class="room-capacity">👥 ${room.capacity} tamu</div>
                    </div>
                    <button class="btn-book" onclick="openBookingModal(${room.id})">Book Now</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Reviews
function renderReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    reviewsGrid.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div class="review-user">
                    <div class="review-avatar">👤</div>
                    <div class="review-user-info">
                        <h4>${review.name}</h4>
                        <p>${review.room}</p>
                    </div>
                </div>
                <div class="review-date">${formatDate(review.date)}</div>
            </div>
            <div class="review-stars">${'⭐'.repeat(review.rating)}</div>
            <p class="review-text">${review.comment}</p>
        </div>
    `).join('');
}

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Navigation
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Update active nav link on scroll
window.addEventListener('scroll', function() {
    const sections = ['home', 'rooms', 'reviews'];
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                current = section;
            }
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Login Modal
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
    isLoginMode = true;
    updateLoginForm();
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    updateLoginForm();
    return false;
}

function updateLoginForm() {
    const title = document.querySelector('#loginModal h2');
    const nameField = document.getElementById('fullName').parentElement;
    const submitBtn = document.querySelector('#loginForm button[type="submit"]');
    const toggleText = document.querySelector('.toggle-auth');
    const nameRequired = document.getElementById('nameRequired');
    
    if (isLoginMode) {
        title.textContent = 'Login';
        nameField.style.display = 'none';
        nameRequired.style.display = 'none';
        submitBtn.textContent = 'Login';
        toggleText.innerHTML = 'Belum punya akun? <a href="#" onclick="toggleAuthMode()">Daftar</a>';
    } else {
        title.textContent = 'Daftar Akun';
        nameField.style.display = 'block';
        nameRequired.style.display = 'inline';
        submitBtn.textContent = 'Daftar';
        toggleText.innerHTML = 'Sudah punya akun? <a href="#" onclick="toggleAuthMode()">Login</a>';
    }
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const fullName = document.getElementById('fullName').value;
    
    if (!isLoginMode && !fullName) {
        showToast('Mohon isi nama lengkap', 'error');
        return;
    }
    
    // Simulate login/register
    currentUser = {
        name: isLoginMode ? email.split('@')[0] : fullName,
        email: email
    };
    
    localStorage.setItem('user', JSON.stringify(currentUser));
    updateUIForLoggedInUser();
    closeLoginModal();
    
    showToast(`${isLoginMode ? 'Login' : 'Registrasi'} berhasil! Selamat datang ${currentUser.name}`, 'success');
    
    // Reset form
    document.getElementById('loginForm').reset();
}

function updateUIForLoggedInUser() {
    const loginBtn = document.querySelector('.btn-login');
    if (currentUser) {
        loginBtn.textContent = `Hi, ${currentUser.name}`;
        loginBtn.onclick = logout;
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('user');
    const loginBtn = document.querySelector('.btn-login');
    loginBtn.textContent = 'Login';
    loginBtn.onclick = showLoginModal;
    showToast('Berhasil logout', 'success');
}

// Booking Modal
function showBookingModal() {
    if (!currentUser) {
        showToast('Silakan login terlebih dahulu', 'error');
        showLoginModal();
        return;
    }
    document.getElementById('bookingModal').style.display = 'block';
}

function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

function openBookingModal(roomId) {
    if (!currentUser) {
        showToast('Silakan login terlebih dahulu', 'error');
        showLoginModal();
        return;
    }
    
    const room = rooms.find(r => r.id === roomId);
    if (room) {
        document.getElementById('roomSelect').value = roomId;
        updateBookingPrice();
    }
    showBookingModal();
}

function populateRoomSelect() {
    const select = document.getElementById('roomSelect');
    select.innerHTML = rooms.map(room => 
        `<option value="${room.id}">${room.name} - Rp ${room.price.toLocaleString('id-ID')}</option>`
    ).join('');
}

function setupDateInputs() {
    const checkin = document.getElementById('checkin');
    const checkout = document.getElementById('checkout');
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    checkin.min = today;
    checkout.min = today;
    
    checkin.addEventListener('change', function() {
        checkout.min = checkin.value;
        updateBookingPrice();
    });
    
    checkout.addEventListener('change', updateBookingPrice);
    document.getElementById('roomSelect').addEventListener('change', updateBookingPrice);
}

function updateBookingPrice() {
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const roomId = parseInt(document.getElementById('roomSelect').value);
    const priceInfo = document.getElementById('priceInfo');
    
    if (!checkin || !checkout) {
        priceInfo.innerHTML = '';
        return;
    }
    
    const room = rooms.find(r => r.id === roomId);
    const nights = calculateNights(checkin, checkout);
    const total = room.price * nights;
    
    priceInfo.innerHTML = `
        <h3>Ringkasan Harga</h3>
        <p>Rp ${room.price.toLocaleString('id-ID')} × ${nights} malam</p>
        <h3 style="color: #d97706; margin-top: 10px;">Total: Rp ${total.toLocaleString('id-ID')}</h3>
    `;
}

function calculateNights(checkin, checkout) {
    const date1 = new Date(checkin);
    const date2 = new Date(checkout);
    const diffTime = Math.abs(date2 - date1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

function handleBooking(event) {
    event.preventDefault();
    
    const roomId = parseInt(document.getElementById('roomSelect').value);
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const guests = document.getElementById('guests').value;
    const room = rooms.find(r => r.id === roomId);
    
    const booking = {
        id: 'BK-' + Date.now(),
        room: room.name,
        checkin,
        checkout,
        guests,
        total: room.price * calculateNights(checkin, checkout),
        status: 'confirmed'
    };
    
    // Save to localStorage
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    showToast(`Booking berhasil! ID: ${booking.id}`, 'success');
    closeBookingModal();
    document.getElementById('bookingForm').reset();
}

// Review Modal
function showReviewModal() {
    if (!currentUser) {
        showToast('Silakan login terlebih dahulu', 'error');
        showLoginModal();
        return;
    }
    document.getElementById('reviewModal').style.display = 'block';
}

function closeReviewModal() {
    document.getElementById('reviewModal').style.display = 'none';
}

function setupStarRating() {
    const stars = document.querySelectorAll('.star');
    const ratingInput = document.getElementById('rating');
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            ratingInput.value = rating;
            
            stars.forEach(s => {
                const starRating = parseInt(s.getAttribute('data-rating'));
                if (starRating <= rating) {
                    s.classList.add('active');
                    s.textContent = '★';
                } else {
                    s.classList.remove('active');
                    s.textContent = '☆';
                }
            });
        });
    });
    
    // Set default 5 stars
    stars.forEach(s => {
        s.classList.add('active');
        s.textContent = '★';
    });
}

function handleReview(event) {
    event.preventDefault();
    
    const room = document.getElementById('reviewRoom').value;
    const rating = parseInt(document.getElementById('rating').value);
    const comment = document.getElementById('reviewText').value;
    
    const review = {
        id: reviews.length + 1,
        name: currentUser.name,
        room: room,
        rating: rating,
        comment: comment,
        date: new Date().toISOString().split('T')[0]
    };
    
    reviews.unshift(review);
    renderReviews();
    
    showToast('Review berhasil ditambahkan!', 'success');
    closeReviewModal();
    document.getElementById('reviewForm').reset();
    setupStarRating(); // Reset stars to 5
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Close modals when clicking outside
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const bookingModal = document.getElementById('bookingModal');
    const reviewModal = document.getElementById('reviewModal');
    
    if (event.target === loginModal) {
        closeLoginModal();
    }
    if (event.target === bookingModal) {
        closeBookingModal();
    }
    if (event.target === reviewModal) {
        closeReviewModal();
    }
}