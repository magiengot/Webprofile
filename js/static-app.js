// ========== STATIC VERSION - ALL-IN-ONE JAVASCRIPT ==========

// ========== THEME TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const body = document.body;

// Check for saved theme preference or default to dark
const currentTheme = localStorage.getItem('theme') || 'dark';
if (currentTheme === 'light') {
    body.classList.add('light-theme');
    themeIcon.className = 'fas fa-sun theme-icon';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    
    if (body.classList.contains('light-theme')) {
        themeIcon.className = 'fas fa-sun theme-icon';
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.className = 'fas fa-moon theme-icon';
        localStorage.setItem('theme', 'dark');
    }
});

// ========== PROFILE RENDERING ==========
function renderProfile(data) {
    // Personal Info
    document.getElementById('avatar').src = data.personal.avatar;
    document.getElementById('name').textContent = data.personal.name;
    document.getElementById('title').textContent = data.personal.title;
    document.getElementById('tagline').textContent = data.personal.tagline || '';
    document.getElementById('bio').textContent = data.personal.bio;
    document.getElementById('email').textContent = data.personal.email;
    document.getElementById('phone').textContent = data.personal.phone;
    document.getElementById('location').textContent = data.personal.location;
    
    // Footer
    document.getElementById('footerName').textContent = data.personal.name;
    document.getElementById('footerEmail').textContent = data.personal.email;
    document.getElementById('footerPhone').textContent = data.personal.phone;
    document.getElementById('footerLocation').textContent = data.personal.location;
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Social Links (Header)
    const socialContainer = document.getElementById('social');
    socialContainer.innerHTML = '';
    for (const [platform, url] of Object.entries(data.social)) {
        if (url) {
            const link = document.createElement('a');
            link.href = url;
            link.textContent = platform.charAt(0).toUpperCase() + platform.slice(1);
            link.target = '_blank';
            socialContainer.appendChild(link);
        }
    }
    
    // Footer Social Links
    const footerSocialContainer = document.getElementById('footerSocial');
    footerSocialContainer.innerHTML = '';
    for (const [platform, url] of Object.entries(data.social)) {
        if (url) {
            const link = document.createElement('a');
            link.href = url;
            link.textContent = platform.charAt(0).toUpperCase() + platform.slice(1);
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            footerSocialContainer.appendChild(link);
        }
    }
    
    // About Section
    if (data.about) {
        document.getElementById('aboutDescription').textContent = data.about.description || '';
        
        const interestsContainer = document.getElementById('interests');
        interestsContainer.innerHTML = '';
        (data.about.interests || []).forEach(interest => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = interest;
            interestsContainer.appendChild(tag);
        });
        
        const languagesContainer = document.getElementById('languages');
        languagesContainer.innerHTML = '';
        (data.about.languages || []).forEach(lang => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = lang;
            languagesContainer.appendChild(tag);
        });
    }
    
    // Skills
    const skillsContainer = document.getElementById('skills');
    skillsContainer.innerHTML = '';
    (data.skills || []).forEach(skill => {
        const skillDiv = document.createElement('div');
        skillDiv.className = 'skill-item';
        skillDiv.innerHTML = `
            <div class="skill-name">
                <span>${skill.name} ${skill.category ? `<small>(${skill.category})</small>` : ''}</span>
                <span>${skill.level}%</span>
            </div>
            <div class="skill-bar">
                <div class="skill-progress" style="width: ${skill.level}%"></div>
            </div>
        `;
        skillsContainer.appendChild(skillDiv);
    });
    
    // Education
    const educationContainer = document.getElementById('education');
    educationContainer.innerHTML = '';
    (data.education || []).forEach(edu => {
        const eduDiv = document.createElement('div');
        eduDiv.className = 'education-item';
        eduDiv.innerHTML = `
            <h3>${edu.degree}</h3>
            <div class="school">${edu.school}</div>
            <div class="period">${edu.period}</div>
            <p>${edu.description}</p>
            ${edu.gpa ? `<span class="gpa">GPA: ${edu.gpa}</span>` : ''}
        `;
        educationContainer.appendChild(eduDiv);
    });
    
    // Certifications
    const certificationsContainer = document.getElementById('certifications');
    certificationsContainer.innerHTML = '';
    (data.certifications || []).forEach(cert => {
        const certDiv = document.createElement('div');
        certDiv.className = 'certification-card';
        certDiv.innerHTML = `
            ${cert.image ? `<img src="${cert.image}" alt="${cert.name}" class="certification-image" onerror="this.style.display='none'">` : ''}
            <h3>${cert.name}</h3>
            <div class="issuer">${cert.issuer}</div>
            <div class="date">${cert.date}</div>
            ${cert.credentialId ? `<div class="credential">ID: ${cert.credentialId}</div>` : ''}
        `;
        
        if (cert.image) {
            const img = certDiv.querySelector('.certification-image');
            img.addEventListener('click', () => {
                openImageModal(cert.image, cert.name);
            });
        }
        
        certificationsContainer.appendChild(certDiv);
    });
    
    // Experience
    const experienceContainer = document.getElementById('experience');
    experienceContainer.innerHTML = '';
    (data.experience || []).forEach(exp => {
        const achievementsList = exp.achievements ? 
            `<ul class="achievements-list">${exp.achievements.map(a => `<li>${a}</li>`).join('')}</ul>` : '';
        
        const expDiv = document.createElement('div');
        expDiv.className = 'experience-item';
        expDiv.innerHTML = `
            <h3>${exp.title}</h3>
            <div class="company">${exp.company}</div>
            <div class="period">${exp.period}</div>
            <p>${exp.description}</p>
            ${achievementsList}
        `;
        experienceContainer.appendChild(expDiv);
    });
    
    // Projects Carousel
    const projectsContainer = document.getElementById('projects');
    projectsContainer.innerHTML = '';
    
    const projectElements = [];
    (data.projects || []).forEach((project, index) => {
        const techTags = project.technologies && project.technologies.length > 0 ? 
            `<div class="tech-tags">${project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>` : '';
        
        const projectDiv = document.createElement('div');
        projectDiv.className = 'project-card';
        projectDiv.innerHTML = `
            <img src="${project.image}" alt="${project.name}" class="project-image" onerror="this.src='assets/img/placeholder.svg'">
            <div class="project-content">
                <h3>${project.name}</h3>
                <p>${project.description}</p>
                ${techTags}
                <a href="${project.link}" target="_blank" class="project-link">View Project →</a>
            </div>
        `;
        projectsContainer.appendChild(projectDiv);
        projectElements.push(projectDiv);
    });
    
    // Initialize projects carousel
    setTimeout(() => {
        initProjectsCarousel(projectElements);
    }, 100);
    
    // Testimonials
    const testimonialsContainer = document.getElementById('testimonials');
    testimonialsContainer.innerHTML = '';
    (data.testimonials || []).forEach(testimonial => {
        const rating = testimonial.rating || 5;
        const stars = '<i class="fas fa-star"></i>'.repeat(rating);
        
        const testimonialDiv = document.createElement('div');
        testimonialDiv.className = 'testimonial-card';
        testimonialDiv.innerHTML = `
            <div class="testimonial-text">${testimonial.text}</div>
            <div class="testimonial-author">
                <img src="${testimonial.avatar}" alt="${testimonial.name}" class="testimonial-avatar" onerror="this.src='assets/img/avatar-placeholder.svg'">
                <div class="testimonial-info">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.position}</p>
                </div>
            </div>
            <div class="testimonial-rating">${stars}</div>
        `;
        testimonialsContainer.appendChild(testimonialDiv);
    });
    
    // Gallery Carousel
    const galleryContainer = document.getElementById('gallery');
    if (!galleryContainer) {
        console.error('Gallery container not found!');
        return;
    }
    
    galleryContainer.innerHTML = '';
    
    if (!data.gallery || data.gallery.length === 0) {
        console.warn('No gallery items found');
        const gallerySection = document.getElementById('gallery-section');
        if (gallerySection) {
            gallerySection.style.display = 'none';
        }
        return;
    }
    
    const galleryItemElements = [];
    
    (data.gallery || []).forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'carousel-item';
        galleryItem.dataset.category = item.category || 'Uncategorized';
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="carousel-image" onerror="this.src='assets/img/placeholder.svg'">
            <div class="carousel-caption">
                <h3>${item.title}</h3>
                <span class="carousel-category">${item.category || 'Uncategorized'}</span>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => {
            openImageModal(item.image, item.title);
        });
        
        galleryContainer.appendChild(galleryItem);
        galleryItemElements.push(galleryItem);
    });
    
    // Initialize gallery
    setTimeout(() => {
        initGallery(galleryItemElements);
    }, 100);
}

