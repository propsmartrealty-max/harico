import { router } from '../router';

export interface Project {
  id: string;
  slug?: string;
  title: string;
  location: string;
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  image: string;
  type: string;
  price?: string;
  landParcel?: string;
  floors?: string;
  possession?: string;
  reraNumber?: string;
  reraQRCodeUrl?: string;
}

export function createProjectCard(project: Project): HTMLElement {
  const card = document.createElement('article');
  card.className = 'project-card-3d card-3d-tilt liquid-glass-card';

  const identifier = project.slug || project.id;

  // Global card click navigation
  card.onclick = (e) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a') || target.closest('.card-rera-interactive')) return;
    router.navigate(`/project/${identifier}`);
  };

  card.innerHTML = `
    <!-- 3D Holographic Glare Sheen -->
    <div class="card-glare-overlay"></div>

    <!-- Media Header -->
    <div class="card-media-wrapper">
      <img src="${project.image}" alt="${project.title}" class="card-hero-img">
      <div class="card-media-gradient"></div>
      
      <!-- Top Floating Badges -->
      <div class="card-top-badges flex justify-between items-center w-full">
        <div class="flex items-center gap-xs">
          <div class="status-badge-capsule liquid-glass-pill ${project.status.toLowerCase()}">
            <span class="status-radar-dot ${project.status === 'Ongoing' ? 'radar-pulse-ongoing' : ''}"></span>
            <span class="status-text">${project.status}</span>
          </div>
          ${project.slug === 'harico-diwaam-kiwale' || project.slug === 'harico-divaam' ? `
            <div class="launch-flagship-pill liquid-glass-pill liquid-glass-pill-gold">
              <i class="fa-solid fa-crown text-gold mr-1"></i> Mega Launch
            </div>
          ` : ''}
        </div>

        ${project.possession ? `
          <div class="possession-capsule liquid-glass-pill liquid-glass-pill-light">
            <i class="fa-solid fa-clock-rotate-left mr-1 text-gold"></i>
            <span>${project.possession}</span>
          </div>
        ` : ''}
      </div>

      <!-- Hover Action Overlay -->
      <div class="card-hover-overlay">
        <button class="btn-card-preview btn-explore-trigger" data-slug="${identifier}">
          <i class="fa-solid fa-eye mr-2"></i> View Project
        </button>
      </div>
    </div>
    
    <!-- Body Content Section -->
    <div class="card-body-content">
      
      <!-- Title, Location & Price -->
      <div class="card-main-header">
        <div class="flex justify-between items-start gap-sm mb-xs">
          <h3 class="card-project-title">${project.title}</h3>
          <div class="card-price-tag">
            <span class="price-val">${project.price || 'Price on Request'}</span>
          </div>
        </div>
        <p class="card-project-loc">
          <i class="fa-solid fa-location-dot text-gold mr-1"></i>
          ${project.location}
        </p>
      </div>

      <!-- Key Specs Grid -->
      <div class="card-specs-matrix">
        <div class="spec-chip spec-chip-full">
          <span class="spec-chip-icon"><i class="fa-solid fa-bed"></i></span>
          <div class="spec-chip-text">
            <span class="spec-chip-lbl">Configuration</span>
            <span class="spec-chip-val">${project.type}</span>
          </div>
        </div>

        ${project.landParcel ? `
          <div class="spec-chip">
            <span class="spec-chip-icon"><i class="fa-solid fa-vector-square"></i></span>
            <div class="spec-chip-text">
              <span class="spec-chip-lbl">Land Parcel</span>
              <span class="spec-chip-val">${project.landParcel}</span>
            </div>
          </div>
        ` : ''}

        ${project.floors ? `
          <div class="spec-chip">
            <span class="spec-chip-icon"><i class="fa-solid fa-layer-group"></i></span>
            <div class="spec-chip-text">
              <span class="spec-chip-lbl">Elevation</span>
              <span class="spec-chip-val">${project.floors}</span>
            </div>
          </div>
        ` : ''}
      </div>

      <!-- MahaRERA Verified Strip with QR Hover -->
      ${project.reraNumber ? `
        <div class="card-rera-interactive" title="Click to inspect MahaRERA QR">
          <div class="rera-info-group">
            <span class="rera-pill-lbl"><i class="fa-solid fa-shield-halved text-success mr-1"></i> MahaRERA Verified</span>
            <span class="rera-number-txt">${project.reraNumber}</span>
          </div>
          ${project.reraQRCodeUrl ? `
            <div class="rera-qr-wrapper">
              <img src="${project.reraQRCodeUrl}" alt="MahaRERA QR" class="rera-qr-thumb">
              <div class="qr-zoom-tooltip">
                <img src="${project.reraQRCodeUrl}" alt="MahaRERA QR Zoom" class="qr-zoom-img">
                <span>Scan for MahaRERA Certificate</span>
              </div>
            </div>
          ` : ''}
        </div>
      ` : ''}

      <!-- Bottom Interactive Action CTAs -->
      <div class="card-bottom-actions flex gap-sm items-center mt-auto pt-sm">
        <button class="btn-card-primary btn-explore-action btn-magnetic" data-slug="${identifier}">
          <span>Explore Details</span>
          <span class="btn-arrow-slide"><i class="fa-solid fa-arrow-right"></i></span>
        </button>

        <button class="btn-card-whatsapp" onclick="event.stopPropagation(); if(window.showEnquireModal) window.showEnquireModal('${project.title}');" title="Instant WhatsApp Enquiry">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.56 20.15 9.11 19.75 7.84 19L7.54 18.82L4.42 19.64L5.25 16.6L5.05 16.29C4.22 14.97 3.79 13.45 3.79 11.91C3.79 7.37 7.49 3.67 12.05 3.67C14.25 3.67 16.33 4.53 17.88 6.09C19.44 7.65 20.3 9.72 20.3 11.92C20.3 16.46 16.59 20.15 12.05 20.15ZM16.57 13.98C16.32 13.86 15.11 13.26 14.88 13.18C14.66 13.1 14.49 13.06 14.33 13.3C14.16 13.55 13.69 14.11 13.55 14.27C13.4 14.44 13.26 14.46 13.01 14.33C12.76 14.21 11.96 13.94 11.02 13.1C10.28 12.44 9.79 11.63 9.64 11.38C9.5 11.14 9.63 11 9.75 10.88C9.86 10.77 10 10.59 10.12 10.45C10.25 10.3 10.29 10.2 10.37 10.03C10.45 9.87 10.41 9.72 10.35 9.6C10.29 9.48 9.8 8.26 9.59 7.77C9.39 7.29 9.19 7.36 9.04 7.35C8.89 7.34 8.73 7.34 8.56 7.34C8.4 7.34 8.13 7.4 7.91 7.65C7.68 7.9 7.05 8.49 7.05 9.71C7.05 10.93 7.93 12.11 8.06 12.27C8.18 12.44 9.81 14.94 12.29 16.01C12.88 16.27 13.34 16.42 13.7 16.54C14.29 16.73 14.83 16.7 15.26 16.64C15.74 16.57 16.72 16.04 16.93 15.46C17.13 14.88 17.13 14.39 17.07 14.28C17.01 14.18 16.82 14.11 16.57 13.98Z"/>
          </svg>
        </button>
      </div>

    </div>
  `;

  // Attach button navigation listeners
  setTimeout(() => {
    const triggers = card.querySelectorAll<HTMLElement>('.btn-explore-trigger, .btn-explore-action');
    triggers.forEach(t => {
      t.addEventListener('click', (e) => {
        e.stopPropagation();
        const slug = t.getAttribute('data-slug');
        if (slug) router.navigate(`/project/${slug}`);
      });
    });
  }, 0);

  return card;
}

