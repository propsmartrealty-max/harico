export function createFooter(): HTMLElement {
  const footer = document.createElement('footer');
  footer.className = 'footer-section';

  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col brand-col">
          <div class="footer-logo-wrapper">
             <img src="/harico_logo.png" alt="Harico Estates" class="footer-logo-img">
          </div>
          <p class="footer-desc">
            Redefining ultra-luxury real estate across Punawale & Kiwale. A proud venture backed by the 39-year legacy of Sentosa Developers.
          </p>
          <div class="social-links">
             <a href="https://facebook.com/haricoestates" target="_blank" aria-label="Facebook">
                <i class="fa-brands fa-facebook-f"></i>
             </a>
             <a href="https://instagram.com/haricoestates" target="_blank" aria-label="Instagram">
                <i class="fa-brands fa-instagram"></i>
             </a>
             <a href="https://wa.me/917744009295" target="_blank" aria-label="WhatsApp">
                <i class="fa-brands fa-whatsapp"></i>
             </a>
          </div>
        </div>
        
        <div class="footer-col">
          <h4 class="footer-heading">Navigate</h4>
          <ul class="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/projects">Featured Projects</a></li>
            <li><a href="/project-comparison">Compare Landmarks</a></li>
            <li><a href="/specifications">Construction Specs</a></li>
            <li><a href="/location-hub">Location Matrix</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4 class="footer-heading">Buyer Tools</h4>
          <ul class="footer-links">
            <li><a href="/articles">Articles & Knowledge Hub</a></li>
            <li><a href="/emi-calculator">EMI Calculator</a></li>
            <li><a href="/amenities">Curated Amenities</a></li>
            <li><a href="/faq">FAQ Knowledge Base</a></li>
            <li><a href="/contact">VIP Site Visit</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms of Use</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4 class="footer-heading">Flagship Projects</h4>
          <ul class="footer-links">
            <li><a href="/project/harico-diwaam-kiwale">Harico Diwaam (Kiwale)</a></li>
            <li><a href="/project/harico-edge-punawale">Harico Edge (Punawale)</a></li>
            <li><a href="/project/harico-pride-punawale">Harico Pride (Punawale)</a></li>
            <li><a href="/articles/harico-diwaam-kiwale-buyer-guide">Diwaam Buyer Guide 2026</a></li>
            <li><a href="/articles/harico-diwaam-amenities-deep-dive">Diwaam Amenities Guide</a></li>
            <li><a href="/articles/harico-diwaam-investment-analysis-2026">Diwaam Investment ROI</a></li>
            <li><a href="/articles/harico-diwaam-vs-other-kiwale-projects">Diwaam vs Kiwale Projects</a></li>
            <li><a href="/articles/punawale-vs-kiwale-comparison">Punawale vs Kiwale</a></li>
          </ul>
        </div>

        <div class="footer-col contact-col">
          <h4 class="footer-heading">Contact Us</h4>
          <ul class="footer-contact">
            <li>
                <span class="icon">📍</span>
                <a href="https://www.google.com/maps/place/Harico+Estates/@18.6548239,73.7256178,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2bb9618b8c49d:0x78a3bb7fcdbe5a56!8m2!3d18.6548239!4d73.7256178!16s%2Fg%2F11ynbs8sgg" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;" class="hover-gold" title="Open Harico Estates on Google Maps">
                  <span>Punawale & Kiwale, Pune, Maharashtra 411033</span>
                </a>
            </li>
            <li>
                <span class="icon">📞</span>
                <a href="tel:+917744009295">+91 7744009295</a>
            </li>
            <li>
                <span class="icon">💬</span>
                <a href="https://wa.me/917744009295" target="_blank">WhatsApp Direct Assistance</a>
            </li>
            <li>
                <span class="icon">✉️</span>
                <a href="mailto:contact@haricoestates.in">contact@haricoestates.in</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 Harico Estates & Sentosa Developers. All rights reserved.</p>
        <div class="legal-links">
           <a href="/privacy">Privacy Policy</a>
           <a href="/terms">Terms of Use</a>
           <a href="/faq">MahaRERA FAQs</a>
        </div>
      </div>

      <!-- MahaRERA Legal Disclaimer & QR Codes -->
      <div class="footer-rera" style="text-align: center; margin-top: 30px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 25px;">
         <div style="display: flex; justify-content: center; gap: 25px; margin-bottom: 15px; flex-wrap: wrap;">
             <div style="text-align: center;">
                 <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://maharerait.mahaonline.gov.in/?rera=P52100031773" alt="Harico Edge QR" title="Harico Edge QR" style="width: 55px; height: 55px; border: 2px solid var(--color-gold); border-radius: 6px; background: white; padding: 3px;">
                 <div style="font-size: 0.65rem; color: var(--color-gold); margin-top: 4px; font-weight: bold;">Harico Edge</div>
                 <div style="font-size: 0.6rem; color: #CBD5E1;">P52100031773</div>
             </div>
             <div style="text-align: center;">
                 <img src="/assets/harico-divaam-rera-qr.png" alt="Harico Diwaam QR" title="Harico Diwaam QR" style="width: 55px; height: 55px; border: 2px solid var(--color-gold); border-radius: 6px; background: white; padding: 3px;">
                 <div style="font-size: 0.65rem; color: var(--color-gold); margin-top: 4px; font-weight: bold;">Harico Diwaam</div>
                 <div style="font-size: 0.6rem; color: #CBD5E1;">PR1260002502389</div>
             </div>
             <div style="text-align: center;">
                 <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://maharerait.mahaonline.gov.in/?rera=P52100018471" alt="Harico Pride QR" title="Harico Pride QR" style="width: 55px; height: 55px; border: 2px solid var(--color-gold); border-radius: 6px; background: white; padding: 3px;">
                 <div style="font-size: 0.65rem; color: var(--color-gold); margin-top: 4px; font-weight: bold;">Harico Pride</div>
                 <div style="font-size: 0.6rem; color: #CBD5E1;">P52100018471</div>
             </div>
         </div>
         <p style="font-size: 0.75rem; color: rgba(255,255,255,0.7); max-width: 950px; margin: 0 auto; line-height: 1.6;">
            <strong>MahaRERA Registered Projects:</strong> Harico Edge (P52100031773) | Harico Diwaam (PR1260002502389) | Harico Pride (P52100018471). 
            Comprehensive project details, approved building layouts, and legal title certificates are available on the official MahaRERA portal (<a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noopener noreferrer" style="color:var(--color-gold); text-decoration: underline;">maharera.mahaonline.gov.in</a>). 
            Harico Estates is a flagship real estate venture by Sentosa Developers.
         </p>
      </div>

      <!-- Popular Searches (Ultra-Advanced SEO & SGE Entity Mesh) -->
      <div class="popular-searches">
        <h5 class="seo-heading">Strategic Real Estate Entity Network • Punawale — Kiwale — Tathawade</h5>
        
        <p class="seo-text mt-xs">
            <strong>🔥 Punawale Real Estate Market:</strong> <a href="/location/punawale" class="seo-link">Punawale Real Estate</a> | <a href="/flats/2-bhk-flats-in-punawale" class="seo-link">2 BHK Flats in Punawale</a> | <a href="/flats/3-bhk-flats-in-punawale" class="seo-link">3 BHK Flats in Punawale</a> | <a href="/project/harico-edge-punawale" class="seo-link">Harico Edge Punawale</a> | <a href="/project/harico-pride-punawale" class="seo-link">Harico Pride Punawale</a> | Sentosa Edge | Sentosa Ekam | Sentosa Pride Phase 1, 2 & 3 | Flats near Bhumkar Chowk | Flats near Hinjewadi IT Park | Flats near Mumbai-Pune Expressway | Flats for sale Punawale | New Launch Punawale | Luxury Flats Punawale | 2 BHK under 75 lakh Punawale | 3 BHK under 1 crore Punawale.
        </p>

        <p class="seo-text mt-xs">
            <strong>🔥 Kiwale Real Estate Market:</strong> <a href="/location/kiwale" class="seo-link">Kiwale Real Estate</a> | <a href="/flats/2-bhk-flats-in-kiwale" class="seo-link">2 BHK Flats Kiwale</a> | <a href="/flats/3-bhk-flats-in-kiwale" class="seo-link">3 BHK Flats Kiwale</a> | <a href="/project/harico-diwaam-kiwale" class="seo-link">Harico Diwaam Kiwale</a> | Sentosa Harico Diwaam | Tallest 24-Storey Towers Kiwale | Flats opposite Sentosa Water Park | Flats near Mukai Chowk | Flats near Ravet | Flats near Dehu Road | Kiwale Property Investment | New Launch Flats Kiwale | 2 BHK under 75 lakh Kiwale | 3 BHK Luxury High-Rise Kiwale.
        </p>

        <p class="seo-text mt-xs">
            <strong>📋 Harico Diwaam Kiwale — In-Depth Guides:</strong>
            <a href="/articles/harico-diwaam-kiwale-buyer-guide" class="seo-link">Harico Diwaam Complete Buyer Guide 2026</a> |
            <a href="/articles/harico-diwaam-amenities-deep-dive" class="seo-link">Harico Diwaam 100+ Amenities Deep Dive</a> |
            <a href="/articles/harico-diwaam-investment-analysis-2026" class="seo-link">Harico Diwaam Investment & ROI Analysis 2026</a> |
            <a href="/articles/harico-diwaam-vs-other-kiwale-projects" class="seo-link">Harico Diwaam vs Other Kiwale Projects</a> |
            Harico Diwaam 2 BHK 724 sqft ₹70 Lacs* | Harico Diwaam 3 BHK 920 sqft ₹89.90 Lacs* | Harico Diwaam Mivan Construction | Harico Diwaam Sky Deck 24th Floor | Harico Diwaam Dolby Atmos Theatre | Harico Diwaam MahaRERA PR1260002502389 | Harico Diwaam Possession December 2030 | Harico Diwaam Kiwale Rental Yield 4.5% | Harico Diwaam SBI HDFC ICICI Loan | Harico Diwaam Creator Studio Podcast | हरिको दिवाम किवाळे | हॅरिको दिवाम | Sentosa Divaam Kiwale | Harico Divaam Kiwale.
        </p>

        <p class="seo-text mt-xs">
            <strong>🔥 Tathawade Real Estate Market:</strong> <a href="/location/tathawade" class="seo-link">Tathawade Real Estate</a> | 2 BHK Flats Tathawade | 3 BHK Flats Tathawade | Sentosa Serene Tathawade | Sentosa Developers Tathawade | Flats near JSPM Tathawade | Flats near Indira College | Tathawade Hinjewadi IT Corridor | Flats for sale Tathawade | Property Investment Tathawade.
        </p>

        <p class="seo-text mt-xs">
            <strong>🔥 Sentosa Developers Legacy &amp; Commercial Hubs:</strong> <a href="/developer/sentosa-developers-pune" class="seo-link">Sentosa Developers 39-Year Legacy</a> | Sentosa Elite Wakad (Commercial Spaces) | Sentosa Palm Wakad | Sentosa Elysium Wakad | Sentosa Pearl Wakad | Sentosa Era Moshi Pradhikaran | Sentosa Residency Hadapsar | Gulraj Residency Kondhwa | Satyam Complex | Shivdham Complex | Samarpam Complex | Royal Palms.
        </p>

        <p class="seo-text mt-xs">
            <span lang="mr">पुनावळे मधील नवीन २ आणि ३ बीएचके फ्लॅट्स | किवाळे सेंटोसा प्रोजेक्ट्स | तथावडे फ्लॅट विक्रीसाठी | हिंजवडी जवळ घरे | पिंपरी चिंचवड रिअल इस्टेट | हरिको इस्टेट्स पुणे | हरिको दिवाम किवाळे गुंतवणूक | किवाळे मधील सर्वात उंच टॉवर</span>
        </p>
      </div>
    </div>

  `;

  const style = document.createElement('style');
  style.textContent = `
    .footer-section {
      background-color: var(--color-navy);
      color: var(--color-white);
      padding: var(--spacing-3xl) 0 var(--spacing-lg);
      position: relative;
    }
    
    .footer-section::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, transparent, var(--color-gold), transparent);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1.2fr 1.5fr;
      gap: 30px;
      margin-bottom: var(--spacing-2xl);
    }

    .footer-logo-wrapper {
        margin-bottom: var(--spacing-md);
        display: inline-block;
        width: fit-content;
    }

    .footer-logo-img {
       height: 50px;
       width: auto;
       display: block;
       filter: brightness(0) invert(1);
       opacity: 0.95;
    }
    
    .footer-desc {
      color: var(--color-text-light);
      line-height: 1.6;
      font-size: var(--font-size-sm);
      max-width: 320px;
    }

    /* Social Links */
    .social-links {
        display: flex;
        gap: 10px;
        margin-top: 15px;
    }
    
    .social-links a {
        color: #FFFFFF;
        background: rgba(255, 255, 255, 0.08);
        transition: all 0.25s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        font-size: 0.9rem;
    }
    
    .social-links a:hover {
        color: var(--color-navy);
        background: var(--color-gold);
        border-color: var(--color-gold);
        transform: translateY(-2px);
    }

    /* Headings */
    .footer-heading {
      color: var(--color-gold);
      font-size: 0.85rem;
      font-weight: var(--font-weight-bold);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 18px;
    }

    /* Links */
    .footer-links, .footer-contact {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .footer-links a {
      color: var(--color-text-light);
      text-decoration: none;
      font-size: 0.88rem;
      transition: color var(--transition-fast), padding-left var(--transition-fast);
    }

    .footer-links a:hover {
      color: var(--color-white);
      padding-left: 5px;
    }

    /* Contact Info */
    .footer-contact li {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        color: var(--color-text-light);
        font-size: var(--font-size-sm);
        line-height: 1.4;
    }

    .footer-contact .icon {
        color: var(--color-gold);
        font-size: 1rem;
        flex-shrink: 0;
    }

    .footer-contact a {
        color: var(--color-text-light);
        text-decoration: none;
        transition: color var(--transition-fast);
    }

    .footer-contact a:hover {
        color: var(--color-gold);
    }

    /* Bottom */
    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: var(--spacing-lg);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      font-size: var(--font-size-xs);
      color: var(--color-text-light);
      flex-wrap: wrap;
      gap: var(--spacing-md);
    }

    .legal-links {
      display: flex;
      gap: var(--spacing-lg);
    }

    .legal-links a {
      color: var(--color-text-light);
      text-decoration: none;
      transition: color var(--transition-fast);
    }

    .legal-links a:hover {
      color: var(--color-white);
    }

    /* Popular Searches (SEO Entity Mesh) */
    .popular-searches {
        margin-top: var(--spacing-xl);
        padding-top: var(--spacing-lg);
        border-top: 1px solid rgba(255, 255, 255, 0.05);
    }

    .seo-heading {
        color: var(--color-text-light);
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        margin-bottom: var(--spacing-xs);
        font-weight: 600;
        opacity: 0.8;
    }

    .seo-text {
        font-size: 0.7rem;
        color: rgba(255, 255, 255, 0.5);
        line-height: 1.6;
        margin: 0;
    }

    .seo-text strong {
        color: rgba(255, 255, 255, 0.8);
    }

    .seo-link {
        color: rgba(255, 255, 255, 0.7);
        text-decoration: underline;
        text-underline-offset: 2px;
        transition: color 0.2s ease;
    }

    .seo-link:hover {
        color: var(--color-gold);
    }

    .mt-xs {
        margin-top: 6px;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .footer-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: var(--spacing-xl);
      }
      .brand-col {
        grid-column: span 2;
      }
    }

    @media (max-width: 600px) {
      .footer-grid {
        grid-template-columns: 1fr;
        gap: var(--spacing-lg);
      }
      .brand-col {
        grid-column: span 1;
      }
      .footer-bottom {
        flex-direction: column;
        align-items: flex-start;
      }
      .legal-links {
        flex-wrap: wrap;
        gap: var(--spacing-md);
      }
    }
  `;
  footer.appendChild(style);

  return footer;
}
