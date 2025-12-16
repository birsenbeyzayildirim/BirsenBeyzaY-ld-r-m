// ========== DARK MODE ==========
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
}

// Sayfa yüklendiğinde dark mode kontrolü
document.addEventListener('DOMContentLoaded', function() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
    }
    
    // Tüm animasyonları başlat
    initAnimations();
    initStats();
    initProgressBars();
    initSkillBars();
    initNavbar();
});

// ========== MOBILE MENU ==========
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// ========== NAVBAR SCROLL EFFECT ==========
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 8px 40px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
        }
    });
}

// ========== SCROLL TO NEXT SECTION ==========
function scrollToNext() {
    window.scrollBy({
        top: window.innerHeight,
        behavior: 'smooth'
    });
}

// ========== ANIMATIONS ==========
function initAnimations() {
    // Intersection Observer ile scroll animasyonları
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Tüm kartları gözlemle
    const cards = document.querySelectorAll('.tech-card, .feature-item, .project-card-modern, .stat-card, .info-card, .hobby-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

// ========== STATS COUNTER ==========
function initStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateValue(entry.target, 0, target, 2000);
                observer.unobserve(entry.target);
            }
        });
    });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ========== PROGRESS BARS ==========
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.getAttribute('data-progress');
                entry.target.style.width = progress + '%';
                observer.unobserve(entry.target);
            }
        });
    });
    
    progressBars.forEach(bar => observer.observe(bar));
}

// ========== SKILL BARS ==========
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
                observer.unobserve(entry.target);
            }
        });
    });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// ========== TABS SYSTEM ==========
let currentTab = 0;

function switchTab(index) {
    const tabs = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');
    
    tabs[currentTab].classList.remove('active');
    panels[currentTab].classList.remove('active');
    
    currentTab = index;
    
    tabs[currentTab].classList.add('active');
    panels[currentTab].classList.add('active');
    
    // Tab içindeki skill barları animasyonla göster
    const skillFills = panels[currentTab].querySelectorAll('.skill-fill');
    skillFills.forEach((fill, i) => {
        setTimeout(() => {
            const width = fill.getAttribute('data-width');
            fill.style.width = width + '%';
        }, i * 100);
    });
}

// ========== PROJECT FILTER ==========
function filterProjects(category) {
    const projects = document.querySelectorAll('.project-card-modern');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const noResults = document.getElementById('noResults');
    let visibleCount = 0;
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    projects.forEach(project => {
        const projectCategory = project.getAttribute('data-category');
        if (category === 'all' || projectCategory === category) {
            project.style.display = 'block';
            visibleCount++;
            setTimeout(() => {
                project.style.opacity = '1';
                project.style.transform = 'translateY(0)';
            }, 50);
        } else {
            project.style.opacity = '0';
            project.style.transform = 'translateY(20px)';
            setTimeout(() => {
                project.style.display = 'none';
            }, 300);
        }
    });
    
    // Show/hide no results message
    if (visibleCount === 0) {
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
    }
}

// ========== PROJECT SEARCH ==========
function searchProjects() {
    const searchTerm = document.getElementById('projectSearch').value.toLowerCase();
    const projects = document.querySelectorAll('.project-card-modern');
    const noResults = document.getElementById('noResults');
    let visibleCount = 0;
    
    projects.forEach(project => {
        const title = project.querySelector('h3').textContent.toLowerCase();
        const description = project.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            project.style.display = 'block';
            visibleCount++;
        } else {
            project.style.display = 'none';
        }
    });
    
    if (visibleCount === 0) {
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
    }
}

// ========== PROJECT LIKE ==========
const likedProjects = new Set();

function likeProject(id) {
    const likeBtn = document.getElementById('like-' + id);
    const btnElement = likeBtn.parentElement;
    
    if (likedProjects.has(id)) {
        likedProjects.delete(id);
        likeBtn.textContent = '❤️';
        btnElement.classList.remove('liked');
    } else {
        likedProjects.add(id);
        likeBtn.textContent = '💖';
        btnElement.classList.add('liked');
    }
}

