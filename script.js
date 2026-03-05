// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initStickyHeader();
    initMobileMenu();
    initProductCarousel();
    initProductActions();
    initImageZoom();
    initFAQAccordion();
});

// Sticky Header Functionality
function initStickyHeader() {
    const stickyHeader = document.getElementById('stickyHeader');
    const mainHeader = document.querySelector('.main-header');
    let lastScrollTop = 0;
    let isScrollingDown = false;
    
    // Get the height of the main header
    const headerHeight = mainHeader.offsetHeight;
    
    window.addEventListener('scroll', function() {
        const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Determine scroll direction
        if (currentScrollTop > lastScrollTop) {
            isScrollingDown = true;
        } else {
            isScrollingDown = false;
        }
        
        // Show sticky header when scrolling down past the main header
        if (currentScrollTop > headerHeight && isScrollingDown) {
            stickyHeader.classList.add('show');
        } 
        // Hide sticky header when scrolling up
        else if (!isScrollingDown) {
            stickyHeader.classList.remove('show');
        }
        
        lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop;
    });
}

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuToggles = document.querySelectorAll('.mobile-menu-toggle');
    const navs = document.querySelectorAll('.nav');
    
    mobileMenuToggles.forEach((toggle, index) => {
        const nav = navs[index];
        
        toggle.addEventListener('click', function() {
            // Toggle active class on mobile menu button
            toggle.classList.toggle('active');
            
            // Toggle active class on navigation
            nav.classList.toggle('active');
        });
    });
    
    // Close mobile menu when clicking on nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                mobileMenuToggles.forEach(toggle => toggle.classList.remove('active'));
                navs.forEach(nav => nav.classList.remove('active'));
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        navs.forEach((nav, index) => {
            const toggle = mobileMenuToggles[index];
            const isClickInsideNav = nav.contains(event.target);
            const isClickOnToggle = toggle.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnToggle && nav.classList.contains('active')) {
                toggle.classList.remove('active');
                nav.classList.remove('active');
            }
        });
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            mobileMenuToggles.forEach(toggle => toggle.classList.remove('active'));
            navs.forEach(nav => nav.classList.remove('active'));
        }
    });
}

// Product Image Carousel Functionality
function initProductCarousel() {
    const carouselTrack = document.getElementById('productCarouselTrack');
    const prevBtn = document.getElementById('productPrevBtn');
    const nextBtn = document.getElementById('productNextBtn');
    const slides = document.querySelectorAll('.product-slide');
    const thumbnails = document.querySelectorAll('.product-thumbnail');
    
    if (!carouselTrack || !prevBtn || !nextBtn) return;
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Function to update carousel position
    function updateCarousel() {
        const translateX = -currentSlide * 100;
        carouselTrack.style.transform = `translateX(${translateX}%)`;
        
        // Update active slide
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });
        
        // Update active thumbnail
        thumbnails.forEach((thumbnail, index) => {
            thumbnail.classList.toggle('active', index === currentSlide);
        });
        
        // Update zoom preview image source when slide changes
        const activeSlide = slides[currentSlide];
        const activeImage = activeSlide.querySelector('.product-slide-image');
        const zoomPreviewImage = document.getElementById('zoomPreviewImage');
        if (activeImage && zoomPreviewImage) {
            zoomPreviewImage.src = activeImage.src;
        }
    }
    
    // Next slide function
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }
    
    // Previous slide function
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    // Go to specific slide
    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        updateCarousel();
    }
    
    // Event listeners for navigation buttons
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Event listeners for thumbnails
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function() {
            goToSlide(index);
        });
    });
    
    // Auto-play carousel (optional)
    let autoPlayInterval = setInterval(nextSlide, 5000);
    
    // Pause auto-play on hover
    const carousel = document.querySelector('.product-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', function() {
            clearInterval(autoPlayInterval);
        });
        
        carousel.addEventListener('mouseleave', function() {
            autoPlayInterval = setInterval(nextSlide, 5000);
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(event) {
        const productSection = document.querySelector('.product-hero-section');
        if (productSection) {
            const rect = productSection.getBoundingClientRect();
            const isInView = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isInView) {
                if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    prevSlide();
                } else if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    nextSlide();
                }
            }
        }
    });
    
    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;
    
    if (carousel) {
        carousel.addEventListener('touchstart', function(event) {
            startX = event.touches[0].clientX;
        });
        
        carousel.addEventListener('touchend', function(event) {
            endX = event.changedTouches[0].clientX;
            handleSwipe();
        });
    }
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
    
    // Initialize
    updateCarousel();
}

// Product Action Buttons
function initProductActions() {
    const primaryBtn = document.querySelector('.btn-product-primary');
    const secondaryBtn = document.querySelector('.btn-product-secondary');
    
    if (primaryBtn) {
        primaryBtn.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle custom quote request
            handleCustomQuote();
        });
    }
    
    if (secondaryBtn) {
        secondaryBtn.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle technical specs view
            handleTechnicalSpecs();
        });
    }
}

