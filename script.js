// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Smooth Scrolling
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        navMenu.classList.remove('active');
    }
}

// Active Navigation Link
const navLinks = document.querySelectorAll('.nav-link');
const sections = ['home', 'tentang', 'jurusan', 'guru', 'galeri'];

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + 100;

    sections.forEach(sectionId => {
        const element = document.getElementById(sectionId);
        if (element) {
            const offsetTop = element.offsetTop;
            const offsetHeight = element.offsetHeight;

            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        }
    });
});

// Teachers Data
const teachers = [
    {
        name: 'Dr. Ahmad Hidayat, S.Pd., M.Pd',
        position: 'Kepala Sekolah',
        specialization: 'Manajemen Pendidikan',
        email: 'kepala@smkn5bekasi.sch.id',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
        achievements: ['Penghargaan Kepala Sekolah Berprestasi', 'Sertifikasi ISO 9001']
    },
    {
        name: 'Siti Nurhaliza, S.Pd., M.Sc',
        position: 'Guru Kimia Analisis',
        specialization: 'Analisis Instrumen',
        email: 'siti.n@smkn5bekasi.sch.id',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
        achievements: ['Guru Berprestasi Tingkat Provinsi', 'Instruktur Nasional']
    },
    {
        name: 'Budi Santoso, S.Kom., M.T',
        position: 'Guru RPL/PPLG',
        specialization: 'Software Engineering',
        email: 'budi.s@smkn5bekasi.sch.id',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
        achievements: ['Certified Scrum Master', 'Google Developer Expert']
    },
    {
        name: 'Rina Marlina, S.E., M.M',
        position: 'Guru Perbankan',
        specialization: 'Keuangan & Perbankan',
        email: 'rina.m@smkn5bekasi.sch.id',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
        achievements: ['Praktisi Perbankan', 'Certified Financial Planner']
    },
    {
        name: 'Eko Prasetyo, S.T., M.T',
        position: 'Guru Elektronika',
        specialization: 'Otomasi Industri',
        email: 'eko.p@smkn5bekasi.sch.id',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
        achievements: ['Sertifikasi PLC Siemens', 'Instruktur Robotika']
    },
    {
        name: 'Maya Sari, S.Pd., M.Pd',
        position: 'Guru Bahasa Inggris',
        specialization: 'English for Specific Purposes',
        email: 'maya.s@smkn5bekasi.sch.id',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
        achievements: ['TOEFL ITP Certified', 'Cambridge English Examiner']
    }
];

// Render Teachers
function renderTeachers() {
    const teachersGrid = document.getElementById('teachersGrid');
    
    teachers.forEach((teacher, index) => {
        const card = document.createElement('div');
        card.className = 'teacher-card';
        card.style.animation = `fadeUp 0.7s ease-out ${index * 100}ms forwards`;
        card.style.opacity = '0';
        
        card.innerHTML = `
            <div class="teacher-image-wrapper">
                <img src="${teacher.image}" alt="${teacher.name}" class="teacher-image">
                <div class="teacher-image-overlay"></div>
                <div class="teacher-position">
                    <span class="position-badge">${teacher.position}</span>
                </div>
            </div>
            <div class="teacher-info">
                <h3 class="teacher-name">${teacher.name}</h3>
                <p class="teacher-specialization">Spesialisasi: ${teacher.specialization}</p>
                <a href="mailto:${teacher.email}" class="teacher-email">
                    <svg class="email-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    ${teacher.email}
                </a>
                <div class="teacher-achievements">
                    <div class="achievements-header">
                        <svg class="award-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="8" r="7"></circle>
                            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                        </svg>
                        <div class="achievements-list">
                            ${teacher.achievements.map(achievement => `<div>• ${achievement}</div>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        teachersGrid.appendChild(card);
    });
}

// Gallery Data
const galleryItems = [
    {
        title: 'Kegiatan Pembelajaran',
        description: 'Proses belajar mengajar yang interaktif dan menyenangkan',
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800',
        category: 'Akademik'
    },
    {
        title: 'Praktik Laboratorium',
        description: 'Siswa melakukan praktikum di laboratorium yang modern',
        image: 'https://images.unsplash.com/photo-1602052577122-f73b9710adba?w=800',
        category: 'Praktik'
    },
    {
        title: 'Pembelajaran Coding',
        description: 'Siswa belajar pemrograman dengan peralatan terkini',
        image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800',
        category: 'Teknologi'
    },
    {
        title: 'Kegiatan Ekstrakurikuler',
        description: 'Berbagai kegiatan untuk mengembangkan minat dan bakat',
        image: 'https://images.unsplash.com/photo-1549057736-889b732754a2?w=800',
        category: 'Ekstrakurikuler'
    },
    {
        title: 'Belajar Kelompok',
        description: 'Diskusi dan kolaborasi antar siswa',
        image: 'https://images.unsplash.com/photo-1663162551013-8bb8ab151e11?w=800',
        category: 'Kolaborasi'
    },
    {
        title: 'Kegiatan Olahraga',
        description: 'Pembinaan fisik dan karakter melalui olahraga',
        image: 'https://images.unsplash.com/photo-1513635625218-6956bc843133?w=800',
        category: 'Olahraga'
    }
];

// Render Slideshow
function renderSlideshow() {
    const slideshow = document.getElementById('slideshow');
    const indicators = document.getElementById('indicators');
    
    galleryItems.forEach((item, index) => {
        const slide = document.createElement('div');
        slide.className = 'slideshow-slide';
        slide.style.animationDelay = `${index * 5}s`;
        
        slide.innerHTML = `
            <div class="slide-content">
                <img src="${item.image}" alt="${item.title}" class="slide-image">
                <div class="slide-overlay"></div>
                <div class="slide-info">
                    <span class="slide-category">${item.category}</span>
                    <h3 class="slide-title">${item.title}</h3>
                    <p class="slide-description">${item.description}</p>
                </div>
            </div>
        `;
        
        slideshow.appendChild(slide);
        
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        indicator.style.animationDelay = `${index * 5}s`;
        indicators.appendChild(indicator);
    });
}

// Render Gallery Grid
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    galleryItems.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        galleryItem.innerHTML = `
            <div class="gallery-image-wrapper">
                <img src="${item.image}" alt="${item.title}" class="gallery-image">
                <div class="gallery-overlay"></div>
                <div class="gallery-info">
                    <span class="gallery-category">${item.category}</span>
                    <h4 class="gallery-title">${item.title}</h4>
                </div>
            </div>
        `;
        
        galleryGrid.appendChild(galleryItem);
    });
}

// Add fadeUp animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeUp {
        from {
            opacity: 0;
            transform: translateY(40px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderTeachers();
    renderSlideshow();
    renderGallery();
    
    // Add click handlers to nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            scrollToSection(sectionId);
        });
    });
});
