import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-center-detail',
  standalone: false,
  template: `
    <!-- Debug Bar (Remove once fixed) -->
    <div style="background: #2ecc71; color: white; padding: 5px 15px; font-size: 11px; position: fixed; top: 0; right: 0; z-index: 9999; border-bottom-left-radius: 10px; font-family: monospace;">
      STATUS: Loading={{isLoading}} | Center={{!!center}} | ReqCount={{requests.length}}
    </div>

    <div style="background-color: #f8fafc; min-height: 100vh; font-family: 'Segoe UI', Roboto, sans-serif;">

      <!-- Sticky Navigation Bar -->
      <div style="position: sticky; top: 0; z-index: 100; padding: 15px 5%; background: rgba(255,255,255,0.95); backdrop-filter: blur(10px); display: flex; align-items: center; gap: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
        <span style="cursor: pointer; font-size: 24px; color: #2ecc71; font-weight: bold;" (click)="router.navigate(['/centers'])">←</span>
        <h2 style="margin: 0; font-size: 18px; color: #1e293b; font-weight: 600;">Center Management Portal</h2>
      </div>

      <!-- Loading State -->
      <div *ngIf="isLoading" style="text-align: center; padding: 100px;">
        <div class="spinner" style="border: 4px solid #f3f3f3; border-top: 4px solid #2ecc71; border-radius: 50%; width: 40px; height: 40px; margin: 0 auto; animation: spin 1s linear infinite;"></div>
        <p style="color: #64748b; margin-top: 20px;">Loading center details...</p>
      </div>

      <!-- Error State -->
      <div *ngIf="!isLoading && loadError" style="text-align: center; padding: 100px;">
        <p style="color: #e74c3c; font-size: 16px;">⚠️ {{ loadError }}</p>
        <button (click)="retry()" style="margin-top: 16px; padding: 10px 24px; background: #2ecc71; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 14px; font-weight: 600;">
          Retry
        </button>
      </div>

      <!-- Main Content -->
      <div *ngIf="!isLoading && center" style="max-width: 1100px; margin: 30px auto; padding: 0 20px;">

        <!-- Hero Header Card -->
        <div style="background: white; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.04); margin-bottom: 40px; border: 1px solid #e2e8f0;">
          <div [style.background-image]="center.profile_image || center.center_image ? 'url(' + formatImageUrl(center.profile_image || center.center_image) + ')' : 'linear-gradient(135deg, #2ecc71, #27ae60)'"
               style="height: 350px; background-size: cover; background-position: center; position: relative;">
            <div style="position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.8));"></div>
            <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 40px;">
              <span style="background: #2ecc71; color: white; padding: 6px 16px; border-radius: 50px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px;">
                {{ center.category }}
              </span>
              <h1 style="color: white; margin: 15px 0 8px 0; font-size: 42px; font-weight: 800; letter-spacing: -1px;">{{ center.center_name }}</h1>
              <div style="display: flex; align-items: center; gap: 15px; color: rgba(255,255,255,0.9);">
                <span>📍 {{ center.location }}</span>
                <span style="opacity: 0.5;">|</span>
                <span>📞 {{ center.contact_number || 'No contact provided' }}</span>
              </div>
            </div>
          </div>

          <!-- Quick Stats Row -->
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); padding: 30px; background: #ffffff;">
            <div style="text-align: center;">
              <p style="margin: 0; color: #64748b; font-size: 13px; font-weight: 600; text-transform: uppercase;">Total Capacity</p>
              <p style="margin: 8px 0 0; font-size: 24px; font-weight: 700; color: #1e293b;">{{ center.capacity }} <span style="font-size: 14px; color: #94a3b8; font-weight: 400;">Spots</span></p>
            </div>
            <div style="text-align: center; border-left: 1px solid #f1f5f9; border-right: 1px solid #f1f5f9;">
              <p style="margin: 0; color: #64748b; font-size: 13px; font-weight: 600; text-transform: uppercase;">Active Requests</p>
              <p style="margin: 8px 0 0; font-size: 24px; font-weight: 700; color: #e67e22;">{{ requests.length }}</p>
            </div>
            <div style="text-align: center;">
              <p style="margin: 0; color: #64748b; font-size: 13px; font-weight: 600; text-transform: uppercase;">Status</p>
              <p style="margin: 8px 0 0; font-size: 18px; font-weight: 700; color: #2ecc71;">● Active</p>
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 30px;">
          <!-- Left: Requests -->
          <div>
            <h3 style="margin: 0 0 25px 0; color: #1e293b; font-size: 24px; font-weight: 700;">Aid Requests</h3>
            <div *ngIf="requests.length === 0" style="text-align: center; padding: 60px; background: white; border-radius: 20px; border: 2px dashed #cbd5e1;">
              <p style="color: #94a3b8; font-size: 16px;">No active requests for this center.</p>
            </div>
            <div *ngFor="let req of requests" style="background: white; padding: 25px; border-radius: 18px; margin-bottom: 20px; box-shadow: 0 10px 15px rgba(0,0,0,0.02); border: 1px solid #f1f5f9;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <h4 style="margin: 0; color: #1e293b; font-size: 18px; font-weight: 700;">{{ req.name }}</h4>
                <span style="font-size: 12px; color: #94a3b8;">{{ req.created_at | date:'mediumDate' }}</span>
              </div>
              <p style="margin: 0; color: #475569; font-size: 15px; background: #f8fafc; padding: 15px; border-radius: 12px;">"{{ req.description }}"</p>
            </div>
          </div>

          <!-- Right: Resources -->
          <div>
            <div style="background: #1e293b; border-radius: 20px; padding: 25px; color: white;">
              <h4 style="margin: 0 0 20px 0; font-size: 18px;">Resources</h4>
              <div *ngIf="center.operating_manual" style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 15px; margin-bottom: 15px;">
                <p style="font-size: 14px; opacity: 0.8; margin-bottom: 10px;">Operating Manual</p>
                <a [href]="center.operating_manual" target="_blank" style="display: block; text-align: center; background: #2ecc71; color: white; text-decoration: none; padding: 12px; border-radius: 10px; font-weight: 700;">Open Manual</a>
              </div>
              <button (click)="router.navigate(['/edit-center', center.id])" style="width: 100%; padding: 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.3); background: transparent; color: white; cursor: pointer;">Edit Center Details</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <style>
      @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    </style>
  `
})
export class CenterDetailComponent implements OnInit {
  center: any = null;
  requests: any[] = [];
  isLoading: boolean = true;
  loadError: string = '';
  private centerId: string = '';
  private baseUrl = 'http://127.0.0.1:8000';

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private cdr: ChangeDetectorRef, // Added Change Detector
    public router: Router
  ) { }

  ngOnInit(): void {
    // Subscribing to paramMap ensures that if the ID changes while the component is open, it re-triggers
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.centerId = id;
        this.resetComponent();
        this.loadCenterData(id);
      } else {
        this.isLoading = false;
        this.loadError = 'No center ID found in route.';
        this.cdr.detectChanges();
      }
    });
  }

  resetComponent(): void {
    this.center = null;
    this.requests = [];
    this.isLoading = true;
    this.loadError = '';
    this.cdr.detectChanges();
  }

  retry(): void {
    if (this.centerId) this.loadCenterData(this.centerId);
  }

  loadCenterData(id: string): void {
    this.api.getCenterById(id).subscribe({
      next: (data: any) => {
        const resolved = Array.isArray(data) ? data[0] : data;

        if (resolved) {
          this.center = resolved;
          this.isLoading = false;
          // Force Angular to see the data update
          this.cdr.detectChanges();
          this.loadRequests(id);
        } else {
          this.loadError = "Center not found.";
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        console.error('API Error:', err);
        this.loadError = "Failed to reach server.";
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadRequests(centerId: string): void {
    this.api.getRequestsByCenter(centerId).subscribe({
      next: (data: any) => {
        this.requests = Array.isArray(data) ? data : (data?.results ?? []);
        this.cdr.detectChanges(); // Refresh for requests list
      },
      error: (err) => {
        console.error('Requests Error:', err);
        this.requests = [];
        this.cdr.detectChanges();
      }
    });
  }

  formatImageUrl(url: string): string {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    // Add a slash if missing
    const path = url.startsWith('/') ? url : `/${url}`;
    return `${this.baseUrl}${path}`;
  }
}