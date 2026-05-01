import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-requests',
  standalone: false,
  template: `
    <div class="list-container">

      <div class="header-nav">
        <a routerLink="/aid-portal" class="back-link">
          <span class="material-icons">arrow_back_ios_new</span>
        </a>
        <h1 class="page-title">Submitted Requests</h1>
        <div style="width: 40px;"></div>
      </div>

      <hr class="title-divider">

      <div class="filter-bar">
        <div class="search-wrapper">
          <span class="material-icons search-icon">search</span>
          <input
            type="text"
            placeholder="Search by name or center..."
            [(ngModel)]="searchQuery"
            (input)="applyFilter()"
          />
        </div>
      </div>

      <div *ngIf="isLoading" class="empty-state">
        <span class="material-icons empty-icon">hourglass_top</span>
        <p>Loading requests...</p>
      </div>

      <div *ngIf="!isLoading && filtered.length === 0" class="empty-state">
        <span class="material-icons empty-icon">inbox</span>
        <p>No requests found. Use the portal to submit one!</p>
      </div>

      <div *ngIf="!isLoading && filtered.length > 0" class="center-rows">
        <div class="center-item" *ngFor="let req of filtered; trackBy: trackByRequestId">

          <div class="center-main" (click)="goToEdit(req.id)">
            <div class="thumbnail-container">
              <span class="building-emoji">📋</span>
            </div>
            <div class="center-details">
              <h3>{{ req.name }}</h3>
              <p class="sub-text">
                🏛️ {{ getCenterName(req.center) }}
                &nbsp;·&nbsp;
                <span class="req-id">#{{ getShortId(req) }}</span>
              </p>
              <p class="description-text" [title]="req.description">{{ req.description }}</p>
            </div>
          </div>

          <div class="center-actions">
            <button class="action-btn edit-btn" (click)="goToEdit(req.id)" title="Edit Request">
              <span class="material-icons">edit_note</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
    @import url('https://fonts.googleapis.com/icon?family=Material+Icons');

    * { box-sizing: border-box; }

    .list-container {
      max-width: 860px;
      margin: 28px auto 100px;
      padding: 0 24px;
      font-family: 'DM Sans', sans-serif;
    }

    .header-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
    }

    .back-link {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #2e7d32;
      text-decoration: none;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      transition: background 0.18s;
    }

    .back-link:hover { background: #e8f5e9; color: #1b5e20; }
    .back-link .material-icons { font-size: 20px; }

    .page-title {
      color: #1a2b3c;
      font-size: 1.4rem;
      font-weight: 700;
      margin: 0;
      text-align: center;
      flex: 1;
    }

    .title-divider {
      border: none;
      height: 2px;
      background: linear-gradient(90deg, #4caf50, #81c784, transparent);
      margin: 10px 0 24px;
    }

    .filter-bar {
      display: flex;
      gap: 14px;
      margin-bottom: 28px;
      align-items: stretch;
    }

    .search-wrapper { position: relative; flex: 1; }

    .search-wrapper input {
      width: 100%;
      padding: 11px 14px 11px 42px;
      border: 1.5px solid #dde3ea;
      border-radius: 10px;
      font-size: 0.95rem;
      font-family: 'DM Sans', sans-serif;
      background: #f8fafc;
      outline: none;
      transition: border-color 0.2s;
    }

    .search-wrapper input:focus { border-color: #4caf50; background: #fff; }

    .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: #90a4ae;
      font-size: 20px;
      pointer-events: none;
    }

    .center-item {
      background: #e8f4fd;
      border-radius: 14px;
      padding: 16px 20px;
      margin-bottom: 13px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      box-shadow: 0 2px 10px rgba(30, 90, 160, 0.07);
      transition: box-shadow 0.2s, transform 0.15s;
    }

    .center-item:hover {
      box-shadow: 0 6px 20px rgba(30, 90, 160, 0.13);
      transform: translateY(-1px);
    }

    .center-main {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      flex: 1;
      cursor: pointer;
    }

    .thumbnail-container {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: #bbdefb;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .building-emoji { font-size: 22px; line-height: 1; }
    .center-details { flex: 1; }

    .center-details h3 {
      margin: 0 0 3px;
      font-size: 1rem;
      font-weight: 600;
      color: #1a237e;
    }

    .sub-text { margin: 0 0 6px; color: #607d8b; font-size: 0.82rem; }

    .req-id {
      font-family: 'Courier New', monospace;
      color: #90a4ae;
      font-weight: 600;
    }

    .description-text {
      margin: 0;
      font-size: 0.88rem;
      color: #455a64;
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      background: rgba(255,255,255,0.55);
      padding: 8px 12px;
      border-radius: 8px;
    }

    /* ── Action buttons (same as center-list) ── */
    .center-actions {
      display: flex;
      gap: 6px;
      align-items: center;
      padding-left: 10px;
    }

    .action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 10px;
      border: none;
      cursor: pointer;
      transition: background 0.18s, transform 0.12s;
    }

    .action-btn .material-icons { font-size: 20px; }

    .edit-btn { background: #e8f5e9; color: #2e7d32; }
    .edit-btn:hover { background: #c8e6c9; transform: scale(1.08); }

    .empty-state { text-align: center; color: #90a4ae; margin-top: 60px; }
    .empty-icon { font-size: 48px; margin-bottom: 10px; display: block; }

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
      -webkit-font-feature-settings: 'liga';
      font-feature-settings: 'liga';
      -webkit-font-smoothing: antialiased;
    }
  `]
})
export class MyRequestsComponent implements OnInit {
  requests: any[] = [];
  filtered: any[] = [];
  centers: any[] = [];
  isLoading: boolean = true;
  searchQuery: string = '';

  constructor(
    private api: ApiService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit(): void { this.loadData(); }

  loadData(): void {
    this.api.getCenters().subscribe({
      next: (centerData: any[]) => {
        this.centers = centerData;
        this.fetchRequests();
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error("Failed to load centers", err);
        this.fetchRequests();
      }
    });
  }

  fetchRequests(): void {
    this.api.getAidRequests().subscribe({
      next: (response: any) => {
        this.requests = Array.isArray(response) ? response : (response?.results ?? []);
        this.isLoading = false;
        this.applyFilter();
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error("Error loading requests", err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  applyFilter(): void {
    const q = this.searchQuery.toLowerCase().trim();
    this.filtered = this.requests.filter(req =>
      !q ||
      req.name?.toLowerCase().includes(q) ||
      this.getCenterName(req.center).toLowerCase().includes(q)
    );
  }

  goToEdit(id: string): void {
    this.router.navigate(['/edit-request', id]);
  }

  trackByRequestId(index: number, item: any): string { return item.id || item._id; }

  getShortId(req: any): string {
    const id = req.id || req._id;
    return (id && typeof id === 'string') ? id.substring(0, 8) : 'N/A';
  }

  getCenterName(centerId: any): string {
    const idToFind = typeof centerId === 'object' ? centerId?.id : centerId;
    const center = this.centers.find((c: any) => c.id === idToFind || c._id === idToFind);
    return center ? center.center_name : 'Unknown Center';
  }
}