export const projectCardStyles = `
  .project-card-3d {
    background: #FFFFFF;
    border-radius: 20px;
    overflow: hidden;
    cursor: pointer;
    box-shadow: 0 15px 35px -5px rgba(10, 25, 47, 0.08), 0 8px 16px -6px rgba(0, 0, 0, 0.04);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease;
    height: 100%;
    display: flex;
    flex-direction: column;
    border: 1px solid rgba(226, 232, 240, 0.9);
    position: relative;
    transform-style: preserve-3d;
    will-change: transform, box-shadow;
  }

  .project-card-3d:hover {
    box-shadow: 0 30px 60px -10px rgba(10, 25, 47, 0.18), 0 15px 30px -10px rgba(212, 175, 55, 0.12);
    border-color: rgba(212, 175, 55, 0.6);
  }

  .card-glare-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    z-index: 10;
    opacity: 0;
    transition: opacity 0.4s ease;
    border-radius: 20px;
  }

  .card-media-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #0A192F;
  }

  .card-hero-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .project-card-3d:hover .card-hero-img {
    transform: scale(1.08);
  }

  .card-media-gradient {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(10, 25, 47, 0.4) 0%, transparent 45%, rgba(10, 25, 47, 0.75) 100%);
    pointer-events: none;
  }

  .card-top-badges {
    position: absolute;
    top: 14px;
    left: 0;
    padding: 0 14px;
    z-index: 5;
    flex-wrap: wrap;
    gap: 6px;
  }

  .status-badge-capsule {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 9px;
    border-radius: 9999px;
    font-size: 0.65rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    background: rgba(10, 25, 47, 0.88);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: #FFFFFF;
    border: 1px solid rgba(255, 255, 255, 0.25);
    white-space: nowrap;
  }

  .status-radar-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: var(--color-gold);
    display: inline-block;
  }

  .status-badge-capsule.ongoing .status-radar-dot { background-color: var(--color-gold); }
  .status-badge-capsule.upcoming .status-radar-dot { background-color: #38BDF8; }
  .status-badge-capsule.completed .status-radar-dot { background-color: #4ADE80; }

  .possession-capsule {
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    padding: 4px 8px;
    border-radius: 9999px;
    font-size: 0.65rem;
    font-weight: 600;
    color: var(--color-navy);
    border: 1px solid rgba(212, 175, 55, 0.3);
    white-space: nowrap;
  }

  .launch-flagship-pill {
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.95) 0%, rgba(170, 128, 16, 0.95) 100%);
    padding: 4px 8px;
    border-radius: 9999px;
    font-size: 0.65rem;
    font-weight: 800;
    color: #0A192F;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    box-shadow: 0 0 12px rgba(212, 175, 55, 0.6);
    white-space: nowrap;
  }

  .card-hover-overlay {
    position: absolute;
    inset: 0;
    background: rgba(10, 25, 47, 0.45);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.35s ease;
    z-index: 6;
  }

  .project-card-3d:hover .card-hover-overlay {
    opacity: 1;
  }

  .btn-card-preview {
    background: #FFFFFF;
    color: var(--color-navy);
    padding: 10px 22px;
    border-radius: 9999px;
    font-weight: 700;
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    border: none;
    cursor: pointer;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
    transform: translateY(12px);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .project-card-3d:hover .btn-card-preview {
    transform: translateY(0);
  }

  .btn-card-preview:hover {
    background: var(--color-gold);
    color: #FFFFFF;
  }

  .card-body-content {
    padding: 22px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    gap: 14px;
  }

  .card-project-title {
    font-size: 1.35rem;
    font-weight: 800;
    color: var(--color-navy);
    margin: 0;
    font-family: var(--font-heading);
    letter-spacing: -0.01em;
    line-height: 1.2;
  }

  .card-project-loc {
    font-size: 0.84rem;
    color: var(--color-text-secondary);
    margin: 0;
    font-weight: 500;
  }

  .card-price-tag {
    background: rgba(212, 175, 55, 0.12);
    border: 1px solid rgba(212, 175, 55, 0.4);
    padding: 5px 12px;
    border-radius: 6px;
    white-space: nowrap;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .price-val {
    font-size: 0.82rem;
    font-weight: 800;
    color: var(--color-navy);
    font-family: var(--font-heading);
  }

  .card-specs-matrix {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    background: #F8FAFC;
    padding: 12px;
    border-radius: 12px;
    border: 1px solid #E2E8F0;
  }

  .spec-chip {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .spec-chip.spec-chip-full {
    grid-column: span 2;
    border-bottom: 1px dashed #E2E8F0;
    padding-bottom: 6px;
  }

  .spec-chip-icon {
    color: var(--color-gold);
    font-size: 0.9rem;
    flex-shrink: 0;
  }

  .spec-chip-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .spec-chip-lbl {
    font-size: 0.65rem;
    color: var(--color-text-light);
    text-transform: uppercase;
    font-weight: 600;
    letter-spacing: 0.4px;
  }

  .spec-chip-val {
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--color-navy);
    line-height: 1.3;
    white-space: normal;
  }

  .card-rera-interactive {
    background: #FAFBFC;
    border: 1px solid #E2E8F0;
    border-left: 3px solid var(--color-gold);
    border-radius: 8px;
    padding: 8px 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    transition: all 0.25s ease;
  }

  .card-rera-interactive:hover {
    background: #FFFFFF;
    border-color: var(--color-gold);
    box-shadow: 0 4px 15px rgba(212, 175, 55, 0.15);
  }

  .rera-info-group {
    display: flex;
    flex-direction: column;
  }

  .rera-pill-lbl {
    font-size: 0.68rem;
    text-transform: uppercase;
    font-weight: 700;
    color: var(--color-text-secondary);
    letter-spacing: 0.5px;
  }

  .rera-number-txt {
    font-size: 0.85rem;
    font-weight: 800;
    color: var(--color-navy);
    font-family: var(--font-heading);
  }

  .rera-qr-wrapper {
    position: relative;
  }

  .rera-qr-thumb {
    width: 34px;
    height: 34px;
    border-radius: 4px;
    border: 1px solid #CBD5E1;
    background: #FFFFFF;
    padding: 2px;
    cursor: zoom-in;
    transition: transform 0.25s ease;
  }

  .qr-zoom-tooltip {
    position: absolute;
    bottom: 42px;
    right: 0;
    background: #FFFFFF;
    border: 2px solid var(--color-gold);
    border-radius: 10px;
    padding: 10px;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    width: 140px;
    opacity: 0;
    pointer-events: none;
    transform: scale(0.85) translateY(10px);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 20;
  }

  .qr-zoom-tooltip .qr-zoom-img {
    width: 110px;
    height: 110px;
    object-fit: contain;
  }

  .qr-zoom-tooltip span {
    font-size: 0.65rem;
    font-weight: 600;
    color: var(--color-navy);
    text-align: center;
  }

  .card-rera-interactive:hover .qr-zoom-tooltip {
    opacity: 1;
    pointer-events: auto;
    transform: scale(1) translateY(0);
  }

  .btn-card-primary {
    flex-grow: 1;
    height: 42px;
    background: linear-gradient(135deg, #0A192F 0%, #172A45 100%);
    color: #FFFFFF;
    border: 1px solid rgba(212, 175, 55, 0.4);
    padding: 11px 18px;
    border-radius: 9999px;
    font-size: 0.84rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .btn-card-primary:hover {
    background: linear-gradient(135deg, #D4AF37 0%, #AA8010 100%);
    box-shadow: 0 4px 15px rgba(212, 175, 55, 0.4);
    border-color: var(--color-gold);
  }

  .btn-arrow-slide {
    transition: transform 0.25s ease;
  }

  .btn-card-primary:hover .btn-arrow-slide {
    transform: translateX(4px);
  }

  .btn-card-whatsapp {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #25D366;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    cursor: pointer;
    box-shadow: 0 4px 10px rgba(37, 211, 102, 0.3);
    transition: transform 0.2s ease, background-color 0.2s ease;
    flex-shrink: 0;
  }

  .btn-card-whatsapp:hover {
    transform: scale(1.1);
    background: #20BA56;
  }
`;
