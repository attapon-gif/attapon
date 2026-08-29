/**
 * Portfolio JavaScript - นายอรรถพล ฉาไธสง (Attaphol Chathaisong)
 * Interactive features, animations, theme switching, and form handling
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle (Dark / Light Mode)
  initTheme();

  // 2. Mobile Menu Toggle
  initMobileMenu();

  // 3. Typing Effect in Hero Section
  initTypingEffect();

  // 4. Navbar Scroll Effect & Active Section Highlighting
  initScrollEffects();

  // 5. Project Filter & Modal Preview
  initProjectFeatures();

  // 6. Contact Form Validation & Submission Simulation
  initContactForm();

  // 7. Copy to Clipboard Functionality
  initClipboardFeatures();

  // 8. Footer Current Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

/* ==========================================================================
   1. Theme Management (Dark / Light Mode)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  // Check saved preference or default to dark
  const savedTheme = localStorage.getItem('site-theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      htmlRoot.setAttribute('data-theme', newTheme);
      localStorage.setItem('site-theme', newTheme);
      
      showToast(`เปลี่ยนเป็นโหมด ${newTheme === 'dark' ? 'มืด (Dark)' : 'สว่าง (Light)'} เรียบร้อย`, 'info');
    });
  }
}

/* ==========================================================================
   2. Mobile Navigation Menu
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    toggleBtn.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Close menu when clicking any nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target) && navMenu.classList.contains('open')) {
      toggleBtn.classList.remove('active');
      navMenu.classList.remove('open');
    }
  });
}

/* ==========================================================================
   3. Typing Effect in Hero
   ========================================================================== */
