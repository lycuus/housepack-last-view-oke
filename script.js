// ============================================
// HERO SLIDER - UTAMA (ImageSlider)
// ============================================

class HeroSlider {
    constructor() {
        this.slider = document.querySelector('.hero-slider');
        this.slides = document.querySelectorAll('.slide');
        this.dots = document.querySelectorAll('.slider-dot');
        this.prevBtn = document.querySelector('.slider-arrow.prev');
        this.nextBtn = document.querySelector('.slider-arrow.next');
        
        this.currentSlide = 0;
        this.totalSlides = this.slides.length;
        this.isAnimating = false;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 detik
        
        this.init();
    }
    
    init() {
        // Inisialisasi slider pertama
        this.showSlide(this.currentSlide);
        
        // Event listeners untuk tombol
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        // Event listeners untuk dots
        if (this.dots.length > 0) {
            this.dots.forEach(dot => {
                dot.addEventListener('click', (e) => {
                    const slideIndex = parseInt(e.target.dataset.slide);
                    this.goToSlide(slideIndex);
                });
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
        
        // Auto play
        this.startAutoPlay();
        
        // Pause auto play saat hover
        if (this.slider) {
            this.slider.addEventListener('mouseenter', () => this.stopAutoPlay());
            this.slider.addEventListener('mouseleave', () => this.startAutoPlay());
        }
        
        // Touch/swipe support untuk mobile
        this.setupTouchEvents();
        
        // Tunggu semua gambar load untuk atur ukuran
        this.waitForImages();
    }
    
    // Tunggu semua gambar load
    waitForImages() {
        const images = document.querySelectorAll('.slide-image');
        let loadedCount = 0;
        const totalImages = images.length;
        
        if (totalImages === 0) return;
        
        images.forEach(img => {
            if (img.complete) {
                loadedCount++;
                this.adjustImageSize(img);
            } else {
                img.addEventListener('load', () => {
                    loadedCount++;
                    this.adjustImageSize(img);
                });
            }
            
            img.addEventListener('error', () => {
                console.warn('Gambar gagal dimuat:', img.src);
                loadedCount++;
            });
        });
    }
    
    // Penanganan gambar responsif kini sepenuhnya ditangani CSS (aspect-ratio 16/9 + object-fit: cover)
    adjustImageSize() {}
    
    showSlide(index) {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        
        // Sembunyikan semua slide
        this.slides.forEach(slide => {
            slide.classList.remove('active');
            slide.style.transitionDelay = '0s';
        });
        
        // Non-aktifkan semua dots
        if (this.dots.length > 0) {
            this.dots.forEach(dot => {
                dot.classList.remove('active');
            });
        }
        
        // Tampilkan slide baru
        const newSlide = this.slides[index];
        const newDot = this.dots[index];
        
        // Delay untuk transisi yang lebih smooth
        setTimeout(() => {
            newSlide.classList.add('active');
            if (newDot) newDot.classList.add('active');
            
            // Adjust image size untuk slide aktif
            const img = newSlide.querySelector('.slide-image');
            if (img && img.complete) {
                this.adjustImageSize(img);
            }
            
            // Reset animating flag setelah transisi selesai
            setTimeout(() => {
                this.isAnimating = false;
            }, 800);
        }, 50);
        
        this.currentSlide = index;
    }
    
    nextSlide() {
        if (this.isAnimating) return;
        
        const nextIndex = (this.currentSlide + 1) % this.totalSlides;
        this.goToSlide(nextIndex);
    }
    
    prevSlide() {
        if (this.isAnimating) return;
        
        const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.goToSlide(prevIndex);
    }
    
    goToSlide(index) {
        if (this.isAnimating || index === this.currentSlide) return;
        
        this.showSlide(index);
        
        // Reset auto play timer
        this.resetAutoPlay();
    }
    
    startAutoPlay() {
        this.stopAutoPlay(); // Hentikan yang lama jika ada
        
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    
    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
    
    setupTouchEvents() {
        if (!this.slider) return;
        
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.slider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        this.slider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        }, { passive: true });
    }
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const difference = startX - endX;
        
        if (Math.abs(difference) > swipeThreshold) {
            if (difference > 0) {
                // Swipe kiri = next
                this.nextSlide();
            } else {
                // Swipe kanan = prev
                this.prevSlide();
            }
        }
    }
    
    // Method untuk mendapatkan slide saat ini
    getCurrentSlide() {
        return this.currentSlide;
    }
    
    // Method untuk mendapatkan total slide
    getTotalSlides() {
        return this.totalSlides;
    }
}

// ============================================
// MOBILE NAVIGATION
// ============================================

// ============================================
// MOBILE FLOATING GLASS DOCK & ACTIVE NAVIGATION
// ============================================

const mobileDockItems = document.querySelectorAll('.mobile-dock-item');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLinks(sectionId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });

    // Untuk dock mobile (4 ikon), section #about dipetakan ke #home agar pil tetap aktif
    const dockTargetId = sectionId === 'about' ? 'home' : sectionId;
    mobileDockItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && href.startsWith('#')) {
            item.classList.toggle('active', href === `#${dockTargetId}`);
        }
    });
}