// Amazon-style Image Zoom Magnifier Functionality
function initImageZoom() {
    const productSlideContainers = document.querySelectorAll('.product-slide-container');
    const zoomPreviewPanel = document.getElementById('zoomPreviewPanel');
    const zoomPreviewImage = document.getElementById('zoomPreviewImage');
    
    if (!zoomPreviewPanel || !zoomPreviewImage) return;
    
    productSlideContainers.forEach((container, index) => {
        const image = container.querySelector('.product-slide-image');
        const magnifierLens = container.querySelector('.magnifier-lens');
        const zoomOverlay = container.querySelector('.zoom-overlay');
        
        if (!image || !magnifierLens) return;
        
        // Show zoom preview and lens on mouse enter (desktop only)
        container.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) { // Only on desktop
                const imageSrc = image.src;
                zoomPreviewImage.src = imageSrc;
                zoomPreviewPanel.classList.add('show');
                magnifierLens.style.opacity = '1';
            }
        });
        
        // Hide zoom preview and lens when mouse leaves
        container.addEventListener('mouseleave', function() {
            zoomPreviewPanel.classList.remove('show');
            magnifierLens.style.opacity = '0';
        });
        
        // Update magnifier lens position and zoom preview based on mouse movement
        container.addEventListener('mousemove', function(event) {
            if (window.innerWidth > 768) {
                const rect = this.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                
                // Calculate lens position (center the lens on cursor)
                const lensSize = 150;
                const lensX = Math.max(lensSize / 2, Math.min(rect.width - lensSize / 2, x));
                const lensY = Math.max(lensSize / 2, Math.min(rect.height - lensSize / 2, y));
                
                // Position the magnifier lens
                magnifierLens.style.left = (lensX - lensSize / 2) + 'px';
                magnifierLens.style.top = (lensY - lensSize / 2) + 'px';
                
                // Calculate zoom preview position based on lens position
                const zoomFactor = 2.5; // Increased zoom factor for better magnification
                
                // Calculate the percentage position of the lens within the image
                const lensPercentX = lensX / rect.width;
                const lensPercentY = lensY / rect.height;
                
                // Calculate the zoomed image dimensions
                const zoomedImageWidth = rect.width * zoomFactor;
                const zoomedImageHeight = rect.height * zoomFactor;
                
                // Calculate the position to show in preview (center the lens area in preview)
                const previewX = (lensPercentX * zoomedImageWidth) - (zoomPreviewPanel.offsetWidth / 2);
                const previewY = (lensPercentY * zoomedImageHeight) - (zoomPreviewPanel.offsetHeight / 2);
                
                // Constrain the preview position to image boundaries
                const maxPreviewX = zoomedImageWidth - zoomPreviewPanel.offsetWidth;
                const maxPreviewY = zoomedImageHeight - zoomPreviewPanel.offsetHeight;
                
                const constrainedX = Math.max(0, Math.min(maxPreviewX, previewX));
                const constrainedY = Math.max(0, Math.min(maxPreviewY, previewY));
                
                // Apply zoom effect to the preview image
                zoomPreviewImage.style.width = zoomedImageWidth + 'px';
                zoomPreviewImage.style.height = zoomedImageHeight + 'px';
                zoomPreviewImage.style.transform = `translate(-${constrainedX}px, -${constrainedY}px)`;
            }
        });
        
        // Handle zoom overlay click for mobile devices
        if (zoomOverlay) {
            zoomOverlay.addEventListener('click', function(e) {
                e.stopPropagation();
                if (window.innerWidth <= 768) {
                    showFullScreenZoom(image.src);
                }
            });
        }
    });
    
    // Hide zoom preview when mouse leaves the carousel container
    const carouselContainer = document.querySelector('.product-carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseleave', function() {
            zoomPreviewPanel.classList.remove('show');
            // Hide all magnifier lenses
            document.querySelectorAll('.magnifier-lens').forEach(lens => {
                lens.style.opacity = '0';
            });
        });
    }
}

// Full-screen zoom modal for mobile devices
function showFullScreenZoom(imageSrc) {
    const modal = document.createElement('div');
    modal.className = 'fullscreen-zoom-modal';
    modal.innerHTML = `
        <div class="fullscreen-zoom-content">
            <img src="${imageSrc}" alt="Zoomed Image" class="fullscreen-zoom-image">
            <button class="fullscreen-zoom-close" aria-label="Close zoom">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const content = modal.querySelector('.fullscreen-zoom-content');
    content.style.cssText = `
        position: relative;
        max-width: 90vw;
        max-height: 90vh;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const image = modal.querySelector('.fullscreen-zoom-image');
    image.style.cssText = `
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: 8px;
    `;
    
    const closeBtn = modal.querySelector('.fullscreen-zoom-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        background: rgba(255, 255, 255, 0.9);
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
    
    // Close functionality
    function closeModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
                document.body.style.overflow = '';
            }
        }, 300);
    }
    
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    // Close with Escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// Smooth scrolling for anchor links (if any)
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Intersection Observer for animations (optional enhancement)
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate in
    const animateElements = document.querySelectorAll('.product-info, .carousel-container');
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
});

// Error handling for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.warn('Failed to load image:', this.src);
            // You could set a fallback image here
            // this.src = 'path/to/fallback-image.jpg';
        });
    });
});

// Button interactions
function initButtonInteractions() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(event) {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle specific button actions
            if (this.textContent.includes('Get Custom Quote')) {
                handleCustomQuote();
            } else if (this.textContent.includes('View Technical Specs')) {
                handleTechnicalSpecs();
            }
        });
    });
}

// Custom Quote Handler
function handleCustomQuote() {
    // You can implement modal or redirect logic here
    console.log('Custom Quote requested');
    // Example: window.location.href = '/quote';
    // Or show a modal with a form
}

// Technical Specs Handler
function handleTechnicalSpecs() {
    // You can implement modal or redirect logic here
    console.log('Technical Specs requested');
    // Example: window.location.href = '/specs';
    // Or show a modal with specifications
}

// Trusted companies logo animation
function initTrustedLogosAnimation() {
    const logoItems = document.querySelectorAll('.logo-item');
    
    // Stagger animation on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });
    
    logoItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
}

// Enhanced scroll animations
function initEnhancedScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate in
    const animateElements = document.querySelectorAll(
        '.product-info, .carousel-container, .trusted-section, .action-buttons'
    );
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize all new functionality
document.addEventListener('DOMContentLoaded', function() {
    initButtonInteractions();
    initTrustedLogosAnimation();
    initEnhancedScrollAnimations();
});

// Lazy loading for images (performance optimization)
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Add loading states for better UX
function addLoadingStates() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Skip portfolio images as they have their own loading handler
        if (img.classList.contains('portfolio-img')) {
            return;
        }
        
        if (!img.complete) {
            img.style.opacity = '0';
            img.addEventListener('load', function() {
                this.style.transition = 'opacity 0.3s ease';
                this.style.opacity = '1';
            });
        }
    });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', function() {
    addLoadingStates();
    initLazyLoading();
});
// Technical Specifications Animation
function initTechnicalSpecsAnimation() {
    const specsSection = document.querySelector('.technical-specs');
    const tableRows = document.querySelectorAll('.specs-table tbody tr');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger table row animations
                tableRows.forEach((row, index) => {
                    setTimeout(() => {
                        row.style.opacity = '1';
                        row.style.transform = 'translateX(0)';
                    }, index * 100);
                });
            }
        });
    }, {
        threshold: 0.3
    });
    
    if (specsSection) {
        observer.observe(specsSection);
    }
}

// Download button functionality
function initDownloadButton() {
    const downloadBtn = document.querySelector('.btn-download');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle download functionality
            handleTechnicalDatasheetDownload();
        });
    }
}

