export function createHeader(): HTMLElement {
  const header = document.createElement('header');
  header.className = 'header-pill-wrapper';

  const syncActiveNavByPath = () => {
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    document.querySelectorAll('.pill-nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === path || (path.startsWith('/articles/') && href === '/articles') || (path.startsWith('/project/') && href === '/projects')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };
  window.addEventListener('popstate', () => setTimeout(syncActiveNavByPath, 20));
  window.addEventListener('load', () => setTimeout(syncActiveNavByPath, 20));
  document.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) {
      setTimeout(syncActiveNavByPath, 30);
    }
  });

  // Scroll detection
  window.addEventListener('scroll', () => {
    if (window.scrollY > 25) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Spy Scroll Logic
    const sections = ['home', 'builder-legacy', 'projects', 'project-comparison', 'specifications', 'location-hub', 'amenities', 'emi-calculator', 'faq', 'contact'];
    let currentSection = '';

    sections.forEach(sectionId => {
      const section = document.getElementById(sectionId);
      if (section) {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 160)) {
          currentSection = sectionId;
        }
      }
    });

    document.querySelectorAll('.pill-nav-link').forEach(link => {
      link.classList.remove('active');
      const target = link.getAttribute('data-target');
      if (target === currentSection || (currentSection === 'builder-legacy' && target === 'home')) {
        link.classList.add('active');
      }
    });
  });

  header.innerHTML = `
    <div class="pill-navbar">
      <!-- Logo Section -->
      <a href="/" class="pill-logo-link nav-link-internal" data-target="home">
        <img src="/harico_logo.png" alt="Harico Estates" class="pill-logo-img">
      </a>
      
      <!-- Desktop Navigation Menu Inside Pill -->
      <nav class="pill-nav-menu">
        <ul class="pill-nav-list">
          <li><a href="/" class="pill-nav-link nav-link-internal active" data-target="home">Home</a></li>
          <li><a href="/projects" class="pill-nav-link nav-link-internal" data-target="projects">Projects</a></li>
          <li><a href="/project-comparison" class="pill-nav-link nav-link-internal" data-target="project-comparison">Compare</a></li>
          <li><a href="/specifications" class="pill-nav-link nav-link-internal" data-target="specifications">Specs</a></li>
          <li><a href="/location-hub" class="pill-nav-link nav-link-internal" data-target="location-hub">Location</a></li>
          <li><a href="/amenities" class="pill-nav-link nav-link-internal" data-target="amenities">Amenities</a></li>
          <li><a href="/articles" class="pill-nav-link nav-link-internal" data-target="articles">Articles</a></li>
          <li><a href="/emi-calculator" class="pill-nav-link nav-link-internal" data-target="emi-calculator">EMI Calc</a></li>
          <li><a href="/faq" class="pill-nav-link nav-link-internal" data-target="faq">FAQs</a></li>
          <li><a href="/contact" class="pill-nav-link nav-link-internal" data-target="contact">Contact</a></li>
        </ul>
      </nav>

      <!-- Action Button inside Pill -->
      <div class="pill-actions">
        <a href="https://wa.me/917744009295?text=Hi,%20I%20have%20an%20enquiry%20regarding%20Harico%20Estates%20projects." target="_blank" class="btn-pill-whatsapp">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.56 20.15 9.11 19.75 7.84 19L7.54 18.82L4.42 19.64L5.25 16.6L5.05 16.29C4.22 14.97 3.79 13.45 3.79 11.91C3.79 7.37 7.49 3.67 12.05 3.67C14.25 3.67 16.33 4.53 17.88 6.09C19.44 7.65 20.3 9.72 20.3 11.92C20.3 16.46 16.59 20.15 12.05 20.15ZM16.57 13.98C16.32 13.86 15.11 13.26 14.88 13.18C14.66 13.1 14.49 13.06 14.33 13.3C14.16 13.55 13.69 14.11 13.55 14.27C13.4 14.44 13.26 14.46 13.01 14.33C12.76 14.21 11.96 13.94 11.02 13.1C10.28 12.44 9.79 11.63 9.64 11.38C9.5 11.14 9.63 11 9.75 10.88C9.86 10.77 10 10.59 10.12 10.45C10.25 10.3 10.29 10.2 10.37 10.03C10.45 9.87 10.41 9.72 10.35 9.6C10.29 9.48 9.8 8.26 9.59 7.77C9.39 7.29 9.19 7.36 9.04 7.35C8.89 7.34 8.73 7.34 8.56 7.34C8.4 7.34 8.13 7.4 7.91 7.65C7.68 7.9 7.05 8.49 7.05 9.71C7.05 10.93 7.93 12.11 8.06 12.27C8.18 12.44 9.81 14.94 12.29 16.01C12.88 16.27 13.34 16.42 13.7 16.54C14.29 16.73 14.83 16.7 15.26 16.64C15.74 16.57 16.72 16.04 16.93 15.46C17.13 14.88 17.13 14.39 17.07 14.28C17.01 14.18 16.82 14.11 16.57 13.98Z"/>
          </svg>
          <span class="btn-text">Enquire</span>
        </a>

        <!-- Mobile Toggle Button -->
        <button class="pill-mobile-toggle" aria-label="Toggle Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>

    <!-- Drawer Backdrop -->
    <div class="drawer-backdrop"></div>

    <!-- Mobile Drawer Overlay -->
    <div class="pill-mobile-drawer">
      <div class="mobile-drawer-header flex justify-between items-center pb-md border-bottom">
        <img src="/harico_logo.png" alt="Harico Estates" style="height: 36px;">
        <button class="drawer-close-btn">&times;</button>
      </div>
      <ul class="mobile-drawer-list mt-md">
        <li><a href="/" class="mobile-drawer-link" data-target="home">Home</a></li>
        <li><a href="/projects" class="mobile-drawer-link" data-target="projects">Featured Projects</a></li>
        <li><a href="/project-comparison" class="mobile-drawer-link" data-target="project-comparison">Compare Landmarks</a></li>
        <li><a href="/specifications" class="mobile-drawer-link" data-target="specifications">Construction Specs</a></li>
        <li><a href="/location-hub" class="mobile-drawer-link" data-target="location-hub">Location Matrix</a></li>
        <li><a href="/amenities" class="mobile-drawer-link" data-target="amenities">Lifestyle Amenities</a></li>
        <li><a href="/articles" class="mobile-drawer-link" data-target="articles">Articles &amp; Guides</a></li>
        <li><a href="/emi-calculator" class="mobile-drawer-link" data-target="emi-calculator">EMI Calculator</a></li>
        <li><a href="/faq" class="mobile-drawer-link" data-target="faq">MahaRERA FAQs</a></li>
        <li><a href="/contact" class="mobile-drawer-link" data-target="contact">Contact &amp; Site Visit</a></li>
      </ul>
      <div class="mt-lg">
        <a href="tel:+917744009295" class="btn btn-primary" style="width:100%; display:flex; justify-content:center;">
          <i class="fa-solid fa-phone mr-2"></i> Call +91 7744009295
        </a>
        <a href="https://wa.me/917744009295?text=Hi, I have an enquiry regarding Harico Estates." target="_blank" class="btn" style="width:100%; display:flex; justify-content:center; margin-top:10px; background:#25D366; color:#fff; text-decoration:none;">
          <i class="fa-brands fa-whatsapp mr-2"></i> WhatsApp Us
        </a>
      </div>
    </div>
  `;

  // Attach Styles
  const style = document.createElement('style');
  style.textContent = `
    .header-pill-wrapper {
      position: fixed;
      top: 14px;
      left: 0;
      right: 0;
      width: 100%;
      z-index: 1000;
      display: flex;
      justify-content: center;
      padding: 0 16px;
      pointer-events: none;
      transition: top 0.3s ease;
    }

    .pill-navbar {
      pointer-events: auto;
      width: 100%;
      max-width: 1260px;
      background: rgba(10, 25, 47, 0.82);
      backdrop-filter: var(--liquid-glass-blur);
      -webkit-backdrop-filter: var(--liquid-glass-blur);
      border-radius: 9999px;
      border: 1px solid rgba(212, 175, 55, 0.45);
      box-shadow: 
        inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.25),
        inset 0 -1px 1px 0 rgba(0, 0, 0, 0.25),
        0 14px 40px rgba(0, 0, 0, 0.4);
      padding: 6px 16px 6px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
    }

    .pill-navbar::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      background: radial-gradient(
        400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
        rgba(255, 255, 255, 0.2),
        rgba(212, 175, 55, 0.08) 40%,
        transparent 70%
      );
      opacity: 0.6;
      transition: opacity 0.3s ease;
    }

    .header-pill-wrapper.scrolled .pill-navbar {
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: var(--liquid-glass-blur);
      -webkit-backdrop-filter: var(--liquid-glass-blur);
      border: 1px solid rgba(212, 175, 55, 0.35);
      box-shadow: 
        inset 0 1.5px 1.5px 0 rgba(255, 255, 255, 0.85),
        0 14px 35px rgba(10, 25, 47, 0.12);
    }

    /* Logo inside Pill */
    .pill-logo-link {
      display: flex;
      align-items: center;
      text-decoration: none;
      margin-right: 12px;
      flex-shrink: 0;
    }

    .pill-logo-img {
      height: 38px;
      width: auto;
      object-fit: contain;
      filter: brightness(0) invert(1);
      transition: filter 0.3s ease;
    }

    .header-pill-wrapper.scrolled .pill-logo-img {
      filter: none;
    }

    /* Nav Links inside Pill */
    .pill-nav-menu {
      flex: 1;
      display: flex;
      justify-content: center;
      overflow: hidden;
    }

    .pill-nav-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      align-items: center;
      gap: 3px;
    }

    .pill-nav-link {
      color: rgba(255, 255, 255, 0.9);
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      text-decoration: none;
      padding: 6px 13px;
      border-radius: 9999px;
      transition: all 0.2s ease;
      font-family: var(--font-heading);
      white-space: nowrap;
    }

    .header-pill-wrapper.scrolled .pill-nav-link {
      color: var(--color-navy);
    }

    .pill-nav-link:hover {
      color: var(--color-gold);
      background: rgba(212, 175, 55, 0.15);
    }

    .pill-nav-link.active {
      color: #FFFFFF !important;
      background: linear-gradient(135deg, #D4AF37 0%, #AA8010 100%) !important;
      box-shadow: 0 2px 10px rgba(212, 175, 55, 0.4);
    }

    /* Action Buttons inside Pill */
    .pill-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-left: 8px;
      flex-shrink: 0;
    }

    .btn-pill-whatsapp {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #25D366;
      color: #FFFFFF;
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 7px 16px;
      border-radius: 9999px;
      text-decoration: none;
      box-shadow: 0 4px 12px rgba(37, 211, 102, 0.35);
      transition: transform 0.2s ease, background-color 0.2s ease;
    }

    .btn-pill-whatsapp:hover {
      background: #20BA56;
      transform: scale(1.04);
      color: #FFFFFF;
    }

    /* Mobile Toggle Button */
    .pill-mobile-toggle {
      display: none;
      flex-direction: column;
      justify-content: space-between;
      width: 22px;
      height: 16px;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0;
    }

    .pill-mobile-toggle span {
      display: block;
      width: 100%;
      height: 2px;
      background-color: #FFFFFF;
      border-radius: 2px;
      transition: background-color 0.3s ease;
    }

    .header-pill-wrapper.scrolled .pill-mobile-toggle span {
      background-color: var(--color-navy);
    }

    /* Mobile Drawer */
    .pill-mobile-drawer {
      position: fixed;
      top: 0;
      right: -100%;
      width: 100%;
      max-width: 320px;
      height: 100vh;
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: var(--liquid-glass-blur-heavy);
      -webkit-backdrop-filter: var(--liquid-glass-blur-heavy);
      border-left: 1px solid rgba(212, 175, 55, 0.35);
      box-shadow: 
        inset 1.5px 0 1px 0 rgba(255, 255, 255, 0.8),
        -10px 0 40px rgba(0, 0, 0, 0.25);
      padding: 30px 25px;
      display: flex;
      flex-direction: column;
      transition: right 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 1100;
      pointer-events: auto;
      overflow-y: auto;
    }

    .pill-mobile-drawer.open {
      right: 0;
    }

    .drawer-close-btn {
      font-size: 2rem;
      background: transparent;
      border: none;
      cursor: pointer;
      color: var(--color-navy);
      line-height: 1;
    }

    .mobile-drawer-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
    }

    .mobile-drawer-link {
      font-size: 1.05rem;
      color: var(--color-navy);
      font-weight: 600;
      text-decoration: none;
      display: block;
      transition: color 0.2s ease, transform 0.2s ease;
      font-family: var(--font-heading);
    }

    .mobile-drawer-link:hover {
      color: var(--color-gold);
      transform: translateX(4px);
    }

    /* Drawer Backdrop */
    .drawer-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 1090;
      transition: opacity 0.3s ease;
    }

    .drawer-backdrop.show {
      display: block;
    }

    @media (max-width: 1180px) {
      .pill-nav-menu {
        display: none;
      }
      .pill-mobile-toggle {
        display: flex;
      }
      .pill-navbar {
        padding: 6px 14px;
      }
      .btn-pill-whatsapp .btn-text {
        display: none;
      }
      .btn-pill-whatsapp {
        padding: 8px;
        border-radius: 50%;
        width: 32px;
        height: 32px;
        justify-content: center;
      }
    }

    @media (max-width: 480px) {
      .header-pill-wrapper {
        padding: 0 10px;
        top: 10px;
      }
      .pill-navbar {
        padding: 5px 10px;
        border-radius: 16px;
      }
      .pill-logo-img {
        height: 28px !important;
      }
    }
  `;
  header.appendChild(style);

  // Bind Drawer Interactions
  setTimeout(() => {
    const toggleBtn = header.querySelector('.pill-mobile-toggle');
    const closeBtn = header.querySelector('.drawer-close-btn');
    const drawer = header.querySelector('.pill-mobile-drawer');
    const backdrop = header.querySelector('.drawer-backdrop');

    const openDrawer = () => {
      drawer?.classList.add('open');
      backdrop?.classList.add('show');
      document.body.classList.add('menu-open');
    };

    const closeDrawer = () => {
      drawer?.classList.remove('open');
      backdrop?.classList.remove('show');
      document.body.classList.remove('menu-open');
    };

    toggleBtn?.addEventListener('click', openDrawer);
    closeBtn?.addEventListener('click', closeDrawer);
    backdrop?.addEventListener('click', closeDrawer);

    header.querySelectorAll('.mobile-drawer-link').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }, 0);

  return header;
}