mobileDockItems.forEach(item => {
    item.addEventListener('click', () => {
        const href = item.getAttribute('href');
        if (href && href.startsWith('#')) {
            mobileDockItems.forEach(el => el.classList.remove('active'));
            item.classList.add('active');
        }
    });
});

// ============================================
// SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// ACTIVE NAVIGATION LINK ON SCROLL
// ============================================

if (sections.length > 0 && (navLinks.length > 0 || mobileDockItems.length > 0)) {
    window.addEventListener('scroll', () => {
        let current = 'home';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if(scrollY >= (sectionTop - 120)) {
                current = section.getAttribute('id') || current;
            }
        });
        
        updateActiveLinks(current);
    });
}

// ============================================
// FORM HANDLING
// ============================================

const messageForm = document.getElementById('messageForm');
const newsletterForm = document.getElementById('newsletterForm');

if(messageForm) {
    messageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const subject = document.getElementById('subject')?.value;
        const message = document.getElementById('message')?.value;
        
        // In a real application, you would send this data to a server
        // For this demo, we'll just show an alert
        alert(`Terima kasih ${name}! Pesan Anda telah berhasil dikirim. Kami akan menghubungi Anda di ${email} segera.`);
        
        // Reset form
        messageForm.reset();
    });
}

if(newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]')?.value;
        
        if (email) {
            // In a real application, you would send this data to a server
            // For this demo, we'll just show an alert
            alert(`Terima kasih telah berlangganan newsletter kami dengan email: ${email}`);
            
            // Reset form
            newsletterForm.reset();
        }
    });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================

window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if(header) {
        if(window.scrollY > 50) {
            header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
    }
});

// ============================================
// RESIZE HANDLER UNTUK IMAGE SLIDER
// ============================================

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        const slider = document.querySelector('.hero-slider');
        if (slider) {
            const images = slider.querySelectorAll('.slide-image');
            images.forEach(img => {
                if (img.complete && window.heroSlider && typeof window.heroSlider.adjustImageSize === 'function') {
                    window.heroSlider.adjustImageSize(img);
                }
            });
        }
    }, 250); // Debounce 250ms
});

// ============================================
// INITIALIZE EVERYTHING WHEN DOM IS READY
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Hero Slider
    if (document.querySelector('.hero-slider')) {
        const slider = new HeroSlider();
        
        // Expose slider instance ke window untuk debugging
        window.heroSlider = slider;
        
        console.log('Hero Slider initialized with', slider.getTotalSlides(), 'slides');
    }
    
    // Initialize other components if needed
    console.log('Website initialized successfully!');
});

// ============================================
// FALLBACK: Jika ada gambar error
// ============================================

document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG' && e.target.classList.contains('slide-image')) {
        console.error('Image failed to load:', e.target.src);
        // Bisa tambahkan fallback image atau styling di sini
        e.target.style.backgroundColor = '#333';
    }
}, true);