// Technical Datasheet Download Handler
function handleTechnicalDatasheetDownload() {
    // You can implement actual download logic here
    console.log('Technical Datasheet download initiated');
    
    // Example implementations:
    // 1. Direct file download
    // window.open('/assets/technical-datasheet.pdf', '_blank');
    
    // 2. Generate PDF dynamically
    // generatePDFDatasheet();
    
    // 3. Show download modal
    // showDownloadModal();
    
    // For now, show a simple notification
    showDownloadNotification();
}

// Show download notification
function showDownloadNotification() {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'download-notification';
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(39, 174, 96, 0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Enhanced table interactions
function initTableInteractions() {
    const tableRows = document.querySelectorAll('.specs-table tbody tr');
    
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
}

// Initialize technical specs functionality
document.addEventListener('DOMContentLoaded', function() {
    initTechnicalSpecsAnimation();
    initDownloadButton();
    initTableInteractions();
});

// Update the existing technical specs button handler
function handleTechnicalSpecs() {
    // Smooth scroll to technical specifications section
    const specsSection = document.querySelector('.technical-specs');
    if (specsSection) {
        specsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}
// Features Section Animation
function initFeaturesAnimation() {
    const featuresSection = document.querySelector('.features-section');
    const featureCards = document.querySelectorAll('.feature-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger feature card animations
                featureCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 150);
                });
            }
        });
    }, {
        threshold: 0.2
    });
    
    if (featuresSection) {
        observer.observe(featuresSection);
    }
}

// Enhanced feature card interactions
function initFeatureCardInteractions() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        // Add tilt effect on mouse move
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
        });
        
        // Add click animation
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Request Quote button functionality
function initRequestQuoteButton() {
    const requestQuoteBtn = document.querySelector('.features-cta .btn-primary');
    
    if (requestQuoteBtn) {
        requestQuoteBtn.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle quote request
            handleQuoteRequest();
        });
    }
}

// Quote Request Handler
function handleQuoteRequest() {
    // You can implement modal or redirect logic here
    console.log('Quote request initiated');
    
    // Example implementations:
    // 1. Show quote form modal
    // showQuoteModal();
    
    // 2. Redirect to quote page
    // window.location.href = '/quote';
    
    // 3. Scroll to contact form
    // scrollToContactForm();
    
    // For now, show a simple notification
    showQuoteNotification();
}

// Show quote notification
function showQuoteNotification() {
    const notification = document.createElement('div');
    notification.className = 'quote-notification';
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4A90E2;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(74, 144, 226, 0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        font-size: 14px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Parallax effect for feature icons
function initFeatureIconParallax() {
    const featureIcons = document.querySelectorAll('.feature-icon');
    
    window.addEventListener('scroll', throttle(() => {
        const scrolled = window.pageYOffset;
        
        featureIcons.forEach((icon, index) => {
            const rate = scrolled * -0.5;
            const yPos = -(rate / (index + 1));
            icon.style.transform = `translateY(${yPos}px)`;
        });
    }, 10));
}

// Initialize features functionality
document.addEventListener('DOMContentLoaded', function() {
    initFeaturesAnimation();
    initFeatureCardInteractions();
    initRequestQuoteButton();
    // initFeatureIconParallax(); // Uncomment for parallax effect
});

// Update the existing custom quote handler to work with both buttons
function handleCustomQuote() {
    handleQuoteRequest();
}
// FAQ Accordion Functionality
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active', !isActive);
        });
    });
}
// Applications Carousel Functionality
function initApplicationsCarousel() {
    const applicationsTrack = document.getElementById('applicationsTrack');
    const appPrevBtn = document.getElementById('appPrevBtn');
    const appNextBtn = document.getElementById('appNextBtn');
    const applicationCards = document.querySelectorAll('.application-card');
    
    if (!applicationsTrack || !appPrevBtn || !appNextBtn) return;
    
    let currentIndex = 0;
    const cardWidth = 330; // card width + gap
    const visibleCards = getVisibleCards();
    const maxIndex = Math.max(0, applicationCards.length - visibleCards);
    
    function getVisibleCards() {
        const containerWidth = document.querySelector('.applications-carousel').offsetWidth;
        return Math.floor(containerWidth / cardWidth);
    }
    
    function updateCarousel() {
        const translateX = -currentIndex * cardWidth;
        applicationsTrack.style.transform = `translateX(${translateX}px)`;
        
        // Update button states
        appPrevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
        appNextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
        appPrevBtn.disabled = currentIndex === 0;
        appNextBtn.disabled = currentIndex >= maxIndex;
    }
    
    function nextSlide() {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    }
    
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    }
    
    // Event listeners
    appNextBtn.addEventListener('click', nextSlide);
    appPrevBtn.addEventListener('click', prevSlide);
    
    // Auto-play functionality
    let autoPlayInterval = setInterval(nextSlide, 4000);
    
    // Pause auto-play on hover
    const applicationsSection = document.querySelector('.applications-section');
    applicationsSection.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });
    
    applicationsSection.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(nextSlide, 4000);
    });
    
    // Handle window resize
    window.addEventListener('resize', throttle(() => {
        const newVisibleCards = getVisibleCards();
        const newMaxIndex = Math.max(0, applicationCards.length - newVisibleCards);
        
        if (currentIndex > newMaxIndex) {
            currentIndex = newMaxIndex;
        }
        
        updateCarousel();
    }, 250));
    
    // Touch/swipe support
    let startX = 0;
    let endX = 0;
    
    applicationsTrack.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    applicationsTrack.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
    
    // Initialize
    updateCarousel();
}

// Applications Section Animation
function initApplicationsAnimation() {
    const applicationsSection = document.querySelector('.applications-section');
    const applicationCards = document.querySelectorAll('.application-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger application card animations
                applicationCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateX(0)';
                    }, index * 150);
                });
            }
        });
    }, {
        threshold: 0.2
    });
    
    if (applicationsSection) {
        observer.observe(applicationsSection);
    }
}

// Manufacturing Section Animation
function initManufacturingAnimation() {
    const manufacturingSection = document.querySelector('.manufacturing-section');
    const manufacturingHeader = document.querySelector('.manufacturing-header');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                manufacturingHeader.style.opacity = '1';
                manufacturingHeader.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.3
    });
    
    if (manufacturingSection && manufacturingHeader) {
        // Initially hide for animation
        manufacturingHeader.style.opacity = '0';
        manufacturingHeader.style.transform = 'translateY(30px)';
        manufacturingHeader.style.transition = 'all 0.8s ease';
        
        observer.observe(manufacturingSection);
    }
}

