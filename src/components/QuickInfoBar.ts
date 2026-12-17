export function createQuickInfoBar(project: any): HTMLElement {
  const bar = document.createElement('div');
  bar.className = 'quick-info-bar';

  bar.innerHTML = `
    <div class="container flex justify-between items-center h-full">
      <div class="info-item">
        <span class="info-label">Location</span>
        <span class="info-value">${project.location}</span>
      </div>
      <div class="info-separator"></div>
      <div class="info-item">
        <span class="info-label">Configuration</span>
        <span class="info-value">${project.type}</span>
      </div>
      <div class="info-separator"></div>
      <div class="info-item">
        <span class="info-label">Price</span>
        <span class="info-value">${project.price || 'On Request'}</span>
      </div>
      <div class="info-separator"></div>
      <div class="info-item">
        <span class="info-label">Possession</span>
        <span class="info-value">${project.possession || (project.status === 'Ongoing' ? 'Dec 2026' : 'Ready')}</span>
      </div>
      <div class="info-action">
        <button onclick="window.showEnquireModal('${project.title}');" class="btn btn-primary btn-sm btn-whatsapp-bar">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" class="mr-2"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.56 20.15 9.11 19.75 7.84 19L7.54 18.82L4.42 19.64L5.25 16.6L5.05 16.29C4.22 14.97 3.79 13.45 3.79 11.91C3.79 7.37 7.49 3.67 12.05 3.67C14.25 3.67 16.33 4.53 17.88 6.09C19.44 7.65 20.3 9.72 20.3 11.92C20.3 16.46 16.59 20.15 12.05 20.15ZM16.57 13.98C16.32 13.86 15.11 13.26 14.88 13.18C14.66 13.1 14.49 13.06 14.33 13.3C14.16 13.55 13.69 14.11 13.55 14.27C13.4 14.44 13.26 14.46 13.01 14.33C12.76 14.21 11.96 13.94 11.02 13.1C10.28 12.44 9.79 11.63 9.64 11.38C9.5 11.14 9.63 11 9.75 10.88C9.86 10.77 10 10.59 10.12 10.45C10.25 10.3 10.29 10.2 10.37 10.03C10.45 9.87 10.41 9.72 10.35 9.6C10.29 9.48 9.8 8.26 9.59 7.77C9.39 7.29 9.19 7.36 9.04 7.35C8.89 7.34 8.73 7.34 8.56 7.34C8.4 7.34 8.13 7.4 7.91 7.65C7.68 7.9 7.05 8.49 7.05 9.71C7.05 10.93 7.93 12.11 8.06 12.27C8.18 12.44 9.81 14.94 12.29 16.01C12.88 16.27 13.34 16.42 13.7 16.54C14.29 16.73 14.83 16.7 15.26 16.64C15.74 16.57 16.72 16.04 16.93 15.46C17.13 14.88 17.13 14.39 17.07 14.28C17.01 14.18 16.82 14.11 16.57 13.98Z"/></svg>
          Get Price on WhatsApp
        </button>
      </div>
    </div>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    .quick-info-bar {
      background: rgba(10, 25, 47, 0.88);
      backdrop-filter: var(--liquid-glass-blur);
      -webkit-backdrop-filter: var(--liquid-glass-blur);
      color: var(--color-white);
      height: 80px;
      width: 100%;
      border-bottom: 1px solid rgba(212, 175, 55, 0.4);
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.2), 0 10px 25px rgba(0, 0, 0, 0.15);
    }
    
    .info-item {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .info-label {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--color-gold);
      margin-bottom: 2px;
    }

    .info-value {
      font-size: 1rem;
      font-weight: 600;
    }

    .info-separator {
      width: 1px;
      height: 40px;
      background-color: rgba(255,255,255,0.2);
    }

    .btn-sm {
      padding: 8px 20px;
      font-size: 0.9rem;
    }
    
    .btn-whatsapp-bar {
        display: inline-flex;
        align-items: center;
        background-color: #25D366;
        border: none;
        color: white;
        text-decoration: none;
        cursor: pointer;
    }
    
    .btn-whatsapp-bar:hover {
        background-color: #20BA5C;
        color: white;
    }
    
    .mr-2 { margin-right: 8px; }

    @media (max-width: 768px) {
      .quick-info-bar {
        height: auto;
        padding: 15px 0;
      }
      .container.flex {
        flex-wrap: wrap;
        gap: 15px;
        justify-content: center;
      }
      .info-separator {
        display: none;
      }
      .info-item {
        align-items: center;
        min-width: 45%;
        text-align: center;
      }
    }
  `;
  bar.appendChild(style);

  return bar;
}