// Brand Trust Section - two-row marquee
document.addEventListener('DOMContentLoaded', function() {
    const brandContainer = document.querySelector('.brand-slider-container');
    const brandTracks = Array.from(document.querySelectorAll('.brand-marquee .brand-slider-track'));
    if (!brandContainer || brandTracks.length === 0) return;

    // Duplicate setiap baris sekali agar loop terlihat mulus
    brandTracks.forEach((track) => {
        if (track.dataset.cloned === 'true') return;
        const originals = Array.from(track.children);
        originals.forEach((logo) => track.appendChild(logo.cloneNode(true)));
        track.dataset.cloned = 'true';
    });

    function setTrackSpeeds() {
        const screenWidth = window.innerWidth;
        const baseDuration = screenWidth < 576 ? 70 : screenWidth < 768 ? 60 : screenWidth < 992 ? 52 : 46;
        brandTracks.forEach((track, index) => {
            track.style.animationDuration = `${baseDuration + (index % 2 === 0 ? 0 : 6)}s`;
        });
    }

    function setPlayState(playState) {
        brandTracks.forEach((track) => {
            track.style.animationPlayState = playState;
        });
    }

    brandContainer.addEventListener('mouseenter', () => setPlayState('paused'));
    brandContainer.addEventListener('mouseleave', () => setPlayState('running'));
    brandContainer.addEventListener('focusin', () => setPlayState('paused'));
    brandContainer.addEventListener('focusout', () => setPlayState('running'));

    // Efek tap logo di mobile
    brandContainer.addEventListener('click', (event) => {
        const logo = event.target.closest('.brand-logo');
        if (!logo || window.innerWidth >= 768) return;
        const wasActive = logo.classList.contains('active');
        brandContainer.querySelectorAll('.brand-logo.active').forEach((item) => item.classList.remove('active'));
        if (!wasActive) logo.classList.add('active');
    });

    // Pause saat section tidak terlihat
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => setPlayState(entry.isIntersecting ? 'running' : 'paused'));
        }, { threshold: 0.05 });
        observer.observe(brandContainer);
    }

    let resizeTimer;
    window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(setTrackSpeeds, 150);
    });

    setTrackSpeeds();
});


// Data produk Kardus (tanpa harga dan kapasitas)
const productsData = [
    {
        id: 1,
        name: "MASTERBOX",
        category: "Standard",
        description: "Kardus dengan lapisan bergelombang ganda untuk perlindungan ekstra. Ideal untuk pengiriman barang-barang berat dan produk yang membutuhkan perlindungan maksimal.",
        unit: "pcs",
        badge: "Best Seller",
        features: [
            "Ketebalan sampai dengan 5mm untuk perlindungan maksimal",
            "Kapasitas muat hingga 20kg++",
            "Tersedia dalam berbagai ukuran",
            "Desain dapat disesuaikan polos atau custom"
        ],
        img: "https://res.cloudinary.com/dzebttvyi/image/upload/v1766645066/box1_gzsx1f.png",
        details: "Kardus Bergelombang Ganda adalah solusi pengemasan terbaik untuk barang-barang berat dan rentan rusak. Dengan struktur bergelombang ganda, kardus ini memberikan perlindungan maksimal terhadap benturan dan tekanan selama proses pengiriman. Materialnya yang kuat namun ringan membuatnya ideal untuk berbagai kebutuhan pengiriman logistik.",
        specs: {
            material: "Kertas Kraft Bergelombang",
            thickness: "3-5 mm",
            sizes: "Berbagai ukuran tersedia"
        }
    },
    {
        id: 2,
        name: "INNER BOX",
        category: "Ekonomis",
        description: "Kardus berkualitas dengan harga terjangkau, untuk pengemasan alas kaki seperti sepatu dan sendal",
        unit: "pcs",
        badge: "Hemat",
        features: [
            "Ketebalan sampai dengan 3mm",
            "Kapasitas hingga 10kg",
            "Desain simple dan mudah dirakit",
            "Cocok untuk produk ringan hingga sedang"
        ],
        img: "https://res.cloudinary.com/dzebttvyi/image/upload/v1766645692/Desain_tanpa_judul_2_duuysp.png",
        details: "Kardus Ekonomis Premium menawarkan keseimbangan sempurna antara kualitas dan harga. Dirancang khusus untuk usaha kecil dan menengah, kardus ini memiliki ketahanan yang baik untuk produk-produk dengan berat sedang. Desainnya yang sederhana memudahkan proses perakitan dan pengemasan, menghemat waktu dan tenaga kerja.",
        specs: {
            material: "Kertas Kraft Standar",
            thickness: "3 mm",
            sizes: "Standar S/M/L"
        }
    },
    {
        id: 3,
        name: "kreasikan sendiri design dan ukuran box",
        category: "Kustom",
        description: "Kardus dengan desain dan printing sesuai permintaan. Perkuat brand identity dengan kemasan yang menarik dan profesional.",
        unit: "pcs",
        badge: "Kustom",
        features: [
            "Desain sesuai permintaan pelanggan",
            "Full color printing berkualitas tinggi",
            "Finishing doff/glossy sesuai kebutuhan",
            "Minimum order rendah"
        ],
        img: "https://res.cloudinary.com/dzebttvyi/image/upload/v1766645062/box2_kov5ly.png",
        details: "Kardus Kustom Printing adalah solusi untuk bisnis yang ingin menonjolkan identitas merek melalui kemasan produk. Dengan teknologi printing terbaru, kami dapat mencetak desain sesuai keinginan Anda dengan kualitas warna yang tajam dan tahan lama. Pilih berbagai opsi finishing seperti doff atau glossy untuk menambah kesan premium pada kemasan produk Anda.",
        specs: {
            material: "Kertas Kraft Premium",
            thickness: "3-5 mm (disesuaikan)",
            sizes: "Custom sesuai permintaan"
        }
    },
];