// Enhanced application card interactions
function initApplicationCardInteractions() {
    const applicationCards = document.querySelectorAll('.application-card');
    
    applicationCards.forEach(card => {
        // Add click handler for potential navigation
        card.addEventListener('click', function() {
            const title = this.querySelector('.application-title').textContent;
            console.log(`Clicked on application: ${title}`);
            
            // Add click animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // You can add navigation logic here
            // Example: window.location.href = `/applications/${title.toLowerCase().replace(/\s+/g, '-')}`;
        });
        
        // Add hover effect for image
        const image = card.querySelector('.app-image');
        card.addEventListener('mouseenter', function() {
            image.style.transform = 'scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            image.style.transform = 'scale(1)';
        });
    });
}

// Keyboard navigation for applications carousel
function initApplicationsKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        const applicationsSection = document.querySelector('.applications-section');
        const rect = applicationsSection.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInView) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                document.getElementById('appPrevBtn').click();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                document.getElementById('appNextBtn').click();
            }
        }
    });
}

// Initialize applications and manufacturing functionality
document.addEventListener('DOMContentLoaded', function() {
    initApplicationsCarousel();
    initApplicationsAnimation();
    initManufacturingAnimation();
    initApplicationCardInteractions();
    initApplicationsKeyboardNav();
});

// Intersection Observer for better performance
function createPerformantObserver(callback, options = {}) {
    const defaultOptions = {
        threshold: 0.1,
        rootMargin: '50px 0px',
        ...options
    };
    
    return new IntersectionObserver(callback, defaultOptions);
}
// Manufacturing Process Tabs Functionality
function initManufacturingTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked button and corresponding panel
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Process Image Navigation
function initProcessImageNav() {
    const imageNavButtons = document.querySelectorAll('.img-nav-btn');
    
    imageNavButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const isNext = this.classList.contains('img-next');
            const processImage = this.closest('.process-image');
            const img = processImage.querySelector('.process-img');
            
            // Add click animation
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle image navigation (you can implement actual image switching here)
            console.log(`${isNext ? 'Next' : 'Previous'} image clicked`);
            
            // Example: You could have multiple images and switch between them
            // switchProcessImage(processImage, isNext);
        });
    });
}

// Enhanced Manufacturing Section Animation
function initManufacturingTabsAnimation() {
    const manufacturingSection = document.querySelector('.manufacturing-section');
    const processTabs = document.querySelector('.process-tabs');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate tabs container
                processTabs.style.opacity = '1';
                processTabs.style.transform = 'translateY(0)';
                
                // Animate tab buttons with stagger
                const tabButtons = document.querySelectorAll('.tab-btn');
                tabButtons.forEach((button, index) => {
                    setTimeout(() => {
                        button.style.opacity = '1';
                        button.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, {
        threshold: 0.2
    });
    
    if (manufacturingSection && processTabs) {
        // Initially hide for animation
        processTabs.style.opacity = '0';
        processTabs.style.transform = 'translateY(30px)';
        processTabs.style.transition = 'all 0.8s ease';
        
        // Hide tab buttons initially
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(button => {
            button.style.opacity = '0';
            button.style.transform = 'translateY(20px)';
            button.style.transition = 'all 0.6s ease';
        });
        
        observer.observe(manufacturingSection);
    }
}

// Trusted Performance Animation
function initTrustedPerformanceAnimation() {
    const performanceSection = document.querySelector('.trusted-performance');
    const performanceHeader = document.querySelector('.performance-header');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                performanceHeader.style.opacity = '1';
                performanceHeader.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.3
    });
    
    if (performanceSection && performanceHeader) {
        // Initially hide for animation
        performanceHeader.style.opacity = '0';
        performanceHeader.style.transform = 'translateY(30px)';
        performanceHeader.style.transition = 'all 0.8s ease';
        
        observer.observe(performanceSection);
    }
}

// Auto-advance tabs (optional feature)
function initTabAutoAdvance() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    let currentTabIndex = 0;
    let autoAdvanceInterval;
    
    function advanceTab() {
        currentTabIndex = (currentTabIndex + 1) % tabButtons.length;
        tabButtons[currentTabIndex].click();
    }
    
    function startAutoAdvance() {
        autoAdvanceInterval = setInterval(advanceTab, 5000);
    }
    
    function stopAutoAdvance() {
        clearInterval(autoAdvanceInterval);
    }
    
    // Start auto-advance when section is in view
    const manufacturingSection = document.querySelector('.manufacturing-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startAutoAdvance();
            } else {
                stopAutoAdvance();
            }
        });
    });
    
    if (manufacturingSection) {
        observer.observe(manufacturingSection);
    }
    
    // Pause auto-advance on user interaction
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            stopAutoAdvance();
            setTimeout(startAutoAdvance, 10000); // Resume after 10 seconds
        });
    });
}

// Keyboard navigation for tabs
function initTabKeyboardNav() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    document.addEventListener('keydown', (e) => {
        const manufacturingSection = document.querySelector('.manufacturing-section');
        const rect = manufacturingSection.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInView) {
            const activeTab = document.querySelector('.tab-btn.active');
            const activeIndex = Array.from(tabButtons).indexOf(activeTab);
            
            if (e.key === 'ArrowLeft' && activeIndex > 0) {
                e.preventDefault();
                tabButtons[activeIndex - 1].click();
            } else if (e.key === 'ArrowRight' && activeIndex < tabButtons.length - 1) {
                e.preventDefault();
                tabButtons[activeIndex + 1].click();
            }
        }
    });
}

// Initialize manufacturing and performance functionality
document.addEventListener('DOMContentLoaded', function() {
    initManufacturingTabs();
    initProcessImageNav();
    initManufacturingTabsAnimation();
    initTrustedPerformanceAnimation();
    initTabKeyboardNav();
    // initTabAutoAdvance(); // Uncomment to enable auto-advance
});

// Enhanced tab switching with smooth transitions
function switchTab(targetTabId) {
    const targetPanel = document.getElementById(targetTabId);
    const activePanel = document.querySelector('.tab-panel.active');
    
    if (activePanel && activePanel !== targetPanel) {
        // Fade out current panel
        activePanel.style.opacity = '0';
        activePanel.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            activePanel.classList.remove('active');
            targetPanel.classList.add('active');
            
            // Fade in new panel
            setTimeout(() => {
                targetPanel.style.opacity = '1';
                targetPanel.style.transform = 'translateY(0)';
            }, 50);
        }, 200);
    }
}
// Portfolio Section Animation (Disabled - cards show by default)
function initPortfolioAnimation() {
    // Animation disabled - portfolio cards are visible by default
    // Uncomment below if you want to re-enable scroll animations
    /*
    const portfolioSection = document.querySelector('.portfolio-section');
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    
    if (!window.IntersectionObserver) {
        return;
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                portfolioCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate-in');
                    }, index * 200);
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    if (portfolioSection) {
        observer.observe(portfolioSection);
    }
    */
}