// ========== PROJECT MODAL ==========
const projectData = [
    {
        title: 'E-Ticaret Platformu',
        description: 'Modern ve kullanıcı dostu tam kapsamlı e-ticaret sistemi. Ürün yönetimi, sepet işlemleri, ödeme entegrasyonu ve admin paneli içerir. Güvenli ödeme sistemi ve kullanıcı dostu arayüz ile müşterilerinize en iyi alışveriş deneyimini sunun.',
        icon: '🛒',
        tags: ['React', 'Node.js', 'MongoDB', 'Stripe']
    },
    {
        title: 'Hava Durumu Dashboard',
        description: 'Gerçek zamanlı hava durumu verileri gösteren interaktif dashboard. Çoklu şehir desteği, 7 günlük tahmin, hava durumu haritaları ve bildirimler. API entegrasyonu ile güncel veriler.',
        icon: '🌤️',
        tags: ['JavaScript', 'API', 'Chart.js', 'CSS3']
    },
    {
        title: 'Görev Yönetim Sistemi',
        description: 'Kapsamlı görev takip ve yönetim uygulaması. Drag & drop özelliği ile kolay görev yönetimi, kategoriler, öncelikler, son tarihler ve ekip iş birliği özellikleri.',
        icon: '✅',
        tags: ['React', 'Redux', 'Firebase', 'Material-UI']
    },
    {
        title: 'Fitness Takip Uygulaması',
        description: 'Egzersiz ve beslenme takibi için mobil uygulama. Antrenman planları, kalori hesaplama, ilerleme grafikleri ve kişiselleştirilmiş öneriler.',
        icon: '📱',
        tags: ['React Native', 'Expo', 'SQLite']
    },
    {
        title: 'Chatbot AI Asistan',
        description: 'Doğal dil işleme ile çalışan akıllı sohbet robotu. Çoklu dil desteği, öğrenme yeteneği ve özelleştirilebilir yanıtlar ile müşteri hizmetlerinde devrim.',
        icon: '🤖',
        tags: ['Python', 'TensorFlow', 'NLP', 'Flask']
    },
    {
        title: 'Portfolyo Web Sitesi',
        description: 'Modern ve interaktif kişisel portfolyo sitesi. Dark mode desteği, akıcı animasyonlar, responsive tasarım ve SEO optimizasyonu.',
        icon: '🎨',
        tags: ['HTML', 'CSS', 'JavaScript']
    }
];

function openProjectModal(index) {
    const modal = document.getElementById('projectModal');
    const project = projectData[index];
    
    document.getElementById('modalImage').innerHTML = `<span style="font-size: 8rem;">${project.icon}</span>`;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.description;
    
    const tagsHtml = project.tags.map(tag => `<span class="tag-modern">${tag}</span>`).join('');
    document.getElementById('modalTags').innerHTML = `<div class="project-tags-modern">${tagsHtml}</div>`;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ========== CONTACT FORM ==========
function sendMessage() {
    const form = document.getElementById('contactForm');
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    const agree = document.getElementById('agree').checked;
    
    // Validation
    if (!name || !email || !subject || !message) {
        showFormMessage('error', 'Lütfen tüm zorunlu alanları doldurun.');
        return;
    }
    
    if (!agree) {
        showFormMessage('error', 'Lütfen KVKK ve Gizlilik Politikasını kabul edin.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFormMessage('error', 'Geçerli bir email adresi girin.');
        return;
    }
    
    // Success
    showFormMessage('success', 'Mesajınız başarıyla gönderildi! En kısa sürede size geri dönüş yapacağım.');
    
    // Form reset
    setTimeout(() => {
        form.reset();
        document.getElementById('charCount').textContent = '0';
    }, 2000);
}

function showFormMessage(type, message) {
    const successMsg = document.getElementById('successMessage');
    const errorMsg = document.getElementById('errorMessage');
    
    if (type === 'success') {
        successMsg.querySelector('span:last-child').textContent = message;
        successMsg.style.display = 'flex';
        errorMsg.style.display = 'none';
    } else {
        errorMsg.querySelector('span:last-child').textContent = message;
        errorMsg.style.display = 'flex';
        successMsg.style.display = 'none';
    }
    
    setTimeout(() => {
        successMsg.style.display = 'none';
        errorMsg.style.display = 'none';
    }, 5000);
}

// Character counter
const messageTextarea = document.getElementById('message');
if (messageTextarea) {
    messageTextarea.addEventListener('input', function() {
        const charCount = this.value.length;
        document.getElementById('charCount').textContent = charCount;
        
        if (charCount > 500) {
            this.value = this.value.substring(0, 500);
            document.getElementById('charCount').textContent = '500';
        }
    });
}

// Form submit handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        sendMessage();
    });
}

// ========== FAQ TOGGLE ==========
function toggleFaq(index) {
    const faqItems = document.querySelectorAll('.faq-item');
    const currentItem = faqItems[index];
    
    // Close all other items
    faqItems.forEach((item, i) => {
        if (i !== index) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current item
    currentItem.classList.toggle('active');
}

// ========== NEWSLETTER ==========
function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail').value;
    
    if (!email) {
        alert('Lütfen email adresinizi girin.');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Geçerli bir email adresi girin.');
        return;
    }
    
    alert('🎉 Bültene başarıyla abone oldunuz! Teşekkürler.');
    document.getElementById('newsletterEmail').value = '';
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== TYPING EFFECT ==========
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Typing effect için
window.addEventListener('load', function() {
    const typingElement = document.querySelector('.typing-effect');
    if (typingElement) {
        const originalText = typingElement.textContent;
        typeWriter(typingElement, originalText, 100);
    }
});

// ========== CONSOLE MESSAGE ==========
console.log('%c🚀 Modern Portfolyo Web Sitesi', 'color: #667eea; font-size: 24px; font-weight: bold;');
console.log('%c❤️ ile yapıldı | 2024', 'color: #ff6b6b; font-size: 14px;');
console.log('%cDark Mode için sağ üstteki butonu kullanın!', 'color: #4ecdc4; font-size: 12px;');