function initTypingEffect() {
  const textElement = document.getElementById('typing-text');
  if (!textElement) return;

  const words = [
    'Full Stack Developer',
    'Software Engineer',
    'นักพัฒนาเว็บและระบบดิจิทัล',
    'Tech & Innovation Enthusiast',
    'Creative Problem Solver'
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 100;
  const deleteSpeed = 50;
  const pauseTime = 1800;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      textElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      textElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
}

/* ==========================================================================
   4. Scroll Effects (Navbar Shadow, Active Section, Scroll-To-Top)
   ========================================================================== */
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Navbar Scrolled style
    if (navbar) {
      if (scrollPos > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Scroll to top button visibility
    if (scrollTopBtn) {
      if (scrollPos > 400) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    }

    // Highlight active nav item
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Scroll to Top click event
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/* ==========================================================================
   5. Projects Data, Filtering & Modal
   ========================================================================== */
const projectData = {
  '1': {
    title: 'E-Commerce Modern Platform',
    category: 'Web Application',
    desc: 'ระบบร้านค้าออนไลน์เต็มรูปแบบที่ออกแบบเพื่อรองรับธุรกิจยุคใหม่ มีระบบตะกร้าสินค้า ระบบคำนวณราคารวมและค่าจัดส่งอัตโนมัติ การชำระเงินผ่านการสแกน QR Code (PromptPay) พร้อมระบบสมาชิกและแผงควบคุมแอดมินสำหรับจัดการสต็อกสินค้าและยอดขายแบบเรียลไทม์',
    techStack: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'MongoDB', 'JWT Authentication'],
    features: [
      'ระบบค้นหาและกรองสินค้าแบบเรียลไทม์',
      'ระบบตะกร้าสินค้าและคำนวณราคาอัตโนมัติ',
      'ระบบชำระเงินรองรับ QR PromptPay',
      'แดชบอร์ดหลังบ้านดูสถิติและจัดการคำสั่งซื้อ'
    ]
  },
  '2': {
    title: 'Enterprise Analytics Dashboard',
    category: 'System & Analytics',
    desc: 'แดชบอร์ดระบบแสดงผลข้อมูลสถิติและการวิเคราะห์เชิงลึกสำหรับองค์กร ช่วยให้ผู้บริหารสามารถดูภาพรวมผลการดำเนินงาน ยอดขาย และพฤติกรรมลูกค้าได้อย่างชัดเจน มีกราฟแบบโต้ตอบ (Interactive Charts) และฟังก์ชันส่งออกรายงานเป็น PDF/Excel',
    techStack: ['Vue.js', 'Chart.js', 'Express', 'PostgreSQL', 'Docker', 'Redis'],
    features: [
      'กราฟข้อมูลแบบเรียลไทม์ (Real-time charts)',
      'การจัดการสิทธิ์ผู้ใช้งานตามระดับ (Role-Based Access Control)',
      'ระบบ Export ข้อมูลรายงานอัตโนมัติ',
      'การประมวลผลข้อมูลขนาดใหญ่ได้อย่างรวดเร็ว'
    ]
  },
  '3': {
    title: 'Task & Project Management Suite',
    category: 'Web Application',
    desc: 'ระบบบริหารจัดการงานและโครงการสำหรับทีม ออกแบบตามแนวคิด Agile & Kanban Board สมาชิกในทีมสามารถสร้างการ์ดงาน ลากย้ายสถานะ (Drag & Drop) มอบหมายงาน และตั้งเวลาแจ้งเตือนผ่าน LINE Notify ได้อย่างสะดวก',
    techStack: ['JavaScript (ES6+)', 'Firebase Realtime DB', 'REST API', 'CSS Grid', 'LINE Notify API'],
    features: [
      'บอร์ดงานแบบ Drag & Drop Kanban',
      'ระบบแจ้งเตือนอัตโนมัติผ่าน LINE',
      'การกำหนดความสำคัญและ Deadline ของงาน',
      'การสนทนาและแนบไฟล์ภายในงาน'
    ]
  },
  '4': {
    title: 'Smart Home IoT Mobile App UI',
    category: 'UI/UX Design',
    desc: 'การออกแบบ User Interface และ User Experience สำหรับแอปพลิเคชันควบคุมอุปกรณ์บ้านอัจฉริยะ (Smart Home IoT) เน้นความเรียบง่าย สบายตา ความสะดวกในการสั่งงานอุปกรณ์ต่างๆ เช่น ไฟ เครื่องปรับอากาศ กล้องวงจรปิด และเซนเซอร์วัดอุณหภูมิ',
    techStack: ['Figma', 'Design System', 'UI/UX Prototyping', 'User Research'],
    features: [
      'ออกแบบ Design System และ Component Library ครบชุด',
      'รองรับ Dark Mode & Light Mode UI',
      'Interactive Prototype ทดสอบการใช้งานจริง',
      'Accessibility Standard สำหรับผู้ใช้ทุกกลุ่ม'
    ]
  }
};

function initProjectFeatures() {
  // Project Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'toast-slide-up 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Project Modal
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-content-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const detailBtns = document.querySelectorAll('.btn-project-detail');

  detailBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project-id');
      const project = projectData[projectId];

      if (project && modalBody && modal) {
        modalBody.innerHTML = `
          <div class="project-category-tag">${project.category}</div>
          <h2 style="font-size: 1.6rem; font-weight: 700; margin-bottom: 0.75rem; color: var(--text-main);">${project.title}</h2>
          <p style="color: var(--text-muted); line-height: 1.7; margin-bottom: 1.5rem;">${project.desc}</p>
          
          <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; color: var(--text-main);">ฟีเจอร์เด่น (Key Features):</h4>
          <ul style="margin-left: 1.25rem; margin-bottom: 1.5rem; color: var(--text-muted); list-style: disc;">
            ${project.features.map(f => `<li style="margin-bottom: 0.35rem;">${f}</li>`).join('')}
          </ul>

          <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; color: var(--text-main);">เทคโนโลยีที่ใช้ (Tech Stack):</h4>
          <div class="modal-tech-list">
            ${project.techStack.map(t => `<span class="skill-pill" style="font-size: 0.8rem;">${t}</span>`).join('')}
          </div>

          <div style="margin-top: 2rem; display: flex; gap: 1rem;">
            <button class="btn btn-primary" onclick="showToast('กำลังเตรียมข้อมูล Live Demo', 'info')">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> เยี่ยมชมผลงาน
            </button>
            <button class="btn btn-secondary" onclick="document.getElementById('project-modal').classList.remove('open')">
              ปิดหน้าต่าง
            </button>
          </div>
        `;

        modal.classList.add('open');
      }
    });
  });

  if (modalCloseBtn && modal) {
    modalCloseBtn.addEventListener('click', () => {
      modal.classList.remove('open');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  }
}

/* ==========================================================================
   6. Contact Form Validation & Handling
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset error messages
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

    // Name Validation
    if (!nameInput.value.trim()) {
      showError('name-error', 'กรุณากรอกชื่อของคุณ');
      isValid = false;
    }

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      showError('email-error', 'กรุณากรอกอีเมลสำหรับติดต่อกลับ');
      isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
      showError('email-error', 'รูปแบบอีเมลไม่ถูกต้อง');
      isValid = false;
    }

    // Message Validation
    if (!messageInput.value.trim()) {
      showError('message-error', 'กรุณากรอกข้อความรายละเอียด');
      isValid = false;
    } else if (messageInput.value.trim().length < 5) {
      showError('message-error', 'ข้อความต้องมีความยาวอย่างน้อย 5 ตัวอักษร');
      isValid = false;
    }

    if (isValid) {
      // Simulate submission loading
      const btnText = submitBtn.querySelector('.btn-text');
      const btnLoading = submitBtn.querySelector('.btn-loading');

      btnText.classList.add('d-none');
      btnLoading.classList.remove('d-none');
      submitBtn.disabled = true;

      setTimeout(() => {
        btnText.classList.remove('d-none');
        btnLoading.classList.add('d-none');
        submitBtn.disabled = false;

        showToast('ขอบคุณครับ! ข้อความของคุณถูกส่งเรียบร้อยแล้ว ผมจะติดต่อกลับโดยเร็วที่สุด', 'success');
        form.reset();
      }, 1200);
    }
  });

  function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    if (errorEl) {
      errorEl.textContent = message;
    }
  }
}

/* ==========================================================================
   7. Clipboard Copy Helper
   ========================================================================== */
function initClipboardFeatures() {
  const copyButtons = document.querySelectorAll('.btn-copy-info, .email-copy-trigger');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy') || 'attaphol.ch@email.com';
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`คัดลอก "${textToCopy}" ไปยังคลิปบอร์ดแล้ว`, 'success');
      }).catch(() => {
        showToast('ไม่สามารถคัดลอกได้ กรุณาคัดลอกด้วยตนเอง', 'info');
      });
    });
  });
}

/* ==========================================================================
   8. Global Toast Notification System
   ========================================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const icon = type === 'success' 
    ? '<i class="fa-solid fa-circle-check"></i>' 
    : '<i class="fa-solid fa-circle-info"></i>';

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// Expose toast globally for inline event handlers
window.toast = showToast;