// Portfolio Card Interactions
function initPortfolioCardInteractions() {
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    const portfolioButtons = document.querySelectorAll('.portfolio-btn');
    
    portfolioCards.forEach(card => {
        // Add tilt effect on mouse move
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
        });
    });
    
    // Portfolio button interactions
    portfolioButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Get the portfolio item title
            const card = this.closest('.portfolio-card');
            const title = card.querySelector('.portfolio-card-title').textContent;
            
            // Handle portfolio item navigation
            handlePortfolioItemClick(title);
        });
    });
}

// Portfolio Item Click Handler
function handlePortfolioItemClick(itemTitle) {
    console.log(`Portfolio item clicked: ${itemTitle}`);
    
    // You can implement specific navigation logic here
    switch(itemTitle) {
        case 'HDPE Fittings & Accessories':
            // Navigate to fittings page or show modal
            showPortfolioModal('fittings');
            break;
        case 'Professional Installation Services':
            // Navigate to services page or show modal
            showPortfolioModal('services');
            break;
        case 'PE-RT Heating Pipes':
            // Navigate to heating pipes page or show modal
            showPortfolioModal('heating');
            break;
        default:
            // Default action
            showPortfolioNotification(itemTitle);
    }
}

// Show portfolio notification
function showPortfolioNotification(itemTitle) {
    const notification = document.createElement('div');
    notification.className = 'portfolio-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 11l3 3L22 4"/>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            <span>Learn more about ${itemTitle}</span>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(39, 174, 96, 0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        font-size: 14px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Show portfolio modal (placeholder for future implementation)
function showPortfolioModal(type) {
    console.log(`Show modal for: ${type}`);
    
    // You can implement modal functionality here
    // For now, show notification
    const titles = {
        'fittings': 'HDPE Fittings & Accessories',
        'services': 'Professional Installation Services',
        'heating': 'PE-RT Heating Pipes'
    };
    
    showPortfolioNotification(titles[type]);
}

// Enhanced portfolio image loading
function initPortfolioImageLoading() {
    const portfolioImages = document.querySelectorAll('.portfolio-img');
    
    portfolioImages.forEach(img => {
        // Add loading placeholder
        img.style.backgroundColor = '#f8f9fa';
        
        // Check if image is already loaded
        if (img.complete && img.naturalHeight !== 0) {
            img.style.opacity = '1';
            return;
        }
        
        // Handle image load
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Handle image error
        img.addEventListener('error', function() {
            console.warn('Failed to load portfolio image:', this.src);
            this.style.backgroundColor = '#e9ecef';
            this.alt = 'Image not available';
            this.style.opacity = '1'; // Show placeholder even on error
        });
        
        // Set initial opacity and transition
        img.style.opacity = '1'; // Changed from '0' to '1' - show images by default
        img.style.transition = 'opacity 0.3s ease';
        
        // Fallback: ensure image is visible after 1 second
        setTimeout(() => {
            if (img.style.opacity !== '1') {
                img.style.opacity = '1';
            }
        }, 1000);
    });
}

// Initialize portfolio functionality
document.addEventListener('DOMContentLoaded', function() {
    initPortfolioAnimation();
    initPortfolioCardInteractions();
    initPortfolioImageLoading();
});

// Keyboard navigation for portfolio
function initPortfolioKeyboardNav() {
    const portfolioButtons = document.querySelectorAll('.portfolio-btn');
    
    document.addEventListener('keydown', (e) => {
        const portfolioSection = document.querySelector('.portfolio-section');
        const rect = portfolioSection.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInView && e.key === 'Enter') {
            const focusedButton = document.activeElement;
            if (focusedButton && focusedButton.classList.contains('portfolio-btn')) {
                focusedButton.click();
            }
        }
    });
}

// Initialize keyboard navigation
document.addEventListener('DOMContentLoaded', function() {
    initPortfolioKeyboardNav();
});
// Expert Consultation Functionality
function initExpertConsultation() {
    const expertBtn = document.querySelector('.btn-expert');
    
    if (expertBtn) {
        expertBtn.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle expert consultation request
            handleExpertConsultation();
        });
    }
}

// Expert Consultation Handler
function handleExpertConsultation() {
    console.log('Expert consultation requested');
    
    // You can implement various actions here:
    // 1. Open a contact modal
    // 2. Redirect to contact page
    // 3. Start a chat widget
    // 4. Show phone number
    
    // For now, show a notification with contact information
    showExpertConsultationModal();
}