// Generate product cards
function generateProductCards() {
    const productsContainer = document.getElementById('products-container');
    
    productsData.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // Format features list
        const featuresList = product.features.map(feature => 
            `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
        ).join('');
        
        productCard.innerHTML = `
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            
            <div class="product-img">
                <img src="${product.img}" alt="${product.name}" loading="lazy">
            </div>
            
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <ul class="product-features">
                    ${featuresList}
                </ul>
                
                <div class="product-footer">
                    <button class="btn-product view-details" data-id="${product.id}">
                        <i class="fas fa-info-circle"></i> Lihat Detail Produk
                    </button>
                </div>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });
    
    // Add event listeners to detail buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
}

// Open product modal
function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modal-body');
    
    // Format features list for modal
    const featuresList = product.features.map(feature => 
        `<li><i class="fas fa-check"></i> ${feature}</li>`
    ).join('');
    
    // Format specs for modal
    const specsList = product.specs ? 
        Object.entries(product.specs).map(([key, value]) => 
            `<li><strong>${formatSpecKey(key)}:</strong> ${value}</li>`
        ).join('') : '';
    
    modalBody.innerHTML = `
        <div class="modal-product-content">
            <div class="modal-product-img">
                <img src="${product.img}" alt="${product.name}">
            </div>
            
            <div class="modal-product-info">
                <h2>${product.name}</h2>
                <span class="modal-product-category">${product.category}</span>
                
                <p class="modal-product-description">${product.description}</p>
                
                <h3>Fitur Utama:</h3>
                <ul class="modal-product-features">
                    ${featuresList}
                </ul>
                
                ${specsList ? `
                <div class="specs-box">
                    <h3>Spesifikasi Teknis:</h3>
                    <ul class="modal-specs-list">
                        ${specsList}
                    </ul>
                </div>
                ` : ''}
                
                <div class="modal-product-details">
                    <h3>Detail Produk</h3>
                    <p>${product.details}</p>
                </div>
                
                <div class="modal-footer">
                    <a href="#contact" class="modal-action-btn close-and-contact">
                        <i class="fas fa-envelope"></i> Konsultasi Sekarang
                    </a>
                </div>
            </div>
        </div>
    `;
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add event listener to close modal button
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', closeProductModal);
    
    // Add event listener to close and contact button
    const contactBtn = modal.querySelector('.close-and-contact');
    contactBtn.addEventListener('click', function() {
        closeProductModal();
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeProductModal();
        }
    });
}

// Helper function to format spec keys
function formatSpecKey(key) {
    const keyMap = {
        material: 'Material',
        thickness: 'Ketebalan',
        sizes: 'Ukuran Tersedia',
        capacity: 'Kapasitas'
    };
    return keyMap[key] || key.charAt(0).toUpperCase() + key.slice(1);
}

// Close product modal
function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    generateProductCards();
    
    // Add keyboard event to close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeProductModal();
        }
    });
});

// Simple JavaScript untuk Footer
document.addEventListener('DOMContentLoaded', function() {
    // Update copyright year
    function updateCopyrightYear() {
        const copyrightElement = document.querySelector('.footer-copyright');
        if (copyrightElement) {
            const currentYear = new Date().getFullYear();
            copyrightElement.textContent = `© 2026 PT. BURNAMA KARYA SEJAHTERA. All Rights Reserved`;
        }
    }
    
    updateCopyrightYear();
    
});
