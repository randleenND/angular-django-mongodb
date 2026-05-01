import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  template: `
    <div class="page-shell">

      <!-- Header -->
      <header class="site-header">
        <div class="header-inner">
          <div class="brand-mark">
            <span class="brand-icon">🌐</span>
            <span class="brand-name">Unity Relief</span>
          </div>
          <p class="brand-tagline">Coordinating Society Assistance in Critical Times</p>
        </div>
        <div class="header-gradient-bar"></div>
      </header>

      <!-- Main Content -->
      <main class="main-content">

        <div class="section-label">Quick Access</div>
        <hr class="title-divider">

        <div class="card-grid">

          <!-- Relief Centers -->
          <div class="card card--blue" routerLink="/centers">
            <div class="card-icon-wrap">
              <span class="card-icon">📍</span>
            </div>
            <div class="card-body">
              <h2 class="card-title">Relief Centers</h2>
              <p class="card-desc">
                View shelter locations, check capacity, and download operating manuals (PDF).
              </p>
            </div>
            <button class="card-btn btn-primary">
              <span class="material-icons btn-icon">map</span>
              Enter Map
            </button>
          </div>

          <!-- Aid Portal -->
          <div class="card card--red" routerLink="/aid-portal">
            <div class="card-icon-wrap icon-red">
              <span class="card-icon sos-text">SOS</span>
            </div>
            <div class="card-body">
              <h2 class="card-title">Aid Portal</h2>
              <p class="card-desc">
                Submit emergency requests for resources and link them to local centers.
              </p>
            </div>
            <button class="card-btn btn-danger">
              <span class="material-icons btn-icon">campaign</span>
              Request Aid
            </button>
          </div>

        </div>
      </main>

    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
    @import url('https://fonts.googleapis.com/icon?family=Material+Icons');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    :host {
      display: block;
      min-height: 100vh;
      background: #f0f4f8;
      font-family: 'DM Sans', sans-serif;
    }

    /* ── Header ── */
    .site-header {
      background-color: #1a2b3c;
      padding: 0;
    }

    .header-inner {
      padding: 48px 32px 36px;
      text-align: center;
    }

    .brand-mark {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 10px;
    }

    .brand-icon { font-size: 2rem; }

    .brand-name {
      font-size: 2.2rem;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: -0.5px;
    }

    .brand-tagline {
      font-size: 1rem;
      color: #90a4ae;
      font-weight: 400;
      margin-top: 4px;
    }

    .header-gradient-bar {
      height: 4px;
      background: linear-gradient(90deg, #4caf50, #81c784, #29b6f6, transparent);
    }

    /* ── Main ── */
    .main-content {
      max-width: 820px;
      margin: 36px auto 80px;
      padding: 0 24px;
    }

    .section-label {
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #90a4ae;
      margin-bottom: 6px;
    }

    .title-divider {
      border: none;
      height: 2px;
      background: linear-gradient(90deg, #4caf50, #81c784, transparent);
      margin: 0 0 28px;
    }

    /* ── Card Grid ── */
    .card-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 22px;
    }

    .card {
      border-radius: 16px;
      padding: 24px 22px 20px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      cursor: pointer;
      box-shadow: 0 2px 12px rgba(30, 90, 160, 0.08);
      transition: box-shadow 0.22s, transform 0.15s;
      border: 1.5px solid transparent;
    }

    .card:hover {
      box-shadow: 0 8px 28px rgba(30, 90, 160, 0.15);
      transform: translateY(-3px);
    }

    .card--blue {
      background: #e8f4fd;
      border-color: #bbdefb;
    }

    .card--red {
      background: #fdecea;
      border-color: #ffcdd2;
    }

    /* ── Card Icon ── */
    .card-icon-wrap {
      width: 52px;
      height: 52px;
      border-radius: 14px;
      background: #bbdefb;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .icon-red {
      background: #ffcdd2;
    }

    .card-icon { font-size: 24px; line-height: 1; }

    .sos-text {
      font-size: 1rem;
      font-weight: 700;
      color: #c62828;
      letter-spacing: 0.05em;
    }

    /* ── Card Body ── */
    .card-body { flex: 1; }

    .card-title {
      font-size: 1.1rem;
      font-weight: 700;
      color: #1a237e;
      margin-bottom: 6px;
    }

    .card--red .card-title { color: #b71c1c; }

    .card-desc {
      font-size: 0.88rem;
      color: #546e7a;
      line-height: 1.55;
      background: rgba(255,255,255,0.55);
      padding: 10px 12px;
      border-radius: 10px;
    }

    /* ── Buttons ── */
    .card-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      padding: 11px 16px;
      border: none;
      border-radius: 10px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.18s, transform 0.12s;
    }

    .btn-primary { background: #1e88e5; color: #fff; }
    .btn-primary:hover { background: #1565c0; transform: scale(1.02); }

    .btn-danger { background: #e53935; color: #fff; }
    .btn-danger:hover { background: #b71c1c; transform: scale(1.02); }

    .btn-icon { font-size: 18px; }

    /* ── Responsive ── */
    @media (max-width: 600px) {
      .card-grid { grid-template-columns: 1fr; }
      .brand-name { font-size: 1.7rem; }
      .header-inner { padding: 36px 20px 28px; }
    }

    .material-icons {
      font-family: 'Material Icons' !important;
      font-weight: normal;
      font-style: normal;
      line-height: 1;
      letter-spacing: normal;
      text-transform: none;
      display: inline-block;
      white-space: nowrap;
      direction: ltr;
      -webkit-font-smoothing: antialiased;
    }
  `]
})
export class HomeComponent { }