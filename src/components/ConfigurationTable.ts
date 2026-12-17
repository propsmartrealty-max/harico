export function createConfigurationTable(project: any): HTMLElement {
  const container = document.createElement('div');
  container.className = 'config-section';

  const configs = project.configurations || [];

  container.innerHTML = `
    <h3 class="section-heading">Project Configuration</h3>
    <div class="table-responsive">
      <table class="config-table">
        <thead>
          <tr>
            <th>Unit Type</th>
            <th>Carpet Area</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          ${configs.length > 0 ? configs.map((item: any) => `
            <tr>
                <td><span class="unit-type">${item.type}</span></td>
                <td><span class="unit-area">${item.carpet}</span></td>
                <td>
                    <a href="https://wa.me/917744009295?text=Hi, I am interested in ${encodeURIComponent(item.type)} at ${encodeURIComponent(project.title)}. Please share the price breakup." target="_blank" class="btn-price-request">
                        <span class="icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.56 20.15 9.11 19.75 7.84 19L7.54 18.82L4.42 19.64L5.25 16.6L5.05 16.29C4.22 14.97 3.79 13.45 3.79 11.91C3.79 7.37 7.49 3.67 12.05 3.67C14.25 3.67 16.33 4.53 17.88 6.09C19.44 7.65 20.3 9.72 20.3 11.92C20.3 16.46 16.59 20.15 12.05 20.15ZM16.57 13.98C16.32 13.86 15.11 13.26 14.88 13.18C14.66 13.1 14.49 13.06 14.33 13.3C14.16 13.55 13.69 14.11 13.55 14.27C13.4 14.44 13.26 14.46 13.01 14.33C12.76 14.21 11.96 13.94 11.02 13.1C10.28 12.44 9.79 11.63 9.64 11.38C9.5 11.14 9.63 11 9.75 10.88C9.86 10.77 10 10.59 10.12 10.45C10.25 10.3 10.29 10.2 10.37 10.03C10.45 9.87 10.41 9.72 10.35 9.6C10.29 9.48 9.8 8.26 9.59 7.77C9.39 7.29 9.19 7.36 9.04 7.35C8.89 7.34 8.73 7.34 8.56 7.34C8.4 7.34 8.13 7.4 7.91 7.65C7.68 7.9 7.05 8.49 7.05 9.71C7.05 10.93 7.93 12.11 8.06 12.27C8.18 12.44 9.81 14.94 12.29 16.01C12.88 16.27 13.34 16.42 13.7 16.54C14.29 16.73 14.83 16.7 15.26 16.64C15.74 16.57 16.72 16.04 16.93 15.46C17.13 14.88 17.13 14.39 17.07 14.28C17.01 14.18 16.82 14.11 16.57 13.98Z"/>
                            </svg>
                        </span>
                        Request Price
                    </a>
                </td>
            </tr>
          `).join('') : '<tr><td colspan="3" style="text-align:center; padding: 20px;">Configurations coming soon</td></tr>'}
        </tbody>
      </table>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    .config-section {
      margin-top: var(--spacing-xl);
    }
    
    .section-heading {
      font-size: 1.5rem;
      color: var(--color-navy);
      margin-bottom: var(--spacing-lg);
      border-left: 4px solid var(--color-gold);
      padding-left: 15px;
      font-family: var(--font-heading);
    }

    .table-responsive {
        border-radius: var(--radius-lg);
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    }

    .config-table {
      width: 100%;
      border-collapse: collapse;
      background: var(--color-white);
    }

    .config-table th, .config-table td {
      padding: 20px 25px;
      text-align: left;
      border-bottom: 1px solid var(--color-border-light);
    }

    .config-table th {
      background-color: var(--color-navy);
      color: var(--color-white);
      font-weight: 600;
      text-transform: uppercase;
      font-size: 0.85rem;
      letter-spacing: 1px;
    }
    
    .config-table tr:last-child td {
        border-bottom: none;
    }
    
    .config-table tr {
        transition: background-color 0.2s ease;
    }
    
    .config-table tr:hover {
        background-color: #FAFCFF; /* Very light blue tint on hover */
    }

    .config-table td {
      color: var(--color-text-main);
      vertical-align: middle;
    }
    
    .unit-type {
        font-weight: 700;
        color: var(--color-navy);
        font-size: 1.05rem;
    }
    
    .unit-area {
        color: var(--color-text-secondary);
        font-weight: 500;
    }

    .btn-price-request {
      background: transparent;
      color: var(--color-gold);
      padding: 8px 18px;
      border-radius: 50px;
      text-decoration: none;
      font-size: 0.85rem;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s ease;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border: 1px solid var(--color-gold);
    }

    .btn-price-request:hover {
      background: var(--color-gold);
      color: white;
      transform: translateY(-2px);
      box-shadow: 0 4px 10px rgba(212, 175, 55, 0.3);
    }
    
    .btn-price-request .icon {
        display: flex;
        align-items: center;
    }

    @media (max-width: 768px) {
      .table-responsive {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        border-radius: var(--radius-lg);
      }
      .config-table {
        min-width: 480px;
      }
      .config-table th, .config-table td {
        padding: 14px 16px;
        font-size: 0.88rem;
      }
      .unit-type {
        font-size: 0.92rem;
      }
      .btn-price-request {
        font-size: 0.78rem;
        padding: 6px 12px;
        white-space: nowrap;
      }
    }
  `;
  container.appendChild(style);

  return container;
}