// ========== IMAGE MODAL ==========
function openImageModal(imageSrc, title) {
    let modal = document.getElementById('imageModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'imageModal';
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close" aria-label="Close">&times;</button>
                <img src="" alt="" class="modal-image">
                <div class="modal-title"></div>
            </div>
        `;
        document.body.appendChild(modal);
        
        modal.querySelector('.modal-overlay').addEventListener('click', closeImageModal);
        modal.querySelector('.modal-close').addEventListener('click', closeImageModal);
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeImageModal();
            }
        });
    }
    
    modal.querySelector('.modal-image').src = imageSrc;
    modal.querySelector('.modal-title').textContent = title;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileMenuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                if (navMenu.classList.contains('active')) {
                    mobileMenuToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            }
        });
    }
}

// ========== GALLERY CAROUSEL ==========
let currentSlide = 0;
let galleryItems = [];
let autoplayInterval = null;

function initGallery(items) {
    if (!items || items.length === 0) {
        const gallerySection = document.getElementById('gallery-section');
        if (gallerySection) {
            gallerySection.style.display = 'none';
        }
        return;
    }
    
    galleryItems = items;
    currentSlide = 0;
    
    setupNavigation();
    setupDots();
    setupFilters();
    showSlide(0);
    startAutoplay();
}

function setupNavigation() {
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const track = document.querySelector('.carousel-track');
    
    if (!prevBtn || !nextBtn || !track) return;
    
    prevBtn.onclick = (e) => {
        e.preventDefault();
        currentSlide = (currentSlide - 1 + galleryItems.length) % galleryItems.length;
        showSlide(currentSlide);
        resetAutoplay();
    };
    
    nextBtn.onclick = (e) => {
        e.preventDefault();
        currentSlide = (currentSlide + 1) % galleryItems.length;
        showSlide(currentSlide);
        resetAutoplay();
    };
    
    document.addEventListener('keydown', (e) => {
        const gallerySection = document.querySelector('.gallery-section');
        if (!gallerySection) return;
        
        const rect = gallerySection.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (isInView) {
            if (e.key === 'ArrowLeft') {
                prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                nextBtn.click();
            }
        }
    });
    
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextBtn.click();
            } else {
                prevBtn.click();
            }
        }
    });
    
    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);
}

function setupDots() {
    const dotsContainer = document.getElementById('carouselDots');
    if (!dotsContainer) return;
    
    dotsContainer.innerHTML = '';
    
    galleryItems.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        
        if (index === currentSlide) {
            dot.classList.add('active');
        }
        
        dot.onclick = (e) => {
            e.preventDefault();
            currentSlide = index;
            showSlide(currentSlide);
            resetAutoplay();
        };
        
        dotsContainer.appendChild(dot);
    });
}

function setupFilters() {
    const filterBtns = document.querySelectorAll('.gallery-filters .filter-btn');
    const allItems = Array.from(document.querySelectorAll('.carousel-item'));
    
    if (filterBtns.length === 0 || allItems.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.onclick = (e) => {
            e.preventDefault();
            const filter = btn.dataset.filter;
            
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (filter === 'all') {
                galleryItems = allItems;
            } else {
                galleryItems = allItems.filter(item => item.dataset.category === filter);
            }
            
            currentSlide = 0;
            setupDots();
            showSlide(currentSlide);
            resetAutoplay();
        };
    });
}

function showSlide(index) {
    const allItems = document.querySelectorAll('.carousel-item');
    
    allItems.forEach(item => {
        item.classList.remove('active', 'prev', 'next');
        item.style.display = 'none';
    });
    
    if (galleryItems.length === 0) return;
    
    const prevIndex = (index - 1 + galleryItems.length) % galleryItems.length;
    const nextIndex = (index + 1) % galleryItems.length;
    
    if (galleryItems[prevIndex]) {
        galleryItems[prevIndex].classList.add('prev');
        galleryItems[prevIndex].style.display = 'block';
    }
    
    if (galleryItems[index]) {
        galleryItems[index].classList.add('active');
        galleryItems[index].style.display = 'block';
    }
    
    if (galleryItems[nextIndex]) {
        galleryItems[nextIndex].classList.add('next');
        galleryItems[nextIndex].style.display = 'block';
    }
    
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function startAutoplay() {
    if (galleryItems.length <= 1) return;
    
    stopAutoplay();
    autoplayInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % galleryItems.length;
        showSlide(currentSlide);
    }, 5000);
}

function stopAutoplay() {
    if (autoplayInterval) {
        clearInterval(autoplayInterval);
        autoplayInterval = null;
    }
}

function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
}

// ========== PROJECTS CAROUSEL ==========
let currentProjectSlide = 0;
let projectItems = [];
let projectAutoplayInterval = null;

function initProjectsCarousel(items) {
    if (!items || items.length === 0) return;
    
    projectItems = items;
    currentProjectSlide = 0;
    
    setupProjectNavigation();
    setupProjectDots();
    showProjectSlide(0);
    startProjectAutoplay();
}

function setupProjectNavigation() {
    const prevBtn = document.querySelector('.carousel-prev-projects');
    const nextBtn = document.querySelector('.carousel-next-projects');
    const track = document.querySelector('.carousel-track-projects');
    
    if (!prevBtn || !nextBtn || !track) return;
    
    prevBtn.onclick = (e) => {
        e.preventDefault();
        currentProjectSlide = (currentProjectSlide - 1 + projectItems.length) % projectItems.length;
        showProjectSlide(currentProjectSlide);
        resetProjectAutoplay();
    };
    
    nextBtn.onclick = (e) => {
        e.preventDefault();
        currentProjectSlide = (currentProjectSlide + 1) % projectItems.length;
        showProjectSlide(currentProjectSlide);
        resetProjectAutoplay();
    };
    
    document.addEventListener('keydown', (e) => {
        const projectsSection = document.querySelector('.projects-section');
        if (!projectsSection) return;
        
        const rect = projectsSection.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (isInView) {
            if (e.key === 'ArrowLeft') {
                prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                nextBtn.click();
            }
        }
    });
    
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextBtn.click();
            } else {
                prevBtn.click();
            }
        }
    });
    
    track.addEventListener('mouseenter', stopProjectAutoplay);
    track.addEventListener('mouseleave', startProjectAutoplay);
}

function setupProjectDots() {
    const dotsContainer = document.getElementById('carouselDotsProjects');
    if (!dotsContainer) return;
    
    dotsContainer.innerHTML = '';
    
    projectItems.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot-project';
        dot.setAttribute('aria-label', `Go to project ${index + 1}`);
        
        if (index === currentProjectSlide) {
            dot.classList.add('active');
        }
        
        dot.onclick = (e) => {
            e.preventDefault();
            currentProjectSlide = index;
            showProjectSlide(currentProjectSlide);
            resetProjectAutoplay();
        };
        
        dotsContainer.appendChild(dot);
    });
}

function showProjectSlide(index) {
    if (projectItems.length === 0) return;
    
    projectItems.forEach(item => {
        item.classList.remove('active', 'prev', 'next');
    });
    
    const prevIndex = (index - 1 + projectItems.length) % projectItems.length;
    const nextIndex = (index + 1) % projectItems.length;
    
    if (projectItems[prevIndex]) {
        projectItems[prevIndex].classList.add('prev');
    }
    
    if (projectItems[index]) {
        projectItems[index].classList.add('active');
    }
    
    if (projectItems[nextIndex]) {
        projectItems[nextIndex].classList.add('next');
    }
    
    const dots = document.querySelectorAll('.carousel-dot-project');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function startProjectAutoplay() {
    if (projectItems.length <= 1) return;
    
    stopProjectAutoplay();
    projectAutoplayInterval = setInterval(() => {
        currentProjectSlide = (currentProjectSlide + 1) % projectItems.length;
        showProjectSlide(currentProjectSlide);
    }, 6000);
}

function stopProjectAutoplay() {
    if (projectAutoplayInterval) {
        clearInterval(projectAutoplayInterval);
        projectAutoplayInterval = null;
    }
}

function resetProjectAutoplay() {
    stopProjectAutoplay();
    startProjectAutoplay();
}

// ========== INTERACTIONS ==========
// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }, 500);
});

// Scroll to Top Button
const scrollTopBtn = document.createElement('div');
scrollTopBtn.className = 'scroll-top';
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
    
    // Scroll Progress Indicator
    const indicator = document.getElementById('scrollIndicator');
    if (indicator) {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        indicator.style.width = scrolled + '%';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Ripple Effect for Buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('ripple') || e.target.closest('.ripple')) {
        const button = e.target.classList.contains('ripple') ? e.target : e.target.closest('.ripple');
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple-effect');
        
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
});

// ========== INITIALIZE ==========
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    renderProfile(profileData);
});