// Show Expert Consultation Modal/Notification
function showExpertConsultationModal() {
    const modal = document.createElement('div');
    modal.className = 'expert-modal-overlay';
    modal.innerHTML = `
        <div class="expert-modal">
            <div class="expert-modal-header">
                <h3>Talk to Our Experts</h3>
                <button class="expert-modal-close" aria-label="Close modal">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
            <div class="expert-modal-content">
                <p>Get personalized guidance from our HDPE piping experts.</p>
                <div class="expert-contact-options">
                    <div class="contact-option">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                        </svg>
                        <span>+91 98765 43210</span>
                    </div>
                    <div class="contact-option">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                            <polyline points="22,6 12,13 2,6"/>
                        </svg>
                        <span>experts@mangalampipes.com</span>
                    </div>
                </div>
                <button class="btn btn-primary expert-modal-cta">Schedule a Call</button>
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.expert-modal-close');
    const modalCta = modal.querySelector('.expert-modal-cta');
    
    function closeModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
        }, 300);
    }
    
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    modalCta.addEventListener('click', () => {
        console.log('Schedule call requested');
        closeModal();
        showNotification('Call scheduling request sent! We\'ll contact you soon.');
    });
}

// Resources & Downloads Functionality
function initResourcesDownloads() {
    const downloadButtons = document.querySelectorAll('.resource-download-btn');
    
    downloadButtons.forEach(button => {
        button.addEventListener('click', function() {
            const resourceType = this.getAttribute('data-resource');
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle resource download
            handleResourceDownload(resourceType);
        });
    });
}

// Resource Download Handler
function handleResourceDownload(resourceType) {
    console.log(`Download requested for: ${resourceType}`);
    
    // You can implement actual download logic here
    // For now, simulate download with notification
    
    const resourceNames = {
        'installation-manual': 'HDPE Pipe Installation Manual',
        'maintenance-handbook': 'Maintenance & Inspection Handbook',
        'engineering-specs': 'Engineering Specifications Sheet'
    };
    
    const resourceName = resourceNames[resourceType] || 'Resource';
    
    // Simulate download process
    showDownloadProgress(resourceName);
    
    // You can implement actual file download here:
    // window.open(`/downloads/${resourceType}.pdf`, '_blank');
}

// Show Download Progress
function showDownloadProgress(resourceName) {
    const notification = document.createElement('div');
    notification.className = 'download-progress-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <div class="download-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7,10 12,15 17,10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
            </div>
            <div class="download-text">
                <span class="download-title">Downloading ${resourceName}</span>
                <div class="download-progress-bar">
                    <div class="download-progress-fill"></div>
                </div>
            </div>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        color: #333;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 350px;
        border-left: 4px solid #4A90E2;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate progress bar
    const progressFill = notification.querySelector('.download-progress-fill');
    progressFill.style.width = '0%';
    progressFill.style.transition = 'width 2s ease';
    
    setTimeout(() => {
        progressFill.style.width = '100%';
    }, 200);
    
    // Remove after completion
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
        
        // Show completion notification
        showNotification(`${resourceName} downloaded successfully!`);
    }, 2500);
}

// Resources Section Animation
function initResourcesAnimation() {
    const resourcesSection = document.querySelector('.resources-section');
    const resourceItems = document.querySelectorAll('.resource-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger resource item animations
                resourceItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 150);
                });
            }
        });
    }, {
        threshold: 0.2
    });
    
    if (resourcesSection) {
        observer.observe(resourcesSection);
    }
}

// General notification function
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'general-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 12l2 2 4-4"/>
                <circle cx="12" cy="12" r="10"/>
            </svg>
            <span>${message}</span>
        </div>
    `;
    
    const bgColor = type === 'success' ? '#27ae60' : '#e74c3c';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Initialize expert consultation and resources functionality
document.addEventListener('DOMContentLoaded', function() {
    initExpertConsultation();
    initResourcesDownloads();
    initResourcesAnimation();
});
// Contact Form Functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = contactForm.querySelector('.form-submit-btn');
    const formInputs = contactForm.querySelectorAll('.form-input');
    const countryCode = contactForm.querySelector('.country-code');
    
    // Form submission handler
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (validateContactForm()) {
            handleFormSubmission();
        }
    });
    
    // Real-time validation
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            // Remove error state on input
            this.classList.remove('error');
        });
    });
    
    // Phone number formatting
    const phoneInput = contactForm.querySelector('.phone-input');
    phoneInput.addEventListener('input', function(e) {
        // Remove non-numeric characters
        let value = e.target.value.replace(/\D/g, '');
        
        // Limit to 10 digits for Indian numbers
        if (countryCode.value === '+91') {
            value = value.substring(0, 10);
        }
        
        e.target.value = value;
    });
}

// Form validation
function validateContactForm() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('.form-input');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Individual field validation
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Remove existing error styling
    field.classList.remove('error');
    
    // Check if field is empty
    if (!value) {
        showFieldError(field, 'This field is required');
        isValid = false;
    } else {
        // Specific validation based on field type
        if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(field, 'Please enter a valid email address');
                isValid = false;
            }
        } else if (field.classList.contains('phone-input')) {
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(value)) {
                showFieldError(field, 'Please enter a valid 10-digit phone number');
                isValid = false;
            }
        }
    }
    
    return isValid;
}

// Show field error
function showFieldError(field, message) {
    field.classList.add('error');
    
    // Create or update error message
    let errorMsg = field.parentNode.querySelector('.error-message');
    if (!errorMsg) {
        errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        field.parentNode.appendChild(errorMsg);
    }
    
    errorMsg.textContent = message;
    errorMsg.style.cssText = `
        color: #dc3545;
        font-size: 12px;
        margin-top: 5px;
        display: block;
    `;
}

// Handle form submission
function handleFormSubmission() {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('.form-submit-btn');
    const formData = new FormData(form);
    
    // Get form values
    const fullName = form.querySelector('input[placeholder="Full Name"]').value;
    const companyName = form.querySelector('input[placeholder="Company Name"]').value;
    const email = form.querySelector('input[placeholder="Email Address"]').value;
    const countryCode = form.querySelector('.country-code').value;
    const phone = form.querySelector('.phone-input').value;
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Sending Request...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button state
        submitBtn.classList.remove('loading');
        submitBtn.textContent = 'Request Custom Quote';
        submitBtn.disabled = false;
        
        // Show success message
        showContactFormSuccess();
        
        // Reset form
        form.reset();
        
        // Log form data (replace with actual API call)
        console.log('Contact form submitted:', {
            fullName,
            companyName,
            email,
            phone: `${countryCode} ${phone}`
        });
        
    }, 2000);
}

// Show success message
function showContactFormSuccess() {
    const successModal = document.createElement('div');
    successModal.className = 'contact-success-modal';
    successModal.innerHTML = `
        <div class="success-modal-content">
            <div class="success-icon">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 12l2 2 4-4"/>
                    <circle cx="12" cy="12" r="10"/>
                </svg>
            </div>
            <h3>Thank You!</h3>
            <p>Your request has been submitted successfully. Our team will contact you within 24 hours.</p>
            <button class="success-close-btn">Close</button>
        </div>
    `;
    
    // Add modal styles
    successModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(successModal);
    
    // Animate in
    setTimeout(() => {
        successModal.style.opacity = '1';
    }, 10);
    
    // Close functionality
    const closeBtn = successModal.querySelector('.success-close-btn');
    closeBtn.addEventListener('click', () => {
        successModal.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(successModal)) {
                document.body.removeChild(successModal);
            }
        }, 300);
    });
}

// Contact Form Animation
function initContactFormAnimation() {
    const contactSection = document.querySelector('.contact-form-section');
    const contactCard = document.querySelector('.contact-form-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                contactCard.style.opacity = '1';
                contactCard.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.2
    });
    
    if (contactSection && contactCard) {
        // Initially hide for animation
        contactCard.style.opacity = '0';
        contactCard.style.transform = 'translateY(50px)';
        contactCard.style.transition = 'all 0.8s ease';
        
        observer.observe(contactSection);
    }
}

// Initialize contact form functionality
document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
    initContactFormAnimation();
});

// Auto-resize textarea (if needed in future)
function autoResizeTextarea(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
}

// Form field focus effects
function initFormFieldEffects() {
    const formInputs = document.querySelectorAll('.form-input');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentNode.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentNode.classList.remove('focused');
        });
    });
}

// Initialize form effects
document.addEventListener('DOMContentLoaded', function() {
    initFormFieldEffects();
});
// Footer Functionality
function initFooter() {
    // Add scroll to top button
    addScrollToTopButton();
    
    // Initialize footer animations
    initFooterAnimations();
    
    // Handle footer link clicks
    initFooterLinks();
}

// Add scroll to top button
function addScrollToTopButton() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 15l-6-6-6 6"/>
        </svg>
    `;
    scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', throttle(() => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    }, 100));
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Footer animations
function initFooterAnimations() {
    const footer = document.querySelector('.footer');
    const footerColumns = document.querySelectorAll('.footer-column');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate footer columns
                footerColumns.forEach((column, index) => {
                    setTimeout(() => {
                        column.style.opacity = '1';
                        column.style.transform = 'translateY(0)';
                    }, index * 150);
                });
            }
        });
    }, {
        threshold: 0.1
    });
    
    if (footer) {
        // Initially hide columns for animation
        footerColumns.forEach(column => {
            column.style.opacity = '0';
            column.style.transform = 'translateY(30px)';
            column.style.transition = 'all 0.6s ease';
        });
        
        observer.observe(footer);
    }
}

// Footer links functionality
function initFooterLinks() {
    const footerLinks = document.querySelectorAll('.footer-link');
    const socialLinks = document.querySelectorAll('.social-link');
    const bottomLinks = document.querySelectorAll('.footer-bottom-link');
    
    // Footer navigation links
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent;
            console.log(`Footer link clicked: ${linkText}`);
            
            // You can implement navigation logic here
            handleFooterNavigation(linkText);
        });
    });
    
    // Social media links
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.getAttribute('aria-label');
            console.log(`Social media clicked: ${platform}`);
            
            // You can implement social media navigation here
            handleSocialMediaClick(platform);
        });
    });
    
    // Footer bottom links
    bottomLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent;
            console.log(`Footer bottom link clicked: ${linkText}`);
            
            // You can implement policy/legal page navigation here
            handleFooterBottomNavigation(linkText);
        });
    });
}

// Handle footer navigation
function handleFooterNavigation(linkText) {
    // You can implement specific navigation logic here
    switch(linkText) {
        case 'About Us':
            // Navigate to about page or scroll to about section
            scrollToSection('.about-section');
            break;
        case 'Two For One Twister':
            // Navigate to product page
            showNotification(`Navigating to ${linkText} page`);
            break;
        default:
            showNotification(`${linkText} page coming soon`);
    }
}

// Handle social media clicks
function handleSocialMediaClick(platform) {
    const socialUrls = {
        'LinkedIn': 'https://linkedin.com/company/mangalam-hope-pipes',
        'Twitter': 'https://twitter.com/mangalampipes',
        'Instagram': 'https://instagram.com/mangalampipes'
    };
    
    if (socialUrls[platform]) {
        // In a real implementation, you would open the actual social media page
        console.log(`Opening ${platform}: ${socialUrls[platform]}`);
        showNotification(`Opening ${platform} page`);
        // window.open(socialUrls[platform], '_blank');
    }
}

// Handle footer bottom navigation
function handleFooterBottomNavigation(linkText) {
    switch(linkText) {
        case 'Privacy Policy':
            showNotification('Privacy Policy page coming soon');
            break;
        case 'Terms of Service':
            showNotification('Terms of Service page coming soon');
            break;
        case 'Sitemap':
            showNotification('Sitemap page coming soon');
            break;
    }
}

// Scroll to section utility
function scrollToSection(selector) {
    const section = document.querySelector(selector);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Contact information click handlers
function initContactInfo() {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        const text = item.querySelector('p').textContent;
        
        // Make phone numbers clickable
        if (text.includes('+91') || text.includes('XXX')) {
            item.style.cursor = 'pointer';
            item.addEventListener('click', () => {
                // In a real implementation, this would initiate a phone call
                showNotification('Phone call functionality would be implemented here');
            });
        }
        
        // Make email addresses clickable
        if (text.includes('@')) {
            item.style.cursor = 'pointer';
            item.addEventListener('click', () => {
                window.location.href = `mailto:${text}`;
            });
        }
    });
}

// Enhanced footer hover effects
function initFooterHoverEffects() {
    const footerColumns = document.querySelectorAll('.footer-column');
    
    footerColumns.forEach(column => {
        column.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        column.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Initialize footer functionality
document.addEventListener('DOMContentLoaded', function() {
    initFooter();
    initContactInfo();
    initFooterHoverEffects();
});

// Footer newsletter signup (if needed in future)
function initNewsletterSignup() {
    // This can be implemented if a newsletter signup is added to the footer
    console.log('Newsletter signup functionality ready for implementation');
}

// Footer search functionality (if needed)
function initFooterSearch() {
    // This can be implemented if a search feature is added to the footer
    console.log('Footer search functionality ready for implementation');
}

// Modal Functionality for Catalogue Download
function initCatalogueModal() {
    const modal = document.getElementById('catalogueModal');
    const downloadBtn = document.getElementById('downloadBtn');
    const modalClose = document.getElementById('modalClose');
    const catalogueForm = document.getElementById('catalogueForm');
    
    if (!modal || !downloadBtn || !modalClose || !catalogueForm) return;
    
    // Open modal when download button is clicked
    downloadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
    
    // Close modal when close button is clicked
    modalClose.addEventListener('click', function() {
        closeModal();
    });
    
    // Close modal when clicking outside the modal container
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Handle form submission
    catalogueForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('userEmail').value;
        const contact = document.getElementById('userContact').value;
        
        // Validate email
        if (!isValidEmail(email)) {
            showFormError('Please enter a valid email address');
            return;
        }
        
        // Show loading state
        const submitBtn = catalogueForm.querySelector('.modal-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call (replace with actual implementation)
        setTimeout(() => {
            // Reset form
            catalogueForm.reset();
            
            // Close modal
            closeModal();
            
            // Show success notification
            showCatalogueSuccessNotification();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
    
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showFormError(message) {
        // Remove existing error
        const existingError = catalogueForm.querySelector('.form-error');
        if (existingError) {
            existingError.remove();
        }
        
        // Create error element
        const errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #dc2626;
            font-size: 14px;
            margin-top: 8px;
            padding: 8px 12px;
            background-color: #fef2f2;
            border: 1px solid #fecaca;
            border-radius: 6px;
        `;
        
        // Insert error after email input
        const emailGroup = document.getElementById('userEmail').parentElement;
        emailGroup.appendChild(errorElement);
        
        // Remove error after 5 seconds
        setTimeout(() => {
            if (errorElement.parentElement) {
                errorElement.remove();
            }
        }, 5000);
    }
    
    function showCatalogueSuccessNotification() {
        const notification = document.createElement('div');
        notification.className = 'catalogue-success-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>
                <div class="notification-text">
                    <strong>Catalogue Request Sent!</strong>
                    <p>We'll email you the complete catalogue shortly.</p>
                </div>
            </div>
        `;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #059669;
            color: white;
            padding: 16px 20px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(5, 150, 105, 0.3);
            z-index: 10001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 350px;
        `;
        
        notification.querySelector('.notification-content').style.cssText = `
            display: flex;
            align-items: flex-start;
            gap: 12px;
        `;
        
        notification.querySelector('.notification-text strong').style.cssText = `
            display: block;
            font-weight: 600;
            margin-bottom: 4px;
        `;
        
        notification.querySelector('.notification-text p').style.cssText = `
            margin: 0;
            font-size: 14px;
            opacity: 0.9;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
}

// Initialize modal functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initCatalogueModal();
});
// Request Quote Modal Functionality
function initRequestQuoteModal() {
    const modal = document.getElementById('quoteModal');
    const requestQuoteBtn = document.getElementById('requestQuoteBtn');
    const modalClose = document.getElementById('quoteModalClose');
    const quoteForm = document.getElementById('quoteForm');
    
    if (!modal || !requestQuoteBtn || !modalClose || !quoteForm) return;
    
    // Open modal when request quote button is clicked
    requestQuoteBtn.addEventListener('click', function(e) {
        e.preventDefault();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // Close modal when close button is clicked
    modalClose.addEventListener('click', function() {
        closeQuoteModal();
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeQuoteModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeQuoteModal();
        }
    });
    
    // Handle form submission
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = quoteForm.querySelector('.modal-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            quoteForm.reset();
            closeQuoteModal();
            showQuoteSuccessNotification();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
    
    function closeQuoteModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function showQuoteSuccessNotification() {
        const notification = document.createElement('div');
        notification.innerHTML = `
            <div class="notification-content">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>
                <div class="notification-text">
                    <strong>Quote Request Sent!</strong>
                    <p>We'll call you back shortly.</p>
                </div>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #059669;
            color: white;
            padding: 16px 20px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(5, 150, 105, 0.3);
            z-index: 10001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 350px;
        `;
        
        notification.querySelector('.notification-content').style.cssText = `
            display: flex;
            align-items: flex-start;
            gap: 12px;
        `;
        
        notification.querySelector('.notification-text strong').style.cssText = `
            display: block;
            font-weight: 600;
            margin-bottom: 4px;
        `;
        
        notification.querySelector('.notification-text p').style.cssText = `
            margin: 0;
            font-size: 14px;
            opacity: 0.9;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
}

// Initialize request quote modal
document.addEventListener('DOMContentLoaded', function() {
    initRequestQuoteModal();
});
// Image Zoom Modal Functionality
function initImageZoomModal() {
    const zoomModal = document.getElementById('imageZoomModal');
    const zoomModalImage = document.getElementById('zoomModalImage');
    const zoomModalClose = document.getElementById('zoomModalClose');
    const productSlideContainers = document.querySelectorAll('.product-slide-container');
    
    if (!zoomModal || !zoomModalImage || !zoomModalClose) return;
    
    // Add click event to each product slide container
    productSlideContainers.forEach(container => {
        container.addEventListener('click', function() {
            const img = this.querySelector('.product-slide-image');
            if (img) {
                openZoomModal(img.src, img.alt);
            }
        });
    });
    
    // Close modal when close button is clicked
    zoomModalClose.addEventListener('click', closeZoomModal);
    
    // Close modal when clicking outside the image
    zoomModal.addEventListener('click', function(e) {
        if (e.target === zoomModal) {
            closeZoomModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && zoomModal.classList.contains('active')) {
            closeZoomModal();
        }
    });
    
    function openZoomModal(imageSrc, imageAlt) {
        zoomModalImage.src = imageSrc;
        zoomModalImage.alt = imageAlt;
        zoomModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeZoomModal() {
        zoomModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Initialize image zoom modal
document.addEventListener('DOMContentLoaded', function() {
    initImageZoomModal();
});
// Testimonials Auto-Scroll Carousel
function initTestimonialsCarousel() {
    const testimonialsTrack = document.getElementById('testimonialsTrack');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    if (!testimonialsTrack || testimonialCards.length === 0) return;
    
    // Pause animation on hover for better UX
    testimonialsTrack.addEventListener('mouseenter', function() {
        this.style.animationPlayState = 'paused';
    });
    
    testimonialsTrack.addEventListener('mouseleave', function() {
        this.style.animationPlayState = 'running';
    });
    
    // Pause animation when any card is focused (accessibility)
    testimonialCards.forEach(card => {
        card.addEventListener('focusin', function() {
            testimonialsTrack.style.animationPlayState = 'paused';
        });
        
        card.addEventListener('focusout', function() {
            testimonialsTrack.style.animationPlayState = 'running';
        });
    });
    
    // Pause animation on touch for mobile devices
    let touchStartTime = 0;
    
    testimonialsTrack.addEventListener('touchstart', function() {
        touchStartTime = Date.now();
        this.style.animationPlayState = 'paused';
    });
    
    testimonialsTrack.addEventListener('touchend', function() {
        const touchDuration = Date.now() - touchStartTime;
        // Resume after a short delay if it was just a tap
        setTimeout(() => {
            this.style.animationPlayState = 'running';
        }, touchDuration < 200 ? 1000 : 3000);
    });
    
    // Reduce motion for users who prefer it
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        testimonialsTrack.style.animation = 'none';
        testimonialsTrack.style.transform = 'translateX(0)';
    }
}

// Initialize testimonials carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initTestimonialsCarousel();